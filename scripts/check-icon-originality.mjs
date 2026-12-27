#!/usr/bin/env node
/**
 * Kinetic icons are drawn by us. This renders every icon and compares it with every icon in Lucide
 * and Tabler (about 9,000 drawings) and fails if one is a near copy.
 *
 *   npm run check:icons            (after npm run build:packages)
 *   npm run check:icons -- --top 40   print the closest matches, to review new drawings
 *
 * Similarity is the overlap of the two drawings rendered with a 1 px stroke at 48 px (intersection over union). Very
 * simple shapes (a plus, a single chevron, a circle) look the same in every set; icons drawn with
 * six commands or fewer (or five straight segments or fewer) are reported but don't fail.
 */
import { createRequire } from "node:module";
import { Resvg } from "@resvg/resvg-js";

const require = createRequire(import.meta.url);
const LIMIT = 0.7;
const S = 48;
const WORDS = Math.ceil(S / 32);
// Thin strokes: two independent drawings of the same object rarely land on the same pixels, a copy does.
const STROKE = 1;
const args = process.argv.slice(2);
const top = args.includes("--top") ? Number(args[args.indexOf("--top") + 1]) : 0;
const only = args.includes("--only") ? new Set(args[args.indexOf("--only") + 1].split(",")) : null;

// --defs reads the drawings straight from scripts/icons/defs, without building the package.
const iconPaths = args.includes("--json")
  ? JSON.parse((await import("node:fs")).readFileSync(args[args.indexOf("--json") + 1], "utf8"))
  : args.includes("--defs")
  ? JSON.parse((await import("node:child_process")).execFileSync("python3", ["scripts/icons/build.py", "--dump"], { encoding: "utf8", maxBuffer: 1 << 28 })).icons
  : (await import("@kineticui/icons")).iconPaths;

/** Render many icons in one pass: lay them out on a sheet of cells and slice the cells. */
function masks(inners) {
  const COLS = 64;
  const out = [];
  for (let start = 0; start < inners.length; start += COLS * 64) {
    const chunk = inners.slice(start, start + COLS * 64);
    const rowsN = Math.ceil(chunk.length / COLS);
    const W = COLS * S, H = rowsN * S;
    const cells = chunk.map((inner, i) => `<svg x="${(i % COLS) * S}" y="${Math.floor(i / COLS) * S}" width="${S}" height="${S}" viewBox="0 0 24 24" color="#000" overflow="hidden">${inner}</svg>`).join("");
    const px = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${cells}</svg>`).render().pixels;
    chunk.forEach((_, i) => {
      const ox = (i % COLS) * S, oy = Math.floor(i / COLS) * S;
      const rows = new Uint32Array(S * WORDS);
      let count = 0;
      for (let y = 0; y < S; y++)
        for (let x = 0; x < S; x++)
          if (px[((oy + y) * W + ox + x) * 4 + 3] > 96) { rows[y * WORDS + (x >> 5)] |= 1 << (x & 31); count++; }
      out.push({ rows, count });
    });
  }
  return out;
}
const pop = (n) => { n = n - ((n >>> 1) & 0x55555555); n = (n & 0x33333333) + ((n >>> 2) & 0x33333333); return (((n + (n >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
function iou(a, b) {
  let i = 0, u = 0;
  for (let k = 0; k < a.rows.length; k++) { i += pop(a.rows[k] & b.rows[k]); u += pop(a.rows[k] | b.rows[k]); }
  return u ? i / u : 0;
}

const refIds = [], refInner = [];
for (const [prefix, pkg] of [["lucide", "@iconify-json/lucide/icons.json"], ["tabler", "@iconify-json/tabler/icons.json"]]) {
  const set = require(pkg);
  for (const [name, icon] of Object.entries(set.icons)) {
    if ((icon.width ?? set.width ?? 24) !== 24 || (icon.height ?? set.height ?? 24) !== 24) continue;
    refIds.push(`${prefix}:${name}`);
    refInner.push(icon.body.replaceAll("currentColor", "#000").replace(/stroke-width="[\d.]+"/g, `stroke-width="${STROKE}"`));
  }
}
const refMasks = masks(refInner);
const refs = refIds.map((id, i) => ({ id, m: refMasks[i] }));

const ours = (d) => `<path d="${d}" fill="none" stroke="#000" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Simple: six commands or fewer, or only straight lines with five segments or fewer (a menu, a
// chevron pair, an arrow). Glyphs like these come out the same in every set.
const simple = (d) => {
  const cmds = d.match(/[MLHVCSQTAZmlhvcsqtaz]/g) ?? [];
  if (cmds.length <= 6) return true;
  if (cmds.some((c) => !/[MLHVmlhvZz]/.test(c))) return false;
  const segs = (d.match(/[LHVlhv]|(?<=[MLml][^A-Za-z]*\d)\s+-?\d*\.?\d+[ ,]-?\d*\.?\d+/g) ?? []).length;
  return segs <= 5;
};
const entries = Object.entries(iconPaths).filter(([n]) => !only || only.has(n));
const ourMasks = masks(entries.map(([, d]) => ours(d)));

const results = [];
for (const [k, [name, d]] of entries.entries()) {
  const m = ourMasks[k];
  let best = { score: 0, id: "" };
  for (const r of refs) {
    const s = iou(m, r.m);
    if (s > best.score) best = { score: s, id: r.id };
  }
  results.push({ name, ...best, simple: simple(d) });
}
results.sort((a, b) => b.score - a.score);

const failing = results.filter((r) => r.score >= LIMIT && !r.simple);
const simpleHits = results.filter((r) => r.score >= LIMIT && r.simple);
if (top) for (const r of results.slice(0, top)) console.log(`${r.score.toFixed(2)}  ${r.name.padEnd(24)} ${r.id}${r.simple ? "  (simple shape)" : ""}`);
console.log(`Compared ${results.length} Kinetic icons with ${refs.length} Lucide and Tabler icons.`);
if (simpleHits.length) console.log(`${simpleHits.length} simple shapes look like other sets' (allowed): ${simpleHits.map((r) => r.name).join(", ")}`);
if (failing.length) {
  console.error(`\n✗ ${failing.length} icon(s) are too close to an existing drawing (similarity ≥ ${LIMIT}). Redraw them:`);
  for (const r of failing) console.error(`  ${r.score.toFixed(2)}  ${r.name.padEnd(24)} ${r.id}`);
  process.exit(1);
}
console.log("✓ Every icon is our own drawing.");
