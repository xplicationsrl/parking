export type Locale = "ro" | "en";

export type SolutionId =
  | "parcs"
  | "free-flow"
  | "anpr"
  | "ticketless"
  | "payments"
  | "guidance"
  | "software"
  | "digital"
  | "ev"
  | "smart-city"
  | "logistics"
  | "cloud";

export type IndustryId =
  | "airports"
  | "retail"
  | "hotels"
  | "offices"
  | "residential"
  | "hospitals"
  | "municipalities"
  | "universities"
  | "stations"
  | "logistics"
  | "venues"
  | "tourism";

export type EquipmentId =
  | "barrier"
  | "entry-terminal"
  | "exit-terminal"
  | "pay-station"
  | "anpr-camera"
  | "reader"
  | "intercom"
  | "signage"
  | "bay-sensor"
  | "ev-charger"
  | "validator"
  | "handheld";

export type FlowIcon =
  | "car"
  | "camera"
  | "barrier"
  | "ticket"
  | "qr"
  | "card"
  | "phone"
  | "server"
  | "cloud"
  | "sign"
  | "sensor"
  | "plug"
  | "truck"
  | "chart"
  | "check"
  | "building";

export interface TitledText {
  title: string;
  text: string;
}

export interface Solution {
  id: SolutionId;
  /** URL slug, localized, lowercase ASCII with hyphens */
  slug: string;
  name: string;
  /** one sentence used on cards and in the mega menu, max ~140 characters */
  short: string;
  metaTitle: string;
  metaDescription: string;
  hero: { eyebrow: string; title: string; lead: string };
  /** 2–3 paragraphs */
  overview: string[];
  flow: { title: string; steps: (TitledText & { icon: FlowIcon })[] };
  features: TitledText[];
  benefits: TitledText[];
  equipment: EquipmentId[];
  /** caveat about compatibility, which is confirmed per project */
  equipmentNote: string;
  industries: IndustryId[];
  related: SolutionId[];
  cta: TitledText;
}

export interface Industry {
  id: IndustryId;
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  hero: { eyebrow: string; title: string; lead: string };
  /** 2 paragraphs describing the operating context */
  context: string[];
  challenges: TitledText[];
  approach: TitledText[];
  solutions: SolutionId[];
  /** 3–4 short labels (max 4 words each) shown in the interactive selector */
  highlights: string[];
  cta: TitledText;
}

export interface PageSection {
  title: string;
  paragraphs?: string[];
  items?: TitledText[];
  /** shown in a highlighted box, e.g. "to be confirmed by the company" */
  note?: string;
}

export interface SimplePage {
  metaTitle: string;
  metaDescription: string;
  hero: { eyebrow: string; title: string; lead: string };
  sections: PageSection[];
}

export interface CompanyContent {
  about: SimplePage;
  projects: SimplePage;
  service: SimplePage;
  documentation: SimplePage;
  privacy: SimplePage;
  cookies: SimplePage;
}
