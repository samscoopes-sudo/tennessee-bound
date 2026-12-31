// charts.tsx — animated infographics: big counting stat, bar comparison, ratio blocks, gauge.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from "remotion";
import { C, FONT_DISPLAY, FONT_COND, FONT_BODY, Frame, useBeatFade, HL } from "./kit";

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
  title?: string; prefix?: string; unit?: string; bars: { label: string; value: number; color?: string }[];
  valueFmt?: (n: number) => string;
}> = ({ title, prefix = "", unit = "", bars, valueFmt }) => {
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
                <span style={{ fontFamily: FONT_COND, fontWeight: 700, fontSize: 48, color: col }}>{prefix}{fmtv(shownVal)}{unit}</span>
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

const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: C.bg, opacity: useBeatFade(), padding: "110px 140px" }}>{children}<Frame /></AbsoluteFill>
);
const Head: React.FC<{ eye?: string; title?: string; accent?: string }> = ({ eye, title, accent = C.danger }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ opacity: interpolate(f, [2, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
      {eye && <div style={{ fontFamily: FONT_COND, fontWeight: 700, letterSpacing: "0.22em", fontSize: 23, color: accent, textTransform: "uppercase" }}>{eye}</div>}
      {title && <div style={{ fontFamily: FONT_DISPLAY, fontSize: 56, color: C.ink, lineHeight: 1.06, marginTop: 10 }}>{title}</div>}
    </div>
  );
};

// ISOTYPE / PICTOGRAPH — count shown as a grid of glyphs filling in.
export const Pictograph: React.FC<{ eye?: string; title?: string; count: number; total?: number; glyph?: string; color?: string; label?: string; perRow?: number }> =
  ({ eye, title, count, total, glyph = "▮", color = C.danger, label, perRow = 15 }) => {
    const f = useCurrentFrame();
    const shownN = Math.round(interpolate(f, [12, 50], [0, count], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
    const N = total ?? count;
    const cells = Math.min(N, 60);
    return (
      <Shell>
        <Head eye={eye} title={title} accent={color} />
        <div style={{ position: "absolute", left: 140, top: 300, fontFamily: FONT_COND, fontWeight: 700, fontSize: 150, color, lineHeight: 1 }}>{shownN}{total ? <span style={{ fontSize: 60, color: C.sub }}>&nbsp;/ {total}</span> : null}</div>
        <div style={{ position: "absolute", left: 140, top: 470, width: 1640, display: "flex", flexWrap: "wrap", gap: 14 }}>
          {Array.from({ length: cells }).map((_, i) => {
            const on = i < Math.round(interpolate(f, [16, 56], [0, Math.min(count, cells)], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
            const pop = spring({ frame: f - (16 + i * 2), fps: 30, config: { damping: 12, stiffness: 200 } });
            return <div key={i} style={{ fontSize: 56, color: on ? color : "#D8D2C3", transform: `scale(${on ? Math.min(1, pop) : 1})` }}>{glyph}</div>;
          })}
        </div>
        {label && <div style={{ position: "absolute", left: 140, bottom: 110, width: 1500, fontFamily: FONT_BODY, fontStyle: "italic", fontSize: 34, color: C.sub, opacity: interpolate(f, [60, 85], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{label}</div>}
      </Shell>
    );
  };

// DONUT / RING — a percentage as a filling arc.
export const Donut: React.FC<{ eye?: string; title?: string; pct: number; label?: string; color?: string; sub?: string }> =
  ({ eye, title, pct, label, color = C.danger, sub }) => {
    const f = useCurrentFrame();
    const p = interpolate(f, [14, 60], [0, Math.min(pct, 100) / 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
    const r = 180, C2 = 2 * Math.PI * r;
    const shown = Math.round(interpolate(f, [14, 60], [0, pct], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
    return (
      <Shell>
        <Head eye={eye} title={title} accent={color} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center" }}>
          <svg width={480} height={480} viewBox="0 0 480 480">
            <circle cx={240} cy={240} r={r} fill="none" stroke="#E3DED3" strokeWidth={46} />
            <circle cx={240} cy={240} r={r} fill="none" stroke={color} strokeWidth={46} strokeLinecap="round"
              strokeDasharray={C2} strokeDashoffset={C2 * (1 - p)} transform="rotate(-90 240 240)" />
            <text x={240} y={232} textAnchor="middle" fontFamily={FONT_COND} fontWeight={700} fontSize={130} fill={color}>{shown}%</text>
            {label && <text x={240} y={300} textAnchor="middle" fontFamily={FONT_COND} fontWeight={600} fontSize={26} fill={C.sub} letterSpacing={2}>{label}</text>}
          </svg>
        </div>
        {sub && <div style={{ position: "absolute", left: 140, right: 140, bottom: 100, textAlign: "center", fontFamily: FONT_BODY, fontStyle: "italic", fontSize: 34, color: C.sub, opacity: interpolate(f, [60, 85], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{sub}</div>}
      </Shell>
    );
  };

// TREND — a rising line over time (draw-on), with an end marker.
export const Trend: React.FC<{ eye?: string; title?: string; points: { x: string; y: number }[]; color?: string; unit?: string; note?: string; prefix?: string }> =
  ({ eye, title, points, color = C.danger, unit = "", note, prefix = "" }) => {
    const f = useCurrentFrame();
    const W = 1640, H = 430, x0 = 160, y0 = 740, pad = 40;
    const xs = points.map((_, i) => x0 + (i / (points.length - 1)) * (W - pad));
    const maxY = Math.max(...points.map((p) => p.y)) * 1.1;
    const ys = points.map((p) => y0 - (p.y / maxY) * H);
    const draw = interpolate(f, [16, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
    const nShown = Math.max(1, Math.floor(draw * points.length));
    let d = `M${xs[0]} ${ys[0]}`;
    for (let i = 1; i < points.length; i++) d += ` L${xs[i]} ${ys[i]}`;
    const fmt = (n: number) => prefix + Math.round(n).toLocaleString() + unit;
    return (
      <Shell>
        <Head eye={eye} title={title} accent={color} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={x0} y1={y0} x2={x0 + W - pad} y2={y0} stroke="#CFC7B6" strokeWidth={2} />
          <path d={d} fill="none" stroke={color} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
          {points.map((p, i) => i < nShown && (
            <g key={i}>
              <circle cx={xs[i]} cy={ys[i]} r={8} fill={color} />
              <text x={xs[i]} y={y0 + 38} textAnchor="middle" fontFamily={FONT_COND} fontSize={24} fill={C.sub}>{p.x}</text>
            </g>
          ))}
          {nShown >= points.length && (
            <text x={xs[xs.length - 1]} y={ys[ys.length - 1] - 24} textAnchor="end" fontFamily={FONT_COND} fontWeight={700} fontSize={48} fill={color}>{fmt(points[points.length - 1].y)}</text>
          )}
          <text x={x0} y={ys[0] - 20} fontFamily={FONT_COND} fontWeight={700} fontSize={34} fill={C.sub}>{fmt(points[0].y)}</text>
        </svg>
        {note && <div style={{ position: "absolute", left: 160, bottom: 110, width: 1500, fontFamily: FONT_BODY, fontStyle: "italic", fontSize: 32, color: C.sub, opacity: interpolate(f, [70, 95], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{note}</div>}
      </Shell>
    );
  };

// GAUGE — a single value on a 180° dial (vs a max).
export const Gauge: React.FC<{ eye?: string; title?: string; value: number; min?: number; max: number; unit?: string; label?: string; color?: string }> =
  ({ eye, title, value, min = 0, max, unit = "", label, color = C.danger }) => {
    const f = useCurrentFrame();
    const p = interpolate(f, [16, 64], [0, (value - min) / (max - min)], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
    const ang = -90 + p * 180;
    const shown = interpolate(f, [16, 64], [min, value], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
    const cx = 960, cy = 640, r = 300;
    const arc = (a0: number, a1: number) => {
      const p0 = [cx + r * Math.cos((a0 - 90) * Math.PI / 180), cy + r * Math.sin((a0 - 90) * Math.PI / 180)];
      const p1 = [cx + r * Math.cos((a1 - 90) * Math.PI / 180), cy + r * Math.sin((a1 - 90) * Math.PI / 180)];
      return `M${p0[0]} ${p0[1]} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1[0]} ${p1[1]}`;
    };
    return (
      <Shell>
        <Head eye={eye} title={title} accent={color} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={arc(0, 180)} fill="none" stroke="#E3DED3" strokeWidth={40} strokeLinecap="round" />
          <path d={arc(0, 0 + p * 180)} fill="none" stroke={color} strokeWidth={40} strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={cx + (r - 30) * Math.cos((ang - 90) * Math.PI / 180)} y2={cy + (r - 30) * Math.sin((ang - 90) * Math.PI / 180)} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={16} fill={C.ink} />
          <text x={cx} y={cy - 70} textAnchor="middle" fontFamily={FONT_COND} fontWeight={700} fontSize={120} fill={color}>{Math.round(shown).toLocaleString()}{unit}</text>
        </svg>
        {label && <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, textAlign: "center", fontFamily: FONT_BODY, fontStyle: "italic", fontSize: 34, color: C.sub, opacity: interpolate(f, [64, 88], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{label}</div>}
      </Shell>
    );
  };
