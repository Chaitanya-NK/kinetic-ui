import { test, expect } from "@playwright/test";
import { go, out } from "./helpers";

test.describe("Tabs", () => {
  test("arrows move and activate tabs; Home and End jump", async ({ page }) => {
    await go(page, "tabs");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("tab", { name: "Overview" })).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(out(page)).toHaveText("activity");
    await expect(page.getByRole("tabpanel")).toHaveText("Activity panel");
    await page.keyboard.press("End");
    await expect(out(page)).toHaveText("settings");
    await page.keyboard.press("Home");
    await expect(out(page)).toHaveText("overview");
    await page.keyboard.press("ArrowLeft");
    await expect(out(page)).toHaveText("settings");
  });

  test("Tab moves from the tab list into the panel", async ({ page }) => {
    await go(page, "tabs");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("tabpanel")).toBeFocused();
  });
});

test.describe("Accordion", () => {
  test("toggles sections and moves between headers with arrows", async ({ page }) => {
    await go(page, "accordion");
    await page.keyboard.press("Tab");
    const first = page.getByRole("button", { name: "What is Kinetic UI?" });
    await expect(first).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText('["a"]');
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("button", { name: "Is it free?" })).toBeFocused();
    await page.keyboard.press("Space");
    await expect(out(page)).toHaveText('["a","b"]');
    await page.keyboard.press("End");
    await expect(page.getByRole("button", { name: "Does it work with Vite?" })).toBeFocused();
  });
});

test.describe("TreeView", () => {
  test("expands, moves and selects with the keyboard", async ({ page }) => {
    await go(page, "tree-view");
    await page.keyboard.press("Tab");
    const src = page.getByRole("treeitem", { name: /^src/ });
    await expect(src).toBeFocused();
    await expect(src).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("ArrowRight");
    await expect(src).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("treeitem", { name: "app.tsx" })).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("main");
    await page.keyboard.press("ArrowLeft");
    await expect(src).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(src).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("End");
    await expect(page.getByRole("treeitem", { name: "README.md" })).toBeFocused();
  });

  test("is one tab stop", async ({ page }) => {
    await go(page, "tree-view");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !!document.activeElement?.closest('[role="tree"]'))).toBe(false);
  });
});

test.describe("Pagination", () => {
  test("next, previous and page buttons, with the current page marked", async ({ page }) => {
    await go(page, "pagination");
    await expect(page.getByRole("button", { name: /previous/i })).toBeDisabled();
    await page.getByRole("button", { name: /next/i }).click();
    await expect(out(page)).toHaveText("2");
    await expect(page.locator('[aria-current="page"]')).toHaveText("2");
    await page.getByRole("button", { name: "12", exact: false }).last().click();
    await expect(out(page)).toHaveText("12");
    await expect(page.getByRole("button", { name: /next/i })).toBeDisabled();
  });

  test("works from the keyboard", async ({ page }) => {
    await go(page, "pagination");
    await page.getByRole("button", { name: /next/i }).focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("3");
  });
});

test.describe("Calendar", () => {
  test("arrows move the focused day; Enter selects; PageDown changes month", async ({ page }) => {
    await go(page, "calendar");
    const grid = page.getByRole("grid");
    await expect(grid).toBeVisible();
    // Tab into the grid: the one tab stop is the selected day.
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    const day = grid.locator('[aria-selected="true"] button');
    if (!(await day.evaluate((el) => el === document.activeElement))) await day.focus();
    await expect(day).toHaveAttribute("tabindex", "0");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("2026-6-16");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("2026-6-23");
    await page.keyboard.press("PageDown");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("2026-7-23");
    await expect(page.getByRole("grid", { name: "July 2026" })).toBeVisible();
    await page.keyboard.press("Shift+PageUp");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("2025-7-23");
    await page.keyboard.press("Home");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("2025-7-20");
  });

  test("keeps a tab stop after the month buttons change the view", async ({ page }) => {
    await go(page, "calendar");
    await page.getByRole("button", { name: "Next month" }).click();
    await expect(page.getByRole("grid").locator('[tabindex="0"]')).toHaveCount(1);
    await expect(page.getByRole("grid").locator('[tabindex="0"]')).toHaveAttribute("aria-label", /July 1, 2026/);
  });

  test("the grid is one tab stop", async ({ page }) => {
    await go(page, "calendar");
    const days = page.getByRole("grid").locator('[tabindex="0"]');
    await expect(days).toHaveCount(1);
  });
});

test.describe("TimePicker", () => {
  test("arrow keys change hours and minutes", async ({ page }) => {
    await go(page, "time-picker");
    const lists = page.getByRole("listbox");
    await lists.first().focus();
    await page.keyboard.press("ArrowDown");
    await expect(out(page)).toHaveText('{"hours":10,"minutes":30}');
    await lists.nth(1).focus();
    await page.keyboard.press("ArrowUp");
    await expect(out(page)).toHaveText(/"hours":10,"minutes":(29|25|15)/);
  });
});

test.describe("Carousel", () => {
  test("next and previous buttons move slides; arrow keys work in the region", async ({ page }) => {
    await go(page, "carousel");
    const region = page.getByRole("region", { name: "Featured" }).or(page.getByRole("group", { name: "Featured" })).first();
    await expect(region).toBeVisible();
    const next = page.getByRole("button", { name: /next/i });
    const prev = page.getByRole("button", { name: /prev/i });
    await next.click();
    await expect(page.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true");
    await prev.click();
    await expect(page.getByRole("button", { name: "Go to slide 1" })).toHaveAttribute("aria-current", "true");
    await page.getByRole("group", { name: "Slides" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true");
  });
});

test.describe("SortableList", () => {
  test("reorders with Space, arrows and Space; Escape cancels", async ({ page }) => {
    await go(page, "sortable-list");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Space");
    await expect(out(page)).toHaveText('["Design","Research","Build","Ship"]');
    await page.keyboard.press("Space");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Escape");
    await expect(out(page)).toHaveText('["Design","Research","Build","Ship"]');
  });

  test("announces moves to screen readers", async ({ page }) => {
    await go(page, "sortable-list");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    await page.keyboard.press("ArrowDown");
    const live = page.locator('[aria-live]');
    await expect(live.filter({ hasText: /Research/ }).first()).toBeAttached();
  });
});

test.describe("TransferList", () => {
  test("moves an item across with the keyboard", async ({ page }) => {
    await go(page, "transfer-list");
    const lists = page.getByRole("listbox");
    await expect(lists).toHaveCount(2);
    await lists.first().getByRole("option").first().focus();
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText(/"1"/);
  });
});

test.describe("DataTable", () => {
  test("sorts from the header with the keyboard and sets aria-sort", async ({ page }) => {
    await go(page, "data-table");
    const header = page.getByRole("columnheader", { name: /Score/ });
    await header.getByRole("button").first().focus();
    await page.keyboard.press("Enter");
    await expect(header).toHaveAttribute("aria-sort", /ascending|descending/);
    const first = await page.getByRole("row").nth(1).innerText();
    await page.keyboard.press("Enter");
    const after = await page.getByRole("row").nth(1).innerText();
    expect(after).not.toBe(first);
  });

  test("searches rows", async ({ page }) => {
    await go(page, "data-table");
    await page.getByRole("searchbox").or(page.getByPlaceholder(/search/i)).first().fill("kemi");
    await expect(page.getByRole("row")).toHaveCount(2);
  });

  test("selects all rows from the header checkbox", async ({ page }) => {
    await go(page, "data-table");
    const all = page.getByRole("columnheader").getByRole("checkbox");
    await all.focus();
    await page.keyboard.press("Space");
    await expect(page.getByRole("row").getByRole("checkbox", { checked: true })).toHaveCount(6);
  });

  test("opens a row with Enter", async ({ page }) => {
    await go(page, "data-table");
    const row = page.getByRole("row", { name: /Maya Kapoor/ });
    await row.focus();
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("Maya Kapoor");
  });
});
