"use client";

import { type ComponentProps, useRef } from "react";
import { SceneCanvas } from "@/three/SceneCanvas";
import { DemoScene, HOTSPOTS, type HotspotId } from "@/three/DemoScene";
import { LotPlan } from "./LotPlan";

type P = Omit<ComponentProps<typeof DemoScene>, "quality" | "hotspotEls"> & {
  label: string;
  hotspot: HotspotId | null;
  onHotspot: (id: HotspotId) => void;
  hotspotLabel: (id: HotspotId) => string;
};

export default function DemoCanvas({ label, hotspot, onHotspot, hotspotLabel, ...p }: P) {
  const els = useRef<(HTMLElement | null)[]>([]);
  return (
    <SceneCanvas
      className="absolute inset-0"
      label={label}
      camera={{ position: [40, 36, 56], fov: 34 }}
      fallback={<LotPlan title={label} status={(i) => p.sim.bays[i].status} className="absolute inset-0 size-full" />}
      overlay={
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {HOTSPOTS.map((h, i) => (
            <div
              key={h.id}
              ref={(el) => {
                els.current[i] = el;
              }}
              className="absolute left-0 top-0"
              style={{ visibility: "hidden" }}
            >
              <button
                type="button"
                onClick={() => onHotspot(h.id)}
                aria-label={hotspotLabel(h.id)}
                aria-pressed={hotspot === h.id}
                className={`pointer-events-auto grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-xs font-bold transition-[background-color,color,scale] ${
                  hotspot === h.id ? "scale-125 border-accent bg-accent text-ink" : "border-accent/70 bg-ink/80 text-accent hover:bg-accent hover:text-ink"
                }`}
              >
                <span aria-hidden="true">+</span>
              </button>
            </div>
          ))}
        </div>
      }
    >
      {(q) => <DemoScene {...p} quality={q} hotspotEls={els} />}
    </SceneCanvas>
  );
}
