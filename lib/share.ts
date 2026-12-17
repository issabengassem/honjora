export async function imageResult(name: string, path: string[][], en: boolean) {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1260;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#06221d";
  ctx.fillRect(0, 0, 1080, 1260);
  ctx.strokeStyle = "#eac27e";
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, 984, 1164);
  ctx.strokeRect(60, 60, 960, 1140);
  ctx.textAlign = "center";
  ctx.direction = en ? "ltr" : "rtl";
  function line(value: string, y: number, size: number, gold = false) {
    ctx.font = "bold " + size + "px Amiri,serif";
    ctx.fillStyle = gold ? "#eac27e" : "#fff6e5";
    ctx.fillText(value, 540, y, 900);
  }
  line("✧  حنجرة  ✧", 205, 86, true);
  line(en ? "The voice closest to my heart" : "الصوت الأقرب إلى قلبي", 316, 48);
  line(name, 455, 88, true);
  path.forEach(([round, other], i) => {
    line(round, 564 + i * 133, 36, true);
    line(other, 624 + i * 133, 46);
  });
  const link = document.createElement("a");
  link.download = "Honjora.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}
