// kit.tsx — ESTABLISHED Tennessee Bound brand (warm paper / cream Vox editorial).
// Palette + fonts reused from the previous build; plus a compatibility layer
// (C, FONT_*, SlotImage, StandingQR, LowerThird) for the data-driven scene components.
import React, { createContext, useContext } from "react";
import {
  AbsoluteFill, Img, staticFile, interpolate, spring, Easing,
  useCurrentFrame, useVideoConfig,
} from "remotion";
// Skip Google Fonts in cloud (REMOTION_SKIP_GFONTS=1) to avoid delayRender timeout.
export const F = process.env.REMOTION_SKIP_GFONTS
  ? "'Oswald', 'Arial Narrow', sans-serif"
  : (() => { const { loadFont } = require("@remotion/google-fonts/Oswald"); return loadFont().fontFamily; })();
export const SERIF = "Georgia, 'Liberation Serif', 'Times New Roman', serif"; // titles, prose

// ---- established brand palette ----
export const BG = "#F4F1EA";       // warm paper
export const LAND = "#E3DED3";     // map land / inert fill
export const STROKE = "#CFC7B6";   // hairlines
export const INK = "#23201B";      // text
export const MUTE = "#5B564C";     // secondary text
export const ALARM = "#C0282D";    // alarm red
export const ALARMSTROKE = "#7E1317";
export const ACCENT = "#C0282D";   // accent = alarm red
export const YELLOW = "#FFD400";   // Vox highlighter
export const GOOD = "#2F6B4F";     // supportive green

export const W = 1920, H = 1080, FPS = 30;
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = { ...cl, easing: Easing.out(Easing.cubic) } as const;

// ---- compatibility aliases for the scene components ----
export const C = {
  bg: BG, bg2: LAND, panel: "#EFEADC", ink: INK, sub: MUTE,
  // gold is used as a TEXT/line accent in the scene components -> map to readable red.
  // yellow highlighter background is exposed separately as `hl`.
  gold: ACCENT, green: GOOD, danger: ALARM, flag: ALARM, line: STROKE, accent: ACCENT, hl: YELLOW,
};
export const FONT_DISPLAY = SERIF; // headlines / titles (editorial serif)
export const FONT_BODY = SERIF;    // prose / captions
export const FONT_COND = F;        // Oswald — eyebrows, labels, big numbers

// ---- placeholder context (storyboard previews) ----
export const PlaceholderContext = createContext<boolean>(false);
export const usePlaceholder = () => useContext(PlaceholderContext);

// ---- asset manifest + resolver ----
import manifestJson from "../../../public/tn/manifest.json";
export type AssetEntry = { file: string; kind: "photo" | "footage"; credit?: string };
export const MANIFEST: Record<string, AssetEntry> = manifestJson as any;
export const hasAsset = (slot?: string) => !!(slot && MANIFEST[slot] && MANIFEST[slot].file);
export const assetPath = (slot: string) => staticFile("tn/" + MANIFEST[slot].file);

// ---- editorial helpers (from the established kit) ----
export function useBeatFade(inF = 8, outF = 9) {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const a = interpolate(f, [0, inF], [0, 1], cl);
  const b = interpolate(f, [durationInFrames - outF, durationInFrames], [1, 0], cl);
  return Math.min(a, b);
}
// Full-bleed: no inset rectangle frame.
export const Frame: React.FC = () => null;
export function useCountUp(to: number, at: number, dur: number, decimals = 0) {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], ease);
  const v = to * p;
  return decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString();
}
export const Eyebrow: React.FC<{ children: React.ReactNode; at?: number; left?: number; top?: number; color?: string }> =
  ({ children, at = 0, left = 110, top = 86, color = ACCENT }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [at, at + 14], [0, 1], cl);
    const x = interpolate(f, [at, at + 18], [-14, 0], ease);
    return <div style={{ position: "absolute", left, top, opacity: op, transform: `translateX(${x}px)`,
      fontFamily: F, fontWeight: 600, letterSpacing: "0.22em", fontSize: 24, color }}>{children}</div>;
  };
export const Title: React.FC<{ children: React.ReactNode; at?: number; left?: number; top?: number; size?: number; width?: number }> =
  ({ children, at = 6, left = 110, top = 128, size = 62, width = 1100 }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [at, at + 18], [0, 1], cl);
    const y = interpolate(f, [at, at + 22], [14, 0], ease);
    return <div style={{ position: "absolute", left, top, width, opacity: op, transform: `translateY(${y}px)`,
      fontFamily: SERIF, fontWeight: 700, fontSize: size, color: INK, lineHeight: 1.08 }}>{children}</div>;
  };
// inline yellow highlighter sweep
export const HL: React.FC<{ children: React.ReactNode; at?: number; dur?: number; bold?: boolean; rot?: number }> =
  ({ children, at = 10, dur = 12, bold = true, rot = -0.6 }) => {
    const f = useCurrentFrame();
    const w = interpolate(f, [at, at + dur], [0, 1], ease);
    return <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ position: "absolute", left: -4, top: "0.12em", height: "0.84em", width: `${w * 100}%`,
        background: YELLOW, zIndex: 0, transform: `rotate(${rot}deg)` }} />
      <span style={{ position: "relative", zIndex: 1, fontWeight: bold ? 700 : 400 }}>{children}</span>
    </span>;
  };

// highlight a substring inside a string, swept at frame `at`
export const Hilite: React.FC<{ text: string; hi?: string; at?: number; dur?: number; bold?: boolean }> =
  ({ text, hi, at = 10, dur = 12, bold = true }) => {
    const f = useCurrentFrame();
    if (!hi) return <>{text}</>;
    const idx = text.toLowerCase().indexOf(hi.toLowerCase());
    if (idx < 0) return <>{text}</>;
    const pre = text.slice(0, idx), mid = text.slice(idx, idx + hi.length), post = text.slice(idx + hi.length);
    const w = interpolate(f, [at, at + dur], [0, 1], ease);
    return <>{pre}<span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ position: "absolute", left: -4, top: "0.10em", height: "0.86em", width: `${w * 100}%`, background: YELLOW, zIndex: 0, transform: "rotate(-0.6deg)" }} />
      <span style={{ position: "relative", zIndex: 1, fontWeight: bold ? 700 : undefined }}>{mid}</span>
    </span>{post}</>;
  };

// ---- QR (scan to visit) ----
export const QRTag: React.FC<{ size?: number; at?: number; label?: string }> = ({ size = 180, at = 20, label = "SCAN TO VISIT" }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [at, at + 16], [0, 1], cl);
  const y = interpolate(f, [at, at + 20], [16, 0], ease);
  return (
    <div style={{ opacity: op, transform: `translateY(${y}px)`, textAlign: "center" }}>
      <div style={{ padding: 12, background: "#F7F4EC", border: `1px solid ${STROKE}`, boxShadow: "0 10px 26px rgba(60,45,25,0.18)", display: "inline-block" }}>
        <Img src={staticFile("tn/qr.png")} style={{ width: size, height: size, display: "block" }} />
      </div>
      <div style={{ marginTop: 8, fontFamily: F, fontWeight: 700, letterSpacing: "0.14em", fontSize: 18, color: INK }}>{label}</div>
    </div>
  );
};

// standing corner QR (persists throughout; card hugs the code — no white gap)
export const StandingQR: React.FC = () => {
  const f = useCurrentFrame();
  const op = interpolate(f, [30, 60], [0, 1], cl) * 0.96;
  return (
    <div style={{ position: "absolute", right: 48, bottom: 44, opacity: op, textAlign: "right", pointerEvents: "none" }}>
      <div>
        <span style={{ display: "inline-block", padding: 8, background: "#F7F4EC", border: `1px solid ${STROKE}`, boxShadow: "0 8px 22px rgba(60,45,25,0.22)", lineHeight: 0 }}>
          <Img src={staticFile("tn/qr.png")} style={{ width: 100, height: 100, display: "block" }} />
        </span>
      </div>
      <div style={{ marginTop: 5 }}>
        <span style={{ display: "inline-block", fontFamily: F, fontWeight: 700, letterSpacing: "0.06em", fontSize: 13,
          color: "#F7F4EC", background: INK, padding: "3px 9px" }}>tennesseebound.it.com</span>
      </div>
    </div>
  );
};

// ---- slot-based full-bleed image (manifest lookup, else labeled placeholder) ----
export const SlotImage: React.FC<{ slot: string; zoom?: number; pan?: "in" | "out" | "l" | "r" }> =
  ({ slot, zoom = 1.08, pan = "in" }) => {
    const f = useCurrentFrame();
    const { durationInFrames: D } = useVideoConfig();
    const placeholder = usePlaceholder();
    const present = hasAsset(slot);
    const p = f / Math.max(1, D);
    const z = pan === "in" ? 1.04 + p * 0.10 : pan === "out" ? 1.14 - p * 0.10 : zoom;
    const tx = pan === "l" ? (0.5 - p) * 4 : pan === "r" ? (p - 0.5) * 4 : 0;
    if (placeholder || !present) {
      return (
        <AbsoluteFill style={{ background: "repeating-linear-gradient(135deg,#2a2621 0 26px,#211d19 26px 52px)",
          alignItems: "center", justifyContent: "center" }}>
          <div style={{ border: `2px dashed ${present ? GOOD : YELLOW}`, padding: "20px 34px", textAlign: "center", background: "rgba(20,18,15,0.5)" }}>
            <div style={{ fontFamily: F, fontWeight: 700, letterSpacing: "0.18em", fontSize: 22, color: present ? GOOD : YELLOW }}>
              {present ? "PHOTO ✓" : "PHOTO SLOT — AWAITING ASSET"}</div>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 52, color: "#F7F4EC", marginTop: 8 }}>{slot}</div>
          </div>
        </AbsoluteFill>
      );
    }
    return <Img src={assetPath(slot)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
      objectFit: "cover", transform: `scale(${z}) translateX(${tx}%)` }} />;
  };

// ---- editorial lower-third for photo scenes: red accent bar + caption, bottom-left ----
export const LowerThird: React.FC<{ kick?: string; cap?: string; hi?: string; sub?: string; hiAtF?: number }> =
  ({ kick, cap, hi, sub, hiAtF = 12 }) => {
    const f = useCurrentFrame();
    const up = interpolate(f, [6, 22], [24, 0], ease), op = interpolate(f, [6, 20], [0, 1], cl);
    const barW = interpolate(f, [4, 20], [0, 1], ease);
    if (!cap && !kick && !sub) return null;
    return (
      <div style={{ position: "absolute", left: 96, bottom: 110, maxWidth: 1180, opacity: op, transform: `translateY(${up}px)` }}>
        {kick && <div style={{ display: "inline-block", fontFamily: F, fontWeight: 700, letterSpacing: "0.16em", fontSize: 20, color: INK, background: YELLOW, padding: "3px 10px", marginBottom: 14, textTransform: "uppercase" }}>{kick}</div>}
        <div style={{ display: "flex", alignItems: "stretch", gap: 20 }}>
          <div style={{ width: 7, background: ALARM, borderRadius: 1, transform: `scaleY(${barW})`, transformOrigin: "top" }} />
          <div>
            {cap && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 54, color: "#F7F4EC", lineHeight: 1.1, textShadow: "0 2px 16px rgba(0,0,0,0.6)" }}>
              <Hilite text={cap} hi={hi} at={hiAtF} bold={false} /></div>}
            {sub && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 27, color: "#E4DED0", marginTop: 8, textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}>{sub}</div>}
          </div>
        </div>
      </div>
    );
  };

// photo scrim (no border — full bleed)
export const PhotoScrim: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(20,18,15,0.82) 0%, rgba(20,18,15,0.10) 46%, rgba(20,18,15,0) 72%)" }} />
);
export const Vign: React.FC = () => null;
