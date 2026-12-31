import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BG, INK, MUTE, ALARM, YELLOW, STROKE, F, SERIF, cl, ease, Frame, useBeatFade } from "./kit";

const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: BG, opacity: useBeatFade() }}>{children}<Frame /></AbsoluteFill>
);

const NewspaperHeadline: React.FC<{ data: any }> = ({ data = {} }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 160 }, durationInFrames: 30 });
  const rise = interpolate(s, [0, 1], [60, 0]);
  const rot = interpolate(s, [0, 1], [-2.5, -1]);
  const outlet = data.outlet ?? "TENNESSEE RECORD";
  const headline = data.headline ?? "";
  const byline = data.byline ?? "";
  const date = data.date ?? "";
  return (
    <Shell>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 1180, background: "#FBF9F3", border: `1px solid ${STROKE}`, padding: "44px 54px",
          transform: `rotate(${rot}deg) translateY(${rise}px)`, boxShadow: "0 30px 70px rgba(60,45,25,0.22)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: `3px solid ${INK}`, paddingBottom: 10 }}>
            <span style={{ fontFamily: F, fontWeight: 700, fontSize: 34, letterSpacing: "0.04em", color: INK }}>{outlet}</span>
            <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 22, color: MUTE }}>{date}</span>
          </div>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 64, lineHeight: 1.06, marginTop: 24, color: INK }}>{headline}</div>
          {byline && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 26, color: MUTE, marginTop: 18 }}>{byline}</div>}
          <div style={{ marginTop: 24, display: "flex", gap: 30 }}>
            <div style={{ flex: 1 }}>
              {Array.from({ length: 4 }).map((_, i) => {
                const w = 100 - ((i * 37) % 25);
                const op = interpolate(f, [26 + i * 4, 34 + i * 4], [0, 1], cl);
                const hw = i === 1 ? interpolate(f, [50, 68], [0, 1], ease) : 0;
                return <div key={i} style={{ position: "relative", height: 14, margin: "14px 0", width: `${w}%`, opacity: op }}>
                  {i === 1 && <div style={{ position: "absolute", inset: "-3px -4px", background: YELLOW, width: `${hw * 100}%` }} />}
                  <div style={{ position: "absolute", inset: 0, background: "#C9C2B2" }} />
                </div>;
              })}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};

const SourceCitation: React.FC<{ data: any }> = ({ data = {} }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [6, 22], [0, 1], cl);
  const y = interpolate(f, [6, 22], [20, 0], ease);
  const source = data.source ?? "";
  const quote = data.quote ?? "";
  const date = data.date ?? "";
  return (
    <Shell>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 1200, opacity: op, transform: `translateY(${y}px)` }}>
          <div style={{ fontFamily: F, fontWeight: 700, letterSpacing: "0.18em", fontSize: 24, color: ALARM, textTransform: "uppercase", marginBottom: 20 }}>{source}</div>
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ width: 7, background: ALARM, borderRadius: 1, flexShrink: 0 }} />
            <div>
              <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 56, color: INK, lineHeight: 1.2 }}>"{quote}"</div>
              {date && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 26, color: MUTE, marginTop: 16 }}>{date}</div>}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};

const DataTable: React.FC<{ data: any }> = ({ data = {} }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = data.title ?? "";
  const rows = data.rows ?? [];
  return (
    <Shell>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 1100 }}>
          {title && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 54, color: INK, marginBottom: 36, lineHeight: 1.08,
            opacity: interpolate(f, [2, 16], [0, 1], cl) }}>{title}</div>}
          <div style={{ background: "#FBF9F3", border: `1px solid ${STROKE}`, overflow: "hidden" }}>
            {rows.map((row: any, i: number) => {
              const s = spring({ frame: f - (12 + i * 8), fps, config: { damping: 140 }, durationInFrames: 20 });
              return (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "20px 36px",
                  borderBottom: i < rows.length - 1 ? `1px solid ${STROKE}` : "none",
                  opacity: interpolate(s, [0, 1], [0, 1]), transform: `translateX(${interpolate(s, [0, 1], [-20, 0])}px)` }}>
                  <span style={{ fontFamily: SERIF, fontSize: 36, color: INK }}>{row.metric}</span>
                  <span style={{ fontFamily: F, fontWeight: 700, fontSize: 36, color: ALARM }}>{row.value}</span>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </Shell>
  );
};

export const Article: React.FC<{ motif: string; title?: string; data?: any }> = ({ motif, title, data }) => {
  switch (motif) {
    case "newspaper_headline": return <NewspaperHeadline data={data} />;
    case "source_citation": return <SourceCitation data={data} />;
    case "data_table": return <DataTable data={data} />;
    default: return <SourceCitation data={data} />;
  }
};
