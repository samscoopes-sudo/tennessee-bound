// film.tsx — assembles scenes.json into one film: Series of scenes + continuous VO + standing QR.
import React from "react";
import { AbsoluteFill, Audio, Series, staticFile } from "remotion";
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

// Map scene.type -> element.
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

export const Film: React.FC<{ placeholder?: boolean; audio?: boolean }> = ({ placeholder = false, audio = true }) => {
  return (
    <PlaceholderContext.Provider value={placeholder}>
      <AbsoluteFill style={{ backgroundColor: C.bg }}>
        {audio ? <Audio src={staticFile("tn/vo.wav")} /> : null}
        <Series>
          {SCENES.map((s) => (
            <Series.Sequence key={s.id} durationInFrames={Math.max(1, s.durF || 1)}>
              {renderScene(s)}
            </Series.Sequence>
          ))}
        </Series>
        <StandingQR />
      </AbsoluteFill>
    </PlaceholderContext.Provider>
  );
};
