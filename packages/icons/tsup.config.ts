import { defineConfig } from "tsup";

export default defineConfig([
  {
    // Brand catalog data, safe to import on the server.
    entry: { brands: "src/brands.ts" },
    format: ["esm"],
    clean: true,
    dts: true,
    sourcemap: true,
    treeshake: true,
  },
  {
    entry: ["src/index.tsx"],
    format: ["esm"],
    dts: true,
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
