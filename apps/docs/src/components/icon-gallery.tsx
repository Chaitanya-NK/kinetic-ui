"use client";

import * as React from "react";
import { Icon, iconCategories, iconCategoryList, iconNames, iconVariants, type IconName } from "@kineticui/icons";
import { SearchInput, SegmentedControl, Select, Slider, Switch, toast } from "@kineticui/ui";
import { cn } from "@kineticui/core";
import { CodeBlock } from "./code-block";

const pascal = (n: string) => n.split("-").map((p) => p[0]!.toUpperCase() + p.slice(1)).join("") + "Icon";
const isVariant = (n: string) => n in iconVariants;
const label = Object.fromEntries(iconCategoryList.map((c) => [c.id, c.label])) as Record<string, string>;
const drawnCount = iconNames.filter((n) => !isVariant(n)).length;
const PAGE = 240;

export function IconGallery() {
  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState("all");
  const [variants, setVariants] = React.useState(true);
  const [size, setSize] = React.useState(24);
  const [stroke, setStroke] = React.useState(2);
  const [copyAs, setCopyAs] = React.useState("jsx");
  const [selected, setSelected] = React.useState<IconName>("sparkle");
  const [limit, setLimit] = React.useState(PAGE);
  const sentinel = React.useRef<HTMLDivElement>(null);

  // /icons?q=arrow filters; /icons?icon=arrow-right (from site search) selects that icon.
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const icon = params.get("icon");
    const query = params.get("q") ?? icon;
    if (query) setQ(query);
    if (icon && (iconNames as readonly string[]).includes(icon)) setSelected(icon as IconName);
  }, []);

  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const shown = React.useMemo(
    () =>
      iconNames.filter((n) => {
        if (!variants && isVariant(n)) return false;
        if (cat !== "all" && iconCategories[n] !== cat) return false;
        const hay = `${n} ${label[iconCategories[n] ?? ""] ?? ""}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, cat, variants],
  );

  // Render in pages as you scroll: 2,000 SVGs at once would make typing in the search box lag.
  React.useEffect(() => setLimit(PAGE), [q, cat, variants]);
  React.useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => e[0]?.isIntersecting && setLimit((l) => l + PAGE), { rootMargin: "800px" });
    io.observe(el);
    return () => io.disconnect();
  }, [shown.length]);

  const copy = async (n: IconName) => {
    setSelected(n);
    const text = copyAs === "jsx" ? `<${pascal(n)} />` : copyAs === "name" ? n : `import { ${pascal(n)} } from "@kineticui/icons";`;
    await navigator.clipboard?.writeText(text).catch(() => {});
    toast.success(`Copied ${copyAs === "name" ? n : pascal(n)}`, { duration: 1500 });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="sticky top-16 z-10 -mx-2 flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-background/90 p-3 backdrop-blur-xl">
        <SearchInput value={q} onValueChange={setQ} placeholder={`Search ${iconNames.length.toLocaleString()} icons…`} className="w-full sm:w-64" />
        <Select
          value={cat}
          onValueChange={setCat}
          size="sm"
          className="w-48"
          aria-label="Category"
          options={[{ value: "all", label: "All categories" }, ...iconCategoryList.map((c) => ({ value: c.id, label: c.label }))]}
        />
        <Switch checked={variants} onCheckedChange={setVariants} label="Variants" />
        <label className="flex w-32 flex-col gap-1 text-xs text-subtle">
          Size {size}px
          <Slider min={16} max={48} step={2} value={[size]} onValueChange={(v) => setSize(v[0]!)} aria-label="Icon size" />
        </label>
        <label className="flex w-32 flex-col gap-1 text-xs text-subtle">
          Stroke {stroke}
          <Slider min={1} max={3} step={0.25} value={[stroke]} onValueChange={(v) => setStroke(v[0]!)} aria-label="Stroke width" />
        </label>
        <SegmentedControl className="ml-auto" value={copyAs} defaultValue="jsx" onValueChange={setCopyAs} options={[{ value: "jsx", label: "JSX" }, { value: "import", label: "Import" }, { value: "name", label: "Name" }]} />
      </div>
      <p className="-mt-2 text-sm text-subtle">
        {shown.length.toLocaleString()} shown · {drawnCount} drawn icons, plus {(iconNames.length - drawnCount).toLocaleString()} variants that add a badge (plus, check, lock, clock…) to a drawn icon.
      </p>
      <div className="grid gap-6 lg:grid-cols-[1fr_300px] [&>*]:min-w-0">
        <div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2 sm:grid-cols-[repeat(auto-fill,minmax(104px,1fr))]">
            {shown.slice(0, limit).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => void copy(n)}
                title={pascal(n)}
                className={cn(
                  "group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border p-2 transition-colors",
                  selected === n ? "border-accent bg-accent-soft/40" : "border-border bg-surface hover:border-border-strong hover:bg-surface-raised",
                )}
              >
                <Icon name={n} size={size} strokeWidth={stroke} className="transition-transform group-hover:scale-110" />
                <span className="w-full truncate text-center text-[10px] text-subtle">{n}</span>
              </button>
            ))}
            {!shown.length ? <p className="col-span-full py-16 text-center text-subtle">No icons match “{q}”.</p> : null}
          </div>
          {limit < shown.length ? <div ref={sentinel} className="h-10" aria-hidden /> : null}
        </div>
        <aside className="flex h-fit flex-col gap-4 rounded-2xl border border-border bg-surface p-5 lg:sticky lg:top-40">
          <div className="flex aspect-square items-center justify-center rounded-xl bg-background">
            <Icon name={selected} size={96} strokeWidth={stroke} />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-sm">{pascal(selected)}</span>
            <span className="text-xs text-subtle">{label[iconCategories[selected] ?? ""]}</span>
          </div>
          <CodeBlock code={`import { ${pascal(selected)} } from "@kineticui/icons";\n\n<${pascal(selected)} size={${size}} strokeWidth={${stroke}} />\n// or\n<Icon name="${selected}" />`} />
        </aside>
      </div>
    </div>
  );
}
