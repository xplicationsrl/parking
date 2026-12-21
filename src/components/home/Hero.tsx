"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { getImageProps } from "next/image";
import { useActivated } from "@/lib/activation";
import { useTranslations } from "next-intl";
import { ArrowDown, ArrowRight } from "lucide-react";
import { ParkingSim } from "@/sim/engine";
import { useSim } from "@/sim/useSim";

// Cadrul static al scenei: o singură sursă este descărcată, în funcție de lățime.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const poster = (() => {
  const common = { alt: "", sizes: "100vw" };
  const d = getImageProps({ ...common, src: `${BASE}/posters/hero-desktop.jpg`, width: 1600, height: 1000 }).props;
  const { srcSet, sizes, src } = getImageProps({ ...common, src: `${BASE}/posters/hero-mobile.jpg`, width: 780, height: 1688 }).props;
  return { desktop: d.srcSet, img: { srcSet, sizes, src } };
})();

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

export function Hero() {
  const t = useTranslations("hero");
  const sim = useMemo(() => new ParkingSim({ auto: true, seed: 5, initialFill: 0.62 }), []);
  useSim(sim);
  const s = sim.stats();
  const last = sim.transactions[0];
  // Scena 3D (three.js + construirea parcării) este costisitoare. Până la prima
  // interacțiune se afișează un cadru static al aceleiași scene; apoi scena
  // reală se montează și îl înlocuiește printr-o tranziție.
  const live = useActivated();
  const [ready, setReady] = useState(false);

  const lines = t.raw("titleLines") as string[];
  const hud = [
    { k: t("hud.free"), v: `${s.free}`, sub: `/ ${s.total}`, tone: "text-free" },
    { k: t("hud.occupancy"), v: `${Math.round(s.occupancy * 100)}`, sub: "%", tone: "text-fg" },
    {
      k: t("hud.equipment"),
      v: sim.gates.entry > 0.5 || sim.gates.exit > 0.5 ? t("hud.gateOpen") : t("hud.gateClosed"),
      sub: "",
      tone: "text-fg",
      small: true,
    },
    { k: t("hud.transaction"), v: last ? `${last.amount} lei` : "—", sub: last ? last.plate : "", tone: "text-fg", small: true },
  ];

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink" aria-labelledby="hero-title">
      <div className="absolute inset-0 -z-10">
        <picture>
          <source media="(min-width: 1024px)" srcSet={poster.desktop} />
          <img {...poster.img} alt="" loading="eager" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        </picture>
        {live && (
          <div data-hero-live className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
            <HeroCanvas sim={sim} label={t("sceneLabel")} signLabel={t("signLabel")} onReady={() => window.setTimeout(() => setReady(true), 250)} />
          </div>
        )}
        <div data-hero-shade className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,var(--color-ink)_0%,rgb(var(--ink-rgb)/0.55)_34%,rgb(var(--ink-rgb)/0)_60%,rgb(var(--ink-rgb)/0.85)_100%)] lg:bg-[linear-gradient(90deg,var(--color-ink)_0%,rgb(var(--ink-rgb)/0.86)_26%,rgb(var(--ink-rgb)/0)_58%),linear-gradient(0deg,rgb(var(--ink-rgb)/0.9)_0%,rgb(var(--ink-rgb)/0)_26%)]" />
      </div>

      <div className="wrap pointer-events-none flex flex-1 flex-col pt-28 lg:justify-center lg:pt-24">
        <div className="pointer-events-auto max-w-[54rem]">
          <p className="eyebrow hero-fade" style={{ animationDelay: "0.15s" }}>
            {t("eyebrow")}
          </p>
          <h1 id="hero-title" className="h-display mt-5">
            {lines.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <span className="hero-line block" style={{ animationDelay: `${0.05 + i * 0.08}s` }}>
                  {l}
                </span>
              </span>
            ))}
          </h1>
          <p className="lead hero-fade mt-6 max-w-xl text-fg/75" style={{ animationDelay: "0.2s" }}>
            {t("lead")}
          </p>
          <div className="hero-fade mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.3s" }}>
            <a href="#journey" className="btn btn-primary">
              {t("ctaExplore")} <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href="#demo" className="btn btn-ghost bg-ink/40 backdrop-blur-sm">
              {t("ctaDemo")} <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-fade wrap pb-6 lg:pb-9" style={{ animationDelay: "0.4s" }}>
        <div className="flex flex-col gap-3 border-t border-white/12 pt-4 sm:flex-row sm:items-end sm:justify-between">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-3 sm:flex sm:gap-12" aria-live="off">
            {hud.map((h) => (
              <div key={h.k}>
                <dt className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted">{h.k}</dt>
                <dd className={`num mt-1 ${h.small ? "text-base lg:text-lg" : "text-2xl lg:text-3xl"} ${h.tone}`}>
                  {h.v}
                  {h.sub && <span className="ml-1.5 text-sm text-muted">{h.sub}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <p className="sim-tag">{t("hud.simulated")}</p>
        </div>
      </div>
    </section>
  );
}
