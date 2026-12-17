import data from "../data/listening.json";
import type { Clip } from "../data/reciters";
const { count, timings } = data;
export type Listening = {
  ayat: number;
  letters: number;
  seconds: number;
  plays: Record<string, number>;
};
export const empty: Listening = { ayat: 0, letters: 0, seconds: 0, plays: {} };
export function record(
  previous: Listening = empty,
  id: string,
  clip: Clip,
  verses: number[],
  seconds: number,
) {
  const old = Number.isFinite(previous.seconds) ? previous : empty;
  if (!(seconds > 0)) return old;
  const key = id + ":" + clip.surah;
  const elapsed = Math.min(seconds, clip.duration_seconds);
  return {
    ayat: old.ayat + verses.length,
    letters:
      old.letters + clip.letter_count * (elapsed / clip.duration_seconds),
    seconds: old.seconds + elapsed,
    plays: { ...old.plays, [key]: (old.plays[key] || 0) + elapsed },
  };
}
export function reached(id: string, c: Clip, index: number, time: number) {
  const [a, b = a] = c.ayah_range.split("–").map(Number);
  if (c.source_type === "everyayah") return [a + index];
  let starts: number[];
  if (c.source_type === "mp3quran")
    starts = (timings as Record<string, number[]>)[id + "_" + c.surah];
  else {
    const weights = count[c.surah - 1].slice(a - 1, b),
      total = weights.reduce((x, y) => x + y);
    let before = 0;
    starts = weights.map((w) => {
      const at = (before * c.duration_seconds) / total;
      before += w;
      return at;
    });
  }
  return starts.flatMap((at, i) => (time + 0.01 >= at ? [a + i] : []));
}
