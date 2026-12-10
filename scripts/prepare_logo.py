from PIL import Image
import os

SRC = r"D:\x\real_cases\cosmetology\info\photo_20261210_152404_18.jpg"
OUT = r"D:\x\real_cases\cosmetology\assets\img"

INK = (158, 47, 69)   # logo crimson
MAX_LUM = 172.0       # brightest stroke pixel in the source scan


def load_logo():
    im = Image.open(SRC).convert("RGB")
    w, h = im.size
    src = im.load()
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    dst = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = src[x, y]
            m = max(r, g, b)
            if m <= 6:          # black background
                continue
            a = min(1.0, m / MAX_LUM) ** 0.9
            dst[x, y] = (INK[0], INK[1], INK[2], int(round(a * 255)))
    return out


logo = load_logo()
w, h = logo.size

# full lockup for the footer
logo.resize((520, round(h * 520 / w)), Image.LANCZOS).save(os.path.join(OUT, "logo-520.png"))

# emblem-only mark for the header
emblem = logo.crop((0, 0, w, int(h * 0.58)))
emblem = emblem.crop(emblem.getbbox())
pad = 12
side = max(emblem.size) + pad * 2
canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
canvas.paste(emblem, ((side - emblem.width) // 2, (side - emblem.height) // 2), emblem)
canvas.resize((160, 160), Image.LANCZOS).save(os.path.join(OUT, "logo-mark-160.png"))

# icons on cream
for size, name in [(180, "apple-touch-icon.png"), (64, "favicon-64.png"), (32, "favicon-32.png")]:
    bg = Image.new("RGB", (size, size), (251, 247, 240))
    mark = canvas.copy()
    mark.thumbnail((int(size * 0.86), int(size * 0.86)), Image.LANCZOS)
    bg.paste(mark, ((size - mark.width) // 2, (size - mark.height) // 2), mark)
    bg.save(os.path.join(OUT, name))

print("logo assets done", logo.size, "emblem", emblem.size)
