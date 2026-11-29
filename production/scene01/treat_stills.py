"""Apply a uniform documentary grade to the SD stills:
desaturate + warm archival tone + lifted blacks + gentle S-curve + grain + vignette.
Reads ai/*.png, writes graded JPGs into the render public dir with the plate names."""
import os, numpy as np
from PIL import Image

AI  = os.path.join(os.path.dirname(os.path.abspath(__file__)), "ai")
PUB = "/home/user/tennessee-bound/production/pub/scene01"
os.makedirs(PUB, exist_ok=True)

def grade(im):
    a = np.asarray(im.convert("RGB"), np.float32) / 255.0
    h, w, _ = a.shape
    # luminance desaturate (keep 45% color)
    lum = (0.299*a[...,0] + 0.587*a[...,1] + 0.114*a[...,2])[...,None]
    a = a*0.45 + lum*0.55
    # warm archival split: warm highlights, slightly cool-neutral shadows
    warm = np.array([1.07, 1.00, 0.86])
    cool = np.array([0.96, 0.99, 1.04])
    t = lum  # 0..1 shadow->highlight
    a = a * (cool*(1-t) + warm*t)
    # lift blacks + gentle S-curve (filmic)
    a = 0.055 + 0.90*a
    a = a + 0.12*(a-0.5)         # mild contrast
    a = np.clip(a, 0, 1)
    # vignette
    yy, xx = np.mgrid[0:h, 0:w]
    cx, cy = w/2, h/2
    r = np.sqrt(((xx-cx)/(w*0.72))**2 + ((yy-cy)/(h*0.72))**2)
    vig = np.clip(1.0 - 0.38*np.clip(r-0.35,0,None), 0.55, 1.0)[...,None]
    a = a * vig
    # NOTE: no baked grain — grain is added in post (ffmpeg temporal) so it does
    # not crawl/shimmer when the Ken Burns motion resamples the still.
    a = np.clip(a, 0, 1)
    return Image.fromarray((a*255).astype(np.uint8), "RGB")

n = 0
for f in sorted(os.listdir(AI)):
    if not f.lower().endswith((".png", ".jpg")): continue
    name = os.path.splitext(f)[0]
    out = grade(Image.open(os.path.join(AI, f)))
    out.save(os.path.join(PUB, f"{name}.jpg"), quality=90)
    print("graded", name); n += 1
print(f"TREAT_DONE ({n} stills) -> {PUB}")
