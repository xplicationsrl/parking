import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getIndustries } from "@/content";
import type { Locale } from "@/content/types";
import { pageMetadata, same } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { IndustryPlan } from "@/components/home/IndustryPlan";
import { CtaBand } from "@/components/ui/CtaBand";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.industries" });
  return pageMetadata({ locale, title: t("metaTitle"), description: t("metaDescription"), hrefs: same("/industries") });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.industries");
  const s = await getTranslations("industriesSection");
  const c = await getTranslations("cta");
  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} crumbs={[{ label: t("eyebrow") }]} />
      <section className="paper py-16 lg:py-24">
        <ul className="wrap grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
          {getIndustries(locale).map((i) => (
            <li key={i.id}>
              <Link href={{ pathname: "/industries/[slug]", params: { slug: i.slug } }} className="group block">
                <IndustryPlan id={i.id} title={s("planLabel", { name: i.name })} className="w-full rounded-2xl transition-transform duration-500 group-hover:-translate-y-1" />
                <h2 className="mt-5 flex items-center justify-between font-display text-2xl">
                  {i.name}
                  <ArrowUpRight size={20} className="text-paper-muted transition-colors group-hover:text-paper-ink" aria-hidden="true" />
                </h2>
                <p className="mt-2 leading-relaxed text-paper-muted">{i.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand title={c("title")} text={c("text")} primary={c("primary")} />
    </>
  );
}
