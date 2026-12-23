import { AbsoluteFill, useCurrentFrame, Easing, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";
import { WarmBackground } from "../components/WarmBackground";

export const SubscribeCTA: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <WarmBackground variant="warm">
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <Interactive.Div
          name="Subscribe Prompt"
          style={{
            padding: "40px 72px",
            backgroundColor: "white",
            borderRadius: 24,
            boxShadow: THEME.shadow.medium,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            opacity: interpolate(frame, [0, 15], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [0, 20], [0.9, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {/* Bell icon */}
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: THEME.accent.red + "15",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
            }}
          >
            <svg width={28} height={28} viewBox="0 0 24 24" fill={THEME.accent.red}>
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
            </svg>
          </div>
          <div
            style={{
              fontSize: 32,
              fontFamily: THEME.font.heading,
              fontWeight: 900,
              color: THEME.text.primary,
              textAlign: "center",
            }}
          >
            Subscribe for more
          </div>
          <div
            style={{
              fontSize: 20,
              fontFamily: THEME.font.body,
              color: THEME.text.secondary,
              textAlign: "center",
            }}
          >
            That little tap actually makes a difference.
          </div>
          {/* Button */}
          <Interactive.Div
            name="Subscribe Button"
            style={{
              marginTop: 8,
              padding: "16px 48px",
              backgroundColor: THEME.accent.red,
              borderRadius: 50,
              color: "white",
              fontSize: 20,
              fontFamily: THEME.font.body,
              fontWeight: 700,
              scale: interpolate(frame, [20, 25, 30], [1, 1.05, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            SUBSCRIBE
          </Interactive.Div>
        </Interactive.Div>
      </AbsoluteFill>
    </WarmBackground>
  );
};

export const LikeCTA: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <WarmBackground variant="gradient">
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <Interactive.Div
          name="Like Prompt"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 32,
            opacity: interpolate(frame, [0, 15], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {/* Thumbs up */}
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: THEME.accent.blue + "15",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              scale: interpolate(frame, [10, 18, 25], [1, 1.2, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <svg width={40} height={40} viewBox="0 0 24 24" fill={THEME.accent.blue}>
              <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
            </svg>
          </div>
          <div>
            <div
              style={{
                fontSize: 40,
                fontFamily: THEME.font.heading,
                fontWeight: 900,
                color: THEME.text.primary,
              }}
            >
              Hit that like button
            </div>
            <div
              style={{
                fontSize: 22,
                fontFamily: THEME.font.body,
                color: THEME.text.secondary,
                marginTop: 8,
              }}
            >
              It helps more than most people realize
            </div>
          </div>
        </Interactive.Div>
      </AbsoluteFill>
    </WarmBackground>
  );
};

export const CommentCTA: React.FC = () => {
  const frame = useCurrentFrame();

  const cities = [
    { name: "Manteca", detail: "500 new homes competing" },
    { name: "Mountain House", detail: "Streets sit dark" },
    { name: "Madera", detail: "Only 8 homes sold" },
    { name: "Lancaster", detail: "Cheapest in the state" },
  ];

  return (
    <WarmBackground variant="warm">
      <Interactive.Div
        name="Comment Section"
        style={{
          position: "absolute",
          left: 120,
          top: 200,
        }}
      >
        <div
          style={{
            fontSize: 44,
            fontFamily: THEME.font.heading,
            fontWeight: 900,
            color: THEME.text.primary,
            marginBottom: 40,
            opacity: interpolate(frame, [0, 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Which city surprised you <span style={{ color: THEME.accent.red }}>the most?</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {cities.map((city, i) => (
            <Interactive.Div
              key={i}
              name={`City Option: ${city.name}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "20px 32px",
                backgroundColor: "white",
                borderRadius: 16,
                boxShadow: THEME.shadow.soft,
                width: 600,
                opacity: interpolate(frame, [15 + i * 10, 30 + i * 10], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: interpolate(frame, [15 + i * 10, 35 + i * 10], ["-20px 0px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: THEME.city[i * 3] + "20",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  fontWeight: 800,
                  color: THEME.city[i * 3],
                  fontFamily: THEME.font.body,
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 700, color: THEME.text.primary, fontFamily: THEME.font.body }}>
                  {city.name}
                </div>
                <div style={{ fontSize: 16, color: THEME.text.muted, fontFamily: THEME.font.body }}>
                  {city.detail}
                </div>
              </div>
            </Interactive.Div>
          ))}
        </div>
      </Interactive.Div>

      <Interactive.Div
        name="Comment Bubble"
        style={{
          position: "absolute",
          right: 120,
          top: 300,
          width: 500,
          opacity: interpolate(frame, [30, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            padding: "32px 40px",
            backgroundColor: "white",
            borderRadius: 20,
            boxShadow: THEME.shadow.medium,
            borderLeft: `5px solid ${THEME.accent.orange}`,
          }}
        >
          <div style={{ fontSize: 18, fontFamily: THEME.font.body, color: THEME.text.secondary, lineHeight: 1.6 }}>
            "The comment section on these videos has quietly become one of the best sources of local housing intel anywhere on YouTube."
          </div>
        </div>
      </Interactive.Div>
    </WarmBackground>
  );
};
