import { reciters } from "../data/reciters.ts";
import { appendFileSync, readFileSync, existsSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
mkdirSync("verification", { recursive: true });
const file = "verification/probes.jsonl";
const prev = existsSync(file)
  ? readFileSync(file, "utf8")
      .trim()
      .split("\n")
      .filter(Boolean)
      .map(JSON.parse)
  : [];
const jobs = [];
for (const r of reciters)
  for (const c of r.clips) {
    const urls = c.audio_urls ?? [c.surah_url];
    for (const [i, url] of urls.entries())
      jobs.push({
        name: r.name_en,
        passage:
          c.surah +
          ":" +
          (c.source_type === "everyayah"
            ? Number(c.ayah_range.split("–")[0]) + i
            : c.ayah_range),
        url,
        start: c.start_seconds || 0,
        end: c.end_seconds,
        kind: "game",
      });
  }
if (existsSync("verification/library.json"))
  jobs.push(...JSON.parse(readFileSync("verification/library.json", "utf8")));
async function probe(j) {
  const result = { ...j, status: "no response" };
  try {
    async function bytes(start) {
      const res = await fetch(j.url, {
        headers: { Range: "bytes=" + start + "-" + (start + 32767) },
        signal: AbortSignal.timeout(25000),
      });
      result.status = res.status;
      if (!res.ok) throw Error("HTTP " + res.status);
      result.size = Number(
        res.headers.get("content-range")?.split("/")[1] ||
          res.headers.get("content-length"),
      );
      if (res.status === 200 && result.size > 1000000) {
        await res.body.cancel();
        throw Error("range ignored");
      }
      return Buffer.from(await res.arrayBuffer());
    }
    let buf = await bytes(0);
    const off =
      buf.toString("ascii", 0, 3) === "ID3"
        ? 10 + buf.subarray(6, 10).reduce((a, v) => a * 128 + v, 0)
        : 0;
    if (off > 22000) buf = await bytes(off);
    const rate = parseInt(
      spawnSync(
        "ffprobe",
        [
          "-v",
          "error",
          "-select_streams",
          "a",
          "-show_entries",
          "stream=bit_rate",
          "-of",
          "csv=p=0",
          "-i",
          "pipe:0",
        ],
        { input: buf },
      ).stdout,
    );
    if (!rate) throw Error("missing bitrate");
    result.seconds = +(((result.size - off) * 8) / rate).toFixed(2);
    if (j.start) buf = await bytes(off + Math.floor((j.start * rate) / 8));
    const d = spawnSync(
      "ffmpeg",
      [
        "-v",
        "error",
        "-f",
        "mp3",
        "-i",
        "pipe:0",
        "-t",
        "0.1",
        "-f",
        "s16le",
        "pipe:1",
      ],
      { input: buf },
    );
    if (d.status || !d.stdout.length) throw Error("decode");
    result.decoded = true;
  } catch (e) {
    result.error = e.message;
  }
  appendFileSync(file, JSON.stringify(result) + "\n");
  return result.decoded;
}
async function run() {
  while (jobs.length) {
    const j = jobs.shift();
    if (prev.some((p) => p.url === j.url && p.kind === j.kind && p.decoded))
      continue;
    if (!(await probe(j))) console.log("retry needed", j.url);
  }
}
await Promise.all(Array.from({ length: 4 }, run));
