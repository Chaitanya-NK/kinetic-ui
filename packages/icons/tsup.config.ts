import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: ["src/index.tsx"],
    format: ["esm"],
    dts: true,
    clean: true,
    sourcemap: true,
    treeshake: true,
    external: ["react"],
  },
  {
    // <Icon> uses hooks, so it ships as its own client entry.
    entry: { iconify: "src/iconify.tsx" },
    format: ["esm"],
    dts: true,
    sourcemap: true,
    external: ["react"],
    banner: { js: '"use client";' },
  },
]);
