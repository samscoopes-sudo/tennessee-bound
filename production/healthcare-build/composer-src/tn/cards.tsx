// Card / type beats — quote, closure stamp, scenery, checklist, product CTA, recap, end CTA.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, LAND, STROKE, INK, MUTE, ALARM, ALARMSTROKE, ACCENT, YELLOW, GOOD, F, SERIF, W, H, cl, ease, Frame, Eyebrow, Title, HL, useBeatFade, PhotoSlot, QRTag } from "./kit";

const Base: React.FC<{ children?: React.ReactNode; border?: boolean }> = ({ children, border = true }) => (
  <AbsoluteFill style={{ background: BG, opacity: useBeatFade() }}>{children}{border && <Frame />}</AbsoluteFill>
);

// b07 — chamber recruited retirees (scenery parallax placeholders)
export const Scenery: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Base>
      <PhotoSlot x={90} y={120} w={860} h={560} at={6} src="tn/celina.jpg" pan="l" label="CELINA TOWN SQUARE" sub="Clay County, Tennessee" />
      <PhotoSlot x={980} y={120} w={420} h={270} at={16} src="tn/plateau.jpg" label="CUMBERLAND PLATEAU — RIVER BLUFFS" />
      <PhotoSlot x={980} y={410} w={420} h={270} at={24} src="tn/forest.jpg" label="HARDWOOD FOREST" />
      <div style={{ position: "absolute", left: 1440, top: 120, width: 390, opacity: interpolate(f, [30, 55], [0, 1], cl) }}>
        <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.16em", fontSize: 22, color: ACCENT }}>THE CHAMBER OF COMMERCE</div>
        <div style={{ fontFamily: SERIF, fontSize: 34, color: INK, lineHeight: 1.3, marginTop: 14 }}>
          formed a committee just to recruit retirees. Weekend getaways. "Come visit — imagine yourself here."
        </div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 28, color: MUTE, marginTop: 20,
          opacity: interpolate(f, [70, 95], [0, 1], cl) }}>And it was working. People were moving in.</div>
      </div>
    </Base>
  );
};

// b08 — "Then the hospital closed." stamp + silence beat
export const Stamp: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f - 6, fps, config: { damping: 9, stiffness: 120 } });
  const line = interpolate(f, [26, 46], [0, 1], ease);
  return (
    <Base border={false}>
      <AbsoluteFill style={{ background: INK }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", transform: `scale(${interpolate(Math.min(1, s), [0, 1], [1.4, 1])}) rotate(-3deg)`,
          opacity: Math.min(1, s) }}>
          <div style={{ fontFamily: F, fontWeight: 700, fontSize: 96, color: "#F4F1EA", letterSpacing: "0.02em" }}>
            Then the hospital<br />closed.
          </div>
          <div style={{ height: 8, background: ALARM, width: `${line * 100}%`, margin: "26px auto 0", maxWidth: 760 }} />
        </div>
      </div>
      <div style={{ position: "absolute", inset: 40, border: "1px solid rgba(244,241,234,0.18)", pointerEvents: "none" }} />
    </Base>
  );
};

// b10 — Seattle retiree quote card (styled words of the script, NOT a forged article)
export const Quote: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [10, 30], [30, 0], ease), op = interpolate(f, [10, 30], [0, 1], cl);
  return (
    <Base>
      <Eyebrow at={2}>A RETIREE ON THE RECRUITMENT COMMITTEE · RELOCATED FROM SEATTLE</Eyebrow>
      <div style={{ position: "absolute", left: 160, top: 300, width: 1600, opacity: op, transform: `translateY(${up}px)` }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 84, color: ACCENT, lineHeight: 1 }}>"</div>
        <div style={{ fontFamily: SERIF, fontSize: 56, color: INK, lineHeight: 1.3, marginTop: -30 }}>
          She said she couldn't, in good conscience, advise a senior with
          health problems to <HL at={70} dur={20}>come join her there.</HL>
        </div>
        <div style={{ marginTop: 40, fontFamily: F, fontWeight: 600, letterSpacing: "0.1em", fontSize: 26, color: MUTE,
          opacity: interpolate(f, [100, 125], [0, 1], cl) }}>
          — when a reporter asked if she'd still recommend Celina to seniors
        </div>
      </div>
      <div style={{ position: "absolute", left: 160, bottom: 120, width: 1500, fontFamily: SERIF, fontStyle: "italic", fontSize: 30,
        color: MUTE, opacity: interpolate(f, [150, 180], [0, 1], cl) }}>
        She moved here, loved it enough to promote it — then watched the one thing that made it work disappear overnight.
      </div>
    </Base>
  );
};

// b23 — 5-step county healthcare check (timed to the spoken steps)
const STEPS = [
  { at: 278,  t: "Does the county have a hospital at all?", src: "TN Department of Health — published list" },
  { at: 1029, t: "If it does — is that hospital on the at-risk list?", src: "Center for Healthcare Quality & Payment Reform" },
  { at: 1768, t: "Check drive time to the nearest ER — not distance.", src: "Any maps app · 25–30 min is the line" },
  { at: 2619, t: "Check primary-care access (doctors per resident).", src: "County Health Rankings · Univ. of Wisconsin" },
  { at: 3647, t: "Check the ambulance service and response times.", src: "TACIR ambulance report · 2026" },
];
export const Checklist: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Base>
      <Eyebrow at={2}>EVALUATE ANY TENNESSEE COUNTY · 5 STEPS</Eyebrow>
      <Title at={8} size={56}>The check most people <span style={{ color: ACCENT }}>never do</span>.</Title>
      <div style={{ position: "absolute", left: 110, top: 270, right: 110 }}>
        {STEPS.map((s, i) => {
          const app = interpolate(f, [s.at, s.at + 18], [0, 1], cl);
          const x = interpolate(f, [s.at, s.at + 22], [40, 0], ease);
          const done = f > (STEPS[i + 1]?.at ?? 1e9) - 20;
          return (
            <div key={i} style={{ opacity: Math.max(0.28, app) * (app > 0 ? 1 : 0), transform: `translateX(${x}px)`,
              display: "flex", gap: 26, alignItems: "flex-start", marginBottom: 34 }}>
              <div style={{ width: 72, height: 72, flex: "0 0 auto", borderRadius: 10, background: done ? GOOD : ACCENT, color: BG,
                display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 700, fontSize: 34 }}>
                {done ? "✓" : i + 1}
              </div>
              <div>
                <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 46, color: INK, lineHeight: 1.1 }}>{s.t}</div>
                <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.08em", fontSize: 22, color: MUTE, marginTop: 8 }}>
                  <span style={{ background: YELLOW, color: INK, padding: "2px 8px" }}>SOURCE</span>&nbsp;&nbsp;{s.src}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 110, bottom: 90, width: 1400, fontFamily: SERIF, fontStyle: "italic", fontSize: 34,
        color: INK, opacity: interpolate(f, [4300, 4360], [0, 1], cl) }}>
        Narrowed to two or three counties? This whole check takes less than an afternoon.
      </div>
    </Base>
  );
};

// b24 — The Town Ledger product card CTA
export const ProductCard: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const card = spring({ frame: f - 14, fps, config: { damping: 14, stiffness: 120 } });
  const vars = ["Healthcare access", "Population trends", "Employer base", "Aging-in-place infrastructure", "Natural-hazard exposure", "Tax overlay"];
  return (
    <Base>
      <Eyebrow at={2}>VOLUME TWO OF THE GUIDE SERIES</Eyebrow>
      <div style={{ position: "absolute", left: 110, top: 220, width: 760, opacity: Math.min(1, card),
        transform: `translateY(${(1 - Math.min(1, card)) * 30}px)`,
        background: "#FBF9F3", border: `1px solid ${STROKE}`, boxShadow: "0 30px 60px rgba(60,45,25,0.18)", padding: "40px 44px" }}>
        <div style={{ fontFamily: F, fontWeight: 700, letterSpacing: "0.04em", fontSize: 54, color: INK }}>The Town Ledger</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 30, color: MUTE, marginTop: 8 }}>A six-variable scorecard for any Tennessee county.</div>
        <div style={{ height: 1, background: STROKE, margin: "26px 0" }} />
        {vars.map((v, i) => (
          <div key={v} style={{ opacity: interpolate(f, [40 + i * 8, 56 + i * 8], [0, 1], cl),
            fontFamily: F, fontWeight: 600, fontSize: 28, color: i === 0 ? ACCENT : INK, display: "flex", gap: 14, marginBottom: 12 }}>
            <span style={{ color: i === 0 ? ACCENT : GOOD }}>{i === 0 ? "✚" : "✓"}</span>{v}{i === 0 && " — the one this video is about"}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 150, top: 300, width: 640 }}>
        {["4 fully-worked county examples", "2 that look great — but score poorly", "A blank worksheet for your own list"].map((t, i) => (
          <div key={i} style={{ opacity: interpolate(f, [90 + i * 16, 110 + i * 16], [0, 1], cl),
            fontFamily: SERIF, fontSize: 36, color: INK, marginBottom: 26, display: "flex", gap: 14 }}>
            <span style={{ color: ACCENT }}>→</span>{t}
          </div>
        ))}
        <div style={{ marginTop: 40, display: "flex", gap: 30, alignItems: "flex-end", opacity: interpolate(f, [160, 185], [0, 1], cl) }}>
          <div>
            <div style={{ display: "inline-block", background: INK, color: BG, padding: "16px 30px", fontFamily: F, fontWeight: 700,
              letterSpacing: "0.06em", fontSize: 34 }}>tennesseebound.it.com</div>
            <div style={{ fontFamily: F, fontWeight: 600, fontSize: 22, color: MUTE, marginTop: 12, letterSpacing: "0.08em" }}>LINK IN THE DESCRIPTION</div>
          </div>
          <QRTag size={150} at={170} />
        </div>
      </div>
    </Base>
  );
};

// b25 — "fair to Tennessee" warm scenery montage
export const SceneryWarm: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Base>
      <PhotoSlot x={90} y={120} w={560} h={760} at={6} src="tn/fourseason.jpg" label="FOUR-SEASON SCENERY" sub="the right part of Tennessee" />
      <PhotoSlot x={680} y={120} w={560} h={370} at={14} src="tn/farmland.jpg" label="ROLLING FARMLAND" />
      <PhotoSlot x={680} y={510} w={560} h={370} at={22} src="tn/mainstreet.jpg" label="SMALL-TOWN MAIN STREET" />
      <div style={{ position: "absolute", left: 1290, top: 150, width: 540, opacity: interpolate(f, [30, 55], [0, 1], cl) }}>
        <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.16em", fontSize: 22, color: GOOD }}>TO BE FAIR TO TENNESSEE</div>
        <div style={{ fontFamily: SERIF, fontSize: 40, color: INK, lineHeight: 1.3, marginTop: 16 }}>
          Land in the <b>right part</b> and your retirement dollars go further here than almost anywhere in the country.
        </div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 30, color: MUTE, marginTop: 22,
          opacity: interpolate(f, [80, 110], [0, 1], cl) }}>
          No income tax. Manageable property taxes. Affordable housing. Four real seasons.
        </div>
      </div>
    </Base>
  );
};

// b28 — CNBC averaged everything together (recap)
export const Recap: React.FC = () => {
  const f = useCurrentFrame();
  const chips = ["WILLIAMSON", "COCKE", "CLAY", "+ 92 MORE"];
  const squash = interpolate(f, [120, 170], [0, 1], ease);
  return (
    <Base>
      <Eyebrow at={2}>HOW YOU GET A HEADLINE</Eyebrow>
      <Title at={8} size={56} width={1200}>That ranking <span style={{ color: ACCENT }}>averaged everything</span> together.</Title>
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, display: "flex", gap: 24, justifyContent: "center" }}>
        {chips.map((c, i) => (
          <div key={c} style={{ opacity: interpolate(f, [30 + i * 12, 48 + i * 12], [0, 1], cl),
            transform: `translateX(${squash * (i - 1.5) * -120}px)`,
            background: "#EFEADC", border: `2px solid ${STROKE}`, padding: "22px 30px",
            fontFamily: F, fontWeight: 700, fontSize: 34, color: INK }}>{c}</div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", opacity: squash }}>
        <div style={{ fontFamily: F, fontWeight: 700, fontSize: 40, color: ALARM }}>↓ mashed into one score ↓</div>
      </div>
      <div style={{ position: "absolute", top: 660, left: 0, right: 0, textAlign: "center",
        opacity: interpolate(f, [180, 210], [0, 1], cl) }}>
        <div style={{ display: "inline-block", background: INK, color: BG, padding: "18px 40px", fontFamily: F, fontWeight: 700, fontSize: 60 }}>#50</div>
        <div style={{ fontFamily: SERIF, fontSize: 44, color: INK, marginTop: 36, maxWidth: 1200, margin: "36px auto 0" }}>
          Your decision isn't about Tennessee.<br />It's about <HL at={240} dur={18}>which part of Tennessee.</HL>
        </div>
      </div>
    </Base>
  );
};

// b29 — like / subscribe / next CTA
const CTA_CARDS = [
  { at: 0,    k: "LIKE",      t: "Hit like — it pushes this to others running their numbers right now.", icon: "👍" },
  { at: 602,  k: "SUBSCRIBE", t: "Subscribe — the next video runs the full six-variable scorecard, free, in ~90 minutes.", icon: "🔔" },
  { at: 1141, k: "THE TOWN LEDGER", t: "Already deep in it? The full framework + worked examples + blank worksheet.", icon: "📘" },
];
export const CTA: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <Base>
      <Eyebrow at={2}>BEFORE YOU GO</Eyebrow>
      <div style={{ position: "absolute", left: 110, top: 180, right: 110 }}>
        {CTA_CARDS.map((c, i) => {
          const app = spring({ frame: f - c.at, fps, config: { damping: 13, stiffness: 150 } });
          if (f < c.at) return null;
          return (
            <div key={i} style={{ opacity: Math.min(1, app), transform: `translateY(${(1 - Math.min(1, app)) * 30}px)`,
              display: "flex", gap: 26, alignItems: "center", marginBottom: 30, background: "#FBF9F3",
              border: `1px solid ${STROKE}`, borderLeft: `6px solid ${ACCENT}`, padding: "26px 32px" }}>
              <div style={{ fontSize: 56 }}>{c.icon}</div>
              <div>
                <div style={{ fontFamily: F, fontWeight: 700, letterSpacing: "0.06em", fontSize: 32, color: ACCENT }}>{c.k}</div>
                <div style={{ fontFamily: SERIF, fontSize: 34, color: INK, marginTop: 6 }}>{c.t}</div>
              </div>
            </div>
          );
        })}
      </div>
      {/* closing line */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, textAlign: "center",
        opacity: interpolate(f, [1638, 1700], [0, 1], cl) }}>
        <div style={{ fontFamily: SERIF, fontSize: 48, color: INK, lineHeight: 1.3, maxWidth: 1400, margin: "0 auto" }}>
          The job of a headline is to get attention.<br /><b>Your job is to get <HL at={1760} dur={18}>specific.</HL></b>
        </div>
        <div style={{ fontFamily: F, fontWeight: 600, letterSpacing: "0.12em", fontSize: 28, color: MUTE, marginTop: 30,
          opacity: interpolate(f, [2442, 2500], [0, 1], cl) }}>
          YOU'RE DOING IT RIGHT NOW. KEEP GOING. — tennesseebound.it.com
        </div>
      </div>
    </Base>
  );
};
