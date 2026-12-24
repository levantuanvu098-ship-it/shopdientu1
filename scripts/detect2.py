#!/usr/bin/env python3
"""Detect Pinterest product cards + caption lines, OCR names, emit JSON + debug images."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
from rapidocr_onnxruntime import RapidOCR
import json, os, glob, re, hashlib

UPLOADS = '/tmp/arena-coding-uploads'
OUT = '/home/user/shopdientu1/output'
os.makedirs(f'{OUT}/debug', exist_ok=True)
os.makedirs(f'{OUT}/crops', exist_ok=True)

ocr = RapidOCR()

# ---- source / UI line filters -------------------------------------------------
SRC_PAT = re.compile(
    r'(shopee|lazada|amazon|ebay|aliexpress|được tài trợ|duoc tai tro|sponsored|best\s*buy|'
    r'walmart|newegg|target|etsy|flipkart|rakuten|galaxus|xataaka|habitium|nfm|media\s*markt|'
    r'coolblue|fnac|cdiscount|wish|temu|alibaba|carousell|qoo10|jumia|noon\.com|mercari|'
    r'offerup|wallapop|microcenter|b&h|bhphoto|adorama|overclockers|tiki|sendo|nguyễn kim|'
    r'điện máy|fptshop|fpt shop|mobileworld|the\s*gioi\s*di\s*dong|gameflip|offerup|'
    r'ebay\.[a-z]{2}|amazon\.[a-z]{2}|shop\s*vietnam|shoppee|shoppé|ali\s*express|'
    r'bestbuy|buy\.com|lazada\.vn|shop\.vn|store|etsy\.com|iqvia|picclick|bonanza|'
    r'allegro|olx|zalando|manomano|leroymerlin|ikea|wayfair|overstock|lowes|home\s*depot)',
    re.I)
UI_PAT = re.compile(
    r'(nhận xét|thêm nhận xét|mô tả|truy cập|phong cảnh|hình nền|ý tưởng|bạn có thể thích|'
    r'xem thêm|bình luận|đăng nhập|tìm kiếm|theo dõi|ghim này|chia sẻ|lưu|đã lưu|'
    r'^\d+$|^[\d.,]+[km]?$|get the app|sign\s*up|log\s*in|download|khám phá|sự kiện|'
    r'bộ mạch chủ|mạch điện|thiết bị công nghệ|thiết kế phòng game|hình nền game|'
    r'công nghệ máy tính|bàn phím|máy tính|công nghệ)$', re.I)

def is_source_line(t):
    t = t.strip()
    if not t:
        return True
    if SRC_PAT.search(t):
        return True
    return False

def is_ui_line(t):
    return bool(UI_PAT.match(t.strip()))

# ---- detection ---------------------------------------------------------------
def detect(path):
    im = Image.open(path).convert('RGB')
    W, H = im.size
    a = np.asarray(im).astype(np.int16)
    nonwhite = a.min(axis=2) < 250
    lab, n = ndimage.label(nonwhite, structure=np.ones((3, 3)))
    comps = []
    for i, sl in enumerate(ndimage.find_objects(lab)):
        if sl is None:
            continue
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        area = int((lab[sl] == i + 1).sum())
        if area < 4000:
            continue
        comps.append(dict(x=x0, y=y0, w=x1 - x0, h=y1 - y0, area=area))

    cards = [c for c in comps if c['w'] >= 80 and c['h'] >= 80
             and c['w'] <= W * 0.75 and c['h'] <= H * 0.95 and c['area'] >= 12000]

    # split horizontally merged components at white gutters
    if cards:
        tw = sorted(c['w'] for c in cards)[len(cards) // 2]
        split = []
        for c in cards:
            if c['w'] > tw * 1.6:
                strip = nonwhite[c['y']:c['y'] + c['h'], c['x']:c['x'] + c['w']]
                colfill = strip.mean(axis=0)
                white = colfill < 0.02
                runs, i = [], 0
                while i < len(white):
                    if white[i]:
                        j = i
                        while j < len(white) and white[j]:
                            j += 1
                        if j - i >= 8:
                            runs.append((i, j))
                        i = j
                    else:
                        i += 1
                if runs:
                    bounds = [0] + [(r[0] + r[1]) // 2 for r in runs] + [c['w']]
                    for k in range(len(bounds) - 1):
                        sx, ex = c['x'] + bounds[k], c['x'] + bounds[k + 1]
                        if ex - sx < 80:
                            continue
                        sub = nonwhite[c['y']:c['y'] + c['h'], sx:ex]
                        ys, xs = np.nonzero(sub)
                        if len(xs) == 0:
                            continue
                        split.append(dict(x=sx + int(xs.min()), y=c['y'] + int(ys.min()),
                                          w=int(xs.max() - xs.min() + 1),
                                          h=int(ys.max() - ys.min() + 1),
                                          area=int(sub.sum())))
                else:
                    split.append(c)
            else:
                split.append(c)
        cards = split

    # drop cards cut off at top/bottom edge
    cards = [c for c in cards if c['y'] > 3 and c['y'] + c['h'] < H - 3]

    # drop suggestion chips: flat light bg + big centered interior label
    keep = []
    for c in cards:
        reg = a[c['y']:c['y'] + c['h'], c['x']:c['x'] + c['w']]
        g = reg.mean(axis=2)
        vals, counts = np.unique((reg // 8).reshape(-1, 3), axis=0, return_counts=True)
        mode_frac = counts.max() / (c['w'] * c['h'])
        med = float(np.median(g))
        # interior text
        dark = g < 120
        tl, _ = ndimage.label(dark, structure=np.ones((3, 3)))
        big_text = False
        for j, sl in enumerate(ndimage.find_objects(tl)):
            if sl is None:
                continue
            th = sl[0].stop - sl[0].start
            tw2 = sl[1].stop - sl[1].start
            if tw2 >= 0.45 * c['w'] and th >= 18:
                big_text = True
                break
        if mode_frac >= 0.75 and med >= 205 and big_text:
            continue  # chip
        keep.append(c)
    cards = keep

    # ---- caption text lines --------------------------------------------------
    dark = a.mean(axis=2) < 175
    # mask out card interiors (+4 px)
    inside = np.zeros_like(dark)
    for c in cards:
        y0 = max(0, c['y'] - 4); y1 = min(H, c['y'] + c['h'] + 4)
        x0 = max(0, c['x'] - 4); x1 = min(W, c['x'] + c['w'] + 4)
        inside[y0:y1, x0:x1] = True
    txt = dark & ~inside
    tl, n = ndimage.label(txt, structure=np.ones((3, 3)))
    parts = []
    for i, sl in enumerate(ndimage.find_objects(tl)):
        if sl is None:
            continue
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        h, w = y1 - y0, x1 - x0
        area = int((tl[sl] == i + 1).sum())
        if not (6 <= h <= 46 and 6 <= w <= 340 and area >= 60):
            continue
        parts.append(dict(x=x0, y=y0, w=w, h=h))
    # group parts into lines
    parts.sort(key=lambda p: (p['y'], p['x']))
    lines = []
    for p in parts:
        placed = False
        for L in lines:
            oy = min(L['y'] + L['h'], p['y'] + p['h']) - max(L['y'], p['y'])
            if oy > 0.5 * min(L['h'], p['h']):
                gap = p['x'] - (L['x'] + L['w'])
                gap2 = L['x'] - (p['x'] + p['w'])
                if -6 <= gap <= 16 or -6 <= gap2 <= 16:
                    x0 = min(L['x'], p['x']); x1 = max(L['x'] + L['w'], p['x'] + p['w'])
                    y0 = min(L['y'], p['y']); y1 = max(L['y'] + L['h'], p['y'] + p['h'])
                    L.update(x=x0, y=y0, w=x1 - x0, h=y1 - y0)
                    placed = True
                    break
        if not placed:
            lines.append(dict(p))
    # merge pass 2
    changed = True
    while changed:
        changed = False
        for i in range(len(lines)):
            for j in range(i + 1, len(lines)):
                A, B = lines[i], lines[j]
                oy = min(A['y'] + A['h'], B['y'] + B['h']) - max(A['y'], B['y'])
                if oy > 0.5 * min(A['h'], B['h']):
                    gap = max(A['x'], B['x']) - min(A['x'] + A['w'], B['x'] + B['w'])
                    if -6 <= gap <= 16:
                        x0 = min(A['x'], B['x']); x1 = max(A['x'] + A['w'], B['x'] + B['w'])
                        y0 = min(A['y'], B['y']); y1 = max(A['y'] + A['h'], B['y'] + B['h'])
                        A.update(x=x0, y=y0, w=x1 - x0, h=y1 - y0)
                        lines.pop(j)
                        changed = True
                        break
            if changed:
                break

    # pair lines to cards (caption sits just below the card)
    for c in cards:
        c['lines'] = []
    for L in lines:
        best = None
        for c in cards:
            gap = L['y'] - (c['y'] + c['h'])
            if -8 <= gap <= 34:
                ov = min(c['x'] + c['w'], L['x'] + L['w']) - max(c['x'], L['x'])
                if ov >= 0.5 * L['w'] and L['x'] >= c['x'] - 24 and L['x'] + L['w'] <= c['x'] + c['w'] + 24:
                    if best is None or gap < best[0]:
                        best = (gap, c)
        if best:
            best[1]['lines'].append(L)
    for c in cards:
        c['lines'].sort(key=lambda L: L['y'])
    return im, cards

def run_ocr(im, box, scale=2):
    x, y, w, h = box
    pad = 4
    crop = im.crop((max(0, x - pad), max(0, y - pad), min(im.width, x + w + pad), min(im.height, y + h + pad)))
    crop = crop.resize((crop.width * scale, crop.height * scale), Image.LANCZOS)
    arr = np.asarray(crop)
    res, _ = ocr(arr)
    if not res:
        return ''
    # join boxes left-to-right / by line
    texts = []
    for boxs, txt, score in res:
        texts.append((boxs, txt))
    texts.sort(key=lambda t: (round(np.array(t[0])[:, 1].mean() / 12), np.array(t[0])[:, 0].min()))
    return ' '.join(t for _, t in texts).strip()

def main():
    files = sorted(glob.glob(f'{UPLOADS}/*.png'),
                   key=lambda x: int(os.path.basename(x).split('-')[1].split('.')[0]))
    products = []
    for p in files:
        name = os.path.basename(p)
        im, cards = detect(p)
        print(f'== {name}: {len(cards)} cards')
        for idx, c in enumerate(cards):
            ltxt = [run_ocr(im, (L['x'], L['y'], L['w'], L['h'])) for L in c['lines']]
            c['ocr'] = ltxt
            print(f"  [{idx}] box=({c['x']},{c['y']},{c['w']},{c['h']}) lines={ltxt}")
        products.append(dict(file=name, size=list(im.size), cards=cards))
    with open(f'{OUT}/products.json', 'w', encoding='utf-8') as f:
        json.dump(products, f, ensure_ascii=False, indent=1)
    print('saved products.json')

if __name__ == '__main__':
    main()
