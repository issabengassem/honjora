import { byId } from "../data/reciters";
import { Game, current } from "./game";
export const key = "honjora.v1";
function valid(g: Game) {
  if (
    !g ||
    !Array.isArray(g.seed) ||
    ![16, 32].includes(g.seed.length) ||
    new Set(g.seed).size !== g.seed.length ||
    !g.seed.every((id) => Object.hasOwn(byId, id)) ||
    !Array.isArray(g.wins) ||
    !Number.isFinite(g.date)
  )
    return false;
  return g.wins.every((id, i) =>
    current({ ...g, wins: g.wins.slice(0, i) })?.pair.includes(id),
  );
}
export function restore() {
  const s = JSON.parse(localStorage.getItem(key) || "{}");
  return {
    g: valid(s?.g) ? s.g : null,
    history: Array.isArray(s?.history)
      ? s.history.filter((g: Game) => valid(g) && !current(g))
      : [],
    totals:
      s?.totals?.plays &&
      Number.isFinite(s.totals.seconds) &&
      Number.isFinite(s.totals.ayat) &&
      Number.isFinite(s.totals.letters)
        ? s.totals
        : undefined,
    en: s?.en === true,
    light: s?.light === true,
  };
}
