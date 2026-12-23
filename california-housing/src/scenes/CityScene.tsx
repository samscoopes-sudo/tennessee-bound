import { useCurrentFrame, useVideoConfig, interpolate, Easing, Interactive } from "remotion";
import { THEME } from "../styles/theme";
import { VideoBackground } from "../components/VideoBackground";
import { CaliforniaMap } from "../components/CaliforniaMap";
import { CityTitle } from "../components/CityTitle";
import { CITIES } from "../data/cities";

const CITY_VIDEOS: Record<number, string> = {
  0: "video/central-valley.mp4",       // Fresno
  1: "video/construction-2.mp4",       // Manteca
  2: "video/aerial-suburb-3.mp4",      // Mountain House
  3: "video/socal-aerial.mp4",         // Beaumont
  4: "video/aerial-houses.mp4",        // Menifee
  5: "video/suburb-lake.mp4",          // Lake Elsinore
  6: "video/sacramento-aerial.mp4",    // Elk Grove
  7: "video/residential-drone.mp4",    // Rancho Cordova
  8: "video/aerial-town.mp4",          // Madera
  9: "video/construction-3.mp4",       // Lancaster
};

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
  const videoSrc = CITY_VIDEOS[cityIndex] || "video/aerial-suburb-1.mp4";

  if (variant === "stats") {
    return (
      <VideoBackground src={videoSrc} overlay="dark">
        <CityTitle
          cityName={city.name}
          subtitle={subtitle}
          accentColor={color}
          startFrame={0}
          position="top-left"
        />

        {stats.length > 0 && (
          <Interactive.Div
            name="Stats Row"
            style={{
              position: "absolute",
              left: 80,
              right: 80,
              top: 350,
              display: "flex",
              gap: 24,
            }}
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  padding: "24px 28px",
                  backgroundColor: "rgba(0,0,0,0.6)",
                  backdropFilter: "blur(10px)",
                  borderRadius: 14,
                  borderLeft: `4px solid ${color}`,
                  opacity: interpolate(frame, [fps + i * 10, fps + 12 + i * 10], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(frame, [fps + i * 10, fps + 18 + i * 10], ["0px 15px", "0px 0px"], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.bezier(0.16, 1, 0.3, 1),
                  }),
                }}
              >
                <div style={{
                  fontSize: 14,
                  fontFamily: THEME.font.body,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.7)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 6,
                }}>
                  {stat.label}
                </div>
                <div style={{
                  fontSize: 36,
                  fontFamily: THEME.font.heading,
                  fontWeight: 900,
                  color,
                }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </Interactive.Div>
        )}

        {highlights.length > 0 && (
          <Interactive.Div
            name="Highlights"
            style={{
              position: "absolute",
              left: 80,
              bottom: 100,
              display: "flex",
              gap: 20,
            }}
          >
            {highlights.map((h, i) => (
              <Interactive.Div
                key={i}
                name={`Highlight ${i + 1}`}
                style={{
                  padding: "14px 24px",
                  backgroundColor: "rgba(0,0,0,0.55)",
                  backdropFilter: "blur(8px)",
                  borderRadius: 10,
                  borderLeft: `3px solid ${color}`,
                  fontSize: 20,
                  fontFamily: THEME.font.body,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.95)",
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
      </VideoBackground>
    );
  }

  if (variant === "split") {
    return (
      <VideoBackground src={videoSrc} overlay="dark">
        <CityTitle
          cityName={city.name}
          subtitle={subtitle}
          accentColor={color}
          startFrame={0}
          position="top-left"
        />

        <Interactive.Div
          name="Stats Panel"
          style={{ position: "absolute", left: 80, top: 280, width: 700 }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              style={{
                padding: "18px 24px",
                marginBottom: 12,
                backgroundColor: "rgba(0,0,0,0.55)",
                backdropFilter: "blur(8px)",
                borderRadius: 12,
                borderLeft: `4px solid ${color}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: interpolate(frame, [fps + i * 10, fps + 12 + i * 10], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div style={{ fontSize: 20, fontFamily: THEME.font.body, fontWeight: 500, color: "rgba(255,255,255,0.8)" }}>
                {stat.label}
              </div>
              <div style={{ fontSize: 28, fontFamily: THEME.font.heading, fontWeight: 900, color }}>
                {stat.value}
              </div>
            </div>
          ))}
        </Interactive.Div>

        <Interactive.Div
          name="Mini Map"
          style={{
            position: "absolute",
            right: 60,
            top: 240,
            width: 500,
            height: 500,
            opacity: interpolate(frame, [10, 30], [0, 0.85], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <CaliforniaMap activeCityIndex={cityIndex} showAllCities={false} staggerStart={15} />
        </Interactive.Div>
      </VideoBackground>
    );
  }

  // Default "map" variant — video background with city title + map overlay
  return (
    <VideoBackground src={videoSrc} overlay="subtle">
      <Interactive.Div
        name="Map"
        style={{
          opacity: interpolate(frame, [0, 20], [0, 0.8], {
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
        <Interactive.Div
          name="Stats Row"
          style={{
            position: "absolute",
            left: 80,
            right: 80,
            bottom: 100,
            display: "flex",
            gap: 20,
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                padding: "16px 20px",
                backgroundColor: "rgba(0,0,0,0.6)",
                backdropFilter: "blur(10px)",
                borderRadius: 10,
                borderLeft: `3px solid ${color}`,
                opacity: interpolate(frame, [fps * 2 + i * 8, fps * 2 + 12 + i * 8], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div style={{ fontSize: 13, fontFamily: THEME.font.body, fontWeight: 600, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>
                {stat.label}
              </div>
              <div style={{ fontSize: 28, fontFamily: THEME.font.heading, fontWeight: 900, color }}>
                {stat.value}
              </div>
            </div>
          ))}
        </Interactive.Div>
      )}
    </VideoBackground>
  );
};
