import * as THREE from "three";
import { useSyncExternalStore } from "react";
import { themeStore } from "@/theme/store";

/**
 * Culoarea de accent a scenelor. Este un singur obiect THREE.Color, partajat de
 * toate materialele de accent: schimbarea paletei îl actualizează pe loc.
 */
export const ACCENT = new THREE.Color(themeStore.get().palette.accent);
if (typeof window !== "undefined") themeStore.subscribe(() => ACCENT.set(themeStore.get().palette.accent));

/** Fundalul și ceața scenelor urmează culoarea de fundal a paletei. */
export function useSceneBackground(): string {
  return useSyncExternalStore(
    themeStore.subscribe,
    () => themeStore.get().palette.ink,
    () => themeStore.get().palette.ink,
  );
}

/** Fundalul vizualizatorului de echipamente (panoul puțin mai deschis). */
export function useScenePanel(): string {
  return useSyncExternalStore(
    themeStore.subscribe,
    () => themeStore.get().palette.deep,
    () => themeStore.get().palette.deep,
  );
}

/** Material emisiv simplu, legat de culoarea de accent a paletei. */
export function accentMaterial(params: THREE.MeshBasicMaterialParameters = {}): THREE.MeshBasicMaterial {
  const m = new THREE.MeshBasicMaterial({ toneMapped: false, ...params });
  m.color = ACCENT;
  return m;
}
