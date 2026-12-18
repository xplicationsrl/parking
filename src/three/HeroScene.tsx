"use client";

import * as THREE from "three";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { ParkingSim } from "@/sim/engine";
import { Cars } from "./Cars";
import { Lights, World, type Quality } from "./World";

/** Scena din Hero: simulare autonomă, cameră cinematică, rotire limitată cu mouse-ul. */
export function HeroScene({ sim, quality, signLabel, reduced }: { sim: ParkingSim; quality: Quality; signLabel: string; reduced: boolean }) {
  const { camera, size } = useThree();
  const fine = useMemo(() => window.matchMedia("(pointer: fine)").matches, []);
  const t0 = useRef(0);

  // pe ecrane late scena este împinsă spre dreapta, lăsând loc titlului
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const wide = size.width >= 1024;
    if (wide) cam.setViewOffset(size.width, size.height, -size.width * 0.17, size.height * 0.03, size.width, size.height);
    else cam.setViewOffset(size.width, size.height, 0, -size.height * 0.16, size.width, size.height);
    cam.fov = wide ? 30 : size.width < 640 ? 46 : 38;
    cam.updateProjectionMatrix();
    return () => cam.clearViewOffset();
  }, [camera, size]);

  useFrame((_, dt) => {
    sim.step(reduced ? 0 : dt);
    t0.current += dt;
  });

  return (
    <>
      <Lights quality={quality} />
      <World
        quality={quality}
        gate={(g) => sim.gates[g]}
        scanning={(g) => {
          const c = sim.cars.find((x) => (g === "entry" ? x.phase === "entryWait" : x.phase === "exitWait"));
          return c && c.timer > 0 ? 1 : 0;
        }}
        freeCount={() => sim.stats().free}
        bayStatus={(i) => sim.bays[i].status}
        overlay={() => 0.05}
        signLabel={signLabel}
      />
      <Cars cars={() => sim.cars} />
      <OrbitControls
        makeDefault
        target={[0, 0, 5]}
        enabled={fine}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.35}
        minPolarAngle={0.75}
        maxPolarAngle={1.22}
        minAzimuthAngle={-0.15}
        maxAzimuthAngle={1.25}
        autoRotate={!reduced}
        autoRotateSpeed={0.12}
      />
    </>
  );
}
