import { AbsoluteFill, useCurrentFrame, useVideoConfig, Easing, interpolate, Interactive } from "remotion";
import { THEME } from "../styles/theme";
import { WarmBackground } from "../components/WarmBackground";
import { BigNumber, CompareNumbers } from "../components/BigNumber";
import { BarChart } from "../components/BarChart";
import { StatCard, StatRow } from "../components/StatCard";
import { TypewriterText } from "../components/TypewriterText";

export const FresnoDataScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <WarmBackground variant="cream">
      <Interactive.Div
        name="Fresno Crisis Header"
        style={{
          position: "absolute",
          left: 120,
          top: 100,
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ width: 60, height: 5, backgroundColor: THEME.city[0], borderRadius: 3, marginBottom: 16 }} />
        <div style={{ fontSize: 44, fontFamily: THEME.font.heading, fontWeight: 900, color: THEME.text.primary }}>
          Fresno: <span style={{ color: THEME.city[0] }}>The Momentum Cracked</span>
        </div>
      </Interactive.Div>

      <BarChart
        title="Unsold Inventory Growth"
        data={[
          { label: "2021", value: 100, color: THEME.accent.teal },
          { label: "2022", value: 130, color: THEME.accent.teal },
          { label: "2023", value: 170, color: THEME.accent.orange },
          { label: "2024", value: 210, color: THEME.accent.red },
        ]}
        startFrame={Math.floor(1 * fps)}
        x={120}
        y={240}
        width={700}
        height={400}
        suffix="%"
        accentColor={THEME.city[0]}
      />

      <Interactive.Div
        name="Mortgage Math"
        style={{
          position: "absolute",
          right: 120,
          top: 240,
          width: 500,
        }}
      >
        <StatCard
          label="Mortgage Rate"
          value="7%+"
          startFrame={Math.floor(2 * fps)}
          accentColor={THEME.accent.red}
          x={0}
          y={0}
          width={500}
        />
        <StatCard
          label="Median Income"
          value="$80,000"
          startFrame={Math.floor(2.5 * fps)}
          accentColor={THEME.accent.teal}
          x={0}
          y={140}
          width={500}
        />
        <StatCard
          label="Home Price"
          value="$400,000"
          startFrame={Math.floor(3 * fps)}
          accentColor={THEME.accent.orange}
          x={0}
          y={280}
          width={500}
        />
      </Interactive.Div>

      <Interactive.Div
        name="Bottom Quote"
        style={{
          position: "absolute",
          left: 120,
          bottom: 80,
          maxWidth: 1200,
          opacity: interpolate(frame, [fps * 4, fps * 5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <TypewriterText
          text="The buyers disappeared. But the construction crews kept pouring foundations."
          startFrame={Math.floor(fps * 4)}
          fontSize={28}
          color={THEME.text.secondary}
          align="left"
          speed={1.2}
        />
      </Interactive.Div>
    </WarmBackground>
  );
};

export const MantecaDataScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const incentives = [
    "Rate buydowns to 5.9%",
    "$15,000 closing cost credits",
    "Free flooring upgrades",
    "Free kitchen appliances",
  ];

  return (
    <WarmBackground variant="warm">
      <Interactive.Div
        name="Manteca Header"
        style={{
          position: "absolute",
          left: 120,
          top: 100,
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ width: 60, height: 5, backgroundColor: THEME.city[1], borderRadius: 3, marginBottom: 16 }} />
        <div style={{ fontSize: 44, fontFamily: THEME.font.heading, fontWeight: 900, color: THEME.text.primary }}>
          Builder Incentive Wars
        </div>
      </Interactive.Div>

      <StatRow
        stats={[
          { label: "Active Listings", value: "500+" },
          { label: "Days on Market", value: "90+" },
          { label: "Avg. Home Size", value: "2,200 sq ft" },
        ]}
        startFrame={Math.floor(1 * fps)}
        y={240}
        accentColor={THEME.city[1]}
      />

      <Interactive.Div
        name="Incentives List"
        style={{
          position: "absolute",
          left: 120,
          top: 480,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontFamily: THEME.font.body,
            fontWeight: 700,
            color: THEME.text.muted,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: 8,
            opacity: interpolate(frame, [fps * 2, fps * 2.5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Builder Incentives
        </div>
        {incentives.map((item, i) => (
          <Interactive.Div
            key={i}
            name={`Incentive ${i + 1}`}
            style={{
              padding: "18px 32px",
              backgroundColor: "white",
              borderRadius: 14,
              boxShadow: THEME.shadow.soft,
              fontSize: 24,
              fontFamily: THEME.font.body,
              fontWeight: 600,
              color: THEME.text.primary,
              display: "flex",
              alignItems: "center",
              gap: 16,
              opacity: interpolate(frame, [fps * 2.5 + i * 12, fps * 3 + i * 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(frame, [fps * 2.5 + i * 12, fps * 3.5 + i * 12], ["0px 15px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: THEME.city[1],
                flexShrink: 0,
              }}
            />
            {item}
          </Interactive.Div>
        ))}
      </Interactive.Div>

      <Interactive.Div
        name="Builder Quote"
        style={{
          position: "absolute",
          right: 120,
          bottom: 120,
          maxWidth: 500,
          padding: "28px 36px",
          backgroundColor: "white",
          borderRadius: 20,
          boxShadow: THEME.shadow.medium,
          borderLeft: `5px solid ${THEME.city[1]}`,
          opacity: interpolate(frame, [fps * 5, fps * 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ fontSize: 20, fontFamily: THEME.font.body, color: THEME.text.secondary, lineHeight: 1.6, fontStyle: "italic" }}>
          "When a builder starts throwing in a free refrigerator to sweeten the deal, that builder is nervous."
        </div>
      </Interactive.Div>
    </WarmBackground>
  );
};

export const ElkGroveDataScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <WarmBackground variant="cream">
      <Interactive.Div
        name="Sacramento Header"
        style={{
          position: "absolute",
          left: 120,
          top: 100,
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ width: 60, height: 5, backgroundColor: THEME.city[6], borderRadius: 3, marginBottom: 16 }} />
        <div style={{ fontSize: 44, fontFamily: THEME.font.heading, fontWeight: 900, color: THEME.text.primary }}>
          Sacramento's <span style={{ color: THEME.city[6] }}>Twist</span>
        </div>
        <div style={{ fontSize: 24, fontFamily: THEME.font.body, color: THEME.text.secondary, marginTop: 12 }}>
          Prices hit a 5-year low — not because homes got worse
        </div>
      </Interactive.Div>

      {/* Big percentage */}
      <Interactive.Div
        name="Buydown Stat"
        style={{
          position: "absolute",
          left: 120,
          top: 300,
          display: "flex",
          alignItems: "center",
          gap: 60,
        }}
      >
        <BigNumber
          number="80-90%"
          label="of new sales required builder mortgage buydowns"
          startFrame={Math.floor(1.5 * fps)}
          accentColor={THEME.city[6]}
        />
      </Interactive.Div>

      <Interactive.Div
        name="Explanation"
        style={{
          position: "absolute",
          right: 120,
          top: 320,
          width: 550,
          padding: "36px 40px",
          backgroundColor: "white",
          borderRadius: 20,
          boxShadow: THEME.shadow.medium,
          borderLeft: `5px solid ${THEME.accent.orange}`,
          opacity: interpolate(frame, [fps * 3, fps * 4], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [fps * 3, fps * 4.5], ["20px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ fontSize: 20, fontFamily: THEME.font.body, color: THEME.text.secondary, lineHeight: 1.7 }}>
          The builder is paying part of the buyer's mortgage cost to sell the home. The product they created is priced beyond what the local population can afford.
        </div>
      </Interactive.Div>

      <StatRow
        stats={[
          { label: "Price Range", value: "$450K–$520K" },
          { label: "Builder Subsidy", value: "Required" },
          { label: "Market Trend", value: "5-Year Low" },
        ]}
        startFrame={Math.floor(5 * fps)}
        y={700}
        accentColor={THEME.city[6]}
      />
    </WarmBackground>
  );
};

export const MaderaDataScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <WarmBackground variant="warm">
      <Interactive.Div
        name="Madera Header"
        style={{
          position: "absolute",
          left: 120,
          top: 120,
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ width: 60, height: 5, backgroundColor: THEME.city[8], borderRadius: 3, marginBottom: 16 }} />
        <div style={{ fontSize: 44, fontFamily: THEME.font.heading, fontWeight: 900, color: THEME.text.primary }}>
          Madera: <span style={{ color: THEME.city[8] }}>The Quiet Crisis</span>
        </div>
      </Interactive.Div>

      {/* Center: big number */}
      <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <BigNumber
          number="8"
          label="new homes sold in a recent month"
          startFrame={Math.floor(1 * fps)}
          accentColor={THEME.city[8]}
        />
      </AbsoluteFill>

      <StatRow
        stats={[
          { label: "Sales Drop", value: "-80%" },
          { label: "Days on Market", value: "83" },
          { label: "Avg. Price", value: "$350K" },
        ]}
        startFrame={Math.floor(2.5 * fps)}
        y={680}
        accentColor={THEME.city[8]}
      />

      <Interactive.Div
        name="Bottom Quote"
        style={{
          position: "absolute",
          left: 120,
          bottom: 60,
          maxWidth: 1400,
          opacity: interpolate(frame, [fps * 4, fps * 5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <TypewriterText
          text="The sales agent unlocks the door, flips on every light, waits thirty minutes, and locks up again when nobody comes."
          startFrame={Math.floor(fps * 4)}
          fontSize={24}
          color={THEME.text.muted}
          align="left"
          speed={1}
        />
      </Interactive.Div>
    </WarmBackground>
  );
};

export const LancasterDataScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <WarmBackground variant="cream">
      <Interactive.Div
        name="Lancaster Header"
        style={{
          position: "absolute",
          left: 120,
          top: 120,
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ width: 60, height: 5, backgroundColor: THEME.city[9], borderRadius: 3, marginBottom: 16 }} />
        <div style={{ fontSize: 44, fontFamily: THEME.font.heading, fontWeight: 900, color: THEME.text.primary }}>
          The <span style={{ color: THEME.city[9] }}>Commute Problem</span>
        </div>
      </Interactive.Div>

      <Interactive.Div
        name="Commute Stats"
        style={{
          position: "absolute",
          left: 120,
          top: 280,
          display: "flex",
          gap: 48,
          alignItems: "flex-start",
        }}
      >
        <CompareNumbers
          left={{ number: "90min", label: "commute to LA — clear day" }}
          right={{ number: "2hrs", label: "in stop-and-go traffic" }}
          vs="→"
          startFrame={Math.floor(1 * fps)}
          leftColor={THEME.accent.orange}
          rightColor={THEME.accent.red}
        />
      </Interactive.Div>

      {/* Timeline */}
      <Interactive.Div
        name="Timeline"
        style={{
          position: "absolute",
          left: 120,
          top: 560,
          right: 120,
        }}
      >
        {[
          { year: "2020-22", label: "Remote work era", detail: "Lancaster boom — space & affordability", color: THEME.accent.teal },
          { year: "2023-24", label: "Return-to-office", detail: "Commute becomes dealbreaker", color: THEME.accent.orange },
          { year: "2025-26", label: "Now", detail: "Hundreds of homes, buyer gone", color: THEME.accent.red },
        ].map((item, i) => (
          <Interactive.Div
            key={i}
            name={`Timeline: ${item.year}`}
            style={{
              display: "inline-flex",
              flexDirection: "column",
              width: 530,
              marginRight: 24,
              opacity: interpolate(frame, [fps * 3 + i * 20, fps * 3.5 + i * 20], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(frame, [fps * 3 + i * 20, fps * 4 + i * 20], ["0px 20px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            <div style={{ width: "100%", height: 4, backgroundColor: item.color, borderRadius: 2, marginBottom: 12 }} />
            <div style={{ fontSize: 20, fontWeight: 800, color: item.color, fontFamily: THEME.font.body }}>{item.year}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: THEME.text.primary, fontFamily: THEME.font.body, marginTop: 4 }}>{item.label}</div>
            <div style={{ fontSize: 18, color: THEME.text.secondary, fontFamily: THEME.font.body, marginTop: 4 }}>{item.detail}</div>
          </Interactive.Div>
        ))}
      </Interactive.Div>
    </WarmBackground>
  );
};

export const BigPictureScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <WarmBackground variant="gradient">
      <Interactive.Div
        name="Big Picture Header"
        style={{
          position: "absolute",
          left: 120,
          top: 100,
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ width: 60, height: 5, backgroundColor: THEME.accent.red, borderRadius: 3, marginBottom: 16 }} />
        <div style={{ fontSize: 48, fontFamily: THEME.font.heading, fontWeight: 900, color: THEME.text.primary }}>
          The Full Picture
        </div>
      </Interactive.Div>

      <BarChart
        title="New vs. Needed"
        data={[
          { label: "Homes Built", value: 677, color: THEME.accent.red },
          { label: "Pop. Growth", value: 39, color: THEME.accent.teal },
        ]}
        startFrame={Math.floor(1 * fps)}
        x={120}
        y={240}
        width={500}
        height={420}
        suffix="K"
      />

      <Interactive.Div
        name="National Stats"
        style={{
          position: "absolute",
          right: 120,
          top: 240,
          width: 600,
        }}
      >
        <StatCard
          label="Unsold Completed Homes (National)"
          value="134,000"
          startFrame={Math.floor(2 * fps)}
          accentColor={THEME.accent.red}
          x={0}
          y={0}
          width={600}
        />
        <StatCard
          label="Builders Cutting Prices"
          value="46%"
          startFrame={Math.floor(2.5 * fps)}
          accentColor={THEME.accent.orange}
          x={0}
          y={140}
          width={600}
        />
        <StatCard
          label="Offering Incentives"
          value="68%"
          startFrame={Math.floor(3 * fps)}
          accentColor={THEME.accent.yellow}
          x={0}
          y={280}
          width={600}
        />
      </Interactive.Div>

      <Interactive.Div
        name="Bottom Line"
        style={{
          position: "absolute",
          left: 120,
          bottom: 80,
          maxWidth: 1400,
          opacity: interpolate(frame, [fps * 5, fps * 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <TypewriterText
          text="A $400K home at 7% = $3,000+/month. For median California households, that number simply does not work."
          startFrame={Math.floor(fps * 5)}
          fontSize={28}
          color={THEME.accent.red}
          align="left"
          speed={1}
        />
      </Interactive.Div>
    </WarmBackground>
  );
};

export const EmptyNeighborhoodScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const details = [
    { icon: "💧", text: "Sprinklers run on automated timers — keeping lawns green for no one" },
    { icon: "💡", text: "Porch lights click on at dusk — photocell sensor, not someone home" },
    { icon: "🏊", text: "Community pool is clean and chlorinated — lounge chairs never rearranged" },
    { icon: "🅿️", text: "Rec center parking lot — fresh striping, zero cars" },
  ];

  return (
    <WarmBackground variant="warm">
      <Interactive.Div
        name="Atmospheric Header"
        style={{
          position: "absolute",
          left: 120,
          top: 120,
          maxWidth: 800,
          opacity: interpolate(frame, [0, 25], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ fontSize: 40, fontFamily: THEME.font.heading, fontWeight: 900, color: THEME.text.primary, lineHeight: 1.3 }}>
          A movie set that was built, dressed, and lit
          <br />
          <span style={{ color: THEME.accent.orange }}>but the director never called action.</span>
        </div>
      </Interactive.Div>

      <Interactive.Div
        name="Details Grid"
        style={{
          position: "absolute",
          left: 120,
          top: 340,
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
          maxWidth: 1680,
        }}
      >
        {details.map((d, i) => (
          <Interactive.Div
            key={i}
            name={`Detail ${i + 1}`}
            style={{
              width: 780,
              padding: "24px 32px",
              backgroundColor: "white",
              borderRadius: 16,
              boxShadow: THEME.shadow.soft,
              display: "flex",
              alignItems: "center",
              gap: 20,
              opacity: interpolate(frame, [fps * 1.5 + i * 15, fps * 2 + i * 15], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(frame, [fps * 1.5 + i * 15, fps * 2.5 + i * 15], ["0px 15px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            <div style={{ fontSize: 36 }}>{d.icon}</div>
            <div style={{ fontSize: 22, fontFamily: THEME.font.body, color: THEME.text.primary, lineHeight: 1.4 }}>{d.text}</div>
          </Interactive.Div>
        ))}
      </Interactive.Div>
    </WarmBackground>
  );
};

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <WarmBackground variant="gradient">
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
          <div
            style={{
              fontSize: 48,
              fontFamily: THEME.font.heading,
              fontWeight: 900,
              color: THEME.text.primary,
              lineHeight: 1.3,
              marginBottom: 24,
            }}
          >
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
            fontSize: 24,
            fontFamily: THEME.font.body,
            color: THEME.text.muted,
            textAlign: "center",
          }}
        >
          And right now, California does not have a plan for that.
        </Interactive.Div>
      </AbsoluteFill>

      {/* Fade to warm */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: THEME.bg.primary,
          opacity: interpolate(frame, [fps * 6, fps * 7], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          pointerEvents: "none",
        }}
      />
    </WarmBackground>
  );
};
