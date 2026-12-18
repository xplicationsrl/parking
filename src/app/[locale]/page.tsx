import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getIndustries, getSolution, getSolutions } from "@/content";
import type { Locale } from "@/content/types";
import { pageMetadata, same } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { Demo } from "@/components/home/Demo";
import { Ecosystem } from "@/components/home/Ecosystem";
import { IndustrySelector } from "@/components/home/IndustrySelector";
import { Benefits } from "@/components/home/Benefits";
import { Configurator } from "@/components/home/Configurator";
import { SolutionsIndex } from "@/components/page/SolutionsIndex";
import { CtaBand } from "@/components/ui/CtaBand";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, title: t("homeTitle"), description: t("homeDescription"), hrefs: same("/") });
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("cta");
  const p = await getTranslations("pages.solutions");
  const solutions = getSolutions(locale);
  const industries = getIndustries(locale).map((i) => ({
    id: i.id,
    slug: i.slug,
    name: i.name,
    short: i.short,
    highlights: i.highlights,
    solutions: i.solutions.slice(0, 4).map((id) => {
      const s = getSolution(locale, id);
      return { slug: s.slug, name: s.name };
    }),
  }));
  return (
    <>
      <Hero />
      <Journey />
      <Demo />
      <Ecosystem />
      <section className="bg-ink py-24 lg:py-36" aria-labelledby="sol-title">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow">{p("eyebrow")}</p>
              <h2 id="sol-title" className="h-section mt-4">
                {p("title")}
              </h2>
            </div>
            <p className="lead">{p("lead")}</p>
          </div>
          <div className="mt-12">
            <SolutionsIndex items={solutions} headingLevel="h3" />
          </div>
        </div>
      </section>
      <IndustrySelector items={industries} />
      <Benefits />
      <Configurator solutions={solutions.map(({ id, slug, name, short }) => ({ id, slug, name, short }))} />
      <CtaBand title={t("title")} text={t("text")} primary={t("primary")} secondary={{ label: t("secondary"), href: "/solutions" }} />
    </>
  );
}
