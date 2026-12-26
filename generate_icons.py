#!/usr/bin/env python3
"""Generate crisp anti-aliased legacy + modern Adaptive Android launcher icons (v5.0.0)."""
import math
import os
import struct
import zlib

DENSITIES = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}

ADAPTIVE_DENSITIES = {
    "mipmap-mdpi": 108,
    "mipmap-hdpi": 162,
    "mipmap-xhdpi": 216,
    "mipmap-xxhdpi": 324,
    "mipmap-xxxhdpi": 432,
}


def write_png(path: str, width: int, height: int, rgba: bytes) -> None:
    def chunk(tag: bytes, data: bytes) -> bytes:
        return (
            struct.pack(">I", len(data))
            + tag
            + data
            + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
        )

    raw = bytearray()
    stride = width * 4
    for y in range(height):
        raw.append(0)
        raw.extend(rgba[y * stride : (y + 1) * stride])

    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    png = (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", ihdr)
        + chunk(b"IDAT", zlib.compress(bytes(raw), 9))
        + chunk(b"IEND", b"")
    )
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(png)


def clamp01(v: float) -> float:
    return 0.0 if v < 0.0 else (1.0 if v > 1.0 else v)


def smoothstep(edge0: float, edge1: float, x: float) -> float:
    t = clamp01((x - edge0) / (edge1 - edge0))
    return t * t * (3.0 - 2.0 * t)


def sdf_rounded_box(px: float, py: float, bx: float, by: float, r: float) -> float:
    qx = abs(px) - bx + r
    qy = abs(py) - by + r
    return math.hypot(max(qx, 0.0), max(qy, 0.0)) + min(max(qx, qy), 0.0) - r


def blend(dst: tuple, src: tuple, alpha: float) -> tuple:
    a = clamp01(alpha)
    return (
        dst[0] * (1.0 - a) + src[0] * a,
        dst[1] * (1.0 - a) + src[1] * a,
        dst[2] * (1.0 - a) + src[2] * a,
        min(1.0, dst[3] + a * (1.0 - dst[3])),
    )


def draw_foreground_pixel(nx: float, ny: float, aa: float, col: tuple) -> tuple:
    # Green badge (upper-left) with '+'
    cx1, cy1, rad = -0.30, -0.22, 0.34
    d_c1 = math.hypot(nx - cx1, ny - cy1) - rad
    a_c1 = 1.0 - smoothstep(-aa, aa, d_c1)
    if a_c1 > 0:
        col = blend(col, (0.13, 0.77, 0.37), a_c1)
        d_h = sdf_rounded_box(nx - cx1, ny - cy1, 0.19, 0.06, 0.05)
        d_v = sdf_rounded_box(nx - cx1, ny - cy1, 0.06, 0.19, 0.05)
        a_plus = 1.0 - smoothstep(-aa, aa, min(d_h, d_v))
        if a_plus > 0:
            col = blend(col, (1.0, 1.0, 1.0), a_plus)

    # Pink badge (lower-right) with '-'
    cx2, cy2 = 0.30, 0.24
    d_c2 = math.hypot(nx - cx2, ny - cy2) - rad
    a_c2 = 1.0 - smoothstep(-aa, aa, d_c2)
    if a_c2 > 0:
        col = blend(col, (0.93, 0.28, 0.60), a_c2)
        d_minus = sdf_rounded_box(nx - cx2, ny - cy2, 0.19, 0.06, 0.05)
        a_minus = 1.0 - smoothstep(-aa, aa, d_minus)
        if a_minus > 0:
            col = blend(col, (1.0, 1.0, 1.0), a_minus)

    # Golden star (upper-right)
    sx, sy = 0.36, -0.34
    dx, dy = nx - sx, ny - sy
    ang = math.atan2(dy, dx)
    dist = math.hypot(dx, dy)
    star_r = 0.15 + 0.06 * math.cos(5.0 * (ang + math.pi / 2.0))
    a_star = 1.0 - smoothstep(-aa, aa, dist - star_r)
    if a_star > 0:
        col = blend(col, (0.98, 0.80, 0.08), a_star)

    # Golden star (lower-left)
    sx2, sy2 = -0.36, 0.36
    dx2, dy2 = nx - sx2, ny - sy2
    ang2 = math.atan2(dy2, dx2)
    dist2 = math.hypot(dx2, dy2)
    star_r2 = 0.11 + 0.045 * math.cos(5.0 * (ang2 + math.pi / 2.0))
    a_star2 = 1.0 - smoothstep(-aa, aa, dist2 - star_r2)
    if a_star2 > 0:
        col = blend(col, (0.99, 0.88, 0.28), a_star2)

    return col


def render_icon(size: int) -> bytes:
    buf = bytearray(size * size * 4)
    aa = 2.0 / size

    for iy in range(size):
        ny = (iy + 0.5) / size * 2.0 - 1.0
        for ix in range(size):
            nx = (ix + 0.5) / size * 2.0 - 1.0

            d_bg = sdf_rounded_box(nx, ny, 0.90, 0.90, 0.36)
            bg_alpha = 1.0 - smoothstep(-aa, aa, d_bg)
            if bg_alpha <= 0.0:
                continue

            t = clamp01((ny + 1.0) * 0.5)
            r = 56 * (1 - t) + 37 * t
            g = 189 * (1 - t) + 99 * t
            b = 248 * (1 - t) + 235 * t
            col = (r / 255.0, g / 255.0, b / 255.0, bg_alpha)

            d_sun = math.hypot(nx, ny + 0.12) - 0.62
            if d_sun < aa:
                glow = (1.0 - smoothstep(-0.35, aa, d_sun)) * 0.22
                col = blend(col, (1.0, 0.96, 0.72), glow * bg_alpha)

            col = draw_foreground_pixel(nx, ny, aa, col)

            idx = (iy * size + ix) * 4
            buf[idx] = int(round(clamp01(col[0]) * 255))
            buf[idx + 1] = int(round(clamp01(col[1]) * 255))
            buf[idx + 2] = int(round(clamp01(col[2]) * 255))
            buf[idx + 3] = int(round(clamp01(bg_alpha) * 255))

    return bytes(buf)


def render_adaptive_fg(size: int) -> bytes:
    """Render transparent adaptive foreground scaled neatly inside the 66/108 safe zone."""
    buf = bytearray(size * size * 4)
    scale = 1.62  # keeps artwork comfortably centered inside Android adaptive icon mask
    aa = 2.2 * scale / size

    for iy in range(size):
        ny = ((iy + 0.5) / size * 2.0 - 1.0) * scale
        for ix in range(size):
            nx = ((ix + 0.5) / size * 2.0 - 1.0) * scale
            if abs(nx) > 1.05 or abs(ny) > 1.05:
                continue
            col = draw_foreground_pixel(nx, ny, aa, (0.0, 0.0, 0.0, 0.0))
            if col[3] <= 0.0:
                continue
            idx = (iy * size + ix) * 4
            buf[idx] = int(round(clamp01(col[0]) * 255))
            buf[idx + 1] = int(round(clamp01(col[1]) * 255))
            buf[idx + 2] = int(round(clamp01(col[2]) * 255))
            buf[idx + 3] = int(round(clamp01(col[3]) * 255))

    return bytes(buf)


def write_adaptive_xmls(res_dir: str) -> None:
    drawable_dir = os.path.join(res_dir, "drawable")
    anydpi_dir = os.path.join(res_dir, "mipmap-anydpi-v26")
    os.makedirs(drawable_dir, exist_ok=True)
    os.makedirs(anydpi_dir, exist_ok=True)

    bg_xml = """<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient
        android:angle="270"
        android:startColor="#38BDF8"
        android:endColor="#2563EB" />
</shape>
"""
    adaptive_xml = """<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_bg" />
    <foreground android:drawable="@mipmap/ic_launcher_fg" />
</adaptive-icon>
"""
    with open(os.path.join(drawable_dir, "ic_launcher_bg.xml"), "w", encoding="utf-8") as f:
        f.write(bg_xml)
    for name in ("ic_launcher.xml", "ic_launcher_round.xml"):
        with open(os.path.join(anydpi_dir, name), "w", encoding="utf-8") as f:
            f.write(adaptive_xml)
    print("Generated adaptive icon XMLs (mipmap-anydpi-v26 + drawable/ic_launcher_bg.xml)")


def main() -> None:
    res_dir = os.path.join(os.path.dirname(__file__), "android", "app", "src", "main", "res")
    for folder, size in DENSITIES.items():
        out_path = os.path.join(res_dir, folder, "ic_launcher.png")
        write_png(out_path, size, size, render_icon(size))
        print(f"Generated {out_path} ({size}x{size})")
    for folder, size in ADAPTIVE_DENSITIES.items():
        out_fg = os.path.join(res_dir, folder, "ic_launcher_fg.png")
        write_png(out_fg, size, size, render_adaptive_fg(size))
        print(f"Generated {out_fg} ({size}x{size})")
    write_adaptive_xmls(res_dir)


if __name__ == "__main__":
    main()
