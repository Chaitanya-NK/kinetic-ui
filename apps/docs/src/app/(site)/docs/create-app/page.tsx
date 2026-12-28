import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock, Command } from "@/components/code-block";
import { ComponentsSidebar } from "@/components/components-sidebar";

export const metadata: Metadata = {
  title: "Create a Kinetic app",
  description: "npm create @kineticui/app: a Next.js or Vite starter with Kinetic UI, Tailwind CSS v4, themes, fonts, locale and toasts set up.",
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-display text-3xl font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  );
}

const options = [
  ["--next, --vite", "Framework. Asked if you don't pass one."],
  ["--template <name>", "Start from a template (Next.js): saas-landing, portfolio, saas-dashboard, ai-chatbot, docs-site, link-in-bio, event-page."],
  ["--pm <npm|pnpm|yarn|bun>", "Package manager. Defaults to the one you ran the command with."],
  ["--no-install", "Write the files without installing."],
  ["-y, --yes", "Take the defaults for anything you didn't pass."],
];

const includes = [
  ["Tailwind CSS v4", "With Kinetic's styles and the @source line that lets Tailwind see component classes."],
  ["ThemeProvider", "Dark and light mode, accents, presets, and reduced motion for people who ask for it."],
  ["LocaleProvider", "Set your locale and strings once; right to left follows the language."],
  ["Toaster", "So toast.success() works anywhere."],
  ["Fonts", "Inter, Space Grotesk and JetBrains Mono, self-hosted with Fontsource."],
  [".mcp.json", "Connects Claude, Cursor or VS Code to the Kinetic registry."],
];

export default function CreateAppPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <ComponentsSidebar />
      <article className="flex min-w-0 max-w-3xl flex-col gap-6 leading-relaxed text-muted">
        <span className="font-mono text-xs tracking-widest text-accent">GETTING STARTED</span>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-foreground">Create a Kinetic app</h1>
        <p className="text-lg">One command gives you a working Next.js or Vite app with Kinetic UI set up, ready for <code className="font-mono text-foreground">npm run dev</code>.</p>
        <Command command="npm create @kineticui/app my-app" />
        <p className="text-sm">Also works as <code className="font-mono text-foreground">pnpm create @kineticui/app</code>, <code className="font-mono text-foreground">yarn create @kineticui/app</code> and <code className="font-mono text-foreground">bun create @kineticui/app</code>. Needs Node.js 20 or later.</p>

        <H2 id="includes">What you get</H2>
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <tbody>
              {includes.map(([a, b]) => (
                <tr key={a} className="border-b border-border last:border-0">
                  <td className="w-40 px-4 py-3 align-top font-medium text-foreground">{a}</td>
                  <td className="px-4 py-3">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <H2 id="options">Options</H2>
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <tbody>
              {options.map(([a, b]) => (
                <tr key={a} className="border-b border-border last:border-0">
                  <td className="w-56 px-4 py-3 align-top font-mono text-xs text-foreground">{a}</td>
                  <td className="px-4 py-3">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CodeBlock code={`# A SaaS landing page with pnpm\npnpm create @kineticui/app launch --next --template saas-landing\n\n# A Vite app, files only\nnpm create @kineticui/app widget -- --vite --no-install`} />
        <p className="text-sm">With npm, put <code className="font-mono text-foreground">--</code> before options so npm passes them on.</p>

        <H2 id="next">After that</H2>
        <ul className="flex list-disc flex-col gap-2 ps-5">
          <li>Import components from <code className="font-mono text-foreground">@kineticui/ui</code>, or copy their source in with <code className="font-mono text-foreground">npx @kineticui/cli add dialog</code>.</li>
          <li>Try props on any component page in its <Link href="/components/button#playground" className="text-accent underline underline-offset-2">playground</Link>, then copy the code.</li>
          <li>Moving an existing app? See the <Link href="/docs/migrate" className="text-accent underline underline-offset-2">migration guides</Link>.</li>
        </ul>
      </article>
    </div>
  );
}
