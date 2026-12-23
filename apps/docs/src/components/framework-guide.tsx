"use client";

import { Badge, Tabs, TabsContent, TabsList, TabsTrigger } from "@kineticui/ui";
import { CodeBlock } from "@/components/code-block";

type Framework = {
  id: string;
  name: string;
  /** How we know it works. */
  status: "tested" | "expected";
  note: string;
  css: string;
  provider: { file: string; code: string };
};

/** @source is relative to the CSS file, so it depends on how deep that file sits. */
const cssFor = (file: string) => `@import "tailwindcss";
@import "@kineticui/core/styles.css";
@source "${"../".repeat(file.split("/").length - 1)}node_modules/@kineticui";`;

const frameworks: Framework[] = [
  {
    id: "next",
    name: "Next.js",
    status: "tested",
    note: "App Router and Pages Router. Components carry \"use client\", so you can import them straight into Server Components. This site is built with it.",
    css: "app/globals.css",
    provider: {
      file: "app/layout.tsx",
      code: `import { ThemeProvider } from "@kineticui/core/theme";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}`,
    },
  },
  {
    id: "vite",
    name: "Vite",
    status: "tested",
    note: "Plain React with Vite: no server rendering, so there's nothing else to set up. The \"use client\" lines are simply ignored.",
    css: "src/index.css",
    provider: {
      file: "src/main.tsx",
      code: `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@kineticui/core/theme";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);`,
    },
  },
  {
    id: "react-router",
    name: "React Router",
    status: "tested",
    note: "Framework mode (formerly Remix), with server rendering. The packages are plain ES modules, so they load in Node on the server and hydrate in the browser.",
    css: "app/app.css",
    provider: {
      file: "app/root.tsx",
      code: `import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { ThemeProvider } from "@kineticui/core/theme";
import "./app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <Meta />
        <Links />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}`,
    },
  },
  {
    id: "astro",
    name: "Astro",
    status: "expected",
    note: "Use Kinetic inside React islands (@astrojs/react). Interactive components need a client directive such as client:load, and each island gets its own ThemeProvider.",
    css: "src/styles/global.css",
    provider: {
      file: "src/components/Island.tsx",
      code: `import { ThemeProvider } from "@kineticui/core/theme";
import { Button } from "@kineticui/ui";

export default function Island() {
  return (
    <ThemeProvider>
      <Button>Get started</Button>
    </ThemeProvider>
  );
}

// In a .astro page:  <Island client:load />`,
    },
  },
  {
    id: "tanstack",
    name: "TanStack Start",
    status: "expected",
    note: "Built on Vite with server rendering, like React Router: add the provider to the root route's document.",
    css: "src/styles.css",
    provider: {
      file: "src/routes/__root.tsx",
      code: `// Inside your root route's shell component:
<html lang="en" className="dark" suppressHydrationWarning>
  <head><HeadContent /></head>
  <body>
    <ThemeProvider>{children}</ThemeProvider>
    <Scripts />
  </body>
</html>`,
    },
  },
];

/** Docs: per-framework setup for the npm packages. */
export function FrameworkGuide() {
  return (
    <Tabs defaultValue="next" className="w-full">
      <TabsList className="flex-wrap">
        {frameworks.map((f) => (
          <TabsTrigger key={f.id} value={f.id}>
            {f.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {frameworks.map((f) => (
        <TabsContent key={f.id} value={f.id} className="flex flex-col gap-4 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {f.status === "tested" ? (
              <Badge variant="success" dot size="sm">Tested with 0.5.1</Badge>
            ) : (
              <Badge variant="neutral" size="sm">Expected to work</Badge>
            )}
          </div>
          <p>{f.note}</p>
          <p className="text-sm">
            1. In <code className="font-mono text-foreground">{f.css}</code>:
          </p>
          <CodeBlock code={cssFor(f.css)} />
          <p className="text-sm">
            2. Wrap your app in <code className="font-mono text-foreground">{f.provider.file}</code>:
          </p>
          <CodeBlock code={f.provider.code} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
