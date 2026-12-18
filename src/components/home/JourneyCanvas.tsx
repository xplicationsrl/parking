"use client";

import type { RefObject } from "react";
import { SceneCanvas, prefersReducedMotion } from "@/three/SceneCanvas";
import { JourneyScene } from "@/three/JourneyScene";
import type { ParkingSim } from "@/sim/engine";
import { LotPlan } from "./LotPlan";

export default function JourneyCanvas({ progress, sim, label, signLabel }: { progress: RefObject<number>; sim: ParkingSim; label: string; signLabel: string }) {
  const reduced = prefersReducedMotion();
  return (
    <SceneCanvas
      className="absolute inset-0"
      label={label}
      camera={{ position: [-9.5, 3.4, 37], fov: 40 }}
      fallback={<LotPlan title={label} status={(i) => sim.bays[i].status} className="absolute inset-0 size-full opacity-60" />}
    >
      {(q) => <JourneyScene progress={progress} quality={q} sim={sim} signLabel={signLabel} reduced={reduced} />}
    </SceneCanvas>
  );
}
