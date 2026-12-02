// Beat 2 — "the headline traveled fast": fast stacking news-headline cards + yellow highlighter.
// Placeholder stylized headlines (user swaps real screenshots).
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const BG = "#F4F1EA", INK = "#23201B", ACCENT = "#C0282D", YELLOW = "#FFD400", CARD = "#FFFFFF";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const CARDS = [
  { tag: "WSMV · NASHVILLE", text: "Tennessee ranked the WORST state to live", hi: [19, 24], rot: -2.2, x: -120, y: -150 },
  { tag: "NEWSCHANNEL 9", text: "'Dead last' for quality of life, CNBC says", hi: [1, 10], rot: 1.8, x: 90, y: -40 },
  { tag: "FOX 17 · MEMPHIS", text: "Governor blasts ranking as 'nonsense'", hi: [28, 37], rot: -1.4, x: -60, y: 110 },
  { tag: "REDDIT · r/tennessee", text: "Is TN really the worst? Locals weigh in", hi: [16, 21], rot: 2.6, x: 150, y: 210 },
];

const Card: React.FC<{ c: typeof CARDS[0]; t0: number }> = ({ c, t0 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = spring({ frame: f - t0, fps, config: { damping: 14, stiffness: 180, mass: 0.7 } });
  if (f < t0) return null;
  const op = interpolate(f, [t0, t0 + 4], [0, 1], cl);
  const hiW = interpolate(f, [t0 + 6, t0 + 16], [0, 1], cl);
  const pre = c.text.slice(0, c.hi[0]), mid = c.text.slice(c.hi[0], c.hi[1]), post = c.text.slice(c.hi[1]);
  return (
    <div style={{
      position: "absolute", left: 960 + c.x - 440, top: 420 + c.y, width: 880,
      transform: `rotate(${c.rot}deg) scale(${interpolate(p, [0, 1], [0.9, 1])}) translateY(${(1 - p) * 40}px)`,
      opacity: op, background: CARD, padding: "26px 34px", boxShadow: "0 24px 50px rgba(60,45,25,0.22), 0 4px 10px rgba(60,45,25,0.18)", borderTop: `4px solid ${ACCENT}`,
    }}>
      <div style={{ fontFamily: "'Oswald','Arial Narrow',sans-serif", fontWeight: 600, letterSpacing: "0.18em", fontSize: 18, color: ACCENT }}>{c.tag}</div>
      <div style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 38, color: INK, marginTop: 8, lineHeight: 1.15, position: "relative", whiteSpace: "pre-wrap" }}>
        {pre}
        <span style={{ position: "relative", display: "inline-block" }}>
          <span style={{ position: "absolute", left: -3, top: "0.14em", height: "0.82em", width: `${hiW * 100}%`, background: YELLOW, zIndex: 0, transform: "rotate(-0.8deg)" }} />
          <span style={{ position: "relative", zIndex: 1 }}>{mid}</span>
        </span>
        {post}
      </div>
    </div>
  );
};

export const Beat2Headlines: React.FC = () => {
  const f = useCurrentFrame();
  const eye = interpolate(f, [0, 14], [0, 1], cl);
  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: "absolute", left: 110, top: 86, opacity: eye }}>
        <div style={{ fontFamily: "'Oswald','Arial Narrow',sans-serif", fontWeight: 600, letterSpacing: "0.22em", fontSize: 24, color: ACCENT }}>THE HEADLINE TRAVELED FAST</div>
      </div>
      {CARDS.map((c, i) => <Card key={i} c={c} t0={10 + i * 14} />)}
      <div style={{ position: "absolute", inset: 48, border: "1px solid rgba(35,32,27,0.14)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
