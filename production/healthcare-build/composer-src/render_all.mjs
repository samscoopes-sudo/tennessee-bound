import { bundle } from "@remotion/bundler";
import { selectComposition, renderMedia } from "@remotion/renderer";
import path from "path"; import fs from "fs";

const CHROME = "/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome";
const OUT = "/home/user/tennessee-bound/production/render";
fs.mkdirSync(OUT, { recursive: true });
const beats = JSON.parse(fs.readFileSync("src/videos/tn-beats/beats.json", "utf8"))
  .map((b) => ({ ...b, id: b.id.replace(/_/g, "-") }));

const only = process.argv.slice(2); // optional list of beat ids to (re)render
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.tsx"), onProgress: () => {} });
console.log("bundled", new Date().toISOString());

for (let i = 0; i < beats.length; i++) {
  const b = beats[i];
  const out = path.join(OUT, `${String(i + 1).padStart(2, "0")}_${b.id}.mp4`);
  if (only.length && !only.includes(b.id)) continue;
  if (fs.existsSync(out) && fs.statSync(out).size > 1000) { console.log("skip", b.id); continue; }
  const t0 = Date.now();
  const comp = await selectComposition({ serveUrl, id: b.id, inputProps: {}, browserExecutable: CHROME });
  await renderMedia({
    composition: comp, serveUrl, codec: "h264", outputLocation: out,
    browserExecutable: CHROME, concurrency: 2,
    crf: 18, onProgress: () => {},
  });
  if (!fs.existsSync(out)) { console.error("NO OUTPUT WRITTEN for", b.id); process.exit(1); }
  console.log(`done ${b.id}  ${b.durF}f  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
console.log("ALL DONE", new Date().toISOString());
