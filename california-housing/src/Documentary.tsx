import { AbsoluteFill, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
// clockWipe removed to avoid type mismatch with other transitions

import { SCENES } from "./data/scenes";
import { OpeningHook, MasterPlannedScene, TenCitiesSetup } from "./scenes/IntroScene";
import { SubscribeCTA, LikeCTA, CommentCTA } from "./scenes/CTAScene";
import { CityMapScene } from "./scenes/CityScene";
import {
  FresnoDataScene,
  MantecaDataScene,
  ElkGroveDataScene,
  MaderaDataScene,
  LancasterDataScene,
  BigPictureScene,
  EmptyNeighborhoodScene,
  ClosingScene,
} from "./scenes/DataScenes";

const TRANSITION_FRAMES = 20;

function getTransition(index: number) {
  const pool = [
    fade(),
    slide({ direction: "from-left" }),
    slide({ direction: "from-right" }),
    slide({ direction: "from-bottom" }),
    wipe({ direction: "from-left" }),
    wipe({ direction: "from-right" }),
    flip({ direction: "from-left" }),
  ];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return pool[index % pool.length] as any;
}

function getSceneComponent(sceneId: string): React.FC {
  const map: Record<string, React.FC> = {
    "opening-hook": OpeningHook,
    "master-planned": MasterPlannedScene,
    "cta-subscribe": SubscribeCTA,
    "ten-cities-setup": TenCitiesSetup,
    "fresno-intro": () => (
      <CityMapScene
        cityIndex={0}
        subtitle="Geographic center of California — the affordable dream"
        stats={[
          { label: "Price Range", value: "$300K–$450K" },
          { label: "Target Buyer", value: "Coastal refugees" },
          { label: "Permits", value: "Surging 2021–24" },
        ]}
        variant="map"
      />
    ),
    "fresno-crisis": FresnoDataScene,
    "san-joaquin-intro": () => (
      <CityMapScene
        cityIndex={1}
        subtitle="Ground zero for California's new construction surplus"
        stats={[
          { label: "Active Listings", value: "500+" },
          { label: "County Income", value: "$75,000" },
        ]}
        variant="map"
      />
    ),
    "manteca-detail": MantecaDataScene,
    "mountain-house": () => (
      <CityMapScene
        cityIndex={2}
        subtitle="A planned community designed from scratch on a drafting table"
        stats={[
          { label: "Status", value: "Most extreme" },
          { label: "Pattern", value: "Every 3rd home empty" },
        ]}
        highlights={[
          "No existing town center",
          "Streets where every 3rd house has a builder lockbox",
          "Parks finished and green — homes dark behind blinds",
        ]}
        variant="stats"
      />
    ),
    "inland-empire-intro": () => (
      <CityMapScene
        cityIndex={3}
        subtitle="A parallel universe of new construction oversupply"
        stats={[
          { label: "Listings", value: "2,000+" },
          { label: "Price Decline", value: "-1.8% YoY" },
        ]}
        variant="map"
      />
    ),
    "beaumont": () => (
      <CityMapScene
        cityIndex={3}
        subtitle="80 miles east of LA — where the desert begins"
        stats={[
          { label: "Price Range", value: "$380K–$420K" },
          { label: "Empty per Street", value: "10–12 homes" },
          { label: "HOA", value: "Mowing empty lawns" },
        ]}
        highlights={[
          "San Gorgonio Mountain views",
          "Splash pads, community pools",
          "HOA pays crews to maintain vacant homes",
        ]}
        variant="split"
      />
    ),
    "cta-like": LikeCTA,
    "menifee": () => (
      <CityMapScene
        cityIndex={4}
        subtitle="A city that barely existed 20 years ago"
        stats={[
          { label: "Incorporated", value: "2008" },
          { label: "Price Range", value: "$380K–$450K" },
          { label: "Builders", value: "KB, Lennar, DR Horton" },
        ]}
        highlights={[
          "New homes competing against other new homes",
          "5 subdivisions within a 15-minute drive",
        ]}
        variant="split"
      />
    ),
    "lake-elsinore": () => (
      <CityMapScene
        cityIndex={5}
        subtitle="Views that look like someone cranked up the saturation"
        stats={[
          { label: "Price Range", value: "$400K" },
          { label: "Builders Cutting", value: "46% nationally" },
          { label: "Offering Incentives", value: "68% nationally" },
        ]}
        highlights={[
          "Rooftop decks with Santa Ana ridgeline views",
          "Rate buydowns, closing costs, furniture gift cards",
          "Builder holding the door wide open saying please",
        ]}
        variant="stats"
      />
    ),
    "sacramento-intro": () => (
      <CityMapScene
        cityIndex={6}
        subtitle="The state's reset button"
        stats={[
          { label: "Appeal", value: "Real jobs, real culture" },
          { label: "Promise", value: "Affordable homeownership" },
        ]}
        variant="map"
      />
    ),
    "elk-grove": ElkGroveDataScene,
    "rancho-cordova": () => (
      <CityMapScene
        cityIndex={7}
        subtitle="Complete in every physical way — missing the one thing that makes it real"
        stats={[
          { label: "Price Range", value: "$400K–$450K" },
          { label: "Pattern", value: "Models > Occupied" },
        ]}
        highlights={[
          "No trash cans on collection day",
          "No basketball hoops in driveways",
          "No bikes on front porches",
        ]}
        variant="stats"
      />
    ),
    "madera": MaderaDataScene,
    "lancaster-intro": () => (
      <CityMapScene
        cityIndex={9}
        subtitle="Edge of the Mojave — cheapest new homes in California"
        stats={[
          { label: "Price", value: "$280K–$350K" },
          { label: "State Median", value: "$750K" },
          { label: "Discount", value: "< Half median" },
        ]}
        variant="map"
      />
    ),
    "lancaster-commute": LancasterDataScene,
    "big-picture": BigPictureScene,
    "empty-neighborhood": EmptyNeighborhoodScene,
    "comment-cta": CommentCTA,
    "closing": ClosingScene,
  };

  return map[sceneId] || (() => null);
}

export const Documentary: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#FDF6EC" }}>
      <Audio src={staticFile("audio/voiceover.wav")} />

      <TransitionSeries>
        {SCENES.map((scene, i) => {
          const SceneComponent = getSceneComponent(scene.id);
          const extraFrames = i < SCENES.length - 1 ? TRANSITION_FRAMES : 0;
          const sceneDuration = scene.durationFrames + extraFrames;

          return [
            <TransitionSeries.Sequence key={`scene-${i}`} durationInFrames={sceneDuration}>
              <SceneComponent />
            </TransitionSeries.Sequence>,
            i < SCENES.length - 1 ? (
              <TransitionSeries.Transition
                key={`trans-${i}`}
                presentation={getTransition(i)}
                timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
              />
            ) : null,
          ];
        }).flat().filter(Boolean)}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
