import { useApp } from "../lib/state";
import { empty, Listening } from "../lib/listening";
export function ListeningTotal({
  value = empty,
  lifetime = false,
}: {
  value?: Listening;
  lifetime?: boolean;
}) {
  const { t, en } = useApp();
  if (!Number.isFinite(value.seconds)) value = empty;
  const amount = Math.floor(value.letters * 10 + 1e-8).toLocaleString(
    en ? "en-US" : "ar-MA",
  );
  return (
    <section className="panel my-5 listeningTotal">
      <strong>
        {lifetime
          ? t("إجمالي الاستماع في البطولات", "Lifetime tournament listening")
          : t("مبارك!", "Congratulations!")}
      </strong>
      <p>
        {t(
          "استمعت إلى " + value.ayat + " آية. تقبّل الله منك.",
          "You listened to " + value.ayat + " verses. May Allah accept it.",
        )}
      </p>
      {value.letters >= 0.1 && (
        <>
          <p className="hint">
            {t(
              "لو قرأتَ ما يعادل الوقت الذي استمعت فيه، فنحو " +
                amount +
                " حسنة بإذن الله.",
              "For reciting the portion heard, about " +
                amount +
                " good deeds, God willing.",
            )}
          </p>
          <small>
            {t(
              "تقدير بحسب نسبة الوقت المستمَع إليه، بعشر حسنات لكل حرف لمن يقرأ. أمّا أجر الاستماع فيعلمه الله.",
              "This estimate uses playback time and ten good deeds per letter for recitation. Allah knows the reward for listening.",
            )}
          </small>
        </>
      )}
    </section>
  );
}
