from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

SRC = r"D:\x\real_cases\cosmetology\info"
OUT = r"D:\x\real_cases\cosmetology\assets\img"
os.makedirs(OUT, exist_ok=True)

jobs = {
    "hero": "photo_20261210_152402_12.jpg",   # towel, moody treatment
    "about": "photo_20261210_152359_9.jpg",   # portrait
    "method": "photo_20261210_152358_8.jpg",  # gloves close-up
    "care": "photo_20261210_152359_10.jpg",   # forehead massage, candles
    "detail": "photo_20261210_152402_11.jpg", # eye + mask string
}

for name, fname in jobs.items():
    im = Image.open(os.path.join(SRC, fname)).convert("RGB")
    for w in (800, 1600):
        h = round(im.height * w / im.width)
        r = im.resize((w, h), Image.LANCZOS)
        r.save(os.path.join(OUT, f"{name}-{w}.webp"), "WEBP", quality=82, method=6)
    print(name, im.size)

# --- Logo: black background to transparency ---
logo = Image.open(os.path.join(SRC, "photo_20261210_152404_18.jpg")).convert("RGB")
px = logo.load()
out = Image.new("RGBA", logo.size, (0, 0, 0, 0))
opx = out.load()
for y in range(logo.height):
    for x in range(logo.width):
        r, g, b = px[x, y]
        m = max(r, g, b)
        # background is near-black; keep coloured strokes, softly fade edges
        a = 0 if m <= 16 else min(255, round((m - 16) * 7))
        opx[x, y] = (r, g, b, a)
out.save(os.path.join(OUT, "_logo-source.png"))

# tiffany tint used in the footer
tint = out.copy()
tpx = tint.load()
for y in range(tint.height):
    for x in range(tint.width):
        r, g, b, a = tpx[x, y]
        if a:
            tpx[x, y] = (150, 232, 226, a)
tint.resize((520, round(tint.height * 520 / tint.width)), Image.LANCZOS).save(
    os.path.join(OUT, "logo-tiffany-520.png")
)
print("logo done", out.size)

# --- OG image 1200x630 ---
og_src = Image.open(os.path.join(SRC, "photo_20261210_152402_12.jpg")).convert("RGB")
# cover crop to 1200x630
tw, th = 1200, 630
scale = max(tw / og_src.width, th / og_src.height)
tmp = og_src.resize((round(og_src.width * scale), round(og_src.height * scale)), Image.LANCZOS)
left = (tmp.width - tw) // 2
top = int((tmp.height - th) * 0.35)
og = tmp.crop((left, top, left + tw, top + th))
# dark burgundy gradient from left
grad = Image.new("L", (tw, 1))
for x in range(tw):
    grad.putpixel((x, 0), int(205 * max(0.0, (x / tw - 0.15)) ** 0.55))
grad = grad.resize((tw, th))
overlay = Image.new("RGB", (tw, th), (28, 12, 18))
og = Image.composite(overlay, og, grad)
d = ImageDraw.Draw(og)
font_dir = r"C:\Windows\Fonts"

def font(name, size):
    for candidate in (name, "georgia.ttf", "times.ttf", "arial.ttf"):
        p = os.path.join(font_dir, candidate)
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()

small = font("segoeui.ttf", 22)
big = font("georgia.ttf", 64)
d.text((70, 84), "FACE THERAPIST  ·  ЛЬВІВ", font=small, fill=(148, 226, 220))
d.text((70, 150), "VLADYSLAVA", font=big, fill=(247, 240, 231))
d.text((70, 224), "NOVAK", font=big, fill=(247, 240, 231))
d.text((72, 330), "Букально-скульптурний масаж обличчя", font=font("georgia.ttf", 34), fill=(250, 246, 240))
d.text((72, 390), "80 хвилин  ·  без ін'єкцій та апаратів", font=font("segoeui.ttf", 24), fill=(214, 196, 190))
og.save(os.path.join(OUT, "og.jpg"), "JPEG", quality=88)
print("og done")

# --- Apple touch icon 180x180 on tiffany ---
icon = Image.new("RGB", (180, 180), (10, 186, 181))
mark = out.copy()
mark.thumbnail((150, 150), Image.LANCZOS)
# tint mark to burgundy for contrast on tiffany
mpx = mark.load()
for y in range(mark.height):
    for x in range(mark.width):
        r, g, b, a = mpx[x, y]
        if a:
            mpx[x, y] = (96, 20, 44, a)
icon.paste(mark, ((180 - mark.width) // 2, (180 - mark.height) // 2), mark)
icon.save(os.path.join(OUT, "apple-touch-icon.png"))
print("icon done")
