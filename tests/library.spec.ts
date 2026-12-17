import { test, expect } from "@playwright/test";
import { reciters } from "../data/reciters";
import { key } from "../lib/storage";
import { audioSource } from "../components/Library";
import verified from "../verification/library.json";
import catalog from "../data/catalog.json";
test("full chapter catalog covers each reader", () => {
  const approved = new Set(
    verified
      .filter((row) => row.decoded && row.status === 206 && row.seconds > 0)
      .map((row) => row.url),
  );
  expect(Object.values(catalog).reduce((a, c) => a + c.numbers.length, 0)).toBe(
    approved.size,
  );
  for (const r of reciters) {
    const chapters = catalog[r.id as keyof typeof catalog].numbers;
    expect(chapters.length).toBeGreaterThan(0);
    if (
      chapters.some(
        (n) => n < 1 || n > 114 || !approved.has(audioSource(r.id, n)),
      )
    )
      throw Error(r.name_en);
  }
});
test("favourites, bilingual search, seek, speed, repeat and skip", async ({
  page,
}) => {
  const seed = reciters.filter((r) => r.quick16).map((r) => r.id);
  await page.addInitScript(
    ({ key, seed }) => {
      const wins = seed.filter((_, i) => !(i % 2));
      wins.push(seed[0]);
      localStorage.setItem(
        key,
        JSON.stringify({
          g: { seed, wins, owner: null, date: Date.now() },
          totals: { ayat: 1, letters: 19, seconds: 2, plays: { "53:55": 2 } },
        }),
      );
      const proto = HTMLMediaElement.prototype;
      Object.defineProperty(proto, "duration", {
        get() {
          return 120;
        },
      });
      Object.defineProperty(proto, "paused", {
        get() {
          return this.dataset.running !== "yes";
        },
      });
      proto.play = async function () {
        this.dataset.running = "yes";
        this.dispatchEvent(new Event("durationchange"));
        this.dispatchEvent(new Event("playing"));
      };
      proto.pause = function () {
        this.dataset.running = "no";
        this.dispatchEvent(new Event("pause"));
      };
    },
    { key, seed },
  );
  await page.route("https://**", () => {});
  await page.goto("/");
  await page.locator("nav button").nth(3).click();
  await expect(page.locator(".readerName")).toHaveCount(5);
  await expect(page.locator(".favouriteTracks").first()).toContainText(
    "الرحمن",
  );
  await expect(page.locator(".browseReader")).toHaveCount(44);
  await page.getByRole("searchbox").fill("Jaber");
  await page.locator(".browseReader").click();
  await page.getByRole("searchbox").fill("٦");
  await page.locator(".chapter").click();
  const player = page.locator("audio");
  await expect(player).toHaveAttribute("src", /006.mp3$/);
  const listened = () =>
    page.evaluate(
      () =>
        JSON.parse(localStorage.getItem("honjora.library.seconds.v2") || "{}")[
          "76:6"
        ] ?? 0,
    );
  expect(await listened()).toBe(0);
  await player.evaluate((a) => {
    (a as HTMLAudioElement).currentTime = 4;
    a.dispatchEvent(new Event("timeupdate"));
  });
  await expect.poll(listened).toBe(4);
  await page.getByRole("slider").fill("30");
  expect(await listened()).toBe(4);
  expect(
    await player.evaluate((a) => (a as HTMLAudioElement).currentTime),
  ).toBe(30);
  await page.locator("select").selectOption("1.5");
  expect(
    await player.evaluate((a) => (a as HTMLAudioElement).playbackRate),
  ).toBe(1.5);
  const controls = page.locator(".transport button");
  await controls.nth(2).click();
  await expect(controls.nth(2)).toHaveAttribute("aria-label", "تشغيل");
  await controls.nth(2).click();
  await controls.nth(0).click();
  await player.dispatchEvent("ended");
  await expect(player).toHaveAttribute("src", /006.mp3$/);
  await controls.nth(3).click();
  await expect(player).toHaveAttribute("src", /007.mp3$/);
  await controls.nth(1).click();
  await expect(player).toHaveAttribute("src", /006.mp3$/);
  await page.getByRole("searchbox").fill("البقرة");
  await expect(page.locator(".chapter")).toHaveCount(1);
});
