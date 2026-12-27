/**
 * `kinetic icons` — copy any Iconify icon (Tabler, Lucide, Material Symbols, Simple Icons brand
 * logos and 150+ more sets) into the project as a small React component. Nothing is fetched at
 * runtime, and each file names its set's licence.
 *
 *   kinetic icons add tabler:rocket simple-icons:github
 *   kinetic icons search rocket
 *   kinetic icons list
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
import { brandIds } from "../../icons/src/brands";

export const DEFAULT_ICON_API = process.env.KINETIC_ICONIFY_API ?? "https://api.iconify.design";

type IconData = { body: string; left?: number; top?: number; width?: number; height?: number; rotate?: number; hFlip?: boolean; vFlip?: boolean };
type IconSet = {
  prefix: string;
  icons: Record<string, IconData>;
  aliases?: Record<string, Partial<IconData> & { parent: string }>;
  not_found?: string[];
  left?: number;
  top?: number;
  width?: number;
  height?: number;
};
export type SetInfo = { name?: string; author?: { name?: string; url?: string }; license?: { title?: string; spdx?: string; url?: string } };

export type IconsOptions = { dir: string; api: string; dryRun: boolean; overwrite: boolean; log?: (s: string) => void };

const pascal = (s: string) => s.split(/[-_:]+/).filter(Boolean).map((w) => w[0]!.toUpperCase() + w.slice(1)).join("");
/** "tabler:rocket" → "TablerRocket"; names that would start with a digit get an "Icon" prefix. */
export function componentName(prefix: string, name: string) {
  const n = pascal(prefix) + pascal(name);
  return /^\d/.test(n) ? `Icon${n}` : n;
}

const PREFIX: Record<string, string> = { si: "simple-icons", lg: "logos", dv: "devicon" };
/** "brand:aws-s3" → the brand's one-colour logo id, "brand-color:aws-s3" → its colour logo. Same rules as <BrandIcon>. */
export function resolveBrand(slug: string, color: boolean): string {
  const expand = (id: string) => (id ? id.replace(/^(si|lg|dv):/, (_, p: string) => `${PREFIX[p]}:`) : "");
  const guess = `simple-icons:${slug.replace(/-/g, "")}`;
  const entry = brandIds[slug];
  if (entry === undefined) return color ? `logos:${slug}` : guess;
  const [m = "", c = ""] = entry.split("|");
  const mono = m === "-" ? "" : m ? expand(m) : guess;
  return color ? expand(c) || mono : mono || expand(c);
}

export function parseName(raw: string): { prefix: string; name: string } | null {
  const b = /^brand(-color)?:([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(raw.trim().toLowerCase());
  if (b) {
    const [p, n] = resolveBrand(b[2]!, !!b[1]).split(":") as [string, string];
    return { prefix: p, name: n };
  }
  const m = /^([a-z0-9]+(?:-[a-z0-9]+)*):([a-z0-9]+(?:[-_][a-z0-9]+)*)$/.exec(raw.trim().toLowerCase());
  return m ? { prefix: m[1]!, name: m[2]! } : null;
}

function resolveIcon(set: IconSet, name: string, depth = 0): Required<Pick<IconData, "body" | "left" | "top" | "width" | "height">> & IconData | null {
  const base = { left: set.left ?? 0, top: set.top ?? 0, width: set.width ?? 16, height: set.height ?? 16 };
  if (set.icons[name]) return { ...base, ...set.icons[name]! };
  const a = set.aliases?.[name];
  if (!a || depth > 5) return null;
  const parent = resolveIcon(set, a.parent, depth + 1);
  if (!parent) return null;
  const { parent: _p, ...own } = a;
  void _p;
  return {
    ...parent,
    ...own,
    rotate: ((parent.rotate ?? 0) + (own.rotate ?? 0)) % 4,
    hFlip: !!parent.hFlip !== !!own.hFlip,
    vFlip: !!parent.vFlip !== !!own.vFlip,
  };
}

/** Read a set from an installed @iconify-json/<prefix> package, if the project has one. */
function localSet(cwd: string, prefix: string): { set: IconSet; info: SetInfo } | null {
  try {
    const req = createRequire(join(cwd, "package.json"));
    const set = JSON.parse(readFileSync(req.resolve(`@iconify-json/${prefix}/icons.json`), "utf8")) as IconSet;
    let info: SetInfo = {};
    try {
      info = JSON.parse(readFileSync(req.resolve(`@iconify-json/${prefix}/info.json`), "utf8")) as SetInfo;
    } catch {
      /* info is optional */
    }
    return { set, info };
  } catch {
    return null;
  }
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not fetch ${url} (${res.status})`);
  return (await res.json()) as T;
}

async function remoteSet(api: string, prefix: string, names: string[]): Promise<{ set: IconSet; info: SetInfo }> {
  const base = api.replace(/\/$/, "");
  const set = await getJson<IconSet | number>(`${base}/${prefix}.json?icons=${names.join(",")}`);
  if (typeof set === "number") throw new Error(`Unknown icon set "${prefix}". Search with: npx @kineticui/cli icons search <word>`);
  let info: SetInfo = {};
  try {
    const all = await getJson<Record<string, SetInfo>>(`${base}/collections?prefixes=${prefix}`);
    info = all[prefix] ?? {};
  } catch {
    /* licence lookup is best effort; the file still names the set */
  }
  return { set, info };
}

/* ---------------------------------------------------------------- SVG body → JSX */

const camel = (s: string) => s.replace(/[-:]([a-z])/g, (_, ch: string) => ch.toUpperCase());
const ATTR_RENAME: Record<string, string> = { class: "className", "xlink:href": "xlinkHref", "xml:space": "xmlSpace", "xmlns:xlink": "xmlnsXlink", for: "htmlFor" };

function convertAttrs(attrs: string) {
  return attrs.replace(/([\w:.-]+)\s*=\s*"([^"]*)"/g, (_, name: string, value: string) => {
    if (name === "style") {
      const obj = value
        .split(";")
        .map((d) => d.trim())
        .filter(Boolean)
        .map((d) => {
          const [k, ...v] = d.split(":");
          return `${JSON.stringify(camel(k!.trim()))}: ${JSON.stringify(v.join(":").trim())}`;
        });
      return `style={{ ${obj.join(", ")} }}`;
    }
    const n = ATTR_RENAME[name] ?? (name.startsWith("data-") || name.startsWith("aria-") ? name : camel(name));
    return `${n}=${JSON.stringify(value)}`;
  });
}

/** Turn an SVG fragment into JSX text: camelCase attributes, style objects, escaped braces. */
export function svgToJsx(body: string) {
  return body
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<([a-zA-Z][\w:-]*)((?:\s+[\w:.-]+\s*=\s*"[^"]*")*)\s*(\/?)>/g, (_, tag: string, attrs: string, self: string) => `<${tag}${convertAttrs(attrs)}${self ? " /" : ""}>`)
    .replace(/>([^<]+)</g, (_, text: string) => `>${text.replace(/[{}]/g, (ch) => `{"${ch}"}`)}<`);
}

function iconFile(prefix: string, name: string, icon: ReturnType<typeof resolveIcon> & {}, info: SetInfo) {
  const comp = componentName(prefix, name);
  const { left, top, width, height } = icon;
  let body = icon.body;
  const t: string[] = [];
  if (icon.hFlip || icon.vFlip) t.push(`translate(${icon.hFlip ? 2 * left + width : 0} ${icon.vFlip ? 2 * top + height : 0}) scale(${icon.hFlip ? -1 : 1} ${icon.vFlip ? -1 : 1})`);
  if (icon.rotate) t.push(`rotate(${icon.rotate * 90} ${left + width / 2} ${top + height / 2})`);
  if (t.length) body = `<g transform="${t.join(" ")}">${body}</g>`;
  const swap = (icon.rotate ?? 0) % 2 === 1;
  const vb = swap ? `${left + width / 2 - height / 2} ${top + height / 2 - width / 2} ${height} ${width}` : `${left} ${top} ${width} ${height}`;
  const ratio = swap ? height / width : width / height;
  const widthExpr = Math.abs(ratio - 1) < 1e-6 ? "size" : `typeof size === "number" ? size * ${+ratio.toFixed(4)} : size`;
  const setName = info.name ?? prefix;
  const by = info.author?.name ? ` by ${info.author.name}` : "";
  const lic = info.license?.spdx ?? info.license?.title ?? "see the set's licence";
  const url = info.license?.url ? ` ${info.license.url}` : "";
  return `// ${prefix}:${name} · ${setName}${by} · ${lic}${url}
// Added with \`npx @kineticui/cli icons add\`. This file is yours to edit.
import * as React from "react";

type IconProps = Omit<React.SVGProps<SVGSVGElement>, "ref"> & {
  /** Height in px. Default 24. */
  size?: number | string;
  /** Accessible label. Without one the icon is hidden from screen readers. */
  title?: string;
};

export const ${comp} = React.forwardRef<SVGSVGElement, IconProps>(function ${comp}({ size = 24, title, ...props }, ref) {
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="${vb}"
      width={${widthExpr}}
      height={size}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      ${svgToJsx(body)}
    </svg>
  );
});
`;
}

const HEADER = /^\/\/ ([a-z0-9-]+):([a-z0-9_-]+) · (.*)$/m;

/** Rebuild icons/index.ts and icons/LICENSES.md from the files in the folder. */
function writeIndex(folder: string) {
  const files = readdirSync(folder).filter((f) => f.endsWith(".tsx")).sort();
  const sets = new Map<string, string>();
  const exports: string[] = [];
  for (const f of files) {
    const text = readFileSync(join(folder, f), "utf8");
    const m = HEADER.exec(text);
    const comp = /export const (\w+)/.exec(text)?.[1];
    if (comp) exports.push(`export { ${comp} } from "./${f.replace(/\.tsx$/, "")}";`);
    if (m) sets.set(m[1]!, m[3]!);
  }
  writeFileSync(join(folder, "index.ts"), `// Generated by \`kinetic icons add\`. Re-run it to refresh.\n${exports.join("\n")}\n`);
  const lines = [...sets.entries()].sort().map(([p, d]) => `- **${p}**: ${d}`);
  writeFileSync(
    join(folder, "LICENSES.md"),
    `# Icon licences\n\nIcons in this folder come from these open-source sets (via Iconify). Keep this file with them.\nBrand logos are trademarks of their owners; follow each brand's guidelines.\n\n${lines.join("\n")}\n`,
  );
}

export async function iconsAdd(cwd: string, names: string[], o: IconsOptions) {
  const log = o.log ?? console.log;
  if (!names.length) throw new Error('Name some icons, for example: npx @kineticui/cli icons add tabler:rocket simple-icons:github');
  const bySet = new Map<string, string[]>();
  for (const raw of names) {
    const p = parseName(raw);
    if (!p) throw new Error(`"${raw}" isn't an icon name. Use set:name, for example tabler:rocket`);
    bySet.set(p.prefix, [...new Set([...(bySet.get(p.prefix) ?? []), p.name])]);
  }
  const folder = join(cwd, o.dir, "icons");
  const written: string[] = [];
  const missing: string[] = [];
  for (const [prefix, list] of bySet) {
    const src = localSet(cwd, prefix) ?? (await remoteSet(o.api, prefix, list));
    for (const name of list) {
      const icon = resolveIcon(src.set, name);
      if (!icon) {
        missing.push(`${prefix}:${name}`);
        continue;
      }
      const file = join(folder, `${componentName(prefix, name)}.tsx`);
      const rel = join(o.dir, "icons", `${componentName(prefix, name)}.tsx`);
      if (existsSync(file) && !o.overwrite) {
        log(`  skip  ${rel} (exists; --overwrite to replace)`);
        continue;
      }
      if (!o.dryRun) {
        mkdirSync(folder, { recursive: true });
        writeFileSync(file, iconFile(prefix, name, icon, src.info));
      }
      written.push(componentName(prefix, name));
      log(`  ${o.dryRun ? "would write" : "write"} ${rel}`);
    }
  }
  if (!o.dryRun && existsSync(folder)) writeIndex(folder);
  if (missing.length) log(`\n  Not found: ${missing.join(", ")}. Try: npx @kineticui/cli icons search <word>`);
  if (written.length) {
    const importPath = `@/${o.dir.replace(/^src\//, "").replace(/\\/g, "/")}/icons`;
    log(`\n  import { ${written.slice(0, 3).join(", ")}${written.length > 3 ? ", …" : ""} } from "${importPath}";`);
  }
  if (missing.length && !written.length) process.exitCode = 1;
  return { written, missing };
}

export async function iconsSearch(query: string, o: Pick<IconsOptions, "api" | "log"> & { limit?: number; prefix?: string }) {
  const log = o.log ?? console.log;
  if (!query) throw new Error("Search for a word, for example: npx @kineticui/cli icons search rocket");
  const url = `${o.api.replace(/\/$/, "")}/search?query=${encodeURIComponent(query)}&limit=${o.limit ?? 64}${o.prefix ? `&prefix=${o.prefix}` : ""}`;
  const res = await getJson<{ icons: string[]; total: number }>(url);
  if (!res.icons.length) {
    log(`  No icons match "${query}".`);
    return [];
  }
  const bySet = new Map<string, string[]>();
  for (const n of res.icons) {
    const [p, name] = n.split(":") as [string, string];
    bySet.set(p, [...(bySet.get(p) ?? []), name]);
  }
  for (const [p, list] of bySet) log(`  ${p.padEnd(18)} ${list.join("  ")}`);
  log(`\n  ${res.total} matches. Add one with: npx @kineticui/cli icons add ${res.icons[0]}`);
  return res.icons;
}

export function iconsList(cwd: string, o: Pick<IconsOptions, "dir" | "log">) {
  const log = o.log ?? console.log;
  const folder = join(cwd, o.dir, "icons");
  if (!existsSync(folder)) {
    log("  No icons added yet. Try: npx @kineticui/cli icons add tabler:rocket");
    return [];
  }
  const out: string[] = [];
  for (const f of readdirSync(folder).filter((x) => x.endsWith(".tsx")).sort()) {
    const m = HEADER.exec(readFileSync(join(folder, f), "utf8"));
    if (m) out.push(`${m[1]}:${m[2]}`);
    log(`  ${f.replace(/\.tsx$/, "").padEnd(32)} ${m ? `${m[1]}:${m[2]}` : ""}`);
  }
  return out;
}
