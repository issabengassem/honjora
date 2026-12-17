"use client";
import { useEffect, useState } from "react";
import { Sun, Moon, Globe, AudioLines, Shuffle } from "lucide-react";
import { Context, Page } from "../lib/state";
import { Game, T, draw } from "../lib/game";
import { Tree, Champion } from "../components/Results";
import { empty, record } from "../lib/listening";
import { Library } from "../components/Library";
import { Stats } from "../components/Stats";
import { restore, key } from "../lib/storage";
import { Match } from "../components/Match";
import { current } from "../lib/game";
import { Home } from "../components/Home";
export default function App() {
  const [page, setPage] = useState<Page>("home"),
    [en, lang] = useState(false),
    [light, theme] = useState(false),
    [g, set] = useState<Game | null>(null),
    [history, save] = useState<Game[]>([]);
  const [totals, setTotals] = useState(empty);
  function heard(
    id: string,
    clip: import("../data/reciters").Clip,
    verses: number[],
    seconds: number,
  ) {
    set((game) =>
      game
        ? {
            ...game,
            listening: record(game.listening, id, clip, verses, seconds),
          }
        : game,
    );
    setTotals((old) => record(old, id, clip, verses, seconds));
  }
  const [ready, init] = useState(false),
    [failed, fail] = useState(false);
  useEffect(() => {
    try {
      const s = restore();
      set(s.g);
      setTotals(s.totals ?? empty);
      save(s.history);
      theme(s.light);
      lang(s.en);
    } catch {
      fail(true);
    }
    init(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(
          key,
          JSON.stringify({ g, history, en, light, totals }),
        );
      } catch {
        fail(true);
      }
  }, [ready, g, history, en, light, totals]);
  const t: T = (a, b) => (en ? b : a);
  function go(p: Page) {
    window.dispatchEvent(new Event("stop-clips"));
    setPage(p);
    window.scrollTo(0, 0);
  }
  function start(size: number) {
    set(draw(size));
    go("draw");
  }
  function vote(id: string) {
    if (g && current(g)?.pair.includes(id)) {
      const next = { ...g, wins: [...g.wins, id] };
      set(next);
      go("advance");
      if (!current(next)) save((old) => [next, ...old]);
    }
  }
  useEffect(() => {
    document.documentElement.dir = en ? "ltr" : "rtl";
    document.documentElement.lang = en ? "en" : "ar";
  }, [en]);
  useEffect(() => {
    if (page === "draw" || page === "advance") {
      const timer = setTimeout(
        () => go(page === "draw" ? "tree" : "play"),
        page === "draw" ? 500 : 1800,
      );
      return () => clearTimeout(timer);
    }
  }, [page]);
  return (
    <Context.Provider
      value={{ t, en, g, start, go, vote, history, totals, heard }}
    >
      <div inert={!ready} className={light ? "site light" : "site"}>
        <header>
          <div className="wrap bar">
            <button className="logo" onClick={() => go("home")}>
              <AudioLines />
              حنجرة
            </button>
            <nav>
              {(["home", "tree", "stats", "listen"] as Page[]).map((p, i) => (
                <button
                  key={p}
                  aria-current={
                    page === p || (i === 0 && page === "play")
                      ? "page"
                      : undefined
                  }
                  onClick={() => go(i === 0 && g ? "play" : p)}
                >
                  {
                    [
                      t("العب", "Play"),
                      t("البطولة", "Bracket"),
                      t("الإحصائيات", "Stats"),
                      t("استمع", "Listen"),
                    ][i]
                  }
                </button>
              ))}
              <button
                onClick={() => {
                  go("home");
                  requestAnimationFrame(() =>
                    document.getElementById("about")?.scrollIntoView(),
                  );
                }}
              >
                {t("عن الموقع", "About")}
              </button>
            </nav>
            <div className="tools">
              <button
                aria-label={t("تبديل المظهر", "Toggle theme")}
                onClick={() => theme(!light)}
              >
                {light ? <Moon /> : <Sun />}
              </button>
              <button onClick={() => lang(!en)}>
                <Globe />
                {t("EN", "عربي")}
              </button>
            </div>
          </div>
        </header>
        {failed && (
          <p role="alert" className="text-center">
            {t("التخزين المحلي غير متاح", "Local storage unavailable")}
          </p>
        )}
        <main>
          {page === "home" ? (
            <Home />
          ) : page === "draw" ? (
            <div className="center" role="status">
              <Shuffle className="mx-auto animate-pulse" />
              <h2>{t("جارٍ إجراء القرعة…", "Drawing reciters…")}</h2>
            </div>
          ) : page === "tree" || page === "advance" ? (
            <Tree advancing={page === "advance"} />
          ) : page === "listen" ? (
            <Library />
          ) : page === "play" && g ? (
            current(g) ? (
              <Match key={g.wins.length} />
            ) : (
              <Champion />
            )
          ) : (
            <Stats />
          )}
        </main>
        <footer>
          حنجرة ·{" "}
          {t("أيّ صوتٍ يمسّ قلبك أكثر؟", "Which voice moves your heart most?")}
        </footer>
      </div>
    </Context.Provider>
  );
}
