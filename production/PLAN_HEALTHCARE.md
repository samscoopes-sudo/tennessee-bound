# Tennessee Bound — Healthcare video · Revised plan (for approval before build)

**Source:** `SCRIPT.md` (authoritative healthcare script). **Voice:** Kokoro **`am_michael`** (older US male).
**Est. runtime:** ~13 min (~1,900 words @ ~145 wpm). **Clip budget:** ~90–110 **importance-weighted** cuts (7–9 s avg, varied; crucial stats get several clips, throwaway lines get one).

## Engine mix (anti-template — rotate; never the same technique in adjacent beats)
| Code | Engine | Used for |
|---|---|---|
| **MAP** | d3 + us-atlas counties-10m (FIPS 47), **built in-container, free, unlimited** | choropleths, county light-ups, locators, drive-time lines, overlays, split maps |
| **EF** | Engineering Failures / HyperFrames | bars, timelines, count-ups, stacked/risk tiers, cause chains, checklist |
| **DOSS** | Vintage Dossier (Vox paper skin) | stat cards, quote/document cards, product card |
| **VOX** | Vox kinetic type / collage | headline slams, highlighter sweeps, stamps, CTA |
| **KB** | Ken Burns on PD stills | scenery (Celina, Plateau, Williamson, Cocke, Smokies, 4-season) |

## Beat → technique → asset (source)
Source key: **[BUILD]** = I make it in-container (free) · **[PD]** = public-domain download, I give URL / you fetch · **[SHOT]** = recent news, **you screenshot** (NOT public domain)

| # | Script beat | Engine · technique | Asset (source) |
|---|---|---|---|
| 1 | CNBC #50 reveal | ART clip + MAP US map, TN flashes #50 | CNBC 2026 article **[SHOT]** · US choropleth **[BUILD]** |
| 2 | "headline traveled fast" | VOX fast headline match-cut montage + highlighter sweep on "worst state" | TN local-news "worst state" headlines **[SHOT]** |
| 3 | hospital-temperature analogy | VOX kinetic type + thermometer/hospital icon motion | **[BUILD]** |
| 4 | "95 counties" | MAP TN county choropleth draws in | **[BUILD]** |
| 5 | not taxes/weather/cost → healthcare | EF icon row: 3 fade out, healthcare pulses | **[BUILD]** |
| 6 | Celina / Clay County | MAP locator zoom TN→Clay + KB scenery | Clay/Celina/Cumberland Plateau **[PD]** |
| 7 | chamber recruited retirees | KB parallax stills | town-square / retirees scenery **[PD]** |
| 8 | **"Then the hospital closed."** | hard cut + silence beat + VOX stamp + ART closure headline | Cumberland River Hospital + closure headline **[SHOT]** |
| 9 | nearest ER 18 mi / 30 min | MAP drive-time: Celina→Livingston line draws, "30 MIN" | **[BUILD]** |
| 10 | Seattle-retiree quote | DOSS quote card, underline+highlight on the quote | quote card **[BUILD]** (styled card of the script's words, *not* a forged article) |
| 11 | 17 closures since 2012 | EF timeline strip builds year by year | **[BUILD]** |
| 12 | TN vs Texas | EF bars (absolute) → flip to **per-capita (TN #1)** — two distinct bar treatments | **[BUILD]** |
| 13 | 21 counties, zero hospitals | MAP 21 counties light up + EF count-up → 21 | **[BUILD]** |
| 14 | stroke/heart/fall | EF ambulance drive-time graphic + clock | **[BUILD]** |
| 15 | Meigs County 97 min | MAP Meigs locator + EF count-up timer → 97:00 (tension) | **[BUILD]** |
| 16 | affordable = desert overlap | MAP two-map overlay / Venn (cheap-land fades onto closures) | **[BUILD]** |
| 17 | reimbursement / recruiting | EF animated cause chain (nodes/arrows) | **[BUILD]** |
| 18 | 12 immediate + 19 at risk | EF stacked bar / risk tiers | **[BUILD]** |
| 19 | $200k incentive | VOX stat slam + money motif | **[BUILD]** |
| 20 | life expectancy 75.3, 6th from bottom | EF ranked bar w/ US context | **[BUILD]** |
| 21 | Williamson 81.5 vs Cocke ~high-60s | EF head-to-head bars + MAP locators + KB scenery, label **"12-YEAR GAP"** | Franklin/Williamson (suburban) + Cocke/Newport/Smokies (mountain) **[PD]** |
| 22 | driver = access to care | EF infographic | **[BUILD]** |
| 23 | 5-STEP COUNTY CHECK | EF numbered checklist 1→5, each with its **source tag** | TN Dept of Health · CHQPR · map · County Health Rankings (UW) · TACIR 2026 **[BUILD]** |
| 24 | "The Town Ledger" CTA | DOSS product card, 6-variable scorecard, lower-third | `tennesseebound.it.com` **[BUILD]** |
| 25 | "fair to Tennessee" | KB warm scenery montage | TN landscape / 4-season **[PD]** |
| 26 | "95 places not one" | MAP county map shimmer | **[BUILD]** |
| 27 | two-county contrast | MAP + KB split-screen (8-min-ER vs mountain-pass) | **[BUILD]** + scenery **[PD]** |
| 28 | CNBC averaged everything | VOX recap mash (reuses prior assets) | **[BUILD]** |
| 29 | like / subscribe / next | VOX CTA cards | **[BUILD]** |

**~19 of 29 beats are 100% in-container [BUILD]** (all maps + all charts + cards) — the d3 county maps alone carry the geography with zero downloads.

## Asset manifest — what you provide
### A) [SHOT] Recent news — you screenshot (NOT public domain; I will NOT fetch or label as PD)
- CNBC 2026 "America's Top States / worst states to live" ranking showing **Tennessee #50** (cnbc.com).
- 2–3 **Tennessee local-news headlines** calling it the "worst state" (WKRN/WSMV/WATE/Tennessean).
- **Cumberland River Hospital (Celina) closure** photo + a closure **headline** (local news / Tennessee Lookout).
→ For each I'll give exact search terms; you grab a clean screenshot.

### B) [PD] Public-domain scenery — I give exact Wikimedia/NPS URLs, you batch-download
- Clay County / Celina / Cumberland Plateau (river bluffs, town square, hardwood forest)
- Williamson County / Franklin (suburban, affluent)
- Cocke County / Newport / Great Smoky Mountains (eastern mountains)
- General Tennessee 4-season scenery
→ delivered via the `fetch_assets` scripts (Python/PowerShell), same one-pass flow.

### C) [BUILD] Everything else — me, in-container (free): all maps, all charts, cards, kinetic type, CTA.

## Honesty / accuracy
- Recent articles are **editorial screenshots you capture** — never presented as PD archive.
- The Seattle-retiree "quote" is rendered as a **styled quote card of the script's words**, not a fake news article.
- **Stats** (CNBC #50, 17 closures, 21 no-hospital counties, Meigs 97 min, 75.3 / Williamson 81.5 / Cocke, 12+19 at-risk, $200k) are rendered **as written in the script**. I can **web-verify the headline figures before they go on screen** if you want — say the word and I'll flag any that don't check out rather than burn a wrong number into the video.

## Open items before build
1. **Confirm continue in THIS session** (engines + Kokoro already set up here).
2. **Voice = `am_michael`** — generate narration + word-align (supersedes the onyx audio).
3. **Style:** keep the **Vox paper palette** from before, or a cleaner editorial look for this data-heavy piece?
4. **Verify stats on screen?** (recommended for the big numbers.)
5. Approve this beat map → I build a **Scene-1 (beats 1–3) sample** first for sign-off before the full ~13-min render.
