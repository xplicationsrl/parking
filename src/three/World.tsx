"use client";

import * as THREE from "three";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { BAYS, BAY_D, BAY_W, ENTRY_X, EXIT_X, EQUIPMENT, GATE_Z, type BayStatus } from "@/sim/layout";
import { ACCENT, useSceneBackground } from "./themeColors";
import { GROUND, LAMPS, makeFacadeTextures, makeGroundTexture } from "./textures";
import { AnprCamera, Barrier, EvCharger, LampPost, PayStation, SignTotem, Terminal, mats } from "./Equipment";

export const BG = "#0B1017";

export type Quality = "high" | "low";

/** Iluminare: soare jos, cald, cu umbre lungi + lumină de cer rece. */
export function Lights({ quality }: { quality: Quality }) {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.42;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  const bg = useSceneBackground();
  const size = quality === "high" ? 2048 : 1024;
  return (
    <>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 75, 190]} />
      <hemisphereLight args={[0x7f9cc4, 0x161b21, 0.7]} />
      <directionalLight
        position={[-34, 30, 22]}
        intensity={2.6}
        color={0xffd9b0}
        castShadow
        shadow-mapSize={[size, size]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      >
        <orthographicCamera attach="shadow-camera" args={[-52, 52, 40, -40, 1, 120]} />
      </directionalLight>
      <directionalLight position={[30, 18, -30]} intensity={0.35} color={0x8fb7ff} />
    </>
  );
}

const STATUS_COLOR: Record<BayStatus, THREE.Color> = {
  free: new THREE.Color(0x22c55e),
  occupied: new THREE.Color(0xef4444),
  reserved: new THREE.Color(0xf5b83d),
};
const SELECT_COLOR = ACCENT;

export interface WorldProps {
  quality: Quality;
  gate: (g: "entry" | "exit") => number;
  scanning?: (g: "entry" | "exit") => number;
  freeCount: () => number;
  bayStatus: (id: number) => BayStatus;
  /** opacitatea suprapunerii colorate peste locuri (0…1) */
  overlay?: () => number;
  selected?: () => number;
  onBayClick?: (id: number) => void;
  signLabel?: string;
}

function BayLayer({ bayStatus, overlay, selected, onBayClick }: Pick<WorldProps, "bayStatus" | "overlay" | "selected" | "onBayClick">) {
  const leds = useRef<THREE.InstancedMesh>(null);
  const quads = useRef<THREE.InstancedMesh>(null);
  const cache = useRef<string[]>([]);
  const quadMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
    [],
  );
  const ledMat = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false }), []);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    BAYS.forEach((b, i) => {
      m.makeTranslation(b.x, 0.035, b.z - b.dir * (BAY_D / 2 - 0.18));
      leds.current!.setMatrixAt(i, m);
      m.makeTranslation(b.x, 0.02, b.z);
      quads.current!.setMatrixAt(i, m);
      leds.current!.setColorAt(i, STATUS_COLOR.free);
      quads.current!.setColorAt(i, STATUS_COLOR.free);
    });
    leds.current!.instanceMatrix.needsUpdate = true;
    quads.current!.instanceMatrix.needsUpdate = true;
    quads.current!.computeBoundingSphere();
  }, []);

  useFrame(() => {
    const sel = selected ? selected() : -1;
    let dirty = false;
    for (let i = 0; i < BAYS.length; i++) {
      const st = bayStatus(i);
      const key = st + (sel === i ? "*" : "");
      if (cache.current[i] !== key) {
        cache.current[i] = key;
        leds.current!.setColorAt(i, STATUS_COLOR[st]);
        quads.current!.setColorAt(i, sel === i ? SELECT_COLOR : STATUS_COLOR[st]);
        dirty = true;
      }
    }
    if (dirty) {
      leds.current!.instanceColor!.needsUpdate = true;
      quads.current!.instanceColor!.needsUpdate = true;
    }
    quadMat.opacity = overlay ? overlay() : 0.14;
  });

  const click = (e: ThreeEvent<MouseEvent>) => {
    if (!onBayClick || e.delta > 5 || e.instanceId === undefined) return;
    e.stopPropagation();
    onBayClick(e.instanceId);
  };

  return (
    <>
      <instancedMesh ref={leds} args={[undefined, undefined, BAYS.length]} material={ledMat} frustumCulled={false}>
        <boxGeometry args={[0.9, 0.03, 0.12]} />
      </instancedMesh>
      <instancedMesh
        ref={quads}
        args={[undefined, undefined, BAYS.length]}
        material={quadMat}
        frustumCulled={false}
        onClick={onBayClick ? click : undefined}
        onPointerOver={onBayClick ? () => (document.body.style.cursor = "pointer") : undefined}
        onPointerOut={onBayClick ? () => (document.body.style.cursor = "") : undefined}
      >
        <boxGeometry args={[BAY_W - 0.2, 0.01, BAY_D - 0.2]} />
      </instancedMesh>
    </>
  );
}

function Trees({ quality }: { quality: Quality }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const { geo, mat, spots } = useMemo(() => {
    const paint = (g: THREE.BufferGeometry, hex: number) => {
      const n = g.index ? g.toNonIndexed() : g;
      const c = new THREE.Color(hex);
      const count = n.attributes.position.count;
      const a = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) a.set([c.r, c.g, c.b], i * 3);
      n.setAttribute("color", new THREE.BufferAttribute(a, 3));
      n.deleteAttribute("uv");
      return n;
    };
    const trunk = new THREE.CylinderGeometry(0.12, 0.18, 2.4, 8);
    trunk.translate(0, 1.2, 0);
    const parts = [paint(trunk, 0x3a2e25)];
    const blobs: [number, number, number, number][] = [
      [0, 3.6, 0, 1.55],
      [0.8, 3.1, 0.3, 1.1],
      [-0.7, 3.2, -0.4, 1.15],
      [0.1, 4.5, -0.2, 1.05],
      [-0.2, 3.0, 0.8, 0.95],
    ];
    const detail = quality === "high" ? 3 : 2;
    for (const [x, y, z, r] of blobs) {
      const s = new THREE.IcosahedronGeometry(r, detail);
      const p = s.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const px = p.getX(i);
        const py = p.getY(i);
        const pz = p.getZ(i);
        const n = 1 + 0.09 * Math.sin(px * 5.1 + py * 3.3) * Math.cos(pz * 4.7 + px * 2.1);
        p.setXYZ(i, px * n, py * n * 0.92, pz * n);
      }
      const nrm = s.attributes.normal;
      for (let i = 0; i < p.count; i++) {
        const l = Math.hypot(p.getX(i), p.getY(i), p.getZ(i)) || 1;
        nrm.setXYZ(i, p.getX(i) / l, p.getY(i) / l, p.getZ(i) / l);
      }
      s.translate(x, y, z);
      parts.push(paint(s, 0x2c5236));
    }
    const geo = mergeGeometries(parts)!;
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
    const spots: [number, number][] = [];
    for (let x = -50; x <= 50; x += 7.5) {
      if (Math.abs(x - ENTRY_X) < 5 || Math.abs(x - EXIT_X) < 5) continue;
      spots.push([x + (x % 2 ? 0.8 : -0.6), 25.6]);
    }
    for (const z of [-10, 0, 10]) {
      spots.push([-28.4, z + 1.5], [28.4, z - 1]);
    }
    for (let x = -46; x <= 46; x += 11.5) spots.push([x, 40.2]);
    return { geo, mat, spots };
  }, [quality]);

  useLayoutEffect(() => {
    const d = new THREE.Object3D();
    const c = new THREE.Color();
    spots.forEach(([x, z], i) => {
      const k = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
      d.position.set(x, 0, z);
      d.rotation.y = k * 6.28;
      const s = 0.85 + k * 0.45;
      d.scale.set(s, s * (0.9 + k * 0.25), s);
      d.updateMatrix();
      ref.current!.setMatrixAt(i, d.matrix);
      c.setHSL(0, 0, 0.72 + k * 0.4);
      ref.current!.setColorAt(i, c);
    });
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [spots]);

  return <instancedMesh ref={ref} args={[geo, mat, spots.length]} castShadow receiveShadow frustumCulled={false} />;
}

function Building() {
  const { map, emissive } = useMemo(() => makeFacadeTextures(), []);
  const m = mats();
  const wall = useMemo(() => new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.8 }), []);
  const facade = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map,
        emissiveMap: emissive,
        emissive: 0xffffff,
        emissiveIntensity: 1.1,
        roughness: 0.35,
        metalness: 0.3,
      }),
    [map, emissive],
  );
  return (
    <group position={[0, 0, -24]}>
      <mesh position={[0, 5, 0]} material={wall} castShadow receiveShadow>
        <boxGeometry args={[48, 10, 11.5]} />
      </mesh>
      <mesh position={[0, 5, 5.76]} material={facade}>
        <planeGeometry args={[48, 10]} />
      </mesh>
      <mesh position={[0, 10.15, 0]} material={m.housing}>
        <boxGeometry args={[48.6, 0.3, 12.1]} />
      </mesh>
      {/* copertină intrare */}
      <mesh position={[0, 3.5, 7.6]} material={m.housing} castShadow>
        <boxGeometry args={[14, 0.22, 3.6]} />
      </mesh>
      <mesh position={[0, 3.37, 7.6]} material={m.warm}>
        <boxGeometry args={[13, 0.02, 0.12]} />
      </mesh>
      {[-6.6, 6.6].map((x) => (
        <mesh key={x} position={[x, 1.75, 9.1]} material={m.steel} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 3.5, 12]} />
        </mesh>
      ))}
    </group>
  );
}

function Curbs() {
  const curb = useMemo(() => new THREE.MeshStandardMaterial({ color: 0x565d66, roughness: 0.85 }), []);
  const hedge = useMemo(() => new THREE.MeshStandardMaterial({ color: 0x23412b, roughness: 1 }), []);
  const boxes: { p: [number, number, number]; s: [number, number, number]; h?: boolean }[] = [
    // insule la bariere
    { p: [ENTRY_X - 2.45, 0.08, GATE_Z + 0.6], s: [1.1, 0.16, 7.4] },
    { p: [ENTRY_X + 2.45, 0.08, GATE_Z + 0.6], s: [1.1, 0.16, 7.4] },
    { p: [EXIT_X - 2.45, 0.08, GATE_Z + 0.6], s: [1.1, 0.16, 7.4] },
    { p: [EXIT_X + 2.45, 0.08, GATE_Z + 0.6], s: [1.1, 0.16, 7.4] },
    // borduri perimetrale
    { p: [0, 0.07, 19.75], s: [33.6, 0.14, 0.3] },
    { p: [-26.65, 0.07, 2.5], s: [0.3, 0.14, 34] },
    { p: [26.65, 0.07, 2.5], s: [0.3, 0.14, 34] },
    // gard viu
    { p: [0, 0.45, 20.6], s: [33, 0.9, 0.9], h: true },
    { p: [-27.6, 0.45, 2.5], s: [0.9, 0.9, 32], h: true },
    { p: [27.6, 0.45, 2.5], s: [0.9, 0.9, 32], h: true },
    // capete de rând
    { p: [-16.2, 0.08, 2], s: [1.6, 0.16, 9.6] },
    { p: [16.2, 0.08, 2], s: [1.6, 0.16, 9.6] },
    { p: [-16.2, 0.4, 2], s: [0.9, 0.55, 8.6], h: true },
    { p: [16.2, 0.4, 2], s: [0.9, 0.55, 8.6], h: true },
  ];
  return (
    <>
      {boxes.map((b, i) => (
        <mesh key={i} position={b.p} material={b.h ? hedge : curb} castShadow receiveShadow>
          <boxGeometry args={b.s} />
        </mesh>
      ))}
    </>
  );
}

function Ground({ quality }: { quality: Quality }) {
  const tex = useMemo(() => makeGroundTexture(quality === "high" ? 34 : 17), [quality]);
  useEffect(() => () => tex.dispose(), [tex]);
  const w = GROUND.x1 - GROUND.x0;
  const d = GROUND.z1 - GROUND.z0;
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, 0]}>
        <planeGeometry args={[700, 700]} />
        <meshStandardMaterial color="#10171d" roughness={1} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[(GROUND.x0 + GROUND.x1) / 2, 0, (GROUND.z0 + GROUND.z1) / 2]} receiveShadow>
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial map={tex} roughness={0.92} metalness={0} />
      </mesh>
    </>
  );
}

/** Parcarea completă: teren, clădire, vegetație, echipamente și indicatori de ocupare. */
export function World(props: WorldProps) {
  const { quality, gate, scanning, freeCount, signLabel } = props;
  const E = EQUIPMENT;
  const evBays = useMemo(() => BAYS.filter((b) => b.ev), []);
  return (
    <group>
      <Ground quality={quality} />
      <Curbs />
      <Building />
      <Trees quality={quality} />
      {LAMPS.map(([x, z], i) => (
        <LampPost key={i} position={[x, 0, z]} rotation={i >= 6 ? Math.PI / 2 : 0} />
      ))}

      <Barrier position={[E.entryBarrier.x, 0.16, E.entryBarrier.z]} open={() => gate("entry")} />
      <Terminal position={[E.entryTerminal.x, 0.16, E.entryTerminal.z]} rotation={Math.PI / 2} />
      <AnprCamera position={[E.entryCamera.x, 0.16, E.entryCamera.z]} rotation={-0.25} scanning={scanning ? () => scanning("entry") : undefined} />

      <Barrier position={[E.exitBarrier.x, 0.16, E.exitBarrier.z]} rotation={Math.PI} open={() => gate("exit")} />
      <Terminal position={[E.exitTerminal.x, 0.16, E.exitTerminal.z]} rotation={-Math.PI / 2} />
      <AnprCamera position={[E.exitCamera.x, 0.16, E.exitCamera.z]} rotation={Math.PI - 0.25} scanning={scanning ? () => scanning("exit") : undefined} />

      <PayStation position={[E.payStation.x, 0, E.payStation.z]} />
      <SignTotem position={[E.sign.x, 0, E.sign.z]} rotation={0.5} value={freeCount} label={signLabel} />

      {evBays.map((b, i) =>
        i % 2 === 0 ? <EvCharger key={b.id} position={[b.x + BAY_W / 2, 0, b.z + b.dir * (BAY_D / 2 + 0.35)]} /> : null,
      )}

      <BayLayer {...props} />
    </group>
  );
}
