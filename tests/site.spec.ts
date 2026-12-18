import { expect, test, type Page } from "@playwright/test";

const VIEWPORTS = [
  { width: 1920, height: 1080 },
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];

const PAGES = [
  "/ro",
  "/en",
  "/ro/solutii",
  "/ro/solutii/parcare-free-flow",
  "/ro/produse",
  "/ro/platforma-digitala",
  "/ro/industrii",
  "/ro/industrii/spitale",
  "/ro/despre-noi",
  "/ro/proiecte",
  "/ro/service-si-mentenanta",
  "/ro/documentatie-tehnica",
  "/ro/contact",
  "/ro/politica-de-confidentialitate",
  "/ro/politica-de-cookies",
  "/en/solutions",
  "/en/industries/hospitals",
  "/en/contact",
];

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  return errors;
}

const num = async (page: Page, label: string) => {
  const dd = page.locator("#demo dl div", { hasText: label }).locator("dd");
  return parseInt((await dd.innerText()).replace(/\D/g, ""), 10);
};

test.describe("pagini", () => {
  for (const path of PAGES) {
    test(`${path} se încarcă fără erori și are metadate`, async ({ page }) => {
      const errors = trackErrors(page);
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      expect((await page.title()).length).toBeGreaterThan(10);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{40,}/);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      expect(await page.locator('link[rel="alternate"][hreflang]').count()).toBeGreaterThanOrEqual(3);
      await page.waitForTimeout(1200);
      expect(errors, errors.join("\n")).toEqual([]);
    });
  }

  test("pagină inexistentă → 404", async ({ page }) => {
    const res = await page.goto("/ro/nu-exista");
    expect(res?.status()).toBe(404);
  });

  test("sitemap și robots", async ({ request }) => {
    const sm = await request.get("/sitemap.xml");
    expect(sm.status()).toBe(200);
    const xml = await sm.text();
    expect(xml).toContain("/ro/solutii/");
    expect(xml).toContain("/en/solutions/");
    expect(xml).toContain("hreflang");
    const rb = await request.get("/robots.txt");
    expect(await rb.text()).toContain("Sitemap:");
  });
});

test.describe("responsive", () => {
  for (const vp of VIEWPORTS) {
    test(`fără derulare orizontală la ${vp.width}×${vp.height}`, async ({ page }) => {
      await page.setViewportSize(vp);
      for (const path of ["/ro", "/ro/solutii/parcare-free-flow", "/ro/contact"]) {
        await page.goto(path);
        await page.waitForTimeout(500);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `${path} @ ${vp.width}`).toBeLessThanOrEqual(1);
      }
    });
  }
});

test.describe("navigație", () => {
  test("mega menu, schimbarea limbii și header compact la scroll", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/ro");
    const header = page.locator("header");
    await expect(header).toHaveClass(/bg-transparent/);
    await page.getByRole("button", { name: "Soluții" }).click();
    await page.locator("#mega-solutions").getByRole("link", { name: /Free Flow/ }).first().click();
    await expect(page).toHaveURL(/\/ro\/solutii\/parcare-free-flow/);
    await page.getByRole("link", { name: "Switch to English" }).click();
    await expect(page).toHaveURL(/\/en\/solutions\//);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await page.mouse.wheel(0, 600);
    await expect(header).toHaveClass(/bg-ink/);
  });

  test("meniu mobil", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/ro");
    await page.getByRole("button", { name: "Deschide meniul" }).click();
    await page.locator("#mobile-nav").getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page).toHaveURL(/\/ro\/contact/);
  });
});

test.describe("parcurs la scroll", () => {
  test("etapele se schimbă în ambele direcții", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/ro");
    const to = (f: number) =>
      page.evaluate((f) => {
        const el = document.querySelector("#journey") as HTMLElement;
        const top = el.getBoundingClientRect().top + scrollY;
        scrollTo(0, top + (el.offsetHeight - innerHeight) * f);
      }, f);
    const current = page.locator('#journey [aria-current="step"]');
    await to(0.05);
    await expect(current).toContainText("01");
    await to(0.58);
    await expect(current).toContainText("04");
    await to(0.97);
    await expect(current).toContainText("06");
    await to(0.25);
    await expect(current).toContainText("02");
    // derularea naturală nu este blocată
    await page.mouse.wheel(0, 400);
    const y1 = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(y1);
  });
});

test.describe("simulator", () => {
  test("indicatorii rămân consecvenți cu evenimentele", async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/ro");
    await page.locator("#demo").scrollIntoViewIfNeeded();
    await page.waitForTimeout(2500);

    const total = await num(page, "Total locuri");
    const sum = async () => (await num(page, "Disponibile")) + (await num(page, "Ocupate")) + (await num(page, "Rezervate"));
    expect(total).toBe(46);
    expect(await sum()).toBe(total);

    // rezervare
    const free0 = await num(page, "Disponibile");
    const select = page.locator("#demo select").first();
    const freeOption = await select.locator("option", { hasText: "Liber" }).first().getAttribute("value");
    await select.selectOption(freeOption!);
    await page.getByRole("button", { name: "Rezervă locul" }).click();
    expect(await num(page, "Rezervate")).toBe(1);
    expect(await num(page, "Disponibile")).toBe(free0 - 1);
    expect(await sum()).toBe(total);
    await page.getByRole("button", { name: "Anulează rezervarea" }).click();
    expect(await num(page, "Rezervate")).toBe(0);
    await page.getByRole("button", { name: "Deselectează locul" }).click();

    // plată demonstrativă → veniturile cresc exact cu suma afișată
    const occOption = await select.locator("option", { hasText: "Ocupat" }).first().getAttribute("value");
    await select.selectOption(occOption!);
    const payBtn = page.getByRole("button", { name: "Plătește" });
    if (await payBtn.isVisible()) {
      const due = parseInt((await page.locator("#demo dl div", { hasText: "De plată" }).locator("dd").innerText()).replace(/\D/g, ""), 10);
      const rev0 = await num(page, "Venituri simulate");
      await payBtn.click();
      const rev1 = await num(page, "Venituri simulate");
      expect(rev1 - rev0).toBeGreaterThanOrEqual(due);
      expect(rev1 - rev0).toBeLessThanOrEqual(due + 3);
    }
    await page.getByRole("button", { name: "Deselectează locul" }).click();

    // intrare: contorul crește cu 1, iar un loc devine ocupat
    const occ0 = await num(page, "Ocupate");
    await page.getByRole("button", { name: "Simulează o intrare" }).click();
    await expect.poll(() => num(page, "Intrări"), { timeout: 40_000 }).toBe(1);
    await expect.poll(() => num(page, "Ocupate"), { timeout: 40_000 }).toBe(occ0 + 1);
    expect(await sum()).toBe(total);

    // ieșire
    await page.getByRole("button", { name: "Simulează o ieșire" }).click();
    await expect.poll(() => num(page, "Ieșiri"), { timeout: 60_000 }).toBe(1);
    expect(await num(page, "Ocupate")).toBe(occ0);
    expect(await sum()).toBe(total);

    // pauză, 2D, Free Flow, reset
    await page.getByRole("button", { name: "2d" }).click();
    await page.getByRole("switch", { name: /Free Flow/ }).click();
    await expect(page.locator("#demo ol")).toContainText("Free Flow a fost activat");
    await page.getByRole("button", { name: "Pune simularea pe pauză" }).click();
    await expect(page.locator("#demo")).toContainText("Pauză");
    await page.getByRole("button", { name: "Resetează simularea" }).click();
    expect(await num(page, "Intrări")).toBe(0);
    expect(await num(page, "Venituri simulate")).toBe(0);

    // hotspot
    await page.locator("#demo").getByRole("button", { name: "Cameră ANPR/LPR" }).last().click();
    await expect(page.locator("#demo")).toContainText("Numărul devine credențialul vehiculului");
  });
});

test.describe("configurator și formular", () => {
  test("configuratorul produce o recomandare și deschide formularul", async ({ page }) => {
    await page.goto("/ro");
    const cfg = page.locator("#configurator");
    await cfg.scrollIntoViewIfNeeded();
    for (const answer of ["Centru comercial", "500 – 1.500", "3 – 6 benzi", "Nu, este un proiect nou", "Da, pentru toate vehiculele", "Nu, păstrăm barierele"]) {
      await cfg.getByRole("radio", { name: answer }).click();
    }
    await cfg.getByRole("checkbox", { name: "Card" }).click();
    await cfg.getByRole("checkbox", { name: "Plată de pe telefon" }).click();
    await cfg.getByRole("button", { name: "Continuă" }).click();
    await cfg.getByRole("radio", { name: "Ambele" }).click();
    await cfg.getByRole("radio", { name: "Mai multe locații" }).click();
    await expect(cfg).toContainText("Recomandare orientativă");
    await expect(cfg).toContainText("Camere ANPR/LPR");
    await expect(cfg).toContainText("Administrare multi-locație");
    await expect(cfg).not.toContainText(/€|EUR|preț de/i);
    await cfg.getByRole("button", { name: /Trimite configurația/ }).click();
    await expect(cfg.getByRole("form")).toBeVisible();
    await expect(cfg.locator("pre")).toContainText("Centru comercial");
  });

  test("formularul nu afișează succes fără backend de email configurat", async ({ page }) => {
    await page.goto("/ro/contact");
    const form = page.getByRole("form");
    await form.getByLabel(/^Nume/).fill("Test Automat");
    await form.getByLabel(/^Companie/).fill("Companie Test");
    await form.getByLabel(/^Email/).fill("test@example.com");
    await form.getByLabel(/^Mesaj/).fill("Mesaj de test trimis de suita Playwright.");
    await form.getByRole("checkbox").check();
    await form.getByRole("button", { name: "Trimite solicitarea" }).click();
    if (process.env.RESEND_API_KEY) return;
    await expect(form.getByRole("alert")).toContainText("NU a fost trimis");
    await expect(page.getByText("Solicitarea a fost trimisă")).toHaveCount(0);
  });

  test("API-ul validează datele", async ({ request }) => {
    const res = await request.post("/api/contact", { data: { name: "x", email: "nu", consent: false } });
    expect(res.status()).toBe(422);
    const json = await res.json();
    expect(json.fields).toEqual(expect.arrayContaining(["name", "company", "email", "consent"]));
  });
});

test.describe("accesibilitate", () => {
  test("link de salt, repere și navigare cu tastatura", async ({ page }) => {
    await page.goto("/ro");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Sari la conținut" })).toBeFocused();
    await expect(page.locator("main#main")).toHaveCount(1);
    await expect(page.locator("header nav").first()).toHaveAttribute("aria-label", /.+/);
    const unnamed = await page.evaluate(() => [...document.querySelectorAll("button, a[href]")].filter((el) => !(el.textContent ?? "").trim() && !el.getAttribute("aria-label")).length);
    expect(unnamed).toBe(0);
    const noAlt = await page.evaluate(() => [...document.querySelectorAll("img:not([alt]), svg[role=img]:not([aria-label])")].length);
    expect(noAlt).toBe(0);
  });

  test("prefers-reduced-motion: conținutul rămâne vizibil", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/ro");
    await expect(page.locator("h1")).toBeVisible();
    const hidden = await page.evaluate(() => [...document.querySelectorAll(".reveal")].filter((el) => getComputedStyle(el).opacity !== "1").length);
    expect(hidden).toBe(0);
    await ctx.close();
  });
});
