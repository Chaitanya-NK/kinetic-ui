#!/usr/bin/env node
/**
 * Bundle-size budgets: what an app ships for a few typical imports (minified + gzipped, React
 * excluded since every app has it). Fails if any import goes over budget, which usually means
 * tree-shaking broke (a side effect at module scope, or the build bundled files together again).
 *
 *   npm run size            (after npm run build:packages)
 */
import { build } from "esbuild";
import { gzipSync } from "node:zlib";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/** [name, code, budget in KB gzip] */
const cases = [
  ["One icon", `import { SearchIcon } from "@kineticui/icons"; export { SearchIcon };`, 1.5],
  ["Iconify <Icon>", `export { Icon } from "@kineticui/icons/iconify";`, 3],
  ["<BrandIcon> with its 439-brand map", `export { BrandIcon } from "@kineticui/icons/iconify";`, 7],
  ["cn() + ThemeProvider", `import { cn } from "@kineticui/core"; import { ThemeProvider } from "@kineticui/core/theme"; export { cn, ThemeProvider };`, 12],
  ["Button", `import { Button } from "@kineticui/ui"; export { Button };`, 13],
  ["Form: Button, Input, Select, Checkbox, Switch, Dialog, Toast", `export { Button, Input, Select, Checkbox, Switch, Dialog, DialogContent, toast, Toaster } from "@kineticui/ui";`, 105],
  ["Dashboard: DataTable, charts, Tabs, Card, Badge, DropdownMenu", `export { DataTable, BarChart, LineChart, Tabs, Card, Badge, DropdownMenu } from "@kineticui/ui";`, 112],
  ["One motion effect (NumberTicker)", `export { NumberTicker } from "@kineticui/motion";`, 45],
];

let failed = 0;
for (const [name, contents, budget] of cases) {
  const r = await build({
    stdin: { contents, resolveDir: root, loader: "js" },
    bundle: true,
    minify: true,
    format: "esm",
    platform: "browser",
    write: false,
    external: ["react", "react-dom", "react/jsx-runtime"],
    logLevel: "silent",
  });
  const kb = gzipSync(r.outputFiles[0].contents).length / 1024;
  const ok = kb <= budget;
  if (!ok) failed++;
  console.log(`${ok ? "✓" : "✗"} ${name.padEnd(62)} ${kb.toFixed(1).padStart(6)} KB  (budget ${budget} KB)`);
}
if (failed) {
  console.error(`\n${failed} import(s) over budget. Check for module-level side effects or a build that bundles files together.`);
  process.exit(1);
}
