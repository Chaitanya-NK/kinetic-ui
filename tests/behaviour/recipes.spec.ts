import { test, expect } from "@playwright/test";

const demo = (page: import("@playwright/test").Page) => page.locator("[data-recipe-demo]");

test.describe("Recipes", () => {
  test("validated form: errors on empty submit, then success", async ({ page }) => {
    await page.goto("/docs/recipes/validated-form");
    const d = demo(page);
    await d.getByRole("button", { name: "Create account" }).click();
    await expect(d.getByRole("button", { name: "Enter your name." })).toBeVisible();
    await expect(d.getByRole("button", { name: "Accept the terms to continue." })).toBeVisible();
    await d.getByRole("textbox", { name: "Name", exact: true }).fill("Rohan Joshi");
    await d.getByRole("textbox", { name: "Work email" }).fill("rohan@kinetic.dev");
    await d.getByRole("combobox").click();
    await page.getByRole("option", { name: "Design" }).click();
    await d.getByRole("checkbox").check();
    await d.getByRole("button", { name: "Create account" }).click();
    await expect(page.getByText("Welcome, Rohan")).toBeVisible();
  });

  test("undo toast restores the item in place", async ({ page }) => {
    await page.goto("/docs/recipes/undo-toast");
    const d = demo(page);
    await d.getByRole("button", { name: "Delete Launch checklist" }).click();
    await expect(d.getByText("Launch checklist")).toHaveCount(0);
    await page.getByRole("button", { name: "Undo" }).click();
    await expect(d.getByRole("listitem").nth(1)).toContainText("Launch checklist");
  });

  test("wizard: a step can't be skipped while invalid", async ({ page }) => {
    await page.goto("/docs/recipes/wizard");
    const d = demo(page);
    await d.getByRole("button", { name: "Continue" }).click();
    await expect(d.getByText("Enter your company name.")).toBeVisible();
    await d.getByLabel("Company name").fill("Kinetic Labs");
    await d.getByRole("button", { name: "Continue" }).click();
    await expect(d.getByText("Just a few of us")).toBeVisible();
  });

  test("sign-in: wrong password shows an alert", async ({ page }) => {
    await page.goto("/docs/recipes/sign-in");
    const d = demo(page);
    await d.getByLabel("Password", { exact: true }).fill("nope");
    await d.getByRole("button", { name: "Sign in", exact: true }).click();
    await expect(d.getByRole("alert")).toHaveText("That email and password don't match.");
  });

  test("confirm delete waits for the typed name", async ({ page }) => {
    await page.goto("/docs/recipes/confirm-delete");
    await demo(page).getByRole("button", { name: "Delete project" }).click();
    const dialog = page.getByRole("alertdialog");
    const confirm = dialog.getByRole("button", { name: "Delete project" });
    await expect(confirm).toBeDisabled();
    await dialog.getByRole("textbox").fill("Atlas");
    await expect(confirm).toBeEnabled();
  });
});
