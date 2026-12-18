import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Export static pentru găzduire fără server (GitHub Pages). Se activează doar
// prin `pnpm build:pages`; build-ul obișnuit rămâne aplicația cu server.
const staticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(staticExport
    ? {
        output: "export" as const,
        basePath,
        // GitHub Pages servește `ro/index.html`; fără slash final, `/ro` ar da 404.
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: staticExport ? basePath : "",
    NEXT_PUBLIC_STATIC_EXPORT: staticExport ? "1" : "",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
