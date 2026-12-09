// still.mjs — render one or more stills of the Film for storyboard approval.
// usage: node still.mjs <frame|frameList comma-sep> <outPrefix> [placeholder=1]
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";
import path from "node:path";

const CHROME = "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome";
const frames = (process.argv[2] ?? "0").split(",").map((x) => parseInt(x, 10));
const outPrefix = process.argv[3] ?? "production/stills/still";
const placeholder = (process.argv[4] ?? "1") === "1";

const entry = path.resolve("src/index.ts");
console.log("bundling...");
const serveUrl = await bundle({ entryPoint: entry, onProgress: () => {} });
const composition = await selectComposition({
  serveUrl, id: "Film",
  inputProps: { placeholder, audio: false },
  browserExecutable: CHROME,
  chromiumOptions: { gl: "angle" },
});
console.log("composition frames:", composition.durationInFrames);
for (const f of frames) {
  const output = `${outPrefix}_${String(f).padStart(6, "0")}.png`;
  await renderStill({
    composition, serveUrl, output, frame: f,
    inputProps: { placeholder, audio: false },
    browserExecutable: CHROME,
    chromiumOptions: { gl: "angle" },
    imageFormat: "png",
  });
  console.log("wrote", output);
}
console.log("DONE_STILLS");
process.exit(0);
