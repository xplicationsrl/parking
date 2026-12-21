# ParkSpace — website Smart Parking

Website B2B pentru sisteme inteligente de parcare: scenă 3D interactivă,
parcurs sincronizat cu scroll-ul, simulator, configurator de soluții și
pagini de conținut în română și engleză.

> `Parkora` este un nume provizoriu. Lista completă a informațiilor care
> așteaptă confirmarea beneficiarului este în [CONTENT-SOURCES.md](CONTENT-SOURCES.md).

## Comenzi

```bash
pnpm install
pnpm dev            # dezvoltare
pnpm build          # build de producție (aplicație cu server)
pnpm build:pages    # export static pentru GitHub Pages → out/
pnpm start          # servește build-ul
pnpm lint
pnpm typecheck
pnpm build && pnpm test   # Playwright, pe build-ul de producție (port 3211)
```

Configurare: copiați `.env.example` în `.env.local`.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Three.js +
React Three Fiber + Drei · GSAP ScrollTrigger · next-intl · Lucide · Playwright.

## Structură

| Cale | Rol |
|---|---|
| `src/site.config.ts` | Numele brandului, URL, date de contact |
| `messages/{ro,en}.json` | Texte de interfață și ale homepage-ului |
| `src/content/{ro,en}/` | Conținutul paginilor: soluții, industrii, companie |
| `src/content/types.ts` | Schema conținutului |
| `src/i18n/routing.ts` | Limbi și URL-uri localizate |
| `src/sim/layout.ts` | Geometria parcării și traseele vehiculelor |
| `src/sim/engine.ts` | Motorul de simulare (locuri, bariere, plăți, evenimente) |
| `src/three/` | Scene 3D, modele procedurale, texturi generate |
| `src/components/home/` | Secțiunile homepage-ului |
| `src/app/api/contact/route.ts` | Trimiterea formularului |
| `tests/site.spec.ts` | Suita Playwright |
| `scripts/shot.mjs`, `scripts/shots.mjs` | Capturi pentru inspecție vizuală |
| `scripts/capture-posters.mjs` | Regenerează cadrele statice din Hero |

Textele sunt separate de componente: pentru a modifica un text se editează
doar `messages/*.json` sau `src/content/**`.

## Despre demonstrații

- Toate valorile afișate (locuri libere, grad de ocupare, intrări, ieșiri,
  venituri, tranzacții) sunt calculate din starea motorului de simulare și
  sunt marcate „simulare”. Numerele de înmatriculare sunt generate (`PK …`).
- Modelele 3D sunt procedurale și originale; nu reproduc produsele unui
  producător și nu folosesc asset-uri externe.
- Fără WebGL se afișează un plan 2D al parcării; `prefers-reduced-motion`
  oprește animațiile automate.

## Alegerea paletei și a logo-ului (unealtă temporară)

Butonul „Paletă și logo” din colțul din dreapta-jos schimbă pe loc culorile și
logo-ul pe tot site-ul, inclusiv în scenele 3D; alegerea se păstrează în browser.

- paletele și lista de logo-uri: `src/theme/palettes.ts`
- desenele logo-urilor: `src/components/ui/Logo.tsx`
- panoul: `src/theme/ThemePicker.tsx`

După alegere: valorile paletei alese se copiază în blocul `@theme` din
`src/app/globals.css`, iar `<ThemePicker />` și scriptul `THEME_BOOT` se scot din
`src/app/[locale]/layout.tsx`. Cadrele statice din Hero și `src/app/icon.svg`
folosesc încă varianta inițială și trebuie regenerate atunci.

## Publicare pe GitHub Pages

La fiecare push pe `main`, workflow-ul `.github/workflows/pages.yml` construiește
varianta statică (`pnpm build:pages` → `out/`) și o publică la
`https://<organizație>.github.io/<repository>/`.

Varianta statică nu are server, deci diferă de `pnpm build` astfel:

- formularul de contact nu trimite mesaje și afișează explicit acest lucru;
- `/` redirecționează mereu la `/ro/`, fără detectarea limbii browserului;
- adresele au slash final, iar 404 este o pagină unică, bilingvă.

`scripts/build-pages.mjs` scoate temporar din proiect fișierele care cer server
(`src/proxy.ts`, `src/app/api`, `src/app/[locale]/[...rest]`) și le pune la loc
la final.

## Performanță

- three.js nu face parte din bundle-ul inițial. Scena din Hero pornește la prima
  interacțiune a vizitatorului (sau după 8 secunde); până atunci se afișează un
  cadru static al aceleiași scene (`public/posters/`). Logica este în
  `src/lib/activation.ts`.
- Celelalte scene și GSAP se încarcă doar când secțiunea lor se apropie de
  viewport (`src/components/ui/NearViewport.tsx`).
- După orice modificare vizuală a scenei, regenerați cadrele statice:
  `pnpm build && pnpm start`, apoi `node scripts/capture-posters.mjs`.

## Formularul de contact

`/api/contact` trimite emailul prin Resend. Dacă `RESEND_API_KEY`,
`CONTACT_TO_EMAIL` și `CONTACT_FROM_EMAIL` lipsesc, răspunde `503`, iar
interfața spune explicit că mesajul nu a fost trimis.
