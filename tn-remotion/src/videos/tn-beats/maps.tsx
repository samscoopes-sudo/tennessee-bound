// maps.tsx — flat editorial Tennessee county choropleth (cream brand).
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BG, LAND, STROKE, INK, MUTE, ALARM, ALARMSTROKE, YELLOW, F, SERIF, cl, Frame, useBeatFade } from "./kit";
import geo from "./tn_geo.json";

const darken = (hex: string): string => {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return `#${[r, g, b].map(c => Math.round(c * 0.55).toString(16).padStart(2, "0")).join("")}`;
};

type Geo = {
  viewBox: string; W: number; H: number; outline: string;
  counties: Record<string, { fips: string; path: string; cx: number; cy: number }>;
  towns: Record<string, { x: number; y: number }>;
};
const G = geo as Geo;

export const TNMap: React.FC<{
  title?: string; highlight?: string[]; highlightColor?: string;
  pins?: { town: string; label?: string; active?: boolean }[];
  route?: [string, string]; note?: string;
}> = ({ title, highlight = [], highlightColor = ALARM, pins = [], route, note }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const fade = useBeatFade();
  const hiSet = new Set(highlight);
  const hiStroke = darken(highlightColor);

  return (
    <AbsoluteFill style={{ background: BG, opacity: fade }}>
      {(title || note) && (
        <div style={{ position: "absolute", left: 110, top: 86, right: 110, opacity: interpolate(f, [4, 20], [0, 1], cl) }}>
          {note && <div style={{ display: "inline-block", fontFamily: F, fontWeight: 700, letterSpacing: "0.1em", fontSize: 22,
            color: INK, background: YELLOW, padding: "4px 12px", marginBottom: 14, textTransform: "uppercase" }}>{note}</div>}
          {title && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 60, color: INK, lineHeight: 1.06 }}>{title}</div>}
        </div>
      )}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", marginTop: 90 }}>
        <svg viewBox={G.viewBox} width={G.W} height={G.H} style={{ overflow: "visible" }}>
          {Object.entries(G.counties).map(([name, c], i) => {
            const hi = hiSet.has(name);
            const app = interpolate(f, [6 + (i % 20) * 0.7, 24 + (i % 20) * 0.7], [0, 1], cl);
            const pop = hi ? spring({ frame: f - 34, fps, config: { damping: 10, stiffness: 170 } }) : 0;
            const sc = hi ? 1 + 0.05 * Math.sin(Math.min(1, pop) * Math.PI) : 1;
            return (
              <g key={name} opacity={app}
                transform={hi ? `translate(${c.cx} ${c.cy}) scale(${sc}) translate(${-c.cx} ${-c.cy})` : undefined}>
                <path d={c.path} fill={hi ? highlightColor : LAND}
                  stroke={hi ? hiStroke : STROKE} strokeWidth={hi ? 2.4 : 0.9} />
              </g>
            );
          })}
          {route && G.towns[route[0]] && G.towns[route[1]] && (
            <line x1={G.towns[route[0]].x} y1={G.towns[route[0]].y} x2={G.towns[route[1]].x} y2={G.towns[route[1]].y}
              stroke={ALARM} strokeWidth={5} strokeLinecap="round" strokeDasharray="4 16"
              strokeDashoffset={-(f % 20)} opacity={interpolate(f, [16, 36], [0, 1], cl)} />
          )}
          {pins.map((p, i) => {
            const t = G.towns[p.town]; if (!t) return null;
            const s = spring({ frame: f - (10 + i * 6), fps, config: { damping: 12, stiffness: 180 }, durationInFrames: 24 });
            const drop = interpolate(s, [0, 1], [-40, 0]);
            const op = interpolate(f - (10 + i * 6), [0, 6], [0, 1], cl);
            return (
              <g key={p.town} transform={`translate(${t.x} ${t.y})`} opacity={op}>
                {p.active && <circle r={9 + ((f) % 40) * 0.7} fill="none" stroke={ALARM} strokeWidth={3}
                  opacity={interpolate((f) % 40, [0, 40], [0.45, 0])} />}
                <g transform={`translate(0 ${drop})`}>
                  <circle r={p.active ? 8 : 5} fill={p.active ? ALARM : INK} stroke="#F7F4EC" strokeWidth={2} />
                  <text y={-16} textAnchor="middle" fontFamily={SERIF} fontStyle="italic"
                    fontSize={p.active ? 30 : 24} fill={INK}>{p.label ?? p.town}</text>
                </g>
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>
      <Frame />
    </AbsoluteFill>
  );
};

// 3D animated TN — tilted, extruded slab, camera ease, counties pop up (cream brand).
const DEPTH = 14;
export const Map3D: React.FC<{
  title?: string; highlight?: string[]; highlightColor?: string;
  pins?: { town: string; label?: string; active?: boolean }[]; note?: string;
}> = ({ title, highlight = [], highlightColor = ALARM, pins = [], note }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const fade = useBeatFade();
  const intro = spring({ frame: f, fps, config: { damping: 200 }, durationInFrames: 44 });
  const tilt = interpolate(intro, [0, 1], [52, 34]);
  const scale = interpolate(intro, [0, 1], [0.82, 1]);
  const spin = interpolate(intro, [0, 1], [-8, 0]);
  const driftY = Math.sin(f / 70) * 4;
  const hi = new Set(highlight);
  const hiStroke = darken(highlightColor);
  return (
    <AbsoluteFill style={{ background: BG, opacity: fade }}>
      {(title || note) && (
        <div style={{ position: "absolute", left: 110, top: 80, right: 110, zIndex: 3, opacity: interpolate(f, [6, 22], [0, 1], cl) }}>
          {note && <div style={{ display: "inline-block", fontFamily: F, fontWeight: 700, letterSpacing: "0.1em", fontSize: 22, color: INK, background: YELLOW, padding: "4px 12px", marginBottom: 12, textTransform: "uppercase" }}>{note}</div>}
          {title && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 60, color: INK, lineHeight: 1.04 }}>{title}</div>}
        </div>
      )}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `perspective(1600px) rotateX(${tilt}deg) rotateZ(${spin}deg) scale(${scale}) translateY(${driftY}px)`,
          transformOrigin: "center 58%", width: G.W, height: G.H, filter: "drop-shadow(0 46px 60px rgba(60,45,25,0.4))" }}>
          <svg viewBox={G.viewBox} width={G.W} height={G.H} style={{ overflow: "visible" }}>
            {Array.from({ length: DEPTH }).map((_, i) => (
              <path key={i} d={G.outline} transform={`translate(0 ${DEPTH - i})`} fill={i === 0 ? "#8c8475" : "#b4ac9a"} />
            ))}
            <path d={G.outline} fill="#EDE8DB" stroke={STROKE} strokeWidth={1.5} />
            {Object.entries(G.counties).map(([name, c]) => {
              const H2 = hi.has(name);
              const pop = H2 ? interpolate(spring({ frame: f - 10, fps, config: { damping: 120 }, durationInFrames: 30 }), [0, 1], [0, -12]) : 0;
              return <path key={name} d={c.path} transform={H2 ? `translate(0 ${pop})` : undefined}
                fill={H2 ? highlightColor : LAND} stroke={H2 ? hiStroke : STROKE} strokeWidth={H2 ? 2 : 0.7} />;
            })}
            {pins.map((p, i) => {
              const t = G.towns[p.town]; if (!t) return null;
              const s = spring({ frame: f - (14 + i * 6), fps, config: { damping: 12, stiffness: 180 }, durationInFrames: 24 });
              const drop = interpolate(s, [0, 1], [-50, 0]); const op = interpolate(f - (14 + i * 6), [0, 6], [0, 1], cl);
              return <g key={p.town} transform={`translate(${t.x} ${t.y})`} opacity={op}>
                {p.active && <circle r={9 + (f % 40) * 0.7} fill="none" stroke={ALARM} strokeWidth={3} opacity={interpolate(f % 40, [0, 40], [0.45, 0])} />}
                <g transform={`translate(0 ${drop})`}>
                  <circle r={p.active ? 8 : 5} fill={p.active ? ALARM : INK} stroke="#F7F4EC" strokeWidth={2} />
                  <text y={-15} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={p.active ? 30 : 23} fill={INK}
                    stroke="#F4F1EA" strokeWidth={0.6} style={{ paintOrder: "stroke" }}>{p.label ?? p.town}</text>
                </g>
              </g>;
            })}
          </svg>
        </div>
      </AbsoluteFill>
      <Frame />
    </AbsoluteFill>
  );
};

export const COUNTY_OF: Record<string, string> = {
  Memphis: "Shelby", Jellico: "Campbell", Gatlinburg: "Sevier", "Pigeon Forge": "Sevier",
  Clarksville: "Montgomery", Linden: "Perry", Nashville: "Davidson", Erwin: "Unicoi",
  Cookeville: "Putnam", Crossville: "Cumberland", Morristown: "Hamblen",
  Knoxville: "Knox", Chattanooga: "Hamilton", Waverly: "Humphreys",
  Dyersburg: "Dyer", Cleveland: "Bradley", McMinnville: "Warren",
  Copperhill: "Polk", Turtletown: "Polk", Benton: "Polk",
};
