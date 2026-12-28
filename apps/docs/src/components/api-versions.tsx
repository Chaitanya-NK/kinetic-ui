"use client";

import * as React from "react";
import { Select } from "@kineticui/ui";

export type ApiProp = { name: string; type: string; required: boolean; default: string | null; description?: string };
export type ApiComp = { name: string; props: ApiProp[]; native?: string | null };
export type ApiSnapshot = { v: string; label: string; comps: ApiComp[] };
export type ApiChange = { v: string; label: string; added: string[]; removed: string[]; changed: string[]; notes: string[] };

const grid = "md:grid-cols-[minmax(140px,0.9fr)_minmax(0,1.4fr)_minmax(90px,0.6fr)]";

function PropsTable({ comp, compare }: { comp: ApiComp; compare?: ApiComp }) {
  const latest = new Map(compare?.props.map((p) => [p.name, p]));
  return (
    <div className="overflow-hidden rounded-2xl border border-border">
      <div className={`hidden gap-4 border-b border-border bg-surface px-4 py-2.5 text-xs font-medium text-subtle md:grid ${grid}`}>
        <span>Prop</span>
        <span>Type</span>
        <span>Default</span>
      </div>
      <div className="divide-y divide-border">
        {comp.props.map((p) => {
          const now = compare ? latest.get(p.name) : p;
          const note = !now ? "removed later" : now.type !== p.type || now.default !== p.default || now.required !== p.required ? "changed later" : null;
          return (
            <div key={p.name} id={`prop-${comp.name}-${p.name}`} className={`grid scroll-mt-24 gap-1.5 px-4 py-3 text-sm transition-colors target:bg-accent-soft/40 md:gap-4 ${grid}`}>
              <div className="flex flex-wrap items-start gap-1.5">
                <code data-prop={p.name} className="font-mono text-[13px] text-accent">{p.name}</code>
                {p.required ? <span className="rounded bg-warning-soft px-1 font-mono text-[10px] text-warning">required</span> : null}
                {note ? <span className="rounded bg-info-soft px-1 font-mono text-[10px] text-info">{note}</span> : null}
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <code className="break-words font-mono text-[12px] leading-5 text-muted">{p.type}</code>
                {p.description ? <span className="text-[13px] leading-relaxed text-subtle">{p.description}</span> : null}
              </div>
              <div className="font-mono text-[12px] text-muted">
                <span className="mr-1 text-subtle md:hidden">Default:</span>
                {p.default ?? <span className="text-subtle">—</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** API reference with a version switcher: props as of any release, and what changed when. */
export function ApiVersions({ snapshots, changes }: { snapshots: ApiSnapshot[]; changes: ApiChange[] }) {
  const [v, setV] = React.useState(snapshots[0].v);
  const snap = snapshots.find((s) => s.v === v) ?? snapshots[0];
  const latest = snapshots[0];
  const isLatest = snap === latest;
  return (
    <section id="api" className="flex scroll-mt-24 flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold tracking-tight">API reference</h2>
        {snapshots.length > 1 ? (
          <Select
            aria-label="Version"
            className="w-48"
            value={v}
            onValueChange={setV}
            options={snapshots.map((s) => ({ value: s.v, label: s.label }))}
          />
        ) : null}
      </div>
      {!isLatest ? (
        <p className="rounded-xl border border-info/30 bg-info-soft px-4 py-2.5 text-sm text-info">
          Showing the API as of v{snap.v}. Props marked “changed later” or “removed later” differ in the latest version.
        </p>
      ) : null}
      {snap.comps.length ? (
        snap.comps.map((c) => (
          <div key={c.name} className="flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <code className="font-mono text-base font-semibold text-foreground">{`<${c.name} />`}</code>
              {c.native ? <span className="text-xs text-subtle">Also accepts every native {c.native} attribute.</span> : null}
              {!isLatest && !latest.comps.some((x) => x.name === c.name) ? <span className="text-xs text-info">Removed later</span> : null}
            </div>
            {c.props.length ? <PropsTable comp={c} compare={isLatest ? undefined : latest.comps.find((x) => x.name === c.name)} /> : null}
          </div>
        ))
      ) : (
        <p className="text-sm text-muted">This component wasn't in v{snap.v}.</p>
      )}
      {changes.length ? (
        <details className="group rounded-2xl border border-border">
          <summary className="cursor-pointer list-none px-4 py-3 text-sm font-medium text-foreground marker:hidden">
            Version history <span className="text-subtle">({changes.length} releases with changes)</span>
          </summary>
          <ol className="flex flex-col divide-y divide-border border-t border-border">
            {changes.map((c) => (
              <li key={c.v} className="flex flex-col gap-1.5 px-4 py-3 text-sm">
                <span className="font-mono text-xs text-accent">{c.label}</span>
                {c.added.length ? <span className="flex flex-wrap items-baseline gap-x-1 break-all text-muted">Added: {c.added.map((x) => <code key={x} className="me-1.5 font-mono text-[12px] text-foreground">{x}</code>)}</span> : null}
                {c.changed.length ? <span className="flex flex-wrap items-baseline gap-x-1 break-all text-muted">Changed: {c.changed.map((x) => <code key={x} className="me-1.5 font-mono text-[12px] text-foreground">{x}</code>)}</span> : null}
                {c.removed.length ? <span className="flex flex-wrap items-baseline gap-x-1 break-all text-muted">Removed: {c.removed.map((x) => <code key={x} className="me-1.5 font-mono text-[12px] text-foreground">{x}</code>)}</span> : null}
                {c.notes.map((n, i) => <span key={i} className="text-subtle">{n.replace(/\*\*|`/g, "")}</span>)}
              </li>
            ))}
          </ol>
        </details>
      ) : null}
    </section>
  );
}
