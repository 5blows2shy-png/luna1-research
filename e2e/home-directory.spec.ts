import { expect, test } from "@playwright/test";

test("research directory links to the requested areas", async ({ page, request }) => {
  await page.goto("/");
  const directory = page.getByRole("region", { name: "Explore the work" });
  for (const [label, href] of [
    ["Equity Research", "/research"],
    ["Quantitative Research", "/research/quantitative"],
    ["Financial Data Analytics", "/research/financial-data-analytics"],
    ["Infrastructure & Data Center Finance", "/recruiter/projects/lee-data-center"],
    ["Cloud FinOps", "/cloudspend"],
    ["Applied Projects", "/applied-projects"],
    ["Development Journal", "/development-log"],
    ["About", "/about"],
  ]) {
    await expect(directory.getByRole("link", { name: new RegExp(`^${label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`) })).toHaveAttribute("href", href);
    expect((await request.get(href)).ok()).toBeTruthy();
  }
  await expect(page.getByRole("heading", { name: "LUNA1 RESEARCH", level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Luna1 Market Pulse" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
});

test("projects respect dark mode and journal entries reveal their details", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("luna1-theme", "dark"));
  await page.goto("/applied-projects");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  const background = await page.locator("main").evaluate(element => getComputedStyle(element).backgroundColor);
  const channels = background.match(/\d+/g)?.slice(0, 3).map(Number);
  expect(channels).toBeDefined();
  expect(Math.max(...channels!)).toBeLessThan(100);
  await page.goto("/development-log");
  const entry = page.locator(".development-directory-entry").first();
  await expect(entry).not.toHaveAttribute("open", "");
  await entry.locator("summary").click();
  await expect(entry).toHaveAttribute("open", "");
  await expect(entry.locator(".development-summary")).toBeVisible();
});
