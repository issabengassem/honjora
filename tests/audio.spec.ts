import { test, expect } from "@playwright/test";
import { reciters } from "../data/reciters";
test.skip(!process.env.CHECK_AUDIO, "Opt in to third-party streams");
test.describe.configure({ mode: "parallel" });
for (const r of reciters)
  for (const clip of r.clips) {
    test(
      r.name_en + " " + clip.surah + ":" + clip.ayah_range,
      async ({ page }) => {
        test.setTimeout(300000);
        const sources =
          "audio_urls" in clip ? clip.audio_urls : [clip.surah_url];
        const start = "start_seconds" in clip ? clip.start_seconds : 0;
        let duration = 0;
        for (const url of sources) {
          const timing = await page.evaluate(
            ({ url, start }) =>
              new Promise<number[]>((resolve, reject) => {
                const a = new Audio();
                a.muted = true;
                document.body.appendChild(a);
                const timeout = setTimeout(
                  () => reject(new Error("Timed out " + url)),
                  90000,
                );
                a.onerror = () =>
                  reject(new Error(url + " " + a.error?.message));
                a.onplaying = () => {
                  clearTimeout(timeout);
                  resolve([a.currentTime, a.duration]);
                  a.pause();
                  a.removeAttribute("src");
                  a.load();
                  a.remove();
                };
                a.src = url + "#t=" + start;
                a.play().catch(reject);
              }),
            { url, start },
          );
          expect(Math.abs(timing[0] - start)).toBeLessThan(1);
          expect(timing[1]).toBeGreaterThan(0);
          duration += timing[1];
        }
        if ("end_seconds" in clip)
          expect(duration + 0.5).toBeGreaterThanOrEqual(clip.end_seconds);
        else expect(Math.abs(duration - clip.duration_seconds)).toBeLessThan(1);
      },
    );
  }

test("live voting gate", async ({ page }) => {
  test.setTimeout(240000);
  const seed = ["76", ...reciters.filter(r => r.quick16 && r.id !== "76").map(r => r.id)];
  await page.addInitScript(seed => {
    localStorage.setItem("honjora.v1", JSON.stringify({
      g: { seed, wins: [], date: Date.now(), owner: null }
    }));
  }, seed);
  page.on("response", res => {
    if (res.url().includes(".mp3")) console.log(res.status(), res.url());
  });
  await page.goto("/");
  await page.locator("nav button").first().click();
  const vote = page.locator(".vote").first();
  for (const i of [0, 1]) {
    const listen = page.locator(".listen").nth(i);
    await expect(vote).toBeDisabled();
    await listen.click();
    await expect(listen).toContainText("✓", { timeout: 110000 });
    console.log("completed", i + 1, "can vote", await vote.isEnabled());
  }
  await expect(vote).toBeEnabled();
});
