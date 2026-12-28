import { test, expect } from "@playwright/test";

// The props playground on component pages: it renders, controls change the preview, and the code follows.
const sample = ["button", "badge", "select", "data-table", "dialog", "tabs", "charts", "calendar", "accordion", "locale-provider", "kanban", "blur-text"];

for (const slug of sample) {
  test(`playground renders: ${slug}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`/components/${slug}`);
    const preview = page.locator("[data-playground-preview]");
    await expect(preview).toBeVisible();
    await expect(preview).not.toContainText("can't render");
    expect(errors).toEqual([]);
  });
}

test("controls update the preview and the code", async ({ page }) => {
  await page.goto("/components/button");
  const pg = page.locator("#playground");
  await pg.getByRole("textbox").first().fill("Ship it");
  await expect(pg.locator("[data-playground-preview]").getByRole("button", { name: "Ship it" })).toBeVisible();
  await pg.getByRole("combobox", { name: "variant" }).click();
  await page.getByRole("option", { name: "outline" }).click();
  await expect(pg.locator("pre, code").first()).toContainText('variant="outline"');
  await expect(pg.locator("pre, code").first()).toContainText("Ship it");
  await pg.getByRole("switch").first().click();
  await expect(pg.locator("pre, code").first()).toContainText("loading");
});
