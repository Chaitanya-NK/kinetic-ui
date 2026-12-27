import "server-only";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { IconifyJSON } from "@kineticui/icons/iconify";

/** Find node_modules/@iconify-json/<set>/icons.json, walking up from the app folder (workspaces hoist packages). */
function setFile(prefix: string) {
  let dir = process.cwd();
  for (;;) {
    const f = join(dir, "node_modules", "@iconify-json", prefix, "icons.json");
    if (existsSync(f)) return f;
    const up = dirname(dir);
    if (up === dir) throw new Error(`Install @iconify-json/${prefix} to use it in the docs`);
    dir = up;
  }
}
const cache = new Map<string, IconifyJSON>();

function load(prefix: string): IconifyJSON {
  if (!cache.has(prefix)) cache.set(prefix, JSON.parse(readFileSync(setFile(prefix), "utf8")) as IconifyJSON);
  return cache.get(prefix)!;
}

/**
 * Pick a few icons out of the installed @iconify-json sets at build time, so the docs demos
 * render on the server and never wait for the Iconify API. Only the picked icons reach the page.
 */
export function pickIcons(names: string[]): IconifyJSON[] {
  const bySet = new Map<string, string[]>();
  for (const n of names) {
    const [p, name] = n.split(":") as [string, string];
    bySet.set(p, [...(bySet.get(p) ?? []), name]);
  }
  return [...bySet].map(([prefix, list]) => {
    const full = load(prefix);
    const out: IconifyJSON = { prefix, icons: {}, width: full.width, height: full.height, left: full.left, top: full.top };
    for (const n of list) {
      const alias = full.aliases?.[n];
      if (alias) {
        out.aliases = { ...out.aliases, [n]: alias };
        out.icons[alias.parent] = full.icons[alias.parent]!;
      } else if (full.icons[n]) out.icons[n] = full.icons[n];
      else throw new Error(`Docs icon ${prefix}:${n} doesn't exist`);
    }
    return out;
  });
}
