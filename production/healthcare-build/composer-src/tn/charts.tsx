// Data-viz beats — bars, timelines, count-ups, cause chains. Editorial palette + Vox yellow.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, LAND, STROKE, INK, MUTE, ALARM, ALARMSTROKE, ACCENT, YELLOW, GOOD, F, SERIF, W, H, cl, ease, Frame, Eyebrow, Title, HL, useBeatFade, useCountUp, PhotoSlot } from "./kit";
import { tnGeo, TNF } from "./maps";

const Base: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: BG, opacity: useBeatFade() }}>{children}{<Frame />}</AbsoluteFill>
);

// mini TN locator chip (county highlighted)
const MiniTN: React.FC<{ fp: string; color: string; x: number; y: number; scale?: number; at?: number }> =
  ({ fp, color, x, y, scale = 0.42, at = 0 }) => {
    const f = useCurrentFrame();
    const [cx, cy] = tnGeo.centroid(fp);
    const op = interpolate(f, [at, at + 14], [0, 1], cl);
    return (
      <svg width={520} height={320} style={{ position: "absolute", left: x, top: y, opacity: op }}>
        <g transform={`translate(${260 - cx * scale} ${150 - cy * scale}) scale(${scale})`}>
          {tnGeo.tnCounties.map((c: any) => (
            <path key={tnGeo.fips(c)} d={tnGeo.path(c) || undefined}
              fill={tnGeo.fips(c) === fp ? color : LAND} stroke={STROKE} strokeWidth={0.7} />
          ))}
        </g>
      </svg>
    );
  };

// b05 — not taxes / weather / cost → HEALTHCARE
export const IconRow: React.FC = () => {
  const f = useCurrentFrame();
  const items = ["TAXES", "WEATHER", "COST OF LIVING", "HEALTHCARE"];
  const dim = interpolate(f, [70, 110], [1, 0.18], cl);
  const road = interpolate(f, [150, 210], [0, 1], ease); // 45-min road reveal sub-scene
  return (
    <Base>
      <Eyebrow at={2}>THE PIECE NOBODY TALKS ABOUT</Eyebrow>
      <Title at={8} size={56}>It isn't taxes. It isn't weather.</Title>
      <div style={{ position: "absolute", top: 320, left: 110, right: 110, display: "flex", gap: 28, justifyContent: "space-between" }}>
        {items.map((t, i) => {
          const isH = i === 3;
          const app = spring({ frame: f - (30 + i * 10), fps: 30, config: { damping: 13, stiffness: 150 } });
          const pulse = isH ? 1 + 0.03 * Math.sin((f - 110) / 7) : 1;
          return (
            <div key={t} style={{ flex: 1, textAlign: "center", opacity: (isH ? 1 : dim) * Math.min(1, app),
              transform: `translateY(${(1 - Math.min(1, app)) * 20}px) scale(${pulse})` }}>
              <div style={{ height: 150, borderRadius: 12, background: isH ? ALARM : "#EBE5D7",
                border: `2px solid ${isH ? ALARMSTROKE : STROKE}`, display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: F, fontWeight: 700, fontSize: 64, color: isH ? BG : MUTE }}>
                {["$", "☀", "🏠", "✚"][i]}
              </div>
              <div style={{ marginTop: 14, fontFamily: F, fontWeight: 600, letterSpacing: "0.1em", fontSize: 24,
                color: isH ? ALARM : MUTE }}>{t}</div>
            </div>
          );
        })}
      </div>
      {/* 45-min road sub-scene */}
      <div style={{ position: "absolute", left: 110, top: 640, width: 1700, opacity: interpolate(f, [140, 165], [0, 1], cl) }}>
        <div style={{ fontFamily: SERIF, fontSize: 36, color: INK, lineHeight: 1.3 }}>
          Perfect on paper — cheap land, low taxes, gorgeous views — until the
          nearest hospital is <HL at={185} dur={14}>forty-five minutes away</HL> on a two-lane mountain road.
        </div>
        <svg width={1700} height={90} style={{ marginTop: 20 }}>
          <line x1={10} y1={55} x2={1690} y2={55} stroke={STROKE} strokeWidth={10} strokeLinecap="round" />
          <line x1={10} y1={55} x2={10 + 1680 * road} y2={55} stroke={ALARM} strokeWidth={10} strokeDasharray="4 22" strokeLinecap="round" />
          <circle cx={10} cy={55} r={12} fill={INK} />
          <g transform={`translate(${10 + 1680 * road} 55)`}><text x={-14} y={-18} fontFamily={F} fontWeight={700} fontSize={30} fill={ALARM}>✚</text></g>
        </svg>
      </div>
    </Base>
  );
};

// generic horizontal bar
const Bar: React.FC<{ x: number; y: number; w: number; h: number; p: number; color: string; label: string; value: string; vcolor?: string }> =
  ({ x, y, w, h, p, color, label, value, vcolor }) => (
    <g>
      <text x={x} y={y - 14} fontFamily={F} fontWeight={600} letterSpacing="0.06em" fontSize={26} fill={INK}>{label}</text>
      <rect x={x} y={y} width={w} height={h} fill="#EBE5D7" />
      <rect x={x} y={y} width={w * p} height={h} fill={color} />
      <text x={x + w * p + 16} y={y + h / 2 + 10} fontFamily={F} fontWeight={700} fontSize={34} fill={vcolor || color}
        opacity={p > 0.02 ? 1 : 0}>{value}</text>
    </g>
  );

// b11 — 17 rural hospital closures since 2012 (timeline)
export const Timeline: React.FC = () => {
  const f = useCurrentFrame();
  // 17 closures spread across 2012..2025
  const years = [2012,2013,2014,2014,2015,2016,2016,2017,2018,2019,2019,2020,2021,2022,2023,2024,2025];
  const x0 = 520, x1 = W - 180, yb = 820;
  const n = useCountUp(17, 36, 70);
  return (
    <Base>
      <Eyebrow at={2}>RURAL HOSPITAL CLOSURES · SINCE 2012</Eyebrow>
      <Title at={8} size={58}>Celina is not unique. It's a <span style={{ color: ACCENT }}>pattern</span>.</Title>
      <div style={{ position: "absolute", left: 150, top: 430, fontFamily: F, fontWeight: 700, fontSize: 210, color: ALARM, lineHeight: 0.9 }}>{n}</div>
      <div style={{ position: "absolute", left: 156, top: 650, width: 320, fontFamily: SERIF, fontStyle: "italic", fontSize: 32, color: MUTE }}>rural hospital closures — the 2nd-most of any state.</div>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <line x1={x0} y1={yb} x2={x1} y2={yb} stroke={INK} strokeWidth={3} />
        {[2012,2014,2016,2018,2020,2022,2024,2026].map((yr) => {
          const gx = interpolate(yr, [2012, 2026], [x0, x1]);
          return <g key={yr}><line x1={gx} y1={yb} x2={gx} y2={yb + 12} stroke={INK} strokeWidth={2} />
            <text x={gx} y={yb + 44} textAnchor="middle" fontFamily={F} fontSize={24} fill={MUTE}>{yr}</text></g>;
        })}
        {years.map((yr, i) => {
          const gx = interpolate(yr, [2012, 2026], [x0, x1]) + ((i % 2) * 10 - 5);
          const app = Math.min(1, spring({ frame: f - (40 + i * 7), fps: 30, config: { damping: 12, stiffness: 180 } }));
          const barH = 170 * app;
          return <g key={i} opacity={app}>
            <line x1={gx} y1={yb} x2={gx} y2={yb - barH} stroke={ALARM} strokeWidth={6} strokeLinecap="round" />
            <circle cx={gx} cy={yb - barH} r={7} fill={ALARM} />
          </g>;
        })}
      </svg>
      <Frame />
    </Base>
  );
};

// b12 — TX vs TN: absolute bars flip to per-capita (TN #1)
export const BarsVs: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f > 230; // flip to per-capita
  const abTX = interpolate(f, [40, 80], [0, 1], ease);
  const abTN = interpolate(f, [55, 95], [0, 1], ease);
  const pcTX = interpolate(f, [250, 300], [0, 1], ease);
  const pcTN = interpolate(f, [265, 315], [0, 1], ease);
  const flip = interpolate(f, [225, 245], [0, 1], cl);
  return (
    <Base>
      <Eyebrow at={2}>{phase2 ? "…BUT PER CAPITA" : "CLOSURES BY STATE · RAW COUNT"}</Eyebrow>
      <Title at={8} size={54} width={1000}>
        {phase2 ? <>Adjusted for size, Tennessee leads the <span style={{ color: ACCENT }}>entire nation</span>.</>
                : <>Only Texas has lost more — but Texas is <span style={{ color: ACCENT }}>enormous</span>.</>}
      </Title>
      <svg width={W} height={H} style={{ position: "absolute", opacity: 1 - flip, pointerEvents: phase2 ? "none" : undefined }}>
        <Bar x={300} y={430} w={1200} h={92} p={abTX} color={MUTE} label="TEXAS" value="~26 closures" />
        <Bar x={300} y={620} w={1200} h={92} p={abTN * (17 / 26)} color={ALARM} label="TENNESSEE" value="17 closures" />
      </svg>
      <svg width={W} height={H} style={{ position: "absolute", opacity: flip }}>
        <Bar x={300} y={430} w={1200} h={92} p={pcTX} color={ALARM} label="TENNESSEE · per capita" value="#1 in the U.S." vcolor={ALARM} />
        <Bar x={300} y={620} w={1200} h={92} p={pcTX * 0.72} color={MUTE} label="TEXAS · per capita" value="#2" />
      </svg>
      <Frame />
    </Base>
  );
};

// b14 — emergency drive-time clock (stroke / heart attack / fall)
export const AmbClock: React.FC = () => {
  const f = useCurrentFrame();
  const items = ["A STROKE", "A HEART ATTACK", "A FALL THAT BREAKS A HIP"];
  const mins = useCountUp(40, 60, 90);
  const ang = interpolate(f, [60, 150], [0, 270], cl);
  return (
    <Base>
      <Eyebrow at={2}>IF IT HAPPENS WHERE THERE'S NO HOSPITAL</Eyebrow>
      <Title at={8} size={52} width={820}>You're waiting on an ambulance<br />that has to <span style={{ color: ACCENT }}>drive to you</span> first.</Title>
      <div style={{ position: "absolute", left: 110, top: 340 }}>
        {items.map((t, i) => (
          <div key={t} style={{ opacity: interpolate(f, [26 + i * 9, 42 + i * 9], [0, 1], cl),
            fontFamily: SERIF, fontSize: 40, color: INK, marginBottom: 22, display: "flex", gap: 14 }}>
            <span style={{ color: ALARM }}>→</span>{t}
          </div>
        ))}
      </div>
      <svg width={420} height={420} style={{ position: "absolute", right: 220, top: 300 }}>
        <circle cx={210} cy={210} r={170} fill="#EBE5D7" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={210 + Math.sin(a) * 150} y1={210 - Math.cos(a) * 150}
            x2={210 + Math.sin(a) * 165} y2={210 - Math.cos(a) * 165} stroke={MUTE} strokeWidth={3} />;
        })}
        <line x1={210} y1={210} x2={210 + Math.sin(ang * Math.PI / 180) * 130} y2={210 - Math.cos(ang * Math.PI / 180) * 130}
          stroke={ALARM} strokeWidth={6} strokeLinecap="round" />
        <circle cx={210} cy={210} r={10} fill={ALARM} />
      </svg>
      <div style={{ position: "absolute", right: 300, top: 740, textAlign: "center", width: 260 }}>
        <div style={{ fontFamily: F, fontWeight: 700, fontSize: 72, color: ALARM }}>30–{mins} min</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 24, color: MUTE }}>to reach you — then again to the ER</div>
      </div>
      <Frame />
    </Base>
  );
};

// b15 — Meigs County 97-minute wait timer
export const Timer: React.FC = () => {
  const f = useCurrentFrame();
  const total = Math.round(Number(useCountUp(97, 40, 150)));
  const mm = String(total).padStart(2, "0");
  return (
    <Base>
      <Eyebrow at={2}>MEIGS COUNTY · NO HOSPITAL</Eyebrow>
      <Title at={8} size={54} width={900}>A teenager in a severe allergic reaction<br />waited for an ambulance.</Title>
      <MiniTN fp={TNF.Meigs} color={ALARM} x={1260} y={360} scale={0.5} at={20} />
      <div style={{ position: "absolute", left: 110, top: 430, fontFamily: F, fontWeight: 700, fontSize: 280, lineHeight: 0.9,
        color: total >= 97 ? ALARM : INK }}>{mm}:00</div>
      <div style={{ position: "absolute", left: 120, top: 740, fontFamily: SERIF, fontStyle: "italic", fontSize: 36, color: MUTE,
        opacity: interpolate(f, [150, 170], [0, 1], cl) }}>
        Ninety-seven minutes. That's not a one-time failure — that's missing infrastructure.
      </div>
      <Frame />
    </Base>
  );
};

// b17 — cause chain: low reimbursement → can't recruit → hospital closes
export const CauseChain: React.FC = () => {
  const f = useCurrentFrame();
  const nodes = ["Small population,\nfew jobs", "Low Medicare /\nTennCare pay", "Can't cover\noperating costs", "Can't recruit\ndoctors & nurses", "Hospital\ncloses"];
  const cw = 300, gap = 48, x0 = 110, y = 470;
  return (
    <Base>
      <Eyebrow at={2}>WHY RURAL HOSPITALS FAIL</Eyebrow>
      <Title at={8} size={54}>It's not bad luck. It's a <span style={{ color: ACCENT }}>chain</span>.</Title>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {nodes.map((_, i) => {
          if (i === nodes.length - 1) return null;
          const ax = x0 + i * (cw + gap) + cw, ay = y + 70;
          const d = interpolate(f, [50 + i * 18, 68 + i * 18], [0, 1], ease);
          return <line key={i} x1={ax} y1={ay} x2={ax + gap * d} y2={ay} stroke={INK} strokeWidth={3} markerEnd="" />;
        })}
      </svg>
      {nodes.map((t, i) => {
        const app = spring({ frame: f - (40 + i * 18), fps: 30, config: { damping: 13, stiffness: 160 } });
        const last = i === nodes.length - 1;
        return (
          <div key={i} style={{ position: "absolute", left: x0 + i * (cw + gap), top: y, width: cw, height: 140,
            opacity: Math.min(1, app), transform: `scale(${interpolate(Math.min(1, app), [0, 1], [0.85, 1])})`,
            background: last ? ALARM : "#EFEADC", border: `2px solid ${last ? ALARMSTROKE : STROKE}`,
            display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 10,
            fontFamily: F, fontWeight: 600, fontSize: last ? 30 : 25, color: last ? BG : INK, whiteSpace: "pre-line" }}>
            {t}
          </div>
        );
      })}
      <Frame />
    </Base>
  );
};

// b18 — 12 immediate + 19 at-risk stacked risk tiers
export const RiskBars: React.FC = () => {
  const f = useCurrentFrame();
  const imm = Math.round(Number(useCountUp(12, 40, 50)));
  const risk = Math.round(Number(useCountUp(19, 70, 55)));
  const cell = (n: number, color: string, stroke: string, at: number) =>
    Array.from({ length: n }).map((_, i) => {
      const app = Math.min(1, spring({ frame: f - (at + i * 4), fps: 30, config: { damping: 12, stiffness: 190 } }));
      return <div key={i} style={{ width: 90, height: 60, background: color, border: `2px solid ${stroke}`,
        opacity: app, transform: `scale(${interpolate(app, [0, 1], [0.6, 1])})` }} />;
    });
  return (
    <Base>
      <Eyebrow at={2}>A 2026 RISK REPORT</Eyebrow>
      <Title at={8} size={54}>More closures are already <span style={{ color: ACCENT }}>in the pipeline</span>.</Title>
      <div style={{ position: "absolute", left: 110, top: 320 }}>
        <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.08em", fontSize: 26, color: ALARM }}>IMMEDIATE RISK — {imm}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, width: 1050, marginTop: 14 }}>{cell(12, ALARM, ALARMSTROKE, 40)}</div>
      </div>
      <div style={{ position: "absolute", left: 110, top: 560 }}>
        <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.08em", fontSize: 26, color: "#C98A2B" }}>ALSO AT RISK — {risk}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, width: 1050, marginTop: 14 }}>{cell(19, "#E0B15A", "#B5852F", 70)}</div>
      </div>
      <div style={{ position: "absolute", left: 110, bottom: 110, width: 1000, fontFamily: SERIF, fontSize: 30, color: MUTE,
        opacity: interpolate(f, [150, 175], [0, 1], cl) }}>
        Add these to the <b>17</b> already gone, and much of rural Tennessee is losing — or about to lose — its hospital.
      </div>
      <Frame />
    </Base>
  );
};

// b19 — $200,000 incentive stat slam
export const StatSlam: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const slam = spring({ frame: f - 60, fps, config: { damping: 11, stiffness: 120 } });
  const amt = useCountUp(200000, 60, 46);
  return (
    <Base>
      <Eyebrow at={2}>IT GOES DEEPER THAN HOSPITALS</Eyebrow>
      <Title at={8} size={50} width={1100}>Tennessee can't even recruit <span style={{ color: ACCENT }}>family doctors</span> to its rural counties.</Title>
      <div style={{ position: "absolute", top: 420, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: F, fontWeight: 700, fontSize: 260, color: ALARM, lineHeight: 0.9,
          transform: `scale(${interpolate(Math.min(1, slam), [0, 1], [0.6, 1])})`, opacity: Math.min(1, slam) }}>
          ${amt}
        </div>
        <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.14em", fontSize: 32, color: INK, marginTop: 10,
          opacity: interpolate(f, [110, 130], [0, 1], cl) }}>INCENTIVE — JUST TO GET ONE TO SET UP SHOP</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 30, color: MUTE, marginTop: 22,
          opacity: interpolate(f, [150, 175], [0, 1], cl) }}>If it takes that much, the shortage isn't theoretical.</div>
      </div>
      <Frame />
    </Base>
  );
};

// b20 — life expectancy 75.3, 6th from bottom (ranked bar w/ US context)
export const RankBar: React.FC = () => {
  const f = useCurrentFrame();
  const tn = useCountUp(75.3, 40, 60, 1);
  const p = interpolate(f, [40, 100], [0, 1], ease);
  return (
    <Base>
      <Eyebrow at={2}>STATE LIFE EXPECTANCY</Eyebrow>
      <Title at={8} size={56}>Tennessee overall: <span style={{ color: ACCENT }}>{tn}</span> years.</Title>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <line x1={300} y1={760} x2={1620} y2={760} stroke={INK} strokeWidth={2} />
        {/* US avg marker ~78.4 */}
        <g opacity={interpolate(f, [90, 110], [0, 1], cl)}>
          <line x1={interpolate(78.4, [66, 82], [300, 1620])} y1={430} x2={interpolate(78.4, [66, 82], [300, 1620])} y2={760} stroke={MUTE} strokeWidth={2} strokeDasharray="6 8" />
          <text x={interpolate(78.4, [66, 82], [300, 1620]) + 10} y={455} fontFamily={F} fontSize={24} fill={MUTE}>U.S. avg 78.4</text>
        </g>
        <rect x={300} y={560} width={(interpolate(75.3, [66, 82], [0, 1320])) * p} height={110} fill={ALARM} />
        <text x={300} y={540} fontFamily={F} fontWeight={600} fontSize={28} fill={INK}>TENNESSEE</text>
      </svg>
      <div style={{ position: "absolute", left: 300, top: 690, fontFamily: SERIF, fontStyle: "italic", fontSize: 32, color: MUTE,
        opacity: interpolate(f, [120, 145], [0, 1], cl) }}>6th from the bottom nationally — but that number hides everything.</div>
      <Frame />
    </Base>
  );
};

// b21 — Williamson 81.5 vs Cocke high-60s head to head + locators + scenery + "12-YEAR GAP"
export const HeadToHead: React.FC = () => {
  const f = useCurrentFrame();
  const wv = useCountUp(81.5, 60, 60, 1);
  const cv = Math.round(Number(useCountUp(69, 130, 60, 0)));
  const gap = spring({ frame: f - 230, fps: 30, config: { damping: 12, stiffness: 140 } });
  const cols = [
    { good: true,  x: 110,  label: "WILLIAMSON CO. · SUBURBAN NASHVILLE", photo: "FRANKLIN — WILLIAMSON COUNTY", sub: "affluent · excellent medical access", num: wv, suffix: "", fp: TNF.Williamson, src: "tn/williamson.jpg", at: 22 },
    { good: false, x: 1090, label: "COCKE CO. · EASTERN MOUNTAINS",       photo: "NEWPORT — COCKE COUNTY · SMOKIES", sub: "remote · limited access to care", num: "~" + cv, suffix: "", fp: TNF.Cocke, src: "tn/cocke.jpg", at: 30 },
  ];
  return (
    <Base>
      <Eyebrow at={2} left={110} top={64}>SAME STATE · DIFFERENT OUTCOMES</Eyebrow>
      {cols.map((c) => {
        const col = c.good ? GOOD : ALARM;
        const cx = c.x + 360; // column centre
        return (
          <div key={c.label}>
            <div style={{ position: "absolute", left: c.x, top: 150, width: 720, textAlign: "center",
              fontFamily: F, fontWeight: 600, letterSpacing: "0.1em", fontSize: 23, color: col,
              opacity: interpolate(f, [c.at, c.at + 16], [0, 1], cl) }}>{c.label}</div>
            <PhotoSlot x={c.x} y={200} w={720} h={300} at={c.at + 2} src={c.src}
              label={c.photo} sub={c.sub} pan={c.good ? "l" : "r"} />
            <div style={{ position: "absolute", left: c.x, top: 540, width: 720, textAlign: "center",
              fontFamily: F, fontWeight: 700, fontSize: 150, color: col, lineHeight: 1 }}>{c.num}</div>
            <div style={{ position: "absolute", left: c.x, top: 712, width: 720, textAlign: "center",
              fontFamily: SERIF, fontStyle: "italic", fontSize: 28, color: MUTE }}>years life expectancy</div>
            <MiniTN fp={c.fp} color={col} x={cx - 260} y={760} scale={0.28} at={c.at + 10} />
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center",
        opacity: Math.min(1, gap), transform: `scale(${interpolate(Math.min(1, gap), [0, 1], [0.7, 1])})`, zIndex: 5 }}>
        <div style={{ display: "inline-block", background: INK, color: YELLOW, padding: "14px 34px",
          fontFamily: F, fontWeight: 700, letterSpacing: "0.06em", fontSize: 46, boxShadow: "0 16px 40px rgba(0,0,0,0.25)" }}>A 12-YEAR GAP</div>
      </div>
      <Frame />
    </Base>
  );
};

// b22 — driver = access to care (infographic)
export const AccessInfo: React.FC = () => {
  const f = useCurrentFrame();
  const factors = ["How far you are from a hospital", "Enough primary-care doctors", "A cardiologist within driving distance", "Ambulance in 8 minutes — or 45"];
  return (
    <Base>
      <Eyebrow at={2}>WHAT ACTUALLY DRIVES THE GAP</Eyebrow>
      <Title at={8} size={54} width={1100}>Not genetics. Not diet. <span style={{ color: ACCENT }}>Access to care.</span></Title>
      <div style={{ position: "absolute", left: 110, top: 320, width: 1000 }}>
        {factors.map((t, i) => {
          const app = interpolate(f, [40 + i * 22, 60 + i * 22], [0, 1], cl);
          return <div key={i} style={{ opacity: app, transform: `translateX(${(1 - app) * 24}px)`,
            display: "flex", alignItems: "center", gap: 22, marginBottom: 30 }}>
            <div style={{ width: 56, height: 56, borderRadius: 28, background: ACCENT, color: BG, flex: "0 0 auto",
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 700, fontSize: 26 }}>{i + 1}</div>
            <div style={{ fontFamily: SERIF, fontSize: 40, color: INK }}>{t}</div>
          </div>;
        })}
      </div>
      <div style={{ position: "absolute", right: 150, top: 360, width: 560, opacity: interpolate(f, [150, 180], [0, 1], cl),
        fontFamily: SERIF, fontStyle: "italic", fontSize: 34, color: MUTE, lineHeight: 1.4, textAlign: "right" }}>
        Plan for a 20–25 year retirement, and the county you choose can decide how many of those years you actually get.
        <div style={{ fontFamily: F, fontWeight: 700, fontStyle: "normal", fontSize: 30, color: INK, marginTop: 20 }}>That's not drama. That's arithmetic.</div>
      </div>
      <Frame />
    </Base>
  );
};
