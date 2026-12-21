"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Palette as PaletteIcon, RotateCcw, X } from "lucide-react";
import { LogoMark, LogoName } from "@/components/ui/Logo";
import { DEFAULT_PALETTE, LOGOS, PALETTES } from "./palettes";
import { themeStore, useTheme } from "./store";

/**
 * Unealtă de lucru pentru alegerea identității vizuale: schimbă pe loc paleta și
 * logo-ul pe tot site-ul. Nu face parte din site-ul final — se elimină după
 * alegere (vezi README). Folosește culori proprii, fixe, ca să rămână lizibilă
 * indiferent de paleta activă.
 */
export function ThemePicker() {
  const { palette, logo } = useTheme();
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  return (
    <div className="fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-3 font-sans">
      {open && (
        <div
          ref={panel}
          id="theme-picker"
          role="dialog"
          aria-label="Paletă și logo"
          className="max-h-[min(78svh,44rem)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-[#111418] p-4 text-[#f3f4f6] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]"
        >
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#9aa3af]">Identitate vizuală · probă</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Închide" className="grid size-8 place-items-center rounded-full hover:bg-white/10">
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <h2 className="mt-3 text-sm font-semibold">Paletă de culori</h2>
          <ul className="mt-2 grid grid-cols-[minmax(0,1fr)] gap-1.5">
            {PALETTES.map((p) => {
              const on = p.id === palette.id;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => themeStore.setPalette(p.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${on ? "border-white bg-white/10" : "border-white/10 hover:border-white/40"}`}
                  >
                    <span className="flex shrink-0 overflow-hidden rounded-md border border-white/20" aria-hidden="true">
                      {[p.ink, p.surface, p.accent, p.accentDeep, p.paper].map((c, i) => (
                        <span key={i} className="h-8 w-4" style={{ background: c }} />
                      ))}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{p.name}</span>
                      <span className="block truncate text-xs text-[#9aa3af]">{p.note}</span>
                    </span>
                    {on && <Check size={16} aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <h2 className="mt-5 text-sm font-semibold">Logo</h2>
          <ul className="mt-2 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-1.5">
            {LOGOS.map((l) => {
              const on = l.id === logo;
              return (
                <li key={l.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={l.name}
                    onClick={() => themeStore.setLogo(l.id)}
                    className={`flex h-full w-full flex-col gap-2 rounded-xl border px-3 py-3 text-left transition-colors ${on ? "border-white" : "border-white/10 hover:border-white/40"}`}
                    style={{ background: palette.ink, color: palette.fg }}
                  >
                    <span className="flex items-center gap-2">
                      <LogoMark id={l.id} size={26} />
                      <span className="font-display text-base font-semibold tracking-tight">
                        <LogoName id={l.id} accent={palette.accent} />
                      </span>
                    </span>
                    <span className="text-[0.7rem] opacity-60">{l.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
            <p className="text-xs text-[#9aa3af]" aria-live="polite">
              Ales: <span className="text-[#f3f4f6]">{palette.name}</span> · <span className="text-[#f3f4f6]">{LOGOS.find((l) => l.id === logo)?.name}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                themeStore.setPalette(DEFAULT_PALETTE.id);
                themeStore.setLogo(LOGOS[0].id);
              }}
              className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs hover:border-white/50"
            >
              <RotateCcw size={12} aria-hidden="true" /> Resetează
            </button>
          </div>
        </div>
      )}
      <button
        ref={toggle}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="theme-picker"
        className="flex items-center gap-2 rounded-full border border-white/20 bg-[#111418] px-4 py-2.5 text-sm font-medium text-[#f3f4f6] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] hover:border-white/60"
      >
        <PaletteIcon size={16} aria-hidden="true" />
        Paletă și logo
      </button>
    </div>
  );
}
