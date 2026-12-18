import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { site } from "@/site.config";
import type { Locale } from "@/content/types";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Href = any;

export function absolute(locale: Locale, href: Href): string {
  const path = getPathname({ locale, href });
  const url = `${site.url}${path === "/" ? "" : path}`.replace(/\/$/, "") || site.url;
  // La exportul static paginile sunt servite cu slash final.
  return process.env.NEXT_PUBLIC_STATIC_EXPORT ? `${url}/` : url;
}

/**
 * Metadate complete pentru o pagină: titlu, descriere, canonical, hreflang RO/EN
 * și Open Graph. `hrefs` conține ruta paginii în fiecare limbă.
 */
export function pageMetadata(opts: { locale: Locale; title: string; description: string; hrefs: Record<Locale, Href>; absoluteTitle?: boolean }): Metadata {
  const { locale, title, description, hrefs } = opts;
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = absolute(l, hrefs[l]);
  languages["x-default"] = absolute(routing.defaultLocale, hrefs[routing.defaultLocale]);
  const url = absolute(locale, hrefs[locale]);
  const full = opts.absoluteTitle ? title : `${title} · ${site.name}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: full,
      description,
      locale: locale === "ro" ? "ro_RO" : "en_GB",
      alternateLocale: locale === "ro" ? ["en_GB"] : ["ro_RO"],
    },
    twitter: { card: "summary_large_image", title: full, description },
  };
}

export const same = (href: Href): Record<Locale, Href> => ({ ro: href, en: href });
