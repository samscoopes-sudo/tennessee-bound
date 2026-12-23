import { useCurrentFrame, Easing, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";

export const CityTitle: React.FC<{
  cityName: string;
  subtitle?: string;
  accentColor?: string;
  startFrame?: number;
  position?: "center" | "bottom-left" | "top-left";
}> = ({
  cityName,
  subtitle,
  accentColor = THEME.accent.red,
  startFrame = 0,
  position = "bottom-left",
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;

  const positionStyles: React.CSSProperties =
    position === "center"
      ? { left: 0, right: 0, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }
      : position === "top-left"
        ? { left: 80, top: 80 }
        : { left: 80, bottom: 120 };

  return (
    <Interactive.Div
      name={`City: ${cityName}`}
      style={{
        position: "absolute",
        ...positionStyles,
        opacity: interpolate(f, [0, 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <div
        style={{
          width: interpolate(f, [0, 25], [0, 60], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          height: 5,
          backgroundColor: accentColor,
          marginBottom: 16,
          borderRadius: 3,
        }}
      />
      <div
        style={{
          fontSize: 72,
          fontFamily: THEME.font.heading,
          fontWeight: 900,
          color: THEME.text.primary,
          letterSpacing: "-0.02em",
          lineHeight: 1,
          translate: interpolate(f, [0, 25], ["0px 20px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {cityName}
      </div>
      {subtitle && (
        <div
          style={{
            fontSize: 26,
            fontFamily: THEME.font.body,
            fontWeight: 500,
            color: THEME.text.secondary,
            marginTop: 12,
            opacity: interpolate(f, [15, 35], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(f, [15, 35], ["0px 10px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {subtitle}
        </div>
      )}
    </Interactive.Div>
  );
};
