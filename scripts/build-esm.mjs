#!/usr/bin/env node
/**
 * Build a package as one ES module per source file (instead of one big bundle).
 *
 *   node scripts/build-esm.mjs ui
 *
 * Why: bundlers drop unused code file by file ("sideEffects": false works per module). With every
 * component in a single index.js, importing Button kept most of the library; per-file output lets an
 * app keep only what it imports. Types are still produced by tsup (dts only).
 *
 * Every file gets the "use client" directive, as the single bundle had, and relative imports get
 * explicit .js extensions so the output also runs in Node ESM (Vite SSR, Vitest, Remix).
 */
import { build } from "esbuild";
import { existsSync, globSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = process.argv[2];
if (!pkg) {
  console.error("Usage: node scripts/build-esm.mjs <package>");
  process.exit(1);
}
const dir = join(root, "packages", pkg);
const src = join(dir, "src");
const out = join(dir, "dist");

const entryPoints = globSync("**/*.{ts,tsx}", { cwd: src })
  .filter((f) => !f.endsWith(".d.ts") && !/\.(test|spec)\.tsx?$/.test(f))
  .map((f) => join(src, f));

await build({
  entryPoints,
  outdir: out,
  outbase: src,
  bundle: false,
  format: "esm",
  platform: "neutral",
  target: "es2022",
  jsx: "automatic",
  sourcemap: true,
  // Added by esbuild (not prepended afterwards) so source maps stay aligned.
  banner: { js: '"use client";' },
  logLevel: "warning",
});

// Post-process: explicit extensions on relative specifiers (same line, so maps are unaffected).
const SPEC = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+|\bexport\s*\*\s*from\s*)(["'])(\.{1,2}\/[^"']+)\2/g;
let files = 0;
let rewritten = 0;
for (const rel of globSync("**/*.js", { cwd: out })) {
  const file = join(out, rel);
  let code = readFileSync(file, "utf8");
  code = code.replace(SPEC, (all, lead, q, spec) => {
    if (/\.(m?js|json|css)$/.test(spec)) return all;
    const base = resolve(dirname(file), spec);
    let next = null;
    if (existsSync(`${base}.js`)) next = `${spec}.js`;
    else if (existsSync(base) && statSync(base).isDirectory() && existsSync(join(base, "index.js"))) next = `${spec}/index.js`;
    if (!next) throw new Error(`${relative(root, file)}: can't resolve ${spec}`);
    rewritten++;
    return `${lead}${q}${next}${q}`;
  });
  writeFileSync(file, code);
  files++;
}
console.log(`✓ @kineticui/${pkg}: ${files} modules, ${rewritten} relative imports → .js`);
