import { test, expect } from "@playwright/test";

test("API reference: switch to an older version", async ({ page }) => {
  await page.goto("/components/data-table");
  const api = page.locator("#api");
  await expect(api.locator('[data-prop="pagination"]')).toHaveCount(1);
  await api.getByRole("combobox", { name: "Version" }).click();
  await page.getByRole("option", { name: "v0.4.0" }).click();
  await expect(api.getByText("Showing the API as of v0.4.0.")).toBeVisible();
  // pagination arrived in 0.5.0
  await expect(api.locator('[data-prop="pagination"]')).toHaveCount(0);
  await api.getByText("Version history").click();
  await expect(api.getByText("Introduced: DataTable.")).toBeVisible();
});
