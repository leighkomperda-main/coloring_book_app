#!/usr/bin/env python3
"""Deterministic black-and-white coloring page processor & flood-fill QA verifier.

Usage:
  python3 scripts/process_coloring_page.py <src_png> <dest_png>
  python3 scripts/process_coloring_page.py --verify-all <pages_dir>
  python3 scripts/process_coloring_page.py --contact-sheet <prefix> <pages_dir> <out_png>
"""

import json
import os
import sys
from collections import deque
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT_W = 1200
OUT_H = 840
MARGIN = 16
INNER_W = OUT_W - MARGIN * 2  # 1168
INNER_H = OUT_H - MARGIN * 2  # 808

# 4-color crisp antialiased palette: white, light gray, dark gray, ink #1A1A2E
PALETTE = [
    255, 255, 255,
    184, 184, 200,
    100, 100, 120,
    26, 26, 46,
] + [255, 255, 255] * 252


def _extract_ink_mask(gray_img: Image.Image) -> bytearray:
    """Return 1D bytearray (0=white, 1=ink) of size INNER_W * INNER_H."""
    w, h = gray_img.size
    local_max = gray_img.filter(ImageFilter.MaxFilter(9))
    lum = gray_img.tobytes()
    lmax = local_max.tobytes()
    n = w * h
    ink = bytearray(n)
    for i in range(n):
        v = lum[i]
        if v < 128 or (v < 185 and (lmax[i] - v) > 42):
            ink[i] = 1
    return ink


def _despeckle(ink: bytearray, w: int, h: int) -> bytearray:
    out = bytearray(ink)
    for y in range(1, h - 1):
        row = y * w
        for x in range(1, w - 1):
            i = row + x
            if not ink[i]:
                continue
            nb = (
                ink[i - 1] + ink[i + 1]
                + ink[i - w] + ink[i + w]
                + ink[i - w - 1] + ink[i - w + 1]
                + ink[i + w - 1] + ink[i + w + 1]
            )
            if nb <= 1:
                out[i] = 0
    return out


def _bridge_pinholes(ink: bytearray, w: int, h: int) -> bytearray:
    out = bytearray(ink)
    for y in range(1, h - 1):
        row = y * w
        for x in range(1, w - 1):
            i = row + x
            if ink[i]:
                continue
            if (ink[i - 1] and ink[i + 1]) or (ink[i - w] and ink[i + w]):
                out[i] = 1
    return out


def _build_4color_indexed(full_ink: bytearray, w: int, h: int) -> Image.Image:
    """Map binary ink + tiny 3x3 edge antialiasing to a 4-color palette PNG."""
    idx_bytes = bytearray(w * h)
    # 0 = white, 1 = light AA, 2 = dark AA, 3 = solid ink
    for y in range(h):
        row = y * w
        y0 = y > 0
        y1 = y < h - 1
        for x in range(w):
            i = row + x
            if full_ink[i]:
                idx_bytes[i] = 3
                continue
            nb = 0
            if x > 0 and full_ink[i - 1]:
                nb += 2
            if x + 1 < w and full_ink[i + 1]:
                nb += 2
            if y0 and full_ink[i - w]:
                nb += 2
            if y1 and full_ink[i + w]:
                nb += 2
            if x > 0 and y0 and full_ink[i - w - 1]:
                nb += 1
            if x + 1 < w and y0 and full_ink[i - w + 1]:
                nb += 1
            if x > 0 and y1 and full_ink[i + w - 1]:
                nb += 1
            if x + 1 < w and y1 and full_ink[i + w + 1]:
                nb += 1
            if nb >= 6:
                idx_bytes[i] = 2
            elif nb >= 3:
                idx_bytes[i] = 1

    img = Image.frombytes("P", (w, h), bytes(idx_bytes))
    img.putpalette(PALETTE)
    return img


def analyze_image(png_path: str) -> dict:
    """Run RegionEngine-equivalent metrics on a 1200x840 processed PNG."""
    im = Image.open(png_path).convert("L")
    w, h = im.size
    if (w, h) != (OUT_W, OUT_H):
        return {
            "path": png_path,
            "ok": False,
            "reason": f"bad_dimensions_{w}x{h}",
        }

    lum = im.tobytes()
    n = w * h
    is_line = bytearray(n)
    ink_count = 0
    for i in range(n):
        if lum[i] < 175:
            is_line[i] = 1
            ink_count += 1

    ink_pct = (ink_count / n) * 100.0

    # Solid blob percentage using integral image for 15x15 all-ink neighborhoods
    # Check stride of 1 for accuracy via summed-area table
    sw = w + 1
    # Use row-sum arrays in pure Python efficiently on downsampled 2x grid (600x420 -> 7x7 window ~14x14)
    dw, dh = w // 2, h // 2
    ds = bytearray(dw * dh)
    for y in range(dh):
        r0 = (y * 2) * w
        r1 = r0 + w
        dr = y * dw
        for x in range(dw):
            xx = x * 2
            if is_line[r0 + xx] and is_line[r0 + xx + 1] and is_line[r1 + xx] and is_line[r1 + xx + 1]:
                ds[dr + x] = 1
    sat = [0] * ((dw + 1) * (dh + 1))
    dsw = dw + 1
    for y in range(1, dh + 1):
        rs = 0
        doff = (y - 1) * dw
        soff = y * dsw
        poff = (y - 1) * dsw
        for x in range(1, dw + 1):
            rs += ds[doff + x - 1]
            sat[soff + x] = sat[poff + x] + rs
    win = 7  # 14x14 full-res pixels
    area = win * win
    blob_hits = 0
    total_win = (dw - win) * (dh - win)
    for y in range(dh - win):
        r0 = y * dsw
        r1 = (y + win) * dsw
        for x in range(dw - win):
            s = sat[r1 + x + win] - sat[r1 + x] - sat[r0 + x + win] + sat[r0 + x]
            if s == area:
                blob_hits += 1
    solid_blob_pct = (blob_hits / max(1, total_win)) * 100.0

    # 4-connected BFS mirroring RegionEngine.js
    visited = bytearray(is_line)
    # Count white regions >= 120 px
    region_count = 0
    largest_region = 0
    q = deque()
    for y in range(h):
        row = y * w
        for x in range(w):
            idx = row + x
            if visited[idx]:
                continue
            visited[idx] = 1
            q.append(idx)
            sz = 0
            while q:
                cur = q.popleft()
                sz += 1
                cy, cx = divmod(cur, w)
                if cx > 0:
                    nb = cur - 1
                    if not visited[nb]:
                        visited[nb] = 1
                        q.append(nb)
                if cx + 1 < w:
                    nb = cur + 1
                    if not visited[nb]:
                        visited[nb] = 1
                        q.append(nb)
                if cy > 0:
                    nb = cur - w
                    if not visited[nb]:
                        visited[nb] = 1
                        q.append(nb)
                if cy + 1 < h:
                    nb = cur + w
                    if not visited[nb]:
                        visited[nb] = 1
                        q.append(nb)
            if sz >= 120:
                region_count += 1
                if sz > largest_region:
                    largest_region = sz

    largest_region_pct = (largest_region / n) * 100.0
    file_kb = round(os.path.getsize(png_path) / 1024.0, 1)

    issues = []
    if ink_pct < 3.5:
        issues.append(f"ink_too_low({ink_pct:.2f}%)")
    if ink_pct > 40.0:
        issues.append(f"ink_too_high({ink_pct:.2f}%)")
    if solid_blob_pct > 4.0:
        issues.append(f"solid_blobs({solid_blob_pct:.2f}%)")
    if region_count < 16:
        issues.append(f"too_few_regions({region_count})")
    if largest_region_pct > 62.0:
        issues.append(f"largest_region_too_big({largest_region_pct:.2f}%)")

    return {
        "file": os.path.basename(png_path),
        "ink_pct": round(ink_pct, 2),
        "solid_blob_pct": round(solid_blob_pct, 2),
        "region_count": region_count,
        "largest_region_pct": round(largest_region_pct, 2),
        "file_kb": file_kb,
        "ok": len(issues) == 0,
        "issues": issues,
    }


def process_one(src_path: str, dest_path: str) -> dict:
    im = Image.open(src_path).convert("L")
    sw, sh = im.size
    target_ratio = INNER_W / INNER_H
    src_ratio = sw / sh
    if src_ratio > target_ratio:
        crop_w = int(round(sh * target_ratio))
        left = (sw - crop_w) // 2
        im = im.crop((left, 0, left + crop_w, sh))
    else:
        crop_h = int(round(sw / target_ratio))
        top = (sh - crop_h) // 2
        im = im.crop((0, top, sw, top + crop_h))

    im = im.resize((INNER_W, INNER_H), Image.Resampling.LANCZOS)
    ink = _extract_ink_mask(im)
    ink = _despeckle(ink, INNER_W, INNER_H)
    ink = _bridge_pinholes(ink, INNER_W, INNER_H)

    # Paste centered onto 1200x840 canvas
    full = bytearray(OUT_W * OUT_H)
    for y in range(INNER_H):
        dst_off = (y + MARGIN) * OUT_W + MARGIN
        src_off = y * INNER_W
        full[dst_off:dst_off + INNER_W] = ink[src_off:src_off + INNER_W]

    # Draw crisp 6px rounded border into a mask layer
    border_img = Image.new("L", (OUT_W, OUT_H), 0)
    draw = ImageDraw.Draw(border_img)
    draw.rounded_rectangle([14, 14, OUT_W - 15, OUT_H - 15], radius=24, outline=255, width=6)
    bbytes = border_img.tobytes()
    for i in range(OUT_W * OUT_H):
        if bbytes[i]:
            full[i] = 1

    out_img = _build_4color_indexed(full, OUT_W, OUT_H)
    os.makedirs(os.path.dirname(os.path.abspath(dest_path)), exist_ok=True)
    out_img.save(dest_path, format="PNG", optimize=True)
    return analyze_image(dest_path)


def make_contact_sheet(prefix: str, pages_dir: str, out_png: str) -> None:
    files = sorted(
        f for f in os.listdir(pages_dir)
        if f.startswith(prefix) and f.endswith(".png")
    )
    if not files:
        print(f"No files found for prefix '{prefix}' in {pages_dir}", file=sys.stderr)
        sys.exit(1)

    cols = 4
    rows = (len(files) + cols - 1) // cols
    tw, th = 380, 266
    pad = 16
    label_h = 26
    sheet_w = cols * tw + (cols + 1) * pad
    sheet_h = rows * (th + label_h) + (rows + 1) * pad

    sheet = Image.new("RGB", (sheet_w, sheet_h), (235, 245, 255))
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 14)
    except Exception:
        font = ImageFont.load_default()

    for idx, fname in enumerate(files):
        r, c = divmod(idx, cols)
        x = pad + c * (tw + pad)
        y = pad + r * (th + label_h + pad)
        img = Image.open(os.path.join(pages_dir, fname)).convert("RGB")
        img = img.resize((tw, th), Image.Resampling.LANCZOS)
        sheet.paste(img, (x, y))
        draw.rectangle([x, y, x + tw - 1, y + th - 1], outline=(40, 80, 120), width=2)
        draw.text((x + 4, y + th + 5), fname[:-4], fill=(20, 40, 70), font=font)

    os.makedirs(os.path.dirname(os.path.abspath(out_png)), exist_ok=True)
    sheet.save(out_png, format="PNG", optimize=True)
    print(json.dumps({"sheet": out_png, "count": len(files), "size": [sheet_w, sheet_h]}))


def verify_all(pages_dir: str) -> None:
    files = sorted(f for f in os.listdir(pages_dir) if f.endswith(".png"))
    failed = 0
    total_kb = 0.0
    for fname in files:
        res = analyze_image(os.path.join(pages_dir, fname))
        total_kb += res.get("file_kb", 0.0)
        status = "PASS" if res["ok"] else "FAIL"
        print(f"[{status}] {json.dumps(res)}")
        if not res["ok"]:
            failed += 1
    print(f"Verified {len(files)} PNGs, failed={failed}, total={total_kb:.1f} KB ({total_kb/1024:.2f} MB)")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__, file=sys.stderr)
        sys.exit(2)
    if sys.argv[1] == "--verify-all":
        verify_all(sys.argv[2])
    elif sys.argv[1] == "--contact-sheet":
        if len(sys.argv) < 5:
            print(__doc__, file=sys.stderr)
            sys.exit(2)
        make_contact_sheet(sys.argv[2], sys.argv[3], sys.argv[4])
    else:
        res = process_one(sys.argv[1], sys.argv[2])
        print(json.dumps(res))
        sys.exit(0 if res["ok"] else 1)
