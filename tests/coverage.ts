// Test fixture that records browser JS coverage when COVERAGE=1 (npm run coverage). Specs import
// `test` and `expect` from here instead of @playwright/test; without COVERAGE it is the plain test.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { test as base, expect } from "@playwright/test";
import MCR from "monocart-coverage-reports";
import { coverageOptions } from "./coverage-options";
import { remapToSource } from "./remap";

const on = process.env.COVERAGE === "1";
// Composing maps is slow and every test loads the same chunks, so each map is read and composed once per worker.
const maps = new Map<string, unknown>();
const mapFor = (file: string) => {
  if (!maps.has(file)) maps.set(file, existsSync(file) ? remapToSource(JSON.parse(readFileSync(file, "utf8"))) : null);
  return maps.get(file);
};
// MCR keeps one copy of each chunk's source and map; send them only the first time.
const sent = new Set<string>();
const chunks = join(process.cwd(), "apps/docs/.next-coverage/static/chunks");

export const test = base.extend<{ coverage: void }>({
  coverage: [
    async ({ page, browserName }, use) => {
      if (!on || browserName !== "chromium") return use();
      await page.coverage.startJSCoverage({ resetOnNavigation: false });
      await use();
      const entries = (await page.coverage.stopJSCoverage()).filter((e) => e.url.includes("/_next/static/chunks/"));
      // Hand MCR the map from disk rather than letting it fetch one per entry.
      for (const e of entries as (typeof entries[number] & { sourceMap?: unknown })[]) {
        // Turbopack names the map differently from the chunk; follow the chunk's sourceMappingURL.
        const name = e.source?.match(/\/\/# sourceMappingURL=(\S+)\s*$/)?.[1];
        if (!name || name.startsWith("data:")) continue;
        const file = join(chunks, name);
        if (sent.has(e.url)) continue;
        sent.add(e.url);
        const map = mapFor(file);
        if (map) e.sourceMap = map;
      }
      await MCR(coverageOptions).add(entries);
    },
    { auto: true },
  ],
});

export { expect };
export type { Page, Locator } from "@playwright/test";
