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

const entries = ["@kineticui/core", "@kineticui/core/theme", "@kineticui/core/emotion", "@kineticui/icons", "@kineticui/icons/iconify", "@kineticui/icons/brands", "@kineticui/motion", "@kineticui/ui", "@kineticui/ui/form", "@kineticui/ui/locales", "@kineticui/blocks"];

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
// Iconify icons registered up front render on the server with no request.
const iconify = mods["@kineticui/icons/iconify"];
iconify.addCollection({ prefix: "demo", width: 24, height: 24, icons: { rocket: { body: '<path d="M4 13a8 8 0 0 1 7 7"/>' } }, aliases: { "rocket-flip": { parent: "rocket", hFlip: true } } });
iconify.addIcon("simple-icons:kinetic", { body: '<path d="M0 0h24v24H0z"/>' });
const iconHtml = renderToString(h("div", null, h(iconify.Icon, { icon: "demo:rocket", title: "Launch" }), h(iconify.Icon, { icon: "demo:rocket-flip" }), h(iconify.BrandIcon, { name: "kinetic" }), h(iconify.Icon, { icon: "demo:unknown" })));
for (const text of ['M4 13a8 8 0 0 1 7 7', "<title>Launch</title>", 'scale(-1 1)', 'M0 0h24v24H0z', 'data-loading']) {
  if (!iconHtml.includes(text)) {
    console.error(`✗ Icon server render is missing "${text}"`);
    process.exit(1);
  }
}
for (const text of ["Save", "Paid", "Maya Kapoor", "<svg"]) {
  if (!html.includes(text)) {
    console.error(`✗ Server render is missing "${text}"`);
    process.exit(1);
  }
}
console.log(`✓ Server-rendered ${html.length} characters of HTML`);

// LocaleProvider: German strings and Monday-first weeks render on the server.
const localized = renderToString(
  h(ui.LocaleProvider, { locale: "de-DE", messages: mods["@kineticui/ui/locales"].de },
    h(ui.Select, { options: [{ value: "a", label: "A" }] }),
    h(ui.Pagination, { page: 1, totalPages: 3, onPageChange: () => {} }),
  ),
);
for (const text of ["Auswählen…", "Nächste Seite"]) {
  if (!localized.includes(text)) {
    console.error(`✗ Localized server render is missing "${text}"`);
    process.exit(1);
  }
}
console.log("✓ LocaleProvider renders German on the server");
