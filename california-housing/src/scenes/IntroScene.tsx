import { useCurrentFrame, useVideoConfig, Easing, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";
import { WarmBackground } from "../components/WarmBackground";
import { CaliforniaMap } from "../components/CaliforniaMap";
import { CompareNumbers } from "../components/BigNumber";

export const OpeningHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <WarmBackground variant="gradient">
      {/* Title card */}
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
            color: THEME.text.primary,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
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
            color: THEME.text.secondary,
            marginTop: 20,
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

      {/* Map fades in */}
      <Interactive.Div
        name="Map Container"
        style={{
          opacity: interpolate(frame, [1.5 * fps, 3 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <CaliforniaMap staggerStart={Math.floor(3 * fps)} revealDuration={Math.floor(8 * fps)} />
      </Interactive.Div>

      {/* Big comparison numbers */}
      <Interactive.Div
        name="Stats Compare"
        style={{
          position: "absolute",
          left: 80,
          bottom: 120,
          opacity: interpolate(frame, [12 * fps, 14 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <CompareNumbers
          left={{ number: "677K", label: "new homes built" }}
          right={{ number: "39K", label: "population growth" }}
          vs="vs"
          startFrame={Math.floor(12 * fps)}
          leftColor={THEME.accent.red}
          rightColor={THEME.accent.teal}
        />
      </Interactive.Div>
    </WarmBackground>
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
    <WarmBackground variant="warm">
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
            color: THEME.text.primary,
            lineHeight: 1.2,
            marginBottom: 48,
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
                backgroundColor: "white",
                borderRadius: 16,
                boxShadow: THEME.shadow.soft,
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

      {/* Empty house illustration - geometric */}
      <Interactive.Div
        name="House Illustration"
        style={{
          position: "absolute",
          right: 120,
          bottom: 120,
          width: 400,
          height: 350,
          opacity: interpolate(frame, [10, 30], [0, 0.6], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <svg viewBox="0 0 400 350" width={400} height={350}>
          <rect x={80} y={150} width={240} height={180} fill={THEME.text.muted + "15"} rx={4} />
          <polygon points="200,60 50,170 350,170" fill={THEME.text.muted + "12"} stroke={THEME.text.muted + "20"} strokeWidth={2} />
          <rect x={160} y={230} width={80} height={100} fill={THEME.text.muted + "10"} rx={4} />
          <rect x={100} y={190} width={50} height={45} fill={THEME.accent.orange + "15"} rx={4} stroke={THEME.text.muted + "15"} strokeWidth={1.5} />
          <rect x={250} y={190} width={50} height={45} fill={THEME.accent.orange + "15"} rx={4} stroke={THEME.text.muted + "15"} strokeWidth={1.5} />
          <text x={200} y={310} textAnchor="middle" fontSize={16} fill={THEME.text.muted} fontFamily={THEME.font.body}>
            FOR SALE
          </text>
        </svg>
      </Interactive.Div>
    </WarmBackground>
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
