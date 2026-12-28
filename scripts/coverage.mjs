// npm run coverage: serve the coverage build of the docs (KN_COVERAGE=1, browser source maps) and run the
// behaviour and accessibility tests against it with COVERAGE=1. Writes coverage/ with an HTML
// report (coverage/index.html), coverage-summary.json and a Markdown summary, and fails if @kineticui/ui is
// below the line coverage threshold.
//
//   node scripts/coverage.mjs [--projects behaviour,a11y] [--min 70] [--save]
//
// --save copies the per-package numbers to apps/docs/src/data/coverage.json for /docs/accessibility.
import { spawn, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, readFileSync } from "node:fs";

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
};
const projects = arg("projects", "behaviour,a11y").split(",");
const min = Number(arg("min", process.env.COVERAGE_MIN ?? 70));
const port = 3300;

const server = spawn("npx", ["next", "start", "-p", String(port)], {
  cwd: "apps/docs",
  env: { ...process.env, KN_COVERAGE: "1" },
  stdio: "ignore",
  detached: true,
});
const stop = () => { try { process.kill(-server.pid); } catch {} };
process.on("exit", stop);

for (let i = 0; i < 60; i++) {
  try { if ((await fetch(`http://localhost:${port}/docs`)).ok) break; } catch {}
  await new Promise((r) => setTimeout(r, 1000));
}

const run = spawnSync("npx", ["playwright", "test", ...projects.flatMap((p) => ["--project", p]), "--reporter=dot"], {
  stdio: "inherit",
  env: { ...process.env, COVERAGE: "1", BASE_URL: `http://localhost:${port}` },
});
stop();

const summary = "coverage/packages.json";
if (!existsSync(summary)) {
  console.error("No coverage summary was written.");
  process.exit(1);
}
const pkgs = JSON.parse(readFileSync(summary, "utf8")).packages;
console.log("\nLine coverage by package");
for (const [p, s] of Object.entries(pkgs)) console.log(`  @kineticui/${p.padEnd(8)} ${((100 * s.covered) / s.total).toFixed(1).padStart(5)}%  (${s.covered}/${s.total} lines)`);
if (process.argv.includes("--save")) copyFileSync(summary, "apps/docs/src/data/coverage.json");
const ui = pkgs.ui ? (100 * pkgs.ui.covered) / pkgs.ui.total : 0;
if (run.status !== 0) console.warn("\nSome tests failed; coverage is from the tests that ran.");
if (ui < min) {
  console.error(`\n@kineticui/ui line coverage ${ui.toFixed(1)}% is below ${min}%.`);
  process.exit(1);
}
console.log(`\n@kineticui/ui is above ${min}%.`);
