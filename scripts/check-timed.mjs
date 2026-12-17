import { reciters } from "../data/reciters.ts";
import { spawnSync } from "node:child_process";
const jobs = reciters
  .flatMap((r) => r.clips.map((c) => [r.id, c]))
  .filter(([id, c]) => c.surah_url);
async function range(url, start) {
  let r = await fetch(url, {
    headers: { Range: "bytes=" + start + "-" + (start + 32767) },
    signal: AbortSignal.timeout(35000),
  });
  if (r.status !== 206) throw Error("http " + r.status);
  return [
    Buffer.from(await r.arrayBuffer()),
    +r.headers.get("content-range").split("/")[1],
  ];
}
async function run() {
  while (jobs.length) {
    let [id, c] = jobs.shift(),
      k = id + "_" + c.surah;
    try {
      let [head, length] = await range(c.surah_url, 0);
      const offset =
        head.toString("ascii", 0, 3) === "ID3"
          ? 10 + head.subarray(6, 10).reduce((a, v) => a * 128 + v, 0)
          : 0;
      let buf = offset > 24000 ? (await range(c.surah_url, offset))[0] : head;
      let bitrate = parseInt(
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
      if (!bitrate) throw Error("rate");
      const pos = offset + Math.floor((c.start_seconds * bitrate) / 8);
      let sample = pos > 15000 ? (await range(c.surah_url, pos))[0] : buf;
      let audio = spawnSync(
        "ffmpeg",
        [
          "-v",
          "error",
          "-f",
          "mp3",
          "-i",
          "pipe:0",
          "-t",
          "0.25",
          "-f",
          "s16le",
          "pipe:1",
        ],
        { input: sample },
      );
      if (audio.status || audio.stdout.length < 6000)
        throw Error("decode " + audio.stderr.toString().slice(0, 30));
      if (((length - offset) * 8) / bitrate + 0.5 < c.end_seconds)
        throw Error("clip exceeds estimated duration");
      console.log("ok", k);
    } catch (e) {
      console.error("error", k, e.message);
      process.exitCode = 1;
    }
  }
}
await Promise.all(Array.from({ length: 5 }, run));
