#!/usr/bin/env python3
"""Wikimedia Commons downloader v3 — Wikipedia article images + thumb CDN.
Avoids the rate-limited search API by pulling images from Wikipedia articles.
Uses: en.wikipedia.org (images list) → commons.wikimedia.org (imageinfo) → thumb.wikimedia.org (download)
All three endpoints are confirmed working."""
import json, os, subprocess, time, urllib.parse, re, html, sys, hashlib

HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "..", "..", "public", "tn")
slots = json.load(open(os.path.join(HERE, "photo_slots.json")))["slots"]
seen_slot = set(); uslots = []
for s in slots:
    if s["slot"] in seen_slot: continue
    seen_slot.add(s["slot"]); uslots.append(s)

EN_API  = "https://en.wikipedia.org/w/api.php"
CM_API  = "https://commons.wikimedia.org/w/api.php"
OK      = ("public domain","cc0","cc by","cc-by","pdm","no restrictions","pd-")
BAD     = ("map","census","diagram","chart","seal","logo","coat of arms","flag of","document",
           " page","plan of","sketch","drawing","poster","postcard","ballot","letter","newspaper",
           "plaque","marker","schedule","enumeration","directory","atlas","survey","blueprint",
           "engraving","lithograph","battles","1906","1890","1900","handbill","broadside","manuscript",
           "confederate","forrest","ku klux","kkk","nathan bedford","icon","svg","commons-logo",
           "symbol","ambox","lock-","wikisource","edit-","padlock","wiktionary","question book",
           "flag_of","codex","increase","decrease","steady","stub","arrow","nuvola","crystal",
           "gnome-","oxygen-","circle-","pictogram","sign-","us-")
UA = "Mozilla/5.0 (X11; Linux x86_64; rv:115.0) Gecko/20100101 Firefox/115.0"
PACE = 25  # 25s between slots to stay under Wikimedia rate limit

# Map slots to Wikipedia articles they should source from
ARTICLE_MAP = {
    # Memphis section
    "memphis": "Memphis, Tennessee",
    "shelby": "Shelby County, Tennessee",
    "beale": "Beale Street",
    "graceland": "Graceland",
    # Jellico section
    "jellico": "Jellico, Tennessee",
    "campbell": "Campbell County, Tennessee",
    # Gatlinburg section
    "gatlinburg": "Gatlinburg, Tennessee",
    "pigeon_forge": "Pigeon Forge, Tennessee",
    "great_smoky": "Great Smoky Mountains National Park",
    "smoky": "Great Smoky Mountains",
    "sevier": "Sevier County, Tennessee",
    "dollywood": "Dollywood",
    # Clarksville section
    "clarksville": "Clarksville, Tennessee",
    "fort_campbell": "Fort Campbell",
    "montgomery_county": "Montgomery County, Tennessee",
    # Linden section
    "linden": "Linden, Tennessee",
    "perry_county": "Perry County, Tennessee",
    # Nashville section
    "nashville": "Nashville, Tennessee",
    "davidson_county": "Davidson County, Tennessee",
    "broadway": "Broadway (Nashville)",
    # Erwin section
    "erwin": "Erwin, Tennessee",
    "unicoi": "Unicoi County, Tennessee",
    "appalachian": "Appalachian Trail",
    "nolichucky": "Nolichucky River",
    # Cookeville section
    "cookeville": "Cookeville, Tennessee",
    "putnam_county": "Putnam County, Tennessee",
    "tennessee_tech": "Tennessee Technological University",
    "cumberland": "Cumberland Plateau",
    # Crossville section
    "crossville": "Crossville, Tennessee",
    "cumberland_county": "Cumberland County, Tennessee",
    "cumberland_plateau": "Cumberland Plateau",
    "plateau": "Cumberland Plateau",
    "fairfield_glade": "Fairfield Glade, Tennessee",
    # Morristown section
    "morristown": "Morristown, Tennessee",
    "hamblen": "Hamblen County, Tennessee",
    "cherokee_lake": "Cherokee Lake",
    "lakeway": "Lakeway Area",
    # General Tennessee
    "tennessee": "Tennessee",
    "east_tennessee": "East Tennessee",
    "middle_tennessee": "Middle Tennessee",
    "tn": "Tennessee",
}

def curl_json(url, retries=2):
    for a in range(retries + 1):
        r = subprocess.run(["curl","-s","--max-time","45","-A",UA,url], capture_output=True, text=True)
        try:
            return json.loads(r.stdout)
        except:
            if a < retries: time.sleep(3)
    return None

def get_article_images(article, limit=50):
    """Get all image filenames from a Wikipedia article."""
    url = EN_API + "?" + urllib.parse.urlencode({
        "action": "query", "format": "json",
        "titles": article,
        "prop": "images",
        "imlimit": str(limit)
    })
    d = curl_json(url)
    if not d or "query" not in d: return []
    images = []
    for page in d["query"].get("pages", {}).values():
        for img in page.get("images", []):
            images.append(img["title"])
    return images

def get_imageinfo_batch(titles):
    """Get imageinfo for a batch of files from Commons."""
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
    ext = name.rsplit(".", 1)[-1].lower()
    if ext in ("jpg","jpeg"):
        thumb_name = f"{width}px-{name}"
    elif ext == "png":
        thumb_name = f"{width}px-{name}"  # wikimedia serves PNG thumbs as PNG
    else:
        thumb_name = f"{width}px-{name}"
    return f"https://thumb.wikimedia.org/wikipedia/commons/thumb/{md5[0]}/{md5[:2]}/{urllib.parse.quote(name)}/{urllib.parse.quote(thumb_name)}"

def curl_dl(url, path):
    for a in range(3):
        subprocess.run(["curl","-s","-L","--max-time","90","-A",UA,"-o",path,
                        "-w","%{http_code}",url], capture_output=True, text=True)
        if os.path.exists(path) and os.path.getsize(path) > 5000:
            with open(path,"rb") as fh:
                sig = fh.read(4)
                if sig[:2] == b"\xff\xd8" or sig[:4] == b"\x89PNG":
                    return True
            os.remove(path)
        elif os.path.exists(path):
            os.remove(path)
        time.sleep(3 + a*5)
    return False

def strip(s):
    return html.unescape(re.sub("<[^>]+>","", s or "")).strip()

def find_article_for_slot(slot_name, search_term):
    """Find the best Wikipedia article for this slot."""
    # Try direct match from ARTICLE_MAP
    for key, article in ARTICLE_MAP.items():
        if key in slot_name.lower():
            return article
    # Try extracting place name from search term
    # e.g. "Memphis Tennessee downtown" → "Memphis, Tennessee"
    for town in ["Memphis","Jellico","Gatlinburg","Pigeon Forge","Clarksville","Linden",
                 "Nashville","Erwin","Cookeville","Crossville","Morristown"]:
        if town.lower() in search_term.lower():
            return f"{town}, Tennessee"
    return "Tennessee"

def filter_image(title, ii, used_titles):
    """Check if an image is suitable."""
    if ii.get("mime") not in ("image/jpeg","image/png"): return False
    if ii.get("width",0) < 800: return False
    if title in used_titles: return False
    tl = title.lower()
    if any(b in tl for b in BAD): return False
    if ii.get("height",0) > ii.get("width",1) * 1.35: return False
    em = ii.get("extmetadata") or {}
    lic = (em.get("LicenseShortName",{}).get("value","") + " " + em.get("UsageTerms",{}).get("value","")).lower()
    if not any(k in lic for k in OK): return False
    return True

# --- Main loop ---
man = json.load(open(os.path.join(PUB,"manifest.json"))) if os.path.exists(os.path.join(PUB,"manifest.json")) else {}
credpath = os.path.join(HERE,"credits.json")
cred = json.load(open(credpath)) if os.path.exists(credpath) else {}
used = set(c.get("title") for c in cred.values() if c.get("title"))

# Cache article images to avoid re-fetching same article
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
                man.setdefault(slot, {"file": slot+".jpg","kind":"photo","credit": cred.get(slot,{}).get("artist","")})
                continue
        except: pass

    # Strategy 1: Cached credit URL → build thumb URL and download
    if slot in cred and cred[slot].get("title"):
        thumb_url = build_thumb_url(cred[slot]["title"])
        if curl_dl(thumb_url, path):
            man[slot] = {"file":slot+".jpg","kind":"photo","credit":f"{cred[slot].get('artist','Unknown')} / {cred[slot].get('license','')} — Wikimedia Commons"}
            ok_count += 1
            print(f"[{i+1}/{len(uslots)}] OK  {slot} (cached credit)", flush=True)
            json.dump(man, open(os.path.join(PUB,"manifest.json"),"w"), indent=1)
            json.dump(cred, open(credpath,"w"), indent=1)
            time.sleep(PACE)
            continue

    # Strategy 2: Wikipedia article images
    article = find_article_for_slot(slot, term)
    if article not in article_cache:
        article_cache[article] = get_article_images(article)
        time.sleep(3)  # gentle pace between API calls

    img_titles = article_cache[article]
    # Filter to actual image files (not SVGs, icons, etc)
    img_titles = [t for t in img_titles if t.lower().endswith((".jpg",".jpeg",".png"))
                  and not any(b in t.lower() for b in BAD)]

    chosen = None
    # Check in batches of 20
    for batch_start in range(0, len(img_titles), 20):
        batch = img_titles[batch_start:batch_start+20]
        pages = get_imageinfo_batch(batch)
        time.sleep(3)
        for pid, pdata in pages.items():
            ii = (pdata.get("imageinfo") or [{}])[0]
            t = pdata.get("title", "")
            if not filter_image(t, ii, used): continue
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
            print(f"[{i+1}/{len(uslots)}] OK  {slot} ← {article}", flush=True)
        else:
            gaps.append(slot)
            print(f"[{i+1}/{len(uslots)}] gap {slot} (thumb dl failed)", flush=True)
    else:
        gaps.append(slot)
        print(f"[{i+1}/{len(uslots)}] gap {slot} (no suitable from {article})", flush=True)

    json.dump(man, open(os.path.join(PUB,"manifest.json"),"w"), indent=1)
    json.dump(cred, open(credpath,"w"), indent=1)
    time.sleep(PACE)

json.dump([g for g in gaps if g not in man], open(os.path.join(HERE,"gaps.json"),"w"), indent=1)
have = len([1 for s in uslots if os.path.exists(os.path.join(PUB,s["slot"]+".jpg")) and os.path.getsize(os.path.join(PUB,s["slot"]+".jpg"))>5000])
print(f"\n=== DONE: have={have}/{len(uslots)} | new this run={ok_count} | remaining_gaps={len(uslots)-have} ===", flush=True)
