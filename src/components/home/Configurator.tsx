"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { SolutionId } from "@/content/types";
import { ContactForm } from "@/components/forms/ContactForm";

type QId = "type" | "size" | "lanes" | "existing" | "anpr" | "barrierFree" | "payments" | "digital" | "sites";
const ORDER: QId[] = ["type", "size", "lanes", "existing", "anpr", "barrierFree", "payments", "digital", "sites"];
const MULTI: QId[] = ["payments"];

interface Q {
  title: string;
  hint?: string;
  options: { id: string; label: string }[];
}

export interface SolutionRef {
  id: SolutionId;
  slug: string;
  name: string;
  short: string;
}

/** Reguli orientative: răspunsuri → soluții și componente relevante. Fără prețuri. */
function recommend(a: Record<QId, string[]>): { solutions: SolutionId[]; components: string[]; notes: string[] } {
  const has = (q: QId, v: string) => a[q]?.includes(v);
  const sol = new Set<SolutionId>();
  const comp = new Set<string>();
  const notes: string[] = [];

  if (has("barrierFree", "yes")) {
    sol.add("free-flow").add("anpr");
    comp.add("anprCameras").add("signage");
    notes.push("legal");
  } else {
    sol.add("parcs");
    comp.add("barriers").add("terminals").add("intercom");
    if (has("barrierFree", "unsure")) notes.push("compare");
  }
  if (has("anpr", "yes") || has("anpr", "partial")) {
    sol.add("anpr");
    comp.add("anprCameras");
    if (!has("barrierFree", "yes")) sol.add("ticketless");
  }
  if (!has("anpr", "yes") && !has("barrierFree", "yes")) comp.add("readers");

  const pay = a.payments ?? [];
  if (pay.includes("cash") || pay.includes("card")) {
    sol.add("payments");
    comp.add("payStations");
  }
  if (pay.includes("mobile") || pay.includes("online")) {
    sol.add("payments");
    comp.add("mobilePayment");
  }
  if (pay.includes("validation")) {
    sol.add("digital");
    comp.add("validations");
  }
  if (has("digital", "both") || has("digital", "reservations")) {
    sol.add("digital");
    comp.add("reservations");
  }
  if (has("digital", "both") || has("digital", "subscriptions")) {
    sol.add("digital");
    comp.add("subscriptions");
  }

  sol.add("software");
  comp.add("management");
  if (has("sites", "multiple")) {
    sol.add("cloud");
    comp.add("multiSite");
  }
  if (has("size", "l") || has("size", "xl") || has("type", "retail") || has("type", "airport")) {
    sol.add("guidance");
    comp.add("guidance");
  }
  if (has("type", "logistics")) sol.add("logistics");
  if (has("type", "public")) sol.add("smart-city");
  if (has("type", "hotel")) comp.add("guestAccess");
  if (has("existing", "yes") || has("existing", "partial")) notes.push("audit");
  if (has("lanes", "many")) notes.push("lanes");
  return { solutions: [...sol], components: [...comp], notes };
}

export function Configurator({ solutions }: { solutions: SolutionRef[] }) {
  const t = useTranslations("configurator");
  const questions = t.raw("questions") as Record<QId, Q>;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<QId, string[]>>({} as Record<QId, string[]>);
  const [sending, setSending] = useState(false);
  const done = step >= ORDER.length;
  const qid = ORDER[Math.min(step, ORDER.length - 1)];
  const q = questions[qid];
  const multi = MULTI.includes(qid);
  const current = answers[qid] ?? [];

  const pick = (id: string) => {
    if (multi) {
      setAnswers((a) => ({ ...a, [qid]: current.includes(id) ? current.filter((x) => x !== id) : [...current, id] }));
    } else {
      setAnswers((a) => ({ ...a, [qid]: [id] }));
      setTimeout(() => setStep((s) => s + 1), 180);
    }
  };

  const result = done ? recommend(answers) : null;
  let summary = "";
  if (result) {
    const lines = ORDER.map((id) => {
      const labels = (answers[id] ?? []).map((v) => questions[id].options.find((o) => o.id === v)?.label).filter(Boolean);
      return `• ${questions[id].title} ${labels.join(", ") || "—"}`;
    });
    const sols = result.solutions.map((id) => solutions.find((s) => s.id === id)?.name).filter(Boolean);
    summary = [...lines, "", `${t("result.solutions")}: ${sols.join(", ")}`, `${t("result.components")}: ${result.components.map((c) => t(`components.${c}`)).join(", ")}`].join("\n");
  }

  const restart = () => {
    setAnswers({} as Record<QId, string[]>);
    setStep(0);
    setSending(false);
  };

  return (
    <section id="configurator" className="paper scroll-mt-20 py-24 lg:py-36" aria-labelledby="cfg-title">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-20">
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 id="cfg-title" className="h-section mt-4">
            {t("title")}
          </h2>
          <p className="lead mt-6">{t("lead")}</p>
          <p className="mt-6 text-sm text-paper-muted">{t("disclaimer")}</p>
        </div>

        <div className="rounded-3xl border border-paper-line bg-white p-6 sm:p-10">
          {!done ? (
            <>
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-paper-muted">
                <span aria-live="polite">{t("progress", { current: step + 1, total: ORDER.length })}</span>
                {step > 0 && (
                  <button type="button" onClick={() => setStep(step - 1)} className="flex items-center gap-1.5 hover:text-paper-ink">
                    <ArrowLeft size={14} aria-hidden="true" /> {t("back")}
                  </button>
                )}
              </div>
              <div className="mt-3 h-1 overflow-hidden rounded-full bg-paper-line" aria-hidden="true">
                <div className="h-full rounded-full bg-paper-ink transition-[width] duration-500" style={{ width: `${(step / ORDER.length) * 100}%` }} />
              </div>
              <fieldset className="mt-8">
                <legend className="h-sub !text-[clamp(1.4rem,2.4vw,2rem)]">{q.title}</legend>
                {q.hint && <p className="mt-2 text-sm text-paper-muted">{q.hint}</p>}
                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {q.options.map((o) => {
                    const on = current.includes(o.id);
                    return (
                      <button
                        key={o.id}
                        type="button"
                        role={multi ? "checkbox" : "radio"}
                        aria-checked={on}
                        onClick={() => pick(o.id)}
                        className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-[0.96rem] transition-colors ${
                          on ? "border-paper-ink bg-paper-ink text-paper" : "border-paper-line hover:border-paper-ink"
                        }`}
                      >
                        {o.label}
                        {on && <Check size={16} aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              {multi && (
                <button type="button" className="btn btn-primary mt-8" disabled={current.length === 0} onClick={() => setStep(step + 1)}>
                  {t("next")} <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </>
          ) : (
            result && (
              <div aria-live="polite">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper-muted">{t("result.eyebrow")}</p>
                  <button type="button" onClick={restart} className="flex items-center gap-1.5 text-xs text-paper-muted hover:text-paper-ink">
                    <RotateCcw size={13} aria-hidden="true" /> {t("restart")}
                  </button>
                </div>
                <h3 className="h-sub mt-3 !text-[clamp(1.4rem,2.4vw,2rem)]">{t("result.title")}</h3>

                <p className="mt-7 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper-muted">{t("result.solutions")}</p>
                <ul className="mt-2">
                  {result.solutions.map((id) => {
                    const s = solutions.find((x) => x.id === id);
                    if (!s) return null;
                    return (
                      <li key={id} className="border-t border-paper-line">
                        <Link href={{ pathname: "/solutions/[slug]", params: { slug: s.slug } }} className="group grid gap-1 py-3 sm:grid-cols-[14rem_1fr_auto] sm:items-center sm:gap-5">
                          <span className="font-display text-lg group-hover:text-[var(--color-accent-deep)]">{s.name}</span>
                          <span className="text-sm text-paper-muted">{s.short}</span>
                          <ArrowRight size={15} className="hidden sm:block" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-7 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper-muted">{t("result.components")}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {result.components.map((c) => (
                    <li key={c} className="rounded-full border border-paper-line px-3 py-1.5 text-[0.84rem]">
                      {t(`components.${c}`)}
                    </li>
                  ))}
                </ul>

                {result.notes.length > 0 && (
                  <ul className="mt-6 space-y-2 border-l-2 border-hold pl-4 text-sm text-paper-muted">
                    {result.notes.map((n) => (
                      <li key={n}>{t(`notes.${n}`)}</li>
                    ))}
                  </ul>
                )}
                <p className="mt-6 text-xs text-paper-muted">{t("result.disclaimer")}</p>

                {!sending ? (
                  <button type="button" className="btn btn-primary mt-8" onClick={() => setSending(true)}>
                    {t("result.send")} <ArrowRight size={16} aria-hidden="true" />
                  </button>
                ) : (
                  <div className="mt-10 border-t border-paper-line pt-8">
                    <h4 className="h-sub">{t("result.formTitle")}</h4>
                    <div className="mt-6">
                      <ContactForm configuration={summary} tone="paper" />
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
