import { Info } from "lucide-react";
import type { SimplePage } from "@/content/types";
import { PageHero, type Crumb } from "./PageHero";

/** Redă paginile de conținut (despre, service, documentație, politici). */
export function SimplePageView({ page, crumbs, numbered = false }: { page: SimplePage; crumbs: Crumb[]; numbered?: boolean }) {
  return (
    <>
      <PageHero {...page.hero} crumbs={crumbs} />
      <div className="paper py-16 lg:py-24">
        <div className="wrap">
          {page.sections.map((s, i) => (
            <section key={i} className="grid gap-6 border-t border-paper-line py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:py-14">
              <h2 className="h-sub">
                {numbered && <span className="num mr-3 text-sm text-paper-muted">0{i + 1}</span>}
                {s.title}
              </h2>
              <div className="max-w-3xl">
                {s.paragraphs?.map((p, k) => (
                  <p key={k} className="mb-4 text-[1.05rem] leading-relaxed text-paper-muted">
                    {p}
                  </p>
                ))}
                {s.items && (
                  <dl className={s.paragraphs?.length ? "mt-6" : ""}>
                    {s.items.map((it) => (
                      <div key={it.title} className="border-t border-paper-line py-4 first:border-0 first:pt-0">
                        <dt className="font-display text-lg">{it.title}</dt>
                        <dd className="mt-1 leading-relaxed text-paper-muted">{it.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {s.note && (
                  <p className="mt-6 flex gap-3 rounded-xl border border-paper-line bg-white p-4 text-sm leading-relaxed text-paper-muted">
                    <Info size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                    {s.note}
                  </p>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
