#!/usr/bin/env node
/**
 * Load every package entry in plain Node ESM and server-render a few components.
 *
 * Bundlers forgive missing file extensions; Node doesn't. Frameworks that load dependencies in Node
 * (Vite SSR, React Router, Remix, Vitest) would break if a relative import lost its ".js", and this
 * catches that before release.
 *
 *   npm run check:esm       (after npm run build:packages)
 */
import * as React from "react";
import { renderToString } from "react-dom/server";

const entries = ["@kineticui/core", "@kineticui/core/theme", "@kineticui/core/emotion", "@kineticui/icons", "@kineticui/motion", "@kineticui/ui", "@kineticui/ui/form", "@kineticui/blocks"];

const mods = {};
for (const e of entries) {
  mods[e] = await import(e);
  console.log(`✓ ${e.padEnd(26)} ${Object.keys(mods[e]).length} exports`);
}

const h = React.createElement;
const ui = mods["@kineticui/ui"];
const { ThemeProvider } = mods["@kineticui/core/theme"];
const html = renderToString(
  h(ThemeProvider, null,
    h(ui.Button, null, "Save"),
    h(ui.Badge, { variant: "success" }, "Paid"),
    h(ui.Persona, { name: "Maya Kapoor", subtitle: "Design lead" }),
    h(ui.DataTable, { data: [{ id: "1", name: "Maya Kapoor" }], columns: [{ key: "name", header: "Name" }], getRowId: (r) => r.id }),
    h(mods["@kineticui/icons"].SearchIcon),
    h(mods["@kineticui/motion"].NumberTicker, { value: 42 }),
  ),
);
for (const text of ["Save", "Paid", "Maya Kapoor", "<svg"]) {
  if (!html.includes(text)) {
    console.error(`✗ Server render is missing "${text}"`);
    process.exit(1);
  }
}
console.log(`✓ Server-rendered ${html.length} characters of HTML`);
