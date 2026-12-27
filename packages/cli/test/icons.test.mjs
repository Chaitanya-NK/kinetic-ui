import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtempSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { componentName, iconsAdd, iconsSearch, parseName, svgToJsx } from "../dist/icons.js";

const SET = {
  prefix: "demo",
  width: 24,
  height: 24,
  icons: {
    rocket: { body: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 13a8 8 0 0 1 7 7"/></g>' },
    wide: { body: '<path fill="currentColor" style="fill-rule:evenodd;opacity:.5" d="M0 0h32v16H0z"/>', width: 32, height: 16 },
  },
  aliases: { "rocket-flipped": { parent: "rocket", hFlip: true } },
};

function server() {
  return new Promise((done) => {
    const s = createServer((req, res) => {
      const u = new URL(req.url, "http://x");
      res.setHeader("content-type", "application/json");
      if (u.pathname === "/demo.json") {
        const want = u.searchParams.get("icons").split(",");
        const icons = {}, aliases = {}, not_found = [];
        for (const n of want) {
          if (SET.icons[n]) icons[n] = SET.icons[n];
          else if (SET.aliases[n]) { aliases[n] = SET.aliases[n]; icons[SET.aliases[n].parent] = SET.icons[SET.aliases[n].parent]; }
          else not_found.push(n);
        }
        return res.end(JSON.stringify({ prefix: "demo", width: 24, height: 24, icons, aliases, not_found }));
      }
      if (u.pathname === "/nope.json") return res.end("404");
      if (u.pathname === "/collections") return res.end(JSON.stringify({ demo: { name: "Demo Icons", author: { name: "Maya Kapoor" }, license: { spdx: "MIT", url: "https://example.com/license" } } }));
      if (u.pathname === "/search") return res.end(JSON.stringify({ icons: ["demo:rocket", "other:rocket-2"], total: 2 }));
      res.statusCode = 404;
      res.end("{}");
    });
    s.listen(0, () => done(s));
  });
}

test("names", () => {
  assert.deepEqual(parseName("tabler:rocket"), { prefix: "tabler", name: "rocket" });
  assert.deepEqual(parseName("simple-icons:github"), { prefix: "simple-icons", name: "github" });
  assert.equal(parseName("rocket"), null);
  assert.equal(componentName("simple-icons", "github"), "SimpleIconsGithub");
  assert.equal(componentName("mdi", "numeric-1-box"), "MdiNumeric1Box");
});

test("svgToJsx converts attributes and styles", () => {
  const out = svgToJsx('<path stroke-width="2" class="a" xlink:href="#x" style="fill-rule:evenodd;opacity:.5"/><text>{a}</text>');
  assert.match(out, /strokeWidth="2"/);
  assert.match(out, /className="a"/);
  assert.match(out, /xlinkHref="#x"/);
  assert.match(out, /style=\{\{ "fillRule": "evenodd", "opacity": ".5" \}\}/);
  assert.match(out, /<path [^>]*\/>/);
  assert.match(out, /\{"\{"\}a\{"\}"\}/);
});

test("icons add writes components, an index and licences from the API", async () => {
  const s = await server();
  const api = `http://localhost:${s.address().port}`;
  const cwd = mkdtempSync(join(tmpdir(), "kn-icons-"));
  const logs = [];
  const r = await iconsAdd(cwd, ["demo:rocket", "demo:wide", "demo:rocket-flipped", "demo:missing"], { dir: "components/kinetic", api, dryRun: false, overwrite: false, log: (l) => logs.push(l) });
  assert.deepEqual(r.written.sort(), ["DemoRocket", "DemoRocketFlipped", "DemoWide"]);
  assert.deepEqual(r.missing, ["demo:missing"]);
  const dir = join(cwd, "components/kinetic/icons");
  const rocket = readFileSync(join(dir, "DemoRocket.tsx"), "utf8");
  assert.match(rocket, /^\/\/ demo:rocket · Demo Icons by Maya Kapoor · MIT https:\/\/example.com\/license/);
  assert.match(rocket, /export const DemoRocket = React.forwardRef/);
  assert.match(rocket, /strokeWidth="2"/);
  const wide = readFileSync(join(dir, "DemoWide.tsx"), "utf8");
  assert.match(wide, /viewBox="0 0 32 16"/);
  assert.match(wide, /size \* 2/);
  assert.match(readFileSync(join(dir, "DemoRocketFlipped.tsx"), "utf8"), /scale\(-1 1\)/);
  assert.match(readFileSync(join(dir, "index.ts"), "utf8"), /export \{ DemoWide \} from "\.\/DemoWide";/);
  assert.match(readFileSync(join(dir, "LICENSES.md"), "utf8"), /\*\*demo\*\*: Demo Icons by Maya Kapoor · MIT/);

  // A second run leaves existing files alone unless --overwrite is passed.
  const again = await iconsAdd(cwd, ["demo:rocket"], { dir: "components/kinetic", api, dryRun: false, overwrite: false, log: () => {} });
  assert.deepEqual(again.written, []);

  // Dry runs write nothing.
  const cwd2 = mkdtempSync(join(tmpdir(), "kn-icons-"));
  await iconsAdd(cwd2, ["demo:rocket"], { dir: "components/kinetic", api, dryRun: true, overwrite: false, log: () => {} });
  assert.equal(existsSync(join(cwd2, "components")), false);

  await assert.rejects(iconsAdd(cwd, ["nope:x"], { dir: "c", api, dryRun: false, overwrite: false, log: () => {} }), /Unknown icon set/);
  await assert.rejects(iconsAdd(cwd, ["bad name"], { dir: "c", api, dryRun: false, overwrite: false, log: () => {} }), /isn't an icon name/);

  const found = await iconsSearch("rocket", { api, log: () => {} });
  assert.deepEqual(found, ["demo:rocket", "other:rocket-2"]);
  s.close();
});

test("brand: and brand-color: names resolve through the catalog", async () => {
  const { resolveBrand } = await import("../dist/icons.js");
  assert.deepEqual(parseName("brand:aws-s3"), { prefix: "simple-icons", name: "amazons3" });
  assert.deepEqual(parseName("brand-color:aws-s3"), { prefix: "logos", name: "aws-s3" });
  assert.deepEqual(parseName("brand:github"), { prefix: "simple-icons", name: "github" });
  assert.equal(resolveBrand("linode", false), "logos:linode"); // colour-only brand
  assert.equal(resolveBrand("not-catalogued", false), "simple-icons:notcatalogued");
});
