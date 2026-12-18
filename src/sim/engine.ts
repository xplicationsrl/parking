import {
  BAYS,
  TOTAL_BAYS,
  type BayDef,
  type BayStatus,
  type Path,
  type Pose,
  entryPath,
  reversePath,
  exitPath,
  entryStopS,
  entryGateS,
  exitStopS,
  exitGateS,
  pathAt,
} from "./layout";

/* Motor de simulare determinist. Toate valorile afișate în interfață sunt
   derivate din această stare — nu există contoare animate independent. */

export type CarPhase =
  | "approach"
  | "entryWait"
  | "toBay"
  | "parked"
  | "reversing"
  | "toExit"
  | "exitWait"
  | "leaving";

export type PayMethod = "mobile" | "card" | "paystation" | "exit-card" | "account" | "subscription";

export interface Car {
  id: number;
  plate: string;
  color: number;
  variant: number;
  phase: CarPhase;
  bay: number;
  path: Path | null;
  s: number;
  v: number;
  pose: Pose;
  timer: number;
  /** minute simulate de când a parcat */
  parkedMin: number;
  /** secunde reale rămase până la plecarea automată (doar în modul auto) */
  dwell: number;
  paid: boolean;
  subscriber: boolean;
  reservation: boolean;
  counted: boolean;
}

export interface Transaction {
  id: number;
  plate: string;
  amount: number;
  method: PayMethod;
  at: number;
}

export type SimEventKind =
  | "anpr-entry"
  | "anpr-exit"
  | "gate-open"
  | "parked"
  | "left"
  | "payment"
  | "reserved"
  | "reservation-cancelled"
  | "exit-requested"
  | "free-flow-on"
  | "free-flow-off"
  | "lot-full"
  | "no-vehicle";

export interface SimEvent {
  id: number;
  kind: SimEventKind;
  at: number;
  plate?: string;
  bay?: string;
  amount?: number;
  method?: PayMethod;
  gate?: "entry" | "exit";
}

export interface AnprRead {
  plate: string;
  gate: "entry" | "exit";
  list: "visitor" | "subscriber" | "reservation";
  at: number;
}

export interface SimStats {
  total: number;
  free: number;
  occupied: number;
  reserved: number;
  occupancy: number;
  entries: number;
  exits: number;
  revenue: number;
  moving: number;
}

export interface SimOptions {
  seed?: number;
  /** ponderea locurilor ocupate la pornire */
  initialFill?: number;
  /** trafic generat automat */
  auto?: boolean;
}

/** Tarif demonstrativ: 5 lei prima oră, 3 lei pentru fiecare oră începută ulterior. */
export function feeFor(minutes: number): number {
  return 5 + Math.max(0, Math.ceil(minutes / 60) - 1) * 3;
}

/** 1 secundă reală = 1 minut simulat. */
export const SIM_MIN_PER_SEC = 1;

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LETTERS = "ABCDEFGHJKLMNPRSTUVXYZ";
const COLORS = 7;
const VARIANTS = 3;

const SPEED: Record<CarPhase, number> = {
  approach: 7,
  entryWait: 0,
  toBay: 4.6,
  parked: 0,
  reversing: 1.9,
  toExit: 4.6,
  exitWait: 0,
  leaving: 7,
};

export class ParkingSim {
  bays: { def: BayDef; status: BayStatus; car: number; held: number }[] = [];
  cars: Car[] = [];
  gates = { entry: 0, exit: 0 };
  manualOpen = { entry: false, exit: false };
  freeFlow = false;
  paused = false;
  auto: boolean;
  time = 0;
  entries = 0;
  exits = 0;
  revenue = 0;
  transactions: Transaction[] = [];
  events: SimEvent[] = [];
  lastRead: AnprRead | null = null;
  /** se modifică la fiecare eveniment discret; interfața se abonează la el */
  version = 0;

  private rnd: () => number;
  private nextId = 1;
  private spawnIn = 3;
  private listeners = new Set<() => void>();
  private opts: Required<SimOptions>;
  private statsCache: SimStats | null = null;

  constructor(opts: SimOptions = {}) {
    this.opts = { seed: opts.seed ?? 7, initialFill: opts.initialFill ?? 0.55, auto: opts.auto ?? false };
    this.auto = this.opts.auto;
    this.rnd = mulberry32(this.opts.seed);
    this.init();
  }

  /* ---------------------------- abonare UI --------------------------- */

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  };
  getVersion = () => this.version;

  private touch() {
    this.version++;
    this.statsCache = null;
    this.listeners.forEach((l) => l());
  }

  private log(e: Omit<SimEvent, "id" | "at">) {
    this.events.unshift({ ...e, id: this.nextId++, at: this.time });
    if (this.events.length > 40) this.events.length = 40;
  }

  /* ------------------------------ stare ------------------------------ */

  private init() {
    this.rnd = mulberry32(this.opts.seed);
    this.bays = BAYS.map((def) => ({ def, status: "free" as BayStatus, car: 0, held: 0 }));
    this.cars = [];
    this.gates = { entry: 0, exit: 0 };
    this.manualOpen = { entry: false, exit: false };
    this.freeFlow = false;
    this.time = 0;
    this.entries = 0;
    this.exits = 0;
    this.revenue = 0;
    this.transactions = [];
    this.events = [];
    this.lastRead = null;
    this.spawnIn = 2.5;
    for (const bay of this.bays) {
      if (this.rnd() < this.opts.initialFill) {
        const car = this.makeCar(bay.def.id);
        car.phase = "parked";
        car.parkedMin = 10 + Math.floor(this.rnd() * 170);
        car.dwell = 8 + this.rnd() * 110;
        pathAt(entryPath(bay.def), Infinity, car.pose);
        bay.status = "occupied";
        bay.car = car.id;
        this.cars.push(car);
      }
    }
  }

  reset() {
    this.auto = this.opts.auto;
    this.paused = false;
    this.init();
    this.touch();
  }

  private plate(): string {
    const r = this.rnd;
    const l = () => LETTERS[Math.floor(r() * LETTERS.length)];
    return `PK ${String(10 + Math.floor(r() * 90))} ${l()}${l()}${l()}`;
  }

  private makeCar(bay: number): Car {
    const r = this.rnd;
    const subscriber = r() < 0.22;
    return {
      id: this.nextId++,
      plate: this.plate(),
      color: Math.floor(r() * COLORS),
      variant: Math.floor(r() * VARIANTS),
      phase: "approach",
      bay,
      path: null,
      s: 0,
      v: 0,
      pose: { x: 0, z: 0, heading: 0 },
      timer: 0,
      parkedMin: 0,
      dwell: 0,
      paid: subscriber,
      subscriber,
      reservation: false,
      counted: false,
    };
  }

  stats(): SimStats {
    if (this.statsCache) return this.statsCache;
    let free = 0;
    let occupied = 0;
    let reserved = 0;
    for (const b of this.bays) {
      if (b.status === "free") free++;
      else if (b.status === "occupied") occupied++;
      else reserved++;
    }
    let moving = 0;
    for (const c of this.cars) if (c.phase !== "parked") moving++;
    this.statsCache = {
      total: TOTAL_BAYS,
      free,
      occupied,
      reserved,
      occupancy: occupied / TOTAL_BAYS,
      entries: this.entries,
      exits: this.exits,
      revenue: this.revenue,
      moving,
    };
    return this.statsCache;
  }

  carById(id: number): Car | undefined {
    return this.cars.find((c) => c.id === id);
  }

  carInBay(bayId: number): Car | undefined {
    const b = this.bays[bayId];
    return b && b.car ? this.carById(b.car) : undefined;
  }

  /* ----------------------------- acțiuni ----------------------------- */

  /** Simulează sosirea unui vehicul. Returnează false dacă nu există loc disponibil. */
  spawnEntry(preferBay?: number): boolean {
    // un singur vehicul pe rampa de acces la un moment dat lângă punctul de pornire
    if (this.cars.some((c) => c.phase === "approach" && c.s < 9)) return false;
    let target = -1;
    let reservation = false;
    if (preferBay !== undefined) {
      const b = this.bays[preferBay];
      if (b && !b.held && (b.status === "free" || b.status === "reserved")) {
        target = preferBay;
        reservation = b.status === "reserved";
      }
    }
    if (target < 0) {
      const free = this.bays.filter((b) => b.status === "free" && !b.held);
      if (!free.length) {
        this.log({ kind: "lot-full" });
        this.touch();
        return false;
      }
      target = free[Math.floor(this.rnd() * free.length)].def.id;
    }
    const car = this.makeCar(target);
    car.reservation = reservation;
    if (reservation) car.paid = true;
    car.path = entryPath(BAYS[target]);
    pathAt(car.path, 0, car.pose);
    car.dwell = 25 + this.rnd() * 70;
    this.bays[target].held = car.id;
    this.cars.push(car);
    this.touch();
    return true;
  }

  /** Cere plecarea vehiculului dintr-un loc (sau a unuia oarecare). */
  requestExit(bayId?: number): boolean {
    let car: Car | undefined;
    if (bayId !== undefined) car = this.carInBay(bayId);
    if (!car || car.phase !== "parked") {
      if (bayId !== undefined && car) return false;
      const parked = this.cars.filter((c) => c.phase === "parked");
      if (!parked.length) {
        this.log({ kind: "no-vehicle" });
        this.touch();
        return false;
      }
      car = parked[Math.floor(this.rnd() * parked.length)];
    }
    car.dwell = 0;
    car.timer = -1; // marcaj: plecare cerută
    this.log({ kind: "exit-requested", plate: car.plate, bay: BAYS[car.bay].label });
    this.touch();
    return true;
  }

  toggleGate(gate: "entry" | "exit") {
    this.manualOpen[gate] = !this.manualOpen[gate];
    this.touch();
  }

  setFreeFlow(on: boolean) {
    if (this.freeFlow === on) return;
    this.freeFlow = on;
    this.log({ kind: on ? "free-flow-on" : "free-flow-off" });
    this.touch();
  }

  setPaused(p: boolean) {
    this.paused = p;
    this.touch();
  }

  setAuto(a: boolean) {
    this.auto = a;
    this.touch();
  }

  reserve(bayId: number): boolean {
    const b = this.bays[bayId];
    if (!b || b.status !== "free" || b.held) return false;
    b.status = "reserved";
    this.log({ kind: "reserved", bay: b.def.label });
    this.touch();
    return true;
  }

  cancelReservation(bayId: number): boolean {
    const b = this.bays[bayId];
    if (!b || b.status !== "reserved" || b.held) return false;
    b.status = "free";
    this.log({ kind: "reservation-cancelled", bay: b.def.label });
    this.touch();
    return true;
  }

  /** Suma datorată în acest moment de vehiculul din locul indicat. */
  amountDue(bayId: number): number {
    const car = this.carInBay(bayId);
    if (!car || car.paid) return 0;
    return feeFor(car.parkedMin);
  }

  pay(bayId: number, method: PayMethod): boolean {
    const car = this.carInBay(bayId);
    if (!car || car.paid || car.phase !== "parked") return false;
    this.charge(car, method);
    this.touch();
    return true;
  }

  private charge(car: Car, method: PayMethod) {
    const amount = feeFor(car.parkedMin);
    car.paid = true;
    this.revenue += amount;
    this.transactions.unshift({ id: this.nextId++, plate: car.plate, amount, method, at: this.time });
    if (this.transactions.length > 30) this.transactions.length = 30;
    this.log({ kind: "payment", plate: car.plate, amount, method });
  }

  /** Simulează o citire ANPR pentru vehiculul aflat în raza camerei de intrare. */
  simulateAnpr(): boolean {
    const car = this.cars.find((c) => c.phase === "approach" || c.phase === "entryWait");
    if (!car) {
      this.log({ kind: "no-vehicle" });
      this.touch();
      return false;
    }
    this.read(car, "entry");
    this.touch();
    return true;
  }

  private read(car: Car, gate: "entry" | "exit") {
    const list = car.reservation ? "reservation" : car.subscriber ? "subscriber" : "visitor";
    this.lastRead = { plate: car.plate, gate, list, at: this.time };
    this.log({ kind: gate === "entry" ? "anpr-entry" : "anpr-exit", plate: car.plate, gate });
  }

  /* ----------------------------- simulare ---------------------------- */

  step(dtRaw: number) {
    if (this.paused) return;
    const dt = Math.min(dtRaw, 0.1);
    this.time += dt;
    let changed = false;

    if (this.auto) {
      this.spawnIn -= dt;
      if (this.spawnIn <= 0) {
        const s = this.stats();
        if (s.free > 2 && s.moving < 5) this.spawnEntry();
        this.spawnIn = 5 + this.rnd() * 7;
      }
    }

    let wantEntry = this.manualOpen.entry || this.freeFlow;
    let wantExit = this.manualOpen.exit || this.freeFlow;

    for (let i = this.cars.length - 1; i >= 0; i--) {
      const c = this.cars[i];
      const bay = this.bays[c.bay];
      switch (c.phase) {
        case "approach": {
          const path = c.path!;
          const stop = entryStopS(path);
          const gateOpen = this.gates.entry > 0.96;
          if (c.s >= stop - 0.05 && !(this.freeFlow || (gateOpen && this.manualOpen.entry))) {
            c.phase = "entryWait";
            c.timer = 1.1;
            c.v = 0;
          } else {
            const free = this.freeFlow || (gateOpen && this.manualOpen.entry);
            this.advance(c, dt, free ? Infinity : stop);
            if (free && c.s >= stop) {
              this.read(c, "entry");
              c.phase = "toBay";
              changed = true;
            }
          }
          break;
        }
        case "entryWait": {
          if (c.timer > 0) {
            c.timer -= dt;
            if (c.timer <= 0) {
              this.read(c, "entry");
              this.log({ kind: "gate-open", gate: "entry", plate: c.plate });
              changed = true;
            }
          } else {
            wantEntry = true;
            if (this.gates.entry > 0.96) c.phase = "toBay";
          }
          break;
        }
        case "toBay": {
          const path = c.path!;
          const gateS = entryGateS(path);
          if (c.s < gateS + 5) wantEntry = true;
          if (!c.counted && c.s >= gateS) {
            c.counted = true;
            this.entries++;
            changed = true;
          }
          this.advance(c, dt, path.total, c.s > path.total - 9 ? 2.4 : undefined);
          if (c.s >= path.total - 0.02) {
            c.phase = "parked";
            c.v = 0;
            c.parkedMin = 0;
            c.timer = 0;
            c.counted = false;
            bay.status = "occupied";
            bay.car = c.id;
            bay.held = 0;
            this.log({ kind: "parked", plate: c.plate, bay: bay.def.label });
            changed = true;
          }
          break;
        }
        case "parked": {
          c.parkedMin += dt * SIM_MIN_PER_SEC;
          const requested = c.timer === -1;
          if (this.auto && !requested) {
            c.dwell -= dt;
            if (c.dwell <= 0 && this.stats().moving < 5) c.timer = -1;
          }
          if (c.timer === -1 && this.aisleClear(c)) {
            c.phase = "reversing";
            c.path = reversePath(bay.def);
            c.s = 0;
            c.v = 0;
            c.timer = 0;
            bay.status = "free";
            bay.car = 0;
            changed = true;
          }
          break;
        }
        case "reversing": {
          const path = c.path!;
          this.advance(c, dt, path.total, undefined, true);
          if (c.s >= path.total - 0.02) {
            c.phase = "toExit";
            c.path = exitPath(bay.def);
            c.s = 0;
            c.v = 0;
          }
          break;
        }
        case "toExit": {
          const path = c.path!;
          const stop = exitStopS(path);
          const free = this.freeFlow || (this.manualOpen.exit && this.gates.exit > 0.96);
          if (!free && c.s >= stop - 0.05) {
            c.phase = "exitWait";
            c.timer = 1.0;
            c.v = 0;
          } else {
            this.advance(c, dt, free ? Infinity : stop);
            if (free && c.s >= stop) {
              this.read(c, "exit");
              if (!c.paid) this.charge(c, this.freeFlow ? "account" : "exit-card");
              c.phase = "leaving";
              changed = true;
            }
          }
          break;
        }
        case "exitWait": {
          if (c.timer > 0) {
            c.timer -= dt;
            if (c.timer <= 0) {
              this.read(c, "exit");
              if (!c.paid) this.charge(c, "exit-card");
              this.log({ kind: "gate-open", gate: "exit", plate: c.plate });
              changed = true;
            }
          } else {
            wantExit = true;
            if (this.gates.exit > 0.96) c.phase = "leaving";
          }
          break;
        }
        case "leaving": {
          const path = c.path!;
          const gateS = exitGateS(path);
          if (c.s < gateS + 5) wantExit = true;
          if (!c.counted && c.s >= gateS) {
            c.counted = true;
            this.exits++;
            this.log({ kind: "left", plate: c.plate });
            changed = true;
          }
          this.advance(c, dt, Infinity);
          if (c.s >= path.total - 0.05) {
            this.cars.splice(i, 1);
            changed = true;
          }
          break;
        }
      }
    }

    const rate = dt / 0.9;
    const wasEntry = this.gates.entry > 0.5;
    const wasExit = this.gates.exit > 0.5;
    this.gates.entry = Math.max(0, Math.min(1, this.gates.entry + (wantEntry ? rate : -rate)));
    this.gates.exit = Math.max(0, Math.min(1, this.gates.exit + (wantExit ? rate : -rate)));

    if (wasEntry !== this.gates.entry > 0.5 || wasExit !== this.gates.exit > 0.5) changed = true;
    if (changed) this.touch();
  }

  /** Niciun vehicul în mișcare în apropierea zonei în care se iese cu spatele. */
  private aisleClear(c: Car): boolean {
    const def = BAYS[c.bay];
    for (const o of this.cars) {
      if (o === c || o.phase === "parked") continue;
      if (Math.abs(o.pose.z - def.aisleZ) < 4.5 && o.pose.x > def.x - 16 && o.pose.x < def.x + 5) return false;
      if (o.bay !== c.bay && Math.abs(BAYS[o.bay].x - def.x) < 6 && BAYS[o.bay].aisleZ === def.aisleZ && o.phase === "toBay")
        return false;
    }
    return true;
  }

  private blocked(c: Car): boolean {
    const hx = Math.cos(c.pose.heading);
    const hz = -Math.sin(c.pose.heading);
    for (const o of this.cars) {
      if (o === c || o.phase === "parked") continue;
      const dx = o.pose.x - c.pose.x;
      const dz = o.pose.z - c.pose.z;
      const f = dx * hx + dz * hz;
      if (f <= 0.5 || f > 7.5) continue;
      const l = Math.abs(dx * hz - dz * hx);
      if (l < 1.7) return true;
    }
    return false;
  }

  private advance(c: Car, dt: number, stopAt: number, vmax?: number, ignoreTraffic = false) {
    const path = c.path!;
    let target = vmax ?? SPEED[c.phase];
    const dist = Math.min(stopAt, path.total) - c.s;
    if (stopAt !== Infinity || dist < 12) target = Math.min(target, Math.sqrt(Math.max(0, 2 * 2.6 * dist)) + 0.25);
    if (!ignoreTraffic && this.blocked(c)) target = 0;
    const acc = target > c.v ? 3.2 : 7;
    c.v += Math.sign(target - c.v) * Math.min(Math.abs(target - c.v), acc * dt);
    c.s = Math.min(path.total, c.s + c.v * dt);
    if (stopAt !== Infinity) c.s = Math.min(c.s, stopAt);
    pathAt(path, c.s, c.pose);
  }
}
