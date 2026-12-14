#!/usr/bin/env python3
"""Wikimedia Commons downloader v5 — Category browsing + imageinfo + thumb CDN.
Avoids the rate-limited search API by browsing Commons categories.
Pipeline: commons category → commons imageinfo → thumb.wikimedia.org download"""
import json, os, subprocess, time, urllib.parse, re, html, sys, hashlib

HERE = os.path.dirname(os.path.abspath(__file__))
PUB  = os.path.join(HERE, "..", "..", "public", "tn")
slots = json.load(open(os.path.join(HERE, "photo_slots.json")))["slots"]
seen_slot = set(); uslots = []
for s in slots:
    if s["slot"] in seen_slot: continue
    seen_slot.add(s["slot"]); uslots.append(s)

CM_API = "https://commons.wikimedia.org/w/api.php"
OK_LIC = ("public domain","cc0","cc by","cc-by","pdm","no restrictions","pd-")

BAD = (
    "map","census","diagram","chart","seal","logo","coat of arms","flag of","document",
    " page","plan of","sketch","drawing","poster","postcard","ballot","letter","newspaper",
    "plaque","marker","schedule","enumeration","directory","atlas","survey","blueprint",
    "engraving","lithograph","handbill","broadside","manuscript",
    "confederate","forrest","ku klux","kkk","nathan bedford","lynching","execution",
    "shooting","murder","homicide","autopsy","corpse","body bag","crime scene","blood",
    "gore","wound","injury","accident","crash","wreck","war dead","casualty",
    "riot","protest","mugshot","arrest","slave","slavery","plantation","chain gang",
    "icon","svg","commons-logo","symbol","ambox","lock-","wikisource","edit-","padlock",
    "wiktionary","question book","flag_of","codex","increase","decrease","steady","stub",
    "arrow","nuvola","crystal","gnome-","oxygen-","circle-","pictogram","sign-","us-",
    "open_access","portal","wikinews","globe","wikidata","people_icon","user","wpproject",
    "1800","1850","1860","1870","1880","1890","1900","1906","1910","battles",
    "arkansas","mississippi","kentucky border","alabama border","georgia border",
    "floor plan","storm cellar","squatter",
)

UA = "Mozilla/5.0 (X11; Linux x86_64; rv:115.0) Gecko/20100101 Firefox/115.0"
PACE = 12  # seconds between slots (category browse is lighter than search)

# EDITORIAL category mapping: each slot → list of Commons categories to browse
SLOT_CATEGORIES = {
    # Memphis
    "memphis_neighborhood":    ["Memphis, Tennessee", "Neighborhoods of Memphis, Tennessee"],
    "rural_hospital_tn":       ["Hospitals in Tennessee", "Healthcare in Tennessee"],
    # Gatlinburg
    "gatlinburg_traffic":      ["Gatlinburg, Tennessee", "Streets in Tennessee"],
    # Clarksville
    "clarksville_traffic":     ["Clarksville, Tennessee", "Roads in Tennessee"],
    # Nashville
    "nashville_condos":        ["Nashville, Tennessee", "Buildings in Nashville, Tennessee"],
    "nashville_construction":  ["Nashville, Tennessee", "Construction in Tennessee"],
    "nashville_east":          ["Nashville, Tennessee", "East Nashville"],
    # Cookeville
    "cookeville_square":       ["Cookeville, Tennessee", "Putnam County, Tennessee"],
    "tennessee_grocery":       ["Stores in Tennessee", "Retail in Tennessee", "Tennessee"],
    "cookeville_neighborhood": ["Cookeville, Tennessee"],
    # Crossville
    "crossville_golf":         ["Crossville, Tennessee", "Cumberland County, Tennessee"],
    "plateau_overlook":        ["Cumberland Plateau", "Overlooks in Tennessee"],
    # Morristown
    "morristown_skymart":      ["Morristown, Tennessee", "Hamblen County, Tennessee"],
    "tennessee_factory":       ["Industry in Tennessee", "Factories in Tennessee", "Tennessee"],
    "hamblen_county":          ["Hamblen County, Tennessee"],
    "east_tennessee_town":     ["East Tennessee", "Cities in East Tennessee"],
    "tennessee_community":     ["Communities in Tennessee", "Tennessee"],
    "cherokee_lake_sunset":    ["Cherokee Lake", "Lakes of Tennessee"],
    "hamblen_countryside":     ["Hamblen County, Tennessee", "Rural Tennessee"],
    # Generic
    "tennessee_porch":         ["Houses in Tennessee", "Architecture of Tennessee"],
    "tennessee_happy_retirees":["People of Tennessee", "Tennessee"],
    "tennessee_for_sale":      ["Real estate in Tennessee", "Houses in Tennessee"],
    "tennessee_sunset_farm":   ["Farms in Tennessee", "Agriculture in Tennessee"],
    "intro_suburb":            ["Suburbs in Tennessee", "Residential areas in Tennessee"],
    "intro_road":              ["Roads in Tennessee", "Interstate highways in Tennessee"],
    "tn_ambulance":            ["Emergency services in Tennessee", "Ambulances in the United States"],
    "tn_closed_store":         ["Retail in Tennessee", "Buildings in Tennessee"],
    "tn_gas_station":          ["Gas stations in Tennessee", "Gas stations in the United States"],
    "tn_open_road":            ["Roads in Tennessee", "Interstate 40 in Tennessee"],
    # B-roll with specific categories
    "broll_00": ["Landscapes of Tennessee", "Great Smoky Mountains"],
    "broll_10": ["Historic buildings in Tennessee", "National Register of Historic Places in Tennessee"],
    "broll_12": ["Sunsets in Tennessee", "Skies of Tennessee"],
    "broll_13": ["Hills of Tennessee", "Middle Tennessee"],
    "broll_20": ["Landscapes of Tennessee", "East Tennessee"],
    "broll_22": ["Streets in Tennessee", "Small towns in Tennessee"],
    "broll_25": ["Farms in Tennessee", "Agriculture in Tennessee"],
    "broll_28": ["Barns in Tennessee", "Agriculture in Tennessee"],
    "broll_30": ["Downtown areas in Tennessee", "Town squares in Tennessee"],
    "broll_33": ["Hills of Tennessee", "Landscapes of Tennessee"],
    "broll_34": ["Courthouses in Tennessee"],
    "broll_35": ["Interstate highways in Tennessee", "Roads in Tennessee"],
    "broll_40": ["Great Smoky Mountains National Park", "Landscapes of Tennessee"],
    "broll_42": ["Jonesborough, Tennessee", "Streets in Tennessee"],
    "broll_43": ["Great Smoky Mountains", "Appalachian Mountains in Tennessee"],
    "broll_44": ["Tennessee River", "Rivers of Tennessee"],
    "broll_45": ["Farms in Tennessee", "Fields in Tennessee"],
    "broll_46": ["Forests of Tennessee", "Cherokee National Forest"],
    "broll_47": ["Autumn in Tennessee", "Fall foliage in Tennessee"],
    "broll_48": ["Barns in Tennessee", "Cades Cove"],
    "broll_49": ["Downtown areas in Tennessee", "Franklin, Tennessee"],
    "broll_50": ["Historic buildings in Tennessee", "The Hermitage (Nashville)"],
    "broll_51": ["Lakes of Tennessee", "Norris Lake"],
    "broll_52": ["Sunsets in Tennessee", "Great Smoky Mountains"],
    "broll_53": ["Hills of Tennessee", "Landscapes of Tennessee"],
    "broll_54": ["Courthouses in Tennessee"],
    "broll_55": ["Interstate highways in Tennessee"],
    "broll_56": ["Streams in Tennessee", "Obed Wild and Scenic River"],
    "broll_57": ["State parks of Tennessee", "Fall Creek Falls State Park"],
    "broll_58": ["Valleys of Tennessee", "Tennessee Valley"],
    "broll_59": ["Town squares in Tennessee"],
    "broll_60": ["Cades Cove", "Landscapes of Tennessee"],
    "broll_61": ["Roads in Tennessee", "Appalachian region of Tennessee"],
    "broll_62": ["Jonesborough, Tennessee", "Historic towns of Tennessee"],
    "broll_63": ["Roan Mountain (Tennessee)", "Mountains of Tennessee"],
    "broll_64": ["Rivers of Tennessee", "Hiwassee River"],
    "broll_65": ["Farms in Tennessee", "Agriculture in Tennessee"],
    "broll_66": ["Forests of Tennessee"],
    "broll_67": ["Autumn in Tennessee", "Great Smoky Mountains"],
    "broll_68": ["Barns in Tennessee", "Cades Cove"],
    "broll_69": ["Dandridge, Tennessee", "Historic towns of Tennessee"],
    "broll_70": ["Historic buildings in Tennessee", "Belle Meade Plantation"],
    "broll_71": ["Lakes of Tennessee", "Douglas Lake (Tennessee)"],
    "broll_72": ["Sunsets in Tennessee", "Landscapes of Tennessee"],
}

def curl_json(url, retries=2):
    for a in range(retries + 1):
        r = subprocess.run(["curl","-s","--max-time","45","-A",UA,url], capture_output=True, text=True)
        try:
            d = json.loads(r.stdout)
            return d
        except:
            if "too many requests" in (r.stdout or "").lower():
                print(f"  429, waiting 90s...", flush=True)
                time.sleep(90)
                continue
            if a < retries: time.sleep(5)
    return None

def get_category_files(category, limit=50):
    """Browse a Commons category for file titles."""
    url = CM_API + "?" + urllib.parse.urlencode({
        "action": "query", "format": "json",
        "list": "categorymembers",
        "cmtitle": f"Category:{category}",
        "cmtype": "file",
        "cmlimit": str(limit)
    })
    d = curl_json(url)
    if d and "query" in d:
        return [m["title"] for m in d["query"].get("categorymembers", [])]
    return []

def get_imageinfo_batch(titles):
    if not titles: return {}
    url = CM_API + "?" + urllib.parse.urlencode({
        "action": "query", "format": "json",
        "titles": "|".join(titles[:20]),
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": "1920"
    })
    d = curl_json(url)
    if not d or "query" not in d: return {}
    return d["query"].get("pages", {})

def build_thumb_url(title, width=1920):
    name = title.replace("File:", "").replace(" ", "_")
    md5 = hashlib.md5(name.encode()).hexdigest()
    return f"https://thumb.wikimedia.org/wikipedia/commons/thumb/{md5[0]}/{md5[:2]}/{urllib.parse.quote(name)}/{width}px-{urllib.parse.quote(name)}"

def curl_dl(url, path):
    for a in range(3):
        subprocess.run(["curl","-s","-L","--max-time","90","-A",UA,"-o",path,url], capture_output=True)
        if os.path.exists(path) and os.path.getsize(path) > 8000:
            sig = open(path,"rb").read(4)
            if sig[:2] == b"\xff\xd8":
                return True
            if sig[:4] == b"\x89PNG":
                # Convert PNG to JPEG
                tmp = path + ".png"
                os.rename(path, tmp)
                subprocess.run(["convert", tmp, "-quality", "90", path], capture_output=True)
                os.remove(tmp) if os.path.exists(tmp) else None
                if os.path.exists(path) and os.path.getsize(path) > 5000:
                    return True
            if os.path.exists(path): os.remove(path)
        elif os.path.exists(path):
            os.remove(path)
        time.sleep(3 + a*5)
    return False

def strip(s):
    return html.unescape(re.sub("<[^>]+>","",s or "")).strip()

def is_suitable(title, ii, used_titles):
    if ii.get("mime") not in ("image/jpeg","image/png"): return False
    w, h = ii.get("width",0) or 0, ii.get("height",0) or 0
    if w < 800: return False
    if title in used_titles: return False
    tl = title.lower()
    if any(b in tl for b in BAD): return False
    if h > w * 1.35: return False
    em = ii.get("extmetadata") or {}
    lic = (em.get("LicenseShortName",{}).get("value","")+" "+em.get("UsageTerms",{}).get("value","")).lower()
    if not any(k in lic for k in OK_LIC): return False
    desc = (em.get("ImageDescription",{}).get("value","")).lower()
    for gore in ["blood","murder","shooting","corpse","dead body","killed","lynching","execution","autopsy","gore","violence"]:
        if gore in desc: return False
    return True

# --- Main ---
man = json.load(open(os.path.join(PUB,"manifest.json"))) if os.path.exists(os.path.join(PUB,"manifest.json")) else {}
credpath = os.path.join(HERE, "credits.json")
cred = json.load(open(credpath)) if os.path.exists(credpath) else {}
used = set(c.get("title") for c in cred.values() if c.get("title"))
cat_cache = {}
gaps = []
ok_count = 0

for i, s in enumerate(uslots):
    slot, term = s["slot"], s["search"]
    path = os.path.join(PUB, slot + ".jpg")

    if os.path.exists(path) and os.path.getsize(path) > 5000:
        try:
            if open(path,"rb").read(2) in (b"\xff\xd8", b"\x89P"):
                man.setdefault(slot, {"file":slot+".jpg","kind":"photo","credit":cred.get(slot,{}).get("artist","")})
                continue
        except: pass

    # Get categories for this slot
    categories = SLOT_CATEGORIES.get(slot, ["Tennessee"])

    # Collect file titles from categories
    all_titles = []
    for cat in categories:
        if cat not in cat_cache:
            cat_cache[cat] = get_category_files(cat)
            time.sleep(3)
        all_titles.extend(cat_cache[cat])

    # Dedupe and pre-filter
    seen = set()
    img_titles = []
    for t in all_titles:
        if t in seen: continue
        seen.add(t)
        tl = t.lower()
        if not tl.endswith((".jpg",".jpeg",".png")): continue
        if any(b in tl for b in BAD): continue
        img_titles.append(t)

    if not img_titles:
        gaps.append(slot)
        print(f"[{i+1}/{len(uslots)}] gap {slot} (empty categories)", flush=True)
        time.sleep(PACE)
        continue

    # Get imageinfo in batches
    chosen = None
    for batch_start in range(0, min(len(img_titles), 60), 20):
        batch = img_titles[batch_start:batch_start+20]
        pages = get_imageinfo_batch(batch)
        time.sleep(3)
        if not pages: continue
        for pid, pdata in pages.items():
            ii = (pdata.get("imageinfo") or [{}])[0]
            t = pdata.get("title", "")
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
        print(f"[{i+1}/{len(uslots)}] gap {slot} (no suitable from {len(categories)} categories)", flush=True)

    json.dump(man, open(os.path.join(PUB,"manifest.json"),"w"), indent=1)
    json.dump(cred, open(credpath,"w"), indent=1)
    time.sleep(PACE)

json.dump([g for g in gaps if g not in man], open(os.path.join(HERE,"gaps.json"),"w"), indent=1)
have = len([1 for s in uslots if os.path.exists(os.path.join(PUB,s["slot"]+".jpg")) and os.path.getsize(os.path.join(PUB,s["slot"]+".jpg"))>5000])
print(f"\n=== DONE: have={have}/{len(uslots)} | new={ok_count} | gaps={len(uslots)-have} ===", flush=True)
