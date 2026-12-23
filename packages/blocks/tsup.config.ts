import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  // Types only: the JavaScript is built per file by scripts/build-esm.mjs, so apps can tree-shake.
  dts: { only: true },
  clean: true,
  external: ["react", "react-dom", "motion", "radix-ui", "@kineticui/core", "@kineticui/icons", "@kineticui/motion", "@kineticui/ui"],
});
