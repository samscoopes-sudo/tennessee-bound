// Reusable TN county choropleth (editorial). Props drive highlights / labels / caption.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { geoAlbers, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import us from "us-atlas/counties-10m.json";

const W = 1920, H = 1080;
const allCounties = (feature(us as any, (us as any).objects.counties) as any).features;
const fips = (f: any) => String(f.id).padStart(5, "0");
const tnCounties = allCounties.filter((f: any) => fips(f).startsWith("47"));
const tnFC = { type: "FeatureCollection", features: tnCounties } as any;
const proj = geoAlbers().rotate([86, 0]).fitExtent([[110, 230], [W - 110, H - 120]], tnFC);
const path = geoPath(proj as any);

const BG = "#F4F1EA", LAND = "#E3DED3", STROKE = "#CFC7B6", INK = "#23201B", MUTE = "#5B564C";
const ALARM = "#C0282D", ALARMSTROKE = "#7E1317", ACCENT = "#C0282D", YELLOW = "#FFD400";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// county name -> FIPS (the ones the script references)
export const TNF = { Clay: "47027", Meigs: "47121", Williamson: "47187", Cocke: "47029", Davidson: "47037", Knox: "47093" };

export type MapTNProps = {
  highlight?: string[];          // FIPS to flag alarm-red
  labels?: { fips: string; text: string }[];
  eyebrow?: string; title?: React.ReactNode; caption?: string;
  drawIn?: boolean;              // stagger counties in
};

export const MapTN: React.FC<MapTNProps> = ({ highlight = [], labels = [], eyebrow, title, caption, drawIn = true }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hi = new Set(highlight);
  const titleOp = interpolate(f, [4, 22], [0, 1], cl);

  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {tnCounties.map((c: any, i: number) => {
          const isHi = hi.has(fips(c));
          const app = drawIn ? interpolate(f, [8 + (i % 20) * 0.8, 28 + (i % 20) * 0.8], [0, 1], cl) : 1;
          const pop = isHi ? spring({ frame: f - 40, fps, config: { damping: 10, stiffness: 170 } }) : 0;
          const [cx, cy] = path.centroid(c);
          return (
            <g key={fips(c)} transform={isHi ? `translate(${cx} ${cy}) scale(${1 + 0.06 * Math.sin(Math.min(1, pop) * Math.PI)}) translate(${-cx} ${-cy})` : undefined} opacity={app}>
              <path d={path(c) || undefined} fill={isHi ? ALARM : LAND} stroke={isHi ? ALARMSTROKE : STROKE} strokeWidth={isHi ? 2.4 : 0.9} />
            </g>
          );
        })}
        {/* labels with leader dots */}
        {labels.map((lb, i) => {
          const c = tnCounties.find((x: any) => fips(x) === lb.fips);
          if (!c) return null;
          const [cx, cy] = path.centroid(c);
          const op = interpolate(f, [44 + i * 4, 60 + i * 4], [0, 1], cl);
          return (
            <g key={lb.fips} opacity={op}>
              <circle cx={cx} cy={cy} r={5} fill={INK} />
              <text x={cx + 12} y={cy - 10} fontFamily="Georgia, serif" fontStyle="italic" fontSize={30} fill={INK}>{lb.text}</text>
            </g>
          );
        })}
      </svg>

      {(eyebrow || title) && (
        <div style={{ position: "absolute", left: 110, top: 86, maxWidth: 1000, opacity: titleOp }}>
          {eyebrow && <div style={{ fontFamily: "'Oswald','Arial Narrow',sans-serif", fontWeight: 600, letterSpacing: "0.22em", fontSize: 23, color: ACCENT }}>{eyebrow}</div>}
          {title && <div style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 60, color: INK, lineHeight: 1.06, marginTop: 12 }}>{title}</div>}
          {caption && <div style={{ fontFamily: "Georgia, serif", fontSize: 28, color: MUTE, marginTop: 12 }}>{caption}</div>}
        </div>
      )}
      <div style={{ position: "absolute", inset: 48, border: "1px solid rgba(35,32,27,0.14)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

// test composition wrapper
export const MapTNTest: React.FC = () => (
  <MapTN eyebrow="TENNESSEE · 95 COUNTIES" title={<>Ninety-five counties. One <span style={{ color: ALARM }}>enormous</span> gap.</> as any}
    highlight={[TNF.Clay]} labels={[{ fips: TNF.Clay, text: "Clay Co. — Celina" }]} />
);
