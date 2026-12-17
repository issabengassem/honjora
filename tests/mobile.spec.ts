import { test, expect } from "@playwright/test";
test.use({
  viewport: { width: 375, height: 820 },
  hasTouch: true,
  isMobile: true,
});
for (const en of [false, true])
  test(
    "mobile swipe both ways " + (en ? "English" : "Arabic"),
    async ({ page }) => {
      await page.goto("/");
      if (en) await page.locator(".tools button").last().click();
      await page.locator(".modes button").last().click();
      await page.locator(".primary").click();
      await expect(page.locator(".roundView .gameNode")).toHaveCount(16);
      await expect(page.locator(".mapBoard")).toHaveCount(0);
      const client = await page.context().newCDPSession(page);
      async function swipe(forward: boolean) {
        const x = forward === en ? 300 : 75;
        const y =
          (await page.locator(".gameNode").first().boundingBox())!.y + 40;
        for (let i = 0; i < 6; i++)
          await client.send("Input.dispatchTouchEvent", {
            type: i === 0 ? "touchStart" : "touchMove",
            touchPoints: [{ x: x + ((375 - 2 * x) * i) / 5, y }],
          });
        await client.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
      }
      await swipe(true);
      await expect(page.locator(".roundList .gameNode")).toHaveCount(8);
      await swipe(false);
      await expect(page.locator(".roundList .gameNode")).toHaveCount(16);
      for (let i = 0; i < 4; i++) await page.locator(".nextRound").click();
      await expect(page.locator(".cup")).toBeVisible();
      await page.locator(".cup").click();
      await expect(page.locator("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(375);
    },
  );
