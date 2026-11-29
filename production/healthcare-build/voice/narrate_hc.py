import re, os, numpy as np, soundfile as sf
from kokoro import KPipeline

OUT = "/home/user/tennessee-bound/production/narration_hc"
PARTS = f"{OUT}/parts"
os.makedirs(PARTS, exist_ok=True)
VOICE, SPEED, SR = 'am_michael', 0.95, 24000

txt = open("/home/user/tennessee-bound/production/SCRIPT.md").read()
body = "\n".join(l for l in txt.splitlines() if not l.strip().startswith('#'))
paras = [p.strip() for p in re.split(r"\n\s*\n", body) if p.strip()]

pipe = None
for i, p in enumerate(paras):
    fn = f"{PARTS}/p{i:02d}.wav"
    if os.path.exists(fn) and os.path.getsize(fn) > 0:
        print(f"  skip para {i+1}/{len(paras)} (exists)", flush=True); continue
    if pipe is None:
        pipe = KPipeline(lang_code='a')
    seg = np.concatenate([a for _, _, a in pipe(p, voice=VOICE, speed=SPEED)])
    sf.write(fn, seg, SR)
    print(f"  para {i+1}/{len(paras)}  {len(seg)/SR:5.1f}s", flush=True)

# concat all parts with 0.35s gaps
gap = np.zeros(int(0.35 * SR), dtype=np.float32)
out = []
for i in range(len(paras)):
    a, _ = sf.read(f"{PARTS}/p{i:02d}.wav", dtype='float32')
    out.append(a); out.append(gap)
full = np.concatenate(out)
sf.write(f"{OUT}/vo.wav", full, SR)
open(f"{OUT}/body.txt", "w").write(" ".join(paras))
print("PARAS %d  TOTAL %.2f min" % (len(paras), len(full)/SR/60))
print("NARRATE_HC_DONE")
