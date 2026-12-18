/**
 * Geometria parcării demonstrative (metri). X = est, Z = sud (spre stradă).
 * Folosită atât de motorul de simulare, cât și de scena 3D și de planul 2D.
 */
export const BAY_W = 2.5;
export const BAY_D = 5;
export const AISLE_A = 10;
export const AISLE_B = -6;
export const ENTRY_X = -20;
export const EXIT_X = 20;
export const STREET_Z = 31;
export const GATE_Z = 21;
export const TURN_R = 3.2;

export type BayStatus = "free" | "occupied" | "reserved";

export interface BayDef {
  id: number;
  label: string;
  row: number;
  x: number;
  z: number;
  /** +1: botul mașinii spre +Z, -1: spre -Z */
  dir: 1 | -1;
  aisleZ: number;
  ev: boolean;
}

const ROWS: { letter: string; z: number; dir: 1 | -1; aisle: number; count: number; ev: number }[] = [
  { letter: "A", z: 15.5, dir: 1, aisle: AISLE_A, count: 10, ev: 0 },
  { letter: "B", z: 4.5, dir: -1, aisle: AISLE_A, count: 12, ev: 0 },
  { letter: "C", z: -0.5, dir: 1, aisle: AISLE_B, count: 12, ev: 0 },
  { letter: "D", z: -11.5, dir: -1, aisle: AISLE_B, count: 12, ev: 4 },
];

export const BAYS: BayDef[] = (() => {
  const out: BayDef[] = [];
  ROWS.forEach((r, ri) => {
    const x0 = -((r.count - 1) * BAY_W) / 2;
    for (let i = 0; i < r.count; i++) {
      out.push({
        id: out.length,
        label: `${r.letter}${String(i + 1).padStart(2, "0")}`,
        row: ri,
        x: x0 + i * BAY_W,
        z: r.z,
        dir: r.dir,
        aisleZ: r.aisle,
        ev: i >= r.count - r.ev,
      });
    }
  });
  return out;
})();

export const TOTAL_BAYS = BAYS.length;

/** Pozițiile echipamentelor (x, z) — partajate între scenă, hotspot-uri și plan. */
export const EQUIPMENT = {
  entryBarrier: { x: ENTRY_X - 2.0, z: GATE_Z },
  entryTerminal: { x: ENTRY_X - 1.85, z: GATE_Z + 2.7 },
  entryCamera: { x: ENTRY_X + 2.0, z: GATE_Z - 2.6 },
  exitBarrier: { x: EXIT_X + 2.0, z: GATE_Z },
  exitTerminal: { x: EXIT_X + 1.85, z: GATE_Z - 2.7 },
  exitCamera: { x: EXIT_X - 2.0, z: GATE_Z + 2.6 },
  payStation: { x: -3, z: -15.4 },
  sign: { x: ENTRY_X - 5.5, z: 25.2 },
} as const;

/* ------------------------------------------------------------------ */
/* Trasee                                                              */
/* ------------------------------------------------------------------ */

export interface Path {
  /** perechi x,z eșantionate dens */
  pts: Float32Array;
  /** lungime cumulată pentru fiecare punct */
  len: Float32Array;
  total: number;
  reverse: boolean;
}

type P = [number, number];
const STEP = 0.25;

function finish(raw: number[], reverse = false): Path {
  const n = raw.length / 2;
  const pts = new Float32Array(raw);
  const len = new Float32Array(n);
  for (let i = 1; i < n; i++) {
    len[i] = len[i - 1] + Math.hypot(pts[i * 2] - pts[i * 2 - 2], pts[i * 2 + 1] - pts[i * 2 - 1]);
  }
  return { pts, len, total: len[n - 1], reverse };
}

function pushLine(raw: number[], a: P, b: P) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n = Math.max(1, Math.ceil(d / STEP));
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    raw.push(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t);
  }
}

/** Polilinie cu colțuri rotunjite (racordări circulare). */
export function filletPath(points: P[], r = TURN_R): Path {
  const raw: number[] = [points[0][0], points[0][1]];
  let cur: P = points[0];
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i];
    const prev = points[i - 1];
    const next = points[i + 1];
    const d1 = Math.hypot(p[0] - prev[0], p[1] - prev[1]);
    const d2 = Math.hypot(next[0] - p[0], next[1] - p[1]);
    const u1: P = [(p[0] - prev[0]) / d1, (p[1] - prev[1]) / d1];
    const u2: P = [(next[0] - p[0]) / d2, (next[1] - p[1]) / d2];
    const dot = u1[0] * u2[0] + u1[1] * u2[1];
    const ang = Math.acos(Math.max(-1, Math.min(1, dot)));
    if (ang < 0.01) continue;
    const tan = Math.tan(ang / 2);
    const rr = Math.min(r, (d1 * 0.5) / tan, (d2 * 0.5) / tan);
    const t = rr * tan;
    const a: P = [p[0] - u1[0] * t, p[1] - u1[1] * t];
    const b: P = [p[0] + u2[0] * t, p[1] + u2[1] * t];
    pushLine(raw, cur, a);
    const cross = u1[0] * u2[1] - u1[1] * u2[0];
    const s = cross > 0 ? 1 : -1;
    const c: P = [a[0] - u1[1] * rr * s, a[1] + u1[0] * rr * s];
    const a0 = Math.atan2(a[1] - c[1], a[0] - c[0]);
    const n = Math.max(2, Math.ceil((rr * ang) / STEP));
    for (let k = 1; k <= n; k++) {
      const th = a0 + (s * ang * k) / n;
      raw.push(c[0] + Math.cos(th) * rr, c[1] + Math.sin(th) * rr);
    }
    cur = b;
  }
  pushLine(raw, cur, points[points.length - 1]);
  return finish(raw);
}

export interface Pose {
  x: number;
  z: number;
  /** rotație în jurul axei Y pentru un model orientat cu botul spre +X */
  heading: number;
}

export function pathAt(path: Path, s: number, out: Pose = { x: 0, z: 0, heading: 0 }): Pose {
  const { pts, len, total } = path;
  const n = len.length;
  const d = Math.max(0, Math.min(total, s));
  let lo = 0;
  let hi = n - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (len[mid] <= d) lo = mid;
    else hi = mid;
  }
  const seg = len[hi] - len[lo] || 1;
  const t = (d - len[lo]) / seg;
  out.x = pts[lo * 2] + (pts[hi * 2] - pts[lo * 2]) * t;
  out.z = pts[lo * 2 + 1] + (pts[hi * 2 + 1] - pts[lo * 2 + 1]) * t;
  // tangentă netezită pe o fereastră de câteva eșantioane
  const i0 = Math.max(0, lo - 2);
  const i1 = Math.min(n - 1, hi + 2);
  let dx = pts[i1 * 2] - pts[i0 * 2];
  let dz = pts[i1 * 2 + 1] - pts[i0 * 2 + 1];
  if (path.reverse) {
    dx = -dx;
    dz = -dz;
  }
  out.heading = Math.atan2(-dz, dx);
  return out;
}

/** Distanța de-a lungul traseului la care este atins primul punct ce satisface condiția. */
export function distanceWhere(path: Path, test: (x: number, z: number) => boolean): number {
  const n = path.len.length;
  for (let i = 0; i < n; i++) {
    if (test(path.pts[i * 2], path.pts[i * 2 + 1])) return path.len[i];
  }
  return path.total;
}

const cache = new Map<string, Path>();
function memo(key: string, make: () => Path): Path {
  let p = cache.get(key);
  if (!p) {
    p = make();
    cache.set(key, p);
  }
  return p;
}

/** Stradă → barieră de intrare → culoar → loc. */
export function entryPath(bay: BayDef): Path {
  return memo(`in${bay.id}`, () =>
    filletPath([
      [-52, STREET_Z],
      [ENTRY_X, STREET_Z],
      [ENTRY_X, bay.aisleZ],
      [bay.x, bay.aisleZ],
      [bay.x, bay.z + bay.dir * 0.15],
    ]),
  );
}

const BACK_OUT = TURN_R + 1.2;

/** Ieșirea din loc cu spatele: ultima porțiune a traseului de intrare, parcursă invers. */
export function reversePath(bay: BayDef): Path {
  return memo(`rev${bay.id}`, () => {
    const full = entryPath(bay);
    const from = distanceWhere(full, (x, z) => Math.abs(z - bay.aisleZ) < 0.01 && x >= bay.x - BACK_OUT);
    const raw: number[] = [];
    for (let i = full.len.length - 1; i >= 0 && full.len[i] >= from; i--) {
      raw.push(full.pts[i * 2], full.pts[i * 2 + 1]);
    }
    return finish(raw, true);
  });
}

/** Culoar → barieră de ieșire → stradă. */
export function exitPath(bay: BayDef): Path {
  return memo(`out${bay.id}`, () =>
    filletPath([
      [bay.x - BACK_OUT, bay.aisleZ],
      [EXIT_X, bay.aisleZ],
      [EXIT_X, STREET_Z],
      [52, STREET_Z],
    ]),
  );
}

/** Poziția de oprire înaintea barierei (centrul vehiculului). */
export const ENTRY_STOP_Z = GATE_Z + 3.1;
export const EXIT_STOP_Z = GATE_Z - 3.1;

export function entryStopS(path: Path): number {
  return distanceWhere(path, (x, z) => Math.abs(x - ENTRY_X) < 0.05 && z <= ENTRY_STOP_Z);
}
export function entryGateS(path: Path): number {
  return distanceWhere(path, (x, z) => Math.abs(x - ENTRY_X) < 0.05 && z <= GATE_Z);
}
export function exitStopS(path: Path): number {
  return distanceWhere(path, (x, z) => Math.abs(x - EXIT_X) < 0.05 && z >= EXIT_STOP_Z);
}
export function exitGateS(path: Path): number {
  return distanceWhere(path, (x, z) => Math.abs(x - EXIT_X) < 0.05 && z >= GATE_Z);
}
