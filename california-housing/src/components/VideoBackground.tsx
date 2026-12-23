import { AbsoluteFill, staticFile, Easing, interpolate, useCurrentFrame } from "remotion";
import { Video } from "@remotion/media";

export const VideoBackground: React.FC<{
  src: string;
  overlay?: "none" | "subtle" | "dark";
  children?: React.ReactNode;
}> = ({ src, overlay = "subtle", children }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <AbsoluteFill>
        <Video
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            scale: interpolate(frame, [0, 300], [1, 1.05], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
          volume={0}
        />
      </AbsoluteFill>
      {overlay === "subtle" && (
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.3) 100%)",
          }}
        />
      )}
      {overlay === "dark" && (
        <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0.45)" }} />
      )}
      {children}
    </AbsoluteFill>
  );
};
