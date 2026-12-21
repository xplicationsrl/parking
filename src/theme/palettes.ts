// Paletele propuse pentru identitatea vizuală. Culorile de stare (liber /
// ocupat / rezervat) rămân aceleași în toate variantele, fiind semantice.

export interface Palette {
  id: string;
  name: string;
  note: string;
  ink: string; // fundal principal (secțiuni închise)
  deep: string; // panouri puțin mai deschise decât fundalul
  surface: string;
  line: string;
  fg: string;
  muted: string;
  accent: string;
  accentHi: string; // hover pe butoane
  accentDeep: string; // accent lizibil pe fundal deschis
  onAccent: string; // text pe accent
  paper: string; // fundal secțiuni deschise
  paperInk: string;
  paperMuted: string;
  paperLine: string;
}

export const PALETTES: Palette[] = [
  {
    id: "cyan",
    name: "Cyan Tech",
    note: "Varianta actuală, din brief",
    ink: "#0b1017", deep: "#0f161f", surface: "#141d28", line: "#233040", fg: "#f5f7fa", muted: "#94a3b8",
    accent: "#00d4ff", accentHi: "#5fe4ff", accentDeep: "#0a6e86", onAccent: "#04141a",
    paper: "#f4f6f8", paperInk: "#0b1017", paperMuted: "#4b5a6b", paperLine: "#d9dfe6",
  },
  {
    id: "blue",
    name: "Electric Blue",
    note: "Mai corporate, sobru",
    ink: "#090e1a", deep: "#0d1424", surface: "#131b2e", line: "#222d47", fg: "#f4f6fb", muted: "#93a1bd",
    accent: "#4d8dff", accentHi: "#82adff", accentDeep: "#1d4ed8", onAccent: "#050b1a",
    paper: "#f3f5fa", paperInk: "#090e1a", paperMuted: "#4a566d", paperLine: "#d8deea",
  },
  {
    id: "violet",
    name: "Violet Signal",
    note: "Distinct față de competitori",
    ink: "#0c0b16", deep: "#12101f", surface: "#191729", line: "#2b2842", fg: "#f6f5fb", muted: "#a09db8",
    accent: "#9b8cff", accentHi: "#bdb2ff", accentDeep: "#5b3fd6", onAccent: "#0b0820",
    paper: "#f5f4f9", paperInk: "#0c0b16", paperMuted: "#55516b", paperLine: "#dddae8",
  },
  {
    id: "volt",
    name: "Graphite Volt",
    note: "Grafit neutru, accent galben-lime",
    ink: "#0c0d0d", deep: "#121413", surface: "#1a1c1b", line: "#2c302e", fg: "#f6f7f5", muted: "#9ea39f",
    accent: "#d4ff3a", accentHi: "#e3ff7d", accentDeep: "#4d6500", onAccent: "#0e1300",
    paper: "#f4f5f2", paperInk: "#0c0d0d", paperMuted: "#515650", paperLine: "#dcdfd8",
  },
  {
    id: "petrol",
    name: "Petrol Aqua",
    note: "Fundal verde-petrol, accent aqua",
    ink: "#07141a", deep: "#0a1b22", surface: "#10252d", line: "#1f3a44", fg: "#f2f8f9", muted: "#8fabb3",
    accent: "#3de0d0", accentHi: "#84ede2", accentDeep: "#0a7a73", onAccent: "#031614",
    paper: "#f1f6f6", paperInk: "#07141a", paperMuted: "#46595e", paperLine: "#d5e0e1",
  },
  {
    id: "coral",
    name: "Asphalt Coral",
    note: "Cald, cu fundal deschis crem",
    ink: "#100d0c", deep: "#171312", surface: "#201a18", line: "#362c29", fg: "#faf6f3", muted: "#b0a39c",
    accent: "#ff7a45", accentHi: "#ff9d75", accentDeep: "#c2410c", onAccent: "#1a0a03",
    paper: "#f7f3ee", paperInk: "#100d0c", paperMuted: "#5e524b", paperLine: "#e4dbd1",
  },
  {
    id: "mono",
    name: "Mono Ice",
    note: "Aproape monocrom, accent alb-gheață",
    ink: "#0a0c0f", deep: "#0f1216", surface: "#161a20", line: "#272d36", fg: "#f5f7fa", muted: "#939ba8",
    accent: "#dbeafe", accentHi: "#ffffff", accentDeep: "#1e3a5f", onAccent: "#0a0c0f",
    paper: "#f4f5f7", paperInk: "#0a0c0f", paperMuted: "#4d5563", paperLine: "#dadde3",
  },
];

export const DEFAULT_PALETTE = PALETTES[0];

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");

/** Variabilele CSS ale unei palete (aceleași nume ca în globals.css). */
export function paletteVars(p: Palette): Record<string, string> {
  return {
    "--color-ink": p.ink,
    "--color-deep": p.deep,
    "--color-surface": p.surface,
    "--color-line": p.line,
    "--color-fg": p.fg,
    "--color-muted": p.muted,
    "--color-accent": p.accent,
    "--color-accent-hi": p.accentHi,
    "--color-accent-deep": p.accentDeep,
    "--color-on-accent": p.onAccent,
    "--color-paper": p.paper,
    "--color-paper-ink": p.paperInk,
    "--color-paper-muted": p.paperMuted,
    "--color-paper-line": p.paperLine,
    "--ink-rgb": rgb(p.ink),
  };
}

export const LOGOS = [
  { id: "frame", name: "Spațiu marcat" },
  { id: "duo", name: "Monogramă PS" },
  { id: "orbit", name: "Orbită" },
  { id: "free", name: "Locul liber" },
  { id: "cutout", name: "P decupat" },
  { id: "iso", name: "Loc izometric" },
  { id: "split", name: "Text în două culori" },
  { id: "bay", name: "Loc cu indicator" },
  { id: "pin", name: "Pin de hartă" },
  { id: "barrier", name: "Barieră" },
  { id: "lot", name: "Locuri văzute de sus" },
  { id: "solid", name: "Monogramă plină" },
  { id: "route", name: "Traseu" },
  { id: "wordmark", name: "Doar text" },
] as const;
export type LogoId = (typeof LOGOS)[number]["id"];

export const STORAGE_KEY = "pk-theme";
