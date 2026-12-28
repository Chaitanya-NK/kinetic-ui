import archive from "@/data/api-archive.json";
import pkg from "../../../../packages/ui/package.json";
import type { ApiChange, ApiComp, ApiProp, ApiSnapshot } from "@/components/api-versions";

type Row = [string, string, number, string | null];
type Archive = {
  versions: string[];
  components: Record<string, Record<string, { since: string; history: { v: string; props: Row[] }[] }>>;
  notes: Record<string, { v: string; text: string }[]>;
};
const data = archive as unknown as Archive;
const cmp = (a: string, b: string) => {
  const x = a.split(".").map(Number), y = b.split(".").map(Number);
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
};
const unpack = (rows: Row[]): ApiProp[] => rows.map(([name, type, req, def]) => ({ name, type, required: !!req, default: def }));

/** Component props at each release, newest first, plus what changed in each. `current` is the live source. */
export function apiHistory(slug: string, current: ApiComp[]): { snapshots: ApiSnapshot[]; changes: ApiChange[] } {
  const entry = data.components[slug] ?? {};
  const version = pkg.version;
  const tagged = data.versions.includes(version);
  const latestLabel = tagged ? `v${version} (latest)` : `v${version} (next)`;
  const since = Object.values(entry).map((e) => e.since).sort(cmp)[0];
  const released = data.versions.filter((v) => since && cmp(v, since) >= 0 && v !== version);

  const at = (v: string): ApiComp[] =>
    Object.entries(entry).flatMap(([name, e]) => {
      const h = e.history.filter((x) => cmp(x.v, v) <= 0).at(-1);
      if (!h) return [];
      // The shape from the newest release at or before v. Descriptions come from today's source.
      const desc = new Map(current.find((c) => c.name === name)?.props.map((p) => [p.name, p.description]));
      const native = current.find((c) => c.name === name)?.native ?? null;
      return [{ name, native, props: unpack(h.props).map((p) => ({ ...p, description: desc.get(p.name) })) }];
    });

  const snapshots: ApiSnapshot[] = [
    { v: version, label: latestLabel, comps: current },
    ...released.reverse().map((v) => ({ v, label: `v${v}`, comps: at(v) })),
  ];

  // Changes between consecutive snapshots (oldest → newest), shown newest first.
  const chain = [...snapshots].reverse();
  const notes = data.notes[slug] ?? [];
  const changes: ApiChange[] = [];
  for (let i = 0; i < chain.length; i++) {
    const prev = chain[i - 1]?.comps ?? [];
    const next = chain[i].comps;
    const key = (c: ApiComp, p: ApiProp) => `${c.name === next[0]?.name ? "" : `${c.name}.`}${p.name}`;
    const before = new Map(prev.flatMap((c) => c.props.map((p) => [key(c, p), p] as const)));
    const after = new Map(next.flatMap((c) => c.props.map((p) => [key(c, p), p] as const)));
    const added = i === 0 ? [] : [...after.keys()].filter((k) => !before.has(k));
    const removed = [...before.keys()].filter((k) => !after.has(k));
    const changed = [...after.entries()].filter(([k, p]) => {
      const b = before.get(k);
      return b && (b.type !== p.type || b.required !== p.required || b.default !== p.default);
    }).map(([k]) => k);
    const newComps = next.filter((c) => !prev.some((x) => x.name === c.name)).map((c) => c.name);
    const v = chain[i].v;
    const vNotes = notes.filter((n) => n.v === v).map((n) => n.text);
    if (i === 0) vNotes.unshift(`Introduced: ${newComps.join(", ")}.`);
    else if (newComps.length) vNotes.unshift(`New: ${newComps.join(", ")}.`);
    if (added.length || removed.length || changed.length || vNotes.length)
      changes.push({ v, label: v === version && !tagged ? `v${v} (next)` : `v${v}`, added, removed, changed, notes: vNotes });
  }
  return { snapshots, changes: changes.reverse() };
}
