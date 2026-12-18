import { defineConfig } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3211);

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  fullyParallel: true,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    launchOptions: { args: ["--ignore-gpu-blocklist", "--use-angle=metal", "--enable-gpu"] },
  },
  webServer: {
    command: `pnpm exec next start --port ${PORT}`,
    url: `http://localhost:${PORT}/ro`,
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
