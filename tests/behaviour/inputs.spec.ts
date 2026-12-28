import { test, expect } from "@playwright/test";
import { go, out } from "./helpers";

test.describe("Select", () => {
  test("opens with the keyboard, moves with arrows and selects with Enter", async ({ page }) => {
    await go(page, "select");
    const trigger = page.getByRole("combobox", { name: "Fruit" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeVisible();
    await expect(page.getByRole("option", { name: "Apple" })).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("option", { name: "Banana" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeHidden();
    await expect(out(page)).toHaveText("banana");
    await expect(trigger).toBeFocused();
    await expect(trigger).toContainText("Banana");
  });

  test("closes on Escape without changing the value", async ({ page }) => {
    await go(page, "select");
    const trigger = page.getByRole("combobox", { name: "Fruit" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("option", { name: "Apple" })).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toBeHidden();
    await expect(out(page)).toHaveText("");
    await expect(trigger).toBeFocused();
  });
});

test.describe("Combobox", () => {
  test("filters as you type and selects with Enter", async ({ page }) => {
    await go(page, "combobox");
    const trigger = page.getByRole("combobox", { name: "Fruit" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.type("man");
    await expect(page.getByRole("option")).toHaveCount(1);
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("mango");
    await expect(trigger).toBeFocused();
  });

  test("shows the empty text and closes on Escape", async ({ page }) => {
    await go(page, "combobox");
    const trigger = page.getByRole("combobox", { name: "Fruit" });
    await trigger.click();
    await page.keyboard.type("zzz");
    await expect(page.getByText("No results.")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(out(page)).toHaveText("");
  });

  test("multiple mode toggles items and stays open", async ({ page }) => {
    await go(page, "combobox-multi");
    await page.getByRole("combobox", { name: "Fruit" }).click();
    await page.keyboard.type("ch");
    await page.keyboard.press("Enter");
    await page.keyboard.type("ap");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText('["cherry","apple"]');
    await expect(page.getByRole("listbox")).toBeVisible();
    await page.keyboard.type("ch");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText('["apple"]');
  });
});

test.describe("Autocomplete", () => {
  test("suggests matches and picks one with arrows and Enter", async ({ page }) => {
    await go(page, "autocomplete");
    const input = page.getByRole("combobox", { name: "City" });
    await input.focus();
    await page.keyboard.type("be");
    await expect(page.getByRole("option")).toHaveCount(2);
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText(/^(berlin|bengaluru)$/);
  });
});

test.describe("Checkbox, Switch, RadioGroup", () => {
  test("Checkbox toggles with Space", async ({ page }) => {
    await go(page, "checkbox");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("checkbox")).toBeFocused();
    await page.keyboard.press("Space");
    await expect(out(page)).toHaveText("true");
    await expect(page.getByRole("checkbox")).toHaveAttribute("aria-checked", "true");
    await page.keyboard.press("Space");
    await expect(out(page)).toHaveText("false");
  });

  test("Checkbox toggles from its label", async ({ page }) => {
    await go(page, "checkbox");
    await page.getByText("Email me updates").click();
    await expect(out(page)).toHaveText("true");
  });

  test("Switch toggles with Space and Enter", async ({ page }) => {
    await go(page, "switch");
    const sw = page.getByRole("switch", { name: "Dark mode" });
    await sw.focus();
    await page.keyboard.press("Space");
    await expect(sw).toHaveAttribute("aria-checked", "true");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("false");
  });

  test("RadioGroup moves and selects with arrows, wrapping at the end", async ({ page }) => {
    await go(page, "radio-group");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("radio", { name: "Monthly" })).toBeFocused();
    // Wait for focus to land before the next key: Radix moves its tab stop on focus.
    for (const [key, name] of [["ArrowDown", "Yearly"], ["ArrowDown", "Lifetime"], ["ArrowDown", "Monthly"], ["ArrowUp", "Lifetime"]]) {
      // Radix checks a radio on focus only while the arrow key is down, as it is for a person.
      await page.keyboard.press(key!, { delay: 60 });
      await expect(page.getByRole("radio", { name })).toBeFocused();
      await expect(out(page)).toHaveText(name!.toLowerCase());
    }
    // One tab stop for the whole group.
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !!document.activeElement?.closest('[role="radiogroup"]'))).toBe(false);
  });
});

test.describe("SegmentedControl", () => {
  test("is one tab stop and moves with arrow keys", async ({ page }) => {
    await go(page, "segmented");
    await page.keyboard.press("Tab");
    const week = page.getByRole("radio", { name: "Week" });
    await expect(week).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(out(page)).toHaveText("month");
    await expect(page.getByRole("radio", { name: "Month" })).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(out(page)).toHaveText("day");
    await page.keyboard.press("ArrowLeft");
    await expect(out(page)).toHaveText("month");
    await page.keyboard.press("Shift+Tab");
    await expect(page.getByRole("radio", { name: "Day" })).not.toBeFocused();
  });
});

test.describe("ToggleGroup", () => {
  test("toggles items with Space and moves with arrows", async ({ page }) => {
    await go(page, "toggle-group");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    await expect(out(page)).toHaveText('["bold"]');
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("button", { name: "Italic" })).toBeFocused();
    await page.keyboard.press("Space");
    await expect(out(page)).toHaveText('["bold","italic"]');
  });
});

test.describe("Slider", () => {
  test("steps with arrows, jumps with Home and End", async ({ page }) => {
    await go(page, "slider");
    const thumb = page.getByRole("slider");
    await thumb.focus();
    await page.keyboard.press("ArrowRight");
    await expect(out(page)).toHaveText("[45]");
    await expect(thumb).toHaveAttribute("aria-valuenow", "45");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(out(page)).toHaveText("[35]");
    await page.keyboard.press("End");
    await expect(out(page)).toHaveText("[100]");
    await page.keyboard.press("Home");
    await expect(out(page)).toHaveText("[0]");
  });
});

test.describe("NumberInput", () => {
  test("steps with arrows and stays within min and max", async ({ page }) => {
    await go(page, "number-input");
    const input = page.getByRole("spinbutton", { name: "Seats" });
    await input.focus();
    await page.keyboard.press("ArrowUp");
    await expect(out(page)).toHaveText("6");
    for (let i = 0; i < 8; i++) await page.keyboard.press("ArrowUp");
    await expect(out(page)).toHaveText("10");
    await expect(input).toHaveAttribute("aria-valuemax", "10");
    for (let i = 0; i < 12; i++) await page.keyboard.press("ArrowDown");
    await expect(out(page)).toHaveText("1");
  });

  test("clamps a typed value on blur", async ({ page }) => {
    await go(page, "number-input");
    const input = page.getByRole("spinbutton", { name: "Seats" });
    await input.fill("42");
    await input.blur();
    await expect(out(page)).toHaveText("10");
  });
});

test.describe("OtpInput", () => {
  test("advances as you type, completes, and goes back with Backspace", async ({ page }) => {
    await go(page, "otp");
    const boxes = page.getByRole("group", { name: "Code" }).getByRole("textbox");
    await boxes.first().focus();
    await page.keyboard.type("123456");
    await expect(out(page)).toHaveText('{"v":"123456","done":"123456"}');
    await page.keyboard.press("Backspace");
    await page.keyboard.press("Backspace");
    await expect(out(page)).toHaveText(/"v":"1234"/);
  });

  test("accepts a pasted code", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {});
    await go(page, "otp");
    const first = page.getByRole("group", { name: "Code" }).getByRole("textbox").first();
    await first.focus();
    await page.evaluate(() => {
      const dt = new DataTransfer();
      dt.setData("text/plain", "987654");
      document.activeElement?.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }));
    });
    await expect(out(page)).toHaveText('{"v":"987654","done":"987654"}');
  });
});

test.describe("TagInput", () => {
  test("adds with Enter, ignores duplicates, removes with Backspace", async ({ page }) => {
    await go(page, "tag-input");
    const input = page.getByRole("textbox", { name: "Tags" });
    await input.focus();
    await page.keyboard.type("motion");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText('["design","motion"]');
    await page.keyboard.type("design");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText('["design","motion"]');
    await input.fill("");
    // First Backspace marks the last tag, the second removes it, so one stray key never deletes.
    await page.keyboard.press("Backspace");
    await expect(out(page)).toHaveText('["design","motion"]');
    await page.keyboard.press("Backspace");
    await expect(out(page)).toHaveText('["design"]');
  });

  test("stops at max", async ({ page }) => {
    await go(page, "tag-input");
    const input = page.getByRole("textbox", { name: "Tags" });
    for (const t of ["a1", "b2", "c3"]) {
      await input.fill(t);
      await input.press("Enter");
    }
    await expect(out(page)).toHaveText('["design","a1","b2","c3"]');
    await expect(input).toBeDisabled();
  });
});

test.describe("Rating", () => {
  test("is one tab stop and changes with arrow keys", async ({ page }) => {
    await go(page, "rating");
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowRight");
    await expect(out(page)).toHaveText("3");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(out(page)).toHaveText("1");
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !!document.activeElement?.closest('[role="radiogroup"]'))).toBe(false);
  });
});

test.describe("InlineEdit", () => {
  test("saves with Enter and cancels with Escape", async ({ page }) => {
    await go(page, "inline-edit");
    await page.getByRole("button", { name: "Edit Q3 roadmap" }).click();
    const input = page.getByRole("textbox");
    await input.fill("Q4 roadmap");
    await page.keyboard.press("Enter");
    await expect(out(page)).toHaveText("Q4 roadmap");
    await page.getByRole("button", { name: "Edit Q4 roadmap" }).click();
    await page.getByRole("textbox").fill("Scrapped");
    await page.keyboard.press("Escape");
    await expect(out(page)).toHaveText("Q4 roadmap");
  });

  test("can be started from the keyboard", async ({ page }) => {
    await go(page, "inline-edit");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("textbox")).toBeFocused();
  });
});
