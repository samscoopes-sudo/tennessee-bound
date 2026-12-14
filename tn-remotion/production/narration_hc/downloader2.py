#!/usr/bin/env python3
"""Wikimedia Commons image downloader v2 — uses REST search + thumb CDN.
upload.wikimedia.org is 429'd; thumb.wikimedia.org works.
Resumable: skips slots whose public/tn/<slot>.jpg already exists."""
import json, os, subprocess, time, urllib.parse, re, html, sys, hashlib

HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "..", "..", "public", "tn")
slots = json.load(open(os.path.join(HERE, "photo_slots.json")))["slots"]
# dedupe
seen_slot = set(); uslots = []
for s in slots:
    if s["slot"] in seen_slot: continue
    seen_slot.add(s["slot"]); uslots.append(s)

REST = "https://commons.wikimedia.org/w/rest.php/v1/search/page"
API  = "https://commons.wikimedia.org/w/api.php"
OK   = ("public domain","cc0","cc by","cc-by","pdm","no restrictions","pd-")
BAD  = ("map","census","diagram","chart","seal","logo","coat of arms","flag of","document",
        " page","plan of","sketch","drawing","poster","postcard","ballot","letter","newspaper",
        "plaque","marker","schedule","enumeration","directory","atlas","survey","blueprint",
        "engraving","lithograph","battles","1906","1890","1900","handbill","broadside","manuscript",
        "confederate","forrest","ku klux","kkk","nathan bedford")
UA = "Mozilla/5.0 (X11; Linux x86_64; rv:115.0) Gecko/20100101 Firefox/115.0"
PACE = 20  # seconds between slots

def curl_json(url):
    for a in range(3):
        r = subprocess.run(["curl","-s","--max-time","45","-A",UA,url], capture_output=True, text=True)
        try:
            j = json.loads(r.stdout)
            return j
        except:
            pass
        time.sleep(5 + a*4)
    return None

def rest_search(term, limit=20):
    """Search via REST API (not rate-limited on this IP)."""
    url = REST + "?" + urllib.parse.urlencode({"q": term, "limit": limit})
    d = curl_json(url)
    if d and "pages" in d:
        return d["pages"]
    return []

def get_imageinfo(titles):
    """Get image info (URL, license, artist) via action API for specific files."""
    url = API + "?" + urllib.parse.urlencode({
        "action": "query", "format": "json",
        "titles": "|".join(titles[:10]),
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": "1920"
    })
    d = curl_json(url)
    if d and "query" in d:
        return d["query"].get("pages", {})
    return {}

def build_thumb_url(title, width=1920):
    """Build a thumb.wikimedia.org URL from a file title.
    File:Foo.jpg → commons/thumb/{h1}/{h2}/Foo.jpg/{width}px-Foo.jpg
    """
    # strip File: prefix
    name = title.replace("File:", "").replace(" ", "_")
    md5 = hashlib.md5(name.encode()).hexdigest()
    ext = name.rsplit(".", 1)[-1].lower()
    # PNG thumbnails are served as PNG
    thumb_ext = "jpg" if ext in ("jpg","jpeg") else ext
    thumb_name = f"{width}px-{name}"
    if ext == "png":
        thumb_name = f"{width}px-{name}.jpg"  # Wikimedia converts PNG thumbnails to JPG
    return f"https://thumb.wikimedia.org/wikipedia/commons/thumb/{md5[0]}/{md5[:2]}/{urllib.parse.quote(name)}/{urllib.parse.quote(thumb_name)}"

def curl_dl(url, path):
    """Download from thumb.wikimedia.org."""
    for a in range(3):
        r = subprocess.run(["curl","-s","-L","--max-time","90","-A",UA,"-o",path,
                            "-w","%{http_code}",url], capture_output=True, text=True)
        code = r.stdout.strip()
        if os.path.exists(path) and os.path.getsize(path) > 5000:
            with open(path,"rb") as fh:
                sig = fh.read(4)
                if sig[:2] == b"\xff\xd8":  # JPEG
                    return True
                if sig[:4] == b"\x89PNG":  # PNG is OK too
                    return True
            os.remove(path)
        elif os.path.exists(path):
            os.remove(path)
        if code == "429":
            print(f"  429 on attempt {a+1}, waiting...", flush=True)
            time.sleep(30 + a*30)
        else:
            time.sleep(3 + a*3)
    return False

def strip(s):
    return html.unescape(re.sub("<[^>]+>","", s or "")).strip()

# Load existing state
man = json.load(open(os.path.join(PUB,"manifest.json"))) if os.path.exists(os.path.join(PUB,"manifest.json")) else {}
credpath = os.path.join(HERE,"credits.json")
cred = json.load(open(credpath)) if os.path.exists(credpath) else {}
used = set(c.get("title") for c in cred.values() if c.get("title"))

gaps = []
for i, s in enumerate(uslots):
    slot, term = s["slot"], s["search"]
    path = os.path.join(PUB, slot + ".jpg")
    # Skip existing valid images
    if os.path.exists(path) and os.path.getsize(path) > 5000:
        try:
            if open(path,"rb").read(2) == b"\xff\xd8":
                man.setdefault(slot, {"file": slot+".jpg","kind":"photo","credit": cred.get(slot,{}).get("artist","")})
                continue
        except:
            pass

    # --- Strategy 1: Use cached URL from credits.json (download only, no search) ---
    if slot in cred and cred[slot].get("title"):
        thumb_url = build_thumb_url(cred[slot]["title"])
        if curl_dl(thumb_url, path):
            man[slot] = {"file":slot+".jpg","kind":"photo","credit":f"{cred[slot].get('artist','Unknown')} / {cred[slot].get('license','')} — Wikimedia Commons"}
            print(f"[{i+1}/{len(uslots)}] OK  {slot} (cached)", flush=True)
            json.dump(man, open(os.path.join(PUB,"manifest.json"),"w"), indent=1)
            json.dump(cred, open(credpath,"w"), indent=1)
            time.sleep(PACE)
            continue

    # --- Strategy 2: REST search (not 429'd) + imageinfo (not 429'd) + thumb download ---
    pages = rest_search(term)
    # Filter to File: namespace images
    candidates = [p for p in pages if p.get("key","").startswith("File:") and
                  (p["key"].lower().endswith(".jpg") or p["key"].lower().endswith(".jpeg") or p["key"].lower().endswith(".png"))]

    if not candidates:
        gaps.append(slot)
        print(f"[{i+1}/{len(uslots)}] gap {slot} (no REST results for: {term})", flush=True)
        time.sleep(PACE)
        continue

    # Get imageinfo for the candidates (batch of up to 10)
    titles = [p["title"] for p in candidates[:10]]
    info_pages = get_imageinfo(titles)

    chosen = None
    for p in info_pages.values():
        ii = (p.get("imageinfo") or [{}])[0]
        if ii.get("mime") not in ("image/jpeg","image/png"):
            continue
        if ii.get("width",0) < 800:
            continue
        t = p.get("title","")
        if t in used:
            continue
        if any(b in t.lower() for b in BAD):
            continue
        # skip tall document/page scans
        if ii.get("height",0) > ii.get("width",1) * 1.35:
            continue
        em = ii.get("extmetadata") or {}
        lic = (em.get("LicenseShortName",{}).get("value","") + " " + em.get("UsageTerms",{}).get("value","")).lower()
        if not any(k in lic for k in OK):
            continue
        artist = strip(em.get("Artist",{}).get("value","")) or "Unknown"
        license_str = strip(em.get("LicenseShortName",{}).get("value","")) or "see page"
        chosen = {"title": t, "artist": artist, "license": license_str,
                  "descurl": ii.get("descriptionurl",""),
                  "width": ii.get("width",0), "height": ii.get("height",0)}
        break

    if not chosen:
        gaps.append(slot)
        print(f"[{i+1}/{len(uslots)}] gap {slot} (no suitable image for: {term})", flush=True)
        time.sleep(PACE)
        continue

    # Download via thumb.wikimedia.org
    thumb_url = build_thumb_url(chosen["title"])
    if curl_dl(thumb_url, path):
        used.add(chosen["title"])
        man[slot] = {"file":slot+".jpg","kind":"photo","credit":f"{chosen['artist']} / {chosen['license']} — Wikimedia Commons"}
        cred[slot] = chosen
        print(f"[{i+1}/{len(uslots)}] OK  {slot}", flush=True)
    else:
        # Try the original URL from imageinfo as fallback
        gaps.append(slot)
        print(f"[{i+1}/{len(uslots)}] gap {slot} (download failed)", flush=True)

    json.dump(man, open(os.path.join(PUB,"manifest.json"),"w"), indent=1)
    json.dump(cred, open(credpath,"w"), indent=1)
    time.sleep(PACE)

# Final summary
json.dump([g for g in gaps if g not in man], open(os.path.join(HERE,"gaps.json"),"w"), indent=1)
have = len([1 for s in uslots if os.path.exists(os.path.join(PUB,s["slot"]+".jpg")) and os.path.getsize(os.path.join(PUB,s["slot"]+".jpg"))>5000])
print(f"\nDONE have={have}/{len(uslots)} remaining_gaps={len(uslots)-have}", flush=True)
