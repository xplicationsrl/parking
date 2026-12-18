"use client";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { type ReactNode, useEffect, useRef, useState } from "react";
import type { Quality } from "./World";

// React Three Fiber 9 folosește intern THREE.Clock, marcat ca depreciat în
// three r18x. Avertismentul nu ține de codul nostru și se repetă la fiecare
// canvas; îl filtrăm punctual, restul mesajelor three.js trec neschimbate.
THREE.setConsoleFunction((type: "log" | "warn" | "error", message: unknown, ...params: unknown[]) => {
  if (type === "warn" && typeof message === "string" && message.includes("THREE.Clock")) return;
  console[type](message, ...params);
});

let webglSupport: boolean | null = null;
export function hasWebGL(): boolean {
  if (webglSupport !== null) return webglSupport;
  try {
    const c = document.createElement("canvas");
    webglSupport = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

export function detectQuality(): Quality {
  if (typeof window === "undefined") return "high";
  const small = window.matchMedia("(max-width: 820px)").matches;
  const cores = navigator.hardwareConcurrency ?? 8;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  return small || cores <= 4 || mem <= 4 ? "low" : "high";
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

interface Props {
  children: (quality: Quality) => ReactNode;
  /** conținut afișat când WebGL nu este disponibil */
  fallback: ReactNode;
  camera: { position: [number, number, number]; fov: number };
  className?: string;
  label: string;
  /** dacă scena se redă continuu cât timp este vizibilă */
  animate?: boolean;
  onReady?: () => void;
  /** elemente DOM suprapuse peste scenă (poziționate de <Projector>) */
  overlay?: ReactNode;
}

/**
 * Canvas R3F cu: montare întârziată până aproape de viewport, suspendarea
 * redării când scena nu este vizibilă, DPR adaptiv și fallback fără WebGL.
 */
export function SceneCanvas({ children, fallback, camera, className, label, animate = true, onReady, overlay }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [supported, setSupported] = useState(true);
  const [quality, setQuality] = useState<Quality>("high");
  const [dpr, setDpr] = useState(1.5);

  useEffect(() => {
    setSupported(hasWebGL());
    const q = detectQuality();
    setQuality(q);
    setDpr(Math.min(window.devicePixelRatio, q === "high" ? 1.75 : 1.25));
    const el = host.current!;
    const nearObs = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "250px" });
    const visObs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 });
    nearObs.observe(el);
    visObs.observe(el);
    const onVis = () => setVisible((v) => v && !document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      nearObs.disconnect();
      visObs.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={host} className={className} role="img" aria-label={label}>
      {!supported ? (
        fallback
      ) : near ? (
        <Canvas
          shadows="percentage"
          dpr={dpr}
          frameloop={visible && animate ? "always" : visible ? "demand" : "never"}
          camera={{ ...camera, near: 0.5, far: 400 }}
          gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.05;
            onReady?.();
          }}
          style={{ touchAction: "pan-y" }}
        >
          <PerformanceMonitor
            onDecline={() => setDpr((d) => Math.max(0.85, d - 0.25))}
            onIncline={() => setDpr((d) => Math.min(quality === "high" ? 1.75 : 1.25, d + 0.25))}
          />
          {children(quality)}
        </Canvas>
      ) : null}
      {supported && near && overlay}
    </div>
  );
}
