// Registry — maps engine codes to components and exposes the beat list (timed from words.json).
import React from "react";
import { Composition } from "remotion";
import beats from "../tn-beats/beats.json";
import { MapUSA } from "../tn-maps/MapUSA";
import { MapTNTest } from "../tn-maps/MapTN";
import { Beat2Headlines } from "../tn-beats/Beat2Headlines";
import { Beat3Analogy } from "../tn-beats/Beat3Analogy";
import { Locator, DriveTime, MapCount, Overlap, Shimmer, SplitScreen } from "./maps";
import { IconRow, Timeline, BarsVs, AmbClock, Timer, CauseChain, RiskBars, StatSlam, RankBar, HeadToHead, AccessInfo } from "./charts";
import { Scenery, Stamp, Quote, Checklist, ProductCard, SceneryWarm, Recap, CTA } from "./cards";

export type Beat = { id: string; engine: string; start: number; end: number; dur: number; startF: number; durF: number; anchor: string };
export const BEATS = (beats as Beat[]).map((b) => ({ ...b, id: b.id.replace(/_/g, "-") }));

export const REG: Record<string, React.FC<any>> = {
  MapUSA, Beat2: Beat2Headlines, Beat3: Beat3Analogy, MapTN: MapTNTest,
  IconRow, Locator, Scenery, Stamp, DriveTime, Quote, Timeline, BarsVs, MapCount,
  AmbClock, Timer, Overlap, CauseChain, RiskBars, StatSlam, RankBar, HeadToHead,
  AccessInfo, Checklist, ProductCard, SceneryWarm, Shimmer, SplitScreen, Recap, CTA,
};

export const TNBeatCompositions: React.FC = () => (
  <>
    {BEATS.map((b) => {
      const C = REG[b.engine];
      if (!C) return null;
      return (
        <Composition key={b.id} id={b.id} component={C as any}
          width={1920} height={1080} fps={30} durationInFrames={b.durF} />
      );
    })}
  </>
);
