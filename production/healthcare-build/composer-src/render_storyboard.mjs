import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";
import path from "path"; import fs from "fs";

const CHROME = "/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome";
const OUT = "/tmp/claude-0/-home-user-tennessee-bound/0c3d2f80-4b33-55cf-9bfc-cc7d3a8e8017/scratchpad/sb";
fs.mkdirSync(OUT, { recursive: true });
const scenes = JSON.parse(fs.readFileSync("src/videos/tn-beats/scenes.json", "utf8"));

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.tsx"), onProgress: () => {} });
console.log("bundled", scenes.length, "scenes");
const comp = await selectComposition({ serveUrl, id: "Film", inputProps: { placeholder: true }, browserExecutable: CHROME });

for (let k = 0; k < scenes.length; k++) {
  const s = scenes[k];
  const frame = Math.min(comp.durationInFrames - 1, s.startF + Math.round(s.durF * 0.58));
  const name = `s${String(k + 1).padStart(3, "0")}_${s.t}.png`;
  await renderStill({ composition: comp, serveUrl, frame, output: path.join(OUT, name), browserExecutable: CHROME, scale: 0.5, inputProps: { placeholder: true } });
  if (k % 10 === 0) console.log("still", k + 1, "/", scenes.length);
}
console.log("DONE", OUT);
