import fs from "node:fs";
import { createHash } from "node:crypto";
const source = "https://api.alquran.cloud/v1/quran/quran-simple-clean";
const prior = JSON.parse(fs.readFileSync("data/listening.json", "utf8"));
let surahs;
for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    const response = await fetch(source, {
      signal: AbortSignal.timeout(60000),
    });
    if (!response.ok) throw Error("HTTP " + response.status);
    const body = await response.json();
    if (
      body.data?.edition?.identifier !== "quran-simple-clean" ||
      body.data.surahs?.length !== 114
    )
      throw Error("Unexpected Quran edition");
    surahs = body.data.surahs;
    break;
  } catch (err) {
    if (attempt === 3) throw err;
    console.warn("Retrying AlQuran Cloud", err.message);
  }
}
const hash = createHash("sha256");
const count = surahs.map((s, i) => {
  if (s.number !== i + 1 || s.ayahs.length !== prior.count[i].length)
    throw Error("Unexpected chapter " + (i + 1));
  return s.ayahs.map((v, j) => {
    if (v.numberInSurah !== j + 1 || !v.text?.trim())
      throw Error("Missing verse " + s.number + ":" + (j + 1));
    hash.update(v.text + "\n");
    let text = v.text.normalize("NFC");
    // The simple-clean feed prefixes the unnumbered basmala to verse 1.
    if (i !== 0 && !j) text = text.replace(/^بسم الله الرحمن الرحيم\s+/u, "");
    const letters = [...text].filter(
      (c) => c !== "ـ" && /\p{Script=Arabic}/u.test(c) && /\p{Letter}/u.test(c),
    ).length;
    if (!letters) throw Error("Empty letter count");
    return letters;
  });
});
if (count.flat().length !== 6236) throw Error("Incomplete Quran");
const digest = hash.digest("hex");
const json = JSON.stringify({ count, timings: prior.timings, source, digest });
if (json !== fs.readFileSync("data/listening.json", "utf8"))
  fs.writeFileSync("data/listening.json", json);
console.log("AlQuran Cloud: 114 surahs, 6236 ayahs. SHA-256", digest);
