"use client";

import * as React from "react";
import { Icon as KineticIcon, type IconName } from "@kineticui/icons";
import { addCollection, brandCatalog, brandCategoryList, BrandIcon, Icon, type IconifyJSON } from "@kineticui/icons/iconify";
import { SearchInput, SegmentedControl, Select, Spinner, toast } from "@kineticui/ui";
import { cn } from "@kineticui/core";
import { CodeBlock } from "./code-block";
import { SETS } from "@/lib/iconify-sets";

/** Registers the icons the server picked, during the first render, so the page renders without a request. */
function useCollections(collections: IconifyJSON[]) {
  React.useState(() => {
    collections.forEach(addCollection);
    return true;
  });
}

export function IconSetsCompare({ collections }: { collections: IconifyJSON[] }) {
  useCollections(collections);
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full min-w-[560px] text-sm">
        <tbody>
          {SETS.map((s) => (
            <tr key={s.prefix} className="border-b border-border last:border-0">
              <th scope="row" className="w-44 px-5 py-4 text-left font-medium text-foreground">
                {s.label}
                <div className="font-mono text-[11px] font-normal text-subtle">{s.prefix === "kinetic" ? "@kineticui/icons" : `${s.prefix}:`}</div>
              </th>
              {s.names.map((n) => (
                <td key={n} className="px-3 py-4 text-center">
                  {s.prefix === "kinetic" ? (
                    <KineticIcon name={n as IconName} size={26} className="mx-auto text-accent" />
                  ) : (
                    <Icon icon={`${s.prefix}:${n}`} size={26} className="mx-auto" title={`${s.label} ${n}`} />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Every catalogued brand, filterable, in one colour or the brand's own. The first page is preloaded; the rest load from Iconify. */
export function BrandGallery({ collections }: { collections: IconifyJSON[] }) {
  useCollections(collections);
  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState("all");
  const [variant, setVariant] = React.useState("mono");
  const [limit, setLimit] = React.useState(48);
  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const shown = brandCatalog.filter(
    (b) => (cat === "all" || b.category === cat) && terms.every((t) => `${b.slug} ${b.title}`.toLowerCase().includes(t)) && (variant === "mono" ? b.mono || b.color : b.color || b.mono),
  );
  React.useEffect(() => setLimit(48), [q, cat]);
  const pick = async (slug: string) => {
    const text = `<BrandIcon name="${slug}"${variant === "color" ? ' variant="color"' : ""} />`;
    await navigator.clipboard?.writeText(text).catch(() => {});
    toast.success(`Copied ${text}`, { duration: 1500 });
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface p-3">
        <SearchInput value={q} onValueChange={setQ} placeholder={`Search ${brandCatalog.length} brands`} className="w-full sm:w-64" aria-label="Search brands" />
        <Select value={cat} onValueChange={setCat} size="sm" className="w-56" aria-label="Brand category" options={[{ value: "all", label: "All categories" }, ...brandCategoryList.map((c) => ({ value: c.id, label: c.label }))]} />
        <SegmentedControl className="ml-auto" value={variant} defaultValue="mono" onValueChange={setVariant} options={[{ value: "mono", label: "Mono" }, { value: "color", label: "Colour" }]} aria-label="Logo style" />
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-8">
        {shown.slice(0, limit).map((b) => (
          <button
            key={b.slug}
            type="button"
            onClick={() => void pick(b.slug)}
            title={`${b.title} · <BrandIcon name="${b.slug}" />`}
            className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface p-2 text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <BrandIcon name={b.slug} variant={variant as "mono" | "color"} size={28} className="max-w-[80%] transition-transform duration-300 group-hover:scale-110" />
            <span className="w-full truncate text-center text-[10px] text-subtle">{b.title}</span>
          </button>
        ))}
        {!shown.length ? <p className="col-span-full py-12 text-center text-sm text-subtle">No brands match “{q}”. Any Simple Icons slug works too: {"<BrandIcon name=\"…\" />"}.</p> : null}
      </div>
      {limit < shown.length ? (
        <button type="button" onClick={() => setLimit((l) => l + 96)} className="mx-auto rounded-full border border-border px-4 py-2 text-sm text-muted hover:border-border-strong hover:text-foreground">
          Show more ({shown.length - limit} left)
        </button>
      ) : null}
    </div>
  );
}

const FILTERS = [
  { value: "all", label: "All sets" },
  { value: "tabler", label: "Tabler" },
  { value: "lucide", label: "Lucide" },
  { value: "ph", label: "Phosphor" },
  { value: "material-symbols", label: "Material" },
  { value: "simple-icons", label: "Brands" },
];

/** Live search across every Iconify set. Nothing is requested until you type. */
export function IconifySearch() {
  const [q, setQ] = React.useState("");
  const [set, setSet] = React.useState("all");
  const [copyAs, setCopyAs] = React.useState("cli");
  const [state, setState] = React.useState<{ status: "idle" | "loading" | "done" | "error"; icons: string[]; total: number }>({ status: "idle", icons: [], total: 0 });
  const [selected, setSelected] = React.useState<string | null>(null);

  React.useEffect(() => {
    const query = q.trim();
    if (query.length < 2) {
      setState({ status: "idle", icons: [], total: 0 });
      return;
    }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setState((s) => ({ ...s, status: "loading" }));
      try {
        const res = await fetch(`https://api.iconify.design/search?query=${encodeURIComponent(query)}&limit=96${set !== "all" ? `&prefix=${set}` : ""}`, { signal: ctrl.signal });
        const json = (await res.json()) as { icons: string[]; total: number };
        setState({ status: "done", icons: json.icons, total: json.total });
      } catch (e) {
        if ((e as Error).name !== "AbortError") setState({ status: "error", icons: [], total: 0 });
      }
    }, 300);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q, set]);

    const snippet = (n: string) =>
    copyAs === "cli" ? `npx @kineticui/cli icons add ${n}` : n.startsWith("simple-icons:") ? `<BrandIcon name="${n.split(":")[1]}" />` : `<Icon icon="${n}" />`;

  const pick = async (n: string) => {
    setSelected(n);
    await navigator.clipboard?.writeText(snippet(n)).catch(() => {});
    toast.success(copyAs === "cli" ? `Copied the command for ${n}` : `Copied ${n}`, { duration: 1500 });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface p-3">
        <SearchInput value={q} onValueChange={setQ} placeholder="Search 200,000+ icons, e.g. rocket, invoice, github" className="w-full sm:w-80" aria-label="Search Iconify icons" />
        <Select value={set} onValueChange={setSet} options={FILTERS} size="sm" className="w-40" aria-label="Icon set" />
        <SegmentedControl className="ml-auto" value={copyAs} defaultValue="cli" onValueChange={setCopyAs} options={[{ value: "cli", label: "CLI" }, { value: "jsx", label: "JSX" }]} aria-label="Copy as" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_340px] [&>*]:min-w-0">
        <div className="min-h-64 rounded-2xl border border-border bg-surface p-3">
          {state.status === "idle" ? (
            <div className="flex h-full min-h-56 flex-col items-center justify-center gap-3 text-center text-sm text-subtle">
              <p>Type at least two letters to search every open-source set on Iconify.</p>
              <div className="flex flex-wrap justify-center gap-2">
                {["rocket", "invoice", "github", "weather", "chart"].map((w) => (
                  <button key={w} type="button" onClick={() => setQ(w)} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted hover:border-border-strong hover:text-foreground">
                    {w}
                  </button>
                ))}
              </div>
            </div>
          ) : state.status === "loading" && !state.icons.length ? (
            <div className="flex min-h-56 items-center justify-center"><Spinner /></div>
          ) : state.status === "error" ? (
            <p className="flex min-h-56 items-center justify-center text-sm text-subtle">Couldn&apos;t reach the Iconify API. Check your connection and try again.</p>
          ) : !state.icons.length ? (
            <p className="flex min-h-56 items-center justify-center text-sm text-subtle">No icons match “{q}”.</p>
          ) : (
            <>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(64px,1fr))] gap-1.5">
                {state.icons.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => void pick(n)}
                    title={n}
                    className={cn(
                      "flex aspect-square items-center justify-center rounded-xl border transition-colors",
                      selected === n ? "border-accent bg-accent-soft/40 text-foreground" : "border-transparent text-muted hover:border-border hover:bg-surface-raised hover:text-foreground",
                    )}
                  >
                    <Icon icon={n} size={24} />
                  </button>
                ))}
              </div>
              <p className="px-1 pt-3 text-xs text-subtle">
                Showing {state.icons.length} of {state.total.toLocaleString()} matches.
              </p>
            </>
          )}
        </div>
        <aside className="flex h-fit flex-col gap-4 rounded-2xl border border-border bg-surface p-5 lg:sticky lg:top-24">
          <div className="flex aspect-square items-center justify-center rounded-xl bg-background text-foreground">
            {selected ? <Icon icon={selected} size={96} /> : <KineticIcon name="sparkle" size={64} className="text-subtle" />}
          </div>
          <div className="font-mono text-sm text-foreground">{selected ?? "Pick an icon"}</div>
          {selected ? (
            <CodeBlock
              code={`# Copy into your project\nnpx @kineticui/cli icons add \\\n  ${selected}\n\n# Or load at runtime\n${selected.startsWith("simple-icons:") ? `<BrandIcon name="${selected.split(":")[1]}" />` : `<Icon icon="${selected}" />`}`}
            />
          ) : null}
        </aside>
      </div>
    </div>
  );
}
