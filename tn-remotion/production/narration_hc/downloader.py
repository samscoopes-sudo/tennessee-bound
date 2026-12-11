#!/usr/bin/env python3
"""In-container Commons fetch+download, paced around Wikimedia's intermittent 429s.
Resumable: skips slots whose public/tn/<slot>.jpg already exists. Writes manifest+credits+gaps.
Run repeatedly (background) until gaps=0."""
import json, os, subprocess, time, urllib.parse, re, html, sys
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "..", "..", "public", "tn")
slots = json.load(open(os.path.join(HERE, "photo_slots.json")))["slots"]
# dedupe
seen_slot=set(); uslots=[]
for s in slots:
    if s["slot"] in seen_slot: continue
    seen_slot.add(s["slot"]); uslots.append(s)
API = "https://commons.wikimedia.org/w/api.php"
OK = ("public domain","cc0","cc by","cc-by","pdm","no restrictions","pd-")
BAD = ("map","census","diagram","chart","seal","logo","coat of arms","flag of","document",
       " page","plan of","sketch","drawing","poster","postcard","ballot","letter","newspaper",
       "plaque","marker","schedule","enumeration","directory","atlas","survey","blueprint",
       "engraving","lithograph","battles","1906","1890","1900","handbill","broadside","manuscript")
UA = "TennesseeBoundImageFetcher/1.0 (research)"

def curl_json(url):
    for a in range(3):
        r = subprocess.run(["curl","-s","--max-time","45","-A",UA,url], capture_output=True, text=True)
        try:
            j = json.loads(r.stdout)
            if "query" in j or "batchcomplete" in j: return j
        except Exception: pass
        time.sleep(5 + a*4)   # patient backoff for 429
    return None

def curl_dl(url, path):
    url = url.replace("https://thumb.wikimedia.org/", "https://upload.wikimedia.org/")  # thumb host is proxy-blocked; upload serves same paths
    for a in range(3):
        r = subprocess.run(["curl","-s","-L","--max-time","90","-A",UA,"-o",path,
                            "-w","%{http_code}",url], capture_output=True, text=True)
        if r.stdout.strip().startswith("200") and os.path.exists(path) and os.path.getsize(path) > 5000:
            with open(path,"rb") as _fh:
                if _fh.read(2) == b"\xff\xd8":
                    return True
            os.remove(path)
        time.sleep(5 + a*4)
    if os.path.exists(path) and os.path.getsize(path) <= 5000:
        os.remove(path)
    return False

def strip(s): return html.unescape(re.sub("<[^>]+>","", s or "")).strip()

man = json.load(open(os.path.join(PUB,"manifest.json"))) if os.path.exists(os.path.join(PUB,"manifest.json")) else {}
credpath = os.path.join(HERE,"credits.json")
cred = json.load(open(credpath)) if os.path.exists(credpath) else {}
used = set(c.get("title") for c in cred.values() if c.get("title"))
gaps = []
for i, s in enumerate(uslots):
    slot, term = s["slot"], s["search"]
    path = os.path.join(PUB, slot + ".jpg")
    if os.path.exists(path) and os.path.getsize(path) > 5000:
        man.setdefault(slot, {"file": slot+".jpg","kind":"photo","credit": cred.get(slot,{}).get("artist","")})
        continue
    chosen=None
    if slot in cred and cred[slot].get("url"):   # reuse cached URL -> download only, no search request
        chosen = cred[slot]
    data = None if chosen else curl_json(API+"?"+urllib.parse.urlencode({
        "action":"query","format":"json","generator":"search","gsrsearch":term,
        "gsrnamespace":"6","gsrlimit":"20","prop":"imageinfo",
        "iiprop":"url|size|mime|extmetadata","iiurlwidth":"1600"}))
    if data:
        pages=(data.get("query") or {}).get("pages") or {}
        for p in sorted(pages.values(), key=lambda p:p.get("index",999)):
            ii=(p.get("imageinfo") or [{}])[0]
            if ii.get("mime") not in ("image/jpeg","image/png"): continue
            if ii.get("width",0)<1000: continue
            t=p.get("title","")
            if t in used: continue
            if any(b in t.lower() for b in BAD): continue
            if ii.get("height",0) > ii.get("width",1)*1.35: continue  # skip tall document/page scans
            em=ii.get("extmetadata") or {}
            lic=(em.get("LicenseShortName",{}).get("value","")+" "+em.get("UsageTerms",{}).get("value","")).lower()
            if not any(k in lic for k in OK): continue
            url=ii.get("thumburl") or ii.get("url")
            if not url: continue
            chosen={"title":t,"url":url,"artist":strip(em.get("Artist",{}).get("value",""))or"Unknown",
                    "license":strip(em.get("LicenseShortName",{}).get("value",""))or"see page","descurl":ii.get("descriptionurl","")}
            break
    if chosen and curl_dl(chosen["url"], path):
        used.add(chosen["title"])
        man[slot]={"file":slot+".jpg","kind":"photo","credit":f"{chosen['artist']} / {chosen['license']} — Wikimedia Commons"}
        cred[slot]=chosen
        print(f"[{i+1}/{len(uslots)}] OK  {slot}", flush=True)
    else:
        gaps.append(slot); print(f"[{i+1}/{len(uslots)}] gap {slot} ({term})", flush=True)
    json.dump(man, open(os.path.join(PUB,"manifest.json"),"w"), indent=1)
    json.dump(cred, open(credpath,"w"), indent=1)
    time.sleep(18)
json.dump([g for g in gaps if g not in man], open(os.path.join(HERE,"gaps.json"),"w"), indent=1)
have = len([1 for s in uslots if os.path.exists(os.path.join(PUB,s["slot"]+".jpg"))])
print(f"\nDONE have={have}/{len(uslots)} remaining_gaps={len(uslots)-have}", flush=True)
