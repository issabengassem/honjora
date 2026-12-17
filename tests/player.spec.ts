import { test, expect } from "@playwright/test";
import { reciters, byId } from "../data/reciters";
import { key } from "../lib/storage";
test("Ali Jaber queue, pause, lock and next appearance", async ({ page }) => {
  const seed = [
    "76",
    ...reciters.filter((r) => r.quick16 && r.id !== "76").map((r) => r.id),
  ];
  await page.addInitScript(
    ({ key, seed }) => {
      if (!localStorage.getItem(key))
        localStorage.setItem(
          key,
          JSON.stringify({
            g: { seed, wins: [], date: Date.now(), owner: null },
          }),
        );
      Object.defineProperty(HTMLMediaElement.prototype, "readyState", {
        get() {
          return 4;
        },
      });
      Object.defineProperty(HTMLMediaElement.prototype, "currentTime", {
        get() {
          return Number(this.dataset.time || 0);
        },
        set(t) {
          this.dataset.time = String(t);
        },
      });
      Object.defineProperty(HTMLMediaElement.prototype, "duration", {
        get() {
          return 10;
        },
      });
      HTMLMediaElement.prototype.play = async function () {
        this.dispatchEvent(new Event("playing"));
      };
      HTMLMediaElement.prototype.pause = function () {
        this.dispatchEvent(new Event("pause"));
      };
    },
    { key, seed },
  );
  await page.route("https://**", () => {});
  await page.goto("/");
  await page.locator("nav button").first().click();
  const player = page.locator("audio").first();
  const listen = page.locator(".listen").first();
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText(
    /youtube|mp3quran|everyayah|يوتيوب/i,
  );
  await listen.click();
  await expect(player).toHaveAttribute("src", /006162.mp3$/);
  await listen.click();
  await expect(listen).toContainText("متابعة");
  expect(
    await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k)!).totals.seconds,
      key,
    ),
  ).toBe(0);
  await listen.click();
  await player.evaluate((a) => {
    (a as HTMLAudioElement).currentTime = 5;
    a.dispatchEvent(new Event("timeupdate"));
  });
  await expect
    .poll(() =>
      page.evaluate(
        (k) => JSON.parse(localStorage.getItem(k)!).totals.seconds,
        key,
      ),
    )
    .toBe(5);
  await player.evaluate((a) => {
    (a as HTMLAudioElement).currentTime = 11.546;
    a.dispatchEvent(new Event("timeupdate"));
    (a as HTMLAudioElement).currentTime = 0;
  });
  await player.dispatchEvent("ended");
  await expect(player).toHaveAttribute("src", /006163.mp3$/);
  await player.evaluate((a) => {
    (a as HTMLAudioElement).currentTime = 9.195;
  });
  await player.dispatchEvent("ended");
  await expect(listen).toContainText("تم الاستماع");
  await expect(page.locator(".vote").first()).toBeDisabled();
  await expect
    .poll(() =>
      page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).totals, key),
    )
    .toMatchObject({
      ayat: 2,
      letters: expect.closeTo(71),
      seconds: expect.closeTo(20.741),
    });
  await page.evaluate(
    ({ key, seed }) => {
      const g = {
        seed,
        wins: seed.filter((_, i) => i % 2 === 0),
        date: Date.now(),
        owner: null,
      };
      localStorage.setItem(
        key,
        JSON.stringify({ ...JSON.parse(localStorage.getItem(key)!), g }),
      );
    },
    { key, seed },
  );
  await page.reload();
  await page.locator("nav button").nth(2).click();
  await expect(page.locator(".listeningTotal")).toContainText("710");
  await page.locator("nav button").first().click();
  await expect(page.locator(".passage").first()).toContainText(
    byId["76"].clips[1].title_ar,
  );
  await listen.click();
  await expect(player).toHaveAttribute("src", /014040.mp3$/);
});
