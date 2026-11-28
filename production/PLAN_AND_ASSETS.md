# Tennessee Bound — "7 Mistakes" Retirement Doc
## Revised Style Plan + Full Asset Manifest (for approval before build)

**Format:** 16:9, 1920×1080, 30 fps · **Runtime:** ~16–18 min (~2,450 words @ ~140 wpm)
**Editorial density:** ~120–135 cuts, **avg 7–8 s**, **varied** (hero shots hold longest, cutaways shortest; min motion on every clip) · ~1 strong archival image per ~10 s → **~75–95 archival stills/clips** + graphic beats
**Voice:** **Kokoro `am_onyx`** — CONFIRMED (older white US male, deepest/gravelliest). `am_michael` fallback only if a specific line misreads.
**Pacing guardrail (anti-slideshow):** track live clip count + a shot-length histogram; enforce hold-time variance (no run of similar-length static holds), ≥1 active technique per clip, ≤4 transition types, no two adjacent cuts sharing subject AND scale.
**Constraints:** free/local only · no live per-frame `scale()` on text/full frames (glitch-free) · real footage via your machine (container blocked for Wikimedia/LoC/NARA)

---

## 1) Engine mix (signature looks + coherence layer)

| Engine | Role |
|---|---|
| **Vintage Dossier** (Remotion doc) | Narrative spine: real-footage Ken Burns, lower-thirds, document beats |
| **Engineering Failures Studio** (GSAP/HyperFrames) | Hard-number infographics (stacks, counters, line climbs) |
| **Vox** paper-collage | Map beats + kinetic-type / collage escalations |
| **OpenMontage** (folded in, not replacing) | `Explainer` Remotion data components (`ComparisonCard`/`BarChart`/`LineChart`/`StatCard`/`Callout`/`ProgressBar`), `CollageBurst`, the **`premium-minimalist` playbook** as the unifying grade/type discipline (warmed to East-TN earth tones), and its `documentary-montage` edit rules as anti-template guardrails. Piper voices for the audition. |

**Coherence rule (from OpenMontage `documentary-montage`):** transition vocabulary ≤ 4 values; no two adjacent cuts share subject **and** scale; hero slots hold longest; every cut has a reason.

---

## 2) Motion-technique palette (rotate through — never the same primary back-to-back)

| # | Technique | Glitch-safe note |
|---|---|---|
| T1 | Ken Burns **push-in** on stills | pre-rasterized zoom layer |
| T2 | Ken Burns **pull-out / pan** | pre-rasterized |
| T3 | **Multi-layer parallax** (fg/mid/bg) | per-layer translate only |
| T4 | **Animated map draw-on / fill / isochrone rings** | SVG stroke/fill, no full-frame scale |
| T5 | **Kinetic type / word-slam** | discrete transforms on rasterized text |
| T6 | **Highlighter + underline sweep** on article/document | mask-width tween |
| T7 | **Cut-out collage entrance** (drop/swing/slide/stamp/rise) | discrete spring on layers |
| T8 | **Infographic build-on** — animated bars / line-climb | value tween, integer labels |
| T9 | **Count-up number** (StatCard) | integer frame steps |
| T10 | **Donut / progress / meter** build | arc/width tween |
| T11 | **Timeline / sequential reveal** | staggered opacity |
| T12 | **Masked / wipe reveal** (shape or gradient) | mask animation |
| T13 | **Match-cut** (subject/shape continuity) | edit-level |
| T14 | **Subtle speed-ramp** on one clip | time-remap, single layer |
| T15 | **Glitch-free 3D card tilt / flip** | CSS transform on pre-rasterized card |
| T16 | **Lower-third / section-label** animate-in | slide + fade |
| T17 | **Archival-photo slow scrub** (drift across a wide still) | pre-rasterized pan |

---

## 3) Scene-by-scene plan (techniques labeled · asset slots)

> Primary technique in **bold**; adjacent scenes never share the bold primary.

### S1 · Cold Open — "a number that should bother you" (~0:00–1:15) · *Vintage Dossier*
- **T1** push-in on dark valley + **T9** count-up (the stat) + T16 lower-third. Low rumble.
- Assets: `S1-01` dusk East-TN ridge/valley (dark grade) · `S1-02` empty rural road · `S1-03` "SOLD" sign on a rural lot · `S1-04` moving boxes in an empty room.

### S2 · The Quiet Ones — easy vs hard questions (~1:15–2:45) · *Vox collage*
- **T7** cut-out collage entrances (slide/stamp) + T5 kinetic type. Paper-slide SFX.
- Assets: `S2-01` real-estate listing sheet (styled card) · `S2-02` laptop w/ listings · `S2-03` spreadsheet printout · `S2-04` "best places to retire" magazine cover (styled) · `S2-05` coffee-shop main-street still.

### S3 · "Not a brochure" thesis (~2:45–3:20) · *Vintage Dossier*
- **T12** masked wipe reveal + T2 slow pull + T5 title. Tonal reset.
- Assets: `S3-01` glossy brochure vs plain map (two props) · `S3-02` weathered TN county road sign.

### S4 · Mistake 1 — Town before County (~3:20–5:10) · *Vox map → OpenMontage ComparisonCard*
- **T4** map draw-on (town pin → county outline) + **T18/ComparisonCard** two-house build + T3 parallax on town photo.
- Assets: `S4-01` charming small-town main street (Jonesborough) · `S4-02` county courthouse · `S4-03`/`S4-04` two pleasant houses (A & B) · map: `MAP-base` TN counties + `MAP-hi-<county>` highlight.

### S5 · Mistake 2 — No income tax ≠ low taxes (~5:10–7:10) · *Engineering Failures + doc*
- **T8** animated stacked bar (7% + 2.25–2.75% → 9.5%+) + T9 count-up ($2,900/yr ticker) + **T6** highlighter (2021 Hall-tax repeal fact card).
- Assets: `S5-01` TN State Capitol · `S5-02` gas pump · `S5-03` grocery checkout · `S5-04` hardware-store aisle · `S5-05` receipt macro · DOC `S5-DOC1` Hall-tax repeal fact card (typeset).

### S6 · Like CTA (~7:10–7:30) · *Vox kinetic type*
- **T5** kinetic type burst (warm accent) + **T15** 3D tilt on thumb card. Tap SFX.
- Assets: `S6-01` thumbs-up icon (vector) · warm-accent bg plate.

### S7 · Mistake 3 — Year-one budget trap (~7:30–9:00) · *Engineering Failures (line)*
- **T8-line** LineChart build (flat rate vs rising value) + T9 count-up (assessed value) + T13 match-cut in. `bill = rate × value` equation assembles.
- Assets: `S7-01` reappraisal/assessment notice (styled doc) · `S7-02` neighborhood of new builds · `S7-03` "for sale → sold" street.

### S8 · Mistake 4 — Tax freeze + Tax Ledger (~9:00–11:30) · *Vox map + doc* — HERO
- **T6** highlighter/underline on ledger ("must apply," income limit, deadline) + T4-fill 95-county light-up map + **T17** archival scrub + T16 product card.
- Assets: `S8-01` senior couple at kitchen table w/ paperwork · `S8-02` county clerk/assessor office exterior · `S8-03` calendar w/ deadline circled · DOC `S8-DOC1` Tax-Ledger page (county/limit/deadline) · DOC `S8-DOC2` veteran-exemption card · map: `MAP-base` + per-county fills · product card: Tax Ledger + `tennesseebound.it.com`.

### S9 · Mistake 5 — East TN summers (~11:30–13:00) · *Vintage Dossier (+meter)*
- **T2** Ken Burns pan + **T3** parallax fog layers + T14 speed-ramp (pollen) + T10 humidity meter. Cicada ambience.
- Assets: `S9-01` valley fog layers (Smokies) · `S9-02` summer-haze ridge · `S9-03` pollen-yellow car hood · `S9-04` pollen haze over trees · `S9-05` October color (contrast) · `S9-06` person wiping fogged glasses.

### S10 · Mistake 6 — Healthcare deserts (~13:00–14:40) · *Vox map (isochrone)*
- **T4-rings** drive-time isochrone map + T11 odometer/2-hr round-trip + T13 match-cut. Cooler, sparser.
- Assets: `S10-01` regional hospital exterior · `S10-02` rural clinic/closed clinic · `S10-03` ambulance on mountain road · `S10-04` empty two-lane in winter · map: hospital pins + 30/60-min rings.

### S11 · Mistake 7 — Being welcomed in (~14:40–16:10) · *Vintage Dossier (archival)*
- **T17** archival photo slow scrub (FSA community life) + T1 gentle Ken Burns + T11 "time to belong" timeline. Warmest grade.
- Assets: `S11-01` church potluck / congregation · `S11-02` garden club / community garden · `S11-03` volunteer fire dept · `S11-04` quilting group · `S11-05` front-porch neighbors (FSA archival).

### S12 · Synthesis — headline vs detail (~16:10–17:20) · *OpenMontage card flips*
- **T15** 3D card flip (HEADLINE ↔ DETAIL ×4) + T7 stack rise (7 mistakes) + T5 type.
- Assets: reuses S1–S11 hero stills as thumbnails; 7-item numbered stack (vector).

### S13 · Outro CTA (~17:20–18:30) · *Vintage Dossier end card*
- **T16** lower-thirds/end-card + T7 product-card rise + T5 type. like/subscribe, Tax Ledger + Town Ledger, `tennesseebound.it.com`, next-video box.
- Assets: `S13-01` warm closing ridge at golden hour · product cards (vector).

**Technique rotation check (bold primaries):** T1→T7→T12→T4→T8→T5→T8line→T6→T2/T3→T4rings→T17→T15→T16 — no adjacent repeats; 13+ distinct techniques across the cut. ✅

---

## 4) FULL ASSET MANIFEST (one-pass download)

**Legend:** `[EXACT]` = verified/deterministic direct URL · `[PICK]` = guaranteed-resolve curated page — open it and grab the best **PD / CC-BY** frame, then download with the same command pattern. *(Container is blocked for these hosts, so `[PICK]` slots are selected by you on your machine; I can convert any `[PICK]` to `[EXACT]` on request or during build via your browser.)*

**Download folder convention:** save everything under `footage/` using the **target filename** given.

### 4·0) Footage delivery workflow (container is blocked; you download)
1. I give you **copy-paste download commands** (below) → you run them on your PC; files land in one local folder using the exact target filenames.
2. You expose that folder via **Remote Control** (Claude desktop app → Settings → Claude Code → Remote Control).
3. I **attach to that folder** and pull the frames into the in-container `footage/` for the Remotion render (render stays in this container, which has the pinned Chromium + engines). I'll convert any `[PICK]` to an exact file at that point by eye.

### 4a) Download command patterns
```bash
# Wikimedia Commons (works for any exact File: name; spaces -> %20 or _)
curl -L -o footage/<TARGET> "https://commons.wikimedia.org/wiki/Special:FilePath/<EXACT_FILE_NAME>"

# Library of Congress item: open the item URL, use the on-page "Download" menu
#   -> pick the largest JPEG/TIFF. (loc.gov/item/<id>/)
# NARA (National Archives): most East-TN TVA/Hine photos are mirrored on Commons -> use Special:FilePath.
# Chronicling America page: open .../lccn/<lccn>/<date>/ed-1/seq-1/ -> "Download" (JP2/PDF/text).
```

### 4b) Maps — `[EXACT]`, fully deterministic (David Benbennick county-highlight series = public domain)
- Base outline: `[PICK]` Commons **Category:Maps of counties of Tennessee** → https://commons.wikimedia.org/wiki/Category:Maps_of_counties_of_Tennessee (grab `Blank map subdivisions Tennessee.svg` or `Tennessee blank counties map.png`).
- Any county highlight (swap `<County>`), **95 available**:
```bash
curl -L -o footage/MAP-hi-Sevier.svg  "https://commons.wikimedia.org/wiki/Special:FilePath/Map%20of%20Tennessee%20highlighting%20Sevier%20County.svg"
curl -L -o footage/MAP-hi-Greene.svg  "https://commons.wikimedia.org/wiki/Special:FilePath/Map%20of%20Tennessee%20highlighting%20Greene%20County.svg"
curl -L -o footage/MAP-hi-Washington.svg "https://commons.wikimedia.org/wiki/Special:FilePath/Map%20of%20Tennessee%20highlighting%20Washington%20County.svg"
# …same pattern for Knox, Blount, Loudon, Hamblen, Hawkins, Cocke, Jefferson, Carter, Unicoi, Sullivan, Monroe, etc.
```

### 4c) Government / tax — Capitol `[EXACT]`
```bash
# Tennessee State Capitol, CC BY 2.0 (attribution required), 6000x4000:
curl -L -o footage/S5-01_tn_capitol.jpg "https://commons.wikimedia.org/wiki/Special:FilePath/Tennessee%20State%20Capitol%20-%20Nashville%20Tn%20(46595212294).jpg"
```
- County courthouses `[PICK]`: Commons **Category:Courthouses in Tennessee** → https://commons.wikimedia.org/wiki/Category:Courthouses_in_Tennessee (plus per-county categories, e.g. `Category:Greene County Courthouse (Tennessee)`).

### 4d) East-TN towns / main streets — `[PICK]` (open category, grab PD/CC-BY)
- Jonesborough: https://commons.wikimedia.org/wiki/Category:Jonesborough,_Tennessee  *(candidate file: `Jonesborough-chris-taylor1.jpg` — confirm license on page)*
- Greeneville: https://commons.wikimedia.org/wiki/Category:Greeneville,_Tennessee
- Rogersville: https://commons.wikimedia.org/wiki/Category:Rogersville,_Tennessee
- Dandridge: https://commons.wikimedia.org/wiki/Category:Dandridge,_Tennessee
- Elizabethton: https://commons.wikimedia.org/wiki/Category:Elizabethton,_Tennessee
→ slots `S1-02/03`, `S2-05`, `S4-01/02`, `S7-02/03`.

### 4e) Smoky Mountains / valleys / seasons — `[PICK]`
- Park (fog, ridges, seasons): https://commons.wikimedia.org/wiki/Category:Great_Smoky_Mountains_National_Park
- Cades Cove: https://commons.wikimedia.org/wiki/Category:Cades_Cove
- NPS image library (PD): https://www.nps.gov/media/photo/gallery.htm?id=... (search "Great Smoky Mountains")
→ slots `S1-01`, `S9-01..05`, `S13-01`.
- Pollen close-ups (`S9-03/04`): https://commons.wikimedia.org/wiki/Category:Pollen (plus Commons search "pine pollen car").

### 4f) Archival East-TN life (FSA/OWI + TVA/Hine) — PD, hero scrubs
- **LoC FSA/OWI, Tennessee** (public domain) `[PICK]`: https://www.loc.gov/collections/fsa-owi-black-and-white-negatives/?fa=location:tennessee
  - Verified exemplar `[EXACT-item]`: Marion Post Wolcott, *Planting corn along a river, NE Tennessee* (1940), `LC-USF34-053670-D` → search that call number on loc.gov, use Download menu.
- **NARA TVA / Lewis Hine (1933), East TN** — mirrored on Commons `[EXACT]`:
```bash
curl -L -o footage/S11-05_norris_workers.jpg "https://commons.wikimedia.org/wiki/Special:FilePath/%22A%20group%20of%20several%20hundred%20workers%20at%20Norris%20Dam%20construction%20camp%20site%20during%20noon%20hour.%22%20-%20NARA%20-%20532734.jpg"
```
  - More in Commons **Category:Lewis Hine's photographs for the Tennessee Valley Authority** (NARA IDs 532700/532716/532717…).
→ slots `S11-01..05`, plus archival texture anywhere.

### 4g) Healthcare — `[PICK]`
- Hospitals in TN: https://commons.wikimedia.org/wiki/Category:Hospitals_in_Tennessee
- Rural clinic / ambulance: Commons search "rural clinic Tennessee", "ambulance Tennessee" → `S10-01..03`.

### 4h) Newspaper / document beats (highlighter + underline) — Chronicling America `[PICK]`
- TN advanced search (PD, 1789–1963): https://chroniclingamerica.loc.gov/search/pages/results/?state=Tennessee&dateFilterType=yearRange&andtext=
- TN titles (pick a masthead): The Knoxville Journal / Johnson City Staff / Chattanooga News etc. (LoC title records `sn85033371`, `sn83025747`, `sn89058249` …).
- **Honesty note:** modern tax facts (2021 Hall-tax repeal, freeze income limits, deadlines) are rendered as **clean typeset fact/ledger cards** with the highlight/underline sweep — *not* forged mastheads. Real Chronicling-America clippings are used only for **historic flavor** (era texture), never to assert a present-day claim. → DOC slots `S5-DOC1`, `S8-DOC1/2`, `S7-01`.

---

## 5) QA & honesty guardrails
- **Anti-glitch:** every push/zoom is a pre-rasterized Ken-Burns layer or discrete integer-step keyframe; count-ups advance in whole frames. Before delivery: `ffmpeg` frame-diff / SSIM spike scan on a sample render to prove no shimmer.
- **Licensing:** prefer PD; for CC-BY (e.g., the Capitol) keep an attribution credits card. Each `[PICK]` must be confirmed PD/CC-BY on its file page before use.
- **Not replacing your arsenal:** OpenMontage contributes data components, the coherence playbook, edit rules, and a voice option — Vintage Dossier / Vox / Engineering Failures remain the section signatures.

## 6) Open items before build
1. Voice: fire the audition now? (`am_onyx` / `am_michael` / `am_eric` + Piper `ryan` on the cold-open lines.)
2. Confirm products to card: **Tax Ledger + Town Ledger**, URL `tennesseebound.it.com`.
3. Music bed: CC0 / locally-generated ambient / you supply?
4. OK to proceed converting `[PICK]` slots to exact files during build (via your browser) as we lock each scene?
