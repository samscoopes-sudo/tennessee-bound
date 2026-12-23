import { useCurrentFrame, Easing, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";

interface BarData {
  label: string;
  value: number;
  color?: string;
}

export const BarChart: React.FC<{
  data: BarData[];
  title?: string;
  startFrame?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  accentColor?: string;
  showValues?: boolean;
  suffix?: string;
}> = ({
  data,
  title,
  startFrame = 0,
  x = 100,
  y = 200,
  width = 800,
  height = 500,
  accentColor = THEME.accent.red,
  showValues = true,
  suffix = "",
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;
  const maxValue = Math.max(...data.map((d) => d.value));
  const barWidth = Math.min(80, (width - 60) / data.length - 16);

  return (
    <Interactive.Div
      name={title || "Bar Chart"}
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        opacity: interpolate(f, [0, 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      {title && (
        <div
          style={{
            fontSize: 28,
            fontFamily: THEME.font.heading,
            fontWeight: 900,
            color: THEME.text.primary,
            marginBottom: 32,
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </div>
      )}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 16,
          height: height - 100,
          paddingBottom: 60,
          position: "relative",
        }}
      >
        {/* baseline */}
        <div
          style={{
            position: "absolute",
            bottom: 55,
            left: 0,
            right: 0,
            height: 2,
            backgroundColor: THEME.text.muted + "30",
          }}
        />
        {data.map((bar, i) => {
          const barDelay = startFrame + 10 + i * 6;
          const bf = frame - barDelay;
          const targetHeight = (bar.value / maxValue) * (height - 160);
          const barColor = bar.color || accentColor;

          return (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              {showValues && (
                <div
                  style={{
                    fontSize: 18,
                    fontFamily: THEME.font.body,
                    fontWeight: 700,
                    color: barColor,
                    opacity: interpolate(bf, [15, 25], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  {bar.value.toLocaleString()}
                  {suffix}
                </div>
              )}
              <div
                style={{
                  width: barWidth,
                  height: interpolate(bf, [0, 30], [0, targetHeight], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.bezier(0.16, 1, 0.3, 1),
                  }),
                  backgroundColor: barColor,
                  borderRadius: "8px 8px 0 0",
                }}
              />
              <div
                style={{
                  fontSize: 14,
                  fontFamily: THEME.font.body,
                  fontWeight: 600,
                  color: THEME.text.secondary,
                  textAlign: "center",
                  maxWidth: barWidth + 20,
                  lineHeight: 1.2,
                }}
              >
                {bar.label}
              </div>
            </div>
          );
        })}
      </div>
    </Interactive.Div>
  );
};
