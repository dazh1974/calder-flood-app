import { test, expect } from "@playwright/test";

test("keyboard retry recovers after an API outage", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.route("**/api/health", (route) => route.abort());
  await page.goto("http://127.0.0.1:5173");
  const status = page.getByRole("status");
  await expect(status).toContainText("API unavailable");
  await page.keyboard.press("Tab");
  const retry = page.getByRole("button", { name: "Check again" });
  await expect(retry).toBeFocused();
  await page.unroute("**/api/health");
  await page.keyboard.press("Enter");
  await expect(status).toContainText("Database ready");
  await expect(retry).toBeFocused();
  expect(
    await page.evaluate(() => document.body.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
