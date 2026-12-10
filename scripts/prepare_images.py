from PIL import Image, ImageDraw, ImageFont
import os

SRC = r"D:\x\real_cases\cosmetology\info"
OUT = r"D:\x\real_cases\cosmetology\assets\img"
os.makedirs(OUT, exist_ok=True)

# photo -> slot name
jobs = {
    "hero": "photo_20261210_152402_12.jpg",    # towel, moody treatment
    "about": "photo_20261210_152359_9.jpg",    # portrait
    "method": "photo_20261210_152358_8.jpg",   # gloves close-up
    "care": "photo_20261210_152359_10.jpg",    # forehead massage, candles
    "detail": "photo_20261210_152402_11.jpg",  # eye + mask string
}

for name, fname in jobs.items():
    im = Image.open(os.path.join(SRC, fname)).convert("RGB")
    for w in (800, 1600):
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(
            os.path.join(OUT, f"{name}-{w}.webp"), "WEBP", quality=82, method=6
        )
    print(name, im.size)

# --- OG image 1200x630 ---
og_src = Image.open(os.path.join(SRC, "photo_20261210_152402_12.jpg")).convert("RGB")
tw, th = 1200, 630
scale = max(tw / og_src.width, th / og_src.height)
tmp = og_src.resize((round(og_src.width * scale), round(og_src.height * scale)), Image.LANCZOS)
left = (tmp.width - tw) // 2
top = int((tmp.height - th) * 0.35)
og = tmp.crop((left, top, left + tw, top + th))

grad = Image.new("L", (tw, 1))
for x in range(tw):
    grad.putpixel((x, 0), int(215 * max(0.0, (x / tw - 0.12)) ** 0.5))
grad = grad.resize((tw, th))
overlay = Image.new("RGB", (tw, th), (43, 13, 23))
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


d.text((74, 92), "FACE THERAPIST  ·  ЛЬВІВ", font=font("segoeui.ttf", 21), fill=(10, 186, 181))
d.text((72, 150), "ВЛАДИСЛАВА", font=font("georgia.ttf", 62), fill=(251, 247, 240))
d.text((72, 222), "НОВАК", font=font("georgia.ttf", 62), fill=(251, 247, 240))
d.text((74, 330), "Букально-скульптурний масаж обличчя", font=font("georgia.ttf", 33), fill=(247, 242, 234))
d.text((74, 392), "80 хвилин  ·  без ін'єкцій та апаратів", font=font("segoeui.ttf", 23), fill=(190, 166, 168))
d.line((74, 452, 374, 452), fill=(10, 186, 181), width=2)
d.text((74, 474), "2 000 ₴  ·  курс із 10 — 17 000 ₴", font=font("segoeui.ttf", 23), fill=(247, 242, 234))
og.save(os.path.join(OUT, "og.jpg"), "JPEG", quality=88)
print("og done")
