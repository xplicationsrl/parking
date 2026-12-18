"use client";

import { useSyncExternalStore } from "react";

// „Activarea” paginii: prima interacțiune a vizitatorului (mișcare, atingere,
// tastă, scroll) sau, în lipsa ei, un interval de așteptare. Scenele 3D grele
// pornesc abia după acest moment, astfel încât încărcarea inițială și primul
// răspuns al paginii nu sunt blocate de three.js.

const EVENTS = ["pointermove", "pointerdown", "touchstart", "keydown", "scroll", "wheel"] as const;
const FALLBACK_MS = 8000;

let active = false;
let armed = false;
const listeners = new Set<() => void>();

function activate() {
  if (active) return;
  active = true;
  EVENTS.forEach((e) => window.removeEventListener(e, activate));
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!armed) {
    armed = true;
    EVENTS.forEach((e) => window.addEventListener(e, activate, { passive: true }));
    window.setTimeout(activate, FALLBACK_MS);
  }
  return () => listeners.delete(cb);
}

export function useActivated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => active,
    () => false,
  );
}
