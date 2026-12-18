import type { CompanyContent, Industry, IndustryId, Locale, Solution, SolutionId } from "./types";
import { solutions as roSolutions } from "./ro/solutions";
import { solutions as enSolutions } from "./en/solutions";
import { industries as roIndustries } from "./ro/industries";
import { industries as enIndustries } from "./en/industries";
import { company as roCompany } from "./ro/company";
import { company as enCompany } from "./en/company";

const data = {
  ro: { solutions: roSolutions, industries: roIndustries, company: roCompany },
  en: { solutions: enSolutions, industries: enIndustries, company: enCompany },
} satisfies Record<Locale, { solutions: Solution[]; industries: Industry[]; company: CompanyContent }>;

export const getSolutions = (l: Locale) => data[l].solutions;
export const getIndustries = (l: Locale) => data[l].industries;
export const getCompany = (l: Locale) => data[l].company;
export const getSolution = (l: Locale, id: SolutionId) => data[l].solutions.find((s) => s.id === id)!;
export const getIndustry = (l: Locale, id: IndustryId) => data[l].industries.find((s) => s.id === id)!;
export const findSolution = (l: Locale, slug: string) => data[l].solutions.find((s) => s.slug === slug);
export const findIndustry = (l: Locale, slug: string) => data[l].industries.find((s) => s.slug === slug);

/** slug în limba țintă pentru un slug din limba curentă (pentru comutatorul RO/EN) */
export function translateSlug(kind: "solutions" | "industries", from: Locale, to: Locale, slug: string): string | undefined {
  const item = (data[from][kind] as { id: string; slug: string }[]).find((x) => x.slug === slug);
  if (!item) return undefined;
  return (data[to][kind] as { id: string; slug: string }[]).find((x) => x.id === item.id)?.slug;
}
