import type { Metadata } from "next";
import { CodeBlock, Command } from "@/components/code-block";
import { ComponentsSidebar } from "@/components/components-sidebar";
import { EmotionDemo } from "@/components/emotion-demo";

export const metadata: Metadata = {
  title: "Emotion theming",
  description: "Use Kinetic UI tokens in Emotion: a ready ThemeProvider, a typed theme for the css prop and styled, and live dark/light and accent switching.",
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-display text-3xl font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  );
}

const code = (s: string) => <code className="font-mono text-foreground">{s}</code>;

const rows: [string, string][] = [
  ["colors", "background, surface, surfaceRaised, surfaceOverlay, border, borderStrong, foreground, muted, subtle, accent, accentForeground, accentSoft, ring, success, warning, danger, info and their Soft variants"],
  ["fonts", "sans (Inter), display (Space Grotesk), mono (JetBrains Mono)"],
  ["fontSizes", "xs 12 · sm 14 · md 16 · lg 18 · xl 20 · 2xl 24 · 3xl 30 · 4xl 36"],
  ["radii", "sm 8 · md 12 · lg 16 · xl 20 · full · kn 12"],
  ["space", "space[0]…space[10] → 0 4 8 12 16 20 24 32 40 48 64 px"],
  ["shadows", "overlay, ring (the focus ring)"],
  ["easings, durations", "out and spring curves; fast 120ms · base 200ms · slow 360ms"],
  ["mq", "sm, md, lg, xl min-width queries and reducedMotion"],
];

export default function EmotionPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <ComponentsSidebar />
      <article className="flex min-w-0 max-w-3xl flex-col gap-6 leading-relaxed text-muted">
        <span className="font-mono text-xs tracking-widest text-accent">THEMING</span>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-foreground">Emotion theming</h1>
        <p className="text-lg">
          Kinetic UI components are styled with Tailwind, but your own code doesn&apos;t have to be. If your app uses Emotion, the core package ships
          a theme and provider so the {code("css")} prop and {code("styled")} use the same tokens, and follow dark/light mode, the accent and named
          themes with no extra work.
        </p>

        <EmotionDemo />

        <H2 id="install">Install</H2>
        <Command command="npm i @kineticui/core @emotion/react" />
        <p>
          {code("@emotion/react")} is an optional peer dependency: you only need it if you use the Emotion entry. Add {code("@emotion/styled")} for{" "}
          {code("styled")}.
        </p>

        <H2 id="provider">Add the provider</H2>
        <p>
          Put {code("KineticEmotionProvider")} inside Kinetic&apos;s {code("ThemeProvider")}. Kinetic&apos;s provider sets the mode, accent and theme on{" "}
          {code("<html>")}; the Emotion provider hands the tokens to Emotion.
        </p>
        <CodeBlock
          code={`"use client";
import { ThemeProvider } from "@kineticui/core/theme";
import { KineticEmotionProvider } from "@kineticui/core/emotion";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultMode="dark" defaultAccent="lime">
      <KineticEmotionProvider>{children}</KineticEmotionProvider>
    </ThemeProvider>
  );
}`}
        />

        <H2 id="css-prop">Use the css prop and styled</H2>
        <p>
          The theme is typed: importing {code("@kineticui/core/emotion")} tells TypeScript that Emotion&apos;s {code("Theme")} is the Kinetic theme, so{" "}
          {code("t.colors.accent")} autocompletes and typos fail the build.
        </p>
        <CodeBlock
          code={`/** @jsxImportSource @emotion/react */
import styled from "@emotion/styled";
import { useKineticTheme, kn } from "@kineticui/core/emotion";

const Card = styled.div(({ theme }) => ({
  padding: theme.space[6],
  borderRadius: theme.radii.lg,
  background: theme.colors.surface,
  border: \`1px solid \${theme.colors.border}\`,
  [theme.mq.md]: { padding: theme.space[8] },
}));

export function Price() {
  return (
    <Card>
      <span css={(t) => ({ fontFamily: t.fonts.display, color: t.colors.accent })}>$29</span>
      <span css={{ color: kn("subtle") }}>per month</span>   {/* any --kn-* variable */}
    </Card>
  );
}`}
        />

        <H2 id="tokens">What&apos;s in the theme</H2>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm">
            <tbody>
              {rows.map(([k, val]) => (
                <tr key={k} className="border-b border-border last:border-0">
                  <th scope="row" className="whitespace-nowrap px-4 py-3 text-left align-top font-mono text-xs font-medium text-foreground">{k}</th>
                  <td className="px-4 py-3">{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Colours are CSS variables such as {code("var(--kn-accent)")}, not hex values. That&apos;s why switching themes needs no re-render. When you
          need real hex values (for canvas or charts), import {code("tokens")} and {code("accents")} from {code("@kineticui/core")}.
        </p>

        <H2 id="extend">Extend the theme</H2>
        <CodeBlock
          code={`import { createKineticTheme, KineticEmotionProvider } from "@kineticui/core/emotion";

const theme = createKineticTheme({
  radii: { lg: "20px" },                         // deep-merged over the defaults
  brand: { gradient: "linear-gradient(90deg, #C6F432, #6EE7A0)" },
});

<KineticEmotionProvider theme={theme}>…</KineticEmotionProvider>`}
        />

        <H2 id="nextjs">Next.js App Router</H2>
        <p>
          Emotion runs in Client Components. To send its styles with the server-rendered HTML (no flash of unstyled content), wrap your app in a small
          style registry built on {code("useServerInsertedHTML")}. This page uses exactly this.
        </p>
        <CodeBlock
          code={`"use client";
import { useState } from "react";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { useServerInsertedHTML } from "next/navigation";

export function EmotionRegistry({ children }: { children: React.ReactNode }) {
  const [{ cache, flush }] = useState(() => {
    const cache = createCache({ key: "css" });
    cache.compat = true;
    const insert = cache.insert;
    let names: string[] = [];
    cache.insert = (...args) => {
      if (cache.inserted[args[1].name] === undefined) names.push(args[1].name);
      return insert(...args);
    };
    return { cache, flush: () => { const n = names; names = []; return n; } };
  });

  useServerInsertedHTML(() => {
    const names = flush();
    if (!names.length) return null;
    return (
      <style
        data-emotion={\`\${cache.key} \${names.join(" ")}\`}
        dangerouslySetInnerHTML={{ __html: names.map((n) => cache.inserted[n]).join("") }}
      />
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}`}
        />
      </article>
    </div>
  );
}
