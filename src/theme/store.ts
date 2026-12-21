"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_PALETTE, LOGOS, PALETTES, STORAGE_KEY, paletteVars, type LogoId, type Palette } from "./palettes";

// Alegerea curentă de paletă și logo. Trăiește în afara React pentru a putea fi
// citită și de scenele three.js; se păstrează în localStorage.

interface State {
  palette: Palette;
  logo: LogoId;
}

const initial: State = { palette: DEFAULT_PALETTE, logo: LOGOS[0].id };
let state: State = initial;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as { palette?: string; logo?: string };
    state = {
      palette: PALETTES.find((p) => p.id === saved.palette) ?? DEFAULT_PALETTE,
      logo: LOGOS.find((l) => l.id === saved.logo)?.id ?? LOGOS[0].id,
    };
  } catch {
    /* localStorage indisponibil: rămâne varianta implicită */
  }
}

function commit(next: State) {
  state = next;
  const root = document.documentElement;
  for (const [k, v] of Object.entries(paletteVars(next.palette))) root.style.setProperty(k, v);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ palette: next.palette.id, logo: next.logo }));
  } catch {
    /* ignorat */
  }
  listeners.forEach((l) => l());
}

export const themeStore = {
  get(): State {
    load();
    return state;
  },
  subscribe(cb: () => void) {
    load();
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
  setPalette(id: string) {
    const palette = PALETTES.find((p) => p.id === id);
    if (palette) commit({ ...themeStore.get(), palette });
  },
  setLogo(logo: LogoId) {
    commit({ ...themeStore.get(), logo });
  },
};

export function useTheme(): State {
  return useSyncExternalStore(
    themeStore.subscribe,
    themeStore.get,
    () => initial,
  );
}
