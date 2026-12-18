import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ro", "en"],
  defaultLocale: "ro",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/solutions": { ro: "/solutii", en: "/solutions" },
    "/solutions/[slug]": { ro: "/solutii/[slug]", en: "/solutions/[slug]" },
    "/products": { ro: "/produse", en: "/products" },
    "/platform": { ro: "/platforma-digitala", en: "/digital-platform" },
    "/industries": { ro: "/industrii", en: "/industries" },
    "/industries/[slug]": { ro: "/industrii/[slug]", en: "/industries/[slug]" },
    "/about": { ro: "/despre-noi", en: "/about" },
    "/projects": { ro: "/proiecte", en: "/projects" },
    "/service": { ro: "/service-si-mentenanta", en: "/service-and-maintenance" },
    "/documentation": { ro: "/documentatie-tehnica", en: "/technical-documentation" },
    "/contact": "/contact",
    "/privacy": { ro: "/politica-de-confidentialitate", en: "/privacy-policy" },
    "/cookies": { ro: "/politica-de-cookies", en: "/cookie-policy" },
  },
});

export type AppPathname = keyof typeof routing.pathnames;
export type StaticPathname = Exclude<AppPathname, "/solutions/[slug]" | "/industries/[slug]">;
