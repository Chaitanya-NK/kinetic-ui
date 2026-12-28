import type { Metadata } from "next";
import Link from "next/link";
import { ComponentsSidebar } from "@/components/components-sidebar";
import { guides } from "@/lib/migrate";

export const metadata: Metadata = {
  title: "Migration guides",
  description: "Move to Kinetic UI from shadcn/ui, MUI or Mantine, one component at a time.",
};

export default function MigrateIndex() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <ComponentsSidebar />
      <article className="flex min-w-0 max-w-4xl flex-col gap-6 leading-relaxed text-muted">
        <span className="font-mono text-xs tracking-widest text-accent">GETTING STARTED</span>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-foreground">Migration guides</h1>
        <p className="text-lg">Kinetic UI runs next to your current library, so you can move one screen or one component at a time.</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {guides.map((g) => (
            <Link key={g.id} href={`/docs/migrate/${g.id}`} className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong">
              <span className="font-display text-xl font-semibold text-foreground">From {g.name}</span>
              <span className="text-sm">{g.rows.length} components mapped, theme tokens and a worked example.</span>
            </Link>
          ))}
        </div>
      </article>
    </div>
  );
}
