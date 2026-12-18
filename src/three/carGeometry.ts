import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/* Automobile procedurale: profil lateral extrudat cu muchii rotunjite,
   habitaclu vitrat, pasaje de roată, jante și faruri. Botul spre +X. */

interface Spec {
  /** jumătate din lungime */
  hl: number;
  width: number;
  belt: number;
  hood: number;
  roof: number;
  wsBase: number;
  wsTop: number;
  rearTop: number;
  rearBase: number;
  tail: number;
  axle: number;
  wheelR: number;
}

const SPECS: Spec[] = [
  // sedan
  { hl: 2.3, width: 1.82, belt: 0.92, hood: 0.8, roof: 1.42, wsBase: 0.95, wsTop: 0.28, rearTop: -0.85, rearBase: -1.55, tail: 0.9, axle: 1.38, wheelR: 0.33 },
  // SUV
  { hl: 2.32, width: 1.9, belt: 1.06, hood: 0.96, roof: 1.68, wsBase: 0.98, wsTop: 0.42, rearTop: -1.6, rearBase: -2.02, tail: 1.06, axle: 1.42, wheelR: 0.37 },
  // hatchback
  { hl: 2.02, width: 1.78, belt: 0.92, hood: 0.8, roof: 1.46, wsBase: 0.85, wsTop: 0.2, rearTop: -1.2, rearBase: -1.82, tail: 0.92, axle: 1.25, wheelR: 0.32 },
];

function extrude(shape: THREE.Shape, width: number, bevel: number): THREE.BufferGeometry {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: width - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 14,
    steps: 1,
  });
  g.translate(0, 0, -(width - bevel * 2) / 2);
  return g;
}

function colored(g: THREE.BufferGeometry, hex: number): THREE.BufferGeometry {
  const n = g.index ? g.toNonIndexed() : g;
  const col = new THREE.Color(hex);
  const count = n.attributes.position.count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = col.r;
    arr[i * 3 + 1] = col.g;
    arr[i * 3 + 2] = col.b;
  }
  n.setAttribute("color", new THREE.BufferAttribute(arr, 3));
  return n;
}

export interface CarParts {
  body: THREE.BufferGeometry;
  glass: THREE.BufferGeometry;
  details: THREE.BufferGeometry;
  lights: THREE.BufferGeometry;
  length: number;
  width: number;
}

function build(s: Spec): CarParts {
  const g0 = 0.27; // garda la sol
  const arch = s.wheelR + 0.07;

  // caroserie inferioară cu pasaje de roată
  const b = new THREE.Shape();
  b.moveTo(-s.hl + 0.08, g0);
  b.lineTo(-s.axle - arch, g0);
  b.absarc(-s.axle, g0 + 0.02, arch, Math.PI, 0, true);
  b.lineTo(s.axle - arch, g0);
  b.absarc(s.axle, g0 + 0.02, arch, Math.PI, 0, true);
  b.lineTo(s.hl - 0.12, g0);
  b.quadraticCurveTo(s.hl + 0.02, g0 + 0.02, s.hl, 0.5);
  b.quadraticCurveTo(s.hl - 0.03, s.hood - 0.06, s.hl - 0.4, s.hood);
  b.lineTo(s.wsBase + 0.05, s.belt);
  b.lineTo(s.rearBase - 0.05, s.belt);
  b.lineTo(-s.hl + 0.22, s.tail);
  b.quadraticCurveTo(-s.hl - 0.02, s.tail - 0.04, -s.hl - 0.01, 0.6);
  b.quadraticCurveTo(-s.hl - 0.01, g0 + 0.02, -s.hl + 0.08, g0);
  const lower = extrude(b, s.width, 0.09);

  // plafon + stâlpi
  const rf = new THREE.Shape();
  rf.moveTo(s.wsTop + 0.07, s.roof - 0.055);
  rf.quadraticCurveTo(s.wsTop - 0.05, s.roof + 0.012, s.wsTop - 0.3, s.roof + 0.015);
  rf.lineTo(s.rearTop + 0.2, s.roof + 0.005);
  rf.quadraticCurveTo(s.rearTop, s.roof, s.rearTop - 0.09, s.roof - 0.06);
  rf.lineTo(s.rearTop, s.roof - 0.075);
  rf.lineTo(s.wsTop, s.roof - 0.075);
  rf.closePath();
  const roof = extrude(rf, s.width - 0.36, 0.05);
  const mid = (s.wsTop + s.rearTop) / 2 + 0.1;
  const pillar = new THREE.BoxGeometry(0.1, s.roof - s.belt, s.width - 0.3).toNonIndexed();
  pillar.translate(mid, (s.roof + s.belt) / 2 - 0.02, 0);
  // stâlpii A și C, înclinați
  const slanted = (x0: number, x1: number) => {
    const sh = new THREE.Shape();
    sh.moveTo(x0 - 0.05, s.belt - 0.02);
    sh.lineTo(x0 + 0.05, s.belt - 0.02);
    sh.lineTo(x1 + 0.05, s.roof - 0.05);
    sh.lineTo(x1 - 0.05, s.roof - 0.05);
    sh.closePath();
    const left = extrude(sh, 0.07, 0.012);
    const right = left.clone();
    left.translate(0, 0, (s.width - 0.37) / 2);
    right.translate(0, 0, -(s.width - 0.37) / 2);
    return [left, right];
  };
  const body = mergeGeometries([lower, roof, pillar, ...slanted(s.wsBase, s.wsTop), ...slanted(s.rearBase, s.rearTop)])!;

  // habitaclu vitrat
  const c = new THREE.Shape();
  c.moveTo(s.wsBase, s.belt - 0.04);
  c.lineTo(s.wsTop, s.roof - 0.05);
  c.lineTo(s.rearTop, s.roof - 0.05);
  c.lineTo(s.rearBase, s.belt - 0.04);
  c.closePath();
  const glass = extrude(c, s.width - 0.4, 0.06);

  // detalii: anvelope, jante, mască, praguri
  const parts: THREE.BufferGeometry[] = [];
  const tw = 0.23;
  for (const ax of [-s.axle, s.axle]) {
    for (const side of [-1, 1]) {
      const z = side * (s.width / 2 - tw / 2 - 0.01);
      const tire = new THREE.CylinderGeometry(s.wheelR, s.wheelR, tw, 28);
      tire.rotateX(Math.PI / 2);
      tire.translate(ax, s.wheelR, z);
      parts.push(colored(tire, 0x0d0e10));
      const rim = new THREE.CylinderGeometry(s.wheelR * 0.62, s.wheelR * 0.62, tw + 0.012, 20);
      rim.rotateX(Math.PI / 2);
      rim.translate(ax, s.wheelR, z);
      parts.push(colored(rim, 0x8d949c));
      const hub = new THREE.CylinderGeometry(s.wheelR * 0.2, s.wheelR * 0.2, tw + 0.03, 12);
      hub.rotateX(Math.PI / 2);
      hub.translate(ax, s.wheelR, z);
      parts.push(colored(hub, 0x2a2d31));
    }
  }
  const grille = new THREE.BoxGeometry(0.06, 0.2, s.width * 0.56);
  grille.translate(s.hl - 0.02, 0.5, 0);
  parts.push(colored(grille, 0x0c0d0f));
  const under = new THREE.BoxGeometry(s.hl * 2 - 0.5, 0.12, s.width - 0.5);
  under.translate(0, g0 - 0.02, 0);
  parts.push(colored(under, 0x08090a));
  const plateF = new THREE.BoxGeometry(0.02, 0.11, 0.5);
  plateF.translate(s.hl + 0.012, 0.42, 0);
  parts.push(colored(plateF, 0xe8eaed));
  const plateR = new THREE.BoxGeometry(0.02, 0.11, 0.5);
  plateR.translate(-s.hl - 0.02, 0.62, 0);
  parts.push(colored(plateR, 0xe8eaed));
  for (const side of [-1, 1]) {
    const mirror = new THREE.BoxGeometry(0.16, 0.1, 0.2);
    mirror.translate(s.wsBase - 0.08, s.belt + 0.06, side * (s.width / 2 + 0.03));
    parts.push(colored(mirror, 0x15171a));
  }
  const details = mergeGeometries(parts)!;

  // lumini
  const lp: THREE.BufferGeometry[] = [];
  for (const side of [-1, 1]) {
    const head = new THREE.BoxGeometry(0.1, 0.1, 0.42);
    head.translate(s.hl - 0.1, s.hood - 0.13, side * (s.width / 2 - 0.34));
    lp.push(colored(head, 0xfff4dc));
    const tail = new THREE.BoxGeometry(0.08, 0.1, 0.46);
    tail.translate(-s.hl + 0.04, s.tail - 0.14, side * (s.width / 2 - 0.34));
    lp.push(colored(tail, 0xff2a22));
  }
  const lights = mergeGeometries(lp)!;

  return { body, glass, details, lights, length: s.hl * 2, width: s.width };
}

let cache: CarParts[] | null = null;
export function getCarParts(): CarParts[] {
  if (!cache) cache = SPECS.map(build);
  return cache;
}

/** Culori de caroserie sobre, tipice unui parc auto real. */
export const CAR_COLORS = [0xb4bbc3, 0xe6e9ec, 0x3a4047, 0x131518, 0x1d3557, 0x64202a, 0x8c8474].map(
  (h) => new THREE.Color(h),
);
