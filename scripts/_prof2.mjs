import { chromium } from "@playwright/test";
const b = await chromium.launch({ args: ["--ignore-gpu-blocklist", "--use-angle=metal", "--enable-gpu"] });
const ctx = await b.newContext({ viewport: { width: 412, height: 823 } });
const p = await ctx.newPage();
const c = await ctx.newCDPSession(p);
await p.goto(process.argv[2], { waitUntil: "load" });
await p.waitForTimeout(2000);
console.log("parallel ext:", await p.evaluate(() => !!document.createElement("canvas").getContext("webgl2")?.getExtension("KHR_parallel_shader_compile")));
await c.send("Profiler.enable"); await c.send("Profiler.setSamplingInterval", { interval: 150 }); await c.send("Profiler.start");
await p.mouse.move(200, 300);
await p.waitForSelector("[data-hero-live].opacity-100");
await p.waitForTimeout(800);
const { profile } = await c.send("Profiler.stop");
const byId = new Map(profile.nodes.map((n) => [n.id, n])); const parent = new Map();
profile.nodes.forEach((n) => (n.children || []).forEach((ch) => parent.set(ch, n.id)));
const self = new Map(), incl = new Map(); const dt = profile.timeDeltas;
const name = (f) => (f.functionName || "(anon)") + " " + f.url.split("/").pop().slice(0, 14) + ":" + f.lineNumber + ":" + f.columnNumber;
profile.samples.forEach((id, i) => {
  const k = name(byId.get(id).callFrame); self.set(k, (self.get(k) || 0) + dt[i] / 1000);
  const seen = new Set(); for (let x = id; x; x = parent.get(x)) { const kk = name(byId.get(x).callFrame); if (!seen.has(kk)) { seen.add(kk); incl.set(kk, (incl.get(kk) || 0) + dt[i] / 1000); } }
});
const fmt = (m, n, re) => [...m].filter(([k]) => !/^\((idle|program|root)/.test(k) && (!re || re.test(k))).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => Math.round(v) + "ms " + k).join("\n");
console.log("SELF\n" + fmt(self, 10) + "\nINCLUSIVE (named)\n" + fmt(incl, 22, /^(?!\(anon\))[A-Za-z]{3,}/));
await b.close();
