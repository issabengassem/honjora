import { reciters, byId } from "../data/reciters";
export type Game = {
  seed: string[];
  wins: string[];
  date: number;
  listening?: import("./listening").Listening;
  owner: string | null;
};
function shuffle<T>(a: T[]) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function draw(size: number): Game {
  const pool =
    size === 16
      ? reciters.filter((r) => r.quick16)
      : Object.entries({
          classic: 6,
          haramain: 7,
          contemporary: 10,
          reserve: 9,
        }).flatMap(([era, n]) =>
          shuffle(reciters.filter((r) => r.era === era)).slice(0, n),
        );
  return {
    seed: shuffle(pool.map((r) => r.id)),
    wins: [],
    date: Date.now(),
    owner: null,
  };
}
export function rounds(g: Game) {
  let rows = [],
    ids = g.seed,
    offset = 0;
  for (let n = ids.length; n >= 2; n /= 2) {
    const winners = g.wins.slice(offset, offset + n / 2);
    rows.push({ n, ids, winners, offset });
    offset += n / 2;
    ids = winners;
  }
  return rows;
}
export function current(g: Game) {
  const row = rounds(g).find((r) => r.winners.length < r.n / 2);
  if (!row) return null;
  const i = row.winners.length * 2;
  return { n: row.n, pair: row.ids.slice(i, i + 2) };
}
export function entry(g: Game, id: string) {
  const r = byId[id];
  // A win earns exactly one new appearance. Derive the index from saved
  // outcomes so returning from the bracket never advances the playlist.
  const played = g.wins.filter((winner) => winner === id).length;
  if (played < r.clips.length) return { ...r, clip: r.clips[played] };
  // Only a 32-reader finalist can wrap. Keep the tournament-wide limit
  // even when both finalists have the same opening passage.
  const used = new Map<string, number>(),
    appearances = new Map<string, number>();
  for (const reader of [...g.seed, ...g.wins]) {
    const playlist = byId[reader].clips;
    const index = appearances.get(reader) ?? 0;
    const clip =
      playlist[index] ??
      playlist.find((c) => (used.get(c.surah + ":" + c.ayah_range) ?? 0) < 5) ??
      playlist[0];
    if (reader === id && index === played) return { ...r, clip };
    const key = clip.surah + ":" + clip.ayah_range;
    used.set(key, (used.get(key) ?? 0) + 1);
    appearances.set(reader, index + 1);
  }
  return { ...r, clip: r.clips[0] };
}
export type T = (ar: string, en: string) => string;
export function label(n: number, t: T) {
  return n === 2
    ? t("النهائي", "Final")
    : n === 4
      ? t("نصف النهائي", "Semi-finals")
      : n === 8
        ? t("ربع النهائي", "Quarter-finals")
        : t("دور الـ", "Round of ") + n;
}
