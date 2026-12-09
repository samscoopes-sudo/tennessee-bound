// mgfx.tsx — bespoke motion-graphic motifs in the cream editorial brand.
// Dispatcher MGFX({motif,title,sub,accent,data}) — matched to narration lines.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, random, Easing } from "remotion";
import { BG, LAND, STROKE, INK, MUTE, ALARM, ALARMSTROKE, ACCENT, YELLOW, GOOD, F, SERIF, cl, ease, Frame, useBeatFade } from "./kit";

const TitleBlock: React.FC<{ title?: string; sub?: string; accent?: string }> = ({ title, sub, accent = ACCENT }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [2, 16], [0, 1], cl);
  const y = interpolate(f, [2, 16], [18, 0], ease);
  if (!title && !sub) return null;
  return (
    <div style={{ position: "absolute", left: 110, top: 86, right: 110, opacity: op, transform: `translateY(${y}px)` }}>
      {sub && <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.22em", fontSize: 23, color: accent, marginBottom: 12, textTransform: "uppercase" }}>{sub}</div>}
      {title && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 60, color: INK, lineHeight: 1.06, maxWidth: 1500 }}>{title}</div>}
    </div>
  );
};
const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: BG, opacity: useBeatFade() }}>{children}<Frame /></AbsoluteFill>
);

// ARTICLE / HEADLINE clipping
const Headline: React.FC<any> = ({ title, sub, data = {}, accent = ACCENT }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 160 }, durationInFrames: 30 });
  const rot = interpolate(s, [0, 1], [-3.5, -1.5]);
  const rise = interpolate(s, [0, 1], [70, 0]);
  const head = data.headline ?? "BREAKING";
  const outlet = data.outlet ?? "THE TENNESSEE RECORD";
  return (
    <Shell>
      <TitleBlock title={title} sub={sub} accent={accent} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 1180, background: "#FBF9F3", color: INK, border: `1px solid ${STROKE}`, padding: "44px 54px",
          transform: `rotate(${rot}deg) translateY(${rise}px)`, boxShadow: "0 30px 70px rgba(60,45,25,0.22)", marginTop: 120 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: `3px solid ${INK}`, paddingBottom: 10 }}>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: 34, letterSpacing: "0.04em" }}>{outlet}</span>
            <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 22, color: MUTE }}>{data.dateline ?? ""}</span>
          </div>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 70, lineHeight: 1.04, marginTop: 20 }}>
            <TypeIn text={head} start={10} cps={0.7} /></div>
          <div style={{ marginTop: 24, display: "flex", gap: 30 }}>
            <div style={{ flex: 1 }}>
              {Array.from({ length: data.lines ?? 5 }).map((_, i) => {
                const w = 100 - ((i * 37) % 30);
                const op = interpolate(f, [26 + i * 4, 34 + i * 4], [0, 1], cl);
                return <div key={i} style={{ height: 13, background: "#D8D2C3", margin: "14px 0", width: `${w}%`, opacity: op }} />;
              })}
            </div>
            <div style={{ width: 300, height: 190, background: "#D8D2C3", border: `1px solid ${STROKE}`, opacity: interpolate(f, [20, 32], [0, 1], cl) }} />
          </div>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};
const TypeIn: React.FC<{ text: string; start: number; cps: number }> = ({ text, start, cps }) => {
  const f = useCurrentFrame();
  return <>{text.slice(0, Math.max(0, Math.floor((f - start) * cps)))}</>;
};

// ROAD / TRAFFIC — editorial top-down on paper
const Road: React.FC<any> = ({ title, sub, accent = ALARM }) => {
  const f = useCurrentFrame();
  return (
    <Shell>
      <TitleBlock title={title} sub={sub} accent={accent} />
      <AbsoluteFill style={{ justifyContent: "flex-end" }}>
        <svg viewBox="0 0 1920 1080" width="1920" height="1080">
          <polygon points="770,470 1150,470 1560,1040 360,1040" fill={LAND} stroke={STROKE} strokeWidth={2} />
          {Array.from({ length: 9 }).map((_, i) => {
            const p = ((f * 0.012 + i / 9) % 1); const y = 470 + p * 560; const w = 5 + p * 40; const h = 16 + p * 60;
            return <rect key={i} x={960 - w / 2} y={y} width={w} height={h} fill={YELLOW} stroke={ALARMSTROKE} strokeWidth={0.5} rx={2} />;
          })}
          {[0.3, 0.46, 0.62, 0.78].map((p, i) => {
            const y = 470 + p * 560; const w = 70 + p * 150; const j = Math.sin((f + i * 20) / 18) * 2;
            return <g key={i} transform={`translate(${960 - w / 2 + (i % 2 ? 46 : -46)} ${y + j})`}>
              <rect width={w} height={w * 0.5} rx={10} fill={INK} />
              <rect x={w * 0.08} y={w * 0.37} width={w * 0.16} height={w * 0.11} rx={3} fill={ALARM} />
              <rect x={w * 0.76} y={w * 0.37} width={w * 0.16} height={w * 0.11} rx={3} fill={ALARM} /></g>;
          })}
        </svg>
      </AbsoluteFill>
    </Shell>
  );
};

// MOUNTAIN ridges — paper tones
const Mountain: React.FC<any> = ({ title, sub, accent = GOOD }) => {
  const f = useCurrentFrame();
  const ridge = (yb: number, amp: number, fill: string, ph: number, sp: number) => {
    let d = `M0 1080 L0 ${yb}`;
    for (let x = 0; x <= 1920; x += 60) d += ` L${x} ${yb + Math.sin(x / 230 + ph + f * sp) * amp + Math.cos(x / 90) * amp * 0.3}`;
    return <path d={d + " L1920 1080 Z"} fill={fill} />;
  };
  return (
    <Shell>
      <TitleBlock title={title} sub={sub} accent={accent} />
      <AbsoluteFill>
        <svg viewBox="0 0 1920 1080" width="1920" height="1080">
          {ridge(660, 60, "#D8D2C3", 0, 0.004)}
          {ridge(760, 90, "#C9C2B0", 2, 0.006)}
          {ridge(880, 120, "#B9B19D", 4, 0.009)}
        </svg>
      </AbsoluteFill>
    </Shell>
  );
};

// HOUSE + stamp
const House: React.FC<any> = ({ title, sub, data = {}, accent = ACCENT }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 120 }, durationInFrames: 26 });
  const stamp = spring({ frame: f - 18, fps, config: { damping: 8, stiffness: 140 }, durationInFrames: 24 });
  return (
    <Shell>
      <TitleBlock title={title} sub={sub} accent={accent} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <svg viewBox="0 0 700 560" width="640" height="512" style={{ transform: `scale(${interpolate(s, [0, 1], [0.86, 1])})`, marginTop: 80 }}>
          <polygon points="350,60 640,290 60,290" fill={INK} />
          <rect x="120" y="290" width="460" height="230" fill={LAND} stroke={INK} strokeWidth="6" />
          <rect x="300" y="380" width="100" height="140" fill={INK} />
          <rect x="170" y="340" width="90" height="80" fill="#F7F4EC" stroke={INK} strokeWidth="5" />
          <rect x="440" y="340" width="90" height="80" fill="#F7F4EC" stroke={INK} strokeWidth="5" />
        </svg>
        <div style={{ position: "absolute", transform: `rotate(-12deg) scale(${interpolate(stamp, [0, 1], [2.2, 1])})`,
          opacity: interpolate(f, [18, 24], [0, 1], cl), border: `8px solid ${ALARM}`, color: ALARM,
          fontFamily: F, fontWeight: 700, fontSize: 84, padding: "4px 28px", marginTop: 70 }}>{data.tag ?? "PAID OFF"}</div>
      </AbsoluteFill>
    </Shell>
  );
};

// HOSPITAL pulse (flatline on closure)
const Hospital: React.FC<any> = ({ title, sub, data = {}, accent = ALARM }) => {
  const f = useCurrentFrame(); const flat = data.flatline; const Wd = 1500; const mid = 300;
  let d = `M0 ${mid}`;
  for (let x = 0; x <= Wd; x += 4) {
    const bx = (x + f * 6) % 300; let y = mid;
    if (!flat || x < Wd * 0.55) if (bx > 150 && bx < 182) { const k = (bx - 150) / 32; y = mid - Math.sin(k * Math.PI) * 150 * (k < 0.5 ? 1 : -0.5); }
    d += ` L${x} ${y}`;
  }
  return (
    <Shell>
      <TitleBlock title={title} sub={sub} accent={accent} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <svg viewBox={`0 0 ${Wd} 600`} width={Wd} height={600} style={{ marginTop: 40 }}>
          <line x1={0} y1={mid} x2={Wd} y2={mid} stroke={STROKE} strokeWidth={1} />
          <path d={d} fill="none" stroke={flat ? MUTE : GOOD} strokeWidth={6} strokeLinejoin="round" />
          <g opacity={0.14} transform={`translate(${Wd / 2 - 60} ${mid - 330})`}>
            <rect x={44} width={32} height={120} fill={ALARM} /><rect y={44} width={120} height={32} fill={ALARM} /></g>
        </svg>
      </AbsoluteFill>
    </Shell>
  );
};

// FLOOD — rising water over a house (paper)
const Flood: React.FC<any> = ({ title, sub, accent = "#2D6F99" }) => {
  const f = useCurrentFrame();
  const level = interpolate(f, [20, 110], [1000, 500], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const wave = (off: number, amp: number, col: string, op: number) => {
    let d = `M0 1080 L0 ${level + off}`;
    for (let x = 0; x <= 1920; x += 40) d += ` L${x} ${level + off + Math.sin(x / 120 + f / 10) * amp}`;
    return <path d={d + " L1920 1080 Z"} fill={col} opacity={op} />;
  };
  return (
    <Shell>
      <TitleBlock title={title} sub={sub} accent={accent} />
      <AbsoluteFill>
        <svg viewBox="0 0 1920 1080" width="1920" height="1080">
          <g fill={INK}><rect x="860" y="560" width="200" height="200" /><polygon points="840,560 960,470 1080,560" /></g>
          {wave(42, 14, "#4C8CB0", 0.55)}
          {wave(0, 20, accent, 0.85)}
        </svg>
      </AbsoluteFill>
    </Shell>
  );
};

// FIRE — embers over a warm paper band
const Fire: React.FC<any> = ({ title, sub, accent = "#C85A1E" }) => {
  const f = useCurrentFrame();
  return (
    <Shell>
      <TitleBlock title={title} sub={sub} accent={ALARM} />
      <AbsoluteFill>
        <svg viewBox="0 0 1920 1080" width="1920" height="1080">
          {Array.from({ length: 60 }).map((_, i) => {
            const sx = random("x" + i) * 1920; const sp = 0.4 + random("s" + i) * 1.2;
            const y = 1080 - ((f * sp * 6 + random("o" + i) * 1080) % 1180);
            const x = sx + Math.sin(f / 20 + i) * 36; const r = 2 + random("r" + i) * 5;
            return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? "#C85A1E" : "#D99A2B"} opacity={interpolate(y, [0, 1080], [0, 0.8])} />;
          })}
          <rect x="0" y="980" width="1920" height="100" fill="#C85A1E" opacity={0.22} />
        </svg>
      </AbsoluteFill>
    </Shell>
  );
};

// POLLEN — drifting motes on paper
const Pollen: React.FC<any> = ({ title, sub, accent = "#9A7D1E" }) => {
  const f = useCurrentFrame();
  return (
    <Shell>
      <TitleBlock title={title} sub={sub} accent={GOOD} />
      <AbsoluteFill>
        <svg viewBox="0 0 1920 1080" width="1920" height="1080">
          {Array.from({ length: 80 }).map((_, i) => {
            const x = random("bx" + i) * 1920 + Math.sin(f / 40 + i) * 60;
            const y = random("by" + i) * 1080 + Math.cos(f / 55 + i) * 40;
            const r = 3 + random("br" + i) * 7;
            return <circle key={i} cx={x} cy={y} r={r} fill="#B79A33" opacity={0.3 + random("bo" + i) * 0.35} />;
          })}
        </svg>
      </AbsoluteFill>
    </Shell>
  );
};

// MONEY squeeze — draining jar
const Money: React.FC<any> = ({ title, sub, data = {}, accent = ALARM }) => {
  const f = useCurrentFrame();
  const drain = interpolate(f, [10, 90], [1, 0.32], { ...cl, easing: Easing.inOut(Easing.cubic) });
  return (
    <Shell>
      <TitleBlock title={title} sub={sub} accent={accent} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ marginTop: 60, width: 500, height: 320, position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, border: `6px solid ${INK}`, borderRadius: 16 }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, top: `${(1 - drain) * 100}%`, background: GOOD, borderRadius: 12 }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 700, fontSize: 120, color: "#F7F4EC" }}>$</div>
        </div>
        <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.16em", fontSize: 30, color: accent, marginTop: 24, textTransform: "uppercase" }}>{data.caption ?? "every purchase, taxed"}</div>
      </AbsoluteFill>
    </Shell>
  );
};

// GROWTH — rising skyline bars + crane (paper)
const Growth: React.FC<any> = ({ title, sub, accent = ACCENT }) => {
  const f = useCurrentFrame(); const bars = [160, 220, 120, 280, 200, 320, 180];
  return (
    <Shell>
      <TitleBlock title={title} sub={sub} accent={accent} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 150 }}>
        <svg viewBox="0 0 1300 420" width="1300" height="420">
          {bars.map((h, i) => {
            const g = interpolate(f, [10 + i * 5, 40 + i * 5], [0, 1], ease); const H = h * g;
            return <g key={i}><rect x={60 + i * 170} y={420 - H} width={120} height={H} fill={i % 2 ? LAND : "#D3CBB8"} stroke={INK} strokeWidth={2} />
              {Array.from({ length: Math.floor(H / 40) }).map((_, r) => <rect key={r} x={60 + i * 170 + 16} y={420 - H + 16 + r * 40} width={88} height={20} fill="#B7AF9A" />)}</g>;
          })}
          <g stroke={ALARM} strokeWidth={5} fill="none">
            <line x1={1180} y1={420} x2={1180} y2={40} /><line x1={1180} y1={60} x2={940} y2={60} />
            <line x1={1180} y1={60} x2={1260} y2={60} /><line x1={1000} y1={60} x2={1000} y2={120 + Math.sin(f / 20) * 10} /></g>
        </svg>
      </AbsoluteFill>
    </Shell>
  );
};

// CALENDAR — marked date
const Calendar: React.FC<any> = ({ title, sub, data = {}, accent = ALARM }) => {
  const f = useCurrentFrame(); const mark = data.mark ?? 24; const month = data.month ?? "MARCH";
  return (
    <Shell>
      <TitleBlock title={title} sub={sub} accent={accent} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ marginTop: 70, width: 560, background: "#FBF9F3", border: `1px solid ${STROKE}`, boxShadow: "0 18px 40px rgba(60,45,25,0.16)" }}>
          <div style={{ background: INK, color: "#F7F4EC", fontFamily: F, fontWeight: 700, fontSize: 46, textAlign: "center", padding: "10px 0", letterSpacing: "0.08em" }}>{month}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8, padding: 20 }}>
            {Array.from({ length: 31 }).map((_, i) => {
              const d = i + 1; const isM = d === mark;
              const circ = isM ? spring({ frame: f - 24, fps: 30, config: { damping: 9 }, durationInFrames: 26 }) : 0;
              return <div key={i} style={{ aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: F, fontWeight: isM ? 700 : 400, fontSize: 24, color: isM ? "#F7F4EC" : MUTE,
                background: isM ? ALARM : "transparent", borderRadius: 8, transform: isM ? `scale(${interpolate(circ, [0, 1], [0.3, 1])})` : undefined }}>{d}</div>;
            })}
          </div>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};

export const MGFX: React.FC<{ motif: string; title?: string; sub?: string; accent?: string; data?: any }> = (p) => {
  switch (p.motif) {
    case "headline": case "article": return <Headline {...p} />;
    case "road": case "traffic": return <Road {...p} />;
    case "mountain": case "mountains": return <Mountain {...p} />;
    case "house": return <House {...p} />;
    case "hospital": case "heart": case "pulse": return <Hospital {...p} />;
    case "flood": case "water": return <Flood {...p} />;
    case "fire": case "wildfire": return <Fire {...p} />;
    case "pollen": case "allergy": return <Pollen {...p} />;
    case "money": case "squeeze": return <Money {...p} />;
    case "growth": case "construction": return <Growth {...p} />;
    case "calendar": return <Calendar {...p} />;
    default: return <Mountain {...p} />;
  }
};
