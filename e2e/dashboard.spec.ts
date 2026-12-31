import { test, expect } from "@playwright/test";

test("redirects to login when not logged in", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/login/);
});

test("user can log in, search and log out", async ({ page }) => {
  await page.goto("/login");
  await page.waitForLoadState("networkidle");

  await page.getByPlaceholder("Email").fill(process.env.ADMIN_EMAIL!);
  await page.getByPlaceholder("Password").fill(process.env.ADMIN_PASSWORD!);
  await page.getByRole("button", { name: "Login" }).click();

  await expect(
    page.getByRole("heading", { name: "AI Student Portal Dashboard" })
  ).toBeVisible();

  await page.getByPlaceholder("Search student...").fill("pri");
  await expect(page.getByRole("cell", { name: "Priya Verma" })).toBeVisible();

  await page.getByRole("button", { name: "Logout" }).click();
  await expect(page).toHaveURL(/\/login/);
});