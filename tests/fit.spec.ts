import { test, expect } from "@playwright/test";
test("tree and both vote controls fit without scrolling", async ({ page }) => {
  await page.goto("/");
  await page.locator(".primary").click();
  await page.waitForSelector(".now");
  for (const [width, height] of [
    [1500, 640],
    [1366, 768],
    [1024, 600],
  ]) {
    await page.setViewportSize({ width, height });
    await expect
      .poll(() =>
        page
          .locator(".mapBoard")
          .evaluate((b) => Math.ceil(b.getBoundingClientRect().bottom)),
      )
      .toBeLessThanOrEqual(height);
    await expect(page.locator(".roster")).toHaveCount(0);
  }
  await page.locator(".now").click();
  await expect(page.locator(".match")).toBeVisible();
  for (const [width, height] of [
    [1500, 640],
    [1366, 768],
    [1024, 600],
    [375, 812],
    [375, 667],
    [360, 640],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    const bottom = await page
      .locator(".vote")
      .last()
      .evaluate((b) => Math.ceil(b.getBoundingClientRect().bottom));
    console.log(width, height, "vote bottom", bottom);
    expect.soft(bottom).toBeLessThanOrEqual(height);
    expect(await page.evaluate(() => scrollY)).toBe(0);
  }
});
test("failed playback cannot unlock a vote or arrow key", async ({ page }) => {
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = () =>
      Promise.reject(new DOMException("Unavailable", "NotSupportedError"));
  });
  await page.route("https://**", (r) => r.abort());
  await page.goto("/");
  await page.locator(".primary").click();
  await page.locator(".now").click();
  let failures = 0;
  for (const b of [
    page.locator(".listen").first(),
    page.locator(".listen").last(),
  ]) {
    await b.click();
    await expect(page.locator(".retryClip")).toHaveCount(++failures);
  }
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".vote").first()).toBeDisabled();
  await expect(page.locator(".chosen")).toHaveCount(0);
  const before = await page.locator(".passage").first().textContent();
  await page.locator(".retryClip").first().click();
  await expect(page.locator(".passage").first()).not.toHaveText(before!);
});
