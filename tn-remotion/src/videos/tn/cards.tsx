// cards.tsx — title/section/quote/list/CTA cards in the cream editorial brand.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { C, FONT_DISPLAY, FONT_COND, FONT_BODY, Frame, useBeatFade } from "./kit";

export const TitleCard: React.FC<{ kicker?: string; title: string; sub?: string }> = ({ kicker, title, sub }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 34 });
  const up = interpolate(s, [0, 1], [50, 0]);
  const op = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: C.bg, alignItems: "center", justifyContent: "center", opacity: useBeatFade() }}>
      <div style={{ textAlign: "center", opacity: op, transform: `translateY(${up}px)`, padding: "0 140px" }}>
        {kicker ? <div style={{ display: "inline-block", fontFamily: FONT_COND, fontSize: 28, fontWeight: 700, letterSpacing: "0.22em", color: C.ink, background: C.hl, padding: "8px 20px", textTransform: "uppercase", marginBottom: 28 }}>{kicker}</div> : null}
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 118, lineHeight: 1.0, color: C.ink }}>{title}</div>
        {sub ? <div style={{ fontFamily: FONT_BODY, fontStyle: "italic", fontSize: 40, color: C.sub, marginTop: 26 }}>{sub}</div> : null}
      </div>
      <div style={{ position: "absolute", bottom: 120, width: 120, height: 5, background: C.danger, transform: `scaleX(${s})` }} />
      <Frame />
    </AbsoluteFill>
  );
};

export const SectionCard: React.FC<{ n: number; town: string; county?: string; region?: string }> = ({ n, town, county, region }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 140 }, durationInFrames: 30 });
  const numSlide = interpolate(s, [0, 1], [-120, 0]);
  return (
    <AbsoluteFill style={{ background: C.bg, alignItems: "center", justifyContent: "center", opacity: useBeatFade() }}>
      <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
        <div style={{ fontFamily: FONT_COND, fontWeight: 700, fontSize: 400, color: C.danger, lineHeight: 0.8, transform: `translateX(${numSlide}px)`, opacity: interpolate(s, [0, 1], [0, 1]) }}>{n}</div>
        <div style={{ borderLeft: `6px solid ${C.danger}`, paddingLeft: 50 }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 134, color: C.ink, lineHeight: 0.95 }}>{town}</div>
          {county ? <div style={{ fontFamily: FONT_COND, fontSize: 42, fontWeight: 600, letterSpacing: "0.1em", color: C.sub, marginTop: 14, textTransform: "uppercase" }}>{county} County{region ? ` · ${region}` : ""}</div> : null}
        </div>
      </div>
      <Frame />
    </AbsoluteFill>
  );
};

// Retirement-forum post (the woman's "four sentences") — light paper card.
export const QuoteCard: React.FC<{ user?: string; meta?: string; lines: string[] }> = ({ user = "PortlandTransplant", meta = "posted in a retirement forum", lines }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.bg, alignItems: "center", justifyContent: "center", opacity: useBeatFade() }}>
      <div style={{ width: 1200, background: "#FBF9F3", border: `1px solid ${C.line}`, borderLeft: `8px solid ${C.danger}`, padding: "46px 56px", boxShadow: "0 24px 56px rgba(60,45,25,0.16)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 28 }}>
          <div style={{ width: 62, height: 62, borderRadius: "50%", background: C.danger, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_COND, fontWeight: 700, fontSize: 34, color: "#F7F4EC" }}>P</div>
          <div>
            <div style={{ fontFamily: FONT_COND, fontWeight: 700, fontSize: 30, color: C.ink }}>{user}</div>
            <div style={{ fontFamily: FONT_BODY, fontStyle: "italic", fontSize: 23, color: C.sub }}>{meta}</div>
          </div>
        </div>
        {lines.map((ln, i) => {
          const op = interpolate(frame, [10 + i * 16, 26 + i * 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const up = interpolate(frame, [10 + i * 16, 26 + i * 16], [14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return <div key={i} style={{ fontFamily: FONT_BODY, fontSize: 42, lineHeight: 1.38, color: C.ink, opacity: op, transform: `translateY(${up}px)`, marginBottom: 10 }}>{ln}</div>;
        })}
      </div>
      <Frame />
    </AbsoluteFill>
  );
};

export const CheckList: React.FC<{ title?: string; items: string[]; accent?: string; cross?: boolean }> = ({ title, items, accent = C.green, cross = false }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.bg, padding: "150px 180px", justifyContent: "center", opacity: useBeatFade() }}>
      {title ? <div style={{ fontFamily: FONT_DISPLAY, fontSize: 62, color: C.ink, marginBottom: 46, lineHeight: 1.06 }}>{title}</div> : null}
      <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
        {items.map((it, i) => {
          const s = spring({ frame: frame - (8 + i * 10), fps: 30, config: { damping: 140 }, durationInFrames: 22 });
          const op = interpolate(s, [0, 1], [0, 1]); const x = interpolate(s, [0, 1], [-30, 0]);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, opacity: op, transform: `translateX(${x}px)` }}>
              <div style={{ width: 54, height: 54, background: cross ? C.danger : accent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_COND, fontWeight: 700, fontSize: 34, color: "#F7F4EC", flexShrink: 0 }}>{cross ? "✕" : "✓"}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 42, color: C.ink }}>{it}</div>
            </div>
          );
        })}
      </div>
      <Frame />
    </AbsoluteFill>
  );
};

export const CTAcard: React.FC<{ headline?: string; ledgers?: string[]; url?: string; note?: string }> = ({
  headline = "Get the Tennessee Bound guide", ledgers = ["Tax Ledger", "Town Ledger", "Landing Ledger"], url = "tennesseebound.it.com", note,
}) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 160 }, durationInFrames: 30 });
  const pulse = 1 + Math.sin(frame / 18) * 0.012;
  return (
    <AbsoluteFill style={{ background: C.bg, alignItems: "center", justifyContent: "center", opacity: useBeatFade() }}>
      <div style={{ display: "flex", alignItems: "center", gap: 84, transform: `scale(${interpolate(s, [0, 1], [0.88, 1])})` }}>
        <div style={{ background: "#F7F4EC", padding: 18, border: `1px solid ${C.line}`, transform: `scale(${pulse})`, boxShadow: "0 18px 44px rgba(60,45,25,0.22)" }}>
          <Img src={staticFile("tn/qr.png")} style={{ width: 340, height: 340, display: "block" }} />
          <div style={{ fontFamily: FONT_COND, fontWeight: 700, fontSize: 24, letterSpacing: "0.16em", color: C.ink, textAlign: "center", marginTop: 10, textTransform: "uppercase" }}>Scan to visit</div>
        </div>
        <div style={{ maxWidth: 820 }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 74, lineHeight: 1.04, color: C.ink }}>{headline}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 30 }}>
            {ledgers.map((l, i) => {
              const op = interpolate(frame, [16 + i * 10, 30 + i * 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, opacity: op }}>
                <div style={{ width: 14, height: 14, background: C.danger }} />
                <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: C.ink }}>{l}</span>
              </div>;
            })}
          </div>
          <div style={{ display: "inline-block", fontFamily: FONT_COND, fontWeight: 700, fontSize: 44, color: "#F7F4EC", background: C.ink, padding: "12px 26px", marginTop: 34 }}>{url}</div>
          {note ? <div style={{ fontFamily: FONT_BODY, fontStyle: "italic", fontSize: 30, color: C.sub, marginTop: 16 }}>{note}</div> : null}
        </div>
      </div>
      <Frame />
    </AbsoluteFill>
  );
};
