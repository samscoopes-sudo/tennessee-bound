#!/usr/bin/env python3
"""
Tennessee Bound — asset fetcher.  RUN THIS ON YOUR OWN MACHINE (not the sandbox;
the sandbox is IP-blocked for Wikimedia/LoC).  Pure Python 3 standard library — no pip installs.

What it does:
  1. Downloads deterministic EXACT public-domain files (TN county-highlight maps,
     NARA/TVA Lewis Hine photos, the State Capitol) by direct URL.
  2. Pulls the top N images from curated Wikimedia Commons CATEGORIES (towns,
     landscapes, courthouses, hospitals, TVA archival) via the MediaWiki API,
     filtered to PD / CC0 / CC-BY(-SA), scaled to 1600px wide.
  3. Pulls Tennessee FSA/OWI archival photos from the Library of Congress JSON API.
  4. Writes footage/CREDITS.csv (file, title, license, author, source URL) so you
     can attribute CC-BY images.

Usage:
    python3 fetch_assets.py            # fetch everything
    python3 fetch_assets.py --list     # just print what it WOULD fetch
Everything lands under ./footage/<slot>/ .  Re-running skips files already present.
"""
import os, sys, json, time, urllib.parse, urllib.request, csv

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "footage")
UA = "TennesseeBound-assetfetcher/1.0 (personal video project; contact via project)"
CREDITS = []
LIST_ONLY = "--list" in sys.argv

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()

def getjson(url):
    return json.loads(get(url).decode("utf-8", "replace"))

def save(url, path, meta=None):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if os.path.exists(path) and os.path.getsize(path) > 0:
        print(f"  skip (exists) {os.path.basename(path)}"); return True
    if LIST_ONLY:
        print(f"  WOULD GET {os.path.basename(path)}  <- {url[:90]}"); return True
    try:
        data = get(url)
        with open(path, "wb") as f:
            f.write(data)
        print(f"  saved {os.path.basename(path)} ({len(data)//1024} KB)")
        if meta: CREDITS.append(meta)
        time.sleep(0.4)  # be polite to the APIs
        return True
    except Exception as e:
        print(f"  FAIL {os.path.basename(path)}: {e}"); return False

# ---------------------------------------------------------------- 1) EXACT files
COMMONS_FILE = "https://commons.wikimedia.org/wiki/Special:FilePath/"

def commons_exact(filename, target):
    url = COMMONS_FILE + urllib.parse.quote(filename)
    save(url, os.path.join(ROOT, target), {"file": target, "title": filename,
         "license": "see file page", "author": "", "source": url})

EAST_TN_COUNTIES = ["Washington","Greene","Knox","Sevier","Blount","Hamblen","Hawkins",
    "Cocke","Jefferson","Carter","Unicoi","Sullivan","Loudon","Monroe","Anderson","Johnson"]

def fetch_maps():
    print("\n== MAPS (county-highlight series — public domain) ==")
    commons_exact("Blank map subdivisions Tennessee.svg", "maps/MAP-base.svg")
    for c in EAST_TN_COUNTIES:
        commons_exact(f"Map of Tennessee highlighting {c} County.svg", f"maps/MAP-hi-{c}.svg")

def fetch_exact_photos():
    print("\n== EXACT photos (Capitol, NARA/TVA) ==")
    commons_exact("Tennessee State Capitol - Nashville Tn (46595212294).jpg", "gov_capitol/capitol_01.jpg")
    # NARA / Lewis Hine, Norris Dam (public domain, US gov):
    commons_exact('"A group of several hundred workers at Norris Dam construction camp site during noon hour." - NARA - 532734.jpg', "archival_tva/norris_workers_532734.jpg")

# ---------------------------------------------------------------- 2) Commons categories
API = "https://commons.wikimedia.org/w/api.php?"
OK_LIC = ("public domain", "cc0", "cc-by", "cc by", "cc-sa", "attribution", "no known copyright")

def commons_category(cat, slot, limit=15, width=1600):
    print(f"\n== Commons category: {cat}  ->  footage/{slot}/ (up to {limit}) ==")
    q = {"action":"query","format":"json","generator":"categorymembers",
         "gcmtitle":f"Category:{cat}","gcmtype":"file","gcmlimit":str(limit*2),
         "prop":"imageinfo","iiprop":"url|extmetadata","iiurlwidth":str(width)}
    try:
        data = getjson(API + urllib.parse.urlencode(q))
    except Exception as e:
        print(f"  API FAIL: {e}"); return
    pages = (data.get("query") or {}).get("pages") or {}
    n = 0
    for _, p in pages.items():
        if n >= limit: break
        ii = (p.get("imageinfo") or [{}])[0]
        if not ii: continue
        title = p.get("title","file").replace("File:","")
        ext = (ii.get("extmetadata") or {})
        lic = (ext.get("LicenseShortName",{}) or {}).get("value","").lower()
        if lic and not any(k in lic for k in OK_LIC):
            print(f"  skip (license={lic}) {title[:50]}"); continue
        url = ii.get("thumburl") or ii.get("url")
        if not url: continue
        safe = f"{slot}_{n:02d}_" + "".join(ch if ch.isalnum() or ch in "-._" else "_" for ch in title)[:60]
        if not safe.lower().endswith((".jpg",".jpeg",".png")): safe += ".jpg"
        author = (ext.get("Artist",{}) or {}).get("value","")
        ok = save(url, os.path.join(ROOT, slot, safe),
                  {"file": f"{slot}/{safe}", "title": title, "license": lic or "?",
                   "author": author[:120], "source": ii.get("descriptionurl","")})
        if ok: n += 1
    print(f"  got {n} from {cat}")

# ---------------------------------------------------------------- 3) Library of Congress
def loc_search(url_base, slot, limit=20):
    print(f"\n== LoC: {slot} (up to {limit}) ==")
    url = url_base + ("&" if "?" in url_base else "?") + "fo=json&c=%d" % (limit*2)
    try:
        data = getjson(url)
    except Exception as e:
        print(f"  API FAIL: {e}"); return
    results = data.get("results") or []
    n = 0
    for r in results:
        if n >= limit: break
        img = None
        for key in ("image_url","image"):
            v = r.get(key)
            if isinstance(v, list) and v: img = v[-1]
            elif isinstance(v, str): img = v
            if img: break
        if not img: continue
        if img.startswith("//"): img = "https:" + img
        safe = f"{slot}_{n:02d}.jpg"
        ok = save(img, os.path.join(ROOT, slot, safe),
                  {"file": f"{slot}/{safe}", "title": (r.get("title") or "")[:120],
                   "license": "Public Domain (FSA/OWI)", "author": "",
                   "source": r.get("id","")})
        if ok: n += 1
    print(f"  got {n}")

# ---------------------------------------------------------------- run
def main():
    fetch_maps()
    fetch_exact_photos()
    # Towns / main streets (East TN) — widened
    for cat, slot, n in [
        ("Jonesborough, Tennessee","town_jonesborough",20),
        ("Greeneville, Tennessee","town_greeneville",16),
        ("Rogersville, Tennessee","town_rogersville",10),
        ("Elizabethton, Tennessee","town_elizabethton",10),
        ("Dandridge, Tennessee","town_dandridge",8),
        ("Sevierville, Tennessee","town_sevierville",8),
        ("Kingsport, Tennessee","town_kingsport",10),
        ("Johnson City, Tennessee","town_johnsoncity",10),
        ("Bristol, Tennessee","town_bristol",8),
    ]:
        commons_category(cat, slot, n)
    # Landscapes / seasons
    commons_category("Great Smoky Mountains National Park", "landscapes", 40)
    commons_category("Cades Cove", "landscapes_cadescove", 14)
    commons_category("Blue Ridge Mountains", "landscapes_blueridge", 14)
    commons_category("Autumn in Tennessee", "landscapes_autumn", 10)
    # Government / courthouses
    commons_category("Tennessee State Capitol", "gov_capitol", 8)
    commons_category("Courthouses in Tennessee", "courthouses", 24)
    # Healthcare
    commons_category("Hospitals in Tennessee", "healthcare", 16)
    # Archival East-TN (TVA / Lewis Hine)
    commons_category("Lewis Hine's photographs for the Tennessee Valley Authority", "archival_tva", 25)
    # Articles / newspapers / documents (for the red-pen highlight beats)
    commons_category("Newspapers of Tennessee", "articles_commons", 20)
    # LoC: FSA/OWI Tennessee (PD) — community life, farms, towns, stores
    loc_search("https://www.loc.gov/collections/fsa-owi-black-and-white-negatives/?q=Tennessee", "archival_fsa_tn", 50)
    # LoC: broad Tennessee photo B-roll (PD / no known restrictions)
    loc_search("https://www.loc.gov/photos/?q=Tennessee+mountains+farm+town", "loc_tn_broll", 40)
    # LoC: Tennessee newspapers (Chronicling America, PD) — article clippings
    loc_search("https://www.loc.gov/search/?q=Tennessee+newspaper&fa=original-format:newspaper", "articles_loc", 30)

    # write credits
    os.makedirs(ROOT, exist_ok=True)
    with open(os.path.join(ROOT, "CREDITS.csv"), "a", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["file","title","license","author","source"])
        if f.tell() == 0: w.writeheader()
        for row in CREDITS: w.writerow(row)
    print(f"\nDONE. Files under footage/ ; attribution log in footage/CREDITS.csv")
    print("DOCUMENT/NEWSPAPER beats (highlight effect) — pick by hand from:")
    print("  Chronicling America (TN, PD): https://chroniclingamerica.loc.gov/search/pages/results/?state=Tennessee&andtext=")

if __name__ == "__main__":
    main()
