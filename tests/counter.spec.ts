import { test, expect } from "@playwright/test";
import { reached, record } from "../lib/listening";
import { reciters, byId } from "../data/reciters";
import { current, draw } from "../lib/game";
import { key } from "../lib/storage";
test("176 verse ranges and timed boundaries", () => {
  let tested = 0;
  for (const r of reciters)
    for (const c of r.clips) {
      const [a, b = a] = c.ayah_range.split("–").map(Number);
      const expected = Array.from({ length: b - a + 1 }, (_, i) => a + i);
      const observed =
        c.source_type === "everyayah"
          ? c.audio_urls.flatMap((_, i) => reached(r.id, c, i, 0))
          : reached(
              r.id,
              c,
              0,
              c.source_type === "mp3quran" ? c.end_seconds : c.duration_seconds,
            );
      expect(observed).toEqual(expected);
      if (c.source_type === "mp3quran")
        expect(reached(r.id, c, 0, c.start_seconds)).toEqual([a]);
      tested++;
    }
  expect(tested).toBe(176);
});
test("champion and lifetime show the same recitation reference", async ({
  page,
}) => {
  const g = draw(16);
  while (current(g)) g.wins.push(current(g)!.pair[0]);
  g.listening = record(
    undefined,
    "76",
    byId["76"].clips[0],
    [162, 163],
    byId["76"].clips[0].duration_seconds,
  );
  await page.addInitScript(
    ({ key, g }) =>
      localStorage.setItem(
        key,
        JSON.stringify({ g, history: [g], totals: g.listening }),
      ),
    { key, g },
  );
  await page.goto("/");
  await page.locator("nav button").first().click();
  await expect(page.locator(".result .listeningTotal")).toContainText(
    "نحو 710 حسنة بإذن الله",
  );
  await page.locator("nav button").nth(2).click();
  await expect(page.locator(".stats .listeningTotal")).toContainText("2 آية");
  await expect(page.locator(".stats .listeningTotal")).toContainText("710");
});
test("letter counts and weighted credit exclude zero playback", () => {
  const c = byId["76"].clips[0];
  expect(c.letter_count).toBe(71);
  expect(record(undefined, "76", c, [162], 0).letters).toBe(0);
  expect(
    record(undefined, "76", c, [162], c.duration_seconds / 2).letters,
  ).toBe(35.5);
  for (const r of reciters)
    for (const clip of r.clips) expect(clip.letter_count).toBeGreaterThan(0);
});
