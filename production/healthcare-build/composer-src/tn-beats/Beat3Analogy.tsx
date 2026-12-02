// Beat 3 — hospital-temperature analogy. Editorial kinetic type + thermometer + "rooms".
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const BG = "#F4F1EA", INK = "#23201B", MUTE = "#5B564C", ACCENT = "#C0282D", YELLOW = "#FFD400";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Thermo: React.FC<{ fill: number }> = ({ fill }) => (
  <svg width={120} height={300} viewBox="0 0 120 300">
    <rect x={48} y={20} width={24} height={210} rx={12} fill="#EDE8DD" stroke={INK} strokeWidth={3} />
    <circle cx={60} cy={250} r={34} fill="#EDE8DD" stroke={INK} strokeWidth={3} />
    <circle cx={60} cy={250} r={22} fill={ACCENT} />
    <rect x={54} y={230 - fill * 200} width={12} height={fill * 200 + 20} rx={6} fill={ACCENT} />
  </svg>
);

export const Beat3Analogy: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const eye = interpolate(f, [0, 14], [0, 1], cl);
  const l1 = interpolate(f, [16, 40], [0, 1], cl);
  const therm = interpolate(f, [30, 70], [0, 1], { ...cl });
  const rooms = (i: number) => spring({ frame: f - (80 + i * 5), fps, config: { damping: 13, stiffness: 180 } });
  const payoff = interpolate(f, [120, 140], [0, 1], cl);
  const hiW = interpolate(f, [140, 164], [0, 1], cl);

  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: "absolute", left: 110, top: 86, opacity: eye }}>
        <div style={{ fontFamily: "'Oswald','Arial Narrow',sans-serif", fontWeight: 600, letterSpacing: "0.22em", fontSize: 24, color: ACCENT }}>ONE NUMBER FOR A WHOLE STATE</div>
      </div>

      {/* statement */}
      <div style={{ position: "absolute", left: 110, top: 190, width: 980, opacity: l1, transform: `translateY(${(1 - l1) * 12}px)`, fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 58, color: INK, lineHeight: 1.12 }}>
        "Worst state to live" is like<br />the <span style={{ color: ACCENT }}>average temperature</span><br />of a hospital.
      </div>

      {/* thermometer */}
      <div style={{ position: "absolute", left: 1280, top: 150, opacity: interpolate(f, [26, 44], [0, 1], cl) }}>
        <Thermo fill={therm} />
      </div>

      {/* rooms — most grey, one red (the room you're in) */}
      <div style={{ position: "absolute", left: 1150, top: 520, display: "grid", gridTemplateColumns: "repeat(6, 70px)", gap: 14 }}>
        {Array.from({ length: 18 }).map((_, i) => {
          const s = Math.min(1, rooms(i)); const isYou = i === 10;
          return <div key={i} style={{ width: 70, height: 54, background: isYou ? ACCENT : "#E0DACB", border: `2px solid ${isYou ? "#7E1317" : "#CFC7B6"}`, opacity: s, transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})` }} />;
        })}
      </div>
      <div style={{ position: "absolute", left: 1150, top: 500, opacity: interpolate(f, [120, 140], [0, 1], cl), fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 24, color: MUTE }}>…your county</div>

      {/* payoff */}
      <div style={{ position: "absolute", left: 110, top: 760, width: 1000, opacity: payoff, fontFamily: "Georgia, serif", fontSize: 44, color: INK, lineHeight: 1.2 }}>
        It says nothing about&nbsp;
        <span style={{ position: "relative", display: "inline-block" }}>
          <span style={{ position: "absolute", left: -4, top: "0.12em", height: "0.84em", width: `${hiW * 100}%`, background: YELLOW, zIndex: 0, transform: "rotate(-0.5deg)" }} />
          <span style={{ position: "relative", zIndex: 1, fontWeight: 700 }}>the room you're standing in.</span>
        </span>
      </div>
      <div style={{ position: "absolute", inset: 48, border: "1px solid rgba(35,32,27,0.14)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
