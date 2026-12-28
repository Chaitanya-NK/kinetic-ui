import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { copyTemplate, parseArgs, toPackageName, toTitle, useLocalPackages } from "../dist/index.js";

const vars = { name: "my-app", title: "My App", kinetic: "^9.9.9" };

for (const fw of ["next", "vite"]) {
  test(`${fw} template is copied with values filled in`, () => {
    const dir = join(mkdtempSync(join(tmpdir(), "kinetic-")), "my-app");
    copyTemplate(fw, dir, vars);
    const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    assert.equal(pkg.name, "my-app");
    assert.equal(pkg.dependencies["@kineticui/ui"], "^9.9.9");
    assert.ok(existsSync(join(dir, ".gitignore")), ".gitignore renamed");
    assert.ok(!existsSync(join(dir, "_gitignore")));
    assert.ok(existsSync(join(dir, ".mcp.json")));
    const css = readFileSync(join(dir, fw === "next" ? "app/globals.css" : "src/index.css"), "utf8");
    assert.match(css, /@import "@kineticui\/core\/styles.css"/);
    assert.match(css, /@source "..\/node_modules\/@kineticui"/);
    const all = [fw === "next" ? "app/hero.tsx" : "src/App.tsx", "README.md"].map((f) => readFileSync(join(dir, f), "utf8")).join("");
    assert.ok(!all.includes("{{"), "no placeholders left");
    assert.match(all, /My App/);
  });
}

test("names and titles are made safe", () => {
  assert.equal(toPackageName("My Cool App!"), "my-cool-app");
  assert.equal(toTitle("my-cool_app"), "My Cool App");
  assert.equal(toTitle("{evil}"), "Evil");
});

test("arguments", () => {
  const o = parseArgs(["shop", "--vite", "--no-install", "--pm", "pnpm", "-y"]);
  assert.deepEqual([o.dir, o.framework, o.install, o.pm, o.yes], ["shop", "vite", false, "pnpm", true]);
  assert.equal(parseArgs(["--next", "--template", "saas-landing"]).template, "saas-landing");
});

test("--local points @kineticui packages at tarballs, with overrides", () => {
  const root = mkdtempSync(join(tmpdir(), "kinetic-"));
  const packs = join(root, "packs");
  mkdirSync(packs);
  for (const n of ["core", "ui", "icons", "motion"]) writeFileSync(join(packs, `kineticui-${n}-0.8.0.tgz`), "");
  const app = join(root, "app");
  copyTemplate("next", app, vars);
  useLocalPackages(app, packs);
  const pkg = JSON.parse(readFileSync(join(app, "package.json"), "utf8"));
  assert.match(pkg.dependencies["@kineticui/ui"], /^file:.*kineticui-ui-0\.8\.0\.tgz$/);
  assert.match(pkg.overrides["@kineticui/core"], /kineticui-core-0\.8\.0\.tgz$/);
  assert.equal(pkg.dependencies.next, "^16.0.0");
});
