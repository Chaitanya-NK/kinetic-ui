import { test, expect } from "@playwright/test";

const open = async (page: import("@playwright/test").Page) => {
  await page.goto("/docs");
  await page.keyboard.press("ControlOrMeta+k");
  return page.getByRole("dialog", { name: /command/i });
};

test.describe("Site search", () => {
  test("finds a component first by its exact name", async ({ page }) => {
    const d = await open(page);
    await d.getByRole("combobox").fill("data table");
    await expect(d.getByRole("option").first()).toContainText("Data Table");
  });

  test("finds props and goes to the row", async ({ page }) => {
    const d = await open(page);
    await d.getByRole("combobox").fill("DataTable pagination");
    const hit = d.getByRole("option", { name: /DataTable › pagination/ });
    await expect(hit).toBeVisible();
    await hit.click();
    await expect(page).toHaveURL(/\/components\/data-table#prop-DataTable-pagination$/);
    await expect(page.locator("#prop-DataTable-pagination")).toBeInViewport();
  });

  test("finds icons and selects them in the gallery", async ({ page }) => {
    const d = await open(page);
    await d.getByRole("combobox").fill("arrow right");
    await d.getByRole("option", { name: /^arrow-right\b/ }).first().click();
    await expect(page).toHaveURL(/\/icons\?icon=arrow-right/);
    await expect(page.getByText("ArrowRightIcon", { exact: true })).toBeVisible();
  });

  test("finds recipes", async ({ page }) => {
    const d = await open(page);
    await d.getByRole("combobox").fill("upload");
    await expect(d.getByRole("option", { name: /File upload with progress/ })).toBeVisible();
  });
});
