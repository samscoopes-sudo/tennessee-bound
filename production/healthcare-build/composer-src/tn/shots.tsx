// Fast-cut shot components for the ~100-scene film. Each fills its own Series slice.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from "remotion";
import { BG, LAND, STROKE, INK, MUTE, ALARM, ALARMSTROKE, ACCENT, YELLOW, GOOD, F, SERIF, W, H, cl, ease, Frame, Eyebrow, Title, HL, useBeatFade, PLACEHOLDER } from "./kit";

// ---- full-bleed B-roll photo with Ken Burns + editorial lower-third ----
export const Photo: React.FC<{
  src: string; kicker?: string; caption?: React.ReactNode; sub?: string;
  pan?: "in" | "out" | "l" | "r"; hi?: boolean;
}> = ({ src, kicker, caption, sub, pan = "in", hi }) => {
  const f = useCurrentFrame(); const { durationInFrames: D } = useVideoConfig();
  const fade = useBeatFade(8, 9);
  const p = f / Math.max(1, D);
  const z = pan === "in" ? 1.04 + p * 0.10 : pan === "out" ? 1.14 - p * 0.10 : 1.10;
  const tx = pan === "l" ? (0.5 - p) * 4 : pan === "r" ? (p - 0.5) * 4 : 0;
  const capUp = interpolate(f, [6, 22], [26, 0], ease);
  const capOp = interpolate(f, [6, 20], [0, 1], cl);
  return (
    <AbsoluteFill style={{ background: INK, opacity: fade }}>
      {PLACEHOLDER ? (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${z}) translateX(${tx}%)`,
          background: "repeating-linear-gradient(135deg,#2a2722 0 26px,#231f1a 26px 52px)",
          display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.14em", fontSize: 26, color: "#6f685c" }}>▣ {src.replace("tn/", "").replace(".jpg", "")}</div>
        </div>
      ) : (
        <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", transform: `scale(${z}) translateX(${tx}%)` }} />
      )}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(20,18,15,0.78) 0%, rgba(20,18,15,0.12) 42%, rgba(20,18,15,0) 70%)" }} />
      <div style={{ position: "absolute", left: 90, right: 90, bottom: 86, opacity: capOp, transform: `translateY(${capUp}px)` }}>
        {kicker && <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.18em", fontSize: 22, color: YELLOW, marginBottom: 12 }}>{kicker}</div>}
        {caption && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 56, color: "#F7F4EC", lineHeight: 1.12, maxWidth: 1400,
          textShadow: "0 2px 18px rgba(0,0,0,0.5)" }}>{caption}</div>}
        {sub && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 28, color: "#D9D2C4", marginTop: 12 }}>{sub}</div>}
      </div>
      <div style={{ position: "absolute", inset: 40, border: "1px solid rgba(247,244,236,0.16)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

// ---- kinetic type statement on paper ----
export const Kinetic: React.FC<{ eyebrow?: string; lines: React.ReactNode[]; hiLine?: number; size?: number; center?: boolean }> =
  ({ eyebrow, lines, hiLine, size = 78, center }) => {
    const f = useCurrentFrame(); const fade = useBeatFade();
    return (
      <AbsoluteFill style={{ background: BG, opacity: fade, display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: center ? "center" : "flex-start", padding: center ? 90 : "0 130px" }}>
        {eyebrow && <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.22em", fontSize: 24, color: ACCENT, marginBottom: 24,
          opacity: interpolate(f, [2, 16], [0, 1], cl), textAlign: center ? "center" : "left" }}>{eyebrow}</div>}
        {lines.map((ln, i) => {
          const op = interpolate(f, [8 + i * 9, 24 + i * 9], [0, 1], cl);
          const y = interpolate(f, [8 + i * 9, 28 + i * 9], [20, 0], ease);
          return (
            <div key={i} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: size, lineHeight: 1.1,
              color: hiLine === i ? ACCENT : INK, opacity: op, transform: `translateY(${y}px)`, textAlign: center ? "center" : "left" }}>{ln}</div>
          );
        })}
        <Frame />
      </AbsoluteFill>
    );
  };

// ---- big stat slam ----
export const Stat: React.FC<{ eyebrow?: string; value: string; unit?: string; sub?: string; color?: string }> =
  ({ eyebrow, value, unit, sub, color = ALARM }) => {
    const f = useCurrentFrame(); const { fps } = useVideoConfig(); const fade = useBeatFade();
    const s = Math.min(1, spring({ frame: f - 6, fps, config: { damping: 11, stiffness: 120 } }));
    return (
      <AbsoluteFill style={{ background: BG, opacity: fade, display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center" }}>
        {eyebrow && <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.2em", fontSize: 24, color: ACCENT,
          opacity: interpolate(f, [2, 16], [0, 1], cl), marginBottom: 10 }}>{eyebrow}</div>}
        <div style={{ fontFamily: F, fontWeight: 700, fontSize: 280, lineHeight: 0.9, color,
          transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`, opacity: s }}>{value}</div>
        {unit && <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.14em", fontSize: 32, color: INK, marginTop: 14,
          opacity: interpolate(f, [24, 40], [0, 1], cl) }}>{unit}</div>}
        {sub && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 30, color: MUTE, marginTop: 20,
          opacity: interpolate(f, [40, 60], [0, 1], cl), textAlign: "center", maxWidth: 1200 }}>{sub}</div>}
        <Frame />
      </AbsoluteFill>
    );
  };

// ---- one checklist step (number + statement + B-roll strip + source tag) ----
export const CheckItem: React.FC<{ n: number; title: React.ReactNode; src?: string; source: string }> =
  ({ n, title, src, source }) => {
    const f = useCurrentFrame(); const { fps } = useVideoConfig(); const fade = useBeatFade();
    const s = Math.min(1, spring({ frame: f - 6, fps, config: { damping: 13, stiffness: 150 } }));
    return (
      <AbsoluteFill style={{ background: BG, opacity: fade }}>
        <div style={{ position: "absolute", left: 110, top: 86, fontFamily: F, fontWeight: 600, letterSpacing: "0.22em", fontSize: 22, color: ACCENT,
          opacity: interpolate(f, [2, 14], [0, 1], cl) }}>COUNTY HEALTHCARE CHECK · STEP {n} OF 5</div>
        <div style={{ position: "absolute", left: 110, top: 300, width: src ? 980 : 1540, display: "flex", gap: 30, alignItems: "flex-start" }}>
          <div style={{ width: 120, height: 120, flex: "0 0 auto", borderRadius: 14, background: ACCENT, color: BG,
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 700, fontSize: 64,
            transform: `scale(${s})` }}>{n}</div>
          <div style={{ opacity: interpolate(f, [10, 26], [0, 1], cl) }}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 60, color: INK, lineHeight: 1.08 }}>{title}</div>
            <div style={{ marginTop: 20, fontFamily: F, fontWeight: 600, letterSpacing: "0.06em", fontSize: 24, color: MUTE }}>
              <span style={{ background: YELLOW, color: INK, padding: "3px 10px" }}>SOURCE</span>&nbsp;&nbsp;{source}
            </div>
          </div>
        </div>
        {src && <div style={{ position: "absolute", right: 110, top: 300, width: 680, height: 460, overflow: "hidden",
          border: `1px solid ${STROKE}`, opacity: interpolate(f, [12, 28], [0, 1], cl) }}>
          {PLACEHOLDER ? (
            <div style={{ width: "100%", height: "100%", background: "repeating-linear-gradient(135deg,#E7E1D2 0 22px,#E2DBCB 22px 44px)",
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontSize: 22, color: MUTE }}>▣ {src}</div>
          ) : (
            <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover",
              transform: `scale(${1.05 + (f / 300) * 0.08})` }} />
          )}
        </div>}
        <Frame />
      </AbsoluteFill>
    );
  };

// ---- one CTA card (centered) ----
export const CTAcard: React.FC<{ kicker: string; title: React.ReactNode; icon?: string; sub?: string }> =
  ({ kicker, title, icon, sub }) => {
    const f = useCurrentFrame(); const { fps } = useVideoConfig(); const fade = useBeatFade();
    const s = Math.min(1, spring({ frame: f - 4, fps, config: { damping: 13, stiffness: 150 } }));
    return (
      <AbsoluteFill style={{ background: BG, opacity: fade, display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center", padding: 120 }}>
        {icon && <div style={{ fontSize: 110, transform: `scale(${s})` }}>{icon}</div>}
        <div style={{ fontFamily: F, fontWeight: 700, letterSpacing: "0.14em", fontSize: 34, color: ACCENT, marginTop: 10,
          opacity: interpolate(f, [6, 20], [0, 1], cl) }}>{kicker}</div>
        <div style={{ fontFamily: SERIF, fontSize: 56, color: INK, textAlign: "center", marginTop: 18, maxWidth: 1400, lineHeight: 1.2,
          opacity: interpolate(f, [12, 28], [0, 1], cl) }}>{title}</div>
        {sub && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 30, color: MUTE, marginTop: 20 }}>{sub}</div>}
        <Frame />
      </AbsoluteFill>
    );
  };
