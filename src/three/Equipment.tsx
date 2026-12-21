"use client";

import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { makeStripeTexture } from "./textures";
import { ACCENT, accentMaterial } from "./themeColors";

/* Echipamente de parcare modelate procedural. Proporțiile sunt generice,
   nu reproduc produsele unui anumit producător. */

let _m: ReturnType<typeof build> | null = null;
function create() {
  const m = build();
  // materialele de accent folosesc aceeași instanță de culoare, legată de paletă
  m.screen.emissive = ACCENT;
  m.cyan.color = ACCENT;
  return m;
}
function build() {
  return {
    housing: new THREE.MeshStandardMaterial({ color: 0x2b3038, metalness: 0.7, roughness: 0.38 }),
    housingLight: new THREE.MeshStandardMaterial({ color: 0xc9ced4, metalness: 0.75, roughness: 0.32 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x0c0e11, metalness: 0.3, roughness: 0.5 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x8f969e, metalness: 0.9, roughness: 0.3 }),
    screen: new THREE.MeshStandardMaterial({
      color: 0x05141c,
      emissive: 0x00d4ff,
      emissiveIntensity: 0.55,
      roughness: 0.15,
      metalness: 0.2,
    }),
    glassDark: new THREE.MeshStandardMaterial({ color: 0x05070a, metalness: 0.9, roughness: 0.08 }),
    cyan: new THREE.MeshBasicMaterial({ color: 0x00d4ff, toneMapped: false }),
    green: new THREE.MeshBasicMaterial({ color: 0x22c55e, toneMapped: false }),
    red: new THREE.MeshBasicMaterial({ color: 0xef4444, toneMapped: false }),
    warm: new THREE.MeshBasicMaterial({ color: 0xffd9a8, toneMapped: false }),
    ir: new THREE.MeshBasicMaterial({ color: 0xb01030, toneMapped: false }),
    concrete: new THREE.MeshStandardMaterial({ color: 0x4a515a, roughness: 0.9 }),
    stripe: new THREE.MeshStandardMaterial({ map: makeStripeTexture(), roughness: 0.5 }),
  };
}
export function mats() {
  if (!_m) _m = create();
  return _m;
}

type V3 = [number, number, number];

/** Barieră automată. `open` este citit la fiecare cadru (0 închis … 1 deschis). */
export function Barrier({
  position,
  rotation = 0,
  open,
  armLength = 3.9,
}: {
  position: V3;
  rotation?: number;
  open: () => number;
  armLength?: number;
}) {
  const m = mats();
  const arm = useRef<THREE.Group>(null);
  const led = useRef<THREE.Mesh>(null);
  useFrame(() => {
    const o = open();
    const e = o * o * (3 - 2 * o);
    if (arm.current) arm.current.rotation.z = e * 1.48;
    if (led.current) led.current.material = o > 0.5 ? m.green : m.red;
  });
  return (
    <group position={position} rotation-y={rotation}>
      <mesh position={[0, 0.04, 0]} material={m.concrete} receiveShadow>
        <boxGeometry args={[0.6, 0.08, 0.6]} />
      </mesh>
      <RoundedBox args={[0.36, 1.08, 0.36]} radius={0.04} smoothness={3} position={[0, 0.62, 0]} material={m.housing} castShadow />
      <RoundedBox args={[0.38, 0.06, 0.38]} radius={0.02} smoothness={2} position={[0, 1.18, 0]} material={m.housingLight} />
      <mesh ref={led} position={[0, 1.1, 0.185]} material={m.red}>
        <boxGeometry args={[0.26, 0.035, 0.01]} />
      </mesh>
      <mesh position={[0.2, 0.95, 0]} rotation-z={Math.PI / 2} material={m.steel}>
        <cylinderGeometry args={[0.09, 0.09, 0.08, 20]} />
      </mesh>
      <group ref={arm} position={[0.2, 0.95, 0]}>
        <mesh position={[armLength / 2, 0, 0]} material={m.stripe} castShadow>
          <boxGeometry args={[armLength, 0.09, 0.045]} />
        </mesh>
        <mesh position={[armLength / 2, -0.055, 0]} material={m.red}>
          <boxGeometry args={[armLength - 0.3, 0.012, 0.03]} />
        </mesh>
        <mesh position={[-0.28, 0, 0]} material={m.housing}>
          <boxGeometry args={[0.5, 0.13, 0.09]} />
        </mesh>
      </group>
    </group>
  );
}

/** Terminal de intrare/ieșire: ecran, cititor QR/card, interfon. */
export function Terminal({ position, rotation = 0 }: { position: V3; rotation?: number }) {
  const m = mats();
  return (
    <group position={position} rotation-y={rotation}>
      <mesh position={[0, 0.04, 0]} material={m.concrete} receiveShadow>
        <boxGeometry args={[0.55, 0.08, 0.5]} />
      </mesh>
      <RoundedBox args={[0.34, 1.32, 0.26]} radius={0.04} smoothness={3} position={[0, 0.74, 0]} material={m.housing} castShadow />
      <RoundedBox args={[0.36, 0.42, 0.05]} radius={0.02} smoothness={2} position={[0, 1.16, 0.13]} rotation-x={-0.22} material={m.dark} />
      <mesh position={[0, 1.19, 0.163]} rotation-x={-0.22} material={m.screen}>
        <planeGeometry args={[0.27, 0.19]} />
      </mesh>
      <mesh position={[0, 0.99, 0.158]} rotation-x={-0.22} material={m.glassDark}>
        <planeGeometry args={[0.12, 0.1]} />
      </mesh>
      <mesh position={[0, 0.99, 0.16]} rotation-x={-0.22} material={m.cyan}>
        <ringGeometry args={[0.062, 0.07, 24]} />
      </mesh>
      {/* interfon */}
      <mesh position={[-0.09, 0.78, 0.132]} material={m.steel}>
        <circleGeometry args={[0.028, 16]} />
      </mesh>
      <mesh position={[0.05, 0.78, 0.132]} material={m.dark}>
        <planeGeometry args={[0.12, 0.05]} />
      </mesh>
      {/* fantă */}
      <mesh position={[0, 0.64, 0.132]} material={m.dark}>
        <planeGeometry args={[0.16, 0.018]} />
      </mesh>
      <mesh position={[0, 1.415, 0]} material={m.cyan}>
        <boxGeometry args={[0.34, 0.015, 0.26]} />
      </mesh>
    </group>
  );
}

/** Automat de plată: ecran, card contactless, numerar, bon. */
export function PayStation({ position, rotation = 0 }: { position: V3; rotation?: number }) {
  const m = mats();
  return (
    <group position={position} rotation-y={rotation}>
      <mesh position={[0, 0.04, 0]} material={m.concrete} receiveShadow>
        <boxGeometry args={[1.1, 0.08, 0.8]} />
      </mesh>
      <RoundedBox args={[0.82, 1.8, 0.5]} radius={0.05} smoothness={3} position={[0, 0.98, 0]} material={m.housing} castShadow />
      <RoundedBox args={[0.9, 0.07, 0.7]} radius={0.02} smoothness={2} position={[0, 1.93, 0.08]} material={m.housingLight} castShadow />
      <mesh position={[0, 1.89, 0.3]} material={m.warm}>
        <boxGeometry args={[0.7, 0.012, 0.2]} />
      </mesh>
      <RoundedBox args={[0.66, 0.5, 0.04]} radius={0.02} smoothness={2} position={[0, 1.42, 0.25]} material={m.dark} />
      <mesh position={[0, 1.43, 0.272]} material={m.screen}>
        <planeGeometry args={[0.52, 0.36]} />
      </mesh>
      {/* cititor card */}
      <RoundedBox args={[0.2, 0.26, 0.06]} radius={0.02} smoothness={2} position={[0.2, 0.98, 0.26]} rotation-x={-0.3} material={m.dark} />
      <mesh position={[0.2, 1.02, 0.3]} rotation-x={-0.3} material={m.cyan}>
        <ringGeometry args={[0.045, 0.052, 24]} />
      </mesh>
      {/* numerar + bon */}
      <mesh position={[-0.2, 1.05, 0.252]} material={m.dark}>
        <planeGeometry args={[0.22, 0.03]} />
      </mesh>
      <mesh position={[-0.2, 0.95, 0.252]} material={m.dark}>
        <planeGeometry args={[0.22, 0.015]} />
      </mesh>
      <mesh position={[0, 0.6, 0.252]} material={m.dark}>
        <planeGeometry args={[0.5, 0.16]} />
      </mesh>
      <mesh position={[0, 0.3, 0.252]} material={m.steel}>
        <planeGeometry args={[0.7, 0.012]} />
      </mesh>
    </group>
  );
}

/** Cameră ANPR/LPR pe stâlp, cu iluminator IR. */
export function AnprCamera({
  position,
  rotation = 0,
  height = 2.9,
  scanning,
}: {
  position: V3;
  rotation?: number;
  height?: number;
  scanning?: () => number;
}) {
  const m = mats();
  const beam = useRef<THREE.Mesh>(null);
  const beamMat = useMemo(
    () =>
      accentMaterial({
        toneMapped: true,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );
  useFrame(({ clock }) => {
    const s = scanning ? scanning() : 0;
    beamMat.opacity = s * (0.1 + 0.06 * Math.sin(clock.elapsedTime * 14));
    if (beam.current) beam.current.visible = s > 0.01;
  });
  return (
    <group position={position} rotation-y={rotation}>
      <mesh position={[0, 0.05, 0]} material={m.concrete}>
        <cylinderGeometry args={[0.22, 0.24, 0.1, 20]} />
      </mesh>
      <mesh position={[0, height / 2, 0]} material={m.housingLight} castShadow>
        <cylinderGeometry args={[0.05, 0.06, height, 16]} />
      </mesh>
      <group position={[0, height, 0]} rotation-x={0.42}>
        <RoundedBox args={[0.2, 0.17, 0.42]} radius={0.03} smoothness={3} position={[0, 0.02, 0.12]} material={m.housing} castShadow />
        <mesh position={[0, 0.115, 0.16]} material={m.housingLight}>
          <boxGeometry args={[0.24, 0.02, 0.56]} />
        </mesh>
        <mesh position={[0, 0.02, 0.335]} material={m.glassDark}>
          <circleGeometry args={[0.055, 24]} />
        </mesh>
        <mesh position={[0, 0.02, 0.336]} material={m.ir}>
          <ringGeometry args={[0.06, 0.075, 24]} />
        </mesh>
        {/* fascicul de citire */}
        <mesh ref={beam} position={[0, 0.02, 3.4]} rotation-x={-Math.PI / 2} material={beamMat} visible={false}>
          <coneGeometry args={[1.25, 6.2, 4, 1, true]} />
        </mesh>
      </group>
    </group>
  );
}

/** Totem de semnalizare cu afișaj dinamic pentru locurile libere. */
export function SignTotem({
  position,
  rotation = 0,
  value,
  label = "LIBER",
}: {
  position: V3;
  rotation?: number;
  value: () => number;
  label?: string;
}) {
  const m = mats();
  const { tex, ctx } = useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = 256;
    cv.height = 512;
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return { tex: t, ctx: cv.getContext("2d")! };
  }, []);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), [tex]);
  const last = useRef(-1);
  useFrame(() => {
    const v = value();
    if (v === last.current) return;
    last.current = v;
    ctx.fillStyle = "#06090d";
    ctx.fillRect(0, 0, 256, 512);
    ctx.fillStyle = "#0f6fd6";
    ctx.beginPath();
    ctx.roundRect(48, 34, 160, 160, 18);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 130px Arial, sans-serif";
    ctx.fillText("P", 128, 120);
    ctx.fillStyle = "#93a3b5";
    ctx.font = "600 34px Arial, sans-serif";
    ctx.fillText(label, 128, 262);
    ctx.fillStyle = v > 0 ? "#22c55e" : "#ef4444";
    ctx.font = "700 150px Arial, sans-serif";
    ctx.fillText(String(v).padStart(2, "0"), 128, 380);
    tex.needsUpdate = true;
  });
  return (
    <group position={position} rotation-y={rotation}>
      <mesh position={[0, 0.06, 0]} material={m.concrete}>
        <boxGeometry args={[1.5, 0.12, 0.5]} />
      </mesh>
      <RoundedBox args={[1.3, 3.3, 0.24]} radius={0.05} smoothness={3} position={[0, 1.77, 0]} material={m.housing} castShadow />
      <mesh position={[0, 1.95, 0.123]} material={mat}>
        <planeGeometry args={[1.1, 2.2]} />
      </mesh>
      <mesh position={[0, 0.5, 0.123]} material={m.cyan}>
        <planeGeometry args={[1.1, 0.02]} />
      </mesh>
    </group>
  );
}

/** Stație de încărcare pentru vehicule electrice. */
export function EvCharger({ position, rotation = 0 }: { position: V3; rotation?: number }) {
  const m = mats();
  return (
    <group position={position} rotation-y={rotation}>
      <RoundedBox args={[0.34, 1.5, 0.22]} radius={0.05} smoothness={3} position={[0, 0.78, 0]} material={m.housingLight} castShadow />
      <mesh position={[0, 1.2, 0.112]} material={m.dark}>
        <planeGeometry args={[0.22, 0.3]} />
      </mesh>
      <mesh position={[0, 1.22, 0.114]} material={m.screen}>
        <planeGeometry args={[0.17, 0.12]} />
      </mesh>
      <mesh position={[0, 0.72, 0.113]} material={m.green}>
        <planeGeometry args={[0.03, 0.5]} />
      </mesh>
      <mesh position={[0.2, 0.95, 0]} material={m.dark}>
        <boxGeometry args={[0.07, 0.2, 0.1]} />
      </mesh>
      <mesh position={[0.21, 0.6, 0]} material={m.dark}>
        <torusGeometry args={[0.16, 0.018, 8, 20, Math.PI]} />
      </mesh>
    </group>
  );
}

/** Stâlp de iluminat. */
export function LampPost({ position, rotation = 0 }: { position: V3; rotation?: number }) {
  const m = mats();
  return (
    <group position={position} rotation-y={rotation}>
      <mesh position={[0, 3.4, 0]} material={m.housing} castShadow>
        <cylinderGeometry args={[0.06, 0.1, 6.8, 12]} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.75, 6.75, 0]}>
          <mesh material={m.housing}>
            <boxGeometry args={[1.5, 0.07, 0.24]} />
          </mesh>
          <mesh position={[s * 0.3, -0.04, 0]} material={m.warm}>
            <boxGeometry args={[0.8, 0.02, 0.18]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
