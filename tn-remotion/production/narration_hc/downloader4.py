#!/usr/bin/env python3
"""Wikimedia Commons downloader v4 — EDITORIAL approach.
Each slot has curated Wikipedia articles + fallback search terms.
Pipeline: en.wikipedia.org (article images) → commons.wikimedia.org (imageinfo) → thumb.wikimedia.org (download)
Gore/violence/controversy filters. Script-matched. PG only."""
import json, os, subprocess, time, urllib.parse, re, html, sys, hashlib

HERE = os.path.dirname(os.path.abspath(__file__))
PUB  = os.path.join(HERE, "..", "..", "public", "tn")
slots = json.load(open(os.path.join(HERE, "photo_slots.json")))["slots"]
seen_slot = set(); uslots = []
for s in slots:
    if s["slot"] in seen_slot: continue
    seen_slot.add(s["slot"]); uslots.append(s)

EN_API = "https://en.wikipedia.org/w/api.php"
CM_API = "https://commons.wikimedia.org/w/api.php"

# Strict license allowlist
OK_LIC = ("public domain","cc0","cc by","cc-by","pdm","no restrictions","pd-")

# Safety + quality BAD title filters (expanded for gore/violence/controversy)
BAD = (
    # Document/diagram types
    "map","census","diagram","chart","seal","logo","coat of arms","flag of","document",
    " page","plan of","sketch","drawing","poster","postcard","ballot","letter","newspaper",
    "plaque","marker","schedule","enumeration","directory","atlas","survey","blueprint",
    "engraving","lithograph","handbill","broadside","manuscript",
    # Violence/gore/controversy
    "confederate","forrest","ku klux","kkk","nathan bedford","lynching","execution",
    "shooting","murder","homicide","autopsy","corpse","body bag","crime scene","blood",
    "gore","wound","injury","accident scene","crash","wreck","war dead","casualty",
    "riot","protest","mugshot","arrest","slave","slavery","plantation","chain gang",
    # Wikipedia UI elements
    "icon","svg","commons-logo","symbol","ambox","lock-","wikisource","edit-","padlock",
    "wiktionary","question book","flag_of","codex","increase","decrease","steady","stub",
    "arrow","nuvola","crystal","gnome-","oxygen-","circle-","pictogram","sign-","us-",
    "open_access","portal","wikinews","globe","wikidata","people_icon","user","wpproject",
    # Historical images unlikely to match modern TN
    "1800","1850","1860","1870","1880","1890","1900","1906","1910","battles",
    # Out of state
    "arkansas","mississippi","kentucky","alabama","georgia","virginia","carolina",
)

UA = "Mozilla/5.0 (X11; Linux x86_64; rv:115.0) Gecko/20100101 Firefox/115.0"
PACE = 20

# EDITORIAL: Map each slot to relevant Wikipedia articles (ordered by relevance)
# An editor would pull from these specific articles for each visual need
SLOT_ARTICLES = {
    # === Section 1: Memphis ===
    "memphis_neighborhood":    ["Memphis, Tennessee", "Shelby County, Tennessee"],
    "rural_hospital_tn":       ["Hospital", "Rural health", "Healthcare in Tennessee"],
    # === Section 3: Gatlinburg ===
    "gatlinburg_cabins":       ["Gatlinburg, Tennessee", "Great Smoky Mountains National Park"],
    "gatlinburg_crowd":        ["Gatlinburg, Tennessee", "Pigeon Forge, Tennessee"],
    "gatlinburg_traffic":      ["Gatlinburg, Tennessee", "Sevier County, Tennessee"],
    # === Section 4: Clarksville ===
    "fort_campbell":           ["Fort Campbell", "Clarksville, Tennessee"],
    "clarksville_traffic":     ["Clarksville, Tennessee", "Montgomery County, Tennessee"],
    # === Section 5: Linden ===
    "linden_courthouse":       ["Linden, Tennessee", "Perry County, Tennessee"],
    "perry_county_road":       ["Perry County, Tennessee"],
    # === Section 6: Nashville ===
    "nashville_broadway":      ["Nashville, Tennessee", "Broadway (Nashville, Tennessee)"],
    "nashville_construction":  ["Nashville, Tennessee", "Construction in Nashville"],
    "nashville_east":          ["East Nashville", "Nashville, Tennessee"],
    "nashville_condos":        ["Nashville, Tennessee"],
    # === Section 7: Erwin ===
    "unicoi_county":           ["Unicoi County, Tennessee", "Erwin, Tennessee"],
    "unicoi_mountains_fog":    ["Unaka Mountains", "Unicoi County, Tennessee"],
    # === Section 8: Cookeville ===
    "cookeville_square":       ["Cookeville, Tennessee", "Putnam County, Tennessee"],
    "tennessee_grocery":       ["Tennessee", "Grocery store"],
    "cookeville_neighborhood": ["Cookeville, Tennessee"],
    # === Section 9: Crossville ===
    "cumberland_plateau_cookeville": ["Cumberland Plateau", "Cookeville, Tennessee"],
    "cumberland_plateau":      ["Cumberland Plateau"],
    "plateau_winter":          ["Cumberland Plateau", "Crossville, Tennessee"],
    "crossville_golf":         ["Crossville, Tennessee", "Fairfield Glade, Tennessee"],
    "plateau_overlook":        ["Cumberland Plateau", "Crossville, Tennessee"],
    # === Section 10: Morristown ===
    "morristown_skymart":      ["Morristown, Tennessee", "Hamblen County, Tennessee"],
    "tennessee_factory":       ["Tennessee", "Manufacturing in Tennessee"],
    "hamblen_county":          ["Hamblen County, Tennessee", "Morristown, Tennessee"],
    "east_tennessee_town":     ["East Tennessee", "Greeneville, Tennessee", "Rogersville, Tennessee"],
    "tennessee_community":     ["Tennessee", "Small town"],
    "cherokee_lake_sunset":    ["Cherokee Lake", "Hamblen County, Tennessee"],
    "hamblen_countryside":     ["Hamblen County, Tennessee"],
    # === Generic / Intro / CTA ===
    "tennessee_porch":         ["Tennessee", "Appalachian culture"],
    "tennessee_happy_retirees":["Retirement", "Tennessee"],
    "tennessee_for_sale":      ["Real estate", "Tennessee"],
    "tennessee_sunset_farm":   ["Tennessee", "Agriculture in Tennessee"],
    "intro_suburb":            ["Tennessee", "Suburbs"],
    "intro_road":              ["Tennessee", "Interstate 40 in Tennessee"],
    "tn_ambulance":            ["Ambulance", "Emergency medical services"],
    "tn_closed_store":         ["Tennessee", "Retail apocalypse"],
    "tn_suburb_street":        ["Tennessee", "Suburbs"],
    "tn_gas_station":          ["Gas station", "Tennessee"],
    "tn_open_road":            ["Tennessee", "Interstate 40 in Tennessee"],
    # === B-roll: mapped to specific TN scenery articles ===
    "broll_00": ["Tennessee", "Great Smoky Mountains"],
    "broll_05": ["Agriculture in Tennessee", "Tennessee"],
    "broll_06": ["Forests of Tennessee", "Cherokee National Forest"],
    "broll_08": ["Agriculture in Tennessee", "Tennessee"],
    "broll_10": ["Tennessee", "National Register of Historic Places listings in Tennessee"],
    "broll_12": ["Tennessee", "Great Smoky Mountains"],
    "broll_13": ["Tennessee", "Middle Tennessee"],
    "broll_20": ["Tennessee", "East Tennessee"],
    "broll_21": ["Agriculture in Tennessee", "Tennessee"],
    "broll_22": ["Tennessee", "Main Street America"],
    "broll_25": ["Agriculture in Tennessee", "Tennessee"],
    "broll_28": ["Agriculture in Tennessee", "Tennessee"],
    "broll_30": ["Tennessee", "Courthouse square"],
    "broll_32": ["Tennessee", "Great Smoky Mountains"],
    "broll_33": ["Tennessee", "Middle Tennessee"],
    "broll_34": ["Tennessee", "List of counties in Tennessee"],
    "broll_35": ["Tennessee", "Interstate 40 in Tennessee"],
    "broll_36": ["Tennessee", "Obed Wild and Scenic River"],
    "broll_40": ["Tennessee", "Great Smoky Mountains National Park"],
    "broll_42": ["Tennessee", "Jonesborough, Tennessee"],
    "broll_43": ["Great Smoky Mountains", "Appalachian Mountains"],
    "broll_44": ["Tennessee River", "Cumberland River"],
    "broll_45": ["Agriculture in Tennessee", "Tennessee"],
    "broll_46": ["Cherokee National Forest", "Tennessee"],
    "broll_47": ["Great Smoky Mountains", "Autumn leaf color"],
    "broll_48": ["Agriculture in Tennessee", "Tennessee"],
    "broll_49": ["Tennessee", "Franklin, Tennessee"],
    "broll_50": ["Tennessee", "The Hermitage (Nashville, Tennessee)"],
    "broll_51": ["Norris Lake", "Cherokee Lake", "Tennessee"],
    "broll_52": ["Tennessee", "Great Smoky Mountains"],
    "broll_53": ["Tennessee", "Middle Tennessee"],
    "broll_54": ["Tennessee", "Courthouse square"],
    "broll_55": ["Tennessee", "Interstate 40 in Tennessee", "Interstate 75 in Tennessee"],
    "broll_56": ["Obed Wild and Scenic River", "Tennessee"],
    "broll_57": ["Tennessee state parks", "Fall Creek Falls State Park"],
    "broll_58": ["Tennessee", "Tennessee Valley"],
    "broll_59": ["Tennessee", "Courthouse square"],
    "broll_60": ["Tennessee", "Cades Cove"],
    "broll_61": ["Tennessee", "Appalachian Mountains"],
    "broll_62": ["Tennessee", "Jonesborough, Tennessee"],
    "broll_63": ["Great Smoky Mountains", "Roan Mountain (Roan Highlands)"],
    "broll_64": ["Tennessee River", "Hiwassee River"],
    "broll_65": ["Agriculture in Tennessee", "Tennessee"],
    "broll_66": ["Cherokee National Forest", "Tennessee"],
    "broll_67": ["Great Smoky Mountains", "Blue Ridge Parkway"],
    "broll_68": ["Agriculture in Tennessee", "Cades Cove"],
    "broll_69": ["Tennessee", "Dandridge, Tennessee"],
    "broll_70": ["Tennessee", "Belle Meade (plantation)"],
    "broll_71": ["Douglas Lake (Tennessee)", "Watts Bar Lake"],
    "broll_72": ["Tennessee", "Great Smoky Mountains"],
}

def curl_json(url, retries=2):
    for a in range(retries + 1):
        r = subprocess.run(["curl","-s","--max-time","45","-A",UA,url], capture_output=True, text=True)
        try:
            d = json.loads(r.stdout)
            # Check for rate limit
            if "error" in d and "ratelimit" in str(d.get("error",{}).get("code","")):
                print(f"  rate-limited, waiting 90s...", flush=True)
                time.sleep(90)
                continue
            return d
        except:
            # Might be HTML error page (rate limit)
            if "too many requests" in r.stdout.lower():
                print(f"  429 text response, waiting 90s...", flush=True)
                time.sleep(90)
                continue
            if a < retries: time.sleep(5)
    return None

def get_article_images(article, limit=50):
    url = EN_API + "?" + urllib.parse.urlencode({
        "action":"query","format":"json","titles":article,
        "prop":"images","imlimit":str(limit)
    })
    d = curl_json(url)
    if not d or "query" not in d: return []
    images = []
    for page in d["query"].get("pages",{}).values():
        for img in page.get("images",[]):
            images.append(img["title"])
    return images

def get_imageinfo_batch(titles):
    if not titles: return {}
    url = CM_API + "?" + urllib.parse.urlencode({
        "action":"query","format":"json","titles":"|".join(titles[:20]),
        "prop":"imageinfo","iiprop":"url|size|mime|extmetadata","iiurlwidth":"1920"
    })
    d = curl_json(url)
    if not d or "query" not in d: return {}
    return d["query"].get("pages",{})

def build_thumb_url(title, width=1920):
    name = title.replace("File:","").replace(" ","_")
    md5 = hashlib.md5(name.encode()).hexdigest()
    return f"https://thumb.wikimedia.org/wikipedia/commons/thumb/{md5[0]}/{md5[:2]}/{urllib.parse.quote(name)}/{width}px-{urllib.parse.quote(name)}"

def curl_dl(url, path):
    for a in range(3):
        subprocess.run(["curl","-s","-L","--max-time","90","-A",UA,"-o",path,url],
                       capture_output=True, text=True)
        if os.path.exists(path) and os.path.getsize(path) > 8000:
            with open(path,"rb") as fh:
                sig = fh.read(4)
                if sig[:2] == b"\xff\xd8" or sig[:4] == b"\x89PNG":
                    return True
            os.remove(path)
        elif os.path.exists(path):
            os.remove(path)
        if a < 2: time.sleep(5 + a*10)
    return False

def strip(s):
    return html.unescape(re.sub("<[^>]+>","",s or "")).strip()

def is_suitable(title, ii, used_titles):
    """Editorial quality check: is this image PG, relevant, photo-quality?"""
    if ii.get("mime") not in ("image/jpeg","image/png"): return False
    w, h = ii.get("width",0) or 0, ii.get("height",0) or 0
    if w < 800: return False
    if title in used_titles: return False
    tl = title.lower()
    if any(b in tl for b in BAD): return False
    # Skip portrait/tall images (documents, portraits)
    if h > w * 1.35: return False
    # License check
    em = ii.get("extmetadata") or {}
    lic = (em.get("LicenseShortName",{}).get("value","")+" "+em.get("UsageTerms",{}).get("value","")).lower()
    if not any(k in lic for k in OK_LIC): return False
    # Prefer photos: skip obvious non-photo content by description
    desc = (em.get("ImageDescription",{}).get("value","")).lower()
    for gore_term in ["blood","murder","shooting","corpse","dead","killed","lynching","execution","autopsy","gore"]:
        if gore_term in desc: return False
    return True

# --- Main ---
man = json.load(open(os.path.join(PUB,"manifest.json"))) if os.path.exists(os.path.join(PUB,"manifest.json")) else {}
credpath = os.path.join(HERE,"credits.json")
cred = json.load(open(credpath)) if os.path.exists(credpath) else {}
used = set(c.get("title") for c in cred.values() if c.get("title"))
article_cache = {}
gaps = []
ok_count = 0

for i, s in enumerate(uslots):
    slot, term = s["slot"], s["search"]
    path = os.path.join(PUB, slot + ".jpg")

    # Skip existing valid images
    if os.path.exists(path) and os.path.getsize(path) > 5000:
        try:
            if open(path,"rb").read(2) in (b"\xff\xd8", b"\x89P"):
                man.setdefault(slot, {"file":slot+".jpg","kind":"photo","credit":cred.get(slot,{}).get("artist","")})
                continue
        except: pass

    # Strategy 1: Cached credit → build thumb URL and download directly
    if slot in cred and cred[slot].get("title"):
        # Verify the cached title isn't in our BAD list
        cached_title = cred[slot]["title"].lower()
        if not any(b in cached_title for b in BAD):
            thumb_url = build_thumb_url(cred[slot]["title"])
            if curl_dl(thumb_url, path):
                man[slot] = {"file":slot+".jpg","kind":"photo","credit":f"{cred[slot].get('artist','Unknown')} / {cred[slot].get('license','')} — Wikimedia Commons"}
                ok_count += 1
                print(f"[{i+1}/{len(uslots)}] OK  {slot} (cached)", flush=True)
                json.dump(man, open(os.path.join(PUB,"manifest.json"),"w"), indent=1)
                json.dump(cred, open(credpath,"w"), indent=1)
                time.sleep(PACE)
                continue

    # Strategy 2: Pull images from curated Wikipedia articles
    articles = SLOT_ARTICLES.get(slot, ["Tennessee"])
    all_imgs = []
    for article in articles:
        if article not in article_cache:
            article_cache[article] = get_article_images(article)
            time.sleep(3)
        all_imgs.extend(article_cache[article])

    # Dedupe and filter obvious junk from titles
    seen = set()
    img_titles = []
    for t in all_imgs:
        if t in seen: continue
        seen.add(t)
        tl = t.lower()
        if not tl.endswith((".jpg",".jpeg",".png")): continue
        if any(b in tl for b in BAD): continue
        img_titles.append(t)

    chosen = None
    for batch_start in range(0, len(img_titles), 20):
        batch = img_titles[batch_start:batch_start+20]
        pages = get_imageinfo_batch(batch)
        time.sleep(3)
        if not pages: continue
        for pid, pdata in pages.items():
            ii = (pdata.get("imageinfo") or [{}])[0]
            t = pdata.get("title","")
            if not is_suitable(t, ii, used): continue
            em = ii.get("extmetadata") or {}
            chosen = {
                "title": t,
                "artist": strip(em.get("Artist",{}).get("value","")) or "Unknown",
                "license": strip(em.get("LicenseShortName",{}).get("value","")) or "see page",
                "descurl": ii.get("descriptionurl",""),
            }
            break
        if chosen: break

    if chosen:
        thumb_url = build_thumb_url(chosen["title"])
        if curl_dl(thumb_url, path):
            used.add(chosen["title"])
            man[slot] = {"file":slot+".jpg","kind":"photo","credit":f"{chosen['artist']} / {chosen['license']} — Wikimedia Commons"}
            cred[slot] = chosen
            ok_count += 1
            print(f"[{i+1}/{len(uslots)}] OK  {slot}", flush=True)
        else:
            gaps.append(slot)
            print(f"[{i+1}/{len(uslots)}] gap {slot} (download failed)", flush=True)
    else:
        gaps.append(slot)
        print(f"[{i+1}/{len(uslots)}] gap {slot} (no match from {len(articles)} articles)", flush=True)

    json.dump(man, open(os.path.join(PUB,"manifest.json"),"w"), indent=1)
    json.dump(cred, open(credpath,"w"), indent=1)
    time.sleep(PACE)

json.dump([g for g in gaps if g not in man], open(os.path.join(HERE,"gaps.json"),"w"), indent=1)
have = len([1 for s in uslots if os.path.exists(os.path.join(PUB,s["slot"]+".jpg")) and os.path.getsize(os.path.join(PUB,s["slot"]+".jpg"))>5000])
print(f"\n=== DONE: have={have}/{len(uslots)} | new this run={ok_count} | gaps={len(uslots)-have} ===", flush=True)
