"use client";

import * as THREE from "three";
import { type RefObject, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { ParkingSim } from "@/sim/engine";
import { J, JOURNEY_BAY } from "@/sim/journey";
import { BAYS, EQUIPMENT, entryGateS, entryPath, entryStopS, exitPath, exitStopS, pathAt, reversePath, type Path } from "@/sim/layout";
import { Cars, type RenderCar } from "./Cars";
import { Lights, World, type Quality } from "./World";

const ramp = (p: number, a: number, b: number) => Math.max(0, Math.min(1, (p - a) / (b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
const seg = (p: number, a: number, b: number) => ease(ramp(p, a, b));

type Key = { p: number; pos: [number, number, number]; look: [number, number, number] };
const bay = BAYS[JOURNEY_BAY];
const KEYS: Key[] = [
  { p: 0, pos: [-9.5, 3.4, 37], look: [-21, 1, 27] },
  { p: 0.1, pos: [-12.5, 4.2, 30.5], look: [-20, 1.3, 21.5] },
  { p: 0.2, pos: [-9, 52, 26], look: [-4, 0, 6] },
  { p: 0.31, pos: [bay.x + 2, 38, bay.z + 17], look: [bay.x, 0, bay.z + 2] },
  { p: 0.41, pos: [bay.x + 9.5, 7.5, bay.z + 12.5], look: [bay.x, 0.7, bay.z] },
  { p: 0.6, pos: [bay.x - 8.5, 6, bay.z + 11], look: [bay.x, 0.7, bay.z] },
  { p: 0.74, pos: [EQUIPMENT.payStation.x + 4.6, 2.5, EQUIPMENT.payStation.z + 7.5], look: [EQUIPMENT.payStation.x, 1.25, EQUIPMENT.payStation.z] },
  { p: 0.87, pos: [31, 13, 1], look: [15, 0.5, 11] },
  { p: 0.95, pos: [12.5, 4.2, 12.5], look: [20, 1.3, 20.5] },
  { p: 1, pos: [33, 9, 44], look: [27, 1, 30] },
];

function ribbon(path: Path, width: number): THREE.BufferGeometry {
  const n = path.len.length;
  const pos = new Float32Array(n * 6);
  const idx: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1);
    const b = Math.min(n - 1, i + 1);
    const dx = path.pts[b * 2] - path.pts[a * 2];
    const dz = path.pts[b * 2 + 1] - path.pts[a * 2 + 1];
    const l = Math.hypot(dx, dz) || 1;
    const nx = (-dz / l) * width;
    const nz = (dx / l) * width;
    pos.set([path.pts[i * 2] + nx, 0.05, path.pts[i * 2 + 1] + nz, path.pts[i * 2] - nx, 0.05, path.pts[i * 2 + 1] - nz], i * 6);
    if (i < n - 1) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

export function JourneyScene({
  progress,
  quality,
  sim,
  signLabel,
  reduced,
}: {
  progress: RefObject<number>;
  quality: Quality;
  sim: ParkingSim;
  signLabel: string;
  reduced: boolean;
}) {
  const paths = useMemo(() => {
    const pin = entryPath(bay);
    const pout = exitPath(bay);
    return { pin, rev: reversePath(bay), pout, stopIn: entryStopS(pin), gateIn: entryGateS(pin), stopOut: exitStopS(pout) };
  }, []);
  const hero = useMemo<RenderCar>(() => ({ pose: { x: 0, z: 0, heading: 0 }, color: 1, variant: 0 }), []);
  const list = useMemo(() => [...sim.cars, hero], [sim, hero]);
  const routeGeo = useMemo(() => ribbon(paths.pin, 0.16), [paths]);
  const routeMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0, toneMapped: false, depthWrite: false, side: THREE.DoubleSide }),
    [],
  );
  const state = useRef({ p: 0, s: 0 });
  const target = useMemo(() => ({ pos: new THREE.Vector3(), look: new THREE.Vector3(), curLook: new THREE.Vector3(), init: false }), []);

  useFrame(({ camera }, dt) => {
    const p = progress.current ?? 0;
    state.current.p = p;
    const { pin, rev, pout, stopIn, gateIn, stopOut } = paths;

    // poziția vehiculului
    if (p < J.parked[1]) {
      let s = 6 + (stopIn - 6) * seg(p, 0, 0.06);
      s += (gateIn + 8 - stopIn) * seg(p, 0.112, 0.19);
      s += (pin.total - 7 - (gateIn + 8)) * seg(p, 0.19, 0.3);
      s += 7 * seg(p, 0.3, J.parked[0]);
      state.current.s = s;
      pathAt(pin, s, hero.pose);
    } else if (p < 0.885) {
      pathAt(rev, rev.total * seg(p, J.parked[1], 0.885), hero.pose);
    } else {
      const s = stopOut * seg(p, 0.885, 0.935) + 26 * seg(p, 0.962, 1);
      pathAt(pout, s, hero.pose);
    }

    // traseul de ghidare
    const vis = seg(p, 0.165, 0.2) * (1 - seg(p, 0.355, 0.385));
    routeMat.opacity = vis * 0.85;
    const start = Math.floor(state.current.s / 0.25) * 6;
    routeGeo.setDrawRange(Math.min(start + 12, routeGeo.index!.count), Infinity);

    // camera
    let i = 0;
    while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++;
    const a = KEYS[i];
    const b = KEYS[i + 1];
    const t = seg(p, a.p, b.p);
    target.pos.set(a.pos[0] + (b.pos[0] - a.pos[0]) * t, a.pos[1] + (b.pos[1] - a.pos[1]) * t, a.pos[2] + (b.pos[2] - a.pos[2]) * t);
    target.look.set(a.look[0] + (b.look[0] - a.look[0]) * t, a.look[1] + (b.look[1] - a.look[1]) * t, a.look[2] + (b.look[2] - a.look[2]) * t);
    const k = reduced || !target.init ? 1 : 1 - Math.exp(-dt * 5);
    target.init = true;
    camera.position.lerp(target.pos, k);
    target.curLook.lerp(target.look, k);
    camera.lookAt(target.curLook);
  });

  const parkedNow = () => state.current.p >= J.parked[0] && state.current.p < J.parked[1];

  return (
    <>
      <Lights quality={quality} />
      <World
        quality={quality}
        gate={(g) => {
          const p = state.current.p;
          return g === "entry" ? seg(p, 0.095, 0.122) * (1 - seg(p, 0.2, 0.24)) : seg(p, 0.95, 0.972);
        }}
        scanning={(g) => {
          const p = state.current.p;
          const w = g === "entry" ? J.scanIn : J.scanOut;
          return p > w[0] && p < w[1] ? 1 : 0;
        }}
        freeCount={() => sim.stats().free - (parkedNow() ? 1 : 0)}
        bayStatus={(id) => (id === JOURNEY_BAY ? (parkedNow() ? "occupied" : "free") : sim.bays[id].status)}
        overlay={() => 0.05 + 0.42 * seg(state.current.p, 0.165, 0.21) * (1 - seg(state.current.p, 0.42, 0.47))}
        signLabel={signLabel}
      />
      <Cars cars={() => list} />
      <mesh geometry={routeGeo} material={routeMat} frustumCulled={false} />
    </>
  );
}
