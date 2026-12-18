"use client";

import * as THREE from "three";
import { type RefObject, useMemo } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * Proiectează puncte 3D pe ecran și poziționează elemente DOM randate în
 * arborele React obișnuit (în afara canvas-ului). Înlocuiește <Html> din drei,
 * care creează rădăcini React separate și produce erori la demontare.
 */
export function Projector({ points, els }: { points: readonly (readonly [number, number, number])[]; els: RefObject<(HTMLElement | null)[]> }) {
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera, size }) => {
    const list = els.current;
    if (!list) return;
    for (let i = 0; i < points.length; i++) {
      const el = list[i];
      if (!el) continue;
      v.set(points[i][0], points[i][1], points[i][2]).project(camera);
      const visible = v.z > -1 && v.z < 1;
      el.style.visibility = visible ? "visible" : "hidden";
      if (visible) el.style.transform = `translate3d(${((v.x * 0.5 + 0.5) * size.width).toFixed(1)}px, ${((-v.y * 0.5 + 0.5) * size.height).toFixed(1)}px, 0)`;
    }
  });
  return null;
}
