import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getSolution } from "@/content";
import type { Locale } from "@/content/types";
import { pageMetadata, same } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { PhoneMock } from "@/components/home/PhoneMock";
import { CtaBand } from "@/components/ui/CtaBand";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.platform" });
  return pageMetadata({ locale, title: t("metaTitle"), description: t("metaDescription"), hrefs: same("/platform") });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.platform");
  const e = await getTranslations("ecosystem.digital");
  const c = await getTranslations("cta");
  const cm = await getTranslations("common");
  const features = e.raw("features") as { title: string; text: string }[];
  const audiences = t.raw("audiences") as { title: string; text: string }[];
  const related = (["digital", "payments", "cloud"] as const).map((id) => getSolution(locale, id));
  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} crumbs={[{ label: t("eyebrow") }]} />
      <section className="paper py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-section !text-[clamp(1.8rem,3.2vw,2.75rem)]">{e("title")}</h2>
            <div className="mt-12">
              <PhoneMock />
            </div>
          </div>
          <dl>
            {features.map((f) => (
              <div key={f.title} className="grid gap-1 border-t border-paper-line py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-display text-lg">{f.title}</dt>
                <dd className="leading-relaxed text-paper-muted">{f.text}</dd>
              </div>
            ))}
            <p className="border-t border-paper-line pt-4 text-sm text-paper-muted">{t("note")}</p>
          </dl>
        </div>
      </section>
      <section className="bg-ink py-20 lg:py-28">
        <div className="wrap">
          <h2 className="h-section !text-[clamp(1.8rem,3.2vw,2.75rem)]">{t("audiencesTitle")}</h2>
          <ol className="mt-10 grid md:grid-cols-3">
            {audiences.map((a, i) => (
              <li key={a.title} className="rule py-6 md:border-l md:border-t-0 md:border-white/10 md:px-8 md:first:border-l-0 md:first:pl-0">
                <span className="num text-sm text-accent">0{i + 1}</span>
                <h3 className="h-sub mt-2">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{a.text}</p>
              </li>
            ))}
          </ol>
          <h2 className="h-sub mt-20">{cm("related")}</h2>
          <ul className="mt-6 grid md:grid-cols-3 md:gap-x-10">
            {related.map((r) => (
              <li key={r.id} className="rule">
                <Link href={{ pathname: "/solutions/[slug]", params: { slug: r.slug } }} className="group block py-5">
                  <span className="flex items-center justify-between font-display text-xl group-hover:text-accent">
                    {r.name} <ArrowRight size={16} aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-muted">{r.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title={c("title")} text={c("text")} primary={c("primary")} />
    </>
  );
}
