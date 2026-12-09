import React from "react";
import { Composition } from "remotion";
import { Film, totalFrames } from "./videos/tn/film";
import { W, H, FPS } from "./videos/tn/kit";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Film"
      component={Film as any}
      durationInFrames={Math.max(1, totalFrames())}
      fps={FPS}
      width={W}
      height={H}
      defaultProps={{ placeholder: false, audio: true }}
    />
  );
};
