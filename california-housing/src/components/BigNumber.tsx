import { useCurrentFrame, Easing, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";

export const BigNumber: React.FC<{
  number: string;
  label: string;
  startFrame?: number;
  accentColor?: string;
  size?: "large" | "medium";
}> = ({
  number,
  label,
  startFrame = 0,
  accentColor = THEME.accent.red,
  size = "large",
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;
  const fontSize = size === "large" ? 140 : 96;
  const labelSize = size === "large" ? 32 : 24;

  return (
    <Interactive.Div
      name={`Number: ${number}`}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        opacity: interpolate(f, [0, 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        scale: interpolate(f, [0, 25], [0.85, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <div
        style={{
          fontSize,
          fontFamily: THEME.font.heading,
          fontWeight: 900,
          color: accentColor,
          lineHeight: 1,
          letterSpacing: "-0.03em",
        }}
      >
        {number}
      </div>
      <div
        style={{
          fontSize: labelSize,
          fontFamily: THEME.font.body,
          fontWeight: 500,
          color: THEME.text.secondary,
          textAlign: "center",
          maxWidth: 600,
          lineHeight: 1.3,
        }}
      >
        {label}
      </div>
    </Interactive.Div>
  );
};

export const CompareNumbers: React.FC<{
  left: { number: string; label: string };
  right: { number: string; label: string };
  vs?: string;
  startFrame?: number;
  leftColor?: string;
  rightColor?: string;
}> = ({
  left,
  right,
  vs = "vs",
  startFrame = 0,
  leftColor = THEME.accent.red,
  rightColor = THEME.accent.teal,
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;

  return (
    <Interactive.Div
      name="Compare Numbers"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 80,
        opacity: interpolate(f, [0, 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <BigNumber
        number={left.number}
        label={left.label}
        startFrame={startFrame}
        accentColor={leftColor}
        size="medium"
      />
      <div
        style={{
          fontSize: 36,
          fontFamily: THEME.font.body,
          fontWeight: 300,
          color: THEME.text.muted,
          opacity: interpolate(f, [10, 25], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {vs}
      </div>
      <BigNumber
        number={right.number}
        label={right.label}
        startFrame={startFrame + 15}
        accentColor={rightColor}
        size="medium"
      />
    </Interactive.Div>
  );
};
