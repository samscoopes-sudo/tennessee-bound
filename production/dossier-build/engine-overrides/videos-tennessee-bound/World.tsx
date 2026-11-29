// Tennessee Bound — Scene 1 (cold open). One continuous desk; the camera glides
// between archival prints on the spoken-word times. Dossier style, warmed palette-neutral.
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import {
  clamp, FilmLayer, K, PenPath, printBox, TypeLabel, useProg, useSec,
  WorldCam, WorldDesk, WPrint, wobblyEllipse,
} from "../../styles/dossier/kit";
import TL from "./timeline.json";

const E = TL.ev as Record<string, any>;
const monoW = (n: number, size: number) => n * 0.6 * size;

// ---------- world layout (world px) ----------
const AW = 1.5; // print aspect (1500x1000)
const P1 = { w: 1420, keys: [{ t: 0.2, x: 1100, y: 700, s: 1, r: -1.4 }, { t: 7.4, x: 1100, y: 700, s: 1, r: -1.4 }, { t: 8.2, x: 930, y: 620, s: 0.55, r: -6 }] as K[] };
const P3 = { w: 1420, keys: [{ t: 8.6, x: 2900, y: 760, s: 1, r: 1.3 }] as K[] };
const P4 = { w: 1320, keys: [{ t: 16.8, x: 4500, y: 900, s: 1, r: -2.0 }] as K[] };
const P5 = { w: 1420, keys: [{ t: 23.3, x: 4100, y: 2150, s: 1, r: 2.1 }] as K[] };
const P2 = { w: 1420, keys: [{ t: 31.0, x: 2500, y: 2200, s: 1, r: -1.7 }] as K[] };
const P6 = { w: 1420, keys: [{ t: 45.8, x: 1000, y: 900, s: 1, r: 1.5 }] as K[] };

const CAM: K[] = [
  { t: 0, x: 1100, y: 700, z: 1.0 },
  { t: 7.2, x: 1100, y: 700, z: 1.08 },
  { t: 8.0, x: 1950, y: 730, z: 0.78, r: -1 },
  { t: 8.9, x: 2900, y: 760, z: 1.0 },
  { t: 16.0, x: 2900, y: 760, z: 1.06 },
  { t: 16.9, x: 3750, y: 840, z: 0.8, r: 1 },
  { t: 17.7, x: 4500, y: 900, z: 1.04 },
  { t: 23.0, x: 4500, y: 900, z: 1.0 },
  { t: 23.9, x: 4350, y: 1560, z: 0.66, r: 2 },
  { t: 24.7, x: 4100, y: 2150, z: 1.0 },
  { t: 30.8, x: 4100, y: 2150, z: 1.05 },
  { t: 31.6, x: 3350, y: 2200, z: 0.74, r: -1 },
  { t: 32.2, x: 2500, y: 2200, z: 1.0 },
  { t: 39.6, x: 2500, y: 2200, z: 1.05 },
  { t: 40.2, x: 1800, y: 2185, z: 0.82 },
  { t: 40.7, x: 1080, y: 2150, z: 1.03 },
  { t: 45.5, x: 1040, y: 1520, z: 0.66, r: -1 },
  { t: 46.4, x: 1000, y: 900, z: 1.03 },
  { t: 53.8, x: 1000, y: 900, z: 1.06 },
  { t: 55.0, x: 2600, y: 1430, z: 0.5 },
  { t: 60.0, x: 2600, y: 1430, z: 0.52 },
  { t: 63.94, x: 2600, y: 1430, z: 0.54 },
];

const Tape: React.FC<{ e: string; x: number; y: number; size?: number; red?: boolean }> = ({ e, x, y, size = 30, red }) => (
  <TypeLabel text={E[e].text} t={E[e].t} cps={E[e].cps} size={size}
    style={{ left: x, top: y, ...(red ? { background: T.color.red, color: "#f6eee0" } : {}) }} />
);

// strikethrough card (grammar 15): typewriter line + red pen strike
const StrikeCard: React.FC<{ e: string; strike: string; x: number; y: number }> = ({ e, strike, x, y }) => {
  const size = 40; const w = monoW(E[e].text.length, size);
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      <TypeLabel text={E[e].text} t={E[e].t} cps={E[e].cps} size={size} bar={false}
        style={{ left: 0, top: 0, color: T.color.title, letterSpacing: "0.04em" }} />
      <svg width={w + 60} height={60} style={{ position: "absolute", left: -10, top: 0, overflow: "visible" }}>
        <PenPath d={`M 0 ${size * 0.72} C ${w * 0.3} ${size * 0.56}, ${w * 0.7} ${size * 0.9}, ${w + 20} ${size * 0.68}`}
          t={E[strike].t} dur={E[strike].dur} width={6} />
      </svg>
    </div>
  );
};

// Vox highlighter swipe (yellow) that wipes in behind a headline
const Hi: React.FC<{ x: number; y: number; w: number; h: number; t: number; dur: number; rot?: number }> = ({ x, y, w, h, t, dur, rot = -1.2 }) => {
  const { s } = useSec(); const g = interpolate(s, [t, t + dur], [0, 1], clamp);
  if (g <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w * g, height: h, background: T.color.highlight, opacity: 0.8, transform: `rotate(${rot}deg)`, borderRadius: 3 }} />;
};
export const TnS1World: React.FC = () => {
  const { s } = useSec();
  const end = interpolate(s, [TL.duration - 0.6, TL.duration], [0, 1], clamp);
  const brandOp = interpolate(s, [E.brand.t - 0.1, E.brand.t + 0.3], [0, 1], clamp);
  const titleOp = interpolate(s, [E.title.t, E.title.t + 0.2], [0, 1], clamp) * interpolate(s, [8.0, 8.8], [1, 0], clamp);
  const titleDy = interpolate(s, [E.title.t, E.title.t + 0.3], [22, 0], clamp);
  const p4 = printBox(P4.w, AW);

  return (
    <AbsoluteFill style={{ background: T.color.desk }}>
      <WorldCam keys={CAM}>
        <WorldDesk w={5600} h={3000} />


        {/* P1 hero — dusk ridge (shrinks aside when P3 lands) */}
        <WPrint src="tennessee-bound/p1_dusk_ridge.jpg" aspect={AW} w={P1.w} keys={P1.keys} t0={0.2} from={[-150, 220, 8]} />

        {/* P3 — empty road */}
        <WPrint src="tennessee-bound/p3_empty_road.jpg" aspect={AW} w={P3.w} keys={P3.keys} t0={8.6} from={[320, -80, 10]}>
          <Tape e="eastTN" x={-20} y={-44} />
        </WPrint>

        {/* P4 — sold lot, red-pen circle on "one big thing wrong" */}
        <WPrint src="tennessee-bound/p4_sold_sign.jpg" aspect={AW} w={P4.w} keys={P4.keys} t0={16.8} from={[260, 140, -9]}>
          <svg width={p4.W + 300} height={p4.H + 200} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <PenPath d={wobblyEllipse(p4.b + p4.W * 0.5, p4.b + p4.H * 0.52, p4.W * 0.44, p4.H * 0.34, 3)}
              t={E.circle.t} dur={E.circle.dur} width={6} />
          </svg>
          <Tape e="wrongLbl" x={-24} y={p4.H - 4} red />
        </WPrint>

        {/* P5 — empty room / boxes */}
        <WPrint src="tennessee-bound/p5_empty_room.jpg" aspect={AW} w={P5.w} keys={P5.keys} t0={23.3} from={[200, 260, 7]} />

        {/* P2 — fog valley */}
        <WPrint src="tennessee-bound/p2_fog_valley.jpg" aspect={AW} w={P2.w} keys={P2.keys} t0={31.0} from={[-260, 160, -7]} />

        {/* strikethrough trio: NOT the price / tax / weather */}
        <StrikeCard e="s1" strike="strike1" x={760} y={1980} />
        <StrikeCard e="s2" strike="strike2" x={760} y={2110} />
        <StrikeCard e="s3" strike="strike3" x={760} y={2240} />

        {/* P6 — porch dusk, "the quiet ones" */}
        <WPrint src="tennessee-bound/p6_porch_dusk.jpg" aspect={AW} w={P6.w} keys={P6.keys} t0={45.8} from={[-300, -120, -10]}>
          <Tape e="quiet" x={-20} y={-44} red />
        </WPrint>

        {/* opening headline — rendered on top of the hero print, fades out before scene 2 */}
        {titleOp > 0 ? (
          <div style={{ position: "absolute", left: 540, top: 300 + titleDy, width: 1120, textAlign: "center", opacity: titleOp, fontFamily: T.font.display, fontWeight: 700, fontSize: 64, color: T.color.ink, textTransform: "uppercase", lineHeight: 1.03, whiteSpace: "pre-line", textShadow: "0 2px 12px rgba(250,245,235,0.5)" }}>
            {"A NUMBER THAT\nSHOULD BOTHER YOU"}
          </div>
        ) : null}

        {/* brand — Oswald headline + yellow highlighter swipe (Vox) */}
        <Hi x={2600 - 300} y={1396} w={600} h={62} t={E.brand.t + 0.15} dur={0.5} />
        <div style={{ position: "absolute", left: 2600 - 400, top: 1380, width: 800, textAlign: "center", fontFamily: T.font.display, fontWeight: 700, fontSize: 70, letterSpacing: "0.02em", color: T.color.ink, textTransform: "uppercase", opacity: brandOp }}>
          TENNESSEE BOUND
        </div>
      </WorldCam>

      <FilmLayer vignette={0.5} />
      <AbsoluteFill style={{ background: "#000", opacity: end }} />
      <Audio src={staticFile("tennessee-bound/mix.wav")} />
    </AbsoluteFill>
  );
};
