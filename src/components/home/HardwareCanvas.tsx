"use client";

import { useRef } from "react";
import { SceneCanvas, prefersReducedMotion } from "@/three/SceneCanvas";
import { HARDWARE, HardwareScene, type HardwareId } from "@/three/HardwareScene";

export default function HardwareCanvas({ id, labels, label }: { id: HardwareId; labels: string[]; label: string }) {
  const reduced = prefersReducedMotion();
  const els = useRef<(HTMLElement | null)[]>([]);
  return (
    <SceneCanvas
      className="absolute inset-0"
      label={label}
      camera={{ position: HARDWARE[id].cam, fov: 32 }}
      fallback={
        <ul className="absolute inset-0 flex flex-col justify-center gap-2 p-8 font-mono text-xs uppercase tracking-widest text-muted">
          {labels.map((l) => (
            <li key={l}>— {l}</li>
          ))}
        </ul>
      }
      overlay={
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {HARDWARE[id].anchors.map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                els.current[i] = el;
              }}
              className="absolute left-0 top-0"
              style={{ visibility: "hidden" }}
            >
              <div className="flex -translate-y-1/2 items-center">
                <span className="size-2 -translate-x-1/2 rounded-full bg-accent ring-4 ring-accent/20" />
                <span className="h-px w-6 bg-accent/60 sm:w-10" />
                <span className="whitespace-nowrap rounded-md bg-ink/90 px-2 py-1 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-fg sm:text-[0.68rem]">{labels[i] ?? ""}</span>
              </div>
            </div>
          ))}
        </div>
      }
    >
      {() => <HardwareScene id={id} labelEls={els} reduced={reduced} />}
    </SceneCanvas>
  );
}
