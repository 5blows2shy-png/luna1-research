import { expect, test } from "@playwright/test";

test("professional brief exposes evidence and sends feedback through contact", async ({ page }) => {
  let submitted: Record<string, string> | undefined;
  await page.route("**/api/contact", async route => { submitted = route.request().postDataJSON(); await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) }); });
  await page.goto("/recruiter");
  await expect(page.getByRole("heading", { name: "Shyheim Lee" })).toBeVisible();
  await expect(page.locator(".market-pulse")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /GitHub profile/ })).toHaveAttribute("href", "https://github.com/shyheimlee");
  await expect(page.getByRole("link", { name: /Website source/ })).toHaveAttribute("href", "https://github.com/shyheimlee/luna1-research");
  await page.locator("summary").filter({ hasText: "Infrastructure finance" }).click();
  await expect(page.getByText("How can a data-center investment be assessed beyond headline returns?")).toBeVisible();
  await page.getByText("Share an answer or feedback").click();
  await page.getByLabel("Name", { exact: true }).fill("Test Visitor");
  await page.getByLabel("Email", { exact: true }).fill("visitor@example.com");
  await page.getByLabel("Your answer or feedback").fill("This is a safe test of the decision lab feedback form.");
  await page.getByRole("button", { name: /Send feedback/ }).click();
  await expect(page.getByText("Thank you. Your message has been sent.")).toBeVisible();
  expect(submitted?.subject).toBe("Decision Lab feedback");
});

test("light mode model panels use transparent backgrounds", async ({ page }) => {
  await page.goto("/recruiter/projects/lee-data-center");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "light"));
  const assumptions = page.locator("details").filter({ hasText: "Edit investment & financing assumptions" }).first();
  await expect(assumptions).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});
