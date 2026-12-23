import { useCurrentFrame, useVideoConfig, Easing, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";
import { WarmBackground } from "../components/WarmBackground";
import { VideoBackground } from "../components/VideoBackground";
import { CaliforniaMap } from "../components/CaliforniaMap";
import { CompareNumbers } from "../components/BigNumber";

export const OpeningHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <VideoBackground src="video/aerial-suburb-1.mp4" overlay="subtle">
      <Interactive.Div
        name="Hook Title"
        style={{
          position: "absolute",
          left: 80,
          top: 160,
          maxWidth: 700,
          opacity: interpolate(frame, [0, 1 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 1 * fps], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ width: 60, height: 5, backgroundColor: THEME.accent.red, borderRadius: 3, marginBottom: 24 }} />
        <div
          style={{
            fontSize: 56,
            fontFamily: THEME.font.heading,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            textShadow: "0 2px 12px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.4)",
          }}
        >
          California's Empty
          <br />
          <span style={{ color: THEME.accent.red }}>New Homes</span>
        </div>
        <div
          style={{
            fontSize: 24,
            fontFamily: THEME.font.body,
            fontWeight: 400,
            color: "rgba(255,255,255,0.85)",
            marginTop: 20,
            textShadow: "0 1px 8px rgba(0,0,0,0.5)",
            lineHeight: 1.5,
            opacity: interpolate(frame, [1 * fps, 2 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          10 cities where brand-new homes sit empty
        </div>
      </Interactive.Div>

      <Interactive.Div
        name="Stats Compare"
        style={{
          position: "absolute",
          left: 80,
          bottom: 120,
          opacity: interpolate(frame, [3 * fps, 4.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <CompareNumbers
          left={{ number: "677K", label: "new homes built" }}
          right={{ number: "39K", label: "population growth" }}
          vs="vs"
          startFrame={Math.floor(3 * fps)}
          leftColor={THEME.accent.red}
          rightColor={THEME.accent.teal}
        />
      </Interactive.Div>
    </VideoBackground>
  );
};

export const MasterPlannedScene: React.FC = () => {
  const frame = useCurrentFrame();

  const items = [
    "Parks & walking trails",
    "Freshly poured sidewalks",
    "Community pools — chlorinated, never used",
    "No single owner has walked through the door",
  ];

  return (
    <VideoBackground src="video/suburb-pool.mp4" overlay="subtle">
      <Interactive.Div
        name="Section Content"
        style={{
          position: "absolute",
          left: 120,
          top: 200,
          maxWidth: 1680,
        }}
      >
        <div style={{ width: 60, height: 5, backgroundColor: THEME.accent.orange, borderRadius: 3, marginBottom: 24 }} />
        <div
          style={{
            fontSize: 48,
            fontFamily: THEME.font.heading,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.2,
            marginBottom: 48,
            textShadow: "0 2px 12px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.4)",
            opacity: interpolate(frame, [0, 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Master-Planned Communities
        </div>

        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          {items.map((item, i) => (
            <Interactive.Div
              key={i}
              name={`Item ${i + 1}`}
              style={{
                padding: "24px 36px",
                backgroundColor: "rgba(255,255,255,0.92)",
                borderRadius: 16,
                boxShadow: THEME.shadow.medium,
                fontSize: 26,
                fontFamily: THEME.font.body,
                fontWeight: 500,
                color: THEME.text.primary,
                opacity: interpolate(frame, [20 + i * 15, 35 + i * 15], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: interpolate(frame, [20 + i * 15, 40 + i * 15], ["0px 20px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
              }}
            >
              <span style={{ color: THEME.accent.orange, marginRight: 12, fontWeight: 800 }}>→</span>
              {item}
            </Interactive.Div>
          ))}
        </div>
      </Interactive.Div>
    </VideoBackground>
  );
};

export const TenCitiesSetup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <WarmBackground variant="cream">
      <Interactive.Div
        name="Question"
        style={{
          position: "absolute",
          left: 80,
          top: 300,
          maxWidth: 700,
        }}
      >
        <div
          style={{
            fontSize: 52,
            fontFamily: THEME.font.heading,
            fontWeight: 900,
            color: THEME.text.primary,
            lineHeight: 1.2,
            opacity: interpolate(frame, [0, 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span style={{ color: THEME.accent.red }}>10 cities</span> tell
          <br />
          this story.
        </div>
        <div
          style={{
            fontSize: 28,
            fontFamily: THEME.font.body,
            color: THEME.text.secondary,
            marginTop: 16,
            opacity: interpolate(frame, [15, 35], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          A couple of them are going to be hard to believe.
        </div>
      </Interactive.Div>

      <Interactive.Div
        name="Map"
        style={{
          opacity: interpolate(frame, [10, 25], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [10, 30], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <CaliforniaMap showAllCities staggerStart={15} revealDuration={Math.floor(3 * fps)} />
      </Interactive.Div>
    </WarmBackground>
  );
};
