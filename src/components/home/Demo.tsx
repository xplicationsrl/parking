"use client";

import { NearViewport } from "@/components/ui/NearViewport";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  CalendarPlus,
  CalendarX,
  CreditCard,
  LogIn,
  LogOut,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  ScanLine,
  X,
} from "lucide-react";
import { ParkingSim, type PayMethod, type SimEvent } from "@/sim/engine";
import { useSim } from "@/sim/useSim";
import type { DemoCommands, HotspotId } from "@/three/DemoScene";

const DemoCanvas = dynamic(() => import("./DemoCanvas"), { ssr: false });

const HOTSPOT_IDS: HotspotId[] = ["barrier", "terminal", "anpr", "paystation", "sign", "sensor", "ev", "exit"];

export function Demo() {
  const t = useTranslations("demo");
  const sim = useMemo(() => new ParkingSim({ seed: 12, initialFill: 0.5, auto: false }), []);
  useSim(sim);
  const [mode, setMode] = useState<"3d" | "2d">("3d");
  const [active, setActive] = useState(false);
  const [sel, setSel] = useState(-1);
  const [hotspot, setHotspot] = useState<HotspotId | null>(null);
  const [notice, setNotice] = useState("");
  const [method, setMethod] = useState<PayMethod>("mobile");
  const selRef = useRef(-1);
  const commands = useRef<DemoCommands>({ zoom: 0, rotate: 0 });
  const [, tick] = useState(0);

  selRef.current = sel;

  // durata și suma de plată cresc în timp; reîmprospătăm panoul o dată pe secundă
  useEffect(() => {
    const id = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(id);
  }, [notice]);

  const s = sim.stats();
  const bay = sel >= 0 ? sim.bays[sel] : null;
  const car = sel >= 0 ? sim.carInBay(sel) : undefined;

  const hold = (key: keyof DemoCommands, v: number) => ({
    onPointerDown: () => (commands.current[key] = v),
    onPointerUp: () => (commands.current[key] = 0),
    onPointerLeave: () => (commands.current[key] = 0),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") commands.current[key] = v;
    },
    onKeyUp: () => (commands.current[key] = 0),
    onBlur: () => (commands.current[key] = 0),
  });

  const entry = () => {
    const prefer = bay && (bay.status === "reserved" || bay.status === "free") ? sel : undefined;
    if (!sim.spawnEntry(prefer)) setNotice(s.free === 0 && prefer === undefined ? t("notice.full") : t("notice.laneBusy"));
  };
  const exit = () => {
    if (!sim.requestExit(bay?.status === "occupied" ? sel : undefined)) setNotice(t("notice.noVehicle"));
  };
  const anpr = () => {
    if (!sim.simulateAnpr()) setNotice(t("notice.noVehicleAtCamera"));
  };

  const fmtEvent = (e: SimEvent) => {
    const base = { plate: e.plate ?? "", bay: e.bay ?? "", amount: e.amount ?? 0, method: e.method ? t(`methods.${e.method}`) : "", gate: e.gate ? t(`gates.${e.gate}`) : "" };
    return t(`events.${e.kind}`, base);
  };

  const metrics = [
    { k: t("metrics.total"), v: s.total },
    { k: t("metrics.free"), v: s.free, tone: "text-free" },
    { k: t("metrics.occupied"), v: s.occupied, tone: "text-busy" },
    { k: t("metrics.reserved"), v: s.reserved, tone: "text-hold" },
    { k: t("metrics.occupancy"), v: `${Math.round(s.occupancy * 100)}%` },
    { k: t("metrics.entries"), v: s.entries },
    { k: t("metrics.exits"), v: s.exits },
    { k: t("metrics.revenue"), v: `${s.revenue} lei` },
  ];

  const tool = "grid size-10 place-items-center rounded-full border border-white/15 bg-ink/80 text-fg backdrop-blur transition-colors hover:border-accent hover:text-accent";
  const action =
    "flex min-h-11 items-center gap-2.5 rounded-xl border border-white/12 px-3.5 text-left text-[0.86rem] font-medium transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/12 disabled:hover:text-fg";

  return (
    <section id="demo" className="bg-ink py-24 lg:py-36" aria-labelledby="demo-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">{t("eyebrow")}</p>
            <h2 id="demo-title" className="h-section mt-4">
              {t("title")}
            </h2>
          </div>
          <div>
            <p className="lead">{t("lead")}</p>
            <p className="sim-tag mt-4">{t("simulated")}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 xl:grid-cols-[minmax(0,1fr)_25rem]">
          {/* Scena */}
          <div>
            <div
              className={`relative h-[58svh] min-h-[22rem] overflow-hidden rounded-2xl border bg-[#0b1017] transition-colors lg:h-[40rem] ${active ? "border-accent/60" : "border-white/10"}`}
              onPointerDown={() => setActive(true)}
              onPointerLeave={() => setActive(false)}
            >
              <NearViewport className="absolute inset-0">
                  <DemoCanvas
                  label={t("sceneLabel")}
                  sim={sim}
                  mode={mode}
                  active={active}
                  commands={commands}
                  selected={selRef}
                  onBay={(id) => setSel((c) => (c === id ? -1 : id))}
                  hotspot={hotspot}
                  onHotspot={(id) => setHotspot((c) => (c === id ? null : id))}
                  hotspotLabel={(id) => t(`hotspots.${id}.title`)}
                  signLabel={t("signLabel")}
                />
              </NearViewport>

              <div className="absolute left-3 top-3 flex gap-1 rounded-full border border-white/15 bg-ink/80 p-1 backdrop-blur" role="group" aria-label={t("view.label")}>
                {(["3d", "2d"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={mode === m}
                    onClick={() => setMode(m)}
                    className={`h-8 rounded-full px-3.5 font-mono text-xs uppercase tracking-widest transition-colors ${mode === m ? "bg-accent text-ink" : "text-muted hover:text-fg"}`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div className="absolute right-3 top-3 flex gap-2">
                <button type="button" className={tool} onClick={() => sim.setPaused(!sim.paused)} aria-label={sim.paused ? t("controls.play") : t("controls.pause")} aria-pressed={sim.paused}>
                  {sim.paused ? <Play size={16} /> : <Pause size={16} />}
                </button>
                <button
                  type="button"
                  className={tool}
                  onClick={() => {
                    sim.reset();
                    setSel(-1);
                  }}
                  aria-label={t("controls.reset")}
                >
                  <RotateCcw size={16} />
                </button>
              </div>

              <div className="absolute bottom-3 right-3 flex gap-2">
                {mode === "3d" && (
                  <>
                    <button type="button" className={tool} aria-label={t("controls.rotateLeft")} {...hold("rotate", -1)}>
                      <RotateCcw size={16} />
                    </button>
                    <button type="button" className={tool} aria-label={t("controls.rotateRight")} {...hold("rotate", 1)}>
                      <RotateCw size={16} />
                    </button>
                  </>
                )}
                <button type="button" className={tool} aria-label={t("controls.zoomOut")} {...hold("zoom", -1)}>
                  <Minus size={16} />
                </button>
                <button type="button" className={tool} aria-label={t("controls.zoomIn")} {...hold("zoom", 1)}>
                  <Plus size={16} />
                </button>
              </div>

              <ul className="absolute bottom-3 left-3 flex flex-wrap gap-x-4 gap-y-1 rounded-full bg-ink/75 px-3.5 py-2 text-[0.72rem] backdrop-blur">
                {(
                  [
                    ["bg-free", "free"],
                    ["bg-busy", "occupied"],
                    ["bg-hold", "reserved"],
                  ] as const
                ).map(([c, k]) => (
                  <li key={k} className="flex items-center gap-1.5">
                    <i className={`size-2 rounded-full ${c}`} />
                    {t(`legend.${k}`)}
                  </li>
                ))}
              </ul>

              {sim.paused && <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink/85 px-5 py-2 font-mono text-xs uppercase tracking-widest text-hold">{t("controls.paused")}</p>}
            </div>
            <p className="mt-3 text-xs text-muted">{t("hint")}</p>

            {/* Hotspot-uri: listă accesibilă + explicație */}
            <div className="mt-6 grid gap-5 lg:grid-cols-[auto_1fr]">
              <ul className="flex flex-wrap gap-2 lg:max-w-xs" aria-label={t("hotspots.label")}>
                {HOTSPOT_IDS.map((id) => (
                  <li key={id}>
                    <button
                      type="button"
                      aria-pressed={hotspot === id}
                      onClick={() => setHotspot(hotspot === id ? null : id)}
                      className={`rounded-full border px-3.5 py-1.5 text-[0.8rem] transition-colors ${hotspot === id ? "border-accent bg-accent text-ink" : "border-white/15 text-fg/80 hover:border-accent hover:text-accent"}`}
                    >
                      {t(`hotspots.${id}.title`)}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="min-h-24 border-l border-white/12 pl-5" aria-live="polite">
                {hotspot ? (
                  <>
                    <h3 className="font-display text-xl">{t(`hotspots.${hotspot}.title`)}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{t(`hotspots.${hotspot}.text`)}</p>
                  </>
                ) : (
                  <p className="text-sm text-muted">{t("hotspots.empty")}</p>
                )}
              </div>
            </div>
          </div>

          {/* Dashboard */}
          <div className="flex flex-col gap-4">
            <div className="panel p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">{t("dashboard")}</h3>
                <p className="sim-tag">{t("simTag")}</p>
              </div>
              <dl className="mt-4 grid grid-cols-4 gap-x-3 gap-y-4" aria-live="polite">
                {metrics.map((m) => (
                  <div key={m.k}>
                    <dd className={`num text-2xl ${m.tone ?? ""}`}>{m.v}</dd>
                    <dt className="mt-0.5 text-[0.68rem] leading-tight text-muted">{m.k}</dt>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <div className="bg-busy transition-[width] duration-500" style={{ width: `${(s.occupied / s.total) * 100}%` }} />
                <div className="bg-hold transition-[width] duration-500" style={{ width: `${(s.reserved / s.total) * 100}%` }} />
              </div>
            </div>

            <div className="panel p-5">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">{t("actions.title")}</h3>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button type="button" className={action} onClick={entry}>
                  <LogIn size={16} aria-hidden="true" /> {t("actions.entry")}
                </button>
                <button type="button" className={action} onClick={exit}>
                  <LogOut size={16} aria-hidden="true" /> {t("actions.exit")}
                </button>
                <button type="button" className={action} onClick={() => sim.toggleGate("entry")} aria-pressed={sim.manualOpen.entry} disabled={sim.freeFlow}>
                  {sim.manualOpen.entry ? t("actions.closeEntry") : t("actions.openEntry")}
                </button>
                <button type="button" className={action} onClick={() => sim.toggleGate("exit")} aria-pressed={sim.manualOpen.exit} disabled={sim.freeFlow}>
                  {sim.manualOpen.exit ? t("actions.closeExit") : t("actions.openExit")}
                </button>
                <button type="button" className={`${action} col-span-2`} onClick={anpr}>
                  <ScanLine size={16} aria-hidden="true" /> {t("actions.anpr")}
                  {sim.lastRead && <span className="num ml-auto text-accent">{sim.lastRead.plate}</span>}
                </button>
              </div>
              {sim.lastRead && (
                <p className="mt-2 text-xs text-muted">
                  {t("anprResult", { gate: t(`gates.${sim.lastRead.gate}`), list: t(`lists.${sim.lastRead.list}`) })}
                </p>
              )}
              <div className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                {(
                  [
                    ["freeFlow", sim.freeFlow, () => sim.setFreeFlow(!sim.freeFlow)],
                    ["auto", sim.auto, () => sim.setAuto(!sim.auto)],
                  ] as const
                ).map(([k, on, fn]) => (
                  <button key={k} type="button" role="switch" aria-checked={on} onClick={fn} className="flex w-full items-center justify-between gap-4 text-left">
                    <span>
                      <span className="block text-[0.9rem] font-medium">{t(`actions.${k}`)}</span>
                      <span className="block text-xs text-muted">{t(`actions.${k}Hint`)}</span>
                    </span>
                    <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? "bg-accent" : "bg-white/15"}`}>
                      <span className={`absolute top-0.5 size-5 rounded-full bg-white transition-[left] ${on ? "left-[1.375rem]" : "left-0.5"}`} />
                    </span>
                  </button>
                ))}
              </div>
              <p className="mt-3 min-h-5 text-xs text-hold" role="status">
                {notice}
              </p>
            </div>

            <div className="panel p-5" aria-live="polite">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">{t("bay.title")}</h3>
                {bay && (
                  <button type="button" onClick={() => setSel(-1)} aria-label={t("bay.deselect")} className="text-muted hover:text-fg">
                    <X size={16} />
                  </button>
                )}
              </div>
              {!bay ? (
                <>
                  <p className="mt-3 text-sm text-muted">{t("bay.empty")}</p>
                  <label className="mt-3 block text-xs text-muted">
                    {t("bay.pick")}
                    <select
                      className="mt-1.5 block h-10 w-full rounded-lg border border-white/15 bg-ink px-3 text-sm text-fg"
                      value={sel}
                      onChange={(e) => setSel(Number(e.target.value))}
                    >
                      <option value={-1}>—</option>
                      {sim.bays.map((b) => (
                        <option key={b.def.id} value={b.def.id}>
                          {b.def.label} · {t(`legend.${b.status}`)}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              ) : (
                <>
                  <p className="mt-2 flex items-baseline gap-3">
                    <span className="num text-4xl">{bay.def.label}</span>
                    <span className={`text-sm font-semibold ${bay.status === "free" ? "text-free" : bay.status === "occupied" ? "text-busy" : "text-hold"}`}>
                      {bay.held ? t("bay.incoming") : t(`legend.${bay.status}`)}
                      {bay.def.ev && " · EV"}
                    </span>
                  </p>
                  {car && (
                    <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
                      <div>
                        <dt className="text-xs text-muted">{t("bay.plate")}</dt>
                        <dd className="num">{car.plate}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">{t("bay.duration")}</dt>
                        <dd className="num">{Math.floor(car.parkedMin)} min</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">{t("bay.due")}</dt>
                        <dd className="num">{car.paid ? (car.subscriber ? t("bay.subscriber") : t("bay.paid")) : `${sim.amountDue(sel)} lei`}</dd>
                      </div>
                    </dl>
                  )}
                  <div className="mt-4 grid gap-2">
                    {bay.status === "free" && !bay.held && (
                      <button type="button" className={action} onClick={() => sim.reserve(sel)}>
                        <CalendarPlus size={16} aria-hidden="true" /> {t("bay.reserve")}
                      </button>
                    )}
                    {bay.status === "reserved" && !bay.held && (
                      <button type="button" className={action} onClick={() => sim.cancelReservation(sel)}>
                        <CalendarX size={16} aria-hidden="true" /> {t("bay.cancel")}
                      </button>
                    )}
                    {car && !car.paid && (
                      <div className="flex gap-2">
                        <label className="sr-only" htmlFor="pay-method">
                          {t("bay.method")}
                        </label>
                        <select id="pay-method" value={method} onChange={(e) => setMethod(e.target.value as PayMethod)} className="h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-ink px-3 text-sm">
                          {(["mobile", "card", "paystation"] as const).map((m) => (
                            <option key={m} value={m}>
                              {t(`methods.${m}`)}
                            </option>
                          ))}
                        </select>
                        <button type="button" className={`${action} border-accent/60 text-accent`} onClick={() => sim.pay(sel, method)}>
                          <CreditCard size={16} aria-hidden="true" /> {t("bay.pay")}
                        </button>
                      </div>
                    )}
                    {car && (
                      <button type="button" className={action} onClick={() => sim.requestExit(sel)}>
                        <LogOut size={16} aria-hidden="true" /> {t("bay.exit")}
                      </button>
                    )}
                  </div>
                </>
              )}
              <p className="mt-3 text-[0.7rem] text-muted">{t("bay.tariff")}</p>
            </div>

            <div className="panel p-5">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">{t("log.title")}</h3>
              <ol className="mt-3 max-h-40 space-y-1.5 overflow-y-auto text-[0.8rem]" tabIndex={0} aria-label={t("log.title")}>
                {sim.events.length === 0 && <li className="text-muted">{t("log.empty")}</li>}
                {sim.events.slice(0, 14).map((e) => (
                  <li key={e.id} className="flex gap-3">
                    <span className="num shrink-0 text-muted">{String(Math.floor(e.at / 60)).padStart(2, "0")}:{String(Math.floor(e.at % 60)).padStart(2, "0")}</span>
                    <span className="text-fg/85">{fmtEvent(e)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
