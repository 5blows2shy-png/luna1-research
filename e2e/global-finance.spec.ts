import { expect, test } from "@playwright/test";

test("retired Global Finance links lead to Equity Research", async ({ page }) => {
  for (const path of ["/global-finance", "/global-finance/treasury", "/research/global-finance", "/research/global-finance/fpa"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/research$/);
    await expect(page.locator('a[href*="/global-finance"]')).toHaveCount(0);
  }
});
