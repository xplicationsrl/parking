"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ParkingSim } from "@/sim/engine";
import { useSim } from "@/sim/useSim";
import { LotPlan } from "./LotPlan";

const SAMPLES = 48;

/**
 * Dashboard demonstrativ. Rulează propria simulare (fără scenă 3D), iar toate
 * valorile — KPI, grafic, hartă, tranzacții — sunt citite din starea ei.
 */
export function LiveDashboard() {
  const t = useTranslations("ecosystem.software.dashboard");
  const m = useTranslations("demo.methods");
  const sim = useMemo(() => new ParkingSim({ seed: 31, initialFill: 0.58, auto: true }), []);
  useSim(sim);
  const host = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<number[]>(() => [sim.stats().occupancy]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = 0;
    let acc = 0;
    let visible = false;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.1, (now - (last || now)) / 1000);
      last = now;
      // timpul curge accelerat față de scena 3D, ca graficul să se miște vizibil
      for (let i = 0; i < 3; i++) sim.step(dt);
      acc += dt;
      if (acc > 1.5) {
        acc = 0;
        setHistory((h) => [...h.slice(-(SAMPLES - 1)), sim.stats().occupancy]);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) {
        visible = true;
        last = 0;
        raf = requestAnimationFrame(loop);
      } else if (!e.isIntersecting && visible) {
        visible = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(host.current!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [sim]);

  const s = sim.stats();
  const W = 320;
  const H = 90;
  const pts = history.map((v, i) => `${(i / (SAMPLES - 1)) * W},${H - v * H}`).join(" ");
  const lastX = ((history.length - 1) / (SAMPLES - 1)) * W;
  const kpis = [
    { k: t("occupancy"), v: `${Math.round(s.occupancy * 100)}%` },
    { k: t("free"), v: s.free },
    { k: t("entries"), v: s.entries },
    { k: t("exits"), v: s.exits },
    { k: t("revenue"), v: `${s.revenue} lei` },
  ];
  const equipment = [
    { k: t("entryBarrier"), v: sim.gates.entry > 0.5 ? t("open") : t("closed"), ok: true },
    { k: t("exitBarrier"), v: sim.gates.exit > 0.5 ? t("open") : t("closed"), ok: true },
    { k: t("anpr"), v: sim.lastRead ? sim.lastRead.plate : "—", ok: true },
    { k: t("payStation"), v: t("active"), ok: true },
  ];

  return (
    <div ref={host} className="overflow-hidden rounded-2xl border border-white/10 bg-surface text-fg">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">{t("title")}</p>
        <p className="sim-tag">{t("simulated")}</p>
      </div>
      <dl className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-5">
        {kpis.map((k) => (
          <div key={k.k} className="bg-surface px-5 py-4 last:col-span-2 sm:last:col-span-1">
            <dt className="text-[0.7rem] text-muted">{k.k}</dt>
            <dd className="num mt-1 text-2xl lg:text-3xl">{k.v}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-px bg-white/10 lg:grid-cols-[1.25fr_1fr]">
        <div className="bg-surface p-5">
          <p className="text-[0.7rem] text-muted">{t("chart")}</p>
          <svg viewBox={`0 0 ${W} ${H + 4}`} className="mt-3 w-full" role="img" aria-label={t("chartLabel", { value: Math.round(s.occupancy * 100) })}>
            {[0.25, 0.5, 0.75].map((g) => (
              <line key={g} x1="0" x2={W} y1={H - g * H} y2={H - g * H} stroke="#fff" strokeOpacity="0.07" />
            ))}
            <polygon points={`0,${H} ${pts} ${lastX},${H}`} fill="var(--color-accent)" fillOpacity="0.12" />
            <polyline points={pts} fill="none" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx={lastX} cy={H - history[history.length - 1] * H} r="3" fill="var(--color-accent)" />
          </svg>
          <p className="mt-4 text-[0.7rem] text-muted">{t("transactions")}</p>
          <table className="mt-2 w-full text-left text-[0.8rem]">
            <thead className="sr-only">
              <tr>
                <th>{t("colPlate")}</th>
                <th>{t("colMethod")}</th>
                <th>{t("colAmount")}</th>
              </tr>
            </thead>
            <tbody>
              {sim.transactions.slice(0, 4).map((x) => (
                <tr key={x.id} className="border-t border-white/8">
                  <td className="num py-1.5">{x.plate}</td>
                  <td className="py-1.5 text-muted">{m(x.method)}</td>
                  <td className="num py-1.5 text-right">{x.amount} lei</td>
                </tr>
              ))}
              {sim.transactions.length === 0 && (
                <tr className="border-t border-white/8">
                  <td className="py-1.5 text-muted" colSpan={3}>
                    {t("noTransactions")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="bg-surface p-5">
          <p className="text-[0.7rem] text-muted">{t("map")}</p>
          <LotPlan title={t("map")} status={(i) => sim.bays[i].status} className="mt-3 w-full rounded-lg" />
          <p className="mt-4 text-[0.7rem] text-muted">{t("equipment")}</p>
          <ul className="mt-2 text-[0.8rem]">
            {equipment.map((e) => (
              <li key={e.k} className="flex items-center justify-between border-t border-white/8 py-1.5">
                <span className="flex items-center gap-2">
                  <i className="size-1.5 rounded-full bg-free" /> {e.k}
                </span>
                <span className="num text-muted">{e.v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
