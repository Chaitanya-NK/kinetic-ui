"use client";

import * as React from "react";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ThemeAccent } from "@kineticui/core/theme";
import { cn } from "@kineticui/core";
import { Button, CommandPalette, DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, Kbd, MobileMenu, useThemeRipple } from "@kineticui/ui";
import { BoltIcon, CodeIcon, GridIcon, LayersIcon, HomeIcon, MoonIcon, SearchIcon, SparkleIcon, SunIcon } from "@kineticui/icons";
import { useState } from "react";
import { Logo } from "./logo";
import { blocks, entries, site } from "@/lib/site";
import { recipes } from "@/recipes";
import { search } from "@/lib/search";
import type { SearchRow } from "@/app/search-index.json/route";

const nav = [
  { href: "/docs", label: "Docs" },
  { href: "/components", label: "Components" },
  { href: "/blocks", label: "Blocks" },
  { href: "/templates", label: "Templates" },
  { href: "/icons", label: "Icons" },
  { href: "/themes", label: "Themes" },
];

const accents: { id: ThemeAccent; hex: string }[] = [
  { id: "lime", hex: "#C6F432" },
  { id: "blue", hex: "#7C8CFF" },
  { id: "orange", hex: "#F4A86A" },
  { id: "rose", hex: "#F0A3D0" },
  { id: "mint", hex: "#6EE7A0" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedMode, accent, setAccent, setModeFrom } = useThemeRipple();
  const themeBtn = React.useRef<HTMLButtonElement>(null);
  const fromThemeButton = () => {
    const r = themeBtn.current?.getBoundingClientRect();
    return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined;
  };
  const [open, setOpen] = useState(false);

  const commands = [
    { id: "home", label: "Home", group: "Pages", icon: <HomeIcon />, onSelect: () => router.push("/") },
    { id: "docs", label: "Getting started", group: "Pages", icon: <BoltIcon />, onSelect: () => router.push("/docs") },
    { id: "all", label: "All components", group: "Pages", icon: <GridIcon />, onSelect: () => router.push("/components") },
    ...entries.map((e) => ({
      id: e.name,
      label: e.title,
      group: "Components",
      keywords: [e.name, e.categories[0] ?? ""],
      icon: <CodeIcon />,
      onSelect: () => router.push(`/components/${e.name}`),
    })),
    { id: "all-blocks", label: "All blocks", group: "Pages", icon: <LayersIcon />, onSelect: () => router.push("/blocks") },
    { id: "templates", label: "Templates", group: "Pages", icon: <LayersIcon />, onSelect: () => router.push("/templates") },
    { id: "ai-tools", label: "AI tools & MCP", group: "Pages", icon: <BoltIcon />, onSelect: () => router.push("/docs/ai") },
    { id: "figma", label: "Figma kit", group: "Pages", icon: <BoltIcon />, onSelect: () => router.push("/docs/figma") },
    { id: "updating", label: "Updating components", group: "Pages", icon: <BoltIcon />, onSelect: () => router.push("/docs/updating") },
    { id: "emotion", label: "Emotion theming", group: "Pages", icon: <BoltIcon />, onSelect: () => router.push("/docs/emotion") },
    { id: "iconify", label: "Every icon & brand logo", group: "Pages", keywords: ["iconify", "brands", "logos", "tabler", "lucide"], icon: <BoltIcon />, onSelect: () => router.push("/docs/iconify") },
    { id: "i18n", label: "Languages & right to left", group: "Pages", keywords: ["i18n", "locale", "rtl", "arabic", "translation", "language"], icon: <BoltIcon />, onSelect: () => router.push("/docs/i18n") },
    { id: "accessibility", label: "Accessibility report", group: "Pages", keywords: ["a11y", "axe", "keyboard", "wcag", "screen reader", "reduced motion"], icon: <BoltIcon />, onSelect: () => router.push("/docs/accessibility") },
    { id: "recipes", label: "Recipes", group: "Pages", keywords: ["patterns", "examples", "form", "settings", "sign in", "upload", "wizard"], icon: <BoltIcon />, onSelect: () => router.push("/docs/recipes") },
    { id: "migrate", label: "Migrate from shadcn/ui, MUI or Mantine", group: "Pages", keywords: ["migration", "shadcn", "mui", "material", "mantine", "switch"], icon: <BoltIcon />, onSelect: () => router.push("/docs/migrate") },
    { id: "create-app", label: "Create an app (npm create)", group: "Pages", keywords: ["starter", "next", "vite", "scaffold", "new project"], icon: <BoltIcon />, onSelect: () => router.push("/docs/create-app") },
    ...recipes.map((r) => ({
      id: `recipe-${r.slug}`,
      label: r.title,
      group: "Recipes",
      keywords: ["recipe", "example", ...r.uses],
      icon: <BoltIcon />,
      onSelect: () => router.push(`/docs/recipes/${r.slug}`),
    })),
    ...blocks.map((e) => ({
      id: `block-${e.name}`,
      label: e.title,
      group: "Blocks",
      keywords: [e.name, "block", e.categories[0] ?? ""],
      icon: <LayersIcon />,
      onSelect: () => router.push(`/blocks/${e.name}`),
    })),
    {
      id: "theme",
      label: resolvedMode === "dark" ? "Switch to light mode" : "Switch to dark mode",
      group: "Theme",
      icon: resolvedMode === "dark" ? <SunIcon /> : <MoonIcon />,
      onSelect: () => setModeFrom(resolvedMode === "dark" ? "light" : "dark"),
    },
  ];

  // Typing searches everything, including every prop and icon from /search-index.json (loaded on first open).
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchRow[] | null>(null);
  React.useEffect(() => {
    if (!open || index) return;
    fetch("/search-index.json").then((r) => r.json()).then(setIndex, () => setIndex([]));
  }, [open, index]);
  const extra = React.useMemo(
    () =>
      (index ?? []).map(([kind, label, href, description, keywords], i) => ({
        id: `${kind}-${i}`,
        label: kind === "prop" ? label.replace(" ", " › ") : label,
        description: kind === "prop" ? description : `Icon${description ? ` · ${description}` : ""}`,
        keywords: [keywords],
        group: kind === "prop" ? "Props" : "Icons",
        icon: kind === "prop" ? <CodeIcon /> : <SparkleIcon />,
        onSelect: () => router.push(href),
      })),
    [index, router],
  );
  const kindOf = (group: string) => group.toLowerCase();
  const results = query.trim()
    ? search([...commands, ...extra].map((c) => ({ ...c, kind: kindOf(c.group) })), query, { pages: 5, components: 8, recipes: 4, blocks: 4, props: 8, icons: 6, theme: 1 })
    : commands;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-semibold tracking-tight">
            <Logo />
            Kinetic UI
            <span className="rounded-full border border-border-strong px-2 py-0.5 font-mono text-[10px] font-normal text-muted">v{site.version}</span>
          </Link>
          <nav aria-label="Main" className="hidden gap-5 whitespace-nowrap text-sm lg:flex xl:gap-6">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn("transition-colors hover:text-foreground", pathname.startsWith(n.href) ? "text-foreground" : "text-muted")}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="hidden h-9 items-center gap-6 rounded-[10px] border border-border bg-surface px-3 text-sm text-subtle transition-colors hover:text-muted xl:flex"
          >
            <span className="flex items-center gap-2">
              <SearchIcon size={14} /> Search
            </span>
            <Kbd>⌘K</Kbd>
          </button>
          <Button variant="ghost" size="icon-sm" aria-label="Search" className="xl:hidden" onClick={() => setOpen(true)}>
            <SearchIcon size={16} />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button ref={themeBtn} variant="ghost" size="icon-sm" aria-label="Theme">
                <span className="size-4 rounded-full" style={{ background: accents.find((a) => a.id === accent)?.hex }} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Mode</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={resolvedMode} onValueChange={(v) => setModeFrom(v as "dark" | "light", fromThemeButton())}>
                <DropdownMenuRadioItem value="dark"><MoonIcon /> Dark</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="light"><SunIcon /> Light</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Accent</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={accent} onValueChange={(v) => setAccent(v as ThemeAccent)}>
                {accents.map((a) => (
                  <DropdownMenuRadioItem key={a.id} value={a.id} className="capitalize">
                    <span className="size-3.5 rounded-full" style={{ background: a.hex }} /> {a.id}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button asChild variant="secondary" size="sm" className="hidden sm:inline-flex">
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </Button>
          <MobileMenu
            className="lg:hidden"
            logo={<span className="flex items-center gap-2.5 font-display text-lg font-semibold"><Logo /> Kinetic UI</span>}
            links={nav.map((n) => ({ ...n, active: pathname.startsWith(n.href) }))}
            actions={
              <Button asChild variant="secondary" className="w-full">
                <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
              </Button>
            }
          />
        </div>
      </div>
      <CommandPalette
        items={results}
        filter={false}
        onQueryChange={setQuery}
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          if (!v) setQuery("");
        }}
        placeholder="Search components, props, icons, recipes…"
      />
    </header>
  );
}
