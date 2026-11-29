import { expect, test } from "@playwright/test";

test("zablokowany app.cal.com → zapasowy blok z linkiem do cal.com i tel: w 10 s", async ({ page }) => {
  await page.route("**/app.cal.com/**", (r) => r.abort());
  await page.goto("/");
  await page.getByRole("region", { name: "Kalendarz rezerwacji" }).scrollIntoViewIfNeeded();
  const fallback = page.getByTestId("cal-fallback");
  await expect(fallback).toBeVisible({ timeout: 10_000 });
  await expect(fallback.locator('a[href^="https://cal.com/"]')).toBeVisible();
  await expect(fallback.locator('a[href^="tel:"]')).toBeVisible();
});
