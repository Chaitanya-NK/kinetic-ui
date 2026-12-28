// Ranked search over the palette's own items plus the props and icons index. Small and dependency-free:
// every query word must match; exact and prefix matches on the label rank first.
export type Searchable = { id: string; label: string; keywords?: string[]; description?: string; kind: string };

const norm = (s: string) => s.toLowerCase().replace(/[-_./]/g, " ");

function score(item: Searchable, words: string[], whole: string): number {
  const label = norm(item.label);
  const compact = item.label.toLowerCase().replace(/[^a-z0-9]/g, "");
  const hay = `${label} ${norm(item.keywords?.join(" ") ?? "")} ${norm(item.description ?? "")}`;
  let s = 0;
  for (const w of words) {
    if (label.split(" ").includes(w)) s += 6;
    else if (label.split(" ").some((x) => x.startsWith(w))) s += 4;
    else if (label.includes(w)) s += 2;
    else if (hay.includes(w)) s += 1;
    else return 0;
  }
  if (compact === whole) s += 20;
  else if (compact.startsWith(whole)) s += 8;
  return s - label.length / 100;
}

export function search<T extends Searchable>(items: T[], query: string, perKind: Record<string, number>): T[] {
  const words = norm(query).trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const whole = query.toLowerCase().replace(/[^a-z0-9]/g, "");
  const scored = items.map((it) => [score(it, words, whole), it] as const).filter(([s]) => s > 0);
  scored.sort((a, b) => b[0] - a[0]);
  const counts: Record<string, number> = {};
  return scored
    .map(([, it]) => it)
    .filter((it) => (counts[it.kind] = (counts[it.kind] ?? 0) + 1) <= (perKind[it.kind] ?? 8));
}
