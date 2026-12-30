"use client";

import dynamic from "next/dynamic";

const loading = () => <p className="text-sm text-subtle">Loading example…</p>;
const examples: Record<string, React.ComponentType> = {
  select: dynamic(() => import("./select"), { ssr: false, loading }),
  input: dynamic(() => import("./input"), { ssr: false, loading }),
  tooltip: dynamic(() => import("./tooltip"), { ssr: false, loading }),
  sidebar: dynamic(() => import("./sidebar"), { ssr: false, loading }),
  "alert-dialog": dynamic(() => import("./alert-dialog"), { ssr: false, loading }),
  dialog: dynamic(() => import("./dialog"), { ssr: false, loading }),
  command: dynamic(() => import("./command"), { ssr: false, loading }),
  "input-group": dynamic(() => import("./input-group"), { ssr: false, loading }),
  button: dynamic(() => import("./button"), { ssr: false, loading }),
};

export function CompatExample({ file, bare }: { file: string; bare?: boolean }) {
  const Example = examples[file];
  if (bare) return Example ? <Example /> : null;
  return (
    <div data-compat-demo className="flex min-h-56 items-center justify-center rounded-2xl border border-border bg-surface/40 p-6 sm:p-10">
      {Example ? <Example /> : null}
    </div>
  );
}
