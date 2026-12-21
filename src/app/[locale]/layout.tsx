import { PALETTES, STORAGE_KEY, paletteVars } from "@/theme/palettes";
import { ThemePicker } from "@/theme/ThemePicker";
import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Space_Grotesk } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getIndustries, getSolutions } from "@/content";
import type { Locale } from "@/content/types";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/page/JsonLd";
import { site } from "@/site.config";
import "../globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-grotesk", display: "swap" });

const THEME_BOOT = `(function(){try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})||"{}"),v=${JSON.stringify(
  Object.fromEntries(PALETTES.map((p) => [p.id, paletteVars(p)])),
)}[s.palette];if(v)for(var k in v)document.documentElement.style.setProperty(k,v[k])}catch(e){}})()`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0B1017", colorScheme: "dark" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!hasLocale(routing.locales, raw)) notFound();
  const locale = raw as Locale;
  setRequestLocale(locale);
  const other: Locale = locale === "ro" ? "en" : "ro";

  const nav = (l: Locale) => ({
    solutions: getSolutions(l).map(({ id, slug, name, short }) => ({ id, slug, name, short })),
    industries: getIndustries(l).map(({ id, slug, name, short }) => ({ id, slug, name, short })),
  });
  const cur = nav(locale);
  const alt = nav(other);
  const map = (a: { id: string; slug: string }[], b: { id: string; slug: string }[]) => Object.fromEntries(a.map((x) => [x.slug, b.find((y) => y.id === x.id)!.slug]));

  return (
    <html lang={locale} className={`${inter.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <head>
        {/* Aplică paleta aleasă înainte de primul paint, ca să nu clipească varianta implicită. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body className="antialiased">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url }} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, inLanguage: locale }} />
        <NextIntlClientProvider>
          <Header solutions={cur.solutions} industries={cur.industries} slugMap={{ solutions: map(cur.solutions, alt.solutions), industries: map(cur.industries, alt.industries) }} />
          <main id="main">{children}</main>
          <Footer solutions={cur.solutions} industries={cur.industries} />
          <ThemePicker />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
