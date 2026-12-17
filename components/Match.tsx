import { reached } from "../lib/listening";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, Heart, LoaderCircle, Lock, GitFork } from "lucide-react";
import { current, entry, label } from "../lib/game";
import { useApp } from "../lib/state";
import { Clip, Reciter, byId } from "../data/reciters";
const countries: Record<string, string> = {
  SA: "السعودية",
  EG: "مصر",
  KW: "الكويت",
  YE: "اليمن",
  AE: "الإمارات",
  OM: "عُمان",
  IQ: "العراق",
  ER: "إريتريا",
};
function Player({
  r,
  mark,
  change,
  done,
}: {
  r: Reciter & { clip: Clip };
  mark: () => void;
  change: () => void;
  done: boolean;
}) {
  const { t, heard } = useApp();
  const counted = useRef(new Set<number>()),
    cursor = useRef<number | null>(null),
    credited = useRef(0);
  const clip = r.clip;
  function time(a: HTMLAudioElement) {
    return clip.source_type === "mp3quran"
      ? Math.min(clip.end_seconds, Math.max(clip.start_seconds, a.currentTime))
      : a.currentTime;
  }
  function track() {
    const a = audio.current;
    if (!a || cursor.current === null || !active.current || a.seeking) return;
    const end = time(a);
    const delta = Math.min(
      end - cursor.current,
      clip.duration_seconds - credited.current,
    );
    cursor.current = end;
    if (!(delta > 0) || a.muted || a.volume === 0) return;
    const verses = reached(r.id, clip, part.current, end).filter(
      (n) => !counted.current.has(n),
    );
    credited.current += delta;
    heard(r.id, clip, verses, delta);
    verses.forEach((n) => counted.current.add(n));
  }
  function suspend() {
    track();
    cursor.current = null;
  }

  const timed = clip.source_type === "mp3quran";
  const urls = timed ? [clip.surah_url] : clip.audio_urls;
  const audio = useRef<HTMLAudioElement>(null);
  const part = useRef(0),
    elapsed = useRef(0),
    active = useRef(false);
  const [state, status] = useState<
    "idle" | "loading" | "playing" | "paused" | "error" | "incomplete"
  >("idle");
  const [progress, set] = useState(0);

  useEffect(() => {
    const a = audio.current!;
    function stop() {
      if (!active.current) return;
      suspend();
      active.current = false;
      a.pause();
      status("paused");
    }
    window.addEventListener("stop-clips", stop);
    return () => {
      window.removeEventListener("stop-clips", stop);
      suspend();
      active.current = false;
      a.pause();
      a.removeAttribute("src");
      a.load();
    };
  }, []);

  function fail() {
    if (!active.current && !audio.current?.error) return;
    suspend();
    active.current = false;
    status("error");
  }
  function play(resume = false) {
    const a = audio.current!;
    active.current = true;
    status("loading");
    cursor.current = null;
    if (!resume)
      a.src = urls[part.current] + (timed ? "#t=" + clip.start_seconds : "");
    a.play().catch((e) => {
      if (e.name !== "AbortError") fail();
    });
  }
  function toggle() {
    const pausing = active.current;
    window.dispatchEvent(new Event("stop-clips"));
    if (pausing) return;
    if (state === "paused") return play(true);
    counted.current.clear();
    credited.current = 0;
    elapsed.current = part.current = 0;
    set(0);
    play();
  }
  function finish() {
    if (!active.current) return;
    suspend();
    active.current = false;
    audio.current!.pause();
    // Natural end plus measured playback. Allow a small decoder startup margin.
    const a = audio.current!;
    const expected = timed
      ? clip.duration_seconds
      : Math.min(clip.duration_seconds, elapsed.current + a.duration);
    if (
      !Number.isFinite(expected) ||
      expected <= 0 ||
      credited.current < Math.max(expected - 0.35, expected * 0.98)
    ) {
      status("incomplete");
      return;
    }
    set(1);
    mark();
    status("idle");
  }
  function endPart() {
    if (!active.current) return;
    suspend();
    if (part.current + 1 === urls.length) return finish();
    elapsed.current += audio.current!.duration;
    part.current++;
    play();
  }
  function update() {
    const a = audio.current!;
    if (!active.current || a.seeking || a.readyState < 2) return;
    track();
    const seconds =
      elapsed.current + a.currentTime - (timed ? clip.start_seconds : 0);
    set(Math.max(0, Math.min(1, seconds / clip.duration_seconds)));
    if (timed && a.currentTime >= clip.end_seconds) finish();
  }
  return (
    <>
      <audio
        ref={audio}
        onPlaying={() => {
          if (active.current) {
            status("playing");
            cursor.current = time(audio.current!);
          }
        }}
        onWaiting={suspend}
        onPause={suspend}
        onSeeking={() => {
          cursor.current = null;
        }}
        onSeeked={(e) => {
          if (active.current && !e.currentTarget.paused)
            cursor.current = time(e.currentTarget);
        }}
        onTimeUpdate={update}
        onEnded={endPart}
        onError={fail}
      />
      <button
        className="listen secondary w-full"
        onClick={toggle}
        aria-label={
          t("تشغيل أو إيقاف ", "Play or pause ") + t(r.name_ar, r.name_en)
        }
      >
        {state === "loading" ? (
          <LoaderCircle className="animate-spin" />
        ) : state === "playing" ? (
          <Pause />
        ) : (
          <Play />
        )}
        {state === "loading"
          ? t("جارٍ التحميل", "Loading")
          : state === "playing"
            ? t("إيقاف مؤقت", "Pause")
            : state === "paused"
              ? t("متابعة", "Resume")
              : done
                ? t("تم الاستماع ✓", "Listened ✓")
                : state === "error" || state === "incomplete"
                  ? t("أعد التشغيل", "Retry")
                  : t("استمع", "Listen")}
        <progress
          aria-label={t("تقدّم التلاوة", "Audio progress")}
          value={progress}
          max={1}
        />
      </button>
      {state === "error" && !done && (
        <button className="link retryClip" onClick={change}>
          {t(
            "تعذّر التشغيل · جرّب تلاوة أخرى للقارئ",
            "Unavailable · try another passage by this reciter",
          )}
        </button>
      )}
      {state === "incomplete" && !done && (
        <small role="status">
          {t(
            "أعد الاستماع إلى المقطع كاملًا بالصوت",
            "Replay the full clip with sound on",
          )}
        </small>
      )}
    </>
  );
}
export function Match() {
  const { g, t, en, vote, go } = useApp(),
    { pair, n } = current(g!)!;
  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById("round")?.focus({ preventScroll: true });
  }, []);
  const [alternates, swap] = useState<Record<string, number>>({});
  const [played, mark] = useState<string[]>([]),
    [winner, choose] = useState("");
  const locked = played.length < 2 || !!winner;
  function select(id: string) {
    if (locked) return;
    window.dispatchEvent(new Event("stop-clips"));
    choose(id);
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
      if (["ArrowRight", "ArrowLeft"].includes(e.key))
        select(pair[Number((e.key === "ArrowRight") === en)]);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  useEffect(() => {
    if (winner) {
      const timer = setTimeout(() => vote(winner), 440);
      return () => clearTimeout(timer);
    }
  }, [winner, vote]);
  const count = g!.wins.length,
    total = g!.seed.length;
  return (
    <div className="center match">
      <div className="flex justify-between items-center">
        <span>
          {t("الاختيار", "Match")}{" "}
          <bdi dir="ltr">
            {count + 1} / {total - 1}
          </bdi>
        </span>
        <button className="link" onClick={() => go("tree")} disabled={!!winner}>
          <GitFork />
          {t("مسار البطولة", "Bracket")}
        </button>
      </div>
      <progress
        max={total - 1}
        value={count}
        className="w-full"
        aria-label={t("تقدّم البطولة", "Tournament progress")}
      />
      <h2 id="round" tabIndex={-1}>
        {label(n, t)}
      </h2>

      <div className="pair">
        {pair.map((id) => {
          const r = entry(g!, id),
            c = r.clips[alternates[id]] ?? r.clip;
          return (
            <article
              key={id}
              className={"panel " + (winner === id ? "chosen" : "")}
            >
              <div className="initial">{r.photo_or_calligraphy}</div>
              <h3>{r.name_ar}</h3>
              <p>{r.name_en}</p>
              <small>
                {t(countries[r.country], r.country)} ·{" "}
                {t(
                  {
                    classic: "الروّاد",
                    haramain: "أئمة الحرمين",
                    contemporary: "معاصر",
                    reserve: "الاحتياط",
                  }[r.era],
                  r.era,
                )}
              </small>
              <div className="passage">
                {t(c.title_ar, "Surah " + c.surah)} ·{" "}
                <bdi dir="ltr">{c.ayah_range}</bdi>
              </div>
              <Player
                key={c.surah}
                r={{ ...r, clip: c }}
                done={played.includes(id)}
                change={() =>
                  swap((old) => ({
                    ...old,
                    [id]: (r.clips.indexOf(c) + 1) % r.clips.length,
                  }))
                }
                mark={() =>
                  mark((prev) => (prev.includes(id) ? prev : [...prev, id]))
                }
              />
              <button
                className="primary w-full vote"
                disabled={locked}
                onClick={() => select(id)}
                aria-label={t("اختر ", "Choose ") + t(r.name_ar, r.name_en)}
              >
                {locked && !winner ? <Lock size={18} /> : <Heart />}
                {winner === id
                  ? t("يتأهل", "Advances")
                  : t("أختار هذه التلاوة", "Choose this recitation")}
              </button>
            </article>
          );
        })}
      </div>
      <div role="status" className="hint">
        {winner ? (
          t("يتأهل ", "Advancing · ") +
          t(byId[winner].name_ar, byId[winner].name_en)
        ) : locked ? (
          <>
            <Lock size={16} />
            {t(
              "استمع إلى المقطعين كاملين لتتمكّن من الاختيار",
              "Listen to both clips in full to choose",
            )}
          </>
        ) : (
          t(
            "اختر التلاوة الأقرب إلى قلبك · ← →",
            "Choose the most moving recitation · ← →",
          )
        )}
      </div>
    </div>
  );
}
