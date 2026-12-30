import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@kineticui/ui";
import { CodeBlock, Command } from "@/components/code-block";
import { ComponentsSidebar } from "@/components/components-sidebar";
import { FrameworkGuide } from "@/components/framework-guide";

export const metadata: Metadata = { title: "Getting started" };

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-display text-3xl font-semibold tracking-tight">
      {children}
    </h2>
  );
}

export default function DocsPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <ComponentsSidebar />
      <article className="flex min-w-0 max-w-3xl flex-col gap-6 leading-relaxed text-muted">
        <span className="font-mono text-xs tracking-widest text-accent">GETTING STARTED</span>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-foreground">Introduction</h1>
        <p className="text-lg">
          Kinetic UI is a set of motion-first, accessible React components for Tailwind CSS v4. It works in any React 18 or 19
          app: Next.js, Vite, React Router, Astro and more (see{" "}
          <Link href="#frameworks" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">frameworks</Link>). Every component ships
          <strong className="text-foreground"> two ways from the same source</strong>:
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="font-semibold text-foreground">npm packages</p>
            <p className="mt-1 text-sm">Install once, import anywhere, get fixes with <code className="font-mono">npm update</code>.</p>
          </div>
          <div className="rounded-2xl border border-accent bg-accent-soft/40 p-5">
            <p className="font-semibold text-foreground">Copy with the CLI</p>
            <p className="mt-1 text-sm">The source lands in your repo. Edit every line — it’s yours.</p>
          </div>
        </div>

        <H2 id="installation">Installation</H2>
        <h3 className="mt-2 font-display text-xl font-semibold text-foreground">New app</h3>
        <Command command="npm create @kineticui/app my-app" />
        <p>
          Creates a Next.js or Vite app with Kinetic UI, Tailwind CSS v4, themes, fonts and toasts set up, optionally from a template.{" "}
          <Link href="/docs/create-app" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">More about the starter</Link>
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold text-foreground">Existing app</h3>
        <p>
          Start with any React 18 or 19 app that uses Tailwind CSS v4: <code className="font-mono text-foreground">npx create-next-app@latest</code>,{" "}
          <code className="font-mono text-foreground">npm create vite@latest</code> (then add Tailwind) or{" "}
          <code className="font-mono text-foreground">npx create-react-router@latest</code> all work. The steps below are the same everywhere; only the file
          names differ, and the{" "}
          <Link href="#frameworks" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">framework guide</Link> shows them.
        </p>

        <h3 className="mt-2 font-display text-xl font-semibold text-foreground">Option A — Kinetic CLI (copy the code)</h3>
        <Command command="npx @kineticui/cli init" />
        <p>This adds the design tokens to your global CSS and creates <code className="font-mono text-foreground">kinetic.json</code>. Then add components:</p>
        <Command command="npx @kineticui/cli add button dialog dock" />
        <p>
          Files are written to <code className="font-mono text-foreground">components/kinetic/</code> (or <code className="font-mono text-foreground">src/components/kinetic/</code>{" "}
          when your app has a <code className="font-mono text-foreground">src</code> folder) and any npm dependencies are installed for you. The CLI finds your global
          CSS file in Next.js, Vite and React Router projects.
        </p>
        <p>
          Later, <code className="font-mono text-foreground">npx @kineticui/cli diff</code> shows what changed upstream and{" "}
          <code className="font-mono text-foreground">npx @kineticui/cli update</code> merges fixes in without losing your edits.{" "}
          <Link href="/docs/updating" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">How updating works</Link>
        </p>

        <h3 className="mt-2 font-display text-xl font-semibold text-foreground">Option B — npm packages</h3>
        <Command command="npm i @kineticui/ui @kineticui/core @kineticui/motion @kineticui/icons" />
        <p>Add the tokens and tell Tailwind to scan the packages, in your global CSS:</p>
        <CodeBlock
          code={`@import "tailwindcss";
@import "@kineticui/core/styles.css";
@source "../node_modules/@kineticui";`}
        />
        <p>Then import and use:</p>
        <CodeBlock
          code={`import { Button } from "@kineticui/ui";
import { SpotlightCard } from "@kineticui/motion";
import { BoltIcon } from "@kineticui/icons";

export default function Page() {
  return (
    <SpotlightCard>
      <BoltIcon />
      <Button>Get started</Button>
    </SpotlightCard>
  );
}`}
        />
        <Alert tone="info" title="Using shadcn/ui already?">
          The registry is shadcn-compatible: <code className="font-mono">npx shadcn add https://your-site/r/dock.json</code>.
        </Alert>

        <H2 id="frameworks">Frameworks</H2>
        <p>
          Kinetic isn&apos;t tied to Next.js. Components are plain React with Radix and Motion, the packages are standard ES modules that also load in Node
          for server rendering, and the <code className="font-mono text-foreground">&quot;use client&quot;</code> lines only matter to frameworks with React Server
          Components; everywhere else they&apos;re ignored. You need React 18 or 19 and Tailwind CSS v4.
        </p>
        <FrameworkGuide />

        <H2 id="theming">Theming</H2>
        <p>
          Dark is the default. Wrap your app in <code className="font-mono text-foreground">ThemeProvider</code> to switch modes and brand colours at
          runtime — every component reads from the same CSS variables.
        </p>
        <CodeBlock
          code={`// app/providers.tsx
"use client";
import { ThemeProvider } from "@kineticui/core/theme";
import { Toaster } from "@kineticui/ui";

export function Providers({ children }) {
  return (
    <ThemeProvider defaultMode="dark" defaultAccent="lime">
      {children}
      <Toaster />
    </ThemeProvider>
  );
}`}
        />
        <p>Or override any token directly in CSS:</p>
        <CodeBlock
          code={`:root {
  --kn-accent: #ff5a1f;
  --kn-accent-foreground: #ffffff;
}`}
        />
        <p>
          Presets: <code className="font-mono text-foreground">lime</code>, <code className="font-mono text-foreground">blue</code>,{" "}
          <code className="font-mono text-foreground">orange</code>, <code className="font-mono text-foreground">rose</code>,{" "}
          <code className="font-mono text-foreground">mint</code> — try them from the colour dot in the header.
        </p>
        <p>
          Full themes change every surface, not just the accent: <code className="font-mono text-foreground">midnight</code>,{" "}
          <code className="font-mono text-foreground">sunset</code>, <code className="font-mono text-foreground">paper</code>,{" "}
          <code className="font-mono text-foreground">mono</code>, <code className="font-mono text-foreground">forest</code>,{" "}
          <code className="font-mono text-foreground">ocean</code> and <code className="font-mono text-foreground">saffron</code>. Set <code className="font-mono text-foreground">defaultTheme</code> on the provider or{" "}
          <code className="font-mono text-foreground">data-theme</code> on any element, or build your own in the{" "}
          <Link href="/themes" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">theme editor</Link>. Using
          Emotion? The same tokens work in the <code className="font-mono text-foreground">css</code> prop: see{" "}
          <Link href="/docs/emotion" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">Emotion theming</Link>.
        </p>
        <CodeBlock
          code={`<ThemeProvider defaultTheme="midnight">…</ThemeProvider>

// or scope a theme to one section
<section data-theme="paper">…</section>

// or generate one in code
import { createTheme, themeToCss } from "@kineticui/core";
const css = themeToCss(createTheme({ mode: "dark", background: "#0b1020", foreground: "#e6ebff", accent: "#ff5a1f" }));`}
        />

        <H2 id="density">Density</H2>
        <p>
          For data-heavy screens, <code className="font-mono text-foreground">density=&quot;compact&quot;</code> makes buttons, inputs and select triggers 36px
          instead of 44px and tightens menu items, tabs and table cells. It sets <code className="font-mono text-foreground">data-kn-density</code> on the page;
          put that attribute on one element to make only that part compact. Your own controls can follow it with{" "}
          <code className="font-mono text-foreground">h-[var(--kn-control-h)]</code>.
        </p>
        <CodeBlock
          code={`<ThemeProvider density="compact">…</ThemeProvider>

// or only one area
<section data-kn-density="compact">…</section>`}
        />

        <H2 id="shadcn-colours">shadcn/ui colour names</H2>
        <p>
          Moving code from shadcn/ui? One extra import maps its colour classes (<code className="font-mono text-foreground">text-muted-foreground</code>,{" "}
          <code className="font-mono text-foreground">bg-primary</code>, <code className="font-mono text-foreground">bg-destructive</code>,{" "}
          <code className="font-mono text-foreground">bg-popover</code>, <code className="font-mono text-foreground">bg-sidebar</code> and the rest) to Kinetic&apos;s
          tokens, so they follow the theme. <code className="font-mono text-foreground">accent</code> and <code className="font-mono text-foreground">muted</code> are
          left out because Kinetic already uses those names.{" "}
          <Link href="/docs/migrate/shadcn" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">Migrating from shadcn/ui →</Link>
        </p>
        <CodeBlock
          code={`@import "tailwindcss";
@import "@kineticui/core/styles.css";
@import "@kineticui/core/shadcn-compat.css";`}
        />

        <H2 id="motion">Motion &amp; accessibility</H2>
        <p>
          Animations use spring physics and respect <code className="font-mono text-foreground">prefers-reduced-motion</code>. Interactive pieces are built on
          Radix primitives, so keyboard navigation, focus management and ARIA come for free.
        </p>
        <p>
          Next: <Link href="/components" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">browse all components →</Link>
        </p>
      </article>
    </div>
  );
}
