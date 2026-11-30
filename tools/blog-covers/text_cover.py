"""
Magazine-style text cover: muted photo + colour block + bold headline (Anton, SIL OFL 1.1). Output 1600x900 JPEG.

  python3 tools/blog-covers/text_cover.py <photo> <out.jpg> "LINE ONE|LINE TWO" <cluster> [--side left|right] [--top 0.4]

Clusters: heat cold light air recovery business ageing.
"""
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = os.path.join(HERE, "fonts", "Anton-Regular.ttf")
COLORS = {"heat": "#d9741a", "cold": "#2f9fd0", "light": "#c2243a", "air": "#1f9d87", "recovery": "#7a55c9", "business": "#b8922f", "ageing": "#4f9a6a"}
LABELS = {"heat": "INFRARED & HEAT", "cold": "COLD & CONTRAST", "light": "RED LIGHT", "air": "OXYGEN", "recovery": "RECOVERY", "business": "RECOVERY BUSINESS", "ageing": "HEALTHY AGEING"}
W, H = 1600, 900

def arg(name, default):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default

photo, out, hook, cluster = sys.argv[1:5]
side, top = arg("--side", "left"), float(arg("--top", "0.4"))
if cluster not in COLORS:
    sys.exit(f"cluster must be one of {', '.join(COLORS)}")

# photo: crop to 16:9 (vertical bias), resize, mute to black and white
img = Image.open(photo).convert("RGB")
w, h = img.size
ch = round(w * 9 / 16)
if ch <= h:
    y0 = round((h - ch) * top)
    img = img.crop((0, y0, w, y0 + ch))
else:
    cw = round(h * 16 / 9)
    x0 = (w - cw) // 2
    img = img.crop((x0, 0, x0 + cw, h))
img = img.resize((W, H), Image.LANCZOS)
img = ImageOps.grayscale(img)
img = ImageEnhance.Contrast(img).enhance(1.12)
img = ImageEnhance.Brightness(img).enhance(0.92).convert("RGBA")

# colour block
bw, bh, pad = 780, 700, 56
bx = 90 if side == "left" else W - 90 - bw
by = (H - bh) // 2
block = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ImageDraw.Draw(block).rectangle([bx, by, bx + bw, by + bh], fill=COLORS[cluster] + "db")
img = Image.alpha_composite(img, block)
d = ImageDraw.Draw(img)

# headline: biggest size at which every line fits the block
lines = hook.upper().split("|")
inner = bw - pad * 2
size = 260
while size > 60:
    f = ImageFont.truetype(FONT, size)
    if max(f.getlength(l) for l in lines) <= inner:
        break
    size -= 4
f = ImageFont.truetype(FONT, size)
line_h = int(size * 1.12)
total = line_h * len(lines)

# kicker + rule
kf = ImageFont.truetype(FONT, 26)
x = bx + pad
for ch_ in f"GREENPULSE  /  {LABELS[cluster]}":
    d.text((x, by + 40), ch_, font=kf, fill="white")
    x += kf.getlength(ch_) + 4
d.rectangle([bx + pad, by + 92, bx + bw - pad, by + 95], fill="white")

y = by + 120 + (bh - 120 - total) // 2
for l in lines:
    d.text((bx + pad, y), l, font=f, fill="white")
    y += line_h

img.convert("RGB").save(out, quality=84, optimize=True)
print(f"wrote {out} (headline {size}px)")
