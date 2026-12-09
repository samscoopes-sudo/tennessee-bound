// charts.tsx — animated infographics: big counting stat, bar comparison, ratio blocks, gauge.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from "remotion";
import { C, FONT_DISPLAY, FONT_COND, FONT_BODY } from "./kit";

const fmt = (n: number, decimals = 0) =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export const BigStat: React.FC<{
  prefix?: string; value: number; decimals?: number; suffix?: string;
  label?: string; sub?: string; color?: string;
}> = ({ prefix = "", value, decimals = 0, suffix = "", label, sub, color = C.gold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = interpolate(frame, [4, 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const shown = value * t;
  const pop = spring({ frame, fps, config: { damping: 120 }, durationInFrames: 24 });
  return (
    <AbsoluteFill style={{ background: C.bg, alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: color }} />
      <div style={{ textAlign: "center", transform: `scale(${interpolate(pop, [0, 1], [0.86, 1])})`, padding: "0 120px" }}>
        {label ? <div style={{ fontFamily: FONT_COND, fontSize: 36, fontWeight: 700, letterSpacing: 2, color: C.sub, textTransform: "uppercase" }}>{label}</div> : null}
        <div style={{ fontFamily: FONT_COND, fontWeight: 700, fontSize: 290, lineHeight: 0.9, color }}>
          {prefix}{fmt(shown, decimals)}{suffix}
        </div>
        {sub ? <div style={{ fontFamily: FONT_BODY, fontSize: 40, fontWeight: 500, color: C.ink, marginTop: 14, maxWidth: 1300, marginLeft: "auto", marginRight: "auto" }}>{sub}</div> : null}
      </div>
    </AbsoluteFill>
  );
};

export const BarCompare: React.FC<{
  title?: string; unit?: string; bars: { label: string; value: number; color?: string }[];
  valueFmt?: (n: number) => string;
}> = ({ title, unit = "", bars, valueFmt }) => {
  const frame = useCurrentFrame();
  const max = Math.max(...bars.map((b) => b.value)) * 1.08;
  const fmtv = valueFmt ?? ((n: number) => fmt(n));
  return (
    <AbsoluteFill style={{ background: C.bg, padding: "120px 160px", justifyContent: "center" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: C.gold }} />
      {title ? <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, color: C.ink, marginBottom: 54, lineHeight: 1.04 }}>{title}</div> : null}
      <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
        {bars.map((b, i) => {
          const grow = interpolate(frame, [6 + i * 6, 34 + i * 6], [0, b.value / max], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
          const shownVal = interpolate(frame, [6 + i * 6, 34 + i * 6], [0, b.value], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
          const col = b.color ?? C.gold;
          return (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                <span style={{ fontFamily: FONT_COND, fontSize: 38, letterSpacing: 1, color: C.ink, textTransform: "uppercase" }}>{b.label}</span>
                <span style={{ fontFamily: FONT_COND, fontWeight: 700, fontSize: 48, color: col }}>{fmtv(shownVal)}{unit}</span>
              </div>
              <div style={{ height: 40, background: "#E3DED3", border: "1px solid #CFC7B6", overflow: "hidden" }}>
                <div style={{ width: `${grow * 100}%`, height: "100%", background: col }} />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Proportional ratio blocks (e.g. 4,000 residents vs 12,000,000 visitors)
export const Ratio: React.FC<{
  title?: string;
  left: { n: number; label: string; color?: string };
  right: { n: number; label: string; color?: string };
}> = ({ title, left, right }) => {
  const frame = useCurrentFrame();
  const total = left.n + right.n;
  const lp = left.n / total, rp = right.n / total;
  const rev = interpolate(frame, [8, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const lc = left.color ?? C.green, rc = right.color ?? C.danger;
  return (
    <AbsoluteFill style={{ background: C.bg, padding: "120px 150px", justifyContent: "center" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: C.gold }} />
      {title ? <div style={{ fontFamily: FONT_DISPLAY, fontSize: 62, color: C.ink, marginBottom: 40, textAlign: "center", lineHeight: 1.04 }}>{title}</div> : null}
      <div style={{ display: "flex", height: 260, borderRadius: 16, overflow: "hidden", border: `1px solid ${C.line}` }}>
        <div style={{ width: `${Math.max(lp * 100, 4)}%`, background: lc, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: FONT_COND, fontWeight: 700, fontSize: 56, color: "#F7F4EC" }}>{fmt(left.n)}</div>
        </div>
        <div style={{ width: `${rp * 100}%`, background: rc, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: rev }}>
          <div style={{ fontFamily: FONT_COND, fontWeight: 700, fontSize: 70, color: "#F7F4EC" }}>{fmt(right.n)}</div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>
        <div style={{ fontFamily: FONT_COND, fontSize: 36, color: lc, letterSpacing: 2, textTransform: "uppercase" }}>{left.label}</div>
        <div style={{ fontFamily: FONT_COND, fontSize: 36, color: rc, letterSpacing: 2, textTransform: "uppercase" }}>{right.label}</div>
      </div>
    </AbsoluteFill>
  );
};
