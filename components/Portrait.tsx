import { Reciter } from "../data/reciters";
export function Portrait({ r, tone = 0 }: { r: Reciter; tone?: number }) {
  return (
    <div className={"portrait tone" + tone} aria-hidden="true">
      <svg viewBox="0 0 240 320" fill="none">
        <path
          d="M10 310V98 Q10 52 62 39 Q102 29 120 9 Q138 29 178 39 Q230 52 230 98V310Z"
          stroke="currentColor"
        />
        {[0, 1].map((i) => (
          <g key={i} transform={i ? "translate(240) scale(-1 1)" : ""}>
            <path
              stroke="currentColor"
              d="M9 54V9H85Q23 20 9 54ZM15 30V15H36L15 30Z"
            />
            <path fill="currentColor" d="M27 53l3 7 6 3-6 3-3 7-3-7-6-3 6-3Z" />
          </g>
        ))}
        <g transform="translate(120 132)" stroke="currentColor">
          {Array.from({ length: 24 }, (_, i) => (
            <path
              key={i}
              opacity=".45"
              transform={"rotate(" + 15 * i + ")"}
              d="M0-57 Q-24-76 0-96 Q24-76 0-57 L-10-74 0-87 10-74Z"
            />
          ))}
          <circle r="59" />
          <circle r="55" strokeDasharray="1 3" />
        </g>
        <g fill="currentColor">
          {Array.from({ length: 50 }, (_, i) => (
            <circle
              key={i}
              cx={15 + ((i * 83) % 210)}
              cy={75 + ((i * i * 3) % 170)}
              r={i % 4 === 0 ? 1.2 : 0.5}
            />
          ))}
        </g>
        <path
          fill="currentColor"
          opacity=".19"
          d="M0 211L43 226 108 202 171 229 240 191V320H0Z"
        />
        <g fill="var(--ink)">
          {[18, 54, 175, 213].map((x, i) => (
            <path
              key={x}
              transform={"translate(" + x + " " + (i % 3 ? 30 : 0) + ")"}
              d="M0 268V205L-3 200H0V179L2 161L5 179V200H8L5 205V268Z"
            />
          ))}
          {[34, 80, 120, 160, 206].map((x, i) => (
            <path
              key={x}
              transform={
                "translate(" +
                x +
                " " +
                (i === 2 ? 0 : 25) +
                ") scale(" +
                (i === 2 ? 1 : 0.6) +
                ")"
              }
              d="M-31 272V238H-27Q-39 223 -7 205L0 200V190L2 200Q41 220 27 238H31V280Z"
            />
          ))}
          <path d="M0 251L40 245H200L240 251V320H0Z" />
        </g>
      </svg>
      <b lang="ar">{r.photo_or_calligraphy}</b>
      <span lang="ar">{r.name_ar}</span>
    </div>
  );
}
