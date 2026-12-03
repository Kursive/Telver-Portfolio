#!/usr/bin/env python3
"""Builds web-optimised WebP images for the case studies from media-src/images.

Originals are never modified. Output goes to public/images/projects/<slug>/
as <name>-<width>.webp so the site can use srcset.

    npm run media:images        (needs Pillow and poppler's pdftoppm)

Add a new case: put the source into media-src/images/, add a block below,
run the script and register the files in src/data/projects.ts.
"""
from __future__ import annotations

import json
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "media-src" / "images"
OUT = ROOT / "public" / "images" / "projects"
manifest: dict[str, dict] = {}


def save(img: Image.Image, slug: str, name: str, widths: list[int], quality: int = 84) -> None:
    folder = OUT / slug
    folder.mkdir(parents=True, exist_ok=True)
    img = img.convert("RGB")
    for w in widths:
        if w > img.width:
            continue
        h = round(img.height * w / img.width)
        resized = img.resize((w, h), Image.LANCZOS) if w != img.width else img
        resized.save(folder / f"{name}-{w}.webp", "WEBP", quality=quality, method=6)
    manifest[f"{slug}/{name}"] = {"width": img.width, "height": img.height,
                                  "widths": [w for w in widths if w <= img.width]}
    print(f"  {slug}/{name}  {img.width}x{img.height}")


PAGE_BG = (11, 10, 16)  # --bg of the site: transparent corners of rounded boards are flattened onto it


def flat(path: Path) -> Image.Image:
    """Open a PNG with transparency and flatten it onto the site background."""
    im = Image.open(path).convert("RGBA")
    base = Image.new("RGBA", im.size, PAGE_BG + (255,))
    return Image.alpha_composite(base, im).convert("RGB")


# --- Hasko: 3200x1800 screens + the second variant of the estimate section ---
print("Hasko")
for name, file in (("hero", "hasko-hero.png"), ("estimate", "hasko-estimate.png")):
    save(Image.open(SRC / file), "hasko", name, [960, 1600, 2400])
save(Image.open(SRC / "hasko-estimate-v2.png"), "hasko", "estimate-2", [960, 1600, 2400])
save(Image.open(SRC / "hasko-app.png"), "hasko", "app", [960, 1600, 1920])

# --- LAD: the 9:16 board (3014x3834), a phone mockup, selected banners, cover collage ---
print("LAD")
board_path = SRC / "lad-formats-9x16.png"
save(flat(board_path), "lad", "formats", [1200, 2000, 3014], quality=86)
save(flat(SRC / "lad-phones-mockup.png"), "lad", "mockup", [640, 1025], quality=88)

board = flat(board_path)
COL_X = [282, 910, 1538, 2166]      # left edge of each banner column on the board (px)
ROW_Y = [408, 1477, 2546]           # top edge of each banner row
BW, BH = 572, 1017                  # banner size (9:16)


def banner(row: int, col: int) -> Image.Image:
    x, y = COL_X[col], ROW_Y[row]
    return board.crop((x + 1, y + 1, x + BW - 1, y + BH - 1))  # 1px inset: no neighbour bleed


# four banners shown larger on the project page: (row, col) counted from 0
for name, (r, c) in {"banner-1": (0, 0), "banner-2": (1, 0), "banner-3": (1, 2), "banner-4": (2, 1)}.items():
    save(banner(r, c), "lad", name, [380, 570], quality=88)

# 16:9 cover: the second row of the board, staggered on the site's dark background
cover = Image.new("RGB", (1920, 1080), (14, 13, 19))
cw, gap = 436, 28
x0 = (1920 - (4 * cw + 3 * gap)) // 2
for i in range(4):
    b = banner(1, i)
    b = b.resize((cw, round(b.height * cw / b.width)), Image.LANCZOS)
    cover.paste(b, (x0 + i * (cw + gap), 150 if i % 2 == 0 else 70))
save(cover, "lad", "cover", [960, 1600, 1920], quality=86)

# --- Ели-Estate: two horizontal 2:1 banners ----------------------------------
print("Eli-Estate")
best = Image.open(SRC / "eli-estate-banner-best.jpg").convert("RGB")      # 2576x1288, has the logo
save(best, "eli-estate", "banner-best", [960, 1600, 2576], quality=86)
save(Image.open(SRC / "eli-estate-banner-award.png"), "eli-estate", "banner-award", [640, 1064], quality=88)
# 16:9 cover: keep the left side (logo + headline), trim the right edge of the landscape
cw = round(best.height * 16 / 9)
save(best.crop((0, 0, cw, best.height)), "eli-estate", "cover", [960, 1600, 1920], quality=86)

save(Image.open(SRC / "eli-estate-banner-800m.jpg").convert("RGB"), "eli-estate", "banner-800m", [960, 1600, 2576], quality=86)
save(flat(SRC / "eli-estate-site-first-screen.png"), "eli-estate", "site-first-screen", [960, 1339], quality=88)

# --- STEKKER (ВсеИнструменты.ру): promo page + catalogue section, both case-study slides ---
print("STEKKER")
promo = Image.open(SRC / "vseinstrumenti-stekker-promo.png").convert("RGB")        # 1920x1440
save(promo, "stekker", "promo", [960, 1600, 1920], quality=86)
save(Image.open(SRC / "vseinstrumenti-stekker-assortment.png").convert("RGB"), "stekker", "assortment", [960, 1600, 1920], quality=86)
# 16:9 cover: the slide without its top bar, the headline and the three products stay in frame
save(promo.crop((0, 235, 1920, 1315)), "stekker", "cover", [960, 1600, 1920], quality=86)

# --- МЕДСИ SmartMed: two e-mail newsletters, rounded frames flattened onto the site background ---
print("MEDSI SmartMed")
mail_pay = flat(SRC / "medsi-smartmed-email-payment.png")        # 659x3405
mail_vit = flat(SRC / "medsi-smartmed-email-vitamin-d.png")      # 659x2913
save(mail_pay, "medsi-smartmed", "email-payment", [400, 659], quality=88)
save(mail_vit, "medsi-smartmed", "email-vitamin-d", [400, 659], quality=88)
# 16:9 cover: the tops of both e-mails side by side, the second one staggered, cut off by the frame
cover = Image.new("RGB", (1920, 1080), (14, 13, 19))
gap = 90
x0 = (1920 - (2 * 659 + gap)) // 2
cover.paste(mail_pay.crop((0, 0, 659, 1000)), (x0, 80))
cover.paste(mail_vit.crop((0, 0, 659, 1080)), (x0 + 659 + gap, 0))
save(cover, "medsi-smartmed", "cover", [960, 1600, 1920], quality=86)

# --- Brand&Agency: a long one-page website, exported from Figma as a vector PDF ----
print("Brand&Agency")
from PIL import ImageDraw  # noqa: E402
with tempfile.TemporaryDirectory() as tmp:
    prefix = Path(tmp) / "ba"
    subprocess.run(["pdftoppm", "-r", "216", "-png", str(SRC / "brand-agency.pdf"), str(prefix)],
                   check=True, stderr=subprocess.DEVNULL)
    ba = Image.open(next(Path(tmp).glob("ba-*.png"))).convert("RGB")
# the export has white page corners around the rounded frame: flood them with the site background
for corner in ((0, 0), (ba.width - 1, 0), (0, ba.height - 1), (ba.width - 1, ba.height - 1)):
    ImageDraw.floodfill(ba, corner, PAGE_BG, thresh=40)
save(ba, "brand-agency", "page", [800, 1400, 2349], quality=86)
BEZEL = 48  # px of the rounded frame at 216 dpi
inner_w = ba.width - 2 * BEZEL
save(ba.crop((BEZEL, BEZEL, BEZEL + inner_w, BEZEL + round(inner_w * 9 / 16))),
     "brand-agency", "cover", [960, 1600, 1920], quality=86)

# --- Riga-Life desktop: one 1920x3250 page, split into its three screens ----
print("Riga-Life desktop")
desk = Image.open(SRC / "riga-life-desktop.png").convert("RGB")
RIGA_DESKTOP_CUTS = [("hero", 0, 1070), ("reasons", 1074, 2144), ("documents", 2144, desk.height)]
for name, y0, y1 in RIGA_DESKTOP_CUTS:
    save(desk.crop((0, y0, desk.width, y1)), "riga-life", f"desktop-{name}", [960, 1600, 1920])

# --- Riga-Life mobile: two variants side by side in a PDF ---------------------
print("Riga-Life mobile")
SCALE = 2  # px per PDF point
with tempfile.TemporaryDirectory() as tmp:
    prefix = Path(tmp) / "m"
    subprocess.run(["pdftoppm", "-r", str(72 * SCALE), "-png",
                    str(SRC / "riga-life-mobile.pdf"), str(prefix)],
                   check=True, stderr=subprocess.DEVNULL)
    page = Image.open(next(Path(tmp).glob("m-*.png"))).convert("RGB")

# phone frames are 375pt wide; measured on the PDF page
PHONE_W, PHONE_H = 375 * SCALE, 2779 * SCALE
TOP = 119 * SCALE
PHONES = {"a": 239 * SCALE, "b": 736 * SCALE}  # a: dark hero + light sections, b: all dark
MOBILE_CUTS = [("hero", 0, 930), ("reasons", 930, 1713), ("documents", 1713, 2779)]  # in pt
for variant, x0 in PHONES.items():
    phone = page.crop((x0, TOP, x0 + PHONE_W, TOP + PHONE_H))
    for name, p0, p1 in MOBILE_CUTS:
        save(phone.crop((0, p0 * SCALE, PHONE_W, p1 * SCALE)), "riga-life",
             f"mobile-{variant}-{name}", [375, 750], quality=88)

(ROOT / "media-src" / "images-manifest.json").write_text(json.dumps(manifest, indent=2))
print("done")
