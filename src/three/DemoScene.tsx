"use client";

import * as THREE from "three";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitImpl } from "three-stdlib";
import type { ParkingSim } from "@/sim/engine";
import { BAYS, EQUIPMENT } from "@/sim/layout";
import { Cars } from "./Cars";
import { Lights, World, type Quality } from "./World";
import { Projector } from "./Projector";

export type HotspotId = "barrier" | "terminal" | "anpr" | "paystation" | "sign" | "sensor" | "ev" | "exit";

const ev = BAYS.find((b) => b.ev)!;
export const HOTSPOTS: { id: HotspotId; pos: [number, number, number] }[] = [
  { id: "barrier", pos: [EQUIPMENT.entryBarrier.x + 2, 2.2, EQUIPMENT.entryBarrier.z] },
  { id: "terminal", pos: [EQUIPMENT.entryTerminal.x, 2.4, EQUIPMENT.entryTerminal.z + 0.6] },
  { id: "anpr", pos: [EQUIPMENT.entryCamera.x, 4.2, EQUIPMENT.entryCamera.z] },
  { id: "paystation", pos: [EQUIPMENT.payStation.x, 3, EQUIPMENT.payStation.z] },
  { id: "sign", pos: [EQUIPMENT.sign.x, 4.6, EQUIPMENT.sign.z] },
  { id: "sensor", pos: [BAYS[14].x, 1.2, BAYS[14].z + 2.3] },
  { id: "ev", pos: [ev.x + 1.25, 2.6, ev.z - 2.85] },
  { id: "exit", pos: [EQUIPMENT.exitBarrier.x - 2, 2.2, EQUIPMENT.exitBarrier.z] },
];

const POINTS = HOTSPOTS.map((h) => h.pos);

export interface DemoCommands {
  zoom: number;
  rotate: number;
}

const VIEW = {
  "3d": { pos: new THREE.Vector3(40, 36, 56), target: new THREE.Vector3(0, 0, 4) },
  "2d": { pos: new THREE.Vector3(0, 92, 4.4), target: new THREE.Vector3(0, 0, 4) },
};

export function DemoScene({
  sim,
  quality,
  mode,
  active,
  commands,
  selected,
  onBay,
  hotspotEls,
  signLabel,
}: {
  sim: ParkingSim;
  quality: Quality;
  mode: "3d" | "2d";
  active: boolean;
  commands: RefObject<DemoCommands>;
  selected: RefObject<number>;
  onBay: (id: number) => void;
  hotspotEls: RefObject<(HTMLElement | null)[]>;
  signLabel: string;
}) {
  const controls = useRef<OrbitImpl>(null);
  const { gl, camera, size } = useThree();
  const coarse = useMemo(() => window.matchMedia("(pointer: coarse)").matches, []);
  const fly = useRef(1);
  const first = useRef(true);

  useEffect(() => {
    // pe ecrane tactile, derularea verticală a paginii rămâne liberă
    if (coarse) gl.domElement.style.touchAction = "pan-y";
  });

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    fly.current = 0;
  }, [mode]);

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = size.width < 640 ? 44 : 34;
    cam.updateProjectionMatrix();
  }, [camera, size]);

  useFrame((_, dt) => {
    sim.step(dt);
    const c = controls.current;
    if (!c) return;
    if (fly.current < 1) {
      fly.current = Math.min(1, fly.current + dt * 1.4);
      const k = 1 - Math.exp(-dt * 6);
      camera.position.lerp(VIEW[mode].pos, k);
      c.target.lerp(VIEW[mode].target, k);
      if (fly.current >= 1) camera.position.copy(VIEW[mode].pos);
    }
    const cmd = commands.current;
    if (cmd && (cmd.zoom || cmd.rotate)) {
      const off = camera.position.clone().sub(c.target);
      if (cmd.zoom) off.multiplyScalar(Math.max(0.5, 1 - cmd.zoom * dt * 1.6));
      const len = off.length();
      if (len < c.minDistance) off.setLength(c.minDistance);
      if (len > c.maxDistance) off.setLength(c.maxDistance);
      if (cmd.rotate && mode === "3d") off.applyAxisAngle(THREE.Object3D.DEFAULT_UP, cmd.rotate * dt * 1.2);
      camera.position.copy(c.target).add(off);
    }
    c.update();
  });

  return (
    <>
      <Lights quality={quality} />
      <World
        quality={quality}
        gate={(g) => sim.gates[g]}
        scanning={(g) => {
          const car = sim.cars.find((x) => (g === "entry" ? x.phase === "entryWait" : x.phase === "exitWait"));
          return car && car.timer > 0 ? 1 : 0;
        }}
        freeCount={() => sim.stats().free}
        bayStatus={(i) => sim.bays[i].status}
        overlay={() => (mode === "2d" ? 0.5 : 0.2)}
        selected={() => selected.current ?? -1}
        onBayClick={onBay}
        signLabel={signLabel}
      />
      <Cars cars={() => sim.cars} />
      <Projector points={POINTS} els={hotspotEls} />
      <OrbitControls
        ref={controls}
        makeDefault
        target={[0, 0, 4]}
        enablePan={false}
        enableZoom={active}
        enableRotate={mode === "3d"}
        enableDamping
        dampingFactor={0.08}
        minDistance={20}
        maxDistance={120}
        minPolarAngle={mode === "2d" ? 0 : 0.25}
        maxPolarAngle={mode === "2d" ? 0.06 : 1.36}
        touches={{ ONE: coarse ? (-1 as unknown as THREE.TOUCH) : THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE }}
      />
    </>
  );
}
