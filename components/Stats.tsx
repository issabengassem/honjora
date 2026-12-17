import { ListeningTotal } from "./ListeningTotal";
import { reciters, byId } from "../data/reciters";
import { rounds } from "../lib/game";
import { useApp } from "../lib/state";
export function Stats() {
  const { t, en, history, go, totals } = useApp();
  const rows = reciters
    .map((r) => {
      let wins = 0,
        semis = 0,
        titles = 0;
      for (const g of history) {
        wins += g.wins.filter((x) => x === r.id).length;
        if (
          rounds(g)
            .find((row) => row.n === 4)
            ?.ids.includes(r.id)
        )
          semis++;
        if (g.wins.at(-1) === r.id) titles++;
      }
      return { r, wins, semis, titles };
    })
    .sort((a, b) => b.titles - a.titles || b.wins - a.wins);
  return (
    <div className="center stats">
      <h2>{t("إحصائياتك", "Your stats")}</h2>
      <ListeningTotal lifetime value={totals} />
      {history.length === 0 ? (
        <>
          <p>
            {t(
              "ستظهر نتائجك هنا بعد إتمام أول بطولة.",
              "Complete your first tournament to see your results.",
            )}
          </p>
          <button className="primary mx-auto my-6" onClick={() => go("home")}>
            {t("العب", "Play")}
          </button>
        </>
      ) : (
        <>
          <details open>
            <summary>
              {t("سجلّ البطولات", "Tournament history")} ({history.length})
            </summary>
            {history.map((g) => {
              const r = byId[g.wins.at(-1)!];
              return (
                <div key={g.date} className="row">
                  <small>
                    {new Date(g.date).toLocaleDateString(
                      en ? "en-GB" : "ar-MA",
                    )}
                  </small>
                  {t(r.name_ar, r.name_en)}
                  <small>
                    {g.seed.length === 16
                      ? t("سريع", "Quick")
                      : t("كامل", "Full")}
                  </small>
                </div>
              );
            })}
          </details>
          <table>
            <thead>
              <tr>
                {[
                  t("القارئ", "Reciter"),
                  t("مرّات الاختيار", "Wins"),
                  t("نصف النهائي", "Semi-finals"),
                  t("البطولات", "Titles"),
                ].map((s) => (
                  <th key={s}>{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(({ r, wins, semis, titles }) => (
                <tr key={r.id}>
                  <td>{t(r.name_ar, r.name_en)}</td>
                  <td>{wins}</td>
                  <td>{semis}</td>
                  <td>{titles}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
