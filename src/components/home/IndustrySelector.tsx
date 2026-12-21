"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { IndustryId } from "@/content/types";
import { IndustryPlan } from "./IndustryPlan";

export interface IndustryCard {
  id: IndustryId;
  slug: string;
  name: string;
  short: string;
  highlights: string[];
  solutions: { slug: string; name: string }[];
}

/** Selector interactiv: schimbă planul de situație și soluțiile evidențiate. */
export function IndustrySelector({ items }: { items: IndustryCard[] }) {
  const t = useTranslations("industriesSection");
  const [id, setId] = useState<IndustryId>(items[0].id);
  const cur = items.find((i) => i.id === id)!;
  return (
    <section className="paper py-24 lg:py-36" aria-labelledby="ind-title">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">{t("eyebrow")}</p>
            <h2 id="ind-title" className="h-section mt-4">
              {t("title")}
            </h2>
          </div>
          <p className="lead">{t("lead")}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
          <div role="tablist" aria-label={t("tablist")} aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
            {items.map((it, i) => (
              <button
                key={it.id}
                id={`ind-tab-${it.id}`}
                type="button"
                role="tab"
                aria-selected={id === it.id}
                aria-controls="ind-panel"
                tabIndex={id === it.id ? 0 : -1}
                onClick={() => setId(it.id)}
                onKeyDown={(e) => {
                  const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                  if (!d) return;
                  e.preventDefault();
                  const next = items[(i + d + items.length) % items.length].id;
                  setId(next);
                  document.getElementById(`ind-tab-${next}`)?.focus();
                }}
                className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-left text-[0.95rem] transition-colors lg:flex lg:items-center lg:justify-between lg:whitespace-normal lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-3 ${
                  id === it.id ? "border-paper-ink bg-paper-ink text-paper lg:bg-transparent lg:font-semibold lg:text-paper-ink" : "border-paper-line text-paper-muted hover:text-paper-ink"
                } lg:border-paper-line`}
              >
                {it.name}
                <span className={`hidden size-2 rounded-full bg-[var(--color-accent-deep)] transition-opacity lg:block ${id === it.id ? "opacity-100" : "opacity-0"}`} />
              </button>
            ))}
          </div>

          <div id="ind-panel" role="tabpanel" aria-labelledby={`ind-tab-${id}`} className="grid gap-8 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <div>
              <IndustryPlan key={id} id={id} title={t("planLabel", { name: cur.name })} className="w-full rounded-2xl" />
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-paper-muted">
                <li className="flex items-center gap-1.5">
                  <i className="size-2 rounded-full bg-free" /> {t("legend.free")}
                </li>
                <li className="flex items-center gap-1.5">
                  <i className="size-2 rounded-full bg-busy" /> {t("legend.occupied")}
                </li>
                <li className="flex items-center gap-1.5">
                  <i className="size-2 rounded-full bg-accent" /> {t("legend.equipment")}
                </li>
                <li>{t("legend.note")}</li>
              </ul>
            </div>
            <div>
              <h3 className="h-sub">{cur.name}</h3>
              <p className="mt-3 leading-relaxed text-paper-muted">{cur.short}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {cur.highlights.map((h) => (
                  <li key={h} className="rounded-full border border-paper-line px-3 py-1 text-[0.8rem]">
                    {h}
                  </li>
                ))}
              </ul>
              <p className="mt-7 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper-muted">{t("solutions")}</p>
              <ul className="mt-2">
                {cur.solutions.map((s) => (
                  <li key={s.slug} className="border-t border-paper-line">
                    <Link href={{ pathname: "/solutions/[slug]", params: { slug: s.slug } }} className="group flex items-center justify-between py-2.5 text-[0.95rem] hover:text-[var(--color-accent-deep)]">
                      {s.name}
                      <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={{ pathname: "/industries/[slug]", params: { slug: cur.slug } }} className="btn btn-primary mt-7">
                {t("more")} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
