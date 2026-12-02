// The full film — data-driven Series of ~106 word-anchored scenes, synced to the VO.
import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { PlaceholderContext } from "./kit";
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
    </AbsoluteFill>
  </PlaceholderContext.Provider>
);
