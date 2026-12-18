import type { MetadataRoute } from "next";
import { routing, type StaticPathname } from "@/i18n/routing";
import { getIndustries, getSolutions } from "@/content";
import { absolute } from "@/lib/seo";
import type { Locale } from "@/content/types";

const STATIC: StaticPathname[] = ["/", "/solutions", "/products", "/platform", "/industries", "/about", "/projects", "/service", "/documentation", "/contact", "/privacy", "/cookies"];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = routing.locales as readonly Locale[];
  const out: MetadataRoute.Sitemap = [];
  /* eslint-disable @typescript-eslint/no-explicit-any */
  const add = (hrefs: Record<Locale, any>, priority: number) => {
    const languages = Object.fromEntries(locales.map((l) => [l, absolute(l, hrefs[l])]));
    for (const l of locales) out.push({ url: absolute(l, hrefs[l]), lastModified: new Date(), changeFrequency: "monthly", priority, alternates: { languages } });
  };
  for (const p of STATIC) add({ ro: p, en: p }, p === "/" ? 1 : 0.7);
  for (const kind of ["solutions", "industries"] as const) {
    const get = kind === "solutions" ? getSolutions : getIndustries;
    for (const item of get("ro")) {
      const en = get("en").find((x) => x.id === item.id)!;
      add({ ro: { pathname: `/${kind}/[slug]`, params: { slug: item.slug } }, en: { pathname: `/${kind}/[slug]`, params: { slug: en.slug } } }, 0.8);
    }
  }
  return out;
}
