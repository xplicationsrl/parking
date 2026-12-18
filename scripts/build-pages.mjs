// Build static pentru GitHub Pages:  pnpm build:pages  →  ./out
//
// Exportul static nu acceptă cod care rulează pe server, așa că trei fișiere
// sunt scoase temporar din proiect pe durata build-ului și puse la loc la final:
//   - src/proxy.ts                    (rutarea după limbă; înlocuită de redirectul din src/app/page.tsx)
//   - src/app/api                     (trimiterea formularului de contact)
//   - src/app/[locale]/[...rest]      (404 localizat; înlocuit de 404.html)
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = join(import.meta.dirname, "..");
const stash = join(root, ".pages-stash");
const serverOnly = ["src/proxy.ts", "src/app/api", "src/app/[locale]/[...rest]"];

function restore() {
  for (const rel of serverOnly) {
    const kept = join(stash, rel);
    if (existsSync(kept)) renameSync(kept, join(root, rel));
  }
  rmSync(stash, { recursive: true, force: true });
}

// Pe server, adresele localizate (/ro/solutii) sunt mapate de proxy pe rutele
// interne (/ro/solutions). În exportul static mutăm directoarele pe adresele
// publice, după tabela din src/i18n/routing.ts.
async function localizePaths() {
  const { routing } = await import("../src/i18n/routing.ts");
  for (const locale of routing.locales) {
    for (const [internal, localized] of Object.entries(routing.pathnames)) {
      if (internal === "/" || internal.includes("[")) continue;
      const target = typeof localized === "string" ? localized : localized[locale];
      if (target === internal) continue;
      const from = join(root, "out", locale, internal);
      if (existsSync(from)) renameSync(from, join(root, "out", locale, target));
    }
  }
}

restore(); // în caz că un build anterior a fost întrerupt
process.on("SIGINT", () => {
  restore();
  process.exit(130);
});

let status = 1;
try {
  for (const rel of serverOnly) {
    if (!existsSync(join(root, rel))) continue;
    mkdirSync(dirname(join(stash, rel)), { recursive: true });
    renameSync(join(root, rel), join(stash, rel));
  }
  rmSync(join(root, "out"), { recursive: true, force: true });
  const res = spawnSync("pnpm", ["exec", "next", "build"], {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "1", PAGES_BASE_PATH: process.env.PAGES_BASE_PATH ?? "/parking" },
  });
  status = res.status ?? 1;
  if (status === 0) {
    await localizePaths();
    writeFileSync(join(root, "out", ".nojekyll"), "");
  }
} finally {
  restore();
}
process.exit(status);
