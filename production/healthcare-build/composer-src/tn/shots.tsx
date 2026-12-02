// Fast-cut shot components (data-driven, string props). Highlights sweep at the spoken-word frame.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from "remotion";
import { BG, LAND, STROKE, INK, MUTE, ALARM, ALARMSTROKE, ACCENT, YELLOW, GOOD, F, SERIF, W, H, cl, ease, Frame, useBeatFade, usePlaceholder } from "./kit";

// render a string with an optional highlighted substring, swept at frame `at`
const Hilite: React.FC<{ text: string; hi?: string; at?: number; dur?: number; bold?: boolean }> = ({ text, hi, at = 10, dur = 12, bold = true }) => {
  const f = useCurrentFrame();
  if (!hi) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(hi.toLowerCase());
  if (idx < 0) return <>{text}</>;
  const pre = text.slice(0, idx), mid = text.slice(idx, idx + hi.length), post = text.slice(idx + hi.length);
  const w = interpolate(f, [at, at + dur], [0, 1], ease);
  return (
    <>{pre}<span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ position: "absolute", left: -4, top: "0.10em", height: "0.86em", width: `${w * 100}%`, background: YELLOW, zIndex: 0, transform: "rotate(-0.6deg)" }} />
      <span style={{ position: "relative", zIndex: 1, fontWeight: bold ? 700 : undefined }}>{mid}</span>
    </span>{post}</>
  );
};

// ---- full-bleed B-roll photo with Ken Burns + editorial lower-third ----
export const Photo: React.FC<{ src: string; kick?: string; cap?: string; sub?: string; hi?: string; hiAtF?: number; pan?: "in"|"out"|"l"|"r" }> =
  ({ src, kick, cap, sub, hi, hiAtF = 12, pan = "in" }) => {
    const f = useCurrentFrame(); const { durationInFrames: D } = useVideoConfig();
    const PLACEHOLDER = usePlaceholder();
    const fade = useBeatFade(8, 9);
    const p = f / Math.max(1, D);
    const z = pan === "in" ? 1.04 + p * 0.10 : pan === "out" ? 1.14 - p * 0.10 : 1.10;
    const tx = pan === "l" ? (0.5 - p) * 4 : pan === "r" ? (p - 0.5) * 4 : 0;
    const capUp = interpolate(f, [6, 22], [26, 0], ease), capOp = interpolate(f, [6, 20], [0, 1], cl);
    return (
      <AbsoluteFill style={{ background: INK, opacity: fade }}>
        {PLACEHOLDER ? (
          <div style={{ position: "absolute", inset: 0, transform: `scale(${z}) translateX(${tx}%)`,
            background: "repeating-linear-gradient(135deg,#2a2722 0 26px,#231f1a 26px 52px)",
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.14em", fontSize: 26, color: "#6f685c" }}>▣ {src.replace("tn/", "").replace(".jpg", "")}</div>
          </div>
        ) : (
          <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z}) translateX(${tx}%)` }} />
        )}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(20,18,15,0.80) 0%, rgba(20,18,15,0.12) 42%, rgba(20,18,15,0) 70%)" }} />
        <div style={{ position: "absolute", left: 90, right: 90, bottom: 86, opacity: capOp, transform: `translateY(${capUp}px)` }}>
          {kick && <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.18em", fontSize: 22, color: YELLOW, marginBottom: 12 }}>{kick}</div>}
          {cap && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 56, color: "#F7F4EC", lineHeight: 1.12, maxWidth: 1480, textShadow: "0 2px 18px rgba(0,0,0,0.5)" }}>
            <Hilite text={cap} hi={hi} at={hiAtF} bold={false} /></div>}
          {sub && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 28, color: "#D9D2C4", marginTop: 12 }}>{sub}</div>}
        </div>
        <div style={{ position: "absolute", inset: 40, border: "1px solid rgba(247,244,236,0.16)", pointerEvents: "none" }} />
      </AbsoluteFill>
    );
  };

// ---- kinetic type statement ----
export const Kinetic: React.FC<{ eye?: string; l1?: string; l2?: string; l3?: string; hi?: string; hiAtF?: number; size?: number; center?: boolean }> =
  ({ eye, l1, l2, l3, hi, hiAtF = 14, size = 78, center }) => {
    const f = useCurrentFrame(); const fade = useBeatFade();
    const lines = [l1, l2, l3].filter(Boolean) as string[];
    return (
      <AbsoluteFill style={{ background: BG, opacity: fade, display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: center ? "center" : "flex-start", padding: center ? 90 : "0 130px" }}>
        {eye && <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.22em", fontSize: 24, color: ACCENT, marginBottom: 24,
          opacity: interpolate(f, [2, 16], [0, 1], cl), textAlign: center ? "center" : "left" }}>{eye}</div>}
        {lines.map((ln, i) => {
          const op = interpolate(f, [8 + i * 9, 24 + i * 9], [0, 1], cl);
          const y = interpolate(f, [8 + i * 9, 28 + i * 9], [20, 0], ease);
          return <div key={i} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: size, lineHeight: 1.12, color: INK,
            opacity: op, transform: `translateY(${y}px)`, textAlign: center ? "center" : "left" }}>
            <Hilite text={ln} hi={hi} at={hiAtF} /></div>;
        })}
        <Frame />
      </AbsoluteFill>
    );
  };

// ---- big stat slam ----
export const Stat: React.FC<{ eye?: string; val: string; unit?: string; sub?: string; color?: string }> =
  ({ eye, val, unit, sub, color = ALARM }) => {
    const f = useCurrentFrame(); const { fps } = useVideoConfig(); const fade = useBeatFade();
    const s = Math.min(1, spring({ frame: f - 6, fps, config: { damping: 11, stiffness: 120 } }));
    return (
      <AbsoluteFill style={{ background: BG, opacity: fade, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
        {eye && <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.2em", fontSize: 24, color: ACCENT, opacity: interpolate(f, [2, 16], [0, 1], cl), marginBottom: 10 }}>{eye}</div>}
        <div style={{ fontFamily: F, fontWeight: 700, fontSize: 280, lineHeight: 0.9, color, transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`, opacity: s }}>{val}</div>
        {unit && <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.14em", fontSize: 32, color: INK, marginTop: 14, opacity: interpolate(f, [24, 40], [0, 1], cl) }}>{unit}</div>}
        {sub && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 30, color: MUTE, marginTop: 20, opacity: interpolate(f, [40, 60], [0, 1], cl), textAlign: "center", maxWidth: 1200 }}>{sub}</div>}
        <Frame />
      </AbsoluteFill>
    );
  };

// ---- checklist step ----
export const CheckItem: React.FC<{ n: number; title: string; src?: string; source: string }> = ({ n, title, src, source }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const fade = useBeatFade();
  const PLACEHOLDER = usePlaceholder();
  const s = Math.min(1, spring({ frame: f - 6, fps, config: { damping: 13, stiffness: 150 } }));
  return (
    <AbsoluteFill style={{ background: BG, opacity: fade }}>
      <div style={{ position: "absolute", left: 110, top: 86, fontFamily: F, fontWeight: 600, letterSpacing: "0.22em", fontSize: 22, color: ACCENT, opacity: interpolate(f, [2, 14], [0, 1], cl) }}>COUNTY HEALTHCARE CHECK · STEP {n} OF 5</div>
      <div style={{ position: "absolute", left: 110, top: 330, width: src ? 940 : 1540, display: "flex", gap: 30, alignItems: "flex-start" }}>
        <div style={{ width: 120, height: 120, flex: "0 0 auto", borderRadius: 14, background: ACCENT, color: BG, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 700, fontSize: 64, transform: `scale(${s})` }}>{n}</div>
        <div style={{ opacity: interpolate(f, [10, 26], [0, 1], cl) }}>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 58, color: INK, lineHeight: 1.08 }}>{title}</div>
          <div style={{ marginTop: 20, fontFamily: F, fontWeight: 600, letterSpacing: "0.06em", fontSize: 24, color: MUTE }}>
            <span style={{ background: YELLOW, color: INK, padding: "3px 10px" }}>SOURCE</span>&nbsp;&nbsp;{source}</div>
        </div>
      </div>
      {src && <div style={{ position: "absolute", right: 110, top: 300, width: 680, height: 470, overflow: "hidden", border: `1px solid ${STROKE}`, opacity: interpolate(f, [12, 28], [0, 1], cl) }}>
        {PLACEHOLDER ? <div style={{ width: "100%", height: "100%", background: "repeating-linear-gradient(135deg,#E7E1D2 0 22px,#E2DBCB 22px 44px)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontSize: 22, color: MUTE }}>▣ {src}</div>
          : <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.05 + (f / 300) * 0.08})` }} />}
      </div>}
      <Frame />
    </AbsoluteFill>
  );
};

// ---- CTA card ----
export const CTAcard: React.FC<{ kick: string; title: string; icon?: string; sub?: string }> = ({ kick, title, icon, sub }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const fade = useBeatFade();
  const s = Math.min(1, spring({ frame: f - 4, fps, config: { damping: 13, stiffness: 150 } }));
  return (
    <AbsoluteFill style={{ background: BG, opacity: fade, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 120 }}>
      {icon && <div style={{ fontSize: 120, transform: `scale(${s})` }}>{icon}</div>}
      <div style={{ fontFamily: F, fontWeight: 700, letterSpacing: "0.14em", fontSize: 36, color: ACCENT, marginTop: 10, opacity: interpolate(f, [6, 20], [0, 1], cl) }}>{kick}</div>
      <div style={{ fontFamily: SERIF, fontSize: 56, color: INK, textAlign: "center", marginTop: 18, maxWidth: 1400, lineHeight: 1.2, opacity: interpolate(f, [12, 28], [0, 1], cl) }}>{title}</div>
      {sub && <div style={{ marginTop: 26, opacity: interpolate(f, [26, 42], [0, 1], cl) }}>
        <span style={{ display: "inline-block", background: INK, color: BG, padding: "12px 26px", fontFamily: F, fontWeight: 700, letterSpacing: "0.06em", fontSize: 32 }}>{sub}</span></div>}
      <Frame />
    </AbsoluteFill>
  );
};

// ---- NEW infographic: doctor-to-resident ratio ----
export const Ratio: React.FC = () => {
  const f = useCurrentFrame(); const fade = useBeatFade();
  const people = 40;
  return (
    <AbsoluteFill style={{ background: BG, opacity: fade }}>
      <div style={{ position: "absolute", left: 110, top: 86, fontFamily: F, fontWeight: 600, letterSpacing: "0.22em", fontSize: 24, color: ACCENT, opacity: interpolate(f, [2, 16], [0, 1], cl) }}>PRIMARY-CARE ACCESS</div>
      <div style={{ position: "absolute", left: 110, top: 128, width: 1100, fontFamily: SERIF, fontWeight: 700, fontSize: 62, color: INK, lineHeight: 1.06, opacity: interpolate(f, [6, 22], [0, 1], cl) }}>
        One doctor for <span style={{ color: ACCENT }}>three to four thousand</span> residents.</div>
      <div style={{ position: "absolute", left: 110, top: 340, width: 1700, display: "flex", flexWrap: "wrap", gap: 16 }}>
        {Array.from({ length: people }).map((_, i) => {
          const op = interpolate(f, [30 + i * 2, 42 + i * 2], [0, 1], cl);
          const isDoc = i === 0;
          return <div key={i} style={{ fontSize: 56, opacity: op, color: isDoc ? ACCENT : "#C9C1B0" }}>{isDoc ? "✚" : "•"}</div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 110, bottom: 120, fontFamily: SERIF, fontStyle: "italic", fontSize: 32, color: MUTE, opacity: interpolate(f, [70, 95], [0, 1], cl) }}>
        One <span style={{ color: ACCENT, fontStyle: "normal", fontWeight: 700 }}>✚</span> is the doctor. The rest are patients.</div>
      <Frame />
    </AbsoluteFill>
  );
};
