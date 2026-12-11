# Phase 1: download ONLY slots with a cached URL (no throttled API calls). Host-swapped, resumable.
import json, os, subprocess, time
HERE=os.path.dirname(os.path.abspath(__file__)); PUB=os.path.join(HERE,"..","..","public","tn")
cred=json.load(open(os.path.join(HERE,"credits.json")))
man=json.load(open(os.path.join(PUB,"manifest.json"))) if os.path.exists(os.path.join(PUB,"manifest.json")) else {}
UA="TennesseeBoundImageFetcher/1.0 (research)"
def dl(url,path):
    url=url.replace("https://thumb.wikimedia.org/","https://upload.wikimedia.org/")
    for a in range(8):
        r=subprocess.run(["curl","-s","-L","--max-time","90","-A",UA,"-o",path,"-w","%{http_code}",url],capture_output=True,text=True)
        if r.stdout.strip().startswith("200") and os.path.exists(path) and os.path.getsize(path)>5000: return True
        time.sleep(4+a*3)
    if os.path.exists(path) and os.path.getsize(path)<=5000: os.remove(path)
    return False
ok=0; fail=[]
items=list(cred.items())
for i,(slot,c) in enumerate(items):
    p=os.path.join(PUB,slot+".jpg")
    if os.path.exists(p) and os.path.getsize(p)>5000:
        man.setdefault(slot,{"file":slot+".jpg","kind":"photo","credit":f"{c.get('artist','')} / {c.get('license','')} — Wikimedia Commons"}); ok+=1; continue
    if dl(c["url"],p):
        man[slot]={"file":slot+".jpg","kind":"photo","credit":f"{c.get('artist','')} / {c.get('license','')} — Wikimedia Commons"}; ok+=1
        print(f"[{i+1}/{len(items)}] OK {slot}",flush=True)
    else:
        fail.append(slot); print(f"[{i+1}/{len(items)}] FAIL {slot}",flush=True)
    json.dump(man,open(os.path.join(PUB,"manifest.json"),"w"),indent=1)
    time.sleep(2)
print(f"\nPHASE1 DONE ok={ok} fail={len(fail)} failed={fail}",flush=True)
