import { test, expect } from "@playwright/test";
import { reciters, byId } from "../data/reciters";
import { draw, current, entry } from "../lib/game";
test("four distinct timed passages per reciter", () => {
  expect(reciters).toHaveLength(44);
  for (const r of reciters) {
    expect(new Set(r.clips.map((c) => c.surah)).size).toBe(4);
    for (const c of r.clips) {
      expect(c.title_ar).not.toContain("undefined");
      expect(c.duration_seconds).toBeGreaterThanOrEqual(20);
      expect(c.duration_seconds).toBeLessThanOrEqual(60);
      if (c.source_type === "everyayah") {
        const [a, b = a] = c.ayah_range.split("–").map(Number);
        expect(c.audio_urls.length).toBe(b - a + 1);
      }
    }
  }
});
test("seeding and progression", () => {
  for (const n of [16, 32])
    for (let i = 0; i < 100; i++) {
      const g = draw(n);
      expect(new Set(g.seed).size).toBe(n);
      expect(
        g.seed.filter((id) => entry(g, id).clip.ayah_range === "255").length,
      ).toBeLessThanOrEqual(5);
      const counts: Record<string, number> = {};
      while (current(g)) {
        for (const id of current(g)!.pair) {
          const c = entry(g, id).clip,
            k = c.surah + ":" + c.ayah_range;
          const round = g.wins.filter((x) => x === id).length;
          if (round < 4) expect(c).toBe(byId[id].clips[round]);
          else expect(byId[id].clips).toContain(c);
          counts[k] = (counts[k] || 0) + 1;
        }
        g.wins.push(current(g)!.pair[i % 2]);
      }
      expect(Math.max(...Object.values(counts))).toBeLessThanOrEqual(5);
      expect(g.wins.length).toBe(n - 1);
    }
});
// Simulate media progression, including each queued ayah and timed end.
// No app-level completion flags are changed by this fixture.
async function playback(page: import("@playwright/test").Page) {
  const lengths = reciters.flatMap((r) =>
    r.clips.flatMap((c) =>
      "audio_urls" in c
        ? c.audio_urls.map((url) => ({
            url,
            start: 0,
            end: c.duration_seconds / c.audio_urls.length,
          }))
        : [{ url: c.surah_url, start: c.start_seconds, end: c.end_seconds }],
    ),
  );
  await page.addInitScript((lengths) => {
    const proto = HTMLMediaElement.prototype;
    const clocks = new WeakMap<
      HTMLMediaElement,
      { time: number; end: number; timer?: number }
    >();
    Object.defineProperties(proto, {
      src: {
        set(this: HTMLMediaElement, url: string) {
          const start = Number(url.split("#t=")[1] || 0);
          const timing = lengths.find(
            (l) => l.url === url.split("#")[0] && l.start === start,
          )!;
          clocks.set(this, { time: start, end: timing.end });
        },
      },
      readyState: {
        get() {
          return 4;
        },
      },
      currentTime: {
        get() {
          return clocks.get(this)?.time ?? 0;
        },
      },
      duration: {
        get() {
          return clocks.get(this)?.end ?? 0;
        },
      },
    });
    proto.play = async function () {
      const clock = clocks.get(this)!;
      this.dispatchEvent(new Event("playing"));
      clock.timer = window.setTimeout(() => {
        clock.time = clock.end;
        this.dispatchEvent(new Event("timeupdate"));
        this.dispatchEvent(new Event("ended"));
      }, 25);
    };
    proto.pause = function () {
      clearTimeout(clocks.get(this)?.timer);
    };
  }, lengths);
}
test("listen and keyboard", async ({ page }) => {
  await playback(page);
  await page.goto("/");
  await page.locator(".primary").click();
  await expect(page.locator(".gameNode")).toHaveCount(15);
  await page.locator(".cup").click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator(".now").click();
  const buttons = page.locator(".listen"),
    vote = page.locator(".vote").first();
  await expect(vote).toBeDisabled();
  await buttons.first().click();
  await expect(vote).toBeDisabled();
  await expect(buttons.first()).toContainText("✓");
  await buttons.last().click();
  await expect(vote).toBeEnabled();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".chosen")).toBeVisible();
  await expect(page.locator(".match")).toContainText("2 / 15");
});
for (const size of [16, 32])
  test("finish " + size, async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    if (size === 32) await page.setViewportSize({ width: 375, height: 820 });
    await playback(page);
    await page.goto("/");
    if (size === 32) {
      await page.locator(".tools button").last().click();
      await page.locator(".modes button").last().click();
    }
    await page.locator(".primary").click();
    await expect(page.locator(".gameNode")).toHaveCount(
      size === 32 ? 16 : size - 1,
    );
    await page.locator(".now").click();
    for (let i = 0; i < size - 1; i++) {
      await expect(page.locator(".match")).toContainText(
        i + 1 + " / " + (size - 1),
      );
      if (i === 1) {
        await page.locator(".match .link").click();
        await expect(page.locator(".advanced")).toHaveCount(1);
        await page.locator(".primary").click();
      }
      await page.locator(".listen").first().click();
      await expect(page.locator(".listen").first()).toContainText("✓");
      await page.locator(".listen").last().click();
      await page
        .locator(".vote")
        .nth(i % 2)
        .click();
      await expect(page.locator(".justWon")).toBeVisible();
      await page.locator(".mapPage .primary").click();
    }
    await expect(page.locator(".result .listeningTotal .hint")).toBeVisible();
    await expect(page.locator(".result .row")).toHaveCount(Math.log2(size));
    await page.locator(".result .secondary").first().click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
      await page.locator(".result h3").innerText(),
    );
    const pending = page.waitForEvent("download");
    await page.locator(".result .secondary").last().click();
    expect((await pending).suggestedFilename()).toBe("Honjora.png");
    await page.reload();
    await page.locator("nav button").nth(2).click();
    await expect(page.locator("tbody tr")).toHaveCount(44);
    await expect(
      page.locator("tbody tr").first().locator("td").last(),
    ).toHaveText("1");
    await page.locator("nav button").first().click();
    await page.locator(".result .primary").click();
    await page.locator(".now").click();
    await expect(page.locator(".match")).toContainText("1 / " + (size - 1));
  });
