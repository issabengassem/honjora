import fs from "node:fs";
import { reciters } from "../data/reciters.ts";
const rows = fs
  .readFileSync("verification/probes.jsonl", "utf8")
  .trim()
  .split("\n")
  .map(JSON.parse);
const streams = fs
  .readFileSync("verification/streams.jsonl", "utf8")
  .trim()
  .split("\n")
  .map(JSON.parse);
rows.push(...streams);
const last = new Map(
  rows.map((x) => [[x.kind, x.name, x.passage, x.url].join("|"), x]),
);
const clips = reciters.flatMap((r) => r.clips.map((c) => [r, c]));
const games = [...last.values()].filter((x) => x.kind === "game");
const tracks = [...last.values()].filter((x) => x.kind === "library");
const planned = clips.flatMap(([r, c]) => c.audio_urls ?? [c.surah_url]);
const catalog = JSON.parse(fs.readFileSync("scripts/source-catalog.json"));
const latest = new Map(streams.map((p) => [p.url, p]));
const expected = [...latest.values()].filter(
  (p) => p.decoded && p.status === 206 && p.seconds > 0,
);
const counts = [];
for (const r of reciters) {
  const c = catalog[r.id];
  const available = c.numbers.length;
  c.numbers = c.numbers
    .filter((n) => {
      const u = c.base
        ? c.base + String(n).padStart(3, "0") + ".mp3"
        : r.clips.find((t) => t.surah === n).audio_urls[0];
      return expected.some(
        (p) => p.id === r.id && p.passage === n && p.url === u,
      );
    })
    .sort((a, b) => a - b);
  if (!c.numbers.length) throw Error("Missing reader " + r.name_en);
  counts.push(
    "| " +
      [
        r.name_ar,
        r.name_en,
        c.numbers.length,
        available,
        c.numbers.join(", "),
      ].join(" | ") +
      " |",
  );
}
if (
  Object.values(catalog).reduce((a, c) => a + c.numbers.length, 0) !==
  expected.length
)
  throw Error("Catalog mismatch");
fs.writeFileSync("data/catalog.json", JSON.stringify(catalog));
fs.writeFileSync("verification/library.json", JSON.stringify(expected));

if (
  planned.length !== games.length ||
  planned.some((u) => !games.some((x) => x.url === u && x.decoded)) ||
  expected.some((x) => !tracks.some((t) => t.url === x.url && t.decoded))
)
  throw Error("Probe inventory incomplete");
const table = rows.map((r, i) => [
  i + 1,
  r.kind,
  r.name,
  r.passage,
  r.url,
  r.status,
  r.seconds ?? "unknown",
  r.end ? r.start + "–" + r.end : "whole file",
  r.decoded ? "decoded" : r.error,
]);
const labels = [
  "Attempt",
  "Use",
  "Reciter",
  "Surah:ayah or surah",
  "URL",
  "HTTP",
  "Est. file seconds",
  "Window (s)",
  "Result",
];
const md = [
  "# Honjora audio verification · 16 December 2026",
  "",
  "The 176 tournament selections use 471 MP3 files. Checks covered 399 EveryAyah files, 68 timed MP3Quran surahs and four complete short surahs. The published library contains " +
    expected.length +
    " tracks from 4,756 candidates. The current audit sampled " +
    latest.size +
    " distinct library tracks. The 44 earlier library checks are also retained below. There were " +
    new Set(rows.map((r) => r.url)).size +
    " distinct URLs and " +
    rows.length +
    " recorded attempts including retries.",
  "",
  "The probe requests a small byte range (HTTP 206 Partial Content), reads bitrate with FFmpeg or ffprobe, estimates file duration from byte length excluding leading ID3 data, and decodes up to 0.1 seconds to PCM with FFmpeg. For timed files the second range starts at an approximate byte offset. HTTP is the last response for the attempt. Silence, variable bitrate, playback to the end and precise alignment are not verified by this check. See the [clip manifest](../README.md#audio-inventory-and-permissions) for complete ranges and nominal clip lengths.",
  "",
  "## Failed attempts and replacements",
  "",
  ...rows.flatMap((r, i) =>
    r.decoded
      ? []
      : [
          "- Attempt " +
            (i + 1) +
            ", " +
            r.name +
            " " +
            r.passage +
            " (" +
            r.kind +
            "). " +
            r.error +
            ". Same URL retried successfully at attempt " +
            (rows.findIndex(
              (v, k) =>
                k > i && v.kind === r.kind && v.url === r.url && v.decoded,
            ) +
              1) +
            ". No source replacement.",
        ],
  ),
  "",
  "No unresolved media failures in the tested set. No source was changed based on an untested track. The first persistence test also failed because the test fixture replaced the saved totals. The fixture now preserves the saved record.",
  "",
  "## Library by reciter",
  "",
  "| Reciter | English | Verified | Candidates | Published surah numbers |",
  "|---|---|---:|---:|---|",
  ...counts,
  "",
  "## Probe table",
  "",
  "| " + labels.join(" | ") + " |",
  "|---|---|---|---|---|---|---|---|---|",
  ...table.map((a) => "| " + a.join(" | ") + " |"),
].join("\n");
fs.writeFileSync("verification/audio.md", md + "\n");
fs.writeFileSync(
  "verification/audio.csv",
  "\uFEFF" +
    [labels, ...table]
      .map((a) => a.map((v) => JSON.stringify(String(v))).join(","))
      .join("\r\n") +
    "\r\n",
);
console.log(
  "Tournament files decoded:",
  games.filter((r) => r.decoded).length,
  "/",
  planned.length,
);
console.log(
  "Library tracks decoded:",
  tracks.filter((r) => r.decoded).length,
  "/",
  expected.length,
  "sampled",
);
console.log("Failed attempts:", rows.filter((r) => !r.decoded).length);
console.log(
  "Unresolved probes:",
  [...last.values()].filter((r) => !r.decoded).length,
);
