import { useCurrentFrame, useVideoConfig, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";
import { WarmBackground } from "../components/WarmBackground";
import { CaliforniaMap } from "../components/CaliforniaMap";
import { CityTitle } from "../components/CityTitle";
import { StatCard, StatRow } from "../components/StatCard";
// BigNumber available if needed
import { CITIES } from "../data/cities";

interface CityMapSceneProps {
  cityIndex: number;
  subtitle?: string;
  stats?: Array<{ label: string; value: string }>;
  highlights?: string[];
  variant?: "map" | "stats" | "split";
}

export const CityMapScene: React.FC<CityMapSceneProps> = ({
  cityIndex,
  subtitle,
  stats = [],
  highlights = [],
  variant = "map",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const city = CITIES[cityIndex];
  const color = THEME.city[cityIndex];

  if (variant === "stats") {
    return (
      <WarmBackground variant="cream" accentColor={color}>
        <CityTitle
          cityName={city.name}
          subtitle={subtitle}
          accentColor={color}
          startFrame={0}
          position="top-left"
        />

        {stats.length > 0 && (
          <StatRow stats={stats} startFrame={Math.floor(1 * fps)} y={350} accentColor={color} />
        )}

        {highlights.length > 0 && (
          <Interactive.Div
            name="Highlights"
            style={{
              position: "absolute",
              left: 120,
              bottom: 120,
              display: "flex",
              gap: 24,
            }}
          >
            {highlights.map((h, i) => (
              <Interactive.Div
                key={i}
                name={`Highlight ${i + 1}`}
                style={{
                  padding: "16px 28px",
                  backgroundColor: color + "12",
                  borderRadius: 12,
                  fontSize: 20,
                  fontFamily: THEME.font.body,
                  fontWeight: 600,
                  color: THEME.text.primary,
                  borderLeft: `4px solid ${color}`,
                  opacity: interpolate(frame, [fps * 2.5 + i * 10, fps * 3 + i * 10], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                {h}
              </Interactive.Div>
            ))}
          </Interactive.Div>
        )}
      </WarmBackground>
    );
  }

  if (variant === "split") {
    return (
      <WarmBackground variant="split" accentColor={color}>
        <CityTitle
          cityName={city.name}
          subtitle={subtitle}
          accentColor={color}
          startFrame={0}
          position="top-left"
        />

        {/* Left side: stats */}
        <Interactive.Div
          name="Stats Panel"
          style={{ position: "absolute", left: 120, top: 280, width: 800 }}
        >
          {stats.map((stat, i) => (
            <StatCard
              key={i}
              label={stat.label}
              value={stat.value}
              startFrame={Math.floor(fps + i * 10)}
              accentColor={color}
              x={0}
              y={i * 140}
              width={700}
            />
          ))}
        </Interactive.Div>

        {/* Right side: map */}
        <Interactive.Div
          name="Mini Map"
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: "45%",
            height: "100%",
            opacity: interpolate(frame, [10, 30], [0, 0.7], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <CaliforniaMap activeCityIndex={cityIndex} showAllCities={false} staggerStart={15} />
        </Interactive.Div>
      </WarmBackground>
    );
  }

  // Default "map" variant
  return (
    <WarmBackground variant="cream" accentColor={color}>
      {/* Map with active city */}
      <Interactive.Div
        name="Map"
        style={{
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <CaliforniaMap activeCityIndex={cityIndex} staggerStart={5} revealDuration={15} />
      </Interactive.Div>

      <CityTitle
        cityName={city.name}
        subtitle={subtitle}
        accentColor={color}
        startFrame={10}
        position="bottom-left"
      />

      {stats.length > 0 && (
        <StatRow stats={stats} startFrame={Math.floor(2 * fps)} y={650} accentColor={color} />
      )}
    </WarmBackground>
  );
};
