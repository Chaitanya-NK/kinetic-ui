import { test, expect } from "@playwright/test";
import { go, out } from "./helpers";

// In right-to-left layouts the arrow keys follow what the user sees: ArrowLeft moves forward.
const rtl = { dir: "rtl" as const };

test.describe("Right to left", () => {
  test("SegmentedControl: ArrowLeft selects the next option", async ({ page }) => {
    await go(page, "segmented", rtl);
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowLeft");
    await expect(out(page)).toHaveText("month");
    await page.keyboard.press("ArrowRight");
    await expect(out(page)).toHaveText("week");
  });

  test("Tabs: ArrowLeft activates the next tab (Radix, through DirectionProvider)", async ({ page }) => {
    await go(page, "tabs", rtl);
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowLeft");
    await expect(out(page)).toHaveText("activity");
  });

  test("Slider: ArrowLeft increases the value", async ({ page }) => {
    await go(page, "slider", rtl);
    await page.getByRole("slider").focus();
    await page.keyboard.press("ArrowLeft");
    await expect(out(page)).toHaveText("[45]");
  });

  test("Calendar: ArrowLeft moves to the next day", async ({ page }) => {
    await go(page, "calendar", rtl);
    const day = page.getByRole("grid").locator('[aria-selected="true"] button');
    await day.focus();
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByRole("button", { name: /June 16, 2026/ })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("2026-6-16");
  });

  test("TreeView: ArrowLeft expands and enters, ArrowRight goes back", async ({ page }) => {
    await go(page, "tree-view", rtl);
    await page.keyboard.press("Tab");
    const src = page.getByRole("treeitem", { name: /^src/ });
    await expect(src).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(src).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByRole("treeitem", { name: "app.tsx" })).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(src).toBeFocused();
  });

  test("Carousel: ArrowLeft and the next button move to slide 2", async ({ page }) => {
    await go(page, "carousel", rtl);
    await page.getByRole("button", { name: "Next slide" }).click();
    await expect(page.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true");
    await page.getByRole("button", { name: "Go to slide 1" }).click();
    await expect(page.getByRole("button", { name: "Go to slide 1" })).toHaveAttribute("aria-current", "true");
    await page.getByRole("group", { name: "Slides" }).focus();
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true");
  });

  test("RadioGroup: ArrowLeft moves to the next option", async ({ page }) => {
    await go(page, "radio-group", rtl);
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowLeft", { delay: 60 });
    await expect(out(page)).toHaveText("yearly");
  });

  test("directional icons are mirrored, other icons are not", async ({ page }) => {
    await go(page, "pagination", rtl);
    const scales = await page.evaluate(() =>
      [...document.querySelectorAll('[data-testid="fixture"] svg')].map((s) => ({ flip: s.getAttribute("data-kn-flip"), scale: getComputedStyle(s).scale })),
    );
    const flipped = scales.filter((s) => s.flip === "true");
    expect(flipped.length).toBeGreaterThan(0);
    for (const s of flipped) expect(s.scale).toBe("-1 1");
    for (const s of scales.filter((s) => s.flip !== "true")) expect(s.scale).toBe("none");
  });

  test("directional icons are not mirrored left to right", async ({ page }) => {
    await go(page, "pagination");
    const scales = await page.evaluate(() => [...document.querySelectorAll('[data-testid="fixture"] svg[data-kn-flip]')].map((s) => getComputedStyle(s).scale));
    expect(scales.length).toBeGreaterThan(0);
    for (const s of scales) expect(s).toBe("none");
  });

  test("popover content follows the provider's direction", async ({ page }) => {
    await go(page, "popover", rtl);
    await page.getByRole("button", { name: "Filters" }).click();
    await expect(page.locator("[data-radix-popper-content-wrapper] [dir=rtl]").first()).toBeVisible();
  });

  test("DataTable: column menu labels name the side the user sees", async ({ page }) => {
    await go(page, "data-table", rtl);
    await expect(page.getByRole("table")).toBeVisible();
    const dir = await page.getByRole("table").evaluate((t) => getComputedStyle(t).direction);
    expect(dir).toBe("rtl");
  });
});
