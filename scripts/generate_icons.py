#!/usr/bin/env python3
"""Generate cheerful Sparkle Coloring Book app icons (PWA + optional Android mipmaps)."""
import math
import os
import sys
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_ICONS = os.path.join(ROOT, "public", "icons")
ANDROID_RES = os.path.join(ROOT, "android", "app", "src", "main", "res")


def draw_star(draw, cx, cy, outer_r, inner_r, fill, outline=None, width=0, rotation=-math.pi / 2):
    pts = []
    for i in range(10):
        ang = rotation + i * math.pi / 5
        r = outer_r if i % 2 == 0 else inner_r
        pts.append((cx + math.cos(ang) * r, cy + math.sin(ang) * r))
    draw.polygon(pts, fill=fill)
    if outline and width > 0:
        draw.polygon(pts, outline=outline, width=width)


def draw_four_sparkle(draw, cx, cy, r, fill, outline=None, width=0):
    pts = []
    for i in range(8):
        ang = i * math.pi / 4
        rad = r if i % 2 == 0 else r * 0.28
        pts.append((cx + math.cos(ang) * rad, cy + math.sin(ang) * rad))
    draw.polygon(pts, fill=fill)
    if outline and width > 0:
        draw.polygon(pts, outline=outline, width=width)


def make_icon_canvas(size=1024, mask_round=False, foreground_only=False):
    # Supersample at 1024 for silky anti-aliasing
    S = 1024
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    if not foreground_only:
        # Bright crisp white rounded card background (inspired by Baby Coloring icon)
        pad = 24
        radius = 220
        d.rounded_rectangle(
            [pad, pad, S - pad, S - pad],
            radius=radius,
            fill=(255, 255, 255, 255),
            outline=(226, 236, 250, 255),
            width=10,
        )
        # Subtle sky tint wash at top inside card
        overlay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        od = ImageDraw.Draw(overlay)
        od.ellipse([-120, -280, S + 120, 480], fill=(224, 245, 255, 165))
        mask = Image.new("L", (S, S), 0)
        ImageDraw.Draw(mask).rounded_rectangle([pad + 5, pad + 5, S - pad - 5, S - pad - 5], radius=radius - 4, fill=255)
        img = Image.composite(Image.alpha_composite(img, overlay), img, mask)
        d = ImageDraw.Draw(img)

    ink = (30, 32, 54, 255)
    # Transform scale slightly down for adaptive icon safe zone
    sc = 0.72 if foreground_only else 1.0
    ox = (S - S * sc) / 2
    oy = (S - S * sc) / 2 - (16 if foreground_only else 0)

    def px(x):
        return ox + x * sc

    def py(y):
        return oy + y * sc

    def ps(v):
        return max(1, int(round(v * sc)))

    # Bold cute black-outline Unicorn head + smile (drawn behind crayons so neck tucks in!)
    # Rainbow-pastel mane tufts behind head
    mane_colors = [(255, 118, 184, 255), (255, 214, 102, 255), (125, 218, 255, 255)]
    mane_ellipses = [
        (295, 240, 495, 430, mane_colors[0]),
        (250, 340, 440, 520, mane_colors[1]),
        (260, 445, 455, 620, mane_colors[2]),
    ]
    for x1, y1, x2, y2, mcol in mane_ellipses:
        d.ellipse([px(x1), py(y1), px(x2), py(y2)], fill=mcol, outline=ink, width=ps(18))

    # Unicorn horn (sparkly gold with stripes)
    horn = [
        (px(520), py(270)),
        (px(615), py(295)),
        (px(615), py(105)),
    ]
    d.polygon(horn, fill=(255, 220, 90, 255), outline=ink, width=ps(18))
    d.line([(px(555), py(215)), (px(612), py(228))], fill=ink, width=ps(12))
    d.line([(px(580), py(162)), (px(612), py(172))], fill=ink, width=ps(12))

    # Unicorn ear
    ear = [(px(430), py(300)), (px(495), py(155)), (px(555), py(290))]
    d.polygon(ear, fill=(255, 255, 255, 255), outline=ink, width=ps(18))
    inner_ear = [(px(460), py(275)), (px(495), py(195)), (px(525), py(270))]
    d.polygon(inner_ear, fill=(255, 175, 210, 255))

    # Second ear (right)
    ear2 = [(px(610), py(295)), (px(695), py(185)), (px(720), py(335))]
    d.polygon(ear2, fill=(255, 255, 255, 255), outline=ink, width=ps(18))
    inner_ear2 = [(px(635), py(290)), (px(682), py(225)), (px(695), py(310))]
    d.polygon(inner_ear2, fill=(255, 175, 210, 255))

    # Neck & chest extending down cleanly behind crayons
    d.polygon(
        [
            (px(365), py(455)),
            (px(555), py(445)),
            (px(570), py(820)),
            (px(300), py(820)),
        ],
        fill=(255, 255, 255, 255),
        outline=ink,
        width=ps(18),
    )

    # Big cute rounded head + snout
    d.ellipse([px(380), py(270), px(775), py(610)], fill=(255, 255, 255, 255), outline=ink, width=ps(18))
    d.ellipse([px(555), py(405), px(815), py(610)], fill=(255, 255, 255, 255), outline=ink, width=ps(18))
    # Smooth interior overlap between head, snout, and neck
    d.ellipse([px(415), py(292), px(742), py(590)], fill=(255, 255, 255, 255))
    d.polygon([(px(395), py(505)), (px(535), py(505)), (px(542), py(615)), (px(360), py(615))], fill=(255, 255, 255, 255))

    # Forelock bangs
    d.ellipse([px(455), py(240), px(625), py(360)], fill=(255, 128, 191, 255), outline=ink, width=ps(16))

    # Cute smiling eye with sparkle highlight
    d.ellipse([px(545), py(375), px(615), py(450)], fill=ink)
    d.ellipse([px(572), py(387), px(600), py(415)], fill=(255, 255, 255, 255))
    d.ellipse([px(559), py(422), px(571), py(434)], fill=(255, 255, 255, 255))
    d.line([(px(532), py(380)), (px(552), py(395))], fill=ink, width=ps(12))

    # Rosy cheek
    d.ellipse([px(460), py(455), px(545), py(515)], fill=(255, 165, 200, 190))

    # Cute nostril & smile
    d.ellipse([px(725), py(475), px(748), py(505)], fill=ink)
    d.arc([px(650), py(495), px(775), py(580)], start=15, end=140, fill=ink, width=ps(14))

    # Colorful crayons along bottom edge (drawn on top of neck bottom!)
    crayon_colors = [
        (244, 67, 54),    # Red
        (255, 145, 0),    # Orange
        (255, 214, 0),    # Yellow
        (76, 209, 55),    # Green
        (35, 169, 242),   # Sky blue
        (63, 81, 224),    # Royal blue
        (171, 71, 235),   # Purple
    ]
    base_y = 955 if not foreground_only else 910
    cw = 112
    start_x = 120
    for i, col in enumerate(crayon_colors):
        cx = start_x + i * 112
        top_y = base_y - (185 if i % 2 == 0 else 210)
        tip_y = top_y - 90
        dark_col = (max(0, col[0] - 42), max(0, col[1] - 42), max(0, col[2] - 42), 255)
        light_col = (min(255, col[0] + 45), min(255, col[1] + 45), min(255, col[2] + 45), 255)
        d.polygon(
            [
                (px(cx - cw * 0.34), py(top_y + 12)),
                (px(cx + cw * 0.34), py(top_y + 12)),
                (px(cx + cw * 0.10), py(tip_y)),
                (px(cx - cw * 0.10), py(tip_y)),
            ],
            fill=(*col, 255),
            outline=ink,
            width=ps(8),
        )
        d.rounded_rectangle(
            [px(cx - cw * 0.44), py(top_y), px(cx + cw * 0.44), py(base_y)],
            radius=ps(18),
            fill=(*col, 255),
            outline=ink,
            width=ps(8),
        )
        d.rectangle(
            [px(cx - cw * 0.36), py(top_y + 20), px(cx - cw * 0.16), py(base_y - 20)],
            fill=(*light_col[:3], 130),
        )
        d.rectangle(
            [px(cx - cw * 0.40), py(top_y + 42), px(cx + cw * 0.40), py(top_y + 122)],
            fill=(255, 255, 255, 235),
        )
        d.ellipse(
            [px(cx - cw * 0.24), py(top_y + 58), px(cx + cw * 0.24), py(top_y + 106)],
            fill=dark_col,
        )

    # Cheerful floating stars & sparkles around the unicorn!
    draw_four_sparkle(d, px(225), py(205), ps(64), (255, 214, 0, 255), ink, ps(7))
    draw_star(d, px(820), py(220), ps(60), ps(28), (255, 118, 184, 255), ink, ps(7))
    draw_four_sparkle(d, px(845), py(415), ps(44), (77, 232, 194, 255), ink, ps(6))
    draw_star(d, px(175), py(480), ps(42), ps(20), (192, 132, 252, 255), ink, ps(6))

    if mask_round:
        round_mask = Image.new("L", (S, S), 0)
        ImageDraw.Draw(round_mask).ellipse([16, 16, S - 16, S - 16], fill=255)
        out = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        out.paste(img, (0, 0), round_mask)
        img = out

    return img.resize((size, size), Image.Resampling.LANCZOS)


def main():
    os.makedirs(PUBLIC_ICONS, exist_ok=True)
    make_icon_canvas(512).save(os.path.join(PUBLIC_ICONS, "icon-512.png"))
    make_icon_canvas(192).save(os.path.join(PUBLIC_ICONS, "icon-192.png"))
    make_icon_canvas(64).save(os.path.join(ROOT, "public", "favicon.png"))
    print("Generated PWA icons in public/icons/ and public/favicon.png")

    if "--android" in sys.argv and os.path.isdir(ANDROID_RES):
        densities = {
            "mipmap-mdpi": (48, 108),
            "mipmap-hdpi": (72, 162),
            "mipmap-xhdpi": (96, 216),
            "mipmap-xxhdpi": (144, 324),
            "mipmap-xxxhdpi": (192, 432),
        }
        for folder, (legacy_sz, fg_sz) in densities.items():
            out_dir = os.path.join(ANDROID_RES, folder)
            os.makedirs(out_dir, exist_ok=True)
            make_icon_canvas(legacy_sz, mask_round=False).save(os.path.join(out_dir, "ic_launcher.png"))
            make_icon_canvas(legacy_sz, mask_round=True).save(os.path.join(out_dir, "ic_launcher_round.png"))
            make_icon_canvas(fg_sz, foreground_only=True).save(os.path.join(out_dir, "ic_launcher_foreground.png"))
        # Solid clean white adaptive icon background
        bg_xml = os.path.join(ANDROID_RES, "values", "ic_launcher_background.xml")
        os.makedirs(os.path.dirname(bg_xml), exist_ok=True)
        with open(bg_xml, "w", encoding="utf-8") as f:
            f.write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#FFFFFF</color>\n</resources>\n')
        print("Generated Android launcher icons in android/app/src/main/res/mipmap-*")


if __name__ == "__main__":
    main()
