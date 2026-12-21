"use client";

import { NearViewport } from "@/components/ui/NearViewport";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CalendarCheck, Check, CreditCard, KeyRound, ScanLine, Smartphone, SquareParking, Store, Ticket, Users } from "lucide-react";
import { J, JOURNEY_BAY, JOURNEY_PLATE, makeJourneySim } from "@/sim/journey";
import { BAYS } from "@/sim/layout";
import { feeFor } from "@/sim/engine";

const JourneyCanvas = dynamic(() => import("./JourneyCanvas"), { ssr: false });

const STEPS = 6;
const PARKED_MIN = 95;

interface StepText {
  title: string;
  text: string;
  label: string;
}

export function Journey() {
  const t = useTranslations("journey");
  const steps = t.raw("steps") as StepText[];
  const sim = useMemo(() => makeJourneySim(), []);
  const base = sim.stats();
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const bar = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [flags, setFlags] = useState({ scanIn: false, parked: false, paid: false, scanOut: false });

  useEffect(() => {
    let kill = () => {};
    let cancelled = false;
    // GSAP + ScrollTrigger se descarcă abia când secțiunea se apropie de viewport
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const st = ScrollTrigger.create({
          trigger: section.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            const p = self.progress;
            progress.current = p;
            if (bar.current) bar.current.style.transform = `scaleX(${p})`;
            setStep(Math.min(STEPS - 1, Math.floor(p * STEPS)));
            const f = {
              scanIn: p > J.scanIn[0] + 0.02 && p < 0.165,
              parked: p >= J.parked[0],
              paid: p > 0.755,
              scanOut: p > J.scanOut[0] + 0.01,
            };
            setFlags((o) => (o.scanIn === f.scanIn && o.parked === f.parked && o.paid === f.paid && o.scanOut === f.scanOut ? o : f));
          },
        });
        kill = () => st.kill();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(section.current!);
    return () => {
      cancelled = true;
      io.disconnect();
      kill();
    };
  }, []);

  const goTo = (i: number) => {
    const el = section.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + span * ((i + 0.45) / STEPS), behavior: "smooth" });
  };

  const occupied = base.occupied + (flags.parked ? 1 : 0);
  const pct = Math.round((occupied / base.total) * 100);
  const fee = feeFor(PARKED_MIN);
  const bayLabel = BAYS[JOURNEY_BAY].label;
  const show = (i: number) => (step === i ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4");

  return (
    <section ref={section} id="journey" className="relative h-[560vh] bg-ink lg:h-[660vh]" aria-labelledby="journey-title">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <NearViewport className="absolute inset-0" margin="100% 0px" afterActivation>
            <JourneyCanvas progress={progress} sim={sim} label={t("sceneLabel")} signLabel={t("signLabel")} />
        </NearViewport>
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${step >= 2 && step <= 4 ? "opacity-100" : "opacity-60"} bg-[linear-gradient(180deg,rgb(var(--ink-rgb)/0.92)_0%,rgb(var(--ink-rgb)/0.35)_42%,rgb(var(--ink-rgb)/0.35)_58%,rgb(var(--ink-rgb)/0.9)_100%)] lg:bg-[linear-gradient(90deg,rgb(var(--ink-rgb)/0.94)_0%,rgb(var(--ink-rgb)/0.6)_30%,rgb(var(--ink-rgb)/0)_56%)]`}
        />

        <div className="wrap relative flex h-full flex-col pt-24 lg:justify-center lg:pt-16">
          <h2 id="journey-title" className="eyebrow">
            {t("eyebrow")}
          </h2>
          <ol className="relative mt-4 min-h-[13.5rem] max-w-[34rem] lg:min-h-[22rem]">
            {steps.map((s, i) => (
              <li key={i} className={`absolute inset-x-0 top-0 transition-[opacity,transform] duration-500 ${show(i)}`}>
                <p className="num text-sm text-muted">
                  <span className="text-accent">0{i + 1}</span> / 0{STEPS} · {s.label}
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.7rem,3.6vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.035em]">{s.title}</h3>
                <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-fg/75 lg:text-lg">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Suprapuneri contextuale */}
        <div className="pointer-events-none absolute inset-x-0 bottom-20 flex justify-center px-5 lg:inset-x-auto lg:bottom-auto lg:right-[max(4vw,calc((100vw-1440px)/2+4rem))] lg:top-1/2 lg:block lg:-translate-y-1/2 lg:px-0">
          {/* 1 — citire ANPR */}
          <div className={`absolute bottom-0 transition-[opacity,transform] duration-500 lg:bottom-auto lg:right-0 lg:top-0 lg:-translate-y-1/2 ${step === 0 && flags.scanIn ? "opacity-100" : "translate-y-3 opacity-0"}`}>
            <div className="panel flex items-center gap-4 px-5 py-4">
              <ScanLine className="text-accent" size={22} aria-hidden="true" />
              <div>
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted">{t("ui.anprRead")}</p>
                <p className="num mt-0.5 text-xl">{JOURNEY_PLATE}</p>
              </div>
              <span className="ml-3 flex items-center gap-1.5 rounded-full bg-free/15 px-3 py-1 text-xs font-semibold text-free">
                <Check size={13} aria-hidden="true" /> {t("ui.accessGranted")}
              </span>
            </div>
          </div>

          {/* 2 — legendă */}
          <div className={`absolute bottom-0 transition-[opacity,transform] duration-500 lg:bottom-auto lg:right-0 lg:top-0 lg:-translate-y-1/2 ${step === 1 ? "opacity-100" : "translate-y-3 opacity-0"}`}>
            <div className="panel flex items-center gap-5 px-5 py-3.5 text-sm">
              <span className="flex items-center gap-2">
                <i className="size-2.5 rounded-full bg-free" /> {t("ui.free")} <b className="num">{base.free}</b>
              </span>
              <span className="flex items-center gap-2">
                <i className="size-2.5 rounded-full bg-busy" /> {t("ui.occupied")} <b className="num">{base.occupied}</b>
              </span>
              <span className="flex items-center gap-2 text-accent">
                <i className="h-0.5 w-5 bg-accent" /> {bayLabel}
              </span>
            </div>
          </div>

          {/* 3 — management */}
          <div className={`absolute bottom-0 w-[min(92vw,25rem)] transition-[opacity,transform] duration-500 lg:bottom-auto lg:right-0 lg:top-0 lg:-translate-y-1/2 ${step === 2 ? "opacity-100" : "translate-y-3 opacity-0"}`}>
            <div className="panel p-5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted">{t("ui.dashboard")}</p>
                <p className="sim-tag">{t("ui.simulated")}</p>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <p className="num text-5xl">
                  {pct}
                  <span className="text-xl text-muted">%</span>
                </p>
                <p className="text-right text-sm text-muted">
                  <span className="num text-fg">{occupied}</span> / {base.total}
                  <br />
                  {t("ui.occupancy")}
                </p>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-accent transition-[width] duration-700" style={{ width: `${pct}%` }} />
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                <li className={`flex justify-between transition-opacity duration-500 ${flags.parked ? "opacity-100" : "opacity-0"}`}>
                  <span className="text-muted">
                    {t("ui.eventParked")} {bayLabel}
                  </span>
                  <span className="num">{JOURNEY_PLATE}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted">{t("ui.eventEntry")}</span>
                  <span className="num">{JOURNEY_PLATE}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted">{t("ui.equipment")}</span>
                  <span className="text-free">{t("ui.online")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* 4 — servicii digitale */}
          <div className={`absolute bottom-0 transition-[opacity,transform] duration-500 lg:bottom-auto lg:right-8 lg:top-0 lg:-translate-y-1/2 ${step === 3 ? "opacity-100" : "translate-y-3 opacity-0"}`}>
            <div className="w-[min(78vw,17.5rem)] rounded-[2rem] border border-white/15 bg-[var(--color-deep)] p-2.5 shadow-2xl">
              <div className="rounded-[1.5rem] bg-surface p-4">
                <div className="flex items-center justify-between">
                  <SquareParking size={20} className="text-accent" aria-hidden="true" />
                  <p className="sim-tag">{t("ui.simulated")}</p>
                </div>
                <p className="mt-4 text-xs text-muted">{t("ui.activeSession")}</p>
                <p className="num text-2xl">
                  {bayLabel} · {JOURNEY_PLATE}
                </p>
                <ul className="mt-4 hidden grid-cols-2 gap-2 text-[0.78rem] min-[420px]:grid lg:grid">
                  {(
                    [
                      [CalendarCheck, "reservations"],
                      [Ticket, "subscriptions"],
                      [Store, "validations"],
                      [Users, "visitors"],
                    ] as const
                  ).map(([Icon, k]) => (
                    <li key={k} className="rounded-xl border border-white/10 p-3">
                      <Icon size={18} className="text-accent" aria-hidden="true" />
                      <span className="mt-2 block font-medium leading-tight">{t(`ui.${k}`)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex items-center gap-2 rounded-xl bg-accent/10 px-3 py-2.5 text-[0.78rem] text-accent">
                  <KeyRound size={15} aria-hidden="true" /> {t("ui.visitorPass")}
                </p>
              </div>
            </div>
          </div>

          {/* 5 — plată */}
          <div className={`absolute bottom-0 w-[min(92vw,23rem)] transition-[opacity,transform] duration-500 lg:bottom-auto lg:right-0 lg:top-0 lg:-translate-y-1/2 ${step === 4 ? "opacity-100" : "translate-y-3 opacity-0"}`}>
            <div className="panel p-5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted">{t("ui.payment")}</p>
                <p className="sim-tag">{t("ui.simulated")}</p>
              </div>
              <p className="num mt-3 text-5xl">
                {fee} <span className="text-xl text-muted">lei</span>
              </p>
              <p className="mt-1 text-sm text-muted">{t("ui.duration", { minutes: PARKED_MIN })}</p>
              <ul className="mt-4 grid grid-cols-3 gap-2 text-center text-[0.74rem]">
                {(
                  [
                    [Smartphone, "payPhone"],
                    [CreditCard, "payCard"],
                    [SquareParking, "payStation"],
                  ] as const
                ).map(([Icon, k], i) => (
                  <li key={k} className={`rounded-xl border p-3 transition-colors duration-500 ${i === 0 && flags.paid ? "border-accent bg-accent/10 text-accent" : "border-white/10"}`}>
                    <Icon size={20} className="mx-auto" aria-hidden="true" />
                    <span className="mt-2 block leading-tight">{t(`ui.${k}`)}</span>
                  </li>
                ))}
              </ul>
              <p className={`mt-4 flex items-center gap-2 text-sm font-semibold text-free transition-opacity duration-500 ${flags.paid ? "opacity-100" : "opacity-0"}`}>
                <Check size={16} aria-hidden="true" /> {t("ui.paid")}
              </p>
            </div>
          </div>

          {/* 6 — ieșire */}
          <div className={`absolute bottom-0 transition-[opacity,transform] duration-500 lg:bottom-auto lg:right-0 lg:top-0 lg:-translate-y-1/2 ${step === 5 && flags.scanOut ? "opacity-100" : "translate-y-3 opacity-0"}`}>
            <div className="panel space-y-2.5 whitespace-nowrap px-5 py-4 text-sm">
              <p className="flex items-center gap-2.5">
                <Check size={16} className="text-free" aria-hidden="true" /> {t("ui.plateRecognised")} <span className="num ml-auto pl-4">{JOURNEY_PLATE}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Check size={16} className="text-free" aria-hidden="true" /> {t("ui.paymentVerified")}
              </p>
              <p className="flex items-center gap-2.5 font-semibold text-free">
                <Check size={16} aria-hidden="true" /> {t("ui.exitGranted")}
              </p>
            </div>
          </div>
        </div>

        {/* Navigație pe etape */}
        <nav aria-label={t("stepsNav")} className="wrap absolute inset-x-0 bottom-5 lg:bottom-8">
          <div className="relative h-px bg-white/15">
            <div ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-accent" />
          </div>
          <ul className="mt-3 grid grid-cols-6 gap-2">
            {steps.map((s, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={step === i ? "step" : undefined}
                  className={`w-full text-left font-mono text-[0.62rem] uppercase tracking-[0.12em] transition-colors lg:text-[0.68rem] ${step === i ? "text-accent" : "text-muted hover:text-fg"}`}
                >
                  0{i + 1}
                  <span className="ml-2 hidden lg:inline">{s.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
