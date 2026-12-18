"use client";

import { SceneCanvas, prefersReducedMotion } from "@/three/SceneCanvas";
import { HeroScene } from "@/three/HeroScene";
import type { ParkingSim } from "@/sim/engine";
import { LotPlan } from "./LotPlan";

export default function HeroCanvas({ sim, label, signLabel, onReady }: { sim: ParkingSim; label: string; signLabel: string; onReady?: () => void }) {
  const reduced = prefersReducedMotion();
  return (
    <SceneCanvas
      className="absolute inset-0"
      label={label}
      animate={!reduced}
      onReady={onReady}
      camera={{ position: [50, 44, 70], fov: 30 }}
      fallback={<LotPlan title={label} status={(i) => sim.bays[i].status} className="absolute inset-0 size-full opacity-70" />}
    >
      {(q) => <HeroScene sim={sim} quality={q} signLabel={signLabel} reduced={reduced} />}
    </SceneCanvas>
  );
}
