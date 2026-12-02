import { bundle } from "@remotion/bundler";
import { selectComposition, renderMedia } from "@remotion/renderer";
import path from "path"; import fs from "fs";

const CHROME = "/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome";
const OUT = "/home/user/tennessee-bound/production/render_film";
fs.mkdirSync(OUT, { recursive: true });
const PLACEHOLDER = process.argv[2] !== "real";   // default placeholder; pass "real" once images exist
const CHUNK = 4100;

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.tsx"), onProgress: () => {} });
const comp = await selectComposition({ serveUrl, id: "Film", inputProps: { placeholder: PLACEHOLDER }, browserExecutable: CHROME });
const TOTAL = comp.durationInFrames;
console.log("bundled; total", TOTAL, "placeholder", PLACEHOLDER, new Date().toISOString());

let i = 0;
for (let start = 0; start < TOTAL; start += CHUNK) {
  const end = Math.min(TOTAL - 1, start + CHUNK - 1);
  const out = path.join(OUT, `chunk_${String(i).padStart(2, "0")}.mp4`);
  i++;
  if (fs.existsSync(out) && fs.statSync(out).size > 2000) { console.log("skip", out); continue; }
  const t0 = Date.now();
  await renderMedia({
    composition: comp, serveUrl, codec: "h264", outputLocation: out,
    browserExecutable: CHROME, concurrency: 2, crf: 18, muted: true,
    frameRange: [start, end], inputProps: { placeholder: PLACEHOLDER }, onProgress: () => {},
  });
  console.log(`chunk ${i - 1}  [${start}-${end}]  ${((Date.now() - t0) / 1000).toFixed(0)}s`, new Date().toISOString());
}
console.log("ALL CHUNKS DONE", new Date().toISOString());
