import type { Metadata } from "next";
import Link from "next/link";
import { ComponentsSidebar } from "@/components/components-sidebar";
import { recipes } from "@/recipes";

export const metadata: Metadata = {
  title: "Recipes",
  description: "Complete, copyable patterns built from Kinetic components: forms with validation, settings, sign-in, API tables, command menus, uploads and more.",
};

export default function RecipesPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <ComponentsSidebar />
      <article className="flex min-w-0 flex-col gap-6 leading-relaxed text-muted">
        <span className="font-mono text-xs tracking-widest text-accent">GUIDES</span>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-foreground">Recipes</h1>
        <p className="max-w-2xl text-lg">Whole patterns, not single components. Each recipe is one file you can copy into your app, shown running with its full code.</p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {recipes.map((r) => (
            <li key={r.slug}>
              <Link href={`/docs/recipes/${r.slug}`} className="flex h-full flex-col gap-2 rounded-2xl border border-border p-5 transition-colors hover:border-border-strong hover:bg-surface-raised">
                <span className="font-display text-lg font-semibold text-foreground">{r.title}</span>
                <span className="text-sm">{r.summary}</span>
                <span className="mt-auto pt-2 font-mono text-xs text-subtle">{r.uses.join(" · ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
