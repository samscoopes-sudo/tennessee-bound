import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { BG, INK, MUTE, ALARM, GOOD, YELLOW, STROKE, LAND, F, SERIF, cl, ease, Frame, useBeatFade } from "./kit";

const Shell: React.FC<{ children: React.ReactNode; title?: string }> = ({ children, title }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: BG, opacity: useBeatFade() }}>
      {title && <div style={{ position: "absolute", left: 110, top: 86, right: 110,
        opacity: interpolate(f, [2, 16], [0, 1], cl), transform: `translateY(${interpolate(f, [2, 16], [18, 0], ease)}px)` }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 54, color: INK, lineHeight: 1.06, maxWidth: 1500 }}>{title}</div>
      </div>}
      {children}<Frame />
    </AbsoluteFill>
  );
};

const BudgetBreakdown: React.FC<{ title?: string; data: any }> = ({ title, data = {} }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = data.items ?? [];
  return (
    <Shell title={title}>
      <AbsoluteFill style={{ justifyContent: "center", padding: "180px 160px 80px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {items.map((item: any, i: number) => {
            const s = spring({ frame: f - (14 + i * 7), fps, config: { damping: 140 }, durationInFrames: 22 });
            const barW = interpolate(s, [0, 1], [0, item.pct ?? 50]);
            const isLast = i === items.length - 1;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, opacity: interpolate(s, [0, 1], [0, 1]) }}>
                <div style={{ width: 200, fontFamily: F, fontWeight: 600, fontSize: 28, color: INK, textAlign: "right" }}>{item.label}</div>
                <div style={{ flex: 1, height: 44, background: LAND, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${barW}%`, background: isLast ? GOOD : ALARM }} />
                </div>
                <div style={{ width: 140, fontFamily: F, fontWeight: 700, fontSize: 30, color: isLast ? GOOD : INK }}>{item.value}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Shell>
  );
};

const GapVisual: React.FC<{ title?: string; data: any }> = ({ title, data = {} }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 14, fps, config: { damping: 140 }, durationInFrames: 30 });
  const current = data.current ?? {};
  const target = data.dyersburg ?? data.target ?? {};
  const savings = data.savings ?? "";
  return (
    <Shell title={title}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: 80 }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 80 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 220, height: interpolate(s, [0, 1], [0, 400]), background: ALARM, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 20 }}>
              <span style={{ fontFamily: F, fontWeight: 700, fontSize: 44, color: "#F7F4EC" }}>{current.cost}</span>
            </div>
            <div style={{ fontFamily: F, fontWeight: 600, fontSize: 24, color: MUTE, marginTop: 12, letterSpacing: "0.1em" }}>{current.label}</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 220, height: interpolate(s, [0, 1], [0, 160]), background: GOOD, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 20 }}>
              <span style={{ fontFamily: F, fontWeight: 700, fontSize: 44, color: "#F7F4EC" }}>{target.cost}</span>
            </div>
            <div style={{ fontFamily: F, fontWeight: 600, fontSize: 24, color: MUTE, marginTop: 12, letterSpacing: "0.1em" }}>{target.label}</div>
          </div>
        </div>
        {savings && <div style={{ marginTop: 40, fontFamily: F, fontWeight: 700, fontSize: 48, color: GOOD,
          opacity: interpolate(f, [40, 56], [0, 1], cl) }}>Save {savings}</div>}
      </AbsoluteFill>
    </Shell>
  );
};

const Comparison: React.FC<{ title?: string; data: any }> = ({ title, data = {} }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const left = data.anxiety ?? data.left ?? {};
  const right = data.peace ?? data.right ?? {};
  return (
    <Shell title={title}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: 80 }}>
        <div style={{ display: "flex", gap: 60, width: 1300 }}>
          {[left, right].map((side, si) => {
            const col = si === 0 ? ALARM : GOOD;
            return (
              <div key={si} style={{ flex: 1, background: "#FBF9F3", border: `1px solid ${STROKE}`, borderTop: `6px solid ${col}`, padding: "36px 40px" }}>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 32, color: col, letterSpacing: "0.1em", marginBottom: 20 }}>{side.label}</div>
                {(side.items ?? []).map((item: string, i: number) => {
                  const s = spring({ frame: f - (20 + si * 6 + i * 8), fps, config: { damping: 140 }, durationInFrames: 20 });
                  return <div key={i} style={{ fontFamily: SERIF, fontSize: 34, color: INK, lineHeight: 1.5,
                    opacity: interpolate(s, [0, 1], [0, 1]), transform: `translateX(${interpolate(s, [0, 1], [-16, 0])}px)` }}>{item}</div>;
                })}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Shell>
  );
};

const StepMath: React.FC<{ title?: string; data: any }> = ({ title, data = {} }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const steps = data.steps ?? data.equivalents ?? data.items ?? [];
  return (
    <Shell title={title}>
      <AbsoluteFill style={{ justifyContent: "center", padding: "180px 220px 80px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {steps.map((step: any, i: number) => {
            const s = spring({ frame: f - (12 + i * 8), fps, config: { damping: 140 }, durationInFrames: 20 });
            const label = step.label ?? step.metric ?? "";
            const value = step.value ?? step.amount ?? "";
            const isTotal = label.toLowerCase().includes("total") || label.toLowerCase().includes("pocket") || i === steps.length - 1;
            return (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "16px 0", borderTop: isTotal ? `4px solid ${INK}` : i > 0 ? `1px solid ${STROKE}` : "none",
                opacity: interpolate(s, [0, 1], [0, 1]), transform: `translateY(${interpolate(s, [0, 1], [12, 0])}px)` }}>
                <span style={{ fontFamily: SERIF, fontSize: isTotal ? 42 : 38, fontWeight: isTotal ? 700 : 400, color: INK }}>{label}</span>
                <span style={{ fontFamily: F, fontWeight: 700, fontSize: isTotal ? 48 : 40, color: isTotal ? GOOD : value.startsWith("-") ? ALARM : INK }}>{value}</span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Shell>
  );
};

const ComparisonTable: React.FC<{ title?: string; data: any }> = ({ title, data = {} }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rows = data.comparison ?? [];
  return (
    <Shell title={title}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: 80 }}>
        <div style={{ width: 1100, background: "#FBF9F3", border: `1px solid ${STROKE}`, overflow: "hidden" }}>
          {rows.map((row: any, i: number) => {
            const s = spring({ frame: f - (14 + i * 8), fps, config: { damping: 140 }, durationInFrames: 20 });
            const isSpread = row.city === "Spread";
            return (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "24px 44px", borderBottom: i < rows.length - 1 ? `1px solid ${STROKE}` : "none",
                borderTop: isSpread ? `3px solid ${INK}` : "none",
                opacity: interpolate(s, [0, 1], [0, 1]) }}>
                <span style={{ fontFamily: SERIF, fontSize: 38, fontWeight: isSpread ? 700 : 400, color: INK }}>{row.city}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  {row.airport !== undefined && <span style={{ fontFamily: F, fontSize: 24, color: row.airport ? GOOD : ALARM }}>{row.airport ? "AIRPORT" : "NO AIRPORT"}</span>}
                  <span style={{ fontFamily: F, fontWeight: 700, fontSize: 40, color: isSpread ? GOOD : INK }}>{row.median ?? row.value}</span>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Shell>
  );
};

const OpposingForces: React.FC<{ title?: string; data: any }> = ({ title, data = {} }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const up = data.force_up ?? {};
  const down = data.force_down ?? {};
  const result = data.result ?? "";
  const s = spring({ frame: f - 10, fps, config: { damping: 140 }, durationInFrames: 30 });
  return (
    <Shell title={title}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: 80 }}>
        <div style={{ display: "flex", gap: 100, alignItems: "center" }}>
          <div style={{ textAlign: "center", opacity: interpolate(s, [0, 1], [0, 1]), transform: `translateX(${interpolate(s, [0, 1], [-40, 0])}px)` }}>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 80, color: ALARM }}>↑</div>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 36, color: ALARM, marginTop: 8 }}>{up.label}</div>
            <div style={{ fontFamily: SERIF, fontSize: 28, color: MUTE, marginTop: 8 }}>{up.detail}</div>
            <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 24, color: INK, marginTop: 6 }}>{up.direction}</div>
          </div>
          <div style={{ width: 4, height: 200, background: STROKE }} />
          <div style={{ textAlign: "center", opacity: interpolate(s, [0, 1], [0, 1]), transform: `translateX(${interpolate(s, [0, 1], [40, 0])}px)` }}>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 80, color: GOOD }}>↓</div>
            <div style={{ fontFamily: F, fontWeight: 700, fontSize: 36, color: GOOD, marginTop: 8 }}>{down.label}</div>
            <div style={{ fontFamily: SERIF, fontSize: 28, color: MUTE, marginTop: 8 }}>{down.detail}</div>
            <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 24, color: INK, marginTop: 6 }}>{down.direction}</div>
          </div>
        </div>
        {result && <div style={{ marginTop: 50, fontFamily: F, fontWeight: 700, fontSize: 36, color: YELLOW, background: INK, padding: "12px 30px",
          opacity: interpolate(f, [50, 66], [0, 1], cl) }}>{result}</div>}
      </AbsoluteFill>
    </Shell>
  );
};

const PurchasingPower: React.FC<{ title?: string; data: any }> = ({ title, data = {} }) => {
  const f = useCurrentFrame();
  return (
    <Shell title={title}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: 80 }}>
        <div style={{ width: 1200, textAlign: "center" }}>
          <div style={{ fontFamily: SERIF, fontSize: 36, color: INK, lineHeight: 1.5, marginBottom: 40,
            opacity: interpolate(f, [8, 24], [0, 1], cl) }}>{data.concept}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 60, marginTop: 20 }}>
            {[{ label: "CA Budget", val: data.ca_budget, col: ALARM }, { label: "TN Price", val: data.tn_price, col: GOOD }].map((b, i) => (
              <div key={i} style={{ padding: "30px 50px", background: "#FBF9F3", border: `1px solid ${STROKE}`, borderTop: `6px solid ${b.col}`,
                opacity: interpolate(f, [18 + i * 10, 34 + i * 10], [0, 1], cl) }}>
                <div style={{ fontFamily: F, fontWeight: 600, fontSize: 24, color: b.col, letterSpacing: "0.14em" }}>{b.label}</div>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 64, color: INK, marginTop: 8 }}>{b.val}</div>
              </div>
            ))}
          </div>
          {data.gap && <div style={{ marginTop: 36, fontFamily: F, fontWeight: 700, fontSize: 36, color: GOOD,
            opacity: interpolate(f, [44, 60], [0, 1], cl) }}>{data.gap}</div>}
        </div>
      </AbsoluteFill>
    </Shell>
  );
};

export const Infographic: React.FC<{ motif: string; title?: string; data?: any }> = ({ motif, title, data = {} }) => {
  switch (motif) {
    case "budget_breakdown": case "cash_buyer_budget": return <BudgetBreakdown title={title} data={data} />;
    case "gap_visual": return <GapVisual title={title} data={data} />;
    case "retirement_comparison": return <Comparison title={title} data={data} />;
    case "purchasing_power": return <PurchasingPower title={title} data={data} />;
    case "equity_math": case "cost_of_waiting": return <StepMath title={title} data={data} />;
    case "airport_comparison": case "county_tax_gap": return <ComparisonTable title={title} data={data} />;
    case "opposing_forces": return <OpposingForces title={title} data={data} />;
    default: return <StepMath title={title} data={data} />;
  }
};
