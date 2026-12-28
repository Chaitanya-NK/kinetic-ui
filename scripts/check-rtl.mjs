// Keeps component styles direction-neutral, so they mirror in right-to-left languages.
// Physical Tailwind classes (ml-, pr-, left-, text-right, rounded-tl…) are reported; `--fix` rewrites
// them to their logical twins (ms-, pe-, inset-s-, text-end, rounded-ss…).
//
//   node scripts/check-rtl.mjs          report, exit 1 if any are left
//   node scripts/check-rtl.mjs --fix    rewrite in place
//
// Kept physical on purpose, and so skipped:
//   - centring: left-1/2 with translate-x-1/2 is symmetric already
//   - a class followed by the comment marker `rtl-ok` on the same line
//   - files listed in SKIP (charts, code and maps read left to right in every language)
import fs from "node:fs";
import path from "node:path";

// Docs demos too: their code is what people copy from the docs.
const ROOTS = ["packages/ui/src", "packages/blocks/src", "packages/motion/src", "apps/docs/src/demos"];
const SKIP = new Set([
  // Charts and plots: axes run left to right in RTL locales too.
  "charts.tsx", "candlestick-chart.tsx", "sankey-chart.tsx", "scatter-chart.tsx", "radar-chart.tsx", "heatmap.tsx",
  "treemap.tsx", "gauge.tsx", "uptime-bars.tsx", "world-map.tsx",
  // Code, logs and terminals are always left to right.
  "code-block.tsx", "code-editor.tsx", "diff-viewer.tsx", "log-viewer.tsx", "json-viewer.tsx", "json-input.tsx", "terminal-contact.tsx",
  // Free-form canvases positioned from pointer coordinates.
  "node-editor.tsx", "live-cursors.tsx", "comment-pin.tsx", "image-cropper.tsx", "before-after.tsx", "split-compare.tsx",
  "signature-pad.tsx", "org-chart.tsx", "gantt.tsx",
  // Media timelines and gestures keep physical directions (seek bars, swipe-to-dismiss).
  "video-player.tsx", "audio-player.tsx", "audio-recorder.tsx", "swipe-card-stack.tsx", "swipe-actions.tsx", "toast.tsx",
  // Decorative motion effects move along fixed screen axes.
  "meteors.tsx", "orbiting-circles.tsx", "gravity-box.tsx", "device-mockup.tsx", "particles.tsx", "confetti.tsx",
  "animated-beam.tsx", "globe.tsx", "marquee.tsx",
]);

const MAP = [
  ["ml", "ms"], ["mr", "me"], ["pl", "ps"], ["pr", "pe"],
  ["scroll-ml", "scroll-ms"], ["scroll-mr", "scroll-me"], ["scroll-pl", "scroll-ps"], ["scroll-pr", "scroll-pe"],
  ["left", "inset-s"], ["right", "inset-e"],
  ["border-l", "border-s"], ["border-r", "border-e"],
  ["rounded-tl", "rounded-ss"], ["rounded-tr", "rounded-se"], ["rounded-bl", "rounded-es"], ["rounded-br", "rounded-ee"],
  ["rounded-l", "rounded-s"], ["rounded-r", "rounded-e"],
];
const EXACT = { "text-left": "text-start", "text-right": "text-end", "float-left": "float-start", "float-right": "float-end", "clear-left": "clear-start", "clear-right": "clear-end" };
// Utilities that need a value (pl-3, left-0); the rest can stand alone (border-l, rounded-l).
const NEEDS_VALUE = new Set(["ml", "mr", "pl", "pr", "left", "right", "scroll-ml", "scroll-mr", "scroll-pl", "scroll-pr"]);

const names = MAP.map(([a]) => a).sort((a, b) => b.length - a.length).join("|");
// variants (hover:, sm:, data-[state=open]:, [&_svg]:, group-hover/x:) then an optional minus, the utility and its value.
const TOKEN = new RegExp(
  String.raw`(?<=^|[\s"'\x60{(])((?:[a-z0-9@\-]+(?:\[[^\]\s]*\])?(?:\/[a-z0-9]+)?:|\[[^\]\s]+\]:)*)(-?)(${names})(-(?:\[[^\]\s]+\]|[a-z0-9./%]+))?(!?)(?=$|[\s"'\x60})])`,
  "g",
);
const EXACT_RE = new RegExp(String.raw`(?<=^|[\s"'\x60{(])((?:[a-z0-9@\-]+(?:\[[^\]\s]*\])?:|\[[^\]\s]+\]:)*)(${Object.keys(EXACT).join("|")})(?=$|[\s"'\x60})])`, "g");

const fix = process.argv.includes("--fix");
const files = ROOTS.flatMap((r) => walk(r)).filter((f) => /\.(tsx?|css)$/.test(f) && !SKIP.has(path.basename(f)));
let total = 0;
const report = [];

for (const file of files) {
  const src = fs.readFileSync(file, "utf8");
  const lines = src.split("\n");
  let changed = false;
  lines.forEach((line, i) => {
    if (/rtl-ok/.test(line)) return;
    // Only look inside class-like strings: skip imports and plain comments.
    if (/^\s*(import|\/\/|\*)/.test(line)) return;
    let next = line.replace(TOKEN, (m, variants, minus, util, value = "", bang) => {
      if (NEEDS_VALUE.has(util) && !value) return m;
      // left-1/2 / right-1/2 centre things (with translate-x or a motion x offset): symmetric already.
      if ((util === "left" || util === "right") && value === "-1/2") return m;
      const to = MAP.find(([a]) => a === util)[1];
      total++;
      report.push(`${file}:${i + 1}  ${m}  ->  ${variants}${minus}${to}${value}${bang}`);
      return `${variants}${minus}${to}${value}${bang}`;
    });
    next = next.replace(EXACT_RE, (m, variants, util) => {
      total++;
      report.push(`${file}:${i + 1}  ${m}  ->  ${variants}${EXACT[util]}`);
      return `${variants}${EXACT[util]}`;
    });
    if (next !== line) {
      lines[i] = next;
      changed = true;
    }
  });
  if (fix && changed) fs.writeFileSync(file, lines.join("\n"));
}

if (process.argv.includes("--list")) console.log(report.join("\n"));
if (fix) console.log(`check-rtl: rewrote ${total} physical classes to logical ones in ${files.length} files.`);
else if (total) {
  console.error(report.slice(0, 40).join("\n") + (report.length > 40 ? `\n… and ${report.length - 40} more` : ""));
  console.error(`\ncheck-rtl: ${total} physical direction classes. Run \`node scripts/check-rtl.mjs --fix\`, or mark a line that must stay physical with // rtl-ok.`);
  process.exit(1);
} else console.log(`check-rtl: ${files.length} files use logical direction classes only.`);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}
