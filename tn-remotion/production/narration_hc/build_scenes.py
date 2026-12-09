#!/usr/bin/env python3
"""Author scenes.json from the VO sentence timings.

Each scene declares `span` = how many consecutive narration sentences it covers,
so scenes tile the timeline exactly and the single VO track stays in sync.
Per-section span totals must equal that section's sentence count (validated).

Visual rules honored:
 - PHOTO slots are TN landmarks/places only (abundant on Wikimedia), each UNIQUE.
 - Crime/health/flood/fire/allergy/traffic shown as DATA or motion graphics (no gore).
 - Standing QR is always on (film.tsx); big QR on CTA cards.
 - Gaps with no good photo are bespoke MGFX matched to the line.
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
FPS = 30
sent = json.load(open(os.path.join(HERE, "sentences.json")))
S = sent["sentences"]
TOTAL = sent["duration"]

# brand colors (cream editorial): accent/alarm red, supportive green, muted grey, highlighter yellow
C = dict(gold="#C0282D", green="#2F6B4F", danger="#C0282D", flag="#C0282D", mute="#5B564C", hl="#FFD400")

# ---- helpers to build scene specs -------------------------------------------
def PHOTO(span, src, cap=None, hi=None, kick=False, zoom=1.08):
    d = {"type": "PHOTO", "span": span, "src": src, "zoom": zoom}
    if cap: d["cap"] = cap
    if hi: d["hi"] = hi
    if kick: d["kick"] = True
    return d
def KIN(span, text, accent=C["gold"], small=None):
    d = {"type": "KINETIC", "span": span, "text": text, "accent": accent}
    if small: d["small"] = small
    return d
def STAT(span, value, label=None, sub=None, prefix="", suffix="", decimals=0, color=C["gold"]):
    return {"type": "STAT", "span": span, "value": value, "label": label, "sub": sub,
            "prefix": prefix, "suffix": suffix, "decimals": decimals, "color": color}
def BARS(span, title, bars, unit=""):
    return {"type": "BARS", "span": span, "title": title, "bars": bars, "unit": unit}
def RATIO(span, title, left, right):
    return {"type": "RATIO", "span": span, "title": title, "left": left, "right": right}
def MAP(span, title=None, highlight=None, highlightColor=C["gold"], pins=None, route=None, note=None):
    return {"type": "MAP", "span": span, "title": title, "highlight": highlight or [],
            "highlightColor": highlightColor, "pins": pins or [], "route": route, "note": note}
def MGFX(span, motif, title=None, sub=None, accent=C["gold"], data=None):
    return {"type": "MGFX", "span": span, "motif": motif, "title": title, "sub": sub,
            "accent": accent, "data": data or {}}
def SECTION(span, n, town, county=None, region=None):
    return {"type": "SECTION", "span": span, "n": n, "town": town, "county": county, "region": region}
def TITLE(span, kicker, title, sub=None):
    return {"type": "TITLE", "span": span, "kicker": kicker, "title": title, "sub": sub}
def QUOTE(span, lines, user="PortlandTransplant", meta="posted in r/retirement"):
    return {"type": "QUOTE", "span": span, "lines": lines, "user": user, "meta": meta}
def LIST(span, title, items, accent=C["green"], cross=False):
    return {"type": "LIST", "span": span, "title": title, "items": items, "accent": accent, "cross": cross}
def CTA(span, headline, ledgers, url="tennesseebound.it.com", note=None):
    return {"type": "CTA", "span": span, "headline": headline, "ledgers": ledgers, "url": url, "note": note}

# -----------------------------------------------------------------------------
PLAN = {
"intro": [
    PHOTO(3, "cookeville_downtown", cap="Cookeville, Tennessee", hi="A quiet trap"),
    MGFX(2, "house", title="She sold the house out west", data={"tag": "SOLD"}),
    MAP(2, title="Putnam County", highlight=["Putnam"], pins=[{"town": "Cookeville", "active": True}], note="bought outright — no mortgage"),
    KIN(2, "No income tax. Debt-free. Every dollar stretched."),
    MGFX(1, "headline", title="Eighteen months later", data={"outlet": "RETIREMENT FORUM", "headline": "I'm still going broke.", "dateline": ""}),
    QUOTE(4, ["The house is paid off.", "I'm still going broke.", "Nobody warned me about the sales tax.", "I drive 40 minutes each way to a doctor booked out until March."]),
    KIN(2, "Same pattern. Different town.", accent=C["danger"]),
    MGFX(2, "money", title="The spreadsheet looked great", data={"caption": "then reality hit"}),
    TITLE(2, "Tennessee Bound", "10 Towns Retirees Regret", "and the one crack in each good deal"),
    MAP(2, title="Ten Towns", pins=[{"town": t, "active": False} for t in ["Memphis","Clarksville","Nashville","Linden","Cookeville","Crossville","Jellico","Morristown","Gatlinburg","Erwin"]]),
    KIN(1, "These aren't bad places."),
    LIST(3, "Tennessee is a great deal", ["No income tax on retirement income","Property taxes among the lowest in the U.S.","Four real seasons","Scenery end to end"], accent=C["green"]),
    KIN(2, "This video is about the one crack in each.", accent=C["gold"]),
    PHOTO(2, "tennessee_state_capitol", cap="State Capitol — Nashville"),
    KIN(1, "Let's get into it."),
],  # = 31

"1. Memphis": [
    SECTION(1, 1, "Memphis", "Shelby", "West Tennessee"),
    PHOTO(2, "memphis_skyline", cap="Memphis", hi="It starts with crime"),
    STAT(2, 2500, label="Memphis violent crime", sub="per 100,000 — highest of any major U.S. city", color=C["danger"]),
    BARS(2, "Violent crime per 100,000", [{"label":"Memphis","value":2500,"color":C["danger"]},{"label":"National average","value":563,"color":C["mute"]}]),
    STAT(2, 344, prefix="+", suffix="%", label="above the national average", color=C["danger"]),
    MGFX(2, "headline", title="This is not normal", data={"outlet":"STATE DESK","headline":"National Guard deployed to Memphis","dateline":"September 2025"}),
    PHOTO(1, "beale_street", cap="Beale Street"),
    MAP(2, title="Shelby County", highlight=["Shelby"], pins=[{"town":"Memphis","active":True}], note="sales tax 9.75% — the state maximum"),
    STAT(2, 9.75, decimals=2, suffix="%", label="Shelby County sales tax", sub="the maximum allowed in Tennessee", color=C["gold"]),
    STAT(2, 3000, prefix="$", label="sales tax per year", sub="on a modest $30,000 retiree budget", color=C["danger"]),
    KIN(2, "Money disappears fast. Safety disappears faster.", accent=C["danger"]),
    PHOTO(2, "mississippi_river_memphis", cap="Mississippi River — Memphis"),
    MGFX(2, "pollen", title="A top-5 worst allergy city", sub="cedar in Feb, pollen into November"),
],  # = 24

"2. Jellico": [
    SECTION(1, 2, "Jellico", "Campbell", "on the Kentucky line"),
    PHOTO(2, "jellico_i75", cap="Jellico — Interstate 75", hi="Right on the state line"),
    MGFX(2, "hospital", title="Jellico Community Hospital", sub="open for decades", data={"flatline": False}),
    MGFX(2, "hospital", title="March 2024 — the doors locked", sub="a critical-access hospital, gone", data={"flatline": True}),
    STAT(2, 300, label="jobs gone overnight", sub="in a town that couldn't lose three", color=C["danger"]),
    MAP(2, title="Campbell County", highlight=["Campbell"], pins=[{"town":"Jellico","active":True},{"town":"LaFollette"}], note="ranks 90th of 95 counties in health"),
    STAT(2, 21, label="Tennessee counties", sub="with zero hospitals — not one", color=C["danger"]),
    MAP(2, title="Hospital deserts", highlight=["Chester","Grundy","Meigs","Polk","Sequatchie"], highlightColor=C["danger"], note="21 counties, no emergency room"),
    STAT(2, 12, label="more rural hospitals", sub="at immediate risk of closing", color=C["danger"]),
    PHOTO(2, "cumberland_mountains", cap="Campbell County highlands", hi="Cheap land, long drives"),
],  # = 19

"3. Gatlinburg / Pigeon Forge": [
    SECTION(1, 3, "Gatlinburg", "Sevier", "Great Smoky Mtns"),
    PHOTO(2, "gatlinburg_parkway", cap="Gatlinburg", hi="They think vacation"),
    RATIO(2, "Who the town is built for", {"n":4000,"label":"year-round residents","color":C["green"]}, {"n":12000000,"label":"visitors a year","color":C["danger"]}),
    MGFX(2, "fire", title="The 2016 wildfire", sub="2,500+ structures lost, 14 lives"),
    STAT(2, 25000, prefix="$", label="home-hardening before you move in", sub="fire-resistant siding, ember vents, defensible space", color=C["danger"]),
    PHOTO(2, "smoky_mountains", cap="Great Smoky Mountains"),
    MGFX(2, "road", title="45 minutes to go three miles", sub="peak-season Parkway traffic"),
    PHOTO(2, "pigeon_forge", cap="Pigeon Forge"),
    STAT(2, 9.75, decimals=2, suffix="%", label="Sevier County sales tax", sub="plus tourist-economy grocery prices", color=C["gold"]),
    KIN(2, "Living in a tourist town is nothing like visiting one."),
],  # = 19

"4. Clarksville": [
    SECTION(1, 4, "Clarksville", "Montgomery", "near Fort Campbell"),
    PHOTO(2, "clarksville_downtown", cap="Clarksville", hi="On paper, a slam dunk"),
    PHOTO(2, "fort_campbell_gate", cap="Fort Campbell"),
    STAT(2, 190000, label="population — and climbing", sub="on pace to pass Chattanooga", color=C["gold"]),
    MGFX(2, "growth", title="Growing faster than its roads", sub="new housing paused in some corridors"),
    MGFX(1, "road", title="Traffic locals compare to Nashville", sub="Wilma Rudolph Blvd"),
    STAT(2, 9.75, decimals=2, suffix="%", label="Montgomery County sales tax", sub="the maximum, again", color=C["gold"]),
    MGFX(2, "flood", title="April 2025 flooding", sub="stormwater built for half this size — state of emergency"),
    MAP(2, title="The I-24 squeeze", highlight=["Montgomery","Davidson"], route=["Clarksville","Nashville"], highlightColor=C["danger"], note="one of the state's most congested corridors"),
    KIN(1, "It was a small town fifteen years ago. Not anymore.", accent=C["danger"]),
],  # = 17

"5. Linden": [
    SECTION(1, 5, "Linden", "Perry", "rural Middle TN"),
    PHOTO(2, "tennessee_river_linden", cap="Perry County", hi="The rural heart"),
    STAT(2, 1000, label="people in town", sub="one of the poorest counties in the state", color=C["gold"]),
    MGFX(2, "hospital", title="Perry County Hospital closed — 2020", sub="five years with the ER a long drive away", data={"flatline": True}),
    MGFX(1, "calendar", title="A replacement opened Sept 2025", sub="small, new, stretched", data={"month":"SEPT","mark":15}),
    STAT(2, 100000, prefix="under $", label="home prices", sub="and that's exactly the warning", color=C["gold"]),
    KIN(2, "Cheap because there isn't enough to keep the lights on.", accent=C["danger"]),
    PHOTO(2, "perry_county_courthouse", cap="Linden, Tennessee", hi="A bet with long odds"),
],  # = 14

"6. Nashville": [
    SECTION(1, 6, "Nashville", "Davidson", "Middle Tennessee"),
    PHOTO(2, "nashville_skyline", cap="Nashville", hi="This one surprises people"),
    PHOTO(2, "nashville_broadway", cap="Broadway, Nashville"),
    STAT(2, 485000, prefix="$", label="median home price", sub="not what people picture for Tennessee", color=C["danger"]),
    STAT(2, 9, prefix="+", suffix="%", label="cost of living above the state average", sub="and rising", color=C["gold"]),
    BARS(2, "Combined sales tax — among the nation's highest", [{"label":"Davidson Co.","value":9.75,"color":C["danger"]},{"label":"U.S. average","value":7.5,"color":C["mute"]}], unit="%"),
    PHOTO(2, "nashville_homes", cap="Davidson County neighborhoods"),
    STAT(2, 40, suffix="%", label="reappraisal jump", sub="some neighborhoods, up 30–40%", color=C["danger"]),
    KIN(2, "The ones who get stung could afford it in 2021.", accent=C["danger"]),
    MGFX(2, "money", title="The budget that no longer works", data={"caption":"fixed income, moving costs"}),
    MGFX(2, "growth", title="Affordable blocks, redeveloped away"),
    KIN(3, "On a fixed income, there's no making it work again."),
],  # = 24

"7. Erwin": [
    SECTION(1, 7, "Erwin", "Unicoi", "East TN mountains"),
    PHOTO(2, "unicoi_mountains", cap="Unicoi County", hi="Then the water came"),
    MGFX(2, "headline", title="September 2024", data={"outlet":"NATIONAL WIRE","headline":"Catastrophic flooding hits East Tennessee","dateline":"Unicoi County"}),
    STAT(2, 12, label="lives lost", sub="across Unicoi, Washington & Johnson counties", color=C["danger"]),
    MGFX(2, "flood", title="A FEMA major-disaster area", sub="homes destroyed, roads washed out"),
    MAP(2, title="Not isolated", highlight=["Unicoi","Humphreys"], pins=[{"town":"Erwin","active":True},{"town":"Waverly"}], highlightColor=C["danger"], note="Waverly, 2021: 20 killed"),
    STAT(2, 49, label="federal disaster declarations", sub="in Tennessee since 2000 — 38 major", color=C["danger"]),
    STAT(2, 380000, label="properties at substantial flood risk", sub="projected near 500,000 by 2050", color=C["danger"]),
    MGFX(2, "mountain", title="Narrow valleys fill fast", sub="a creek becomes a wall of water in under an hour"),
    KIN(2, "Standard insurance won't cover the flood.", accent=C["danger"]),
    PHOTO(3, "nolichucky_river", cap="Nolichucky River — Erwin", hi="Ask the flood question first"),
],  # = 22

"8. Cookeville": [
    SECTION(1, 8, "Cookeville", "Putnam", "the Upper Cumberland"),
    PHOTO(2, "cookeville_depot", cap="Cookeville", hi="Remember the woman?"),
    PHOTO(2, "tennessee_tech", cap="Tennessee Tech — Cookeville"),
    MAP(2, title="Putnam County", highlight=["Putnam"], pins=[{"town":"Cookeville","active":True}], note="on I-40 between Nashville & Knoxville"),
    STAT(2, 9.5, decimals=1, suffix="%", label="Putnam County sales tax", sub="groceries taxed too, week after week", color=C["gold"]),
    MGFX(2, "money", title="No break. No retiree exemption.", data={"caption":"every purchase, taxed"}),
    MGFX(2, "house", title="No senior property-tax freeze here", sub="taxes rise every reappraisal", data={"tag":"NO FREEZE"}),
    KIN(2, "No income tax. A paid-off house. And still — the squeeze.", accent=C["danger"]),
    STAT(2, 40, label="minute drive", sub="to most specialists", color=C["danger"]),
    LIST(3, "The Tax Ledger maps it", ["27 counties with the tax freeze","36 cities with their own programs","Income limits & deadlines","Exactly how to qualify"], accent=C["gold"]),
    CTA(3, "Know the freeze before you pick a county", ["Tax Ledger"], note="tennesseebound.it.com — link in the description"),
],  # = 23

"9. Crossville": [
    SECTION(1, 9, "Crossville", "Cumberland", "Cumberland Plateau"),
    PHOTO(2, "crossville_cumberland_plateau", cap="Cumberland Plateau", hi="Marketed to retirees"),
    PHOTO(2, "cumberland_mountain_state_park", cap="Cumberland Mountain State Park"),
    STAT(2, 2000, label="feet of elevation", sub="a flat-topped mountain — temperate, but isolated", color=C["gold"]),
    MGFX(2, "hospital", title="Health outcomes in the bottom third", sub="specialists are far", data={"flatline": False}),
    STAT(2, 97, suffix="%", label="of TN counties are primary-care shortage areas", color=C["danger"]),
    MGFX(2, "road", title="Winter ice & fog on the Plateau", sub="a 40-minute drive becomes two hours"),
    MGFX(2, "pollen", title="Knoxville: #1 worst allergy city", sub="pollen drifts across the Plateau"),
    KIN(2, "The list of things the Plateau doesn't have only grows."),
],  # = 17

"10. Morristown": [
    SECTION(1, 10, "Morristown", "Hamblen", "East TN foothills"),
    PHOTO(2, "morristown_downtown", cap="Morristown", hi="Affordable, near the Smokies"),
    PHOTO(2, "cherokee_lake", cap="Cherokee Lake — Hamblen County"),
    MGFX(2, "growth", title="Manufacturing left, didn't return", sub="poverty well above the state average"),
    MGFX(2, "hospital", title="Health outcomes in the bottom half", sub="services stretched thin", data={"flatline": False}),
    PHOTO(2, "smoky_foothills", cap="East Tennessee foothills"),
    KIN(3, "In small East-TN towns, if you didn't grow up there — you're an outsider."),
    MGFX(2, "calendar", title="Five years in, still no real friends", sub="a transplant's post — and a pattern", data={"month":"YEAR 5","mark":1}),
    STAT(2, 1, prefix="", suffix="", label="the risk no spreadsheet shows", sub="isolation is a documented health risk", color=C["danger"]),
    LIST(2, "The Landing Ledger", ["A 90-day integration plan","Your first three months, step by step","Build connections before isolation sets in"], accent=C["gold"]),
    MGFX(2, "mountain", title="Belonging is a different kind of homework"),
    PHOTO(3, "cherokee_lake", cap="Hamblen County"),
],  # = 25  (NOTE: cherokee_lake used twice -> fix below)

"Close / CTA": [
    KIN(2, "Ten towns. Ten different problems."),
    KIN(2, "Not one is about whether Tennessee is a good state. It is."),
    LIST(3, "For the right person, in the right county", ["No income tax on retirement income","Among the lowest property taxes","Four seasons","Gorgeous end to end"], accent=C["green"]),
    MAP(2, title="It's never the state", pins=[{"town":t} for t in ["Memphis","Nashville","Knoxville","Chattanooga"]], note="it's the specific place"),
    KIN(2, "The gap between right and wrong is not small.", accent=C["gold"]),
    KIN(3, "A retirement that works — or one that slowly falls apart."),
    KIN(2, "Every town here has retirees who are happy.", accent=C["green"]),
    KIN(2, "And retirees who wish someone had told them.", accent=C["danger"]),
    KIN(2, "The difference? The depth of research before they signed."),
    MGFX(3, "calendar", title="A vacation is a week. Retirement is twenty years.", data={"month":"20 YRS","mark":20}),
    KIN(2, "The sales tax, the hospital, the social fabric — they matter every day.", accent=C["gold"]),
    LIST(3, "Subscribe for the series", ["County-by-county breakdowns","The tax-freeze system","The healthcare map","The six-variable scorecard"], accent=C["gold"]),
    CTA(4, "All three volumes — tennesseebound.it.com", ["Tax Ledger — the money","Town Ledger — county by county","Landing Ledger — after the keys"]),
    KIN(2, "If this filled a gap you didn't know you had — hit like.", accent=C["green"]),
    CTA(4, "Get the Tennessee Bound guide", ["Tax Ledger","Town Ledger","Landing Ledger"], note="link in the description below"),
    KIN(2, "We'll see you in the next one."),
],  # = 40
}

# fix the accidental duplicate photo slot (no repeated images rule)
# -> second Morristown cherokee_lake becomes a unique slot
for sc in PLAN["10. Morristown"]:
    if sc.get("src") == "cherokee_lake" and sc.get("cap") == "Hamblen County":
        sc["src"] = "hamblen_countryside"

# ---- validate span sums per section -----------------------------------------
from collections import OrderedDict
secs = OrderedDict()
for x in S:
    secs.setdefault(x["section"], []).append(x)

errors = []
for label, sentlist in secs.items():
    plan = PLAN.get(label)
    if plan is None:
        errors.append(f"NO PLAN for section {label!r}")
        continue
    tot = sum(sc["span"] for sc in plan)
    if tot != len(sentlist):
        errors.append(f"section {label!r}: spans sum {tot} != sentences {len(sentlist)}")
if errors:
    print("VALIDATION ERRORS:")
    for e in errors: print("  ", e)
    sys.exit(1)

# ---- build scenes with exact frame tiling -----------------------------------
scenes = []
gidx = 0
n = len(S)
sid = 0
# enforce unique PHOTO slots globally
seen_slots = {}
for label in secs.keys():
    for sc in PLAN[label]:
        span = sc["span"]
        start = S[gidx]["start"]
        nxt = S[gidx + span]["start"] if gidx + span < n else TOTAL
        durF = int(round(nxt * FPS) - round(start * FPS))
        sc = {k: v for k, v in sc.items() if k != "span"}
        sc["id"] = f"s{sid:03d}"
        sc["durF"] = max(1, durF)
        sc["_t"] = round(start, 2)
        sc["_sec"] = label
        if sc["type"] in ("PHOTO", "FOOTAGE"):
            sl = sc["src"]
            seen_slots[sl] = seen_slots.get(sl, 0) + 1
        scenes.append(sc)
        sid += 1
        gidx += span
assert gidx == n, f"gidx {gidx} != {n}"

dupes = {k: v for k, v in seen_slots.items() if v > 1}
out = {"fps": FPS, "total_s": TOTAL, "count": len(scenes), "scenes": scenes}
json.dump(out, open(os.path.join(HERE, "..", "..", "src", "videos", "tn-beats", "scenes.json"), "w"), indent=1)
# also list photo slots for the asset curl list
slots = [s for s in scenes if s["type"] in ("PHOTO", "FOOTAGE")]
json.dump({"slots": [{"slot": s["src"], "cap": s.get("cap"), "at": s["_t"], "sec": s["_sec"]} for s in slots]},
          open(os.path.join(HERE, "photo_slots.json"), "w"), indent=1)
print(f"scenes={len(scenes)}  photo_slots={len(slots)}  unique={len(seen_slots)}  dupes={dupes}")
print(f"total frames={sum(s['durF'] for s in scenes)} (= {sum(s['durF'] for s in scenes)/FPS:.1f}s vs VO {TOTAL:.1f}s)")
