import { test, expect } from "@playwright/test";
import { go, out, focusInside } from "./helpers";

test.describe("Dialog", () => {
  test("opens from the keyboard, traps focus, closes on Escape and returns focus", async ({ page }) => {
    await go(page, "dialog");
    const trigger = page.getByRole("button", { name: "Edit profile" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Edit profile" });
    await expect(dialog).toBeVisible();
    await expect(out(page)).toHaveText('{"open":true}');
    expect(await focusInside(page, '[role="dialog"]')).toBe(true);
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press("Tab");
      expect(await focusInside(page, '[role="dialog"]')).toBe(true);
    }
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press("Shift+Tab");
      expect(await focusInside(page, '[role="dialog"]')).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(out(page)).toHaveText('{"open":false}');
    await expect(trigger).toBeFocused();
  });

  test("closes from a button inside and returns focus", async ({ page }) => {
    await go(page, "dialog");
    const trigger = page.getByRole("button", { name: "Edit profile" });
    await trigger.click();
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("marks the rest of the page inert while open", async ({ page }) => {
    await go(page, "dialog");
    await page.getByRole("button", { name: "Edit profile" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    // Content behind the dialog leaves the accessibility tree (aria-hidden), so role queries skip it.
    await expect(page.getByRole("button", { name: "After" })).toHaveCount(0);
  });
});

test.describe("ConfirmDialog", () => {
  test("needs the confirm text, ignores outside clicks, and confirms once", async ({ page }) => {
    await go(page, "confirm-dialog");
    await page.getByRole("button", { name: "Delete project" }).click();
    const dialog = page.getByRole("alertdialog");
    await expect(dialog).toBeVisible();
    const confirm = dialog.getByRole("button", { name: "Delete", exact: true });
    await expect(confirm).toBeDisabled();
    await page.mouse.click(5, 5);
    await expect(dialog).toBeVisible();
    await dialog.getByRole("textbox").fill("kinetic");
    await expect(confirm).toBeEnabled();
    await confirm.click();
    await expect(dialog).toBeHidden();
    await expect(out(page)).toHaveText('{"confirmed":1}');
  });

  test("cancels on Escape without confirming", async ({ page }) => {
    await go(page, "confirm-dialog");
    const trigger = page.getByRole("button", { name: "Delete project" });
    await trigger.click();
    await expect(page.getByRole("alertdialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("alertdialog")).toBeHidden();
    await expect(out(page)).toHaveText('{"confirmed":0}');
    await expect(trigger).toBeFocused();
  });
});

test.describe("Popover", () => {
  test("moves focus in, closes on Escape and returns focus", async ({ page }) => {
    await go(page, "popover");
    const trigger = page.getByRole("button", { name: "Filters" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText('{"open":true}');
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(await focusInside(page, "[data-radix-popper-content-wrapper]")).toBe(true);
    await page.keyboard.press("Escape");
    await expect(out(page)).toHaveText('{"open":false}');
    await expect(trigger).toBeFocused();
  });

  test("closes on an outside click", async ({ page }) => {
    await go(page, "popover");
    await page.getByRole("button", { name: "Filters" }).click();
    await expect(out(page)).toHaveText('{"open":true}');
    await page.mouse.click(5, 400);
    await expect(out(page)).toHaveText('{"open":false}');
  });
});

test.describe("DropdownMenu", () => {
  test("opens with Enter, skips disabled items, selects and returns focus", async ({ page }) => {
    await go(page, "dropdown-menu");
    const trigger = page.getByRole("button", { name: "Actions" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    const menu = page.getByRole("menu");
    await expect(menu).toBeVisible();
    await expect(page.getByRole("menuitem", { name: "Edit" })).toBeFocused();
    // Wait for each move: Radix moves focus a tick after the key.
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("menuitem", { name: "Duplicate" })).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("menuitem", { name: "Delete" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(menu).toBeHidden();
    await expect(out(page)).toHaveText('{"v":"delete","pinned":false}');
    await expect(trigger).toBeFocused();
  });

  test("supports typeahead and checkbox items", async ({ page }) => {
    await go(page, "dropdown-menu");
    await page.getByRole("button", { name: "Actions" }).click();
    await page.keyboard.press("d");
    await expect(page.getByRole("menuitem", { name: "Duplicate" })).toBeFocused();
    await page.getByRole("menuitemcheckbox", { name: "Pinned" }).click();
    await expect(out(page)).toHaveText('{"v":"","pinned":true}');
  });

  test("closes on Escape without selecting", async ({ page }) => {
    await go(page, "dropdown-menu");
    const trigger = page.getByRole("button", { name: "Actions" });
    await trigger.click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(out(page)).toHaveText('{"v":"","pinned":false}');
  });
});

test.describe("Tooltip", () => {
  test("shows on keyboard focus and hides on Escape", async ({ page }) => {
    await go(page, "tooltip");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: "Share" })).toBeFocused();
    await expect(page.getByRole("tooltip")).toHaveText(/Copy link/);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("tooltip")).toBeHidden();
  });
});

test.describe("Toast", () => {
  test("announces in a live region", async ({ page }) => {
    await go(page, "toast");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Saved" })).toBeVisible();
    await expect(page.locator('[aria-live="polite"]').filter({ hasText: "Saved" }).first()).toBeAttached();
  });
});

test.describe("CommandPalette", () => {
  test("opens with Ctrl+K, filters by keywords and runs the active item", async ({ page }) => {
    await go(page, "command-palette");
    await page.keyboard.press("Control+k");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.type("dark");
    await expect(page.getByRole("option")).toHaveCount(1);
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText('{"open":false,"v":"Toggle theme"}');
  });

  test("moves the active item with arrows and closes on Escape", async ({ page }) => {
    await go(page, "command-palette");
    const trigger = page.getByRole("button", { name: "Open commands" });
    await trigger.click();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText('{"open":false,"v":"Open settings"}');
    await trigger.click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(trigger).toBeFocused();
  });
});
