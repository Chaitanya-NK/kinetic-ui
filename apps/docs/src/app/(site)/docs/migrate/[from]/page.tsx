import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/code-block";
import { ComponentsSidebar } from "@/components/components-sidebar";
import { guideById, guides } from "@/lib/migrate";

export function generateStaticParams() {
  return guides.map((g) => ({ from: g.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ from: string }> }): Promise<Metadata> {
  const g = guideById((await params).from);
  return g ? { title: `Migrate from ${g.name}`, description: `Move from ${g.name} to Kinetic UI: component map, prop changes, theme tokens and a worked example.` } : {};
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-display text-3xl font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  );
}

/** `code` spans in guide text. */
function Md({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, i) =>
        part.startsWith("`") ? (
          <code key={i} className="rounded bg-surface-raised px-1 py-0.5 font-mono text-[0.85em] text-foreground">{part.slice(1, -1)}</code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export default async function MigratePage({ params }: { params: Promise<{ from: string }> }) {
  const g = guideById((await params).from);
  if (!g) notFound();
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <ComponentsSidebar />
      <article className="flex min-w-0 max-w-4xl flex-col gap-6 leading-relaxed text-muted">
        <span className="font-mono text-xs tracking-widest text-accent">MIGRATION GUIDE</span>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-foreground">Migrate from {g.name}</h1>
        <p className="text-lg"><Md text={g.intro} /></p>
        <nav aria-label="Other guides" className="flex flex-wrap gap-2 text-sm">
          {guides.filter((x) => x.id !== g.id).map((x) => (
            <Link key={x.id} href={`/docs/migrate/${x.id}`} className="rounded-lg border border-border px-3 py-1.5 hover:border-border-strong hover:text-foreground">From {x.name}</Link>
          ))}
        </nav>

        <H2 id="steps">Steps</H2>
        <ol className="flex list-decimal flex-col gap-2 ps-5">
          {g.steps.map((s) => (
            <li key={s}><Md text={s} /></li>
          ))}
        </ol>

        <H2 id="components">Component map</H2>
        <p>{g.rows.length} components. Each name links to the Kinetic page, with a live playground.</p>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[640px] text-start text-sm">
            <thead className="bg-surface text-xs text-subtle">
              <tr>
                <th className="w-1/4 px-4 py-2.5 text-start font-medium">{g.name}</th>
                <th className="w-1/4 px-4 py-2.5 text-start font-medium">Kinetic UI</th>
                <th className="px-4 py-2.5 text-start font-medium">What changes</th>
              </tr>
            </thead>
            <tbody>
              {g.rows.map((r) => (
                <tr key={r.theirs} className="border-t border-border align-top">
                  <td className="px-4 py-2.5 font-mono text-xs text-foreground">{r.theirs}</td>
                  <td className="px-4 py-2.5">
                    <Link href={`/components/${r.slug}`} className="font-mono text-xs text-accent hover:underline">{r.ours}</Link>
                  </td>
                  <td className="px-4 py-2.5"><Md text={r.note} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <H2 id="theme">{g.tokens.title}</H2>
        <p><Md text={g.tokens.note} /></p>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-start text-sm">
            <tbody>
              {g.tokens.rows.map(([a, b]) => (
                <tr key={a} className="border-t border-border first:border-0">
                  <td className="px-4 py-2 font-mono text-xs">{a}</td>
                  <td className="px-4 py-2 font-mono text-xs text-foreground">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <H2 id="example">Worked example: {g.example.title.toLowerCase()}</H2>
        <div className="grid gap-4 xl:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <span className="text-sm font-medium text-foreground">Before ({g.name})</span>
            <CodeBlock code={g.example.before} />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <span className="text-sm font-medium text-foreground">After (Kinetic UI)</span>
            <CodeBlock code={g.example.after} />
          </div>
        </div>

        <H2 id="tips">Tips</H2>
        <ul className="flex list-disc flex-col gap-2 ps-5">
          {g.tips.map((t) => (
            <li key={t}><Md text={t} /></li>
          ))}
        </ul>
      </article>
    </div>
  );
}
