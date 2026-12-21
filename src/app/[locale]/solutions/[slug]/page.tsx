import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { findSolution, getIndustry, getSolution, getSolutions } from "@/content";
import type { Locale } from "@/content/types";
import { absolute, pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { FlowDiagram } from "@/components/page/FlowDiagram";
import { JsonLd } from "@/components/page/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
import { site } from "@/site.config";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getSolutions(locale).map((s) => ({ locale, slug: s.slug })));
}

const hrefs = (id: Parameters<typeof getSolution>[1]) => ({
  ro: { pathname: "/solutions/[slug]", params: { slug: getSolution("ro", id).slug } },
  en: { pathname: "/solutions/[slug]", params: { slug: getSolution("en", id).slug } },
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const s = findSolution(locale, slug);
  if (!s) return {};
  return pageMetadata({ locale, title: s.metaTitle, description: s.metaDescription, hrefs: hrefs(s.id) });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const s = findSolution(locale, slug);
  if (!s) notFound();
  const t = await getTranslations("common");
  const p = await getTranslations("pages.solutions");
  const c = await getTranslations("cta");
  const self = hrefs(s.id)[locale];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: s.metaDescription,
          url: absolute(locale, self),
          provider: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <PageHero {...s.hero} crumbs={[{ label: p("eyebrow"), href: "/solutions" }, { label: s.name }]} />

      <section className="bg-ink pb-24 lg:pb-32" aria-labelledby="flow">
        <div className="wrap">
          <div className="rule pt-10">
            <p className="eyebrow">{t("howItWorks")}</p>
            <h2 id="flow" className="h-sub mt-3 max-w-2xl !text-[clamp(1.5rem,2.6vw,2.25rem)]">
              {s.flow.title}
            </h2>
            <div className="mt-12">
              <FlowDiagram steps={s.flow.steps} />
            </div>
          </div>
        </div>
      </section>

      <section className="paper py-20 lg:py-28" aria-labelledby="overview">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 id="overview" className="h-section !text-[clamp(1.8rem,3.2vw,2.75rem)]">
            {t("overview")}
          </h2>
          <div className="max-w-3xl space-y-5 text-[1.1rem] leading-relaxed text-paper-muted">
            {s.overview.map((x, i) => (
              <p key={i} className={i === 0 ? "text-[1.3rem] leading-snug text-paper-ink" : ""}>
                {x}
              </p>
            ))}
          </div>
        </div>
        <div className="wrap mt-20 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 className="h-section !text-[clamp(1.8rem,3.2vw,2.75rem)]">{t("features")}</h2>
          <dl className="grid gap-x-12 sm:grid-cols-2">
            {s.features.map((f) => (
              <div key={f.title} className="border-t border-paper-line py-5">
                <dt className="font-display text-lg">{f.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-paper-muted">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ink py-20 lg:py-28" aria-labelledby="benefits">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 id="benefits" className="h-section !text-[clamp(1.8rem,3.2vw,2.75rem)]">
            {t("benefits")}
          </h2>
          <ol>
            {s.benefits.map((b, i) => (
              <li key={b.title} className="rule grid gap-2 py-6 sm:grid-cols-[3.5rem_1fr]">
                <span className="num text-sm text-accent">0{i + 1}</span>
                <div>
                  <h3 className="h-sub">{b.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">{b.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="paper py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-sub">{t("equipment")}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.equipment.map((e) => (
                <li key={e} className="flex items-center gap-2 rounded-full border border-paper-line bg-white px-4 py-2 text-[0.92rem]">
                  <Check size={14} aria-hidden="true" /> {t(`equipmentNames.${e}`)}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-paper-muted">{s.equipmentNote}</p>
            <Link href={{ pathname: "/products", hash: "hardware" }} className="btn btn-ghost mt-6">
              {t("readMore")} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div>
            <h2 className="h-sub">{t("industries")}</h2>
            <ul className="mt-6">
              {s.industries.map((id) => {
                const ind = getIndustry(locale, id);
                return (
                  <li key={id} className="border-t border-paper-line">
                    <Link href={{ pathname: "/industries/[slug]", params: { slug: ind.slug } }} className="group flex items-center justify-between py-3.5 text-lg hover:text-[var(--color-accent-deep)]">
                      {ind.name}
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="wrap mt-20">
          <h2 className="h-sub">{t("related")}</h2>
          <ul className="mt-6 grid border-t border-paper-line md:grid-cols-3">
            {s.related.map((id) => {
              const r = getSolution(locale, id);
              return (
                <li key={id} className="border-b border-paper-line md:border-b-0 md:border-l md:first:border-l-0">
                  <Link href={{ pathname: "/solutions/[slug]", params: { slug: r.slug } }} className="group block py-6 md:px-8">
                    <span className="flex items-center gap-2 font-display text-xl group-hover:text-[var(--color-accent-deep)]">
                      {r.name} <ArrowRight size={16} aria-hidden="true" />
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-paper-muted">{r.short}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand title={s.cta.title} text={s.cta.text} primary={t("ctaConsult")} secondary={{ label: c("secondary"), href: "/solutions" }} />
    </>
  );
}
