#!/usr/bin/env python3
"""Harvest Wikimedia Commons image URLs for every photo slot.

Reads photo_slots.json; for each slot queries the Commons search API, picks the
best reusable (PD/CC) JPEG/PNG >=1000px, dedupes across slots, and writes:
  download_images.sh   curl block to run on the user's PC (names each file <slot>.jpg)
  ../../public/tn/manifest.json   slot -> {file, kind, credit}
  credits.json         per-slot attribution
  gaps.json            slots with no good candidate (fill with MGFX)
Runs curl (proxy-configured) against commons.wikimedia.org (reachable here).
"""
import json, os, subprocess, time, urllib.parse, re, html, sys
HERE = os.path.dirname(os.path.abspath(__file__))
slots = json.load(open(os.path.join(HERE, "photo_slots.json")))["slots"]

OK_LIC = ("public domain", "cc0", "cc by", "cc-by", "pdm", "no restrictions", "pd-")
API = "https://commons.wikimedia.org/w/api.php"

def api_search(term, limit=18):
    params = {
        "action": "query", "format": "json", "generator": "search",
        "gsrsearch": term, "gsrnamespace": "6", "gsrlimit": str(limit),
        "prop": "imageinfo", "iiprop": "url|size|mime|extmetadata", "iiurlwidth": "1600",
    }
    url = API + "?" + urllib.parse.urlencode(params)
    for attempt in range(6):
        r = subprocess.run(["curl", "-s", "--max-time", "45", "-A", "TennesseeBoundResearchBot/1.0", url],
                           capture_output=True, text=True)
        try:
            j = json.loads(r.stdout)
            if "query" in j or "batchcomplete" in j:
                return j
        except Exception:
            pass
        time.sleep(2.0 * (attempt + 1))  # patient backoff for 429s
    return {}

# MERGE mode: keep already-found slots, only query the missing ones.
MERGE = os.environ.get("MERGE") == "1"
_manpath = os.path.join(HERE, "..", "..", "public", "tn", "manifest.json")
_credpath = os.path.join(HERE, "credits.json")
prev_man = json.load(open(_manpath)) if (MERGE and os.path.exists(_manpath)) else {}
prev_cred = json.load(open(_credpath)) if (MERGE and os.path.exists(_credpath)) else {}

def strip(s):
    return html.unescape(re.sub("<[^>]+>", "", s or "")).strip()

manifest = dict(prev_man); credits = dict(prev_cred); gaps = []
used = set(c.get("title") for c in credits.values() if c.get("title"))
for i, s in enumerate(slots):
    slot, term = s["slot"], s["search"]
    if slot in manifest:  # already found in a prior run
        continue
    data = api_search(term)
    pages = (data.get("query") or {}).get("pages") or {}
    cands = sorted(pages.values(), key=lambda p: p.get("index", 999))
    chosen = None
    for p in cands:
        ii = (p.get("imageinfo") or [{}])[0]
        mime = ii.get("mime", ""); w = ii.get("width", 0)
        if mime not in ("image/jpeg", "image/png"): continue
        if w < 1000: continue
        title = p.get("title", "")
        if title in used: continue
        em = ii.get("extmetadata") or {}
        lic = (em.get("LicenseShortName", {}).get("value", "") + " " + em.get("UsageTerms", {}).get("value", "")).lower()
        if not any(k in lic for k in OK_LIC): continue
        url = ii.get("thumburl") or ii.get("url")
        if not url: continue
        chosen = {"title": title, "url": url,
                  "artist": strip(em.get("Artist", {}).get("value", "")) or "Unknown",
                  "license": strip(em.get("LicenseShortName", {}).get("value", "")) or "see page",
                  "descurl": ii.get("descriptionurl", "")}
        used.add(title); break
    if chosen:
        fn = slot + ".jpg"
        manifest[slot] = {"file": fn, "kind": "photo",
                          "credit": f"{chosen['artist']} / {chosen['license']} — Wikimedia Commons"}
        credits[slot] = chosen
    else:
        gaps.append({"slot": slot, "search": term})
    if i % 20 == 0: print(f"...{i}/{len(slots)}", file=sys.stderr)
    time.sleep(0.8)

# rebuild the download block from the MERGED credits (all found slots, in plan order)
term_by_slot = {s["slot"]: s["search"] for s in slots}
dl = []
for s in slots:
    sl = s["slot"]
    if sl in credits and credits[sl].get("url"):
        dl.append(f'curl -L --fail -A "Mozilla/5.0" -o "{sl}.jpg" "{credits[sl]["url"]}"   # {term_by_slot.get(sl,"")}')

# write outputs
with open(os.path.join(HERE, "download_images.sh"), "w") as f:
    f.write("#!/usr/bin/env bash\n# Run on YOUR PC, then upload the resulting .jpg files here.\n")
    f.write("set -e\nmkdir -p tn-images && cd tn-images\n\n")
    f.write("\n".join(dl) + "\n\necho \"Done. Upload the tn-images folder's .jpg files to the chat.\"\n")
json.dump(manifest, open(os.path.join(HERE, "..", "..", "public", "tn", "manifest.json"), "w"), indent=1)
json.dump(credits, open(os.path.join(HERE, "credits.json"), "w"), indent=1)
json.dump(gaps, open(os.path.join(HERE, "gaps.json"), "w"), indent=1)
print(f"\nslots={len(slots)}  found={len(manifest)}  gaps={len(gaps)}")
if gaps: print("GAP slots:", ", ".join(g["slot"] for g in gaps))
