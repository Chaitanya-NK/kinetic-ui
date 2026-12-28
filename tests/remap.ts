// Turbopack follows the packages' dist/*.js.map for most files, but not all: some chunk maps stop at
// packages/<pkg>/dist/*.js. Compose those with the dist maps so coverage lands on src/.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import remapping from "@jridgewell/remapping";

const root = process.cwd();
const prefix = /^(turbopack:\/\/\/)?\[project\]\//;

export function remapToSource(map: { sources: string[]; sections?: unknown }) {
  if (map.sections || !map.sources.some((s) => /packages\/\w+\/dist\/.*\.js$/.test(s))) return map;
  return remapping(map as never, (file) => {
    const rel = file.replace(prefix, "");
    if (!/^packages\/\w+\/dist\/.*\.js$/.test(rel)) return null;
    const mapFile = join(root, `${rel}.map`);
    if (!existsSync(mapFile)) return null;
    const m = JSON.parse(readFileSync(mapFile, "utf8"));
    // dist maps point at ../../src/...; make them repo-relative like the rest.
    const dir = rel.split("/").slice(0, -1).join("/");
    m.sources = m.sources.map((s: string) => `turbopack:///[project]/${join(dir, s)}`);
    m.sourceRoot = undefined;
    return m;
  }, { excludeContent: false }) as unknown as typeof map;
}
