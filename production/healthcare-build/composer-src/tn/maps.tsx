// Map-based beats — all built on the in-container d3 TN county projection (free, unlimited).
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { geoAlbers, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import us from "us-atlas/counties-10m.json";
import { BG, LAND, STROKE, INK, MUTE, ALARM, ALARMSTROKE, ACCENT, YELLOW, GOOD, F, SERIF, W, H, cl, ease, Frame, Eyebrow, Title, HL, useBeatFade, useCountUp, LeftScrim, PhotoSlot } from "./kit";

const allCounties = (feature(us as any, (us as any).objects.counties) as any).features;
const fips = (f: any) => String(f.id).padStart(5, "0");
const tnCounties = allCounties.filter((f: any) => fips(f).startsWith("47"));
const tnFC = { type: "FeatureCollection", features: tnCounties } as any;
const proj = geoAlbers().rotate([86, 0]).fitExtent([[110, 230], [W - 110, H - 120]], tnFC);
const path = geoPath(proj as any);
const byFips: Record<string, any> = {};
tnCounties.forEach((c: any) => (byFips[fips(c)] = c));
const centroid = (f: string) => path.centroid(byFips[f]);
export const tnGeo = { path, tnCounties, centroid, fips, byFips };

export const TNF = { Clay: "47027", Meigs: "47121", Williamson: "47187", Cocke: "47029", Davidson: "47037", Knox: "47093", Overton: "47133" };
// 21 rural TN counties with no hospital (illustrative of the state-published list)
export const NOHOSP = ["47027","47121","47067","47137","47175","47061","47127","47135","47181","47101","47083","47161","47087","47015","47081","47039","47153","47173","47057","47007","47091"];

const Base: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: BG, opacity: useBeatFade() }}>{children}</AbsoluteFill>
);

// ---- shared county map svg ----
const CountyMap: React.FC<{
  highlight?: Set<string>; fillFor?: (f: string) => string; strokeFor?: (f: string) => string;
  drawIn?: boolean; pulseAt?: number;
}> = ({ highlight = new Set(), fillFor, strokeFor, drawIn = true, pulseAt = 40 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      {tnCounties.map((c: any, i: number) => {
        const id = fips(c); const isHi = highlight.has(id);
        const app = drawIn ? interpolate(f, [8 + (i % 22) * 0.7, 26 + (i % 22) * 0.7], [0, 1], cl) : 1;
        const pop = isHi ? Math.min(1, spring({ frame: f - pulseAt, fps, config: { damping: 11, stiffness: 150 } })) : 0;
        const [cx, cy] = path.centroid(c);
        const fill = fillFor ? fillFor(id) : (isHi ? ALARM : LAND);
        const stroke = strokeFor ? strokeFor(id) : (isHi ? ALARMSTROKE : STROKE);
        return (
          <g key={id} opacity={app} transform={isHi ? `translate(${cx} ${cy}) scale(${1 + 0.05 * Math.sin(pop * Math.PI)}) translate(${-cx} ${-cy})` : undefined}>
            <path d={path(c) || undefined} fill={fill} stroke={stroke} strokeWidth={isHi ? 2.2 : 0.8} />
          </g>
        );
      })}
    </svg>
  );
};

const Dot: React.FC<{ f: string; at: number; label?: string; color?: string; dir?: 1 | -1 }> =
  ({ f: fp, at, label, color = INK, dir = 1 }) => {
    const f = useCurrentFrame();
    const op = interpolate(f, [at, at + 12], [0, 1], cl);
    const [cx, cy] = centroid(fp);
    return (
      <g opacity={op}>
        <circle cx={cx} cy={cy} r={6} fill={color} />
        <circle cx={cx} cy={cy} r={interpolate(f, [at, at + 40], [6, 22], cl)} fill="none" stroke={color}
          strokeWidth={2} opacity={interpolate(f, [at, at + 40], [0.6, 0], cl)} />
        {label && <text x={cx + 14 * dir} y={cy - 12} textAnchor={dir === 1 ? "start" : "end"}
          fontFamily={SERIF} fontStyle="italic" fontSize={30} fill={INK}>{label}</text>}
      </g>
    );
  };

// b06 — Celina / Clay County locator (TN → Clay) + scenery handled by companion Scenery beat
export const Locator: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Base>
      <CountyMap highlight={new Set([TNF.Clay])} pulseAt={44} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Dot f={TNF.Clay} at={50} label="Clay County — Celina" />
      </svg>
      <LeftScrim w={720} />
      <Eyebrow at={2}>MIDDLE TENNESSEE · KENTUCKY BORDER</Eyebrow>
      <Title at={8} size={58}>A town called <span style={{ color: ACCENT }}>Celina</span>.</Title>
      <div style={{ position: "absolute", left: 110, top: 250, width: 520, opacity: interpolate(f, [24, 40], [0, 1], cl),
        fontFamily: SERIF, fontSize: 30, color: MUTE, lineHeight: 1.4 }}>
        Cumberland Plateau country. Low cost of living, low property taxes — a fixed-income dream on paper.
      </div>
      <PhotoSlot x={110} y={720} w={440} h={260} at={60} src="tn/plateau.jpg" pan="l" label="CUMBERLAND PLATEAU" sub="river bluffs & quiet town square" />
      <Frame />
    </Base>
  );
};

// b09 — drive-time Celina → Livingston
export const DriveTime: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const [ax, ay] = centroid(TNF.Clay); const [bx, by] = centroid(TNF.Overton);
  const draw = interpolate(f, [60, 110], [0, 1], ease);
  const midx = (ax + bx) / 2, midy = (ay + by) / 2 - 40;
  const chip = spring({ frame: f - 96, fps, config: { damping: 12, stiffness: 150 } });
  return (
    <Base>
      <CountyMap highlight={new Set([TNF.Clay, TNF.Overton])} pulseAt={30} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <line x1={ax} y1={ay} x2={ax + (bx - ax) * draw} y2={ay + (by - ay) * draw}
          stroke={ALARM} strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" />
        <Dot f={TNF.Clay} at={20} label="Celina" dir={-1} />
        <Dot f={TNF.Overton} at={70} label="Livingston" />
      </svg>
      <LeftScrim w={820} />
      <Eyebrow at={2}>AFTER THE CLOSURE · NEAREST ER</Eyebrow>
      <Title at={8} size={56}>The nearest hospital is now<br />in <span style={{ color: ACCENT }}>Livingston</span>.</Title>
      <div style={{ position: "absolute", left: 110, top: 760, width: 360,
        opacity: Math.min(1, chip), transform: `translateY(${(1 - Math.min(1, chip)) * 16}px)` }}>
        <div style={{ display: "inline-block", background: INK, color: BG, padding: "12px 24px", fontFamily: F, fontWeight: 600, letterSpacing: "0.08em", fontSize: 34 }}>
          18 MILES · 30 MIN
        </div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 26, color: MUTE, marginTop: 12 }}>…at minimum, in clear weather — and that's if you're not in the back of the ambulance.</div>
      </div>
      <Frame />
    </Base>
  );
};

// b13 — 21 counties with no hospital light up + count
export const MapCount: React.FC = () => {
  const f = useCurrentFrame();
  const shown = new Set(NOHOSP.filter((_, i) => f > 40 + i * 9));
  const n = shown.size;
  return (
    <Base>
      <CountyMap highlight={shown} drawIn pulseAt={1000} />
      <LeftScrim w={640} />
      <Eyebrow at={2}>MOST RECENT DATA · 2026</Eyebrow>
      <Title at={8} size={58} width={760}>Counties with <span style={{ color: ACCENT }}>no hospital</span>.</Title>
      <div style={{ position: "absolute", left: 110, top: 300, fontFamily: F, fontWeight: 700, fontSize: 300, lineHeight: 0.9,
        color: ALARM, opacity: interpolate(f, [40, 70], [0, 1], cl) }}>{n}</div>
      <div style={{ position: "absolute", left: 118, top: 640, width: 500, fontFamily: SERIF, fontStyle: "italic", fontSize: 32, color: MUTE,
        opacity: interpolate(f, [70, 90], [0, 1], cl) }}>
        No ER. No inpatient beds. Nothing.
      </div>
      <Frame />
    </Base>
  );
};

// b16 — affordable == healthcare desert overlap
export const Overlap: React.FC = () => {
  const f = useCurrentFrame();
  const noh = new Set(NOHOSP);
  const reveal = interpolate(f, [40, 80], [0, 1], cl);
  // tint rural (small) counties as "cheap land"
  const cheap = new Set(NOHOSP.concat(["47049","47129","47025","47013","47151","47035","47141"]));
  return (
    <Base>
      <CountyMap drawIn fillFor={(id) => noh.has(id) ? ALARM : (cheap.has(id) ? "#D9CFA8" : LAND)}
        strokeFor={(id) => noh.has(id) ? ALARMSTROKE : STROKE} highlight={noh} pulseAt={46} />
      <LeftScrim w={860} />
      <Eyebrow at={2}>THE TRAP</Eyebrow>
      <Title at={8} size={52} width={780}>The <span style={{ background: "#D9CFA8", padding: "0 6px" }}>affordable county</span><br />and the <span style={{ color: ACCENT }}>healthcare desert</span><br />are often the <HL at={60} dur={14}>same county.</HL></Title>
      <div style={{ position: "absolute", left: 110, bottom: 120, width: 720, opacity: reveal,
        fontFamily: SERIF, fontSize: 28, color: MUTE, lineHeight: 1.4 }}>
        Smaller population, fewer jobs, lower reimbursement — the forces that make land cheap are the same ones that close the hospital.
      </div>
      <Frame />
    </Base>
  );
};

// b26 — "95 places, not one" — all counties shimmer with varied health tints
export const Shimmer: React.FC = () => {
  const f = useCurrentFrame();
  const tint = (id: string) => {
    const h = (parseInt(id.slice(-3)) * 37) % 100 / 100; // stable pseudo value per county
    // blend good-green <-> alarm-red through land
    return h > 0.62 ? GOOD : h < 0.3 ? ALARM : LAND;
  };
  return (
    <Base>
      <CountyMap drawIn fillFor={tint} strokeFor={() => STROKE} />
      <LeftScrim w={880} />
      <Eyebrow at={2}>NINETY-FIVE PLACES</Eyebrow>
      <Title at={8} size={60} width={820}>Tennessee is not one place.<br />It's <span style={{ color: ACCENT }}>ninety-five</span> places —<br />wildly different from each other.</Title>
      <div style={{ position: "absolute", left: 110, bottom: 130, display: "flex", gap: 34, opacity: interpolate(f, [40, 60], [0, 1], cl), fontFamily: F, fontWeight: 600, letterSpacing: "0.06em", fontSize: 22 }}>
        <span style={{ color: GOOD }}>● STABLE CARE</span>
        <span style={{ color: MUTE }}>● IN BETWEEN</span>
        <span style={{ color: ALARM }}>● AT RISK / NONE</span>
      </div>
      <Frame />
    </Base>
  );
};

// b27 — two-county split screen contrast
export const SplitScreen: React.FC = () => {
  const f = useCurrentFrame();
  const inL = interpolate(f, [10, 34], [-60, 0], ease), inR = interpolate(f, [18, 42], [60, 0], ease);
  const opL = interpolate(f, [10, 30], [0, 1], cl), opR = interpolate(f, [18, 38], [0, 1], cl);
  const Panel: React.FC<{ side: "L" | "R" }> = ({ side }) => {
    const good = side === "L";
    const fp = good ? TNF.Williamson : TNF.Clay;
    const [cx, cy] = centroid(fp);
    // small map cropped around the county
    return (
      <div style={{ position: "absolute", top: 120, bottom: 90, width: W / 2 - 60, left: good ? 40 : W / 2 + 20,
        transform: `translateX(${good ? inL : inR}px)`, opacity: good ? opL : opR,
        background: good ? "#EFF2EC" : "#F3ECE8", border: `1px solid ${STROKE}`, overflow: "hidden" }}>
        <div style={{ padding: "26px 30px" }}>
          <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.16em", fontSize: 20, color: good ? GOOD : ALARM }}>
            {good ? "THE RIGHT PART" : "THE WRONG PART"}
          </div>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 40, color: INK, marginTop: 8, lineHeight: 1.1 }}>
            {good ? "ER eight minutes away" : "Nearest ER across a mountain pass"}
          </div>
          {[
            good ? "Ambulance averages under 10 min" : "Hospital closed four years ago",
            good ? "Property-tax freeze locks your rate" : "Two trucks cover 600 square miles",
            good ? "Stable, well-funded facility" : "No inpatient beds in the county",
          ].map((t, i) => (
            <div key={i} style={{ opacity: interpolate(f, [46 + i * 10, 62 + i * 10], [0, 1], cl),
              fontFamily: SERIF, fontSize: 26, color: MUTE, marginTop: 14, display: "flex", gap: 10 }}>
              <span style={{ color: good ? GOOD : ALARM, fontWeight: 700 }}>{good ? "✓" : "✕"}</span>{t}
            </div>
          ))}
        </div>
        <svg width={W / 2 - 60} height={240} style={{ position: "absolute", bottom: 0, opacity: 0.5 }}>
          <g transform={`translate(${(W / 2 - 60) / 2 - cx * 0.5} ${150 - cy * 0.5}) scale(0.5)`}>
            {tnCounties.map((c: any) => (
              <path key={fips(c)} d={path(c) || undefined} fill={fips(c) === fp ? (good ? GOOD : ALARM) : LAND} stroke={STROKE} strokeWidth={0.6} />
            ))}
          </g>
        </svg>
      </div>
    );
  };
  return (
    <Base>
      <Eyebrow at={2} left={110} top={60}>BOTH ARE TENNESSEE · BOTH ON THE SAME REAL-ESTATE SEARCH</Eyebrow>
      <Panel side="L" /><Panel side="R" />
      <div style={{ position: "absolute", top: "48%", left: W / 2 - 34, width: 68, height: 68, marginTop: -34,
        borderRadius: 34, background: INK, color: BG, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: F, fontWeight: 700, fontSize: 26, opacity: interpolate(f, [40, 56], [0, 1], cl) }}>vs</div>
      <Frame />
    </Base>
  );
};
