import { expect, test } from "@playwright/test";

test("professional profile exposes live demo, GitHub source, and case-study paths", async ({ page }) => {
  await page.goto("/recruiter");
  const directory = page.locator("#project-directory");
  await expect(directory).toBeVisible();
  await expect(directory.getByRole("link", { name: /Live demo/ })).toHaveCount(6);
  await expect(directory.getByRole("link", { name: /GitHub source/ })).toHaveCount(6);
  await expect(directory.getByRole("link", { name: /Case study/ })).toHaveCount(6);
  const github = directory.getByRole("link", { name: /GitHub source/ }).first();
  await expect(github).toHaveAttribute("href", /github\.com\/5blows2shy-png\/luna1-research\/tree\/main/);
});
