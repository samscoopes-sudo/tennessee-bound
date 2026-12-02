// Shared editorial kit for the Tennessee healthcare film.
// Palette: warm paper, ink, alarm red, Vox yellow highlighter.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing, Img, staticFile } from "remotion";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";

export const F = loadOswald().fontFamily; // Oswald
export const SERIF = "Georgia, 'Liberation Serif', 'Times New Roman', serif";

// placeholder mode (storyboard previews before B-roll arrives) — threaded via context from inputProps
export const PlaceholderContext = React.createContext(false);
export const usePlaceholder = () => React.useContext(PlaceholderContext);

export const BG = "#F4F1EA";
export const LAND = "#E3DED3";
export const STROKE = "#CFC7B6";
export const INK = "#23201B";
export const MUTE = "#5B564C";
export const ALARM = "#C0282D";
export const ALARMSTROKE = "#7E1317";
export const ACCENT = "#C0282D";
export const YELLOW = "#FFD400";
export const GOOD = "#2F6B4F";

export const W = 1920, H = 1080;
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = { ...cl, easing: Easing.out(Easing.cubic) } as const;

// gentle in/out envelope for a whole beat (fade from paper, fade to paper)
export function useBeatFade(inF = 10, outF = 12) {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const a = interpolate(f, [0, inF], [0, 1], cl);
  const b = interpolate(f, [durationInFrames - outF, durationInFrames], [1, 0], cl);
  return Math.min(a, b);
}

export const Frame: React.FC = () => (
  <div style={{ position: "absolute", inset: 48, border: "1px solid rgba(35,32,27,0.14)", pointerEvents: "none" }} />
);

// QR code tag — scan to visit tennesseebound.it.com
export const QRTag: React.FC<{ size?: number; at?: number; label?: string; dark?: boolean }> =
  ({ size = 190, at = 20, label = "SCAN TO VISIT", dark }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [at, at + 16], [0, 1], cl);
    const y = interpolate(f, [at, at + 20], [16, 0], ease);
    return (
      <div style={{ opacity: op, transform: `translateY(${y}px)`, textAlign: "center" }}>
        <div style={{ padding: 12, background: "#F7F4EC", border: `1px solid ${STROKE}`, boxShadow: "0 10px 26px rgba(60,45,25,0.18)", display: "inline-block" }}>
          <Img src={staticFile("tn/qr_ledger.png")} style={{ width: size, height: size, display: "block" }} />
        </div>
        <div style={{ marginTop: 8, fontFamily: F, fontWeight: 600, letterSpacing: "0.14em", fontSize: 18, color: dark ? "#F4F1EA" : MUTE }}>{label}</div>
      </div>
    );
  };

// soft paper gradient so left-side text stays legible over a full-bleed map
export const LeftScrim: React.FC<{ w?: number; h?: number }> = ({ w = 900, h = H }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, pointerEvents: "none",
    background: `linear-gradient(90deg, ${BG} 0%, ${BG} 28%, rgba(244,241,234,0.0) 100%)` }} />
);

export const Eyebrow: React.FC<{ children: React.ReactNode; at?: number; left?: number; top?: number; color?: string }> =
  ({ children, at = 0, left = 110, top = 86, color = ACCENT }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [at, at + 14], [0, 1], cl);
    const x = interpolate(f, [at, at + 18], [-14, 0], ease);
    return (
      <div style={{ position: "absolute", left, top, opacity: op, transform: `translateX(${x}px)`,
        fontFamily: F, fontWeight: 600, letterSpacing: "0.22em", fontSize: 24, color }}>
        {children}
      </div>
    );
  };

export const Title: React.FC<{ children: React.ReactNode; at?: number; left?: number; top?: number; size?: number; width?: number }> =
  ({ children, at = 6, left = 110, top = 128, size = 62, width = 1100 }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [at, at + 18], [0, 1], cl);
    const y = interpolate(f, [at, at + 22], [14, 0], ease);
    return (
      <div style={{ position: "absolute", left, top, width, opacity: op, transform: `translateY(${y}px)`,
        fontFamily: SERIF, fontWeight: 700, fontSize: size, color: INK, lineHeight: 1.08 }}>
        {children}
      </div>
    );
  };

// yellow highlighter sweep behind inline text
export const HL: React.FC<{ children: React.ReactNode; at: number; dur?: number; bold?: boolean; rot?: number }> =
  ({ children, at, dur = 12, bold = true, rot = -0.6 }) => {
    const f = useCurrentFrame();
    const w = interpolate(f, [at, at + dur], [0, 1], ease);
    return (
      <span style={{ position: "relative", display: "inline-block" }}>
        <span style={{ position: "absolute", left: -4, top: "0.12em", height: "0.84em", width: `${w * 100}%`,
          background: YELLOW, zIndex: 0, transform: `rotate(${rot}deg)` }} />
        <span style={{ position: "relative", zIndex: 1, fontWeight: bold ? 700 : 400 }}>{children}</span>
      </span>
    );
  };

export function useCountUp(to: number, at: number, dur: number, decimals = 0) {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], ease);
  const v = to * p;
  return decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString();
}

export function springAt(f: number, fps: number, at: number, cfg = { damping: 13, stiffness: 160, mass: 0.8 }) {
  return spring({ frame: f - at, fps, config: cfg });
}

// A labelled "photo slot" — editorial placeholder for [PD]/[SHOT] assets the user swaps later.
// Reads as an intentional caption card, not an empty box.
export const PhotoSlot: React.FC<{
  x: number; y: number; w: number; h: number; at?: number;
  label: string; sub?: string; kb?: boolean; src?: string; pan?: "in" | "l" | "r";
}> = ({ x, y, w, h, at = 0, label, sub, kb = true, src, pan = "in" }) => {
  const f = useCurrentFrame();
  const PLACEHOLDER = usePlaceholder();
  const op = interpolate(f, [at, at + 14], [0, 1], cl);
  const z = kb ? interpolate(f, [at, at + 260], pan === "in" ? [1.06, 1.14] : [1.1, 1.1], cl) : 1;
  const tx = pan === "l" ? interpolate(f, [at, at + 260], [2, -2], cl) : pan === "r" ? interpolate(f, [at, at + 260], [-2, 2], cl) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: op, overflow: "hidden",
      background: "#ECE6D8", border: `1px solid ${STROKE}`, boxShadow: "0 18px 40px rgba(60,45,25,0.16)" }}>
      {src && !PLACEHOLDER ? (
        <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", transform: `scale(${z}) translateX(${tx}%)` }} />
      ) : (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${z})`,
          background: "repeating-linear-gradient(135deg,#E7E1D2 0 22px,#E2DBCB 22px 44px)" }} />
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "14px 18px",
        background: "linear-gradient(0deg, rgba(35,32,27,0.82), rgba(35,32,27,0))" }}>
        <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.14em", fontSize: 18, color: "#F4F1EA" }}>{label}</div>
        {sub && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 20, color: "#E7E1D2", marginTop: 3 }}>{sub}</div>}
      </div>
    </div>
  );
};
