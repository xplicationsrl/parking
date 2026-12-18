// Utilitar de inspecție vizuală: node scripts/shot.mjs <url> <out.png> [w] [h] [scrollY] [waitMs] [fullPage]
import { chromium } from "@playwright/test";
const [url, out, w = "1440", h = "900", y = "0", wait = "3500", full = ""] = process.argv.slice(2);
const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", "--use-angle=metal", "--enable-gpu"] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
await page.goto(url, { waitUntil: "load" });
if (+y) { await page.evaluate((v) => window.scrollTo(0, v), +y); }
await page.waitForTimeout(+wait);
await page.screenshot({ path: out, fullPage: !!full });
if (errors.length) console.log("CONSOLE ERRORS:\n" + [...new Set(errors)].join("\n"));
await browser.close();
