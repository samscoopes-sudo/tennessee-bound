// Beat 1 — US states map, Tennessee flagged #50 (CNBC worst-state). Editorial + Vox-yellow highlight.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { geoAlbersUsa, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import us from "us-atlas/counties-10m.json";

const W = 1920, H = 1080;
const statesFC = feature(us as any, (us as any).objects.states) as any;
const proj = geoAlbersUsa().fitExtent([[90, 150], [W - 90, H - 170]], statesFC);
const path = geoPath(proj as any);
const isTN = (id: any) => String(id).padStart(2, "0") === "47";

const BG = "#F4F1EA", LAND = "#E3DED3", LANDSTROKE = "#FBFAF7", INK = "#23201B", MUTE = "#5B564C";
const ALARM = "#C0282D", ALARMSTROKE = "#7E1317", ACCENT = "#C0282D", YELLOW = "#FFD400";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const MapUSA: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tn = statesFC.features.find((f2: any) => isTN(f2.id));
  const [cx, cy] = tn ? path.centroid(tn) : [W / 2, H / 2];

  const eyebrow = interpolate(f, [0, 16], [0, 1], cl);
  const mapOp = interpolate(f, [10, 40], [0, 1], cl);
  const mapY = interpolate(f, [10, 40], [18, 0], { ...cl, easing: Easing.out(Easing.cubic) });
  const h1 = interpolate(f, [22, 46], [0, 1], cl);
  const h2 = interpolate(f, [34, 58], [0, 1], cl);
  const hiW = interpolate(f, [48, 72], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  // TN snap-in pop + flash
  const pop = spring({ frame: f - 54, fps, config: { damping: 9, stiffness: 180, mass: 0.6 } });
  const tnScale = f < 54 ? 1 : 1 + 0.07 * Math.sin(Math.min(1, pop) * Math.PI);
  const flash = interpolate(f, [54, 60, 78], [0, 0.55, 0], cl);
  const tnFill = interpolate(f, [40, 56], [0, 1], cl); // grey -> red
  // leader + badge
  const lead = interpolate(f, [66, 86], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const badge = spring({ frame: f - 74, fps, config: { damping: 12, stiffness: 150 } });
  const badgeScale = interpolate(badge, [0, 1], [1.35, 1]);
  const badgeOp = interpolate(f, [74, 84], [0, 1], cl);

  const leadX2 = cx + 150, leadY2 = cy + 150;

  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg width={W} height={H} style={{ position: "absolute", opacity: mapOp, transform: `translateY(${mapY}px)` }}>
        {statesFC.features.map((ft: any) => !isTN(ft.id) && (
          <path key={ft.id} d={path(ft) || undefined} fill={LAND} stroke={LANDSTROKE} strokeWidth={1.2} />
        ))}
        {/* TN with snap pop + grey->red + flash */}
        <g transform={`translate(${cx} ${cy}) scale(${tnScale}) translate(${-cx} ${-cy})`}>
          <path d={tn ? path(tn) || undefined : undefined}
            fill={`color-mix(in srgb, ${LAND} ${(1 - tnFill) * 100}%, ${ALARM} ${tnFill * 100}%)`}
            stroke={ALARMSTROKE} strokeWidth={2.5 * tnFill} />
          <path d={tn ? path(tn) || undefined : undefined} fill="#ffffff" opacity={flash} />
        </g>
        {/* leader line (draws) */}
        <line x1={cx} y1={cy} x2={cx + (leadX2 - cx) * lead} y2={cy + (leadY2 - cy) * lead} stroke={INK} strokeWidth={2} />
        <circle cx={cx} cy={cy} r={6} fill={INK} opacity={lead > 0 ? 1 : 0} />
      </svg>

      {/* #50 badge */}
      <div style={{ position: "absolute", left: leadX2, top: leadY2 - 40, display: "flex", alignItems: "baseline", gap: 14, opacity: badgeOp, transform: `scale(${badgeScale})`, transformOrigin: "left center" }}>
        <span style={{ fontFamily: "'Oswald','Arial Narrow',sans-serif", fontWeight: 700, fontSize: 150, color: ALARM, lineHeight: 0.9 }}>#50</span>
        <span style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 40, color: INK }}>of 50</span>
      </div>

      {/* eyebrow + headline */}
      <div style={{ position: "absolute", left: 110, top: 90, maxWidth: 780 }}>
        <div style={{ fontFamily: "'Oswald','Arial Narrow',sans-serif", fontWeight: 600, letterSpacing: "0.22em", fontSize: 24, color: ACCENT, opacity: eyebrow }}>CNBC · AMERICA'S TOP STATES 2026</div>
        <div style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 68, color: INK, lineHeight: 1.08, marginTop: 14 }}>
          <div style={{ opacity: h1, transform: `translateY(${(1 - h1) * 10}px)` }}>Tennessee ranked the</div>
          <div style={{ position: "relative", display: "inline-block", opacity: h2, transform: `translateY(${(1 - h2) * 10}px)`, marginTop: 4 }}>
            {/* Vox yellow highlighter behind "worst state" */}
            <span style={{ position: "absolute", left: -8, top: "0.14em", height: "0.86em", width: hiW * 338, background: YELLOW, zIndex: 0, transform: "rotate(-0.6deg)", borderRadius: 2 }} />
            <span style={{ position: "relative", zIndex: 1 }}>worst state</span><span> to live.</span>
          </div>
        </div>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 30, color: MUTE, marginTop: 16, opacity: h1 }}>Quality of life — all fifty states scored.</div>
      </div>

      <div style={{ position: "absolute", inset: 48, border: "1px solid rgba(35,32,27,0.14)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
