import { ListeningTotal } from "./ListeningTotal";
import { imageResult } from "../lib/share";
import { useState, useRef, useEffect } from "react";
import { Trophy, Copy, RotateCcw } from "lucide-react";
import { label, rounds, current } from "../lib/game";
import { useApp } from "../lib/state";
import { byId } from "../data/reciters";
function useName() {
  const { t } = useApp();
  return (id: string) =>
    id
      ? t(byId[id].name_ar, byId[id].name_en)
      : t("بانتظار التأهل", "To be decided");
}
function Progress() {
  const { g, t } = useApp();
  const live = g && current(g);
  return g && live ? (
    <div className="journey">
      {label(live.n, t)} · {t("المباراة", "Match")}{" "}
      <bdi dir="ltr">
        {g.wins.length + 1} / {g.seed.length - 1}
      </bdi>{" "}
      · {g.seed.length - g.wins.length} {t("قارئًا", "remaining")}
    </div>
  ) : null;
}
export function Tree({ advancing = false }: { advancing?: boolean }) {
  const { g, t, go, en } = useApp(),
    name = useName();
  const [focus, inspect] = useState<number | null>(null);
  const [fit, setFit] = useState(true);
  const [scale, setScale] = useState(1);
  const [small, mobile] = useState(false);
  const [chosenRound, pickRound] = useState<number | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    function resize() {
      mobile(mq.matches);
    }
    resize();
    mq.addEventListener("change", resize);
    return () => mq.removeEventListener("change", resize);
  }, []);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = frame.current;
    if (!el || !g) return;
    function resize() {
      const board = el?.querySelector<HTMLElement>(".mapBoard");
      if (board && el) {
        const available =
          window.innerHeight -
          el.getBoundingClientRect().top -
          window.scrollY -
          10;
        setScale(
          Math.min(
            1,
            (el.clientWidth - 4) / board.offsetWidth,
            Math.max(150, available) / board.offsetHeight,
          ),
        );
      }
    }
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    window.addEventListener("resize", resize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [g, small]);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const target =
      frame.current?.querySelector(advancing ? ".justWon" : ".now") ??
      frame.current?.querySelector(".cup");
    if (!fit || small)
      target?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [advancing, fit, small]);
  useEffect(() => {
    if (focus !== null) dialog.current?.showModal();
  }, [focus]);
  if (!g)
    return (
      <div className="center">
        <h2>{t("مسار البطولة", "Tournament bracket")}</h2>
        <p>
          {t(
            "ابدأ بطولة لتظهر القرعة هنا.",
            "Start a tournament to see the draw here.",
          )}
        </p>
        <button className="primary mx-auto my-5" onClick={() => go("home")}>
          {t("العب", "Play")}
        </button>
      </div>
    );
  const rows = rounds(g),
    last = rows.length - 1,
    played = g.wins.length;
  const dx = 182,
    dy = 106,
    width = dx * (last * 2 + 1),
    height = (dy * g.seed.length) / 4 + 36;
  const nodes = rows.flatMap(({ n, ids, winners, offset }, level) =>
    Array.from({ length: n / 2 }, (_, i) => {
      const right = i >= n / 4 === en;
      const x =
        level === last
          ? width / 2
          : dx * ((right ? 2 * last - level : level) + 0.5);
      const y =
        level === last
          ? height / 2
          : 18 + dy * 2 ** level * ((i % (n / 4)) + 0.5);
      return {
        n,
        x,
        y,
        idx: offset + i,
        pair: [ids[i * 2], ids[i * 2 + 1]],
        winner: winners[i],
        target: offset + n / 2 + Math.floor(i / 2),
      };
    }),
  );
  const selected = focus === null ? null : nodes[focus];
  const latest = advancing ? played - 1 : -1;
  const activeLevel = rows.findIndex(
    (row) => row.n === nodes[Math.min(played, nodes.length - 1)].n,
  );
  const index =
    chosenRound ??
    (advancing
      ? rows.findIndex((row) => row.n === nodes[latest].n)
      : activeLevel);
  function turn(delta: number) {
    const next = index + delta;
    if (next < 0 || next > last) return;
    if (advancing) go("tree");
    pickRound(next);
  }
  function matchButton(node: (typeof nodes)[number]) {
    return (
      <button
        key={node.idx}
        aria-current={node.idx === played ? "step" : undefined}
        className={
          "node gameNode " +
          (node.idx === played ? "now " : "") +
          (node.idx === latest ? "justWon " : "") +
          (node.n === 2 ? "cup" : "")
        }
        style={small ? undefined : { left: node.x, top: node.y }}
        onClick={() => {
          if (node.idx === played) go("play");
          else {
            if (advancing) go("tree");
            inspect(node.idx);
          }
        }}
      >
        {node.n === 2 && <Trophy size={30} />}
        <small>
          {label(node.n, t)} · {node.idx + 1}
        </small>
        {node.pair.map((id, j) => (
          <span key={j} className={id && node.winner === id ? "advanced" : ""}>
            {name(id)}
            {id && node.winner === id ? " ✓" : ""}
          </span>
        ))}
      </button>
    );
  }
  return (
    <div className="center mapPage">
      <h2>{t("مسار البطولة", "Tournament bracket")}</h2>
      <Progress />
      {advancing && (
        <p role="status">
          {t("يتأهل ", "Advancing · ")}
          {name(g.wins[latest])}
        </p>
      )}
      <div className="flex items-center justify-center gap-4 my-3">
        {!small && !advancing && scale < 1 && (
          <button className="link" onClick={() => setFit(!fit)}>
            {fit ? t("تكبير", "Zoom in") : t("عرض الكل", "Fit tree")}
          </button>
        )}
        <button className="primary" onClick={() => go("play")}>
          {!current(g)
            ? t("عرض النتيجة", "View result")
            : advancing
              ? t("المباراة التالية", "Next match")
              : played
                ? t("متابعة البطولة", "Resume tournament")
                : t("المباراة الأولى", "First match")}
        </button>
      </div>
      {small ? (
        <div
          ref={frame}
          role="region"
          className="roundView"
          aria-label={t("جولات البطولة", "Tournament rounds")}
          onTouchStart={(e) => {
            const p = e.touches[0];
            touch.current =
              e.touches.length === 1 ? { x: p.clientX, y: p.clientY } : null;
          }}
          onTouchCancel={() => {
            touch.current = null;
          }}
          onTouchEnd={(e) => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const dx = e.changedTouches[0].clientX - start.x,
              dy = e.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5)
              turn(dx < 0 === en ? 1 : -1);
          }}
        >
          <div className="roundNav">
            <button
              className="secondary previousRound"
              disabled={index === 0}
              onClick={() => turn(-1)}
            >
              {t("السابق", "Previous")}
            </button>
            <div aria-live="polite">
              <strong>{label(rows[index].n, t)}</strong>
              <small dir="ltr">
                {index + 1} / {rows.length}
              </small>
            </div>
            <button
              className="secondary nextRound"
              disabled={index === last}
              onClick={() => turn(1)}
            >
              {t("التالي", "Next")}
            </button>
          </div>
          <div key={index} className="roundList">
            {nodes.filter((node) => node.n === rows[index].n).map(matchButton)}
          </div>
        </div>
      ) : (
        <div
          className={fit ? "mapFrame fitted" : "mapFrame"}
          ref={frame}
          tabIndex={0}
          role="region"
          aria-label={t("القرعة", "Draw")}
        >
          <div
            className="mapBoard"
            style={{ width, height, zoom: fit ? scale : 1 }}
          >
            <svg width={width} height={height} aria-hidden="true">
              {nodes.slice(0, -1).map((node) => {
                const end = nodes[node.target],
                  mid = (node.x + end.x) / 2;
                const d =
                  "M" +
                  node.x +
                  " " +
                  node.y +
                  " H" +
                  mid +
                  " V" +
                  end.y +
                  " H" +
                  end.x;
                return (
                  <g key={node.idx}>
                    <path
                      d={d}
                      fill="none"
                      stroke={node.winner ? "var(--gold)" : "var(--muted)"}
                      opacity={node.winner ? 0.8 : 0.35}
                    />
                    {latest === node.idx && (
                      <path className="trace" pathLength="1" d={d} />
                    )}
                  </g>
                );
              })}
            </svg>
            {nodes.map(matchButton)}
          </div>
        </div>
      )}
      <dialog
        ref={dialog}
        className="panel mapDialog"
        onClose={() => inspect(null)}
      >
        {selected && (
          <>
            <h3>
              {label(selected.n, t)} · {selected.idx + 1}
            </h3>
            {selected.pair.map((id, i) => (
              <p key={i}>{name(id)}</p>
            ))}
            <p className="hint">
              {selected.winner
                ? t("يتأهل ", "Advancing · ") + name(selected.winner)
                : t("بانتظار التأهل", "Awaiting qualification")}
            </p>
          </>
        )}
        <button
          className="secondary mx-auto"
          onClick={() => dialog.current?.close()}
        >
          {t("إغلاق", "Close")}
        </button>
      </dialog>
    </div>
  );
}
export function Champion() {
  const { g, t, en, start, go } = useApp(),
    name = useName(),
    [copy, set] = useState("");
  const id = g!.wins.at(-1)!;
  const path = rounds(g!).map(({ n, ids }) => [
    label(n, t),
    name(ids[ids.indexOf(id) ^ 1]),
  ]);
  const title = t("الصوت الأقرب إلى قلبي", "The voice closest to my heart");
  async function share() {
    const result =
      t("حنجرة", "Honjora") +
      " · " +
      title +
      " — " +
      name(id) +
      "\n" +
      path.map((a) => a.join(" · ")).join("\n");
    try {
      await navigator.clipboard.writeText(result);
      set(t("تم النسخ", "Copied"));
    } catch {
      set(result);
    }
  }
  return (
    <div className="center result">
      <Trophy className="mx-auto mb-4" size={54} />
      <h2>{title}</h2>
      <h3>{name(id)}</h3>
      <ListeningTotal value={g!.listening} />
      <p>{t("مسار التأهّل مع القرّاء", "Path through the draw")}</p>
      <div className="panel my-5">
        {path.map(([round, other]) => (
          <div className="row" key={round}>
            <small>{round}</small>
            {other}
          </div>
        ))}
      </div>
      <div className="flex justify-center flex-wrap gap-3">
        <button className="secondary" onClick={share}>
          <Copy />
          {t("نسخ النتيجة", "Copy result")}
        </button>
        <button
          className="secondary"
          onClick={() => imageResult(name(id), path, en)}
        >
          {t("حفظ صورة", "Save image")}
        </button>
        <button className="primary" onClick={() => start(g!.seed.length)}>
          <RotateCcw />
          {t("العب مرة أخرى", "Play again")}
        </button>
      </div>
      <pre role="status" className="whitespace-pre-wrap my-4">
        {copy}
      </pre>
      <button className="link mx-auto" onClick={() => go("home")}>
        {t("تغيير الوضع", "Change mode")}
      </button>
    </div>
  );
}
