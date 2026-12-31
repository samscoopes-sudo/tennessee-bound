// film.tsx — assembles scenes.json into one film with varied transitions.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { fade } from "@remotion/transitions/fade";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { C, StandingQR, PlaceholderContext } from "./kit";
import { Photo, Kinetic } from "./shots";
import { BigStat, BarCompare, Ratio, Pictograph, Donut, Trend, Gauge } from "./charts";
import { MGFX } from "./mgfx";
import { TNMap, Map3D } from "./maps";
import { TitleCard, SectionCard, QuoteCard, CheckList, CTAcard } from "./cards";
import { Article } from "./article";
import { Infographic } from "./infographic";
import scenesJson from "../tn-beats/scenes.json";

export type Scene = {
  id: string;
  type: string;
  durF: number;
  [k: string]: any;
};

export const SCENES: Scene[] = (scenesJson as any).scenes ?? [];
export const totalFrames = () => SCENES.reduce((a, s) => a + Math.max(1, s.durF || 1), 0);

const REG: Record<string, (s: Scene) => React.ReactNode> = {
  TITLE: (s) => <TitleCard kicker={s.kicker} title={s.title} sub={s.sub} />,
  SECTION: (s) => <SectionCard n={s.n} town={s.town} county={s.county} region={s.region} />,
  PHOTO: (s) => <Photo slot={s.src} cap={s.cap} hi={s.hi} sub={s.sub} zoom={s.zoom} pan={s.pan} />,
  FOOTAGE: (s) => <Photo slot={s.src} cap={s.cap} hi={s.hi} sub={s.sub} zoom={s.zoom} pan={s.pan} />,
  KINETIC: (s) => <Kinetic text={s.text} accent={s.accent} eye={s.eye} hi={s.hi} />,
  STAT: (s) => <BigStat prefix={s.prefix} value={s.value} decimals={s.decimals} suffix={s.suffix} label={s.label} sub={s.sub} color={s.color} />,
  BARS: (s) => <BarCompare title={s.title} prefix={s.prefix} unit={s.unit} bars={s.bars} />,
  RATIO: (s) => <Ratio title={s.title} left={s.left} right={s.right} />,
  MAP: (s) => <TNMap title={s.title} highlight={s.highlight} highlightColor={s.highlightColor} pins={s.pins} route={s.route} note={s.note} />,
  MAP3D: (s) => <Map3D title={s.title} highlight={s.highlight} highlightColor={s.highlightColor} pins={s.pins} note={s.note} />,
  PICTO: (s) => <Pictograph eye={s.eye} title={s.title} count={s.count} total={s.total} glyph={s.glyph} color={s.color} label={s.label} />,
  DONUT: (s) => <Donut eye={s.eye} title={s.title} pct={s.pct} label={s.label} color={s.color} sub={s.sub} />,
  TREND: (s) => <Trend eye={s.eye} title={s.title} points={s.points} color={s.color} unit={s.unit} prefix={s.prefix} note={s.note} />,
  GAUGE: (s) => <Gauge eye={s.eye} title={s.title} value={s.value} min={s.min} max={s.max} unit={s.unit} label={s.label} color={s.color} />,
  MGFX: (s) => <MGFX motif={s.motif} title={s.title} sub={s.sub} accent={s.accent} data={s.data} />,
  QUOTE: (s) => <QuoteCard user={s.user} meta={s.meta} lines={s.lines} />,
  LIST: (s) => <CheckList title={s.title} items={s.items} accent={s.accent} cross={s.cross} />,
  CTA: (s) => <CTAcard headline={s.headline} ledgers={s.ledgers} url={s.url} note={s.note} />,
  ARTICLE: (s) => <Article motif={s.motif} title={s.title} data={s.data} />,
  INFOGRAPHIC: (s) => <Infographic motif={s.motif} title={s.title} data={s.data} />,
};

const renderScene = (s: Scene) => (REG[s.type] ?? REG.KINETIC)(s);

// Transition picker: varies by scene index + type for visual rhythm
type Dir = "from-left" | "from-right" | "from-top" | "from-bottom";
const SLIDE_DIRS: Dir[] = ["from-left", "from-right", "from-top", "from-bottom"];
const WIPE_DIRS: Dir[] = ["from-left", "from-right", "from-top", "from-bottom"];

function pickTransition(idx: number, scene: Scene, prevScene: Scene | null, fps: number) {
  const dur = 8; // 8 frames ≈ 0.27s — snappy Vox-style
  const t = linearTiming({ durationInFrames: dur });
  const tSpring = springTiming({ config: { damping: 14, stiffness: 180 }, durationInFrames: 10 });

  // Section/Title cards: wipe from top (dramatic reveal)
  if (scene.type === "SECTION" || scene.type === "TITLE") {
    return { transition: { timing: t, presentation: wipe({ direction: "from-top" }) } };
  }

  // CTA: clock wipe for emphasis
  if (scene.type === "CTA") {
    return { transition: { timing: linearTiming({ durationInFrames: 12 }), presentation: clockWipe({ width: 1920, height: 1080 }) } };
  }

  // MAP scenes: slide from bottom (rising from geography)
  if (scene.type === "MAP" || scene.type === "MAP3D") {
    return { transition: { timing: tSpring, presentation: slide({ direction: "from-bottom" }) } };
  }

  // PHOTO → PHOTO: hard cut (80% per Vox grammar) or slide
  if (scene.type === "PHOTO" && prevScene?.type === "PHOTO") {
    if (idx % 3 === 0) {
      return { transition: { timing: linearTiming({ durationInFrames: 4 }), presentation: slide({ direction: SLIDE_DIRS[idx % 4] }) } };
    }
    return null; // hard cut — no transition
  }

  // PHOTO after data: slide from direction for visual break
  if (scene.type === "PHOTO") {
    return { transition: { timing: t, presentation: slide({ direction: SLIDE_DIRS[idx % 4] }) } };
  }

  // Data scenes (STAT, BARS, TREND, etc.): wipe from varied directions
  if (["STAT", "BARS", "TREND", "DONUT", "GAUGE", "RATIO", "PICTO"].includes(scene.type)) {
    return { transition: { timing: t, presentation: wipe({ direction: WIPE_DIRS[(idx + 1) % 4] }) } };
  }

  // KINETIC: alternate between slide directions and fade
  if (scene.type === "KINETIC") {
    if (idx % 3 === 0) {
      return { transition: { timing: linearTiming({ durationInFrames: 5 }), presentation: fade() } };
    }
    return { transition: { timing: t, presentation: slide({ direction: SLIDE_DIRS[(idx + 2) % 4] }) } };
  }

  // MGFX/INFOGRAPHIC/ARTICLE: wipe or slide
  if (["MGFX", "INFOGRAPHIC", "ARTICLE"].includes(scene.type)) {
    return { transition: { timing: tSpring, presentation: slide({ direction: SLIDE_DIRS[(idx + 3) % 4] }) } };
  }

  // QUOTE: fade (soft entrance)
  if (scene.type === "QUOTE") {
    return { transition: { timing: linearTiming({ durationInFrames: 12 }), presentation: fade() } };
  }

  // LIST: slide from right
  if (scene.type === "LIST") {
    return { transition: { timing: t, presentation: slide({ direction: "from-right" }) } };
  }

  // Default: rotate through slide directions
  return { transition: { timing: t, presentation: slide({ direction: SLIDE_DIRS[idx % 4] }) } };
}

export const Film: React.FC<{ placeholder?: boolean; audio?: boolean }> = ({ placeholder = false, audio = true }) => {
  const { fps } = useVideoConfig();
  const elements: React.ReactNode[] = [];

  SCENES.forEach((s, i) => {
    const prev = i > 0 ? SCENES[i - 1] : null;
    const tr = i > 0 ? pickTransition(i, s, prev, fps) : null;

    if (tr) {
      elements.push(
        <TransitionSeries.Transition
          key={`t-${s.id}`}
          timing={tr.transition.timing}
          presentation={tr.transition.presentation as any}
        />
      );
    }

    elements.push(
      <TransitionSeries.Sequence key={s.id} durationInFrames={Math.max(1, s.durF || 1)}>
        {renderScene(s)}
      </TransitionSeries.Sequence>
    );
  });

  return (
    <PlaceholderContext.Provider value={placeholder}>
      <AbsoluteFill style={{ backgroundColor: C.bg }}>
        {audio ? <Audio src={staticFile("tn/vo.wav")} /> : null}
        <TransitionSeries>
          {elements}
        </TransitionSeries>
        <StandingQR />
      </AbsoluteFill>
    </PlaceholderContext.Provider>
  );
};
