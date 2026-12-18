import type { ReactNode } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { absolute } from "@/lib/seo";
import type { Locale } from "@/content/types";
import { JsonLd } from "./JsonLd";

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface Crumb {
  label: string;
  href?: any;
}

/** Antet de pagină cu fir de navigare (vizibil + date structurate). */
export async function PageHero({ eyebrow, title, lead, crumbs, children }: { eyebrow: string; title: string; lead: string; crumbs: Crumb[]; children?: ReactNode }) {
  const t = await getTranslations("common");
  const locale = (await getLocale()) as Locale;
  const all: Crumb[] = [{ label: t("home"), href: "/" }, ...crumbs];
  return (
    <section className="bg-ink pb-16 pt-32 lg:pb-24 lg:pt-44">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: absolute(locale, c.href) } : {}),
          })),
        }}
      />
      <div className="wrap">
        <nav aria-label={t("breadcrumb")}>
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.82rem] text-muted">
            {all.map((c, i) => (
              <li key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={13} aria-hidden="true" />}
                {c.href && i < all.length - 1 ? (
                  <Link href={c.href} className="hover:text-fg">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-fg/80">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="h-display mt-5 !text-[clamp(2.3rem,5.2vw,4.75rem)]">{title}</h1>
          </div>
          <p className="lead">{lead}</p>
        </div>
        {children && <div className="mt-14">{children}</div>}
      </div>
    </section>
  );
}
