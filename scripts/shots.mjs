// node scripts/shots.mjs <url> <prefix> <w> <h> <y1,y2,...|sel:#id> [waitMs]
import { chromium } from "@playwright/test";
const [url, prefix, w = "1440", h = "900", ys = "0", wait = "2500"] = process.argv.slice(2);
const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", "--use-angle=metal", "--enable-gpu"] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, hasTouch: +w < 800, isMobile: +w < 800 });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
await page.goto(url, { waitUntil: "load" });
await page.waitForTimeout(2500);
let i = 0;
for (const y of ys.split(",")) {
  if (y.startsWith("sel:")) await page.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: "start" }), y.slice(4));
  else if (y.startsWith("p:")) await page.evaluate((f) => { const el = document.querySelector("#journey"); const top = el.getBoundingClientRect().top + scrollY; scrollTo(0, top + (el.offsetHeight - innerHeight) * f); }, +y.slice(2));
  else await page.evaluate((v) => window.scrollTo(0, v), +y);
  await page.waitForTimeout(+wait);
  await page.screenshot({ path: `${prefix}-${i++}.png` });
}
if (errors.length) console.log("CONSOLE ERRORS:\n" + [...new Set(errors)].join("\n"));
await browser.close();
