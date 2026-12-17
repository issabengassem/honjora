import { useState } from "react";
import {
  Zap,
  Layers,
  Headphones,
  Heart,
  GitFork,
  ArrowLeft,
  Check,
  Plus,
} from "lucide-react";
import { reciters } from "../data/reciters";
import { Portrait } from "./Portrait";
import { useApp } from "../lib/state";
export function Home() {
  const { t, en, start, g, go } = useApp(),
    [size, set] = useState(16);
  return (
    <>
      <section className="hero">
        <div className="wrap heroGrid">
          <div className="intro">
            <div className="eyebrow">
              {t("بطولة قرّاء القرآن الكريم", "Quran reciters tournament")}
            </div>
            <h1>
              {t("أيّ صوتٍ يمسّ", "Which voice moves")}{" "}
              <em>{t("قلبك", "your heart")}</em> {t("أكثر؟", "most?")}
            </h1>
            <p>
              {t(
                "استمع إلى تلاوتين، واختر الأقرب إلى قلبك في كل جولة حتى النهائي.",
                "Listen to two recitations and choose your favourite each round through the final.",
              )}
            </p>
            <div className="modes">
              {[16, 32].map((n, i) => {
                const Icon = i ? Layers : Zap;
                return (
                  <button
                    key={n}
                    aria-pressed={size === n}
                    onClick={() => set(n)}
                  >
                    <Icon />
                    <span>
                      <strong>
                        {i
                          ? t("الوضع الكامل", "Full mode")
                          : t("الوضع السريع", "Quick mode")}
                      </strong>
                      <small>
                        {n} {t("قارئًا", "reciters")} · {n - 1}{" "}
                        {t("اختيارًا", "choices")}
                      </small>
                    </span>
                    <i>{size === n && <Check size={12} />}</i>
                  </button>
                );
              })}
            </div>
            <button className="primary w-full" onClick={() => start(size)}>
              {t("ابدأ البطولة", "Start tournament")}{" "}
              <ArrowLeft className={en ? "rotate-180" : ""} />
            </button>
            {g && (
              <button className="link mt-3" onClick={() => go("play")}>
                {g.wins.length === g.seed.length - 1
                  ? t("عرض النتيجة", "View result")
                  : t("متابعة البطولة", "Resume tournament")}
              </button>
            )}
          </div>
          <div className="fan" aria-hidden="true">
            <div className="orbit" />
            {[2, 10, 0].map((id, i) => (
              <Portrait key={id} r={reciters[id]} tone={[1, 2, 0][i]} />
            ))}
            <div className="wave">
              {Array.from({ length: 89 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    height:
                      Math.round(
                        4 +
                          Math.abs(Math.sin(i * 0.64) * Math.cos(i * 0.22)) *
                            56,
                      ) + "%",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="wrap blockSection">
        <h2>{t("كيف تلعب؟", "How to play")}</h2>
        <div className="steps">
          {[Headphones, Heart, GitFork].map((Icon, i) => (
            <article key={i}>
              <Icon />
              <div>
                <strong>
                  {
                    [
                      t("استمع", "Listen"),
                      t("صوّت", "Choose"),
                      t("التأهّل", "Advance"),
                    ][i]
                  }
                </strong>
                <p>
                  {
                    [
                      t("شغّل التلاوتين في كل جولة.", "Play both recitations."),
                      t(
                        "اختر التلاوة الأكثر تأثيرًا في قلبك.",
                        "Choose the most moving recitation.",
                      ),
                      t(
                        "يتأهل القارئ الذي اخترته للجولة التالية.",
                        "Your choice advances to the next round.",
                      ),
                    ][i]
                  }
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap blockSection">
        <h2>{t("قرّاء الوضع السريع", "Quick mode reciters")}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {reciters
            .filter((r) => r.quick16)
            .map((r, i) => (
              <article className="preview" key={r.id}>
                <Portrait r={r} tone={i % 3} />
                <span>
                  {en ? (
                    r.name_en
                  ) : (
                    <>
                      <span className="sr-only">{r.name_ar} </span>
                      {r.clips[0].title_ar}
                    </>
                  )}
                </span>
              </article>
            ))}
        </div>
      </section>
      <section className="wrap blockSection" id="about">
        <h2>{t("عن حنجرة", "About Honjora")}</h2>
        <p className="text-center mb-6">
          {t(
            "تجربة شخصية لاكتشاف أصوات القرّاء، واختياراتك تعبّر عن ذوقك وحده.",
            "Discover reciters through your personal listening preferences.",
          )}
        </p>
        {[
          [
            t("كيف تُجرى القرعة؟", "How does the draw work?"),
            t(
              "نرتّب 16 قارئًا عشوائيًا في الوضع السريع، ونختار 32 من 44 من مختلف الفئات في الوضع الكامل.",
              "Quick shuffles a fixed 16. Full draws 32 of 44 across four groups.",
            ),
          ],
          [
            t("هل أحتاج إلى حساب؟", "Do I need an account?"),
            t(
              "لا، نحفظ النتائج على هذا المتصفح فقط.",
              "No. Results stay in this browser.",
            ),
          ],
          [
            t("هل تتغيّر التلاوات؟", "Do the passages change?"),
            t(
              "لكل قارئ أربع تلاوات مختلفة. تسمع تلاوة جديدة في كل جولة، وقد تتكرّر إحداها في نهائي الوضع الكامل.",
              "Each reader has four passages. Only the full-mode final can repeat a passage.",
            ),
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
