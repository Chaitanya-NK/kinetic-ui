import * as React from "react";

import { brandIds } from "./brands";

export { brandCatalog, brandCategoryList } from "./brands";

/**
 * <Icon icon="tabler:rocket" /> renders any of the 200,000+ open-source icons on Iconify
 * (https://iconify.design): Tabler, Lucide, Material Symbols, Font Awesome Free, Simple Icons
 * brand logos and more. Icons load from the Iconify API on first use and are cached in memory.
 *
 * To work offline or render on the server, register the data up front with addCollection()
 * (for example from the @iconify-json/<set> packages), or copy icons into your project with
 * `npx @kineticui/cli icons add tabler:rocket`.
 */

/** One icon in Iconify's JSON format. */
export type IconifyIcon = {
  body: string;
  left?: number;
  top?: number;
  width?: number;
  height?: number;
  rotate?: number;
  hFlip?: boolean;
  vFlip?: boolean;
};

/** A set of icons in Iconify's JSON format, as served by the API and the @iconify-json packages. */
export type IconifyJSON = {
  prefix: string;
  icons: Record<string, IconifyIcon>;
  aliases?: Record<string, Partial<IconifyIcon> & { parent: string }>;
  not_found?: string[];
  left?: number;
  top?: number;
  width?: number;
  height?: number;
};

type Resolved = Required<Pick<IconifyIcon, "body" | "left" | "top" | "width" | "height">> & Pick<IconifyIcon, "rotate" | "hFlip" | "vFlip">;

const DEFAULT_API = "https://api.iconify.design";
const store = new Map<string, Resolved | null>(); // "prefix:name" → icon, or null when the API has no such icon
const listeners = new Map<string, Set<() => void>>();
const queued = new Map<string, Set<string>>(); // api|prefix → names waiting for the next batch
let flushScheduled = false;

function notify(key: string) {
  listeners.get(key)?.forEach((fn) => fn());
}

/** Split "set:name" (or "set--name", or "@provider:set:name" without the provider) into its parts. */
export function parseIconName(name: string): { prefix: string; name: string } | null {
  const clean = name.trim().replace(/^@[^:]*:/, "");
  const m = /^([a-z0-9]+(?:-[a-z0-9]+)*):([a-z0-9]+(?:[-_][a-z0-9]+)*)$/.exec(clean) ?? /^([a-z0-9]+)--([a-z0-9]+(?:[-_][a-z0-9]+)*)$/.exec(clean);
  return m ? { prefix: m[1]!, name: m[2]! } : null;
}

function resolve(json: IconifyJSON, name: string, depth = 0): Resolved | null {
  const base = { left: json.left ?? 0, top: json.top ?? 0, width: json.width ?? 16, height: json.height ?? 16 };
  const icon = json.icons[name];
  if (icon) return { ...base, ...icon } as Resolved;
  const alias = json.aliases?.[name];
  if (!alias || depth > 5) return null;
  const parent = resolve(json, alias.parent, depth + 1);
  if (!parent) return null;
  const { parent: _p, ...own } = alias;
  void _p;
  return {
    ...parent,
    ...own,
    rotate: ((parent.rotate ?? 0) + (own.rotate ?? 0)) % 4,
    hFlip: !!parent.hFlip !== !!own.hFlip,
    vFlip: !!parent.vFlip !== !!own.vFlip,
  } as Resolved;
}

/** Register icon data so <Icon> renders it straight away, with no request. Works during server rendering. */
export function addCollection(json: IconifyJSON): void {
  const names = [...Object.keys(json.icons), ...Object.keys(json.aliases ?? {})];
  for (const n of names) {
    const key = `${json.prefix}:${n}`;
    store.set(key, resolve(json, n));
    notify(key);
  }
  for (const n of json.not_found ?? []) {
    const key = `${json.prefix}:${n}`;
    if (!store.has(key)) store.set(key, null);
    notify(key);
  }
}

/** Register one icon under a name of your choice, for example your own logo as "acme:logo". */
export function addIcon(name: string, icon: IconifyIcon): void {
  const parsed = parseIconName(name);
  if (!parsed) throw new Error(`Icon names look like "set:name", got "${name}"`);
  addCollection({ prefix: parsed.prefix, icons: { [parsed.name]: icon } });
}

/** True when the icon's data is already in memory. */
export function iconLoaded(name: string): boolean {
  const p = parseIconName(name);
  return !!p && !!store.get(`${p.prefix}:${p.name}`);
}

async function fetchBatch(api: string, prefix: string, names: string[]) {
  // The API takes up to a few hundred names per request; keep URLs short.
  for (let i = 0; i < names.length; i += 120) {
    const chunk = names.slice(i, i + 120);
    try {
      const res = await fetch(`${api.replace(/\/$/, "")}/${prefix}.json?icons=${chunk.join(",")}`);
      if (!res.ok) throw new Error(String(res.status));
      const json = (await res.json()) as IconifyJSON | number;
      if (typeof json === "number") throw new Error(String(json));
      addCollection(json);
      for (const n of chunk) if (!store.has(`${prefix}:${n}`)) { store.set(`${prefix}:${n}`, null); notify(`${prefix}:${n}`); }
    } catch {
      // Network or API failure: leave the icons unloaded so a later render can retry.
      for (const n of chunk) inflight.delete(`${prefix}:${n}`);
    }
  }
}

const inflight = new Set<string>();

function flush() {
  flushScheduled = false;
  const batches = [...queued.entries()];
  queued.clear();
  for (const [k, names] of batches) {
    const [api, prefix] = k.split("|") as [string, string];
    void fetchBatch(api, prefix, [...names]);
  }
}

function request(api: string, prefix: string, name: string) {
  const key = `${prefix}:${name}`;
  if (store.has(key) || inflight.has(key)) return;
  inflight.add(key);
  const k = `${api}|${prefix}`;
  if (!queued.has(k)) queued.set(k, new Set());
  queued.get(k)!.add(name);
  if (!flushScheduled) {
    flushScheduled = true;
    // Gather every icon rendered in the same tick into one request per set.
    setTimeout(flush, 0);
  }
}

/** Load icons ahead of time, for example before opening a menu full of them. */
export function loadIcons(names: string[], api: string = DEFAULT_API): Promise<void> {
  const parsed = names.map(parseIconName).filter((p): p is { prefix: string; name: string } => !!p);
  const pending = parsed.filter((p) => !store.has(`${p.prefix}:${p.name}`));
  if (!pending.length) return Promise.resolve();
  return new Promise((done) => {
    let left = pending.length;
    const finish = () => { if (--left === 0) done(); };
    for (const p of pending) {
      const key = `${p.prefix}:${p.name}`;
      const fn = () => { if (store.has(key)) { listeners.get(key)?.delete(fn); finish(); } };
      if (!listeners.has(key)) listeners.set(key, new Set());
      listeners.get(key)!.add(fn);
      request(api, p.prefix, p.name);
    }
  });
}

const IconifyContext = /* @__PURE__ */ React.createContext<{ api: string }>({ api: DEFAULT_API });

/** Point <Icon> at your own Iconify API server (self-hosted, or behind your CDN). */
export function IconifyProvider({ api = DEFAULT_API, children }: { api?: string; children: React.ReactNode }) {
  const value = React.useMemo(() => ({ api }), [api]);
  return <IconifyContext.Provider value={value}>{children}</IconifyContext.Provider>;
}

function useIconData(key: string | null, api: string) {
  const subscribe = React.useCallback(
    (fn: () => void) => {
      if (!key) return () => {};
      if (!listeners.has(key)) listeners.set(key, new Set());
      listeners.get(key)!.add(fn);
      return () => listeners.get(key)?.delete(fn);
    },
    [key],
  );
  const get = React.useCallback(() => (key ? store.get(key) : undefined), [key]);
  const data = React.useSyncExternalStore(subscribe, get, get);
  React.useEffect(() => {
    if (!key || store.has(key)) return;
    const [prefix, name] = key.split(":") as [string, string];
    request(api, prefix, name);
  }, [key, api]);
  return data;
}

const escapeText = (s: string) => s.replace(/[&<>]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[ch]!);

export type IconifyIconProps = Omit<React.SVGProps<SVGSVGElement>, "ref" | "children"> & {
  /** Icon name as "set:name", for example "tabler:rocket", "lucide:camera" or "simple-icons:github". */
  icon: string;
  /** Height in px; the width follows the icon's own proportions. Default 24. */
  size?: number | string;
  /** Accessible label. Without one the icon is hidden from screen readers. */
  title?: string;
  /** Mirror the icon horizontally, for example in right-to-left layouts. */
  flip?: "horizontal" | "vertical" | "both";
  /** Shown if the icon can't be found. Default: an empty box of the same size. */
  fallback?: React.ReactNode;
};

/** Any Iconify icon as an inline SVG that takes the text colour. */
export const Icon = /* @__PURE__ */ React.forwardRef<SVGSVGElement, IconifyIconProps>(function Icon(
  { icon, size = 24, title, flip, fallback, color, style, ...props },
  ref,
) {
  const { api } = React.useContext(IconifyContext);
  const parsed = parseIconName(icon);
  const key = parsed ? `${parsed.prefix}:${parsed.name}` : null;
  const data = useIconData(key, api);

  const a11y = title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const };
  const box = (w: number, h: number) => {
    const num = typeof size === "number" ? size : parseFloat(String(size));
    const unit = typeof size === "number" ? "px" : String(size).replace(/^[\d.]+/, "") || "px";
    return { width: Number.isFinite(num) ? `${(num * w) / h}${unit}` : size, height: size };
  };

  if (data === null && fallback !== undefined) return <>{fallback}</>;
  if (!data) {
    // Not loaded yet (or missing): hold the space so nothing jumps when it arrives.
    return <svg ref={ref} viewBox="0 0 24 24" width={size} height={size} data-icon={icon} data-loading={data === undefined ? "" : undefined} {...a11y} style={{ color, ...style }} {...props} />;
  }

  const { left, top, width, height } = data;
  let body = data.body;
  const t: string[] = [];
  const hf = !!data.hFlip !== (flip === "horizontal" || flip === "both");
  const vf = !!data.vFlip !== (flip === "vertical" || flip === "both");
  if (hf || vf) t.push(`translate(${hf ? 2 * left + width : 0} ${vf ? 2 * top + height : 0}) scale(${hf ? -1 : 1} ${vf ? -1 : 1})`);
  const rot = data.rotate ?? 0;
  if (rot) t.push(`rotate(${rot * 90} ${left + width / 2} ${top + height / 2})`);
  if (t.length) body = `<g transform="${t.join(" ")}">${body}</g>`;
  if (title) body = `<title>${escapeText(title)}</title>${body}`;
  const dims = rot % 2 ? box(height, width) : box(width, height);

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={rot % 2 ? `${left + width / 2 - height / 2} ${top + height / 2 - width / 2} ${height} ${width}` : `${left} ${top} ${width} ${height}`}
      width={dims.width}
      height={dims.height}
      data-icon={icon}
      {...a11y}
      style={{ color, ...style }}
      {...props}
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
});

const PREFIX: Record<string, string> = { si: "simple-icons", lg: "logos", dv: "devicon" };
const expand = (id: string) => (id ? id.replace(/^(si|lg|dv):/, (_, p: string) => `${PREFIX[p]}:`) : "");

/**
 * The Iconify id for a brand. Catalogued brands (AWS, Google Cloud and Azure services, Atlassian,
 * GitHub, Slack and 400+ more) map to their one-colour Simple Icons logo and full-colour SVG Logos
 * logo. Anything else is looked up by slug: simple-icons:<slug> for mono, logos:<slug> for colour.
 * A full "set:name" id is passed through.
 */
export function resolveBrandIcon(name: string, variant: "mono" | "color" = "mono"): string {
  if (name.includes(":")) return name;
  const slug = name.toLowerCase().trim();
  const guess = `simple-icons:${slug.replace(/-/g, "")}`;
  const entry = brandIds[slug];
  if (entry === undefined) return variant === "color" ? `logos:${slug}` : guess;
  const [m = "", c = ""] = entry.split("|");
  const mono = m === "-" ? "" : m ? expand(m) : guess;
  const color = expand(c);
  return variant === "color" ? color || mono : mono || color;
}

export type BrandIconProps = Omit<IconifyIconProps, "icon"> & {
  /** Brand slug, for example "github", "aws-s3", "microsoft-teams", "google-cloud-run" or "slack". Or a full Iconify id. */
  name: string;
  /** "mono" (default) takes the text colour; "color" shows the brand's own colours where a colour logo exists. */
  variant?: "mono" | "color";
};

/**
 * A brand logo: one-colour from Simple Icons (CC0), full-colour from SVG Logos (CC0). Logos are
 * trademarks of their owners: use them to refer to the brand and follow its guidelines.
 */
export const BrandIcon = /* @__PURE__ */ React.forwardRef<SVGSVGElement, BrandIconProps>(function BrandIcon({ name, variant = "mono", ...props }, ref) {
  return <Icon ref={ref} icon={resolveBrandIcon(name, variant)} {...props} />;
});

/** Alias for <Icon>, for files that also use the Kinetic `Icon` from "@kineticui/icons". */
export const IconifyIcon = Icon;
