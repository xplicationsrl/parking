import * as THREE from "three";
import { BAYS, BAY_D, BAY_W, AISLE_A, AISLE_B, ENTRY_X, EXIT_X, GATE_Z } from "@/sim/layout";

/** Extinderea suprafeței texturate (metri). */
export const GROUND = { x0: -58, x1: 58, z0: -30, z1: 42 };
export const LAMPS: [number, number][] = [
  [-17.5, 7.2],
  [0, 7.2],
  [17.5, 7.2],
  [-17.5, -8.8],
  [0, -8.8],
  [17.5, -8.8],
  [-24.5, 22.5],
  [24.5, 22.5],
];

function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

/** Asfalt, marcaje, numerotare și lumină de la stâlpi — desenate într-o singură textură. */
// Canvasul solului este costisitor de desenat și identic între scene: se
// desenează o singură dată pe rezoluție, iar fiecare scenă își creează doar
// propria textură (ieftină) peste același canvas.
const groundCanvases = new Map<number, HTMLCanvasElement>();

export function makeGroundTexture(ppm: number): THREE.CanvasTexture {
  let cv = groundCanvases.get(ppm);
  if (!cv) {
    cv = drawGround(ppm);
    groundCanvases.set(ppm, cv);
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.generateMipmaps = true;
  return tex;
}

function drawGround(ppm: number): HTMLCanvasElement {
  const W = Math.round((GROUND.x1 - GROUND.x0) * ppm);
  const H = Math.round((GROUND.z1 - GROUND.z0) * ppm);
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const c = cv.getContext("2d")!;
  const X = (x: number) => (x - GROUND.x0) * ppm;
  const Z = (z: number) => (z - GROUND.z0) * ppm;
  const S = (m: number) => m * ppm;
  const r = rng(42);

  // teren
  c.fillStyle = "#10171d";
  c.fillRect(0, 0, W, H);

  // spații verzi
  c.fillStyle = "#14241b";
  roundRect(c, X(-30), Z(-17), S(60), S(44.5), S(2));
  c.fill();
  c.fillRect(0, Z(24.2), W, S(3.3));

  // trotuar lângă stradă
  c.fillStyle = "#2b3138";
  c.fillRect(0, Z(27.2), W, S(1.3));
  c.fillRect(0, Z(38), W, S(1.6));

  // carosabil
  const asphalt = (x: number, z: number, w: number, d: number, col: string, rad = 0) => {
    c.fillStyle = col;
    roundRect(c, X(x), Z(z), S(w), S(d), S(rad));
    c.fill();
  };
  asphalt(GROUND.x0, 28.5, GROUND.x1 - GROUND.x0, 9.5, "#1d2227");
  asphalt(-26.5, -14.6, 53, 34.2, "#22272d", 1.6);
  asphalt(ENTRY_X - 3, 19, 6, 10, "#22272d");
  asphalt(EXIT_X - 3, 19, 6, 10, "#22272d");

  // alee pietonală lângă clădire
  c.fillStyle = "#313841";
  c.fillRect(X(-24), Z(-18), S(48), S(3.4));
  c.strokeStyle = "rgba(0,0,0,0.25)";
  c.lineWidth = 1;
  for (let x = -24; x < 24; x += 1.2) {
    c.beginPath();
    c.moveTo(X(x), Z(-18));
    c.lineTo(X(x), Z(-14.6));
    c.stroke();
  }

  // granulație asfalt: o dală mică, repetată ca model (mult mai ieftin decât
  // zeci de mii de dreptunghiuri desenate individual)
  const tile = document.createElement("canvas");
  tile.width = tile.height = 256;
  const tc = tile.getContext("2d")!;
  for (let i = 0; i < 900; i++) {
    tc.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.09)";
    tc.fillRect(r() * 256, r() * 256, 1 + r() * 1.5, 1 + r() * 1.5);
  }
  c.fillStyle = c.createPattern(tile, "repeat")!;
  c.fillRect(0, 0, W, H);
  // pete și uzură
  for (let i = 0; i < 70; i++) {
    const x = X(-26 + r() * 52);
    const z = Z(-14 + r() * 32);
    const rad = S(0.6 + r() * 2.2);
    const g = c.createRadialGradient(x, z, 0, x, z, rad);
    g.addColorStop(0, `rgba(0,0,0,${0.05 + r() * 0.1})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g;
    c.fillRect(x - rad, z - rad, rad * 2, rad * 2);
  }
  // urme de rulare pe culoare
  c.strokeStyle = "rgba(0,0,0,0.10)";
  c.lineWidth = S(0.5);
  for (const az of [AISLE_A, AISLE_B]) {
    for (const off of [-0.8, 0.8]) {
      c.beginPath();
      c.moveTo(X(-22), Z(az + off));
      c.lineTo(X(22), Z(az + off));
      c.stroke();
    }
  }

  // locuri EV
  for (const b of BAYS) {
    if (!b.ev) continue;
    c.fillStyle = "rgba(34,197,94,0.16)";
    c.fillRect(X(b.x - BAY_W / 2), Z(b.z - BAY_D / 2), S(BAY_W), S(BAY_D));
  }

  // marcaje
  const white = "rgba(236,240,244,0.88)";
  c.strokeStyle = white;
  c.lineCap = "butt";
  c.lineWidth = Math.max(1.5, S(0.12));
  const line = (x0: number, z0: number, x1: number, z1: number) => {
    c.beginPath();
    c.moveTo(X(x0), Z(z0));
    c.lineTo(X(x1), Z(z1));
    c.stroke();
  };
  const rows = new Map<number, typeof BAYS>();
  for (const b of BAYS) rows.set(b.row, [...(rows.get(b.row) ?? []), b]);
  rows.forEach((bays) => {
    const z0 = bays[0].z - BAY_D / 2;
    const z1 = bays[0].z + BAY_D / 2;
    for (const b of bays) line(b.x - BAY_W / 2, z0, b.x - BAY_W / 2, z1);
    const last = bays[bays.length - 1];
    line(last.x + BAY_W / 2, z0, last.x + BAY_W / 2, z1);
    // linia de capăt (partea opusă culoarului)
    const far = bays[0].z + bays[0].dir * (BAY_D / 2);
    line(bays[0].x - BAY_W / 2, far, last.x + BAY_W / 2, far);
  });

  // numerotare
  c.fillStyle = "rgba(236,240,244,0.8)";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = `600 ${S(0.62)}px "Space Grotesk", "Inter", Arial, sans-serif`;
  for (const b of BAYS) {
    const z = b.z - b.dir * (BAY_D / 2 - 0.75);
    c.fillText(b.label, X(b.x), Z(z));
    if (b.ev) {
      c.save();
      c.fillStyle = "rgba(74,222,128,0.9)";
      c.font = `700 ${S(0.8)}px "Space Grotesk", Arial, sans-serif`;
      c.fillText("EV", X(b.x), Z(b.z + b.dir * 0.6));
      c.restore();
    }
  }

  // săgeți de sens
  const arrow = (x: number, z: number, rot: number) => {
    c.save();
    c.translate(X(x), Z(z));
    c.rotate(rot);
    c.fillStyle = "rgba(236,240,244,0.75)";
    c.beginPath();
    c.moveTo(S(-1.6), S(-0.11));
    c.lineTo(S(0.5), S(-0.11));
    c.lineTo(S(0.5), S(-0.42));
    c.lineTo(S(1.6), 0);
    c.lineTo(S(0.5), S(0.42));
    c.lineTo(S(0.5), S(0.11));
    c.lineTo(S(-1.6), S(0.11));
    c.closePath();
    c.fill();
    c.restore();
  };
  for (const az of [AISLE_A, AISLE_B]) for (const x of [-9, 3, 14]) arrow(x, az, 0);
  arrow(ENTRY_X, 14.5, -Math.PI / 2);
  arrow(ENTRY_X, 1.5, -Math.PI / 2);
  arrow(EXIT_X, 1.5, Math.PI / 2);
  arrow(EXIT_X, 14.5, Math.PI / 2);

  // linii de oprire la bariere
  c.lineWidth = S(0.35);
  line(ENTRY_X - 1.7, GATE_Z + 1, ENTRY_X + 1.7, GATE_Z + 1);
  line(EXIT_X - 1.7, GATE_Z - 1, EXIT_X + 1.7, GATE_Z - 1);

  // bucle inductive (contur discret)
  c.lineWidth = Math.max(1, S(0.05));
  c.strokeStyle = "rgba(0,0,0,0.55)";
  c.strokeRect(X(ENTRY_X - 1), Z(GATE_Z + 1.8), S(2), S(1.6));
  c.strokeRect(X(EXIT_X - 1), Z(GATE_Z - 3.4), S(2), S(1.6));

  // marcaj stradă
  c.strokeStyle = white;
  c.lineWidth = Math.max(1.5, S(0.14));
  c.setLineDash([S(3), S(4.5)]);
  line(GROUND.x0, 33.6, GROUND.x1, 33.6);
  c.setLineDash([]);
  line(GROUND.x0, 28.75, ENTRY_X - 3.4, 28.75);
  line(ENTRY_X + 3.4, 28.75, EXIT_X - 3.4, 28.75);
  line(EXIT_X + 3.4, 28.75, GROUND.x1, 28.75);
  line(GROUND.x0, 37.75, GROUND.x1, 37.75);

  // lumină caldă sub stâlpi
  c.globalCompositeOperation = "lighter";
  for (const [lx, lz] of LAMPS) {
    const rad = S(11);
    const g = c.createRadialGradient(X(lx), Z(lz), 0, X(lx), Z(lz), rad);
    g.addColorStop(0, "rgba(255,206,150,0.16)");
    g.addColorStop(0.45, "rgba(255,206,150,0.05)");
    g.addColorStop(1, "rgba(255,206,150,0)");
    c.fillStyle = g;
    c.fillRect(X(lx) - rad, Z(lz) - rad, rad * 2, rad * 2);
  }
  c.globalCompositeOperation = "source-over";

  return cv;
}

export function makeStripeTexture(): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = 256;
  cv.height = 16;
  const c = cv.getContext("2d")!;
  for (let i = 0; i < 8; i++) {
    c.fillStyle = i % 2 ? "#d92b2b" : "#f2f3f5";
    c.fillRect(i * 32, 0, 32, 16);
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Fațada clădirii: ferestre, parter vitrat. Returnează și harta emisivă. */
export function makeFacadeTextures(): { map: THREE.CanvasTexture; emissive: THREE.CanvasTexture } {
  const W = 1024;
  const H = 256;
  const a = document.createElement("canvas");
  const b = document.createElement("canvas");
  a.width = b.width = W;
  a.height = b.height = H;
  const c = a.getContext("2d")!;
  const e = b.getContext("2d")!;
  const r = rng(9);
  c.fillStyle = "#2a3038";
  c.fillRect(0, 0, W, H);
  e.fillStyle = "#000";
  e.fillRect(0, 0, W, H);
  const cols = 34;
  const cw = W / cols;
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < cols; i++) {
      const x = i * cw + 3;
      const y = 22 + row * 64;
      const lit = r() < 0.42;
      c.fillStyle = lit ? "#4a4436" : "#18212b";
      c.fillRect(x, y, cw - 6, 46);
      if (lit) {
        e.fillStyle = `rgba(255,${190 + Math.floor(r() * 30)},130,${0.35 + r() * 0.5})`;
        e.fillRect(x, y, cw - 6, 46);
      }
    }
  }
  // parter vitrat
  c.fillStyle = "#1b2630";
  c.fillRect(0, 160, W, 86);
  for (let i = 0; i < cols; i++) {
    c.fillStyle = "#2a3038";
    c.fillRect(i * cw - 1.5, 160, 3, 86);
  }
  const g = e.createLinearGradient(0, 160, 0, 246);
  g.addColorStop(0, "rgba(255,214,160,0.55)");
  g.addColorStop(1, "rgba(255,214,160,0.25)");
  e.fillStyle = g;
  e.fillRect(W * 0.3, 164, W * 0.4, 80);
  e.fillStyle = "rgba(160,200,255,0.18)";
  e.fillRect(0, 164, W * 0.3, 80);
  e.fillRect(W * 0.7, 164, W * 0.3, 80);
  const map = new THREE.CanvasTexture(a);
  map.colorSpace = THREE.SRGBColorSpace;
  const emissive = new THREE.CanvasTexture(b);
  emissive.colorSpace = THREE.SRGBColorSpace;
  return { map, emissive };
}

/** Pată moale folosită ca umbră de contact sub vehicule. */
export function makeBlobTexture(): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = 128;
  cv.height = 64;
  const c = cv.getContext("2d")!;
  c.filter = "blur(7px)";
  c.fillStyle = "rgba(0,0,0,0.9)";
  c.beginPath();
  c.roundRect(16, 12, 96, 40, 12);
  c.fill();
  return new THREE.CanvasTexture(cv);
}
