import type { Metadata } from "next";
import Link from "next/link";
import { ComponentsSidebar } from "@/components/components-sidebar";
import audit from "@/data/a11y-audit.json";
import coverage from "@/data/coverage.json";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How Kinetic UI is tested for accessibility: axe on every page, keyboard and focus tests, reduced motion, right to left, and a per-component report.",
};

type Row = (typeof audit.results)[number];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-display text-3xl font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  );
}

const checks = [
  ["Axe (WCAG 2.1 AA)", "Every component, block, template and docs page. Serious or critical problems fail the build."],
  ["Keyboard and focus", "78 Playwright tests drive 32 components by keyboard: focus traps and return, arrow keys, Home/End, typeahead, Escape, and the same in right to left and five languages."],
  ["Reduced motion", "All component and block demos load with reduced motion on; anything still moving after load fails. Spinners and loading bars may keep turning."],
  ["Right to left", "A lint check keeps styles on logical properties (ms-, pe-, inset-s-, text-start) so components mirror."],
];

const fmtAxe = (r: Row) => {
  const n = r.axe.moderate + r.axe.minor;
  return r.axe.critical + r.axe.serious ? "Needs work" : n ? `${n} minor` : "Clean";
};

export default function AccessibilityPage() {
  const rows = audit.results as Row[];
  const clean = rows.filter((r) => !r.axe.critical && !r.axe.serious && !r.axe.moderate && !r.axe.minor).length;
  const named = rows.reduce((a, r) => a + r.interactive - r.unnamed.length, 0);
  const total = rows.reduce((a, r) => a + r.interactive, 0);
  const tested = rows.filter((r) => r.behaviourTested).length;
  const stats = [
    [`${rows.length}`, "components audited"],
    [`${clean}`, "with no axe findings at all"],
    [`${Math.round((named / Math.max(1, total)) * 1000) / 10}%`, "of controls have a name"],
    [`${tested}`, "with keyboard tests"],
  ];
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <ComponentsSidebar />
      <article className="flex min-w-0 max-w-4xl flex-col gap-6 leading-relaxed text-muted">
        <span className="font-mono text-xs tracking-widest text-accent">GETTING STARTED</span>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-foreground">Accessibility</h1>
        <p className="text-lg">
          Components are built on accessible primitives and tested on every change: by axe, by keyboard, with reduced motion and in right-to-left layouts.
          This page shows what is checked and the latest result for each component.
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map(([n, l]) => (
            <div key={l} className="rounded-2xl border border-border bg-surface p-4">
              <div className="font-display text-3xl font-semibold text-foreground">{n}</div>
              <div className="mt-1 text-xs">{l}</div>
            </div>
          ))}
        </div>

        <H2 id="ci">Checked on every change</H2>
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <tbody>
              {checks.map(([what, how]) => (
                <tr key={what} className="border-b border-border last:border-0">
                  <td className="w-44 px-4 py-3 align-top font-medium text-foreground">{what}</td>
                  <td className="px-4 py-3">{how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Your part: give icon-only buttons and form fields a label, keep <code className="font-mono text-foreground">ThemeProvider</code> at the root so reduced motion
          works, and see <Link href="/docs/i18n" className="text-foreground underline underline-offset-4">Languages &amp; RTL</Link> for <code className="font-mono text-foreground">lang</code> and{" "}
          <code className="font-mono text-foreground">dir</code>.
        </p>

        <H2 id="coverage">Test coverage</H2>
        <p>
          Lines of each package&apos;s source run by the keyboard and accessibility tests, measured in the browser (<code className="font-mono text-foreground">npm run coverage</code>, {coverage.generated}). CI fails if{" "}
          <code className="font-mono text-foreground">@kineticui/ui</code> drops below 70%.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {Object.entries(coverage.packages as Record<string, { covered: number; total: number }>).map(([pkg, c]) => {
            const pct = (100 * c.covered) / c.total;
            return (
              <div key={pkg} className="flex flex-col gap-2 rounded-2xl border border-border p-4">
                <span className="font-mono text-xs text-subtle">@kineticui/{pkg}</span>
                <span className="font-display text-3xl font-semibold text-foreground">{pct.toFixed(1)}%</span>
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-overlay" role="img" aria-label={`${pct.toFixed(0)} percent of lines covered`}>
                  <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-xs">{c.covered.toLocaleString("en-US")} of {c.total.toLocaleString("en-US")} lines</span>
              </div>
            );
          })}
        </div>

        <H2 id="report">Per-component report</H2>
        <p>
          From the demo of each component, generated {audit.generated}. Axe counts every finding, minor ones included. Tab stops are the keyboard stops inside the demo.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[640px] text-start text-sm">
            <thead className="bg-surface text-xs text-subtle">
              <tr>
                <th className="px-4 py-2.5 text-start font-medium">Component</th>
                <th className="px-4 py-2.5 text-start font-medium">Axe</th>
                <th className="px-4 py-2.5 text-start font-medium">Named controls</th>
                <th className="px-4 py-2.5 text-start font-medium">Tab stops</th>
                <th className="px-4 py-2.5 text-start font-medium">Focus visible</th>
                <th className="px-4 py-2.5 text-start font-medium">Keyboard tests</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.name} className="border-t border-border">
                  <td className="px-4 py-2">
                    <Link href={`/components/${r.name}`} className="text-foreground hover:text-accent">{r.name}</Link>
                  </td>
                  <td className="px-4 py-2" title={r.axe.rules.join(", ")}>{fmtAxe(r)}</td>
                  <td className="px-4 py-2 tabular-nums">{r.interactive ? `${r.interactive - r.unnamed.length} / ${r.interactive}` : "None"}</td>
                  <td className="px-4 py-2 tabular-nums">{r.tabStops}</td>
                  <td className="px-4 py-2">{r.tabStops ? (r.focusVisible ? "Yes" : "Check") : "n/a"}</td>
                  <td className="px-4 py-2">{r.behaviourTested ? "Yes" : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs">Regenerate with <code className="font-mono">npm run audit:a11y</code> against a docs build.</p>
      </article>
    </div>
  );
}
