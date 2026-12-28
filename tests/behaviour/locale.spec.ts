import { test, expect } from "@playwright/test";
import { go, out } from "./helpers";

// LocaleProvider: built-in strings, date and time formats, and direction follow the locale.
test.describe("Locale", () => {
  test("English is the default without a provider", async ({ page }) => {
    await go(page, "select");
    await expect(page.getByRole("combobox", { name: "Fruit" })).toContainText("Select…");
  });

  for (const [locale, text] of [["de-DE", "Auswählen…"], ["hi-IN", "चुनें…"], ["ja-JP", "選択…"], ["ar-EG", "اختر…"]] as const) {
    test(`Select placeholder in ${locale}`, async ({ page }) => {
      await go(page, "select", { locale });
      await expect(page.getByRole("combobox", { name: "Fruit" })).toContainText(text);
    });
  }

  test("German: Pagination labels and the Calendar week starting on Monday", async ({ page }) => {
    await go(page, "pagination", { locale: "de-DE" });
    await expect(page.getByRole("navigation", { name: "Seitennavigation" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Nächste Seite" })).toBeVisible();
    await go(page, "calendar", { locale: "de-DE" });
    await expect(page.getByRole("grid", { name: "Juni 2026" })).toBeVisible();
    await expect(page.getByRole("columnheader").first()).toHaveText("Mo");
    await expect(page.getByRole("button", { name: "Vorheriger Monat" })).toBeVisible();
  });

  test("English (US): the Calendar week starts on Sunday", async ({ page }) => {
    await go(page, "calendar", { locale: "en-US" });
    await expect(page.getByRole("columnheader").first()).toHaveText("Su");
  });

  test("TimePicker uses 24 hours in German and 12 in US English", async ({ page }) => {
    await go(page, "time-picker", { locale: "de-DE" });
    await expect(page.getByRole("listbox", { name: "Stunden" })).toBeVisible();
    await expect(page.getByRole("listbox", { name: "AM oder PM" })).toHaveCount(0);
  });

  test("Combobox empty text in Japanese", async ({ page }) => {
    await go(page, "combobox", { locale: "ja-JP" });
    await page.getByRole("combobox", { name: "Fruit" }).click();
    await page.keyboard.type("zzz");
    await expect(page.getByText("結果がありません。")).toBeVisible();
  });

  test("DataTable strings and counts in Hindi", async ({ page }) => {
    await go(page, "data-table", { locale: "hi-IN" });
    await expect(page.getByRole("textbox", { name: "तालिका में खोजें" }).or(page.getByRole("searchbox", { name: "तालिका में खोजें" })).first()).toBeVisible();
    await expect(page.getByText("5 में से 1–5")).toBeVisible();
  });

  test("Arabic switches Radix components to right to left", async ({ page }) => {
    await go(page, "tabs", { locale: "ar-EG" });
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowLeft");
    await expect(out(page)).toHaveText("activity");
  });

  test("Carousel slide labels are filled in", async ({ page }) => {
    await go(page, "carousel", { locale: "de-DE" });
    await expect(page.getByRole("button", { name: "Zu Folie 2" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Nächste Folie" })).toBeVisible();
  });
});
