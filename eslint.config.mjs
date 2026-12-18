import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Scenele three.js modifică obiecte (materiale, camere, instanțe) în bucla de
    // redare — este modelul documentat de React Three Fiber, nu o stare React.
    files: ["src/three/**", "src/components/home/Demo.tsx"],
    rules: { "react-hooks/immutability": "off", "react-hooks/refs": "off" },
  },
  {
    // Sincronizare cu sisteme externe (rută, capabilitățile dispozitivului).
    files: ["src/components/layout/Header.tsx", "src/three/SceneCanvas.tsx"],
    rules: { "react-hooks/set-state-in-effect": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "test-results/**",
    "playwright-report/**",
  ]),
]);

export default eslintConfig;
