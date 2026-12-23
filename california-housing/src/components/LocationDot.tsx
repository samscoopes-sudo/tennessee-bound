import { useCurrentFrame, Easing, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";

export const LocationDot: React.FC<{
  x: number;
  y: number;
  label: string;
  color?: string;
  startFrame?: number;
  size?: number;
  showLabel?: boolean;
  active?: boolean;
}> = ({
  x,
  y,
  label,
  color = THEME.accent.red,
  startFrame = 0,
  size = 16,
  showLabel = true,
  active = false,
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;

  const pulseScale = active
    ? 1 + Math.sin(frame * 0.08) * 0.15
    : 1;

  return (
    <Interactive.Div
      name={`Location: ${label}`}
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        opacity: interpolate(f, [0, 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: interpolate(f, [0, 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 200 }),
        }),
      }}
    >
      {/* Pulse ring */}
      {active && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: size * 2.5,
            height: size * 2.5,
            borderRadius: "50%",
            border: `2px solid ${color}`,
            translate: "-50% -50%",
            opacity: 0.4,
            scale: String(pulseScale),
          }}
        />
      )}
      {/* Dot */}
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: color,
          border: "3px solid white",
          boxShadow: `0 2px 8px ${color}60`,
        }}
      />
      {/* Label */}
      {showLabel && (
        <div
          style={{
            position: "absolute",
            left: size + 8,
            top: -4,
            whiteSpace: "nowrap",
            fontSize: 18,
            fontFamily: THEME.font.body,
            fontWeight: 700,
            color: THEME.text.primary,
            opacity: interpolate(f, [8, 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {label}
        </div>
      )}
    </Interactive.Div>
  );
};
