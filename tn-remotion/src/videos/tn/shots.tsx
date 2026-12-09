// shots.tsx — photo + kinetic scenes, in the established cream editorial brand.
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { C, BG, INK, SERIF, F, ACCENT, SlotImage, LowerThird, PhotoScrim, Frame, Hilite, useBeatFade, cl, ease } from "./kit";

// Full-bleed B-roll photo (Ken Burns) + editorial lower-third.
export const Photo: React.FC<{ slot: string; cap?: string; hi?: string; kick?: string; sub?: string; zoom?: number; pan?: "in" | "out" | "l" | "r" }>
  = ({ slot, cap, hi, kick, sub, zoom, pan = "in" }) => {
  const fade = useBeatFade(8, 9);
  return (
    <AbsoluteFill style={{ background: INK, opacity: fade }}>
      <SlotImage slot={slot} zoom={zoom} pan={pan} />
      <PhotoScrim />
      <LowerThird kick={kick} cap={cap} hi={hi} sub={sub} />
    </AbsoluteFill>
  );
};

// Kinetic serif statement on paper (lines rise in; optional highlighted phrase).
export const Kinetic: React.FC<{ text?: string; l1?: string; l2?: string; l3?: string; eye?: string; hi?: string; accent?: string; size?: number; center?: boolean }>
  = ({ text, l1, l2, l3, eye, hi, accent = ACCENT, size = 78, center = true }) => {
  const f = useCurrentFrame();
  const fade = useBeatFade();
  const lines = [l1, l2, l3].filter(Boolean) as string[];
  if (lines.length === 0 && text) {
    // split a single statement into up to 3 balanced lines
    const words = text.split(" ");
    if (words.length > 7) {
      const third = Math.ceil(words.length / 2);
      lines.push(words.slice(0, third).join(" "), words.slice(third).join(" "));
    } else lines.push(text);
  }
  return (
    <AbsoluteFill style={{ background: BG, opacity: fade, display: "flex", flexDirection: "column",
      justifyContent: "center", alignItems: center ? "center" : "flex-start", padding: center ? 120 : "0 130px" }}>
      {eye && <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.22em", fontSize: 24, color: accent,
        marginBottom: 24, opacity: interpolate(f, [2, 16], [0, 1], cl), textAlign: center ? "center" : "left" }}>{eye}</div>}
      {lines.map((ln, i) => {
        const op = interpolate(f, [8 + i * 9, 24 + i * 9], [0, 1], cl);
        const y = interpolate(f, [8 + i * 9, 28 + i * 9], [20, 0], ease);
        return <div key={i} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: size, lineHeight: 1.14, color: INK,
          opacity: op, transform: `translateY(${y}px)`, textAlign: center ? "center" : "left", maxWidth: 1500 }}>
          <Hilite text={ln} hi={hi} at={14} /></div>;
      })}
      <Frame />
    </AbsoluteFill>
  );
};
