import { Composition } from "remotion";
import { Documentary } from "./Documentary";
import { TOTAL_DURATION_FRAMES, FPS_VALUE } from "./data/scenes";

export const MyComposition = () => {
  return (
    <Composition
      id="CaliforniaHousing"
      component={Documentary}
      durationInFrames={TOTAL_DURATION_FRAMES + 90}
      fps={FPS_VALUE}
      width={1920}
      height={1080}
    />
  );
};
