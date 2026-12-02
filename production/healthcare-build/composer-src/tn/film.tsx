// The full film — a fast-cut Series of ~86 scenes, synced to the VO (28,412 frames @ 30fps).
import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { ACCENT, INK, YELLOW, GOOD } from "./kit";
import { Photo, Kinetic, Stat, CheckItem, CTAcard } from "./shots";
import { MapUSA } from "../tn-maps/MapUSA";
import { MapTNTest } from "../tn-maps/MapTN";
import { Beat2Headlines } from "../tn-beats/Beat2Headlines";
import { Beat3Analogy } from "../tn-beats/Beat3Analogy";
import { Locator, DriveTime, MapCount, Overlap, Shimmer, SplitScreen } from "./maps";
import { IconRow, Timeline, BarsVs, AmbClock, Timer, CauseChain, RiskBars, RankBar, HeadToHead, AccessInfo } from "./charts";
import { Quote, Stamp, ProductCard, Recap } from "./cards";

type Scene = { k: string; d: number; p?: any };
const P = (src: string, d: number, kicker?: string, caption?: React.ReactNode, pan?: any, sub?: string): Scene =>
  ({ k: "PHOTO", d, p: { src: `tn/${src}.jpg`, kicker, caption, pan, sub } });
const K = (d: number, p: any): Scene => ({ k: "KINETIC", d, p });
const S = (d: number, p: any): Scene => ({ k: "STAT", d, p });

// ---- scene list (each beat's scenes sum to that beat's VO span) ----
export const SCENES: Scene[] = [
  // b01 CNBC #50 (593)
  { k: "US", d: 360 }, P("smokies1", 233, "CNBC · AMERICA'S TOP STATES 2026", <>“The worst state in America to live in.”</>, "in"),
  // b02 headline traveled (530)
  { k: "HEADLINES", d: 300 }, P("town_aerial1", 230, "THE HEADLINE WENT EVERYWHERE", <>Politicians, Reddit, retirement forums — everyone had a take.</>, "out"),
  // b03 analogy (412)
  { k: "ANALOGY", d: 412 },
  // b04 95 counties (764)
  { k: "TN95", d: 420 }, P("overlook1", 344, "NINETY-FIVE COUNTIES", <>The gap between the best and worst isn’t small. It’s enormous.</>, "in"),
  // b05 not taxes → healthcare (1203)
  { k: "ICON", d: 540 }, P("house2", 223, "CHEAP ON PAPER", <>Low price. Low taxes. Gorgeous views.</>, "l"),
  P("road2", 220, undefined, <>Then a medical emergency —</>, "r"),
  P("hospital1", 220, "FORTY-FIVE MINUTES AWAY", <>…and the nearest hospital is a two-lane drive through the mountains.</>, "in"),
  // b06 Celina / Clay (962)
  { k: "LOC", d: 300 }, P("celina1", 230, "CELINA · CLAY COUNTY", <>A quiet town near the Kentucky border.</>, "l"),
  P("bluff1", 216, undefined, <>River bluffs, hardwood forest, a little town square.</>, "r"),
  P("house2", 216, "A FIXED-INCOME DREAM", <>Sort the real-estate listings by price and it looks perfect.</>, "in"),
  // b07 chamber recruited (674)
  P("downtown3", 230, "THE CHAMBER OF COMMERCE", <>They built a committee just to recruit retirees.</>, "l"),
  P("senior5", 222, undefined, <>Weekend getaways. “Come visit — imagine yourself here.”</>, "in"),
  P("moving1", 222, "AND IT WAS WORKING", <>People were moving in.</>, "r"),
  // b08 hospital closed (60)
  { k: "STAMP", d: 60 },
  // b09 drive-time (1243)
  P("hospital3", 300, "CUMBERLAND RIVER HOSPITAL", <>Twenty-five beds. An ER. Gone.</>, "in"),
  { k: "DRIVE", d: 360 },
  P("road4", 300, "THIRTY MINUTES — IN CLEAR WEATHER", <>Mountain roads. Fog. Ice.</>, "r"),
  P("ambulance4", 283, undefined, <>And that’s if you’re not in the back of the ambulance.</>, "in"),
  // b10 Seattle quote (1113)
  P("senior3", 300, "A RETIREE FROM SEATTLE", <>She moved here — and joined the committee recruiting others.</>, "l"),
  { k: "QUOTE", d: 500 },
  P("porch1", 313, undefined, <>She watched the one thing that made it work disappear.</>, "out"),
  // b11 17 closures (226)
  { k: "TIMELINE", d: 226 },
  // b12 TN vs TX (552)
  { k: "BARSVS", d: 552 },
  // b13 21 counties (381)
  { k: "COUNT", d: 381 },
  // b14 emergency (722)
  { k: "AMBCLOCK", d: 420 }, P("er1", 302, "NO ER · NO BEDS", <>A stroke. A heart attack. A fall that breaks a hip.</>, "in"),
  // b15 Meigs 97 min (535)
  { k: "TIMER", d: 360 }, P("ambulance1", 175, "NINETY-SEVEN MINUTES", <>That’s not a one-time failure.</>, "r"),
  // b16 affordable = desert (972)
  { k: "OVERLAP", d: 360 }, P("forsale1", 206, "CHEAPEST ON THE SEARCH", <>The same counties.</>, "in"),
  P("house3", 206, undefined, <>Smaller tax base, fewer patients, no way to keep a hospital open.</>, "l"),
  K(200, { eyebrow: "THE TRAP", lines: [<>The affordable county and the</>, <span style={{ color: ACCENT }}>healthcare desert</span>, <>are the same place.</>], size: 70 }),
  // b17 cause chain (650)
  { k: "CAUSE", d: 420 }, P("doctor4", 230, "CAN'T RECRUIT · CAN'T STAY OPEN", <>Empty exam rooms in county after county.</>, "in"),
  // b18 12+19 at risk (714)
  { k: "RISK", d: 500 }, P("hospital3", 214, "ALREADY IN THE PIPELINE", <>More closures are coming.</>, "out"),
  // b19 $200k (1048)
  P("doctor1", 300, "IT GOES DEEPER THAN HOSPITALS", <>Tennessee can’t recruit family doctors to its rural counties.</>, "in"),
  S(430, { eyebrow: "THE INCENTIVE ON THE TABLE", value: "$200,000", unit: "JUST TO GET ONE TO SET UP SHOP", sub: "If it takes that much, the shortage isn’t theoretical." }),
  P("doctor3", 318, undefined, <>One family doctor. In one rural county.</>, "r"),
  // b20 life expectancy (318)
  { k: "RANK", d: 318 },
  // b21 Williamson vs Cocke (1032)
  P("franklin1", 340, "WILLIAMSON COUNTY · 81.5 YEARS", <>Suburban. Affluent. Excellent care.</>, "l"),
  P("newport1", 340, "COCKE COUNTY · HIGH 60s", <>Remote. Limited access.</>, "r"),
  { k: "HEAD2HEAD", d: 352 },
  // b22 access to care (1154)
  { k: "ACCESS", d: 480 }, P("ambulance2", 340, "EIGHT MINUTES — OR FORTY-FIVE", <>The biggest predictor of that gap is access to care.</>, "in"),
  K(334, { eyebrow: undefined, lines: [<>That’s not drama.</>, <span style={{ color: ACCENT }}>That’s arithmetic.</span>], size: 88, center: true }),
  // b23 five-step check (5275) — intro + 5 steps (each = card + B-roll) + outro
  K(278, { eyebrow: "EVALUATE ANY TENNESSEE COUNTY", lines: [<>The check most people</>, <span style={{ color: ACCENT }}>never do.</span>], size: 84 }),
  { k: "CHECK", d: 400, p: { n: 1, title: <>Does the county have a hospital at all?</>, src: "hospital1", source: "TN Department of Health — published list" } },
  P("map_app1", 351, undefined, <>Most people check the house and the taxes — not this.</>, "in"),
  { k: "CHECK", d: 420, p: { n: 2, title: <>Is that hospital on the at-risk list?</>, src: "hospital4", source: "Center for Healthcare Quality & Payment Reform" } },
  P("hospital3", 319, undefined, <>A hospital that may not exist in three years isn’t the same bet.</>, "out"),
  { k: "CHECK", d: 450, p: { n: 3, title: <>Check drive time — not distance.</>, src: "road2", source: "Any maps app · 25–30 min is the line" } },
  P("road3", 401, "SNOW · ICE · FOG · A DOWNED TREE", <>Twenty miles on a mountain road isn’t twenty miles on a highway.</>, "r"),
  { k: "CHECK", d: 450, p: { n: 4, title: <>Check primary-care access.</>, src: "doctor2", source: "County Health Rankings · Univ. of Wisconsin" } },
  P("doctor3", 300, undefined, <>Some rural counties have one doctor for 3,000–4,000 residents.</>, "in"),
  P("senior6", 278, undefined, <>If you manage a chronic condition, that’s the whole ballgame.</>, "l"),
  { k: "CHECK", d: 500, p: { n: 5, title: <>Check the ambulance service.</>, src: "ambulance3", source: "TACIR ambulance report · 2026" } },
  P("ambulance4", 650, undefined, <>Two trucks over a huge rural area is a different world.</>, "r"),
  K(478, { eyebrow: "LESS THAN AN AFTERNOON", lines: [<>Narrowed it to two or three counties?</>, <>This whole check is one afternoon.</>], size: 60 }),
  // b24 Town Ledger (1280)
  { k: "PRODUCT", d: 760 }, P("realestate_web1", 260, "WORKED EXAMPLES + BLANK WORKSHEET", <>Run the same scorecard on your own short list.</>, "in"),
  K(260, { eyebrow: "LINK IN THE DESCRIPTION", lines: [<span style={{ color: ACCENT }}>tennesseebound.it.com</span>], size: 72, center: true }),
  // b25 fair to Tennessee (1096)
  P("smokies2", 230, "TO BE FAIR TO TENNESSEE", <>This state has some of the best retirement counties in the South.</>, "in"),
  P("farm1", 220, undefined, <>Land in the right part —</>, "l"),
  P("downtown1", 220, undefined, <>stable care, reasonable taxes, real beauty —</>, "r"),
  P("fallcolor1", 220, "AND YOUR DOLLARS GO FURTHER", <>further than almost any state in the country.</>, "in"),
  K(206, { lines: [<>No income tax. Four real seasons.</>, <span style={{ color: GOOD }}>Genuinely hard to beat.</span>], size: 64 }),
  // b26 95 places (971)
  { k: "SHIMMER", d: 420 }, K(280, { eyebrow: "NINETY-FIVE PLACES", lines: [<>Tennessee is not one place.</>, <>It’s <span style={{ color: ACCENT }}>ninety-five</span> places.</>], size: 72 }),
  P("sunrise1", 271, undefined, <>Wildly different from each other.</>, "out"),
  // b27 two-county split (515)
  { k: "SPLIT", d: 515 },
  // b28 CNBC averaged (844)
  { k: "RECAP", d: 520 }, P("welcome1", 324, "YOUR DECISION ISN'T ABOUT TENNESSEE", <>It’s about <span style={{ color: YELLOW, background: INK, padding: "0 8px" }}>which part.</span></>, "in"),
  // b29 CTA (2573)
  { k: "CTA", d: 380, p: { kicker: "LIKE", icon: "👍", title: <>It pushes this to others running their numbers right now.</> } },
  P("countryside1", 222, undefined, <>That matters.</>, "r"),
  { k: "CTA", d: 380, p: { kicker: "SUBSCRIBE", icon: "🔔", title: <>Next: the full six-variable county scorecard — free, in ~90 minutes.</> } },
  P("farm2", 159, undefined, <>It just takes the willingness to do the homework.</>, "in"),
  { k: "CTA", d: 497, p: { kicker: "THE TOWN LEDGER", icon: "📘", title: <>The full framework, worked examples, and a blank worksheet.</>, sub: "tennesseebound.it.com" } },
  K(460, { eyebrow: "THE JOB OF A HEADLINE IS TO GET ATTENTION", lines: [<>Your job is to get</>, <span style={{ color: ACCENT }}>specific.</span>], size: 92, center: true }),
  P("fallcolor2", 475, "YOU'RE DOING IT RIGHT NOW", <>Keep going. We’ll see you in the next one.</>, "out"),
];

const REG: Record<string, React.FC<any>> = {
  US: MapUSA, TN95: MapTNTest, HEADLINES: Beat2Headlines, ANALOGY: Beat3Analogy,
  LOC: Locator, DRIVE: DriveTime, COUNT: MapCount, OVERLAP: Overlap, SHIMMER: Shimmer, SPLIT: SplitScreen,
  ICON: IconRow, TIMELINE: Timeline, BARSVS: BarsVs, AMBCLOCK: AmbClock, TIMER: Timer, CAUSE: CauseChain,
  RISK: RiskBars, RANK: RankBar, ACCESS: AccessInfo, HEAD2HEAD: HeadToHead,
  QUOTE: Quote, STAMP: Stamp, PRODUCT: ProductCard, RECAP: Recap,
  PHOTO: Photo, KINETIC: Kinetic, STAT: Stat, CHECK: CheckItem, CTA: CTAcard,
};

export const TOTAL = SCENES.reduce((a, s) => a + s.d, 0);

export const Film: React.FC = () => (
  <AbsoluteFill style={{ background: "#F4F1EA" }}>
    <Series>
      {SCENES.map((s, i) => {
        const C = REG[s.k];
        return (
          <Series.Sequence key={i} durationInFrames={s.d}>
            <C {...(s.p || {})} />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
