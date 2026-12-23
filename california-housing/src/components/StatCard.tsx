import { useCurrentFrame, Easing, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";

export const StatCard: React.FC<{
  label: string;
  value: string;
  startFrame?: number;
  accentColor?: string;
  x?: number;
  y?: number;
  width?: number;
}> = ({
  label,
  value,
  startFrame = 0,
  accentColor = THEME.accent.red,
  x = 0,
  y = 0,
  width = 380,
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;

  return (
    <Interactive.Div
      name={`Stat: ${label}`}
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        padding: "28px 32px",
        backgroundColor: "white",
        borderRadius: 16,
        boxShadow: THEME.shadow.medium,
        borderLeft: `5px solid ${accentColor}`,
        opacity: interpolate(f, [0, 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(f, [0, 20], ["0px 30px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <div
        style={{
          fontSize: 15,
          fontFamily: THEME.font.body,
          fontWeight: 600,
          color: THEME.text.muted,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 44,
          fontFamily: THEME.font.heading,
          fontWeight: 900,
          color: accentColor,
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
    </Interactive.Div>
  );
};

export const StatRow: React.FC<{
  stats: Array<{ label: string; value: string }>;
  startFrame?: number;
  y?: number;
  accentColor?: string;
}> = ({ stats, startFrame = 0, y = 600, accentColor = THEME.accent.red }) => {
  const totalWidth = stats.length * 400 + (stats.length - 1) * 32;
  const startX = (1920 - totalWidth) / 2;

  return (
    <>
      {stats.map((stat, i) => (
        <StatCard
          key={i}
          label={stat.label}
          value={stat.value}
          startFrame={startFrame + i * 8}
          accentColor={accentColor}
          x={startX + i * 432}
          y={y}
          width={400}
        />
      ))}
    </>
  );
};
