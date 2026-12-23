import { AbsoluteFill, staticFile, Easing, interpolate, useCurrentFrame } from "remotion";
import { Video } from "@remotion/media";

export const VideoBackground: React.FC<{
  src: string;
  overlay?: "light" | "dark" | "yellow" | "none";
  children?: React.ReactNode;
}> = ({ src, overlay = "light", children }) => {
  const frame = useCurrentFrame();

  const overlayStyles: Record<string, React.CSSProperties> = {
    light: { backgroundColor: "rgba(245, 230, 160, 0.55)" },
    dark: { backgroundColor: "rgba(44, 36, 22, 0.6)" },
    yellow: { backgroundColor: "rgba(245, 230, 160, 0.4)" },
    none: {},
  };

  return (
    <AbsoluteFill>
      <AbsoluteFill>
        <Video
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            scale: interpolate(frame, [0, 300], [1, 1.08], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
          volume={0}
        />
      </AbsoluteFill>
      {overlay !== "none" && (
        <AbsoluteFill style={overlayStyles[overlay]} />
      )}
      {children}
    </AbsoluteFill>
  );
};
