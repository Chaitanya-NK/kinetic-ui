import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "src/form.ts", "src/locales.ts"],
  format: ["esm"],
  // Types only: the JavaScript is built per file by scripts/build-esm.mjs, so apps can tree-shake.
  dts: { only: true },
  clean: true,
  external: [
    "react",
    "react-dom",
    "motion",
    "radix-ui",
    "cmdk",
    "class-variance-authority",
    "@kineticui/core",
    "@kineticui/icons",
    "react-hook-form",
  ],
});
