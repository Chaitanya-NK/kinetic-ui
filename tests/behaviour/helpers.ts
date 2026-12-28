import { expect, type Page } from "@playwright/test";

/** Opens a fixture from apps/docs/src/components/harness and waits for it to hydrate. */
export async function go(page: Page, name: string, opts: { dir?: "rtl"; locale?: string } = {}) {
  const q = opts.locale ? `?locale=${opts.locale}` : opts.dir ? `?dir=${opts.dir}` : "";
  await page.goto(`/harness/${name}${q}`);
  await expect(page.getByTestId("fixture")).toBeVisible();
  // Wait for hydration: React attaches handlers after the HTML paints.
  await page.waitForFunction(() => {
    const el = document.querySelector('[data-testid="fixture"]');
    return !!el && Object.keys(el).some((k) => k.startsWith("__react"));
  });
  // Start keyboard focus at the fixture, past the page's skip link, so the next Tab reaches the component.
  await page.getByTestId("fixture").focus();
}

/** The fixture's state, as printed in <output data-testid="out">. */
export const out = (page: Page) => page.getByTestId("out");

/** Text of the focused element's accessible name, for focus assertions. */
export async function focusedName(page: Page) {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el) return "";
    return (el.getAttribute("aria-label") || el.textContent || "").trim();
  });
}

/** True when the focused element is inside the element matched by `selector`. */
export async function focusInside(page: Page, selector: string) {
  return page.evaluate((s) => !!document.activeElement?.closest(s), selector);
}
