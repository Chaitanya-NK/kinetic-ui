"use client";

/**
 * Props playground: controls generated from a component's prop types (props.json), a live preview,
 * and the JSX for the current settings. Example data for components that need it lives in
 * src/playground/presets.tsx.
 */
import * as React from "react";
import * as UI from "@kineticui/ui";
import * as Motion from "@kineticui/motion";
import { Input, NumberInput, SegmentedControl, Select, Switch } from "@kineticui/ui";
import { DotBackground } from "@kineticui/motion";
import { RotateCcwIcon } from "@kineticui/icons";
import { CodeBlock } from "./code-block";
import { presets, type Preset } from "@/playground/presets";

export type PlaygroundProp = { name: string; type: string; required: boolean; default: string | null; description: string };

type Control =
  | { kind: "boolean"; name: string; description: string }
  | { kind: "enum"; name: string; options: string[]; description: string }
  | { kind: "number"; name: string; description: string }
  | { kind: "text"; name: string; description: string };

// Props that only make sense from code: handlers, refs, data, class names, ids, ARIA wiring.
const SKIP = /^(on[A-Z]|ref$|className$|style$|id$|asChild$|key$|render|get[A-Z]|format|parse|validate|filter|aria-|data-|value$|defaultValue$|open$|defaultOpen$|name$|form$|storageKey$|.*ClassName$)/;

function toControl(p: PlaygroundProp): Control | null {
  if (SKIP.test(p.name) && !(p.required && !/^on[A-Z]/.test(p.name))) return null;
  const t = p.type.trim();
  if (t === "boolean") return { kind: "boolean", name: p.name, description: p.description };
  if (t === "number") return { kind: "number", name: p.name, description: p.description };
  if (t === "string" || (t === "ReactNode" && /^(children|label|title|description|placeholder|heading|text|caption|subtitle|content|hint|message)$/.test(p.name)))
    return { kind: "text", name: p.name, description: p.description };
  const lits = t.split("|").map((x) => x.trim());
  if (lits.length > 1 && lits.length <= 12 && lits.every((x) => /^"[^"]*"$/.test(x))) return { kind: "enum", name: p.name, options: lits.map((x) => x.slice(1, -1)), description: p.description };
  return null;
}

function parseDefault(p: PlaygroundProp): unknown {
  const d = p.default;
  if (d == null) return undefined;
  if (d === "true" || d === "false") return d === "true";
  if (/^-?\d+(\.\d+)?$/.test(d)) return Number(d);
  if (/^"[^"]*"$/.test(d)) return d.slice(1, -1);
  return undefined;
}

const lookup = (name: string) => ((UI as Record<string, unknown>)[name] ?? (Motion as Record<string, unknown>)[name]) as React.ComponentType<Record<string, unknown>> | undefined;

function attr(k: string, v: unknown): string | null {
  if (v === undefined || v === null || v === "") return null;
  if (v === true) return k;
  if (typeof v === "string") return `${k}="${v.replace(/"/g, "&quot;")}"`;
  if (typeof v === "number" || v === false) return `${k}={${v}}`;
  return null;
}

class Boundary extends React.Component<{ children: React.ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? <p className="text-sm text-subtle">This combination can&apos;t render. Reset to try again.</p> : this.props.children;
  }
}

export function Playground({ slug, component, comps }: { slug: string; component: string; comps: { name: string; props: PlaygroundProp[] }[] }) {
  const preset: Preset = presets[slug] ?? {};
  const name = preset.component ?? component;
  const props = comps.find((c) => c.name === name)?.props ?? [];
  const Comp = preset.render ? null : lookup(name);
  const hide = new Set(preset.hide ?? []);
  const textControl: Control[] = preset.text !== undefined ? [{ kind: "text", name: "children", description: "Content" }] : [];
  const controls = [...textControl, ...props
    .map(toControl)
    .filter((c): c is Control => !!c && !hide.has(c.name) && !(preset.data && c.name in preset.data))].slice(0, 10);
  const initial = React.useMemo(() => {
    const v: Record<string, unknown> = {};
    for (const c of controls) {
      const p = props.find((x) => x.name === c.name);
      v[c.name] = c.name === "children" && !p ? preset.text : preset.values?.[c.name] ?? (p ? parseDefault(p) : undefined);
    }
    return v;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);
  const [values, setValues] = React.useState<Record<string, unknown>>(initial);
  const [run, setRun] = React.useState(0);
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => setReady(true), []);
  const set = (k: string, v: unknown) => setValues((s) => ({ ...s, [k]: v }));

  // Required props the controls can't supply (data, callbacks) need a preset.
  const missing = props.some((p) => p.required && !toControl(p) && !(preset.data && p.name in preset.data) && !(p.name === "children" && (preset.children || preset.text !== undefined)));
  if (!preset.render && (!Comp || missing)) return null;
  if (!controls.length && !preset.data && !preset.render) return null;

  const live = Object.fromEntries(Object.entries(values).filter(([, v]) => v !== undefined));
  const { children: childText, ...rest } = live as { children?: string };
  const element = preset.render
    ? preset.render(live)
    : React.createElement(Comp!, { ...(preset.data ?? {}), ...rest }, childText ?? preset.children);

  const changed = Object.entries(rest)
    .filter(([k, v]) => v !== initial[k] || preset.values?.[k] !== undefined)
    .map(([k, v]) => attr(k, v))
    .filter(Boolean) as string[];
  const dataAttrs = Object.keys(preset.data ?? {}).map((k) => (typeof preset.data![k] === "function" ? `${k}={() => {}}` : typeof preset.data![k] === "string" ? attr(k, preset.data![k]) : `${k}={${k}}`));
  // Required data props the preset renders itself still show in the code, as identifiers.
  const requiredIds = props
    .filter((p) => p.required && !toControl(p) && p.name !== "children" && !(preset.data && p.name in preset.data))
    .map((p) => (/^on[A-Z]/.test(p.name) ? `${p.name}={() => {}}` : `${p.name}={${p.name}}`));
  const all = [...requiredIds, ...dataAttrs, ...changed].filter(Boolean) as string[];
  const kids = childText ?? (typeof preset.children === "string" ? preset.children : preset.childrenCode);
  const open = all.length > 2 ? `<${name}\n  ${all.join("\n  ")}\n` : `<${name}${all.length ? " " + all.join(" ") : ""}`;
  const code = preset.code
    ? preset.code(live)
    : kids
      ? `${open}>${all.length > 2 ? "\n  " : ""}${kids}${all.length > 2 ? "\n" : ""}</${name}>`
      : `${open}${all.length > 2 ? "" : " "}/>`;

  return (
    <section id="playground" className="flex scroll-mt-24 flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold tracking-tight">Playground</h2>
        <button
          type="button"
          onClick={() => {
            setValues(initial);
            setRun((r) => r + 1);
          }}
          className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-subtle hover:bg-surface-raised hover:text-foreground"
        >
          <RotateCcwIcon size={14} aria-hidden /> Reset
        </button>
      </div>
      <div className="grid overflow-hidden rounded-2xl border border-border lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-background p-8 [container-type:inline-size]">
          <DotBackground className="opacity-25" />
          <div key={run} data-playground-preview className="relative flex w-full items-center justify-center">
            {/* Rendered in the browser only: error boundaries don't catch during server rendering. */}
            {ready ? <Boundary onError={() => {}}>{element}</Boundary> : null}
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-border bg-surface p-4 lg:border-s lg:border-t-0">
          {controls.length ? (
            controls.map((c) => {
              const id = `pg-${slug}-${c.name}`;
              const v = values[c.name];
              return (
                <div key={c.name} className="flex flex-col gap-1.5">
                  <label htmlFor={id} className="flex items-center justify-between gap-2 font-mono text-xs text-muted" title={c.description}>
                    {c.name}
                    {c.kind === "boolean" ? <Switch id={id} checked={!!v} onCheckedChange={(x) => set(c.name, x)} /> : null}
                  </label>
                  {c.kind === "enum" ? (
                    c.options.length <= 3 && c.options.join("").length <= 18 ? (
                      <SegmentedControl
                        aria-label={c.name}
                        defaultValue={(v as string) ?? c.options[0]!}
                        value={(v as string) ?? ""}
                        onValueChange={(x) => set(c.name, x)}
                        options={c.options.map((o) => ({ value: o, label: o }))}
                        className="w-full text-xs"
                      />
                    ) : (
                      <Select id={id} size="sm" aria-label={c.name} value={(v as string) ?? ""} placeholder="default" onValueChange={(x) => set(c.name, x)} options={c.options.map((o) => ({ value: o, label: o }))} />
                    )
                  ) : c.kind === "number" ? (
                    <NumberInput aria-label={c.name} value={typeof v === "number" ? v : 0} onValueChange={(x) => set(c.name, x)} min={-1000} max={100000} />
                  ) : c.kind === "text" ? (
                    <Input id={id} value={(v as string) ?? ""} placeholder="default" onChange={(e) => set(c.name, e.target.value || undefined)} className="h-9 text-sm" />
                  ) : null}
                </div>
              );
            })
          ) : (
            <p className="text-sm text-subtle">This component has no props to tweak here; the code shows how it is used.</p>
          )}
        </div>
      </div>
      <CodeBlock code={code} />
    </section>
  );
}
