// Regenerează cadrele statice afișate în Hero înainte de montarea scenei 3D.
// Rulați după orice modificare vizuală a scenei:  pnpm build && pnpm start  →  node scripts/capture-posters.mjs [url]
import { chromium } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:3000/ro";
const shots = [
  { name: "hero-desktop", width: 1600, height: 1000, scale: 1 },
  { name: "hero-mobile", width: 390, height: 844, scale: 2 },
];
const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", "--use-angle=metal", "--enable-gpu"] });
for (const s of shots) {
  const page = await browser.newPage({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: s.scale });
  await page.goto(url, { waitUntil: "load" });
  await page.mouse.move(40, 40); // prima interacțiune montează scena live
  await page.waitForSelector("[data-hero-live] canvas");
  await page.addStyleTag({ content: "header, section:first-of-type > .wrap, [data-hero-shade], nextjs-portal { visibility: hidden !important } [data-hero-live] { opacity: 1 !important; transition: none !important }" });
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `public/posters/${s.name}.jpg`, type: "jpeg", quality: 86 });
  await page.close();
  console.log("saved", s.name);
}
await browser.close();
