import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getCompany } from "@/content";
import type { Locale } from "@/content/types";
import { pageMetadata, same } from "@/lib/seo";
import { SimplePageView } from "@/components/page/SimplePageView";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const p = getCompany(locale).projects;
  return pageMetadata({ locale, title: p.metaTitle, description: p.metaDescription, hrefs: same("/projects") });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const n = await getTranslations("nav");
  const f = await getTranslations("footer");
  void n;
  void f;
  return <SimplePageView page={getCompany(locale).projects} crumbs={[{ label: f("projects") }]} />;
}
