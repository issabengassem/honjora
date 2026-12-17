import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("accessibility", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForSelector(".fan");
  const errors = [];
  for (const width of [1366, 360]) {
    await page.setViewportSize({ width, height: 850 });
    for (let k = 0; k < 2; k++) {
      const report = await new AxeBuilder({ page })
        .include(".site")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      for (const v of report.violations)
        errors.push([v.id, v.nodes[0].target, v.nodes[0].failureSummary]);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      await page.locator(".tools button").first().click();
      await page.waitForTimeout(300);
    }
    if (width === 1366) {
      await page.locator(".primary").click();
      await page.locator(".now").click();
      await page.waitForSelector(".match");
    }
  }
  expect(errors).toEqual([]);
});
