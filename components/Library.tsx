import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Repeat1,
  SkipForward,
  SkipBack,
  ChevronRight,
  LoaderCircle,
} from "lucide-react";
import { useApp } from "../lib/state";
import { reciters, byId } from "../data/reciters";
import names from "../data/chapters.json";
import catalog from "../data/catalog.json";
import { current } from "../lib/game";

const library: Record<string, { base: string; numbers: number[] }> = catalog;
function norm(q: string) {
  return q
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\p{M}\sـ'-]/gu, "")
    .replace(/[٠-٩]/g, (n) => String(n.charCodeAt(0) - 1632));
}
export function audioSource(id: string, n: number) {
  const base = library[id].base;
  if (base) return base + String(n).padStart(3, "0") + ".mp3";
  const c = byId[id].clips.find((c) => c.surah === n);
  return c && "audio_urls" in c ? c.audio_urls[0] : "";
}
const storage = "honjora.library.seconds.v2";
function clock(sec: number) {
  const s = Math.floor(sec || 0);
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
export function Library() {
  const { t, en, history, g, totals } = useApp();
  const [reader, setReader] = useState(""),
    [query, search] = useState(""),
    [filter, find] = useState(""),
    [track, setTrack] = useState(0);
  const [playing, setPlaying] = useState(false),
    [busy, loading] = useState(false),
    [error, fail] = useState(false),
    [speed, rate] = useState(1),
    [repeat, loop] = useState(false),
    [position, seek] = useState(0),
    [length, duration] = useState(0);
  const [listens, remember] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem(storage) || "{}") || {};
    } catch {
      return {};
    }
  });
  const audio = useRef<HTMLAudioElement>(null),
    cursor = useRef<number | null>(null),
    activeKey = useRef(""),
    saved = useRef(listens);
  const playlist = library[reader]?.numbers ?? [];
  const name = (id: string) => t(byId[id].name_ar, byId[id].name_en);
  const chapter = (n: number) => names[n - 1][en ? 1 : 0];
  const scores: Record<string, number> = {};
  for (const game of g && current(g) ? [...history, g] : history)
    for (const id of game.wins) scores[id] = (scores[id] || 0) + 1;
  const favourites = Object.keys(scores)
    .sort((a, b) => scores[b] - scores[a])
    .slice(0, 5);
  function hits(id: string, n: number) {
    const k = id + ":" + n;
    return (listens[k] || 0) + (totals.plays[k] || 0);
  }
  function onPlay() {
    loading(false);
    setPlaying(true);
    cursor.current = audio.current!.currentTime;
  }
  function sample(a: HTMLAudioElement, stop = false) {
    const from = cursor.current;
    if (from === null) return;
    const to = a.currentTime;
    cursor.current = stop || a.seeking ? null : to;
    const k = activeKey.current;
    if (!k || a.seeking || a.muted || a.volume === 0 || !(to > from)) return;
    const next = {
      ...saved.current,
      [k]: (saved.current[k] || 0) + (to - from),
    };
    saved.current = next;
    remember(next);
    try {
      localStorage.setItem(storage, JSON.stringify(next));
    } catch {}
  }
  function problem() {
    cursor.current = null;
    fail(true);
    loading(false);
    setPlaying(false);
  }
  function play() {
    const a = audio.current!;
    loading(true);
    fail(false);
    a.playbackRate = speed;
    a.play().catch((e) => {
      if (e.name !== "AbortError") problem();
    });
  }
  function select(id: string, n: number) {
    const a = audio.current!;
    sample(a, true);
    a.pause();
    activeKey.current = id + ":" + n;
    seek(0);
    duration(0);
    setPlaying(false);
    setReader(id);
    setTrack(n);
    a.src = audioSource(id, n);
    play();
  }
  function toggle() {
    const a = audio.current!;
    if (error) return select(reader, track);
    if (!a.paused) {
      a.pause();
      loading(false);
      return;
    }
    play();
  }
  function step(i: number) {
    const index =
      (playlist.indexOf(track) + i + playlist.length) % playlist.length;
    select(reader, playlist[index]);
  }
  function open(id: string) {
    if (audio.current) sample(audio.current, true);
    activeKey.current = "";
    audio.current?.pause();
    audio.current?.removeAttribute("src");
    setTrack(0);
    setReader(id);
    find("");
    fail(false);
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    const a = audio.current!;
    function flush() {
      sample(a, true);
    }
    window.addEventListener("pagehide", flush);
    window.addEventListener("stop-clips", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      window.removeEventListener("stop-clips", flush);
      a.pause();
      a.removeAttribute("src");
      a.load();
    };
  }, []);
  const visible = reciters.filter(
    (r) =>
      norm(r.name_ar).includes(norm(query)) ||
      norm(r.name_en).includes(norm(query)),
  );
  const numbers = playlist.filter(
    (n) =>
      !norm(filter) ||
      String(n) === norm(filter) ||
      names[n - 1].some((v) => norm(v).includes(norm(filter))),
  );
  const empty = <p>{t("لا توجد نتائج", "No matches")}</p>;
  return (
    <div className="center library">
      <audio
        ref={audio}
        onPlaying={onPlay}
        onWaiting={(e) => {
          sample(e.currentTarget, true);
          loading(true);
        }}
        onSeeking={() => {
          cursor.current = null;
        }}
        onSeeked={(e) => {
          if (!e.currentTarget.paused)
            cursor.current = e.currentTarget.currentTime;
        }}
        onPause={(e) => {
          if (e.currentTarget.paused) {
            sample(e.currentTarget, true);
            setPlaying(false);
          }
        }}
        onError={problem}
        onTimeUpdate={(e) => {
          sample(e.currentTarget);
          seek(e.currentTarget.currentTime);
        }}
        onDurationChange={(e) => {
          if (Number.isFinite(e.currentTarget.duration))
            duration(e.currentTarget.duration);
        }}
        onEnded={() => {
          if (repeat) {
            cursor.current = null;
            audio.current!.currentTime = 0;
            play();
          } else if (track !== playlist.at(-1)) step(1);
        }}
      />
      {!reader ? (
        <>
          <h2>{t("قرّاؤك المفضلون", "Your favourite reciters")}</h2>
          {!favourites.length ? (
            <p>
              {t(
                "ستظهر هنا أكثر الأصوات التي اخترتها في البطولة.",
                "Your tournament choices will appear here.",
              )}
            </p>
          ) : (
            <div className="libraryGrid">
              {favourites.map((id) => (
                <article className="panel" key={id}>
                  <button className="readerName" onClick={() => open(id)}>
                    {name(id)}
                  </button>
                  <small>
                    {scores[id]} {t("اختيارات", "choices")}
                  </small>
                  <div className="favouriteTracks">
                    {library[id].numbers
                      .filter((n) => hits(id, n) >= 1)
                      .sort((a, b) => hits(id, b) - hits(id, a))
                      .slice(0, 3)
                      .map((n) => (
                        <button
                          key={n}
                          onClick={() => {
                            find("");
                            select(id, n);
                            window.scrollTo(0, 0);
                          }}
                        >
                          <Play size={14} />
                          {chapter(n)} ·{" "}
                          <bdi dir="ltr">{clock(hits(id, n))}</bdi>
                        </button>
                      ))}
                  </div>
                </article>
              ))}
            </div>
          )}
          <h2 className="mt-10">{t("جميع القرّاء", "All reciters")}</h2>
          <input
            type="search"
            aria-label={t("ابحث عن قارئ", "Search reciters")}
            placeholder={t("ابحث عن قارئ", "Search reciters")}
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          {!visible.length && empty}
          <div className="libraryGrid">
            {visible.map((r) => (
              <button
                key={r.id}
                className="secondary browseReader"
                onClick={() => open(r.id)}
              >
                {name(r.id)}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <button className="link" onClick={() => open("")}>
            <ChevronRight className={en ? "rotate-180" : ""} />
            {t("جميع القرّاء", "All reciters")}
          </button>
          <h2>{name(reader)}</h2>
          {track > 0 && (
            <div className="panel controls">
              <h3>{chapter(track)}</h3>
              <div className="flex items-center gap-3" dir="ltr">
                <small>{clock(position)}</small>
                <input
                  type="range"
                  min={0}
                  step={0.1}
                  max={length || 1}
                  value={Math.min(position, length)}
                  disabled={!length}
                  aria-label={t("موضع التشغيل", "Seek")}
                  onChange={(e) => {
                    sample(audio.current!, true);
                    audio.current!.currentTime = +e.target.value;
                    seek(+e.target.value);
                  }}
                />
                <small>{clock(length)}</small>
              </div>
              <div className="transport" dir="ltr">
                <button
                  aria-label={t("تكرار السورة", "Repeat chapter")}
                  aria-pressed={repeat}
                  onClick={() => loop(!repeat)}
                >
                  <Repeat1 />
                </button>
                <button
                  aria-label={t("السورة السابقة", "Previous chapter")}
                  onClick={() => step(-1)}
                >
                  <SkipBack />
                </button>
                <button
                  className="primary"
                  aria-label={
                    playing
                      ? t("إيقاف مؤقت", "Pause")
                      : t("تشغيل", "Play audio")
                  }
                  onClick={toggle}
                >
                  {busy ? (
                    <LoaderCircle className="animate-spin" />
                  ) : playing ? (
                    <Pause />
                  ) : (
                    <Play />
                  )}
                </button>
                <button
                  aria-label={t("السورة التالية", "Next chapter")}
                  onClick={() => step(1)}
                >
                  <SkipForward />
                </button>
                <select
                  aria-label={t("سرعة التشغيل", "Playback speed")}
                  value={speed}
                  onChange={(e) => {
                    audio.current!.playbackRate = +e.target.value;
                    rate(+e.target.value);
                  }}
                >
                  {[0.5, 0.75, 1, 1.25, 1.5, 2].map((n) => (
                    <option key={n} value={n}>
                      {n}×
                    </option>
                  ))}
                </select>
              </div>
              {error && (
                <p role="alert">
                  {t(
                    "تعذّر التشغيل. اضغط لإعادة المحاولة أو اختر سورة أخرى.",
                    "Playback failed. Press play to retry or choose another chapter.",
                  )}
                </p>
              )}
            </div>
          )}
          <input
            type="search"
            aria-label={t("اسم السورة أو رقمها", "Chapter name or number")}
            placeholder={t("اسم السورة أو رقمها", "Chapter name or number")}
            value={filter}
            onChange={(e) => find(e.target.value)}
          />
          {!numbers.length && empty}
          <div className="libraryGrid">
            {numbers.map((n) => (
              <button
                key={n}
                className="secondary chapter"
                aria-pressed={track === n}
                onClick={() => {
                  select(reader, n);
                  window.scrollTo(0, 0);
                }}
              >
                <small>{n}</small>
                {chapter(n)}
                <Play size={16} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
