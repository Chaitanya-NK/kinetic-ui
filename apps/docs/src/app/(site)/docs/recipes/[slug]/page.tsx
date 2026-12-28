import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readFileSync } from "node:fs";
import path from "node:path";
import { CodeBlock } from "@/components/code-block";
import { ComponentsSidebar } from "@/components/components-sidebar";
import { recipeBySlug, recipes } from "@/recipes";
import { RecipeDemo } from "@/recipes/live";

export function generateStaticParams() {
  return recipes.map((r) => ({ slug: r.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const r = recipeBySlug((await params).slug);
  return r ? { title: `${r.title} · Recipes`, description: r.summary } : {};
}

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = recipeBySlug(slug);
  if (!recipe) notFound();
  const source = readFileSync(path.join(process.cwd(), "src/recipes", `${slug}.tsx`), "utf8");
  const i = recipes.indexOf(recipe);
  const next = recipes[(i + 1) % recipes.length];

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <ComponentsSidebar />
      <article className="flex min-w-0 flex-col gap-6 leading-relaxed text-muted">
        <Link href="/docs/recipes" className="font-mono text-xs tracking-widest text-accent">RECIPES</Link>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{recipe.title}</h1>
        <p className="max-w-2xl text-lg">{recipe.summary}</p>
        <RecipeDemo slug={slug} />
        <h2 className="font-display text-2xl font-semibold text-foreground">Code</h2>
        <p className="text-sm">
          One file, using only the public packages. Paste it into your app as <code className="font-mono text-foreground">{slug}.tsx</code>.
        </p>
        <CodeBlock code={source} maxHeight={720} />
        <h2 className="font-display text-2xl font-semibold text-foreground">Components used</h2>
        <ul className="flex flex-wrap gap-2">
          {recipe.uses.map((u) => (
            <li key={u}>
              <Link href={`/components/${u}`} className="rounded-lg border border-border px-3 py-1 font-mono text-xs text-foreground hover:bg-surface-raised">{u}</Link>
            </li>
          ))}
        </ul>
        <Link href={`/docs/recipes/${next.slug}`} className="self-end text-sm text-accent underline underline-offset-2">Next: {next.title}</Link>
      </article>
    </div>
  );
}
