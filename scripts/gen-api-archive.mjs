// Builds apps/docs/src/data/api-archive.json: the props of every component as of each release tag, plus the
// changelog lines that mention it. The docs use it for the version switcher on component pages.
//
//   npm run archive:api            all tags (about a minute)
//   npm run archive:api -- v0.7.0  only add or refresh these tags
//
// Each tag's packages/{ui,motion,core} are extracted with `git archive` and read by scripts/gen-props.mjs.
// Props are stored only for the versions where they changed, so the file stays small.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const target = `${root}apps/docs/src/data/api-archive.json`;
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });

const tags = git("tag", "--list", "v*").split("\n").filter((t) => /^v\d+\.\d+\.\d+$/.test(t));
const semver = (v) => v.replace(/^v/, "").split(".").map(Number);
const cmp = (a, b) => { const x = semver(a), y = semver(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; };
tags.sort(cmp);

const only = process.argv.slice(2);
const cacheDir = `${root}node_modules/.cache/api-archive`;
mkdirSync(cacheDir, { recursive: true });

/** Props of one tag, from cache when we've read it before (tags don't move). */
function propsAt(tag) {
  const cached = `${cacheDir}/${tag}.json`;
  if (existsSync(cached) && !only.includes(tag)) return JSON.parse(readFileSync(cached, "utf8"));
  const dir = `/tmp/kn-archive/${tag}`;
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const paths = ["packages/ui", "packages/motion", "packages/core"].filter((p) => git("ls-tree", "--name-only", tag, p).trim());
  execFileSync("sh", ["-c", `git archive ${tag} ${paths.join(" ")} | tar -x -C ${dir}`], { cwd: root });
  symlinkSync(`${root}node_modules`, `${dir}/node_modules`);
  execFileSync("node", [`${root}scripts/gen-props.mjs`], { env: { ...process.env, PROPS_SRC: dir, PROPS_OUT: cached }, stdio: ["ignore", "ignore", "inherit"] });
  rmSync(dir, { recursive: true, force: true });
  return JSON.parse(readFileSync(cached, "utf8"));
}

// Compact a component's props to [name, type, required, default] rows.
const pack = (props) => props.map((p) => [p.name, p.type, p.required ? 1 : 0, p.default ?? null]);

/** @type {Record<string, Record<string, { since: string; history: { v: string; props: any[] }[] }>>} */
const components = {};
for (const tag of tags) {
  const v = tag.slice(1);
  process.stdout.write(`  ${tag}… `);
  const data = propsAt(tag);
  console.log(`${Object.keys(data).length} files`);
  for (const [slug, comps] of Object.entries(data)) {
    for (const c of comps) {
      const entry = ((components[slug] ??= {})[c.name] ??= { since: v, history: [] });
      const props = pack(c.props);
      const last = entry.history.at(-1);
      if (!last || JSON.stringify(last.props) !== JSON.stringify(props)) entry.history.push({ v, props });
    }
  }
}

// Changelog lines that name a component, by version. Matches `Name`, <Name>, or the slug in backticks.
const changelog = readFileSync(`${root}CHANGELOG.md`, "utf8");
const sections = [...changelog.matchAll(/^## \[(\d+\.\d+\.\d+)\][^\n]*\n([\s\S]*?)(?=^## \[|$(?![\s\S]))/gm)];
/** @type {Record<string, { v: string; text: string }[]>} */
const notes = {};
for (const [, v, body] of sections) {
  const bullets = body.split("\n").filter((l) => /^\s*- /.test(l)).map((l) => l.replace(/^\s*- /, "").trim());
  for (const [slug, comps] of Object.entries(components)) {
    const names = Object.keys(comps);
    const re = new RegExp(`(\`${slug}\`|${names.map((n) => `\\b${n}\\b`).join("|")})`);
    for (const b of bullets) if (re.test(b)) (notes[slug] ??= []).push({ v, text: b });
  }
}

const out = { versions: tags.map((t) => t.slice(1)), components, notes };
mkdirSync(`${root}apps/docs/src/data`, { recursive: true });
writeFileSync(target, JSON.stringify(out));
const kb = Math.round(JSON.stringify(out).length / 1024);
console.log(`✓ API archive: ${tags.length} releases, ${Object.keys(components).length} files, ${kb} KB → apps/docs/src/data/api-archive.json`);
