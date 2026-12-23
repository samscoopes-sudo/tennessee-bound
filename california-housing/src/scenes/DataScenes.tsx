import { AbsoluteFill, useCurrentFrame, useVideoConfig, Easing, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";
import { VideoBackground } from "../components/VideoBackground";

const StatPopIn: React.FC<{
  value: string;
  label: string;
  startFrame: number;
  color?: string;
  x?: number;
  y?: number;
  size?: number;
}> = ({ value, label, startFrame, color = "#FFFFFF", x = 0, y = 0, size = 96 }) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name={`Stat: ${value}`}
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: interpolate(frame, [startFrame, startFrame + 12], [0.7, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 200 }),
          output: "perceptual-scale",
        }),
      }}
    >
      <div style={{
        fontSize: size,
        fontFamily: THEME.font.heading,
        fontWeight: 900,
        color,
        textShadow: "0 4px 20px rgba(0,0,0,0.6), 0 2px 6px rgba(0,0,0,0.4)",
        lineHeight: 1,
      }}>
        {value}
      </div>
      <div style={{
        fontSize: 24,
        fontFamily: THEME.font.body,
        fontWeight: 600,
        color: "rgba(255,255,255,0.9)",
        marginTop: 8,
        textShadow: "0 2px 8px rgba(0,0,0,0.5)",
        textTransform: "uppercase",
        letterSpacing: "0.06em",
      }}>
        {label}
      </div>
    </Interactive.Div>
  );
};

const LowerThird: React.FC<{
  text: string;
  startFrame: number;
  accentColor?: string;
}> = ({ text, startFrame, accentColor = THEME.accent.red }) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name="Lower Third"
      style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        right: 0,
        padding: "32px 80px",
        background: "linear-gradient(0deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 70%, transparent 100%)",
        opacity: interpolate(frame, [startFrame, startFrame + 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <div style={{ width: 48, height: 4, backgroundColor: accentColor, borderRadius: 2, marginBottom: 12 }} />
      <div style={{
        fontSize: 28,
        fontFamily: THEME.font.body,
        fontWeight: 500,
        color: "rgba(255,255,255,0.95)",
        lineHeight: 1.5,
        maxWidth: 1200,
      }}>
        {text}
      </div>
    </Interactive.Div>
  );
};

const StatsBar: React.FC<{
  stats: Array<{ label: string; value: string }>;
  startFrame: number;
  accentColor?: string;
}> = ({ stats, startFrame, accentColor = THEME.accent.red }) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name="Stats Bar"
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        bottom: 100,
        display: "flex",
        gap: 24,
        opacity: interpolate(frame, [startFrame, startFrame + 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(frame, [startFrame, startFrame + 20], ["0px 20px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {stats.map((stat, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            padding: "20px 28px",
            backgroundColor: "rgba(0,0,0,0.65)",
            backdropFilter: "blur(12px)",
            borderRadius: 12,
            borderLeft: `4px solid ${accentColor}`,
            opacity: interpolate(frame, [startFrame + i * 8, startFrame + 10 + i * 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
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
            marginBottom: 4,
          }}>
            {stat.label}
          </div>
          <div style={{
            fontSize: 32,
            fontFamily: THEME.font.heading,
            fontWeight: 900,
            color: accentColor,
          }}>
            {stat.value}
          </div>
        </div>
      ))}
    </Interactive.Div>
  );
};

export const FresnoDataScene: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <VideoBackground src="video/central-valley.mp4" overlay="dark">
      <Interactive.Div
        name="Fresno Title"
        style={{ position: "absolute", left: 80, top: 80 }}
      >
        <div style={{ width: 48, height: 4, backgroundColor: THEME.city[0], borderRadius: 2, marginBottom: 16 }} />
        <div style={{
          fontSize: 52,
          fontFamily: THEME.font.heading,
          fontWeight: 900,
          color: "#FFFFFF",
          textShadow: "0 2px 12px rgba(0,0,0,0.5)",
        }}>
          Fresno: <span style={{ color: THEME.city[0] }}>The Momentum Cracked</span>
        </div>
      </Interactive.Div>

      <StatPopIn value="210%" label="Unsold inventory growth since 2021" startFrame={Math.floor(1 * fps)} color={THEME.accent.red} x={120} y={300} />
      <StatPopIn value="7%+" label="Mortgage rate" startFrame={Math.floor(2.5 * fps)} color={THEME.accent.orange} x={700} y={280} size={72} />
      <StatPopIn value="$400K" label="Median home price" startFrame={Math.floor(3.5 * fps)} color={THEME.accent.teal} x={700} y={460} size={72} />

      <LowerThird
        text="The buyers disappeared. But the construction crews kept pouring foundations."
        startFrame={Math.floor(4.5 * fps)}
        accentColor={THEME.city[0]}
      />
    </VideoBackground>
  );
};

export const MantecaDataScene: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <VideoBackground src="video/construction-2.mp4" overlay="dark">
      <Interactive.Div
        name="Manteca Title"
        style={{ position: "absolute", left: 80, top: 80 }}
      >
        <div style={{ width: 48, height: 4, backgroundColor: THEME.city[1], borderRadius: 2, marginBottom: 16 }} />
        <div style={{
          fontSize: 52,
          fontFamily: THEME.font.heading,
          fontWeight: 900,
          color: "#FFFFFF",
          textShadow: "0 2px 12px rgba(0,0,0,0.5)",
        }}>
          Builder <span style={{ color: THEME.city[1] }}>Incentive Wars</span>
        </div>
      </Interactive.Div>

      <StatsBar
        stats={[
          { label: "Active Listings", value: "500+" },
          { label: "Days on Market", value: "90+" },
          { label: "Avg. Home Size", value: "2,200 sqft" },
        ]}
        startFrame={Math.floor(1 * fps)}
        accentColor={THEME.city[1]}
      />

      <Interactive.Div
        name="Incentive List"
        style={{
          position: "absolute",
          right: 80,
          top: 240,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {["Rate buydowns to 5.9%", "$15K closing cost credits", "Free flooring upgrades", "Free kitchen appliances"].map((item, i) => {
          const frame = useCurrentFrame();
          return (
            <Interactive.Div
              key={i}
              name={`Incentive ${i + 1}`}
              style={{
                padding: "14px 24px",
                backgroundColor: "rgba(0,0,0,0.6)",
                backdropFilter: "blur(8px)",
                borderRadius: 10,
                borderLeft: `3px solid ${THEME.city[1]}`,
                fontSize: 22,
                fontFamily: THEME.font.body,
                fontWeight: 600,
                color: "#FFFFFF",
                opacity: interpolate(frame, [fps * 2.5 + i * 10, fps * 3 + i * 10], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: interpolate(frame, [fps * 2.5 + i * 10, fps * 3.5 + i * 10], ["30px 0px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
              }}
            >
              {item}
            </Interactive.Div>
          );
        })}
      </Interactive.Div>

      <LowerThird
        text={`"When a builder starts throwing in a free refrigerator, that builder is nervous."`}
        startFrame={Math.floor(5 * fps)}
        accentColor={THEME.city[1]}
      />
    </VideoBackground>
  );
};

export const ElkGroveDataScene: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <VideoBackground src="video/sacramento-aerial.mp4" overlay="dark">
      <Interactive.Div
        name="Sacramento Title"
        style={{ position: "absolute", left: 80, top: 80 }}
      >
        <div style={{ width: 48, height: 4, backgroundColor: THEME.city[6], borderRadius: 2, marginBottom: 16 }} />
        <div style={{
          fontSize: 52,
          fontFamily: THEME.font.heading,
          fontWeight: 900,
          color: "#FFFFFF",
          textShadow: "0 2px 12px rgba(0,0,0,0.5)",
        }}>
          Sacramento's <span style={{ color: THEME.city[6] }}>Twist</span>
        </div>
      </Interactive.Div>

      <StatPopIn value="80-90%" label="of new sales required builder mortgage buydowns" startFrame={Math.floor(1.5 * fps)} color={THEME.city[6]} x={120} y={320} />

      <StatsBar
        stats={[
          { label: "Price Range", value: "$450K-$520K" },
          { label: "Builder Subsidy", value: "Required" },
          { label: "Market Trend", value: "5-Year Low" },
        ]}
        startFrame={Math.floor(3 * fps)}
        accentColor={THEME.city[6]}
      />

      <LowerThird
        text="The builder is paying part of the buyer's mortgage cost. The product they created is priced beyond what the local population can afford."
        startFrame={Math.floor(4 * fps)}
        accentColor={THEME.accent.orange}
      />
    </VideoBackground>
  );
};

export const MaderaDataScene: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <VideoBackground src="video/aerial-town.mp4" overlay="dark">
      <Interactive.Div
        name="Madera Title"
        style={{ position: "absolute", left: 80, top: 80 }}
      >
        <div style={{ width: 48, height: 4, backgroundColor: THEME.city[8], borderRadius: 2, marginBottom: 16 }} />
        <div style={{
          fontSize: 52,
          fontFamily: THEME.font.heading,
          fontWeight: 900,
          color: "#FFFFFF",
          textShadow: "0 2px 12px rgba(0,0,0,0.5)",
        }}>
          Madera: <span style={{ color: THEME.city[8] }}>The Quiet Crisis</span>
        </div>
      </Interactive.Div>

      <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <StatPopIn value="8" label="new homes sold in a recent month" startFrame={Math.floor(1 * fps)} color="#FFFFFF" x={0} y={0} size={144} />
      </AbsoluteFill>

      <StatsBar
        stats={[
          { label: "Sales Drop", value: "-80%" },
          { label: "Days on Market", value: "83" },
          { label: "Avg. Price", value: "$350K" },
        ]}
        startFrame={Math.floor(2.5 * fps)}
        accentColor={THEME.city[8]}
      />

      <LowerThird
        text="The sales agent unlocks the door, flips on every light, waits thirty minutes, and locks up again when nobody comes."
        startFrame={Math.floor(4 * fps)}
        accentColor={THEME.city[8]}
      />
    </VideoBackground>
  );
};

export const LancasterDataScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <VideoBackground src="video/construction-3.mp4" overlay="dark">
      <Interactive.Div
        name="Lancaster Title"
        style={{ position: "absolute", left: 80, top: 80 }}
      >
        <div style={{ width: 48, height: 4, backgroundColor: THEME.city[9], borderRadius: 2, marginBottom: 16 }} />
        <div style={{
          fontSize: 52,
          fontFamily: THEME.font.heading,
          fontWeight: 900,
          color: "#FFFFFF",
          textShadow: "0 2px 12px rgba(0,0,0,0.5)",
        }}>
          The <span style={{ color: THEME.city[9] }}>Commute Problem</span>
        </div>
      </Interactive.Div>

      <StatPopIn value="90min" label="commute to LA — clear day" startFrame={Math.floor(1 * fps)} color={THEME.accent.orange} x={120} y={300} size={80} />
      <StatPopIn value="2hrs" label="in stop-and-go traffic" startFrame={Math.floor(2 * fps)} color={THEME.accent.red} x={600} y={300} size={80} />

      {/* Timeline */}
      <Interactive.Div
        name="Timeline"
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 160,
          display: "flex",
          gap: 20,
        }}
      >
        {[
          { year: "2020-22", label: "Remote work boom", color: THEME.accent.teal },
          { year: "2023-24", label: "Return-to-office", color: THEME.accent.orange },
          { year: "2025-26", label: "Buyer gone", color: THEME.accent.red },
        ].map((item, i) => (
          <Interactive.Div
            key={i}
            name={`Era: ${item.year}`}
            style={{
              flex: 1,
              padding: "16px 20px",
              backgroundColor: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(8px)",
              borderRadius: 10,
              borderTop: `4px solid ${item.color}`,
              opacity: interpolate(frame, [fps * 3 + i * 15, fps * 3.5 + i * 15], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(frame, [fps * 3 + i * 15, fps * 4 + i * 15], ["0px 20px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: item.color, fontFamily: THEME.font.body }}>{item.year}</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#FFFFFF", fontFamily: THEME.font.body, marginTop: 4 }}>{item.label}</div>
          </Interactive.Div>
        ))}
      </Interactive.Div>
    </VideoBackground>
  );
};

export const BigPictureScene: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <VideoBackground src="video/empty-street.mp4" overlay="dark">
      <Interactive.Div
        name="Big Picture Title"
        style={{ position: "absolute", left: 80, top: 80 }}
      >
        <div style={{ width: 48, height: 4, backgroundColor: THEME.accent.red, borderRadius: 2, marginBottom: 16 }} />
        <div style={{
          fontSize: 52,
          fontFamily: THEME.font.heading,
          fontWeight: 900,
          color: "#FFFFFF",
          textShadow: "0 2px 12px rgba(0,0,0,0.5)",
        }}>
          The Full Picture
        </div>
      </Interactive.Div>

      <StatPopIn value="677K" label="new homes built" startFrame={Math.floor(1.5 * fps)} color={THEME.accent.red} x={120} y={300} />
      <StatPopIn value="39K" label="population growth" startFrame={Math.floor(2.5 * fps)} color={THEME.accent.teal} x={600} y={300} />

      <StatsBar
        stats={[
          { label: "Unsold (National)", value: "134,000" },
          { label: "Builders Cutting", value: "46%" },
          { label: "Offering Incentives", value: "68%" },
        ]}
        startFrame={Math.floor(3.5 * fps)}
        accentColor={THEME.accent.red}
      />

      <LowerThird
        text="A $400K home at 7% = $3,000+/month. For median California households, that number simply does not work."
        startFrame={Math.floor(5 * fps)}
        accentColor={THEME.accent.red}
      />
    </VideoBackground>
  );
};

export const EmptyNeighborhoodScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <VideoBackground src="video/suburb-residential.mp4" overlay="dark">
      <Interactive.Div
        name="Atmospheric Title"
        style={{
          position: "absolute",
          left: 80,
          top: 120,
          maxWidth: 900,
          opacity: interpolate(frame, [0, 25], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{
          fontSize: 44,
          fontFamily: THEME.font.heading,
          fontWeight: 900,
          color: "#FFFFFF",
          lineHeight: 1.3,
          textShadow: "0 2px 12px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.4)",
        }}>
          A movie set that was built, dressed, and lit
          <br />
          <span style={{ color: THEME.accent.orange }}>but the director never called action.</span>
        </div>
      </Interactive.Div>

      <Interactive.Div
        name="Details"
        style={{
          position: "absolute",
          left: 80,
          top: 360,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {[
          "Sprinklers run on automated timers — keeping lawns green for no one",
          "Porch lights click on at dusk — photocell sensor, not someone home",
          "Community pool is clean and chlorinated — lounge chairs never rearranged",
          "Rec center parking lot — fresh striping, zero cars",
        ].map((text, i) => (
          <Interactive.Div
            key={i}
            name={`Detail ${i + 1}`}
            style={{
              padding: "14px 24px",
              backgroundColor: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(8px)",
              borderRadius: 10,
              borderLeft: `3px solid ${THEME.accent.orange}`,
              fontSize: 22,
              fontFamily: THEME.font.body,
              fontWeight: 500,
              color: "rgba(255,255,255,0.95)",
              maxWidth: 800,
              opacity: interpolate(frame, [fps * 1.5 + i * 15, fps * 2 + i * 15], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(frame, [fps * 1.5 + i * 15, fps * 2.5 + i * 15], ["-30px 0px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            {text}
          </Interactive.Div>
        ))}
      </Interactive.Div>
    </VideoBackground>
  );
};

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <VideoBackground src="video/aerial-suburb-2.mp4" overlay="dark">
      <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 32 }}>
        <Interactive.Div
          name="Closing Text"
          style={{
            maxWidth: 1000,
            textAlign: "center",
            opacity: interpolate(frame, [0, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div style={{
            fontSize: 52,
            fontFamily: THEME.font.heading,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.3,
            textShadow: "0 4px 20px rgba(0,0,0,0.6), 0 2px 6px rgba(0,0,0,0.4)",
          }}>
            The houses are built.
            <br />
            The streets are paved.
            <br />
            <span style={{ color: THEME.accent.red }}>All that is missing is the families.</span>
          </div>
        </Interactive.Div>

        <Interactive.Div
          name="Fade Out"
          style={{
            opacity: interpolate(frame, [fps * 3, fps * 4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            fontSize: 26,
            fontFamily: THEME.font.body,
            color: "rgba(255,255,255,0.7)",
            textAlign: "center",
            textShadow: "0 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          And right now, California does not have a plan for that.
        </Interactive.Div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#000000",
          opacity: interpolate(frame, [fps * 6, fps * 7], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          pointerEvents: "none",
        }}
      />
    </VideoBackground>
  );
};
