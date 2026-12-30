import { test, expect } from "../coverage";
import { go, out } from "./helpers";

// The shadcn/ui-style composable parts added in 0.9. Roles match what tests written for shadcn/ui expect.

test.describe("Select parts", () => {
  test("trigger is a combobox, items are options, arrows and Enter select", async ({ page }) => {
    await go(page, "select-parts");
    const trigger = page.getByRole("combobox", { name: "Fruit" });
    await expect(trigger).toContainText("Pick a fruit");
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeVisible();
    await expect(page.getByRole("option", { name: "Apple" })).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("option", { name: "Cherry" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("cherry");
    await expect(trigger).toContainText("Cherry");
    await expect(trigger).toBeFocused();
  });

  test("typeahead jumps to the matching option", async ({ page }) => {
    await go(page, "select-parts");
    const trigger = page.getByRole("combobox", { name: "Fruit" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("option", { name: "Apple" })).toBeFocused();
    await page.keyboard.type("ma");
    await expect(page.getByRole("option", { name: "Mango" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("mango");
  });

  test("selects by clicking an option", async ({ page }) => {
    await go(page, "select-parts");
    await page.getByRole("combobox", { name: "Fruit" }).click();
    await page.getByRole("option", { name: "Banana" }).click();
    await expect(out(page)).toHaveText("banana");
  });
});

test.describe("Tooltip parts", () => {
  test("shows on keyboard focus and hides on Escape", async ({ page }) => {
    await go(page, "tooltip-parts");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: "Save" })).toBeFocused();
    await expect(page.getByRole("tooltip")).toHaveText("Save changes");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("tooltip")).toBeHidden();
  });
});

test.describe("Sidebar parts", () => {
  test("Ctrl/Cmd+B toggles it and the state is saved in a cookie", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await go(page, "sidebar-parts");
    await expect(out(page)).toHaveText("expanded");
    await page.keyboard.press("ControlOrMeta+b");
    await expect(out(page)).toHaveText("collapsed");
    const cookies = await page.context().cookies();
    expect(cookies.find((c) => c.name === "sidebar_state")?.value).toBe("false");
    await page.getByRole("button", { name: "Toggle sidebar" }).click();
    await expect(out(page)).toHaveText("expanded");
  });

  test("collapsed menu buttons show their tooltip on focus", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await go(page, "sidebar-parts");
    await page.keyboard.press("ControlOrMeta+b");
    await expect(out(page)).toHaveText("collapsed");
    await page.getByRole("button", { name: "Inbox" }).focus();
    await expect(page.getByRole("tooltip")).toHaveText("Inbox");
  });

  test("on a phone it opens as a sheet that keeps focus inside", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await go(page, "sidebar-parts");
    await page.getByRole("button", { name: "Toggle sidebar" }).click();
    const sheet = page.getByRole("dialog");
    await expect(sheet).toBeVisible();
    await expect(out(page)).toContainText("mobile-open");
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press("Tab");
      expect(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
  });
});

test.describe("Field parts", () => {
  test("marks the field invalid and shows each error once", async ({ page }) => {
    await go(page, "field-parts");
    const field = page.locator('[data-slot="field"]');
    await expect(field).toHaveAttribute("data-invalid", "true");
    const error = page.locator('[data-slot="field-error"]');
    await expect(error).toHaveText("Enter a valid email");
    await expect(error).toHaveAttribute("role", "alert");
    await page.getByLabel("Email").fill("maya@kinetic.dev");
    await expect(field).not.toHaveAttribute("data-invalid", "true");
    await expect(error).toHaveCount(0);
  });
});

test.describe("AlertDialog parts", () => {
  test("Cancel has focus first, and an asChild action runs its own handler", async ({ page }) => {
    await go(page, "alert-dialog-parts");
    await page.getByRole("button", { name: "Delete" }).click();
    const dialog = page.getByRole("alertdialog", { name: "Delete project?" });
    await expect(dialog).toBeVisible();
    await expect(page.getByRole("button", { name: "Cancel" })).toBeFocused();
    await page.getByRole("button", { name: "Delete project" }).click();
    await expect(dialog).toBeHidden();
    await expect(out(page)).toHaveText("deleted");
  });
});

test.describe("Command parts", () => {
  test("filters as you type and selects with Enter", async ({ page }) => {
    await go(page, "command-parts");
    await page.getByPlaceholder("Search fruit").fill("ch");
    await expect(page.getByRole("option")).toHaveCount(1);
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("cherry");
    await page.getByPlaceholder("Search fruit").fill("zz");
    await expect(page.getByText("No results")).toBeVisible();
  });
});
