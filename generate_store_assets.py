#!/usr/bin/env python3
"""Generate Google Play Store 512x512 Hi-Res Icon (RGB, no alpha) and 1024x500 Feature Graphic."""
import os
import math
from PIL import Image, ImageDraw, ImageFont
import generate_icons as gi

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "store_assets")
os.makedirs(OUT_DIR, exist_ok=True)


def load_font(size: int, bold: bool = True):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def build_play_icon_512() -> Image.Image:
    size = 512
    img = Image.new("RGB", (size, size))
    px = img.load()
    aa = 2.0 / size
    for y in range(size):
        ny = (y + 0.5) / size * 2.0 - 1.0
        for x in range(size):
            nx = (x + 0.5) / size * 2.0 - 1.0
            t = gi.clamp01((nx * 0.4 + ny * 0.6 + 1.0) * 0.5)
            col = (
                0.08 * (1.0 - t) + 0.22 * t,
                0.42 * (1.0 - t) + 0.74 * t,
                0.88 * (1.0 - t) + 0.97 * t,
                1.0,
            )
            # Soft radial highlight
            glow = max(0.0, 1.0 - math.hypot(nx + 0.35, ny + 0.4) * 0.85) * 0.14
            col = (min(1.0, col[0] + glow), min(1.0, col[1] + glow), min(1.0, col[2] + glow), 1.0)
            col = gi.draw_foreground_pixel(nx * 1.06, ny * 1.06, aa, col)
            px[x, y] = (int(col[0] * 255), int(col[1] * 255), int(col[2] * 255))
    path = os.path.join(OUT_DIR, "play_icon_512.png")
    img.save(path, "PNG", optimize=True)
    print(f"Generated {path} ({size}x{size}, RGB)")
    return img


def build_feature_graphic(icon_512: Image.Image) -> None:
    W, H = 1024, 500
    img = Image.new("RGB", (W, H))
    px = img.load()
    for y in range(H):
        ty = y / float(H - 1)
        for x in range(W):
            tx = x / float(W - 1)
            # Cheerful sunny sky-blue to warm indigo-blue gradient
            r = int(28 * (1 - tx) + 37 * tx + 18 * ty)
            g = int(118 * (1 - tx) + 99 * tx + 42 * (1 - ty))
            b = int(218 * (1 - tx) + 235 * tx)
            px[x, y] = (min(255, r), min(255, g), min(255, b))

    draw = ImageDraw.Draw(img, "RGBA")

    # Decorative soft translucent circles / clouds
    draw.ellipse((-80, -90, 290, 260), fill=(255, 255, 255, 26))
    draw.ellipse((780, -110, 1140, 250), fill=(250, 204, 21, 34))
    draw.ellipse((640, 310, 1080, 620), fill=(56, 189, 248, 42))
    draw.ellipse((120, 360, 420, 580), fill=(255, 255, 255, 22))

    # Rounded icon card on the left
    icon_size = 256
    icon_resized = icon_512.resize((icon_size, icon_size), Image.Resampling.LANCZOS)
    mask = Image.new("L", (icon_size, icon_size), 0)
    md = ImageDraw.Draw(mask)
    md.rounded_rectangle((0, 0, icon_size, icon_size), radius=52, fill=255)

    ix, iy = 68, (H - icon_size) // 2
    draw.rounded_rectangle((ix - 8, iy - 4, ix + icon_size + 8, iy + icon_size + 14), radius=58, fill=(15, 23, 42, 65))
    draw.rounded_rectangle((ix - 5, iy - 5, ix + icon_size + 5, iy + icon_size + 5), radius=56, fill=(255, 255, 255, 240))
    img.paste(icon_resized, (ix, iy), mask)

    # Typography on the right
    tx = 356
    f_badge = load_font(21, bold=True)
    f_title = load_font(54, bold=True)
    f_sub = load_font(23, bold=False)
    f_pill = load_font(20, bold=True)

    # Top pill badge (auto-sized with generous padding)
    badge_txt = "100% AD-FREE  •  OFFLINE"
    bb = draw.textbbox((0, 0), badge_txt, font=f_badge)
    bw = (bb[2] - bb[0]) + 44
    draw.rounded_rectangle((tx, 76, tx + bw, 118), radius=21, fill=(250, 204, 21, 255))
    draw.text((tx + 22, 85), badge_txt, fill=(120, 53, 15), font=f_badge)

    # Main Title
    draw.text((tx + 2, 139), "Kids Brain Quest", fill=(15, 23, 42, 95), font=f_title)
    draw.text((tx, 136), "Kids Brain Quest", fill=(255, 255, 255), font=f_title)

    # Subtitle (comfortable margins)
    draw.text((tx, 210), "9 Official School Curricula  •  KG to Grade 6", fill=(224, 242, 254), font=f_sub)
    draw.text((tx, 248), "Math, Islamic Studies, Languages, Science & Code", fill=(224, 242, 254), font=f_sub)

    # Feature Pills
    pills = [
        ("EN • AR • FR", (22, 163, 74, 240)),
        ("7 Individual Grades", (124, 58, 237, 240)),
        ("Kid-Safe & Parent Gated", (234, 88, 12, 240)),
    ]
    px_cur = tx
    py_cur = 318
    for label, bg in pills:
        bbox = draw.textbbox((0, 0), label, font=f_pill)
        tw = bbox[2] - bbox[0]
        pw = tw + 34
        if px_cur + pw > W - 36:
            px_cur = tx
            py_cur += 54
        draw.rounded_rectangle((px_cur, py_cur, px_cur + pw, py_cur + 42), radius=21, fill=bg)
        draw.text((px_cur + 17, py_cur + 8), label, fill=(255, 255, 255), font=f_pill)
        px_cur += pw + 14

    path = os.path.join(OUT_DIR, "feature_graphic_1024x500.png")
    img.save(path, "PNG", optimize=True)
    print(f"Generated {path} ({W}x{H}, RGB)")


if __name__ == "__main__":
    icon = build_play_icon_512()
    build_feature_graphic(icon)
