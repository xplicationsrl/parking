import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { findIndustry, getIndustries, getIndustry, getSolution } from "@/content";
import type { IndustryId, Locale } from "@/content/types";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { IndustryPlan } from "@/components/home/IndustryPlan";
import { CtaBand } from "@/components/ui/CtaBand";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getIndustries(locale).map((s) => ({ locale, slug: s.slug })));
}

const hrefs = (id: IndustryId) => ({
  ro: { pathname: "/industries/[slug]", params: { slug: getIndustry("ro", id).slug } },
  en: { pathname: "/industries/[slug]", params: { slug: getIndustry("en", id).slug } },
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const s = findIndustry(locale, slug);
  if (!s) return {};
  return pageMetadata({ locale, title: s.metaTitle, description: s.metaDescription, hrefs: hrefs(s.id) });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const s = findIndustry(locale, slug);
  if (!s) notFound();
  const t = await getTranslations("common");
  const p = await getTranslations("pages.industries");
  const sec = await getTranslations("industriesSection");
  const c = await getTranslations("cta");

  return (
    <>
      <PageHero {...s.hero} crumbs={[{ label: p("eyebrow"), href: "/industries" }, { label: s.name }]}>
        <figure className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end">
          <IndustryPlan id={s.id} title={sec("planLabel", { name: s.name })} className="w-full rounded-2xl border border-white/10" />
          <figcaption>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">{t("illustrative")}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.highlights.map((h) => (
                <li key={h} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm">
                  {h}
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </PageHero>

      <section className="paper py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 className="h-section !text-[clamp(1.8rem,3.2vw,2.75rem)]">{t("context")}</h2>
          <div className="max-w-3xl space-y-5 text-[1.1rem] leading-relaxed text-paper-muted">
            {s.context.map((x, i) => (
              <p key={i} className={i === 0 ? "text-[1.3rem] leading-snug text-paper-ink" : ""}>
                {x}
              </p>
            ))}
          </div>
        </div>
        <div className="wrap mt-20 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 className="h-section !text-[clamp(1.8rem,3.2vw,2.75rem)]">{t("challenges")}</h2>
          <dl className="grid gap-x-12 sm:grid-cols-2">
            {s.challenges.map((f) => (
              <div key={f.title} className="border-t border-paper-line py-5">
                <dt className="font-display text-lg">{f.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-paper-muted">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ink py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 className="h-section !text-[clamp(1.8rem,3.2vw,2.75rem)]">{t("approach")}</h2>
          <ol>
            {s.approach.map((b, i) => (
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
        <div className="wrap mt-20">
          <h2 className="h-sub">{t("solutionsFor")}</h2>
          <ul className="mt-6 grid md:grid-cols-2 md:gap-x-14">
            {s.solutions.map((id) => {
              const r = getSolution(locale, id);
              return (
                <li key={id} className="rule">
                  <Link href={{ pathname: "/solutions/[slug]", params: { slug: r.slug } }} className="group block py-5">
                    <span className="flex items-center justify-between font-display text-xl group-hover:text-accent">
                      {r.name} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted">{r.short}</span>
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
