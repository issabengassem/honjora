import { createContext, useContext } from "react";
import type { Game, T } from "./game";
export type Page =
  "home" | "draw" | "advance" | "play" | "tree" | "stats" | "listen";
type State = {
  t: T;
  en: boolean;
  g: Game | null;
  start: (size: number) => void;
  go: (page: Page) => void;
  vote: (id: string) => void;
  totals: import("./listening").Listening;
  heard: (
    id: string,
    clip: import("../data/reciters").Clip,
    verses: number[],
    seconds: number,
  ) => void;
  history: Game[];
};
export const Context = createContext<State>(null!);
export const useApp = () => useContext(Context);
