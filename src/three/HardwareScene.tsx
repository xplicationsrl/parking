"use client";

import * as THREE from "three";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, RoundedBox } from "@react-three/drei";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Projector } from "./Projector";
import { useScenePanel } from "./themeColors";
import { useTheme } from "@/theme/store";
import { AnprCamera, Barrier, PayStation, SignTotem, Terminal, mats } from "./Equipment";

export type HardwareId = "barrier" | "terminal" | "paystation" | "anpr" | "signage" | "monitoring";

interface Def {
  /** puncte de ancorare pentru etichete */
  anchors: [number, number, number][];
  cam: [number, number, number];
  look: [number, number, number];
}

export const HARDWARE: Record<HardwareId, Def> = {
  barrier: { anchors: [[0, 0.72, 0.2], [2.4, 1.0, 0], [0, 1.12, 0.2], [0, 0.4, 0.2]], cam: [2.6, 2.4, 8.4], look: [1.9, 1.25, 0] },
  terminal: { anchors: [[0, 1.2, 0.18], [0, 0.98, 0.18], [-0.09, 0.78, 0.15], [0, 0.64, 0.15]], cam: [1.5, 1.6, 2.7], look: [0, 0.85, 0] },
  paystation: { anchors: [[0, 1.45, 0.28], [0.2, 1.0, 0.3], [-0.2, 1.03, 0.26], [0, 0.6, 0.26]], cam: [2, 1.9, 3.6], look: [0, 1.05, 0] },
  anpr: { anchors: [[0, 2.95, 0.34], [0, 3.06, 0.1], [0, 1.5, 0.06]], cam: [2.6, 3.4, 4.2], look: [0, 2.2, 0] },
  signage: { anchors: [[0, 2.7, 0.13], [0, 1.6, 0.13], [0, 0.5, 0.13]], cam: [2.6, 2.6, 6.2], look: [0, 1.75, 0] },
  monitoring: { anchors: [[0, 2.55, 0], [0, 0.06, 1.9], [1.3, 0.1, 0]], cam: [4.6, 3.6, 6], look: [0, 1.1, 0] },
};

function Monitoring() {
  const m = mats();
  const asphalt = useMemo(() => new THREE.MeshStandardMaterial({ color: 0x22272d, roughness: 0.95 }), []);
  const white = useMemo(() => new THREE.MeshBasicMaterial({ color: 0xdfe4ea }), []);
  return (
    <group>
      <mesh position={[0, 0.01, 0]} rotation-x={-Math.PI / 2} material={asphalt} receiveShadow>
        <planeGeometry args={[2.7, 5.2]} />
      </mesh>
      {[-1.3, 1.3].map((x) => (
        <mesh key={x} position={[x, 0.02, 0]} material={white}>
          <boxGeometry args={[0.1, 0.01, 5]} />
        </mesh>
      ))}
      {/* senzor în pavaj */}
      <mesh position={[0, 0.035, 1.9]} material={m.dark}>
        <cylinderGeometry args={[0.14, 0.16, 0.04, 24]} />
      </mesh>
      <mesh position={[0, 0.058, 1.9]} material={m.green}>
        <cylinderGeometry args={[0.05, 0.05, 0.006, 16]} />
      </mesh>
      {/* indicator suspendat */}
      <mesh position={[0, 2.8, 0]} material={m.housing}>
        <boxGeometry args={[3, 0.06, 0.1]} />
      </mesh>
      <RoundedBox args={[0.2, 0.14, 0.2]} radius={0.03} smoothness={2} position={[0, 2.68, 0]} material={m.housingLight} />
      <mesh position={[0, 2.59, 0]} material={m.green}>
        <sphereGeometry args={[0.07, 20, 12]} />
      </mesh>
    </group>
  );
}

export function HardwareScene({ id, labelEls, reduced }: { id: HardwareId; labelEls: RefObject<(HTMLElement | null)[]>; reduced: boolean }) {
  const panel = useScenePanel();
  const surface = useTheme().palette.surface;
  const { gl, scene, camera } = useThree();
  const group = useRef<THREE.Group>(null);
  const def = HARDWARE[id];
  const goal = useMemo(() => ({ pos: new THREE.Vector3(), look: new THREE.Vector3(), t: 1 }), []);
  const controls = useRef<{ target: THREE.Vector3; update: () => void }>(null);
  const t = useRef(0);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.7;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  useEffect(() => {
    goal.pos.set(...def.cam);
    goal.look.set(...def.look);
    goal.t = 0;
    if (group.current) group.current.rotation.y = 0;
  }, [def, goal]);

  useFrame((_, dt) => {
    t.current += dt;
    if (goal.t < 1 && controls.current) {
      goal.t = Math.min(1, goal.t + dt * 1.5);
      const k = reduced ? 1 : 1 - Math.exp(-dt * 7);
      camera.position.lerp(goal.pos, k);
      controls.current.target.lerp(goal.look, k);
    }
    controls.current?.update();
  });

  const open = () => (reduced ? 0.15 : 0.22 + 0.22 * Math.sin(t.current * 0.9));

  return (
    <>
      <color attach="background" args={[panel]} />
      <hemisphereLight args={[0xbfd4ff, 0x10151b, 0.9]} />
      <directionalLight position={[4, 7, 5]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0005}>
        <orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 0.5, 30]} />
      </directionalLight>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[9, 64]} />
        <meshStandardMaterial color={surface} roughness={0.9} />
      </mesh>
      <group ref={group}>
        {id === "barrier" && <Barrier position={[0, 0, 0]} open={open} />}
        {id === "terminal" && <Terminal position={[0, 0, 0]} />}
        {id === "paystation" && <PayStation position={[0, 0, 0]} />}
        {id === "anpr" && <AnprCamera position={[0, 0, 0]} scanning={() => (reduced ? 0.6 : 0.5 + 0.5 * Math.sin(t.current * 1.4))} />}
        {id === "signage" && <SignTotem position={[0, 0, 0]} value={() => 18} label="P" />}
        {id === "monitoring" && <Monitoring />}
      </group>
      <Projector points={def.anchors} els={labelEls} />
      <OrbitControls
        ref={controls as never}
        enableZoom={false}
        enablePan={false}
        enableDamping
        minPolarAngle={0.7}
        maxPolarAngle={1.5}
        autoRotate={!reduced}
        autoRotateSpeed={0.5}
      />
    </>
  );
}
