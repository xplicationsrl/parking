"use client";

import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CAR_COLORS, getCarParts } from "./carGeometry";
import { makeBlobTexture } from "./textures";

export interface RenderCar {
  pose: { x: number; z: number; heading: number };
  color: number;
  variant: number;
}

const MAX = 64;

/** Toate vehiculele sunt desenate prin instanțiere: 4 apeluri de desenare per tip de caroserie. */
export function Cars({ cars }: { cars: () => readonly RenderCar[] }) {
  const parts = useMemo(() => getCarParts(), []);
  const m = useMemo(
    () => ({
      body: new THREE.MeshPhysicalMaterial({ metalness: 0.55, roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.12 }),
      glass: new THREE.MeshStandardMaterial({ color: 0x06090c, metalness: 0.95, roughness: 0.06, envMapIntensity: 2.2 }),
      details: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.55 }),
      lights: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
      blob: new THREE.MeshBasicMaterial({
        map: makeBlobTexture(),
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
      }),
    }),
    [],
  );
  const refs = useRef<(THREE.InstancedMesh | null)[][]>(parts.map(() => []));
  const blob = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const blobGeo = useMemo(() => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), []);

  useFrame(() => {
    const list = cars();
    const counts = parts.map(() => 0);
    let total = 0;
    for (const c of list) {
      const v = c.variant % parts.length;
      const i = counts[v];
      if (i >= MAX) continue;
      dummy.position.set(c.pose.x, 0, c.pose.z);
      dummy.rotation.set(0, c.pose.heading, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      const meshes = refs.current[v];
      for (let k = 0; k < 4; k++) meshes[k]?.setMatrixAt(i, dummy.matrix);
      meshes[0]?.setColorAt(i, CAR_COLORS[c.color % CAR_COLORS.length]);
      counts[v]++;
      if (blob.current && total < MAX * 3) {
        dummy.position.y = 0.03;
        dummy.scale.set(parts[v].length + 0.9, 1, parts[v].width + 0.9);
        dummy.updateMatrix();
        blob.current.setMatrixAt(total, dummy.matrix);
      }
      total++;
    }
    parts.forEach((_, v) => {
      refs.current[v].forEach((mesh, k) => {
        if (!mesh) return;
        mesh.count = counts[v];
        mesh.instanceMatrix.needsUpdate = true;
        if (k === 0 && mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      });
    });
    if (blob.current) {
      blob.current.count = total;
      blob.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      {parts.map((p, v) => (
        <group key={v}>
          <instancedMesh ref={(r) => void (refs.current[v][0] = r)} args={[p.body, m.body, MAX]} castShadow receiveShadow frustumCulled={false} />
          <instancedMesh ref={(r) => void (refs.current[v][1] = r)} args={[p.glass, m.glass, MAX]} frustumCulled={false} />
          <instancedMesh ref={(r) => void (refs.current[v][2] = r)} args={[p.details, m.details, MAX]} castShadow frustumCulled={false} />
          <instancedMesh ref={(r) => void (refs.current[v][3] = r)} args={[p.lights, m.lights, MAX]} frustumCulled={false} />
        </group>
      ))}
      <instancedMesh ref={blob} args={[blobGeo, m.blob, MAX * 3]} frustumCulled={false} />
    </>
  );
}
