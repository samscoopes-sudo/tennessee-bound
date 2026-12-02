// The full film — data-driven Series of ~106 word-anchored scenes, synced to the VO.
import React from "react";
import { AbsoluteFill, Series, Img, staticFile, useCurrentFrame, interpolate } from "remotion";
import { PlaceholderContext, F, INK, STROKE, MUTE, cl } from "./kit";
import scenesData from "../tn-beats/scenes.json";
import { Photo, Kinetic, Stat, CheckItem, CTAcard, Ratio } from "./shots";
import { MapUSA } from "../tn-maps/MapUSA";
import { MapTNTest } from "../tn-maps/MapTN";
import { Beat2Headlines } from "../tn-beats/Beat2Headlines";
import { Beat3Analogy } from "../tn-beats/Beat3Analogy";
import { Locator, DriveTime, MapCount, Overlap, Shimmer, SplitScreen } from "./maps";
import { IconRow, Timeline, BarsVs, AmbClock, Timer, CauseChain, RiskBars, RankBar, HeadToHead, AccessInfo } from "./charts";
import { Quote, Stamp, ProductCard, Recap } from "./cards";

type Scene = { i: number; t: string; startF: number; durF: number; anchor: string; [k: string]: any };
export const SCENES = scenesData as Scene[];
export const TOTAL = SCENES.reduce((a, s) => a + s.durF, 0);

const REG: Record<string, React.FC<any>> = {
  US: MapUSA, TN95: MapTNTest, HEADLINES: Beat2Headlines, ANALOGY: Beat3Analogy,
  LOC: Locator, DRIVE: DriveTime, COUNT: MapCount, OVERLAP: Overlap, SHIMMER: Shimmer, SPLIT: SplitScreen,
  ICON: IconRow, TIMELINE: Timeline, BARSVS: BarsVs, AMBCLOCK: AmbClock, TIMER: Timer, CAUSE: CauseChain,
  RISK: RiskBars, RANK: RankBar, ACCESS: AccessInfo, HEAD2HEAD: HeadToHead,
  QUOTE: Quote, STAMP: Stamp, PRODUCT: ProductCard, RECAP: Recap,
  PHOTO: Photo, KINETIC: Kinetic, STAT: Stat, CHECK: CheckItem, CTA: CTAcard, RATIO: Ratio,
};

const PANS = ["in", "l", "r", "out"] as const;

// scene windows where a standing corner QR would clash (dramatic beat + scenes that already show a big QR)
const HIDE_QR = SCENES.filter((s) => s.t === "STAMP" || s.qr || (s.t === "PRODUCT") || (s.t === "CTA" && s.sub))
  .map((s) => [s.startF, s.startF + s.durF] as [number, number]);

const StandingQR: React.FC = () => {
  const f = useCurrentFrame();
  const inOp = interpolate(f, [40, 70], [0, 1], cl);
  const hidden = HIDE_QR.some(([a, b]) => f >= a - 12 && f <= b + 2);
  const op = hidden ? 0 : inOp * 0.95;
  return (
    <div style={{ position: "absolute", top: 140, right: 70, opacity: op, textAlign: "center", pointerEvents: "none" }}>
      <div style={{ padding: 12, background: "#F7F4EC", border: `1px solid ${STROKE}`, boxShadow: "0 10px 26px rgba(60,45,25,0.26)" }}>
        <Img src={staticFile("tn/qr_ledger.png")} style={{ width: 150, height: 150, display: "block" }} />
      </div>
      <div style={{ marginTop: 7, fontFamily: F, fontWeight: 700, letterSpacing: "0.14em", fontSize: 16, color: "#F7F4EC",
        background: INK, padding: "4px 12px", display: "inline-block" }}>SCAN</div>
    </div>
  );
};

export const Film: React.FC<{ placeholder?: boolean }> = ({ placeholder = false }) => (
  <PlaceholderContext.Provider value={placeholder}>
    <AbsoluteFill style={{ background: "#F4F1EA" }}>
      <Series>
        {SCENES.map((s, i) => {
          const C = REG[s.t] || Kinetic;
          const { i: _i, t, startF, durF, anchor, ...props } = s;
          if (s.t === "PHOTO" && !props.pan) props.pan = PANS[i % 4];
          return (
            <Series.Sequence key={i} durationInFrames={durF}>
              <C {...props} />
            </Series.Sequence>
          );
        })}
      </Series>
      <StandingQR />
    </AbsoluteFill>
  </PlaceholderContext.Provider>
);
