"use client";

import { useSyncExternalStore } from "react";
import type { ParkingSim } from "./engine";

/** Reface componenta la fiecare eveniment discret al simulării. */
export function useSim(sim: ParkingSim): number {
  return useSyncExternalStore(sim.subscribe, sim.getVersion, sim.getVersion);
}
