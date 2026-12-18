import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getSolutions } from "@/content";
import type { Locale } from "@/content/types";
import { pageMetadata, same } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { SolutionsIndex } from "@/components/page/SolutionsIndex";
import { CtaBand } from "@/components/ui/CtaBand";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.solutions" });
  return pageMetadata({ locale, title: t("metaTitle"), description: t("metaDescription"), hrefs: same("/solutions") });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.solutions");
  const c = await getTranslations("cta");
  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} crumbs={[{ label: t("eyebrow") }]} />
      <section className="bg-ink pb-8">
        <div className="wrap">
          <SolutionsIndex items={getSolutions(locale)} />
        </div>
      </section>
      <CtaBand title={c("title")} text={c("text")} primary={c("primary")} />
    </>
  );
}
