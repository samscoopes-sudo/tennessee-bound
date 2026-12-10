#!/usr/bin/env python3
"""Author a DENSE scenes.json from the VO sentence timings.

~1 scene per sentence (tight 5-6s rhythm), photo-forward (real imagery carries
the film) with MANY unique slots, more MGFX interleaved on the data beats.
Each scene declares `span` = consecutive narration sentences it covers; per-section
span totals must equal that section's sentence count (validated). Photo slots are
unique and carry a Commons `search` term for the harvester.
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
FPS = 30
sent = json.load(open(os.path.join(HERE, "sentences.json")))
S = sent["sentences"]; TOTAL = sent["duration"]

# brand colors (cream editorial)
RED = "#C0282D"; GREEN = "#2F6B4F"; MUTE = "#5B564C"; HL = "#FFD400"

PHOTOS = []  # (slot, search, cap)
def PH(span, slot, search, cap=None, hi=None):
    PHOTOS.append((slot, search, cap))
    d = {"type": "PHOTO", "span": span, "src": slot, "search": search}
    if cap: d["cap"] = cap
    if hi: d["hi"] = hi
    return d
def KIN(span, text, accent=RED, eye=None, hi=None):
    d = {"type": "KINETIC", "span": span, "text": text, "accent": accent}
    if eye: d["eye"] = eye
    if hi: d["hi"] = hi
    return d
def STAT(span, value, label=None, sub=None, prefix="", suffix="", decimals=0, color=RED):
    return {"type":"STAT","span":span,"value":value,"label":label,"sub":sub,"prefix":prefix,"suffix":suffix,"decimals":decimals,"color":color}
def BARS(span, title, bars, unit=""):
    return {"type":"BARS","span":span,"title":title,"bars":bars,"unit":unit}
def RATIO(span, title, left, right):
    return {"type":"RATIO","span":span,"title":title,"left":left,"right":right}
def MAP(span, title=None, highlight=None, highlightColor=RED, pins=None, route=None, note=None):
    return {"type":"MAP","span":span,"title":title,"highlight":highlight or [],"highlightColor":highlightColor,"pins":pins or [],"route":route,"note":note}
def MGFX(span, motif, title=None, sub=None, accent=RED, data=None):
    return {"type":"MGFX","span":span,"motif":motif,"title":title,"sub":sub,"accent":accent,"data":data or {}}
def SECTION(span, n, town, county=None, region=None):
    return {"type":"SECTION","span":span,"n":n,"town":town,"county":county,"region":region}
def TITLE(span, kicker, title, sub=None):
    return {"type":"TITLE","span":span,"kicker":kicker,"title":title,"sub":sub}
def QUOTE(span, lines, user="PortlandTransplant", meta="posted in a retirement forum"):
    return {"type":"QUOTE","span":span,"lines":lines,"user":user,"meta":meta}
def LIST(span, title, items, accent=GREEN, cross=False):
    return {"type":"LIST","span":span,"title":title,"items":items,"accent":accent,"cross":cross}
def CTA(span, headline, ledgers, url="tennesseebound.it.com", note=None):
    return {"type":"CTA","span":span,"headline":headline,"ledgers":ledgers,"url":url,"note":note}
def PICTO(span, count, eye=None, total=None, glyph="▮", color=RED, label=None):
    return {"type":"PICTO","span":span,"count":count,"eye":eye,"total":total,"glyph":glyph,"color":color,"label":label}
def DONUT(span, pct, eye=None, label=None, color=RED, sub=None):
    return {"type":"DONUT","span":span,"pct":pct,"eye":eye,"label":label,"color":color,"sub":sub}
def TREND(span, points, eye=None, color=RED, unit="", prefix="", note=None):
    return {"type":"TREND","span":span,"points":points,"eye":eye,"color":color,"unit":unit,"prefix":prefix,"note":note}
def GAUGE(span, value, mx, eye=None, mn=0, unit="", label=None, color=RED):
    return {"type":"GAUGE","span":span,"value":value,"max":mx,"eye":eye,"min":mn,"unit":unit,"label":label,"color":color}
def MAP3D(span, title=None, highlight=None, highlightColor=RED, pins=None, note=None):
    return {"type":"MAP3D","span":span,"title":title,"highlight":highlight or [],"highlightColor":highlightColor,"pins":pins or [],"note":note}

PLAN = {
# ---------------- INTRO (31) ----------------
"intro": [
    PH(1,"cookeville_downtown","Cookeville Tennessee downtown", cap="Cookeville, Tennessee", hi="A quiet trap"),
    PH(1,"cookeville_courthouse","Putnam County courthouse Cookeville Tennessee"),
    MGFX(1,"house", title="She sold the house out west", data={"tag":"SOLD"}),
    MAP(1, title="Putnam County", highlight=["Putnam"], pins=[{"town":"Cookeville","active":True}], note="bought outright — no mortgage"),
    PH(1,"tennessee_countryside","Tennessee countryside rural", cap="Middle Tennessee"),
    KIN(1,"No income tax. Debt-free. Every dollar stretched."),
    MGFX(1,"headline", title="Eighteen months later, she wrote four sentences", data={"outlet":"RETIREMENT FORUM","headline":"I'm still going broke.","lines":4}),
    QUOTE(4, ["The house is paid off.","I'm still going broke.","Nobody warned me about the sales tax.","I drive 40 minutes each way to a doctor booked out until March."]),
    PH(1,"tennessee_small_town","Tennessee small town main street", cap="Hundreds of replies. Same story."),
    KIN(2,"It was how many people said the same thing."),
    KIN(2,"Same pattern. Different town.", accent=RED),
    MGFX(1,"money", title="The spreadsheet looked great", data={"caption":"then reality hit"}),
    TITLE(1,"Tennessee Bound","10 Towns Retirees Regret","and the one crack in each good deal"),
    MAP3D(1, title="Ten towns", pins=[{"town":t} for t in ["Memphis","Clarksville","Nashville","Linden","Cookeville","Crossville","Jellico","Morristown","Gatlinburg","Erwin"]]),
    PH(1,"tennessee_mountains_fall","Tennessee mountains autumn foliage", cap="Some are beautiful"),
    PH(1,"tennessee_farm","Tennessee farm barn", cap="Some are genuinely affordable"),
    KIN(2,"But each has a crack that hits retirees hardest.", accent=RED),
    PH(2,"tennessee_capitol","Tennessee State Capitol Nashville", cap="First — to be fair"),
    LIST(3,"Tennessee really is a great deal", ["No income tax on retirement income","Property taxes among the lowest in the U.S.","Four real seasons, scenery end to end"], accent=GREEN),
    KIN(2,"This is about the one crack in each.", accent=RED),
    KIN(1,"Let's get into it."),
],
# ---------------- 1. MEMPHIS (24) ----------------
"1. Memphis": [
    SECTION(1,1,"Memphis","Shelby","West Tennessee"),
    PH(1,"memphis_skyline","Memphis Tennessee skyline", cap="Memphis", hi="It starts with crime"),
    PH(1,"memphis_downtown","Memphis Tennessee downtown street"),
    KIN(2,"The crime numbers are more extreme than people know.", accent=RED),
    STAT(1, 2500, label="Memphis violent crime", sub="per 100,000 — highest of any major U.S. city", color=RED),
    PH(1,"memphis_bridge","Memphis Hernando de Soto Bridge Mississippi"),
    STAT(1, 344, prefix="+", suffix="%", label="above the national average", color=RED),
    BARS(1,"Violent crime per 100,000", [{"label":"Memphis","value":2500,"color":RED},{"label":"National average","value":563,"color":MUTE}]),
    MGFX(1,"headline", title="September 2025 — National Guard deployed", data={"outlet":"STATE DESK","headline":"Guard sent to Memphis","dateline":"Sept 2025","lines":3}),
    KIN(2,"The National Guard. In a Tennessee city.", accent=RED),
    MAP(1, title="Shelby County", highlight=["Shelby"], pins=[{"town":"Memphis","active":True}], note="sales tax 9.75% — the state max"),
    STAT(1, 9.75, decimals=2, suffix="%", label="Shelby County sales tax", sub="the maximum allowed in Tennessee", color=RED),
    STAT(2, 3000, prefix="$", label="sales tax a year", sub="on a modest $30,000 retiree budget", color=RED),
    PH(1,"memphis_neighborhood","Memphis Tennessee residential neighborhood", cap="Low home prices — hidden costs"),
    PH(1,"beale_street","Beale Street Memphis Tennessee", cap="Beale Street"),
    KIN(1,"And an allergy problem nobody mentions.", accent=RED),
    MGFX(1,"pollen", title="A top-5 worst allergy city", sub="AAFA 2025"),
    PH(1,"mississippi_river_memphis","Mississippi River Memphis Tennessee", cap="The Mississippi valley traps pollen"),
    MGFX(1,"calendar", title="Cedar in February — pollen into November", data={"month":"FEB–NOV","mark":1}),
    PH(1,"memphis_park","Memphis Tennessee park trees"),
    KIN(1,"For sensitive lungs, it only gets worse.", accent=RED),
],
# ---------------- 2. JELLICO (19) ----------------
"2. Jellico": [
    SECTION(1,2,"Jellico","Campbell","Kentucky line"),
    PH(1,"jellico_i75","Interstate 75 Tennessee Kentucky border", cap="Jellico — on I-75", hi="Right on the state line"),
    PH(1,"campbell_county","Campbell County Tennessee", cap="Campbell County"),
    MGFX(1,"hospital", title="Jellico Community Hospital — open for decades", data={"flatline":False}),
    PH(1,"rural_hospital_tn","rural hospital Tennessee building", cap="ER, inpatient beds, the basics"),
    MGFX(1,"hospital", title="March 2024 — the doors locked", sub="a critical-access hospital, gone", data={"flatline":True}),
    STAT(2, 300, label="jobs gone overnight", sub="in a town that couldn't lose three", color=RED),
    MAP(1, title="Campbell County", highlight=["Campbell"], pins=[{"town":"Jellico","active":True},{"town":"LaFollette"}], note="90th of 95 counties in health"),
    PH(1,"lafollette_tn","LaFollette Tennessee town", cap="Nearest hospital: 30 min south"),
    KIN(2,"And Jellico isn't alone.", accent=RED),
    PICTO(1, 21, eye="Counties with no hospital at all", label="Twenty-one Tennessee counties — not one hospital.", color=RED),
    MAP3D(2, title="Hospital deserts", highlight=["Chester","Grundy","Meigs","Polk","Sequatchie"], highlightColor=RED, note="21 counties, no ER"),
    PICTO(1, 12, eye="More closures in the pipeline", label="Twelve more rural hospitals at immediate risk.", color=RED),
    PH(1,"cumberland_mountains","Cumberland Mountains Tennessee", cap="Cheap land, gorgeous mountains"),
    KIN(2,"A medical emergency means a long, uncertain ride.", accent=RED),
],
# ---------------- 3. GATLINBURG / PIGEON FORGE (19) ----------------
"3. Gatlinburg / Pigeon Forge": [
    SECTION(1,3,"Gatlinburg","Sevier","Great Smoky Mtns"),
    PH(1,"gatlinburg_parkway","Gatlinburg Tennessee Parkway", cap="Gatlinburg", hi="They think vacation"),
    PH(2,"gatlinburg_overlook","Gatlinburg Tennessee mountain overlook"),
    RATIO(2,"Who the town is built for", {"n":4000,"label":"year-round residents","color":GREEN}, {"n":12000000,"label":"visitors a year","color":RED}),
    PH(1,"smoky_mountains","Great Smoky Mountains National Park", cap="Calibrated for tourism, not residents"),
    MGFX(1,"fire", title="The 2016 wildfire", sub="2,500+ structures lost · 14 lives"),
    PH(1,"gatlinburg_cabins","Gatlinburg Tennessee cabins forest", cap="A wildfire premium on every policy"),
    STAT(1, 25000, prefix="$", label="home-hardening before you move in", sub="fire-resistant siding, ember vents, defensible space", color=RED),
    MGFX(1,"road", title="45 minutes to go three miles", sub="peak-season Parkway traffic"),
    PH(1,"pigeon_forge","Pigeon Forge Tennessee", cap="Pigeon Forge — same problem, bigger"),
    PH(1,"sevierville_tn","Sevierville Tennessee", cap="Nearest hospital: 20 winding minutes"),
    GAUGE(1, 9.75, 9.75, eye="Sevier County sales tax", unit="%", label="Already at Tennessee's ceiling — plus tourist prices.", color=RED),
    PH(1,"gatlinburg_crowd","Gatlinburg Tennessee crowd street", cap="Living there ≠ visiting"),
    KIN(2,"The charm wears off in the hardware-store traffic.", accent=RED),
    PH(2,"smoky_mountains_road","Great Smoky Mountains road Tennessee"),
],
# ---------------- 4. CLARKSVILLE (17) ----------------
"4. Clarksville": [
    SECTION(1,4,"Clarksville","Montgomery","near Fort Campbell"),
    PH(1,"clarksville_downtown","Clarksville Tennessee downtown", cap="Clarksville", hi="On paper, a slam dunk"),
    PH(1,"clarksville_riverfront","Clarksville Tennessee Cumberland River", cap="Affordable. Growing."),
    PH(1,"fort_campbell","Fort Campbell Kentucky Tennessee gate", cap="Fort Campbell next door"),
    KIN(1,"But it's growing faster than it can cope.", accent=RED),
    STAT(1, 190000, label="population — and climbing", sub="on pace to pass Chattanooga", color=RED),
    MGFX(1,"growth", title="Growing faster than its roads", sub="new housing paused in some corridors"),
    PH(1,"clarksville_traffic","Clarksville Tennessee road traffic", cap="Traffic locals compare to Nashville"),
    MGFX(1,"growth", title="Sewers at capacity", sub="built for half this size"),
    MGFX(1, "stamp", sub="Montgomery County sales tax", data={"word":"9.75%"}),
    MGFX(1,"flood", title="April 2025 flooding", sub="stormwater overwhelmed — state of emergency"),
    PH(1,"cumberland_river_flood","Cumberland River Tennessee flooding"),
    MAP(2, title="The I-24 squeeze", highlight=["Montgomery","Davidson"], route=["Clarksville","Nashville"], highlightColor=RED, note="one of the state's most dangerous corridors"),
    KIN(2,"Rising assessments. Endless construction.", accent=RED),
    KIN(1,"It was small-town fifteen years ago. Not now.", accent=RED),
],
# ---------------- 5. LINDEN (14) ----------------
"5. Linden": [
    SECTION(1,5,"Linden","Perry","rural Middle TN"),
    PH(1,"perry_county_tn","Perry County Tennessee", cap="Perry County", hi="The rural heart"),
    STAT(1, 1000, prefix="<", label="people in town", sub="one of the poorest counties in the state", color=RED),
    PH(1,"tennessee_river_perry","Tennessee River Perry County", cap="Beautiful — and bare-boned"),
    MGFX(1,"hospital", title="Perry County Hospital closed — 2020", sub="five years, no local ER", data={"flatline":True}),
    MGFX(1,"calendar", title="A replacement opened Sept 2025", sub="small, new, stretched", data={"month":"SEPT","mark":15}),
    PH(1,"linden_courthouse","Perry County courthouse Linden Tennessee", cap="Linden, Tennessee"),
    STAT(1, 100000, prefix="under $", label="home prices", sub="and that's exactly the warning", color=RED),
    PH(1,"tennessee_cheap_house","Tennessee rural house", cap="Cheap for a reason"),
    KIN(2,"Not enough activity to keep the lights on.", accent=RED),
    PH(1,"perry_county_road","Perry County Tennessee rural road"),
    KIN(2,"A bet with long odds.", accent=RED),
],
# ---------------- 6. NASHVILLE (24) ----------------
"6. Nashville": [
    SECTION(1,6,"Nashville","Davidson","Middle Tennessee"),
    PH(1,"nashville_skyline","Nashville Tennessee skyline", cap="Nashville", hi="This one surprises people"),
    PH(1,"nashville_broadway","Lower Broadway Nashville Tennessee", cap="Broadway"),
    KIN(1,"Hospitals, culture, everything. So what's wrong?"),
    STAT(1, 485000, prefix="$", label="median home price", sub="not what people picture for Tennessee", color=RED),
    PH(1,"nashville_homes","Nashville Tennessee houses neighborhood", cap="9% above the state average — rising"),
    BARS(1,"Combined sales tax — among the nation's highest", [{"label":"Davidson Co.","value":9.75,"color":RED},{"label":"U.S. average","value":7.5,"color":MUTE}], unit="%"),
    PH(1,"nashville_construction","Nashville Tennessee construction cranes", cap="Top-dollar housing, near-max tax"),
    KIN(1,"It eats through equity fast.", accent=RED),
    DONUT(1, 40, eye="Reappraisal jump", label="peak rise", sub="Some neighborhoods reassessed 30–40% higher.", color=RED),
    PH(1,"nashville_east","East Nashville Tennessee homes", cap="Redeveloped out of reach"),
    KIN(1,"The ones stung could afford it in 2021.", accent=RED),
    MGFX(1,"money", title="A budget built on old numbers", data={"caption":"the math no longer works"}),
    PH(1,"nashville_street","Nashville Tennessee street scene"),
    MGFX(1,"growth", title="Affordable blocks, redeveloped away"),
    PH(1,"nashville_park","Nashville Tennessee park riverfront"),
    KIN(1,"On a fixed income, no way to catch up.", accent=RED),
    PH(1,"nashville_bridge","Nashville Tennessee pedestrian bridge Cumberland", cap="Beautiful city — brutal math"),
    STAT(1, 9, prefix="+", suffix="%", label="cost of living over state average", color=RED),
    PH(1,"nashville_capitol","Tennessee State Capitol building Nashville"),
    KIN(2,"Prices moved. Fast.", accent=RED),
    PH(1,"nashville_night","Nashville Tennessee skyline night"),
    KIN(1,"Locked-in budgets break.", accent=RED),
],
# ---------------- 7. ERWIN (22) ----------------
"7. Erwin": [
    SECTION(1,7,"Erwin","Unicoi","East TN mountains"),
    PH(1,"unicoi_county","Unicoi County Tennessee mountains", cap="Unicoi County", hi="Then the water came"),
    PH(1,"erwin_tn","Erwin Tennessee town"),
    MGFX(1,"headline", title="September 2024 — catastrophic flooding", data={"outlet":"NATIONAL WIRE","headline":"East Tennessee underwater","dateline":"Unicoi County","lines":3}),
    PICTO(1, 12, eye="Lives lost — September 2024", glyph="■", label="Twelve, across Unicoi, Washington & Johnson.", color=RED),
    MGFX(1,"flood", title="A FEMA major-disaster area", sub="homes destroyed, roads gone"),
    PH(1,"nolichucky_river","Nolichucky River Tennessee", cap="The Nolichucky, over its banks"),
    KIN(1,"And Erwin wasn't an isolated event.", accent=RED),
    MAP(1, title="Not isolated", highlight=["Unicoi","Humphreys"], pins=[{"town":"Erwin","active":True},{"town":"Waverly"}], highlightColor=RED, note="Waverly 2021 — 20 killed"),
    PICTO(1, 49, eye="Federal disaster declarations since 2000", label="49 declarations — 38 of them major.", color=RED),
    TREND(1, [{"x":"2020","y":380000},{"x":"2035","y":440000},{"x":"2050","y":500000}], eye="TN properties at substantial flood risk", color=RED, note="From 380,000 today toward 500,000 by 2050."),
    PH(1,"east_tennessee_valley","East Tennessee mountain valley creek", cap="Narrow valleys fill fast"),
    MGFX(1,"mountain", title="A creek becomes a wall of water in an hour", sub="the terrain funnels it"),
    PH(1,"tennessee_mountain_creek","Tennessee mountain creek stream"),
    KIN(1,"Standard insurance won't cover the flood.", accent=RED),
    MGFX(1,"money", title="Flood policy — if you can get one", data={"caption":"it changes the whole budget"}),
    PH(1,"appalachian_tennessee","Appalachian Mountains Tennessee scenery", cap="Stunning — and exposed"),
    KIN(1,"Ask the flood question first, not last.", accent=RED),
    PH(1,"unicoi_mountains_fog","Unicoi County Tennessee fog mountains"),
    KIN(1,"The first question you ask.", accent=RED),
    PH(1,"erwin_railroad","Erwin Tennessee railroad depot"),
    KIN(1,"Not the last.", accent=RED),
],
# ---------------- 8. COOKEVILLE (23) ----------------
"8. Cookeville": [
    SECTION(1,8,"Cookeville","Putnam","Upper Cumberland"),
    PH(1,"cookeville_depot","Cookeville Depot Museum Tennessee", cap="Cookeville", hi="Remember the woman?"),
    PH(1,"tennessee_tech","Tennessee Tech University Cookeville", cap="A university, a decent downtown"),
    PH(1,"cookeville_square","Cookeville Tennessee downtown square", cap="On I-40, between two cities"),
    MAP(1, title="Putnam County", highlight=["Putnam"], pins=[{"town":"Cookeville","active":True}], note="checks a lot of boxes"),
    KIN(1,"The problem is specific to fixed incomes.", accent=RED),
    STAT(1, 9.5, decimals=1, suffix="%", label="Putnam County sales tax", sub="groceries taxed too, week after week", color=RED),
    MGFX(1,"money", title="No break. No retiree exemption.", data={"caption":"every purchase, taxed"}),
    PH(1,"tennessee_grocery","Tennessee grocery store small town", cap="It hits every single purchase"),
    MGFX(1,"house", title="No senior property-tax freeze here", sub="taxes rise every reappraisal", data={"tag":"NO FREEZE"}),
    PH(1,"cookeville_neighborhood","Cookeville Tennessee residential neighborhood", cap="Assessments keep climbing"),
    STAT(1, 40, label="minute drive", sub="to most specialists", color=RED),
    KIN(2,"No income tax, paid-off house — still, the squeeze.", accent=RED),
    PH(1,"falling_water_falls","Falling Water Falls Putnam County Tennessee", cap="A lovely place with a slow leak"),
    KIN(1,"Any one is manageable. All three isn't.", accent=RED),
    LIST(3,"The Tax Ledger maps it", ["27 counties with the tax freeze","36 cities with their own programs","Income limits, deadlines, how to qualify"], accent=HL),
    CTA(2,"Know the freeze before you pick a county", ["Tax Ledger"], note="tennesseebound.it.com — link in the description"),
    PH(1,"cumberland_plateau_cookeville","Upper Cumberland Tennessee landscape"),
    KIN(1,"A slow squeeze, tighter every year.", accent=RED),
],
# ---------------- 9. CROSSVILLE (17) ----------------
"9. Crossville": [
    SECTION(1,9,"Crossville","Cumberland","Cumberland Plateau"),
    PH(1,"crossville_tn","Crossville Tennessee town", cap="Crossville", hi="Marketed to retirees"),
    PH(1,"cumberland_plateau","Cumberland Plateau Tennessee", cap="Golf, mild summers, cheap homes"),
    PH(1,"cumberland_mountain_state_park","Cumberland Mountain State Park Tennessee", cap="Actively recruited retirees"),
    KIN(1,"Here's the catch.", accent=RED),
    STAT(1, 2000, label="feet of elevation", sub="temperate — but isolated", color=RED),
    MGFX(1,"hospital", title="Health outcomes in the bottom third", sub="specialists are far", data={"flatline":False}),
    DONUT(1, 97, eye="Primary-care shortage", label="of counties", sub="Nearly every TN county is a shortage area.", color=RED),
    PH(1,"plateau_winter","Cumberland Plateau Tennessee winter fog", cap="Ice and fog the valley never sees"),
    MGFX(1,"road", title="A 40-minute drive becomes two hours", sub="winter on the Plateau"),
    PH(1,"knoxville_tn","Knoxville Tennessee skyline", cap="The valley hospitals are down the mountain"),
    MGFX(1,"pollen", title="Knoxville: #1 worst allergy city", sub="pollen drifts across the Plateau"),
    PH(1,"smoky_wildflowers","Great Smoky Mountains wildflowers", cap="1,600+ flowering species"),
    PH(1,"crossville_golf","Crossville Tennessee golf course", cap="The golf-community dream"),
    KIN(2,"The list of what the Plateau lacks only grows.", accent=RED),
    PH(1,"plateau_overlook","Cumberland Plateau overlook Tennessee"),
],
# ---------------- 10. MORRISTOWN (25) ----------------
"10. Morristown": [
    SECTION(1,10,"Morristown","Hamblen","East TN foothills"),
    PH(1,"morristown_tn","Morristown Tennessee downtown", cap="Morristown", hi="Affordable, near the Smokies"),
    PH(1,"morristown_skymart","Morristown Tennessee overhead sidewalks"),
    PH(1,"cherokee_lake","Cherokee Lake Tennessee", cap="Lower cost than Knoxville"),
    KIN(1,"The challenge is economic stagnation.", accent=RED),
    MGFX(1,"growth", title="Manufacturing left, didn't return", sub="poverty well above the state average"),
    PH(1,"tennessee_factory","Tennessee closed factory industrial", cap="A weakening economic base"),
    MGFX(1,"hospital", title="Health outcomes in the bottom half", sub="services stretched thin", data={"flatline":False}),
    STAT(1, 1, suffix="", label="above-average chronic disease", sub="when the base weakens, care thins", color=RED),
    PH(1,"hamblen_county","Hamblen County Tennessee foothills", cap="Tight-knit, generations deep"),
    KIN(2,"If you didn't grow up there — you're an outsider.", accent=RED),
    PH(1,"east_tennessee_town","East Tennessee small town", cap="Known each other since grade school"),
    MGFX(1,"calendar", title="Five years in, still no real friends", sub="a transplant's post — and a pattern", data={"month":"YEAR 5","mark":1}),
    KIN(1,"Isolation is a documented health risk.", accent=RED),
    PH(1,"smoky_foothills","Great Smoky Mountains foothills Tennessee", cap="The one thing no spreadsheet shows"),
    KIN(1,"You can research taxes, weather, crime.", accent=MUTE),
    KIN(1,"Whether you'll belong? Different homework.", accent=RED),
    LIST(2,"The Landing Ledger", ["A 90-day integration plan","Your first three months, step by step","Build connections before isolation sets in"], accent=HL),
    PH(1,"tennessee_community","Tennessee community gathering small town", cap="Belonging takes a plan"),
    MGFX(1,"mountain", title="A different kind of homework"),
    PH(1,"cherokee_lake_sunset","Cherokee Lake Tennessee sunset"),
    KIN(1,"That takes real work before you move.", accent=RED),
    PH(1,"hamblen_countryside","Hamblen County Tennessee countryside"),
],
# ---------------- CLOSE / CTA (40) ----------------
"Close / CTA": [
    KIN(1,"Ten towns. Ten problems."),
    PH(2,"tennessee_sunrise","Tennessee mountains sunrise", cap="None is about whether TN is good"),
    KIN(2,"It is. For the right person, in the right county."),
    LIST(3,"The good is real", ["No income tax on retirement income","Among the lowest property taxes","Four seasons, gorgeous end to end"], accent=GREEN),
    MAP(1, title="It's never the state", pins=[{"town":t} for t in ["Memphis","Nashville","Knoxville","Chattanooga"]], note="it's the specific place"),
    PH(2,"tennessee_overlook","Tennessee scenic overlook mountains", cap="The gap is not small"),
    KIN(2,"A retirement that works — or slowly falls apart."),
    PH(1,"tennessee_porch","Tennessee farmhouse porch", cap="Not a bad decision"),
    KIN(1,"A decision on incomplete information.", accent=RED),
    PH(1,"tennessee_happy_retirees","Tennessee senior couple outdoors", cap="Every town has happy retirees"),
    KIN(1,"And retirees who wish someone had told them.", accent=RED),
    KIN(1,"The difference? Research before they signed."),
    PH(1,"tennessee_for_sale","Tennessee house for sale sign yard", cap="The temptation is to move fast"),
    MGFX(2,"calendar", title="A vacation is a week. Retirement is 20 years.", data={"month":"20 YRS","mark":20}),
    KIN(2,"Sales tax, hospital, social fabric — every day."),
    PH(1,"tennessee_mountains_wide","Tennessee Great Smoky Mountains panorama", cap="They matter when you live there"),
    KIN(1,"If this filled a gap — hit like.", accent=GREEN),
    LIST(3,"Subscribe for the series", ["County-by-county breakdowns","The tax-freeze system & healthcare map","The six-variable scorecard"], accent=HL),
    PH(1,"tennessee_road_trip","Tennessee highway scenic drive", cap="New research regularly"),
    CTA(3,"All three volumes", ["Tax Ledger — the money","Town Ledger — county by county","Landing Ledger — after the keys"]),
    PH(1,"tennessee_welcome_sign","Welcome to Tennessee state sign", cap="tennesseebound.it.com"),
    KIN(2,"The link is in the description."),
    CTA(3,"Get the Tennessee Bound guide", ["Tax Ledger","Town Ledger","Landing Ledger"], note="link in the description below"),
    PH(1,"tennessee_sunset_farm","Tennessee farm sunset field", cap="We'll see you in the next one"),
    KIN(1,"We'll see you in the next one."),
],
}

# ---- convert selected text cards to photo-over-b-roll (text becomes caption) ----
CONVERT = {
 "It was how many people said the same thing.": ("intro_suburb","Tennessee suburban neighborhood homes"),
 "But each has a crack that hits retirees hardest.": ("intro_road","Tennessee highway rural road"),
 "The crime numbers are more extreme than people know.": ("memphis_street_night","Memphis Tennessee street night"),
 "And an allergy problem nobody mentions.": ("memphis_trees","Memphis Tennessee trees spring"),
 "For sensitive lungs, it only gets worse.": ("tn_spring_bloom","Tennessee spring trees blooming"),
 "A medical emergency means a long, uncertain ride.": ("tn_ambulance","Tennessee ambulance rural road"),
 "The charm wears off in the hardware-store traffic.": ("gatlinburg_traffic","Gatlinburg Tennessee traffic cars"),
 "It was small-town fifteen years ago. Not now.": ("clarksville_historic","Clarksville Tennessee historic district"),
 "Rising assessments. Endless construction.": ("tn_construction","Tennessee housing construction site"),
 "Not enough activity to keep the lights on.": ("tn_closed_store","Tennessee closed storefront small town"),
 "It eats through equity fast.": ("nashville_condos","Nashville Tennessee condos apartments"),
 "On a fixed income, no way to catch up.": ("tn_suburb_street","Tennessee suburban street"),
 "Locked-in budgets break.": ("nashville_downtown2","downtown Nashville Tennessee buildings"),
 "Ask the flood question first, not last.": ("tn_flood_road","Tennessee flooded road water"),
 "Any one is manageable. All three isn't.": ("cookeville_street2","Cookeville Tennessee street"),
 "A slow squeeze, tighter every year.": ("tn_gas_station","Tennessee gas station small town"),
 "A decision on incomplete information.": ("tn_open_road","Tennessee open highway drive"),
 "The difference? Research before they signed.": ("tn_library","Tennessee public library building"),
}
for label, plan in PLAN.items():
    for i, b in enumerate(plan):
        if b.get("type") == "KINETIC" and b.get("text") in CONVERT:
            slot, search = CONVERT[b["text"]]
            PHOTOS.append((slot, search, None))
            plan[i] = {"type":"PHOTO","span":b["span"],"src":slot,"search":search,"hi":b["text"]}

# ---- validate span sums ----
from collections import OrderedDict
secs = OrderedDict()
for x in S: secs.setdefault(x["section"], []).append(x)
errs = []
for label, sl in secs.items():
    plan = PLAN.get(label)
    if not plan: errs.append(f"NO PLAN {label!r}"); continue
    tot = sum(b["span"] for b in plan)
    if tot != len(sl): errs.append(f"{label!r}: spans {tot} != sentences {len(sl)}")
if errs:
    print("VALIDATION ERRORS:"); [print("  ", e) for e in errs]; sys.exit(1)

# ---- build scenes, exact frame tiling ----
scenes = []; gidx = 0; n = len(S); sid = 0; seen = {}
for label in secs.keys():
    for b in PLAN[label]:
        span = b["span"]; start = S[gidx]["start"]
        nxt = S[gidx+span]["start"] if gidx+span < n else TOTAL
        durF = int(round(nxt*FPS) - round(start*FPS))
        sc = {k:v for k,v in b.items() if k not in ("span","search")}
        sc["id"] = f"s{sid:03d}"; sc["durF"] = max(1, durF); sc["_t"] = round(start,2); sc["_sec"] = label
        if sc["type"] in ("PHOTO","FOOTAGE"): seen[sc["src"]] = seen.get(sc["src"],0)+1
        scenes.append(sc); sid += 1; gidx += span
assert gidx == n, f"{gidx} != {n}"

# ---- DENSIFY: hit ~150 photos + ~55 MGFX, keep ~5s rhythm ----
TARGET_PHOTO = 150; TARGET_MGFX = 55; MINF = 120
BROLL = ["Tennessee landscape scenery","Tennessee rural road","Tennessee small town street","Tennessee mountains",
 "Tennessee river water","Tennessee farm field","Tennessee forest trees","Tennessee autumn foliage","Tennessee barn countryside",
 "Tennessee main street downtown","Tennessee historic building","Tennessee lake","Tennessee sunset sky","Tennessee rolling hills",
 "Tennessee county courthouse","Tennessee highway interstate","Tennessee creek stream","Tennessee state park","Tennessee valley","Tennessee town square"]
MOTIFS = ["quote","mountain","stamp","quote","arrow","road","quote","scale","money","quote","growth","house","quote","calendar"]
def ctype(t): return sum(1 for s in scenes if s["type"]==t)
# 1) convert most remaining KINETIC -> MGFX (statement over a motion graphic)
mi = 0
kin = [i for i in range(len(scenes)) if scenes[i]["type"]=="KINETIC"]
keep = set(kin[::4])  # keep ~1 in 4 as a paper statement
for i in kin:
    if i in keep: continue
    if ctype("MGFX") >= TARGET_MGFX: break
    s = scenes[i]
    scenes[i] = {"type":"MGFX","motif":MOTIFS[mi%len(MOTIFS)],"title":s["text"],"sub":None,
                 "accent":s.get("accent",RED),"data":{}, "id":s["id"],"durF":s["durF"],"_t":s["_t"],"_sec":s["_sec"]}
    mi += 1
# 2) split longest scenes into extra photo b-roll
bc = 0
NOSPLIT = {"SECTION","TITLE","CTA","QUOTE"}
while ctype("PHOTO") < TARGET_PHOTO:
    cand = max((s for s in scenes if s["durF"] >= 2*MINF and s["type"] not in NOSPLIT),
               key=lambda s: s["durF"], default=None)
    if not cand: break
    idx = scenes.index(cand)
    d = cand["durF"]; d1 = d//2; d2 = d - d1
    cand["durF"] = d1
    slot = f"broll_{bc:02d}"; search = BROLL[bc % len(BROLL)]; bc += 1
    PHOTOS.append((slot, search, None))
    scenes.insert(idx+1, {"type":"PHOTO","src":slot,"search":search,"durF":d2,
                          "id":f"x{bc:03d}","_t":round(cand["_t"]+d1/FPS,2),"_sec":cand["_sec"]})
# renumber ids & recompute slot usage
seen = {}
for j, s in enumerate(scenes):
    s["id"] = f"s{j:03d}"
    if s["type"] in ("PHOTO","FOOTAGE"): seen[s["src"]] = seen.get(s["src"],0)+1

dupes = {k:v for k,v in seen.items() if v>1}
json.dump({"fps":FPS,"total_s":TOTAL,"count":len(scenes),"scenes":scenes},
          open(os.path.join(HERE,"..","..","src","videos","tn-beats","scenes.json"),"w"), indent=1)
json.dump({"slots":[{"slot":s,"search":se,"cap":c} for (s,se,c) in PHOTOS]},
          open(os.path.join(HERE,"photo_slots.json"),"w"), indent=1)
photos = [s for s in scenes if s["type"] in ("PHOTO","FOOTAGE")]
print(f"scenes={len(scenes)}  photo_scenes={len(photos)}  unique_slots={len(seen)}  dupes={dupes}")
from collections import Counter
tc = Counter(s["type"] for s in scenes)
print("by type:", dict(tc))
print(f"frames={sum(s['durF'] for s in scenes)} ({sum(s['durF'] for s in scenes)/FPS:.1f}s vs VO {TOTAL:.1f}s)")
