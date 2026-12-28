import { writeFileSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { test } from "@playwright/test";
import { components, prepare, settle } from "./pages";

/**
 * Accessibility audit of every component demo, written to apps/docs/src/generated/a11y-audit.json
 * for the /docs/accessibility page. Run with `npm run audit:a11y` against a docs build.
 * Per component: axe findings of every impact, interactive elements and how many have a name,
 * keyboard tab stops, and whether a behaviour test (tests/behaviour) covers it.
 */
type Row = {
  name: string;
  axe: { critical: number; serious: number; moderate: number; minor: number; rules: string[] };
  interactive: number;
  unnamed: string[];
  tabStops: number;
  focusVisible: boolean;
  behaviourTested: boolean;
};

const results: Row[] = [];
const harness = readFileSync(join(process.cwd(), "apps/docs/src/components/harness/names.ts"), "utf8");
const tested = new Set([...harness.matchAll(/"([a-z-]+)"/g)].map((m) => m[1]!.replace(/-multi$/, "")).map((n) => (n === "otp" ? "otp-input" : n === "segmented" ? "tabs" : n)));
for (const f of readdirSync(join(process.cwd(), "tests/behaviour"))) if (f.includes("rtl") || f.includes("locale")) tested.add("locale-provider");

test.describe.configure({ mode: "serial" });

const only = process.env.AUDIT_ONLY?.split(",");
for (const name of components.filter((n) => !only || only.includes(n))) {
  test(name, async ({ page }) => {
    await prepare(page);
    await page.goto(`/demo/${name}`);
    await settle(page, 500);
    const axe = await new AxeBuilder({ page }).include("[data-demo-root]").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]).analyze();
    const count = (impact: string) => axe.violations.filter((v) => v.impact === impact).length;
    const facts = await page.evaluate(async () => {
      const root = document.querySelector("[data-demo-root]")!;
      const sel = 'a[href], button, input, select, textarea, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="slider"], [role="tab"], [role="combobox"], [role="menuitem"], [role="option"], [role="treeitem"], [tabindex]:not([tabindex="-1"])';
      const els = [...root.querySelectorAll<HTMLElement>(sel)].filter((e) => (e.offsetParent !== null || e.getClientRects().length) && !e.closest('[aria-hidden="true"]') && e.tabIndex !== -1);
      const nameOf = (e: HTMLElement) => {
        const by = e.getAttribute("aria-labelledby");
        const label = e.getAttribute("aria-label") || (by && by.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? "").join(" ")) || (e as HTMLInputElement).labels?.[0]?.textContent || e.getAttribute("title") || e.getAttribute("placeholder") || e.textContent || (e.querySelector("img[alt]") as HTMLImageElement | null)?.alt || "";
        return label.trim();
      };
      const unnamed = els.filter((e) => !nameOf(e)).map((e) => `${e.tagName.toLowerCase()}${e.getAttribute("role") ? `[role=${e.getAttribute("role")}]` : ""}`);
      return { interactive: els.length, unnamed: [...new Set(unnamed)].slice(0, 5) };
    });
    // Tab through the demo: count distinct stops inside it and check focus is visible on the first.
    let tabStops = 0;
    let focusVisible = false;
    const seen = new Set<string>();
    await page.locator("[data-demo-root]").evaluate((r) => (r as HTMLElement).setAttribute("tabindex", "-1"));
    await page.locator("[data-demo-root]").focus();
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press("Tab");
      const info = await page.evaluate(async () => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || !el.closest("[data-demo-root]")) return null;
        // Focus is visible if the element or one of its two nearest ancestors looks different focused.
        const chain = [el, el.parentElement, el.parentElement?.parentElement].filter(Boolean) as HTMLElement[];
        const look = () => chain.map((n) => { const s = getComputedStyle(n); return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.borderColor, s.backgroundColor, s.color].join("|"); }).join("#");
        await new Promise((r) => setTimeout(r, 30));
        const focused = look();
        el.blur();
        await new Promise((r) => setTimeout(r, 30));
        const blurred = look();
        el.focus();
        const path: string[] = [];
        for (let n: Element | null = el; n && n !== document.body; n = n.parentElement) path.push(`${n.tagName}${[...(n.parentElement?.children ?? [])].indexOf(n)}`);
        return { key: path.join("/"), ring: focused !== blurred };
      });
      if (!info || seen.has(info.key)) break;
      seen.add(info.key);
      if (tabStops === 0) focusVisible = info.ring;
      tabStops++;
    }
    results.push({
      name,
      axe: { critical: count("critical"), serious: count("serious"), moderate: count("moderate"), minor: count("minor"), rules: axe.violations.map((v) => v.id) },
      interactive: facts.interactive,
      unnamed: facts.unnamed,
      tabStops,
      focusVisible: tabStops === 0 ? true : focusVisible,
      behaviourTested: tested.has(name),
    });
  });
}

test.afterAll(() => {
  const dir = join(process.cwd(), "apps/docs/src/generated");
  const file = join(dir, "a11y-audit.json");
  mkdirSync(dir, { recursive: true });
  // AUDIT_ONLY=a,b re-audits some components and merges them into the existing report.
  let all = results;
  if (only) {
    const prev = (JSON.parse(readFileSync(file, "utf8")) as { results: Row[] }).results.filter((r) => !only.includes(r.name));
    all = [...prev, ...results];
  }
  all.sort((a, b) => a.name.localeCompare(b.name));
  writeFileSync(file, JSON.stringify({ generated: new Date().toISOString().slice(0, 10), results: all }, null, 1) + "\n");
});
