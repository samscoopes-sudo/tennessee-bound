"""Generate atmospheric dark PLACEHOLDER plates for Scene 1 proof render.
Tonal ridge/valley stand-ins (2400x1350, headroom for Ken Burns). Clearly placeholders."""
import os, math, random
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "plates")
os.makedirs(OUT, exist_ok=True)
W, H = 2400, 1350

def lerp(a, b, t): return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))

def sky(draw, top, bot):
    for y in range(H):
        draw.line([(0, y), (W, y)], fill=lerp(top, bot, y/H))

def ridge(draw, base_y, amp, rough, color, seed):
    random.seed(seed)
    pts = [(0, H)]
    x = 0; y = base_y
    step = 40
    while x <= W:
        y = base_y + int(math.sin(x/rough)*amp) + random.randint(-amp//3, amp//3)
        pts.append((x, y)); x += step
    pts += [(W, H)]
    draw.polygon(pts, fill=color)

PLATES = [
    # name, sky_top, sky_bottom, ridge_colors(list far->near), label
    ("p1_dusk_ridge",   (34,28,40), (92,60,44), [(40,34,38),(28,24,30),(16,14,18)], "dusk ridge"),
    ("p2_fog_valley",   (54,54,60), (120,116,110),[(70,72,76),(50,52,58),(30,32,38)], "fog valley"),
    ("p3_empty_road",   (24,22,30), (70,52,40), [(30,26,28),(18,16,20),(10,9,12)], "empty rural road"),
    ("p4_sold_sign",    (30,26,34), (80,58,44), [(36,30,32),(22,19,24),(12,11,14)], "'SOLD' lot"),
    ("p5_empty_room",   (20,18,22), (44,38,36), [(28,24,26),(16,14,18),(9,8,10)], "empty room / boxes"),
    ("p6_porch_dusk",   (28,24,36), (96,66,48), [(42,34,36),(26,22,28),(14,12,16)], "porch at dusk"),
]

try:
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 26)
except Exception:
    font = ImageFont.load_default()

for name, st, sb, ridges, label in PLATES:
    img = Image.new("RGB", (W, H))
    d = ImageDraw.Draw(img)
    sky(d, st, sb)
    # layered ridges, far (high, light) to near (low, dark)
    for i, col in enumerate(ridges):
        base = int(H*0.45) + i*int(H*0.16)
        ridge(d, base, 70 - i*12, 260 + i*120, col, seed=hash(name)+i)
    # atmospheric haze band
    haze = Image.new("RGB", (W, H), (0,0,0))
    hd = ImageDraw.Draw(haze)
    for y in range(int(H*0.4), int(H*0.62)):
        a = 1 - abs(y-H*0.51)/(H*0.11)
        hd.line([(0,y),(W,y)], fill=lerp((0,0,0),(150,140,130), max(0,a)*0.5))
    img = Image.blend(img, Image.composite(haze, img, haze.convert("L").point(lambda v: int(v*0.6))), 0.35)
    # grain
    img = img.filter(ImageFilter.GaussianBlur(1.2))
    noise = Image.effect_noise((W, H), 16).convert("RGB")
    img = Image.blend(img, noise, 0.04)
    # vignette
    vig = Image.new("L", (W, H), 0)
    vd = ImageDraw.Draw(vig)
    vd.ellipse([-W*0.2, -H*0.2, W*1.2, H*1.2], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(220))
    black = Image.new("RGB", (W, H), (0,0,0))
    img = Image.composite(img, black, vig)
    # placeholder label (small, bottom-left)
    d = ImageDraw.Draw(img)
    d.text((28, H-44), f"◆ PLACEHOLDER — {label}", font=font, fill=(200,180,150))
    img.save(os.path.join(OUT, f"{name}.jpg"), quality=88)
    print("wrote", name)
print("PLATES_DONE")
