import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/content/types";
import { pageMetadata, same } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/site.config";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.contact" });
  return pageMetadata({ locale, title: t("metaTitle"), description: t("metaDescription"), hrefs: same("/contact") });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.contact");
  const next = t.raw("next") as string[];
  const hasDetails = site.email || site.phone || site.address || site.legalName;
  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} crumbs={[{ label: t("eyebrow") }]} />
      <section className="bg-ink pb-24 lg:pb-36">
        <div className="wrap grid gap-14 border-t border-white/10 pt-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-20">
          <ContactForm />
          <aside className="space-y-10">
            <div>
              <h2 className="eyebrow">{t("detailsTitle")}</h2>
              {hasDetails ? (
                <address className="mt-4 space-y-1.5 not-italic leading-relaxed text-fg/85">
                  {site.legalName && <p>{site.legalName}</p>}
                  {site.address && <p>{site.address}</p>}
                  {site.email && (
                    <p>
                      <a className="hover:text-accent" href={`mailto:${site.email}`}>
                        {site.email}
                      </a>
                    </p>
                  )}
                  {site.phone && (
                    <p>
                      <a className="hover:text-accent" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                        {site.phone}
                      </a>
                    </p>
                  )}
                </address>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-muted">{t("detailsPending")}</p>
              )}
            </div>
            <div>
              <h2 className="eyebrow">{t("nextTitle")}</h2>
              <ol className="mt-4">
                {next.map((n, i) => (
                  <li key={i} className="rule flex gap-4 py-3.5 text-[0.95rem] text-fg/85 first:border-0">
                    <span className="num text-accent">0{i + 1}</span> {n}
                  </li>
                ))}
              </ol>
            </div>
            <p className="text-sm text-muted">
              {t("configuratorHint")}{" "}
              <Link href={{ pathname: "/", hash: "configurator" }} className="inline-flex items-center gap-1.5 text-accent hover:underline">
                {t("configuratorLink")} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
