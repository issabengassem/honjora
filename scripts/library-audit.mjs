import fs from "node:fs";
import { reciters } from "../data/reciters.ts";
import { spawn } from "node:child_process";
const read = (f) => JSON.parse(fs.readFileSync(f));
const catalog = read("scripts/source-catalog.json"),
  file = "verification/streams.jsonl";
const prev = fs.existsSync(file)
  ? fs
      .readFileSync(file, "utf8")
      .trim()
      .split("\n")
      .filter(Boolean)
      .map(JSON.parse)
  : [];
const entries = reciters.map((r) => {
  const { numbers, base } = catalog[r.id];
  const order = [
    ...new Set([
      1,
      2,
      6,
      7,
      18,
      36,
      55,
      67,
      ...r.clips.map((c) => c.surah),
      12,
      19,
      20,
      56,
      89,
      93,
      94,
      97,
      103,
      109,
      110,
      112,
      113,
      114,
      3,
      4,
      5,
      8,
      9,
      10,
      11,
      13,
      14,
      15,
      16,
      17,
      ...numbers,
    ]),
  ];
  return order
    .filter((n) => numbers.includes(n))
    .slice(0, Number(process.argv[2] || 24))
    .map((n) => ({
      id: r.id,
      name: r.name_en,
      passage: n,
      kind: "library",
      url: base
        ? base + String(n).padStart(3, "0") + ".mp3"
        : r.clips.find((c) => c.surah === n).audio_urls[0],
    }));
});
const jobs = entries[0]
  .flatMap((_, i) => entries.map((row) => row[i]).filter(Boolean))
  .filter((j) => !prev.some((p) => p.url === j.url && p.decoded));
function decode(buf) {
  return new Promise((resolve, reject) => {
    const p = spawn(
      "ffmpeg",
      [
        "-hide_banner",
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
      { windowsHide: true },
    );
    let msg = "",
      size = 0;
    p.stderr.on("data", (s) => (msg += s));
    p.stdout.on("data", (s) => (size += s.length));
    p.stdin.on("error", () => {});
    p.on("close", (code) => {
      const rate = Number(msg.match(/Audio: mp3[^\n]*?([0-9]+) kb\/s/)?.[1]);
      if (code || !rate || !size)
        reject(Error("decode failed " + msg.slice(0, 100)));
      else resolve(rate * 1000);
    });
    p.stdin.end(buf);
  });
}
async function run() {
  while (jobs.length) {
    let job = jobs.shift(),
      row = {
        ...job,
        status: "no response",
        checked: new Date().toISOString(),
      };
    try {
      async function part(at) {
        const res = await fetch(row.url, {
          headers: { Range: "bytes=" + at + "-" + (at + 16383) },
          signal: AbortSignal.timeout(22000),
        });
        row.status = res.status;
        if (res.status !== 206) {
          await res.body?.cancel();
          throw Error("HTTP " + res.status);
        }
        row.size = Number(res.headers.get("content-range")?.split("/")[1]);
        return Buffer.from(await res.arrayBuffer());
      }
      let buf = await part(0);
      let offset =
        buf.toString("ascii", 0, 3) === "ID3"
          ? 10 + buf.subarray(6, 10).reduce((a, v) => a * 128 + v, 0)
          : 0;
      if (offset > 8000) buf = await part(offset);
      let rate = await decode(buf);
      row.seconds = +(((row.size - offset) * 8) / rate).toFixed(2);
      if (!Number.isFinite(row.seconds) || row.seconds < 3)
        throw Error("invalid duration");
      row.decoded = true;
    } catch (e) {
      row.error = e.message;
    }
    fs.appendFileSync(file, JSON.stringify(row) + "\n");
    if (jobs.length % 100 === 0) console.log(jobs.length, "remaining");
  }
}
await Promise.all(Array.from({ length: 6 }, run));
