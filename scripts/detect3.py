#!/usr/bin/env python3
"""Detect cards, OCR the caption strip under each card, emit products2.json."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
from rapidocr_onnxruntime import RapidOCR
import json, os, glob, re

UPLOADS = '/tmp/arena-coding-uploads'
OUT = '/home/user/shopdientu1/output'
os.makedirs(f'{OUT}/debug', exist_ok=True)

ocr = RapidOCR()

SRC_PAT = re.compile(
    r'(shopee|lazada|amazon|ebay|aliexpress|được tài trợ|duoc tai tro|sponsored|best\s*buy|'
    r'walmart|newegg|target|etsy|flipkart|rakuten|galaxus|xataaka|habitium|\bnfm\b|media\s*markt|'
    r'coolblue|fnac|cdiscount|\bwish\b|\btemu\b|alibaba|carousell|qoo10|jumia|noon\.com|mercari|'
    r'offerup|wallapop|microcenter|b&h|bhphoto|adorama|overclockers|tiki|sendo|nguyễn kim|'
    r'điện máy|fptshop|fpt shop|mobileworld|the\s*gioi\s*di\s*dong|'
    r'ebay\.[a-z]{2}|amazon\.[a-z]{2}|picclick|bonanza|olx|manomano|wayfair|lowes|'
    r'home\s*depot|sam.?s\s*club|costco|best\s*buy\.com|micro\s*center|newegg\.com|'
    r'ajooba|noon|jumia|mall\.com|shop\.com|overstock|qvc|hsn|bh\s*photo)',
    re.I)
UI_PAT = re.compile(
    r'(nhận\s* xét|thêm nhận|mô tả|truy cập|phong cảnh|hình nền|ý tưởng|bạn có thể thích|'
    r'xem thêm|bình luận|đăng nhập|tìm kiếm|theo dõi|ghim|chia sẻ|^lưu$|^đã lưu$|'
    r'khám phá|sự kiện|bộ mạch chủ|mạch điện|thiết bị công nghệ|thiết kế phòng game|'
    r'hình nền game|công nghệ máy tính|^bàn phím$|^máy tính$|^công nghệ$|'
    r'^\d+\s*nhận xét|thêm bình luận|get the app|sign\s*up|log\s*in|'
    r'^[\d.,]+\s*(k|m|b)?$)', re.I)


def is_source(t):
    return bool(SRC_PAT.search(t or ''))

DOTS_PAT = re.compile(r'^[.·。…‧・\s]{1,8}$')
URL_PAT = re.compile(r'(pinterest\.com|pin/|http)', re.I)

def is_ui(t):
    t = (t or '').strip()
    if DOTS_PAT.match(t) or URL_PAT.search(t):
        return True
    return bool(UI_PAT.match(t))

# ---------------------------------------------------------------- detection ---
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

    cards = [c for c in cards if c['y'] > 3 and c['y'] + c['h'] < H - 3]

    # sort reading order (row bands then x)
    cards.sort(key=lambda c: (c['y'] // 8, c['x']))
    return im, cards

# ------------------------------------------------------------------ ocr -------
def caption_lines(im, c, cards, H, scale=3):
    """OCR the strip below card c; return list of text lines (top->bottom)."""
    if c['w'] >= 400:   # main pin: strip would capture comment UI
        return []
    top = c['y'] + c['h'] + 2
    bot = min(H - 2, top + 66)
    for o in cards:
        if o is not c and abs(o['x'] - c['x']) < 70 and o['y'] > c['y']:
            bot = min(bot, o['y'] - 2)
    if bot - top < 12:
        return []
    pad = 6
    x0 = max(0, c['x'] - pad); x1 = min(im.width, c['x'] + c['w'] + pad)
    crop = im.crop((x0, top, x1, bot))
    crop = crop.resize((crop.width * scale, crop.height * scale), Image.LANCZOS)
    res, _ = ocr(np.asarray(crop))
    if not res:
        return []
    items = []
    for box, txt, score in res:
        ys = [p[1] for p in box]; xs = [p[0] for p in box]
        items.append(dict(yc=sum(ys) / 4, x0=min(xs), x1=max(xs), t=txt.strip()))
    items.sort(key=lambda it: (it['yc'], it['x0']))
    lines, cur = [], []
    for it in items:
        if cur and abs(it['yc'] - cur[0]['yc']) > 16:
            lines.append(cur); cur = []
        cur.append(it)
    if cur:
        lines.append(cur)
    out = []
    for ln in lines:
        ln.sort(key=lambda it: it['x0'])
        out.append(' '.join(it['t'] for it in ln).strip())
    return [t for t in out if t]

def build_name(lines):
    lines = [t for t in lines if t and not is_ui(t)]
    if not lines:
        return '', lines
    # drop trailing source/sponsor lines
    title_lines = []
    for i, t in enumerate(lines):
        if is_source(t):
            continue
        title_lines.append(t)
        if i == 0 and t.endswith(('...', '…')):
            break   # truncated single-line title; rest are source lines
    if not title_lines:
        return '', lines
    name = title_lines[0]
    if len(title_lines) > 1 and not name.endswith(('...', '…')):
        name = name + ' ' + title_lines[1]
    return name.strip(), lines

# ----------------------------------------------------------------- main -------
def main():
    files = sorted(glob.glob(f'{UPLOADS}/*.png'),
                   key=lambda x: int(os.path.basename(x).split('-')[1].split('.')[0]))
    products = []
    for p in files:
        fname = os.path.basename(p)
        im, cards = detect(p)
        H = im.height
        print(f'== {fname}: {len(cards)} cards')
        for idx, c in enumerate(cards):
            lines = caption_lines(im, c, cards, H)
            name, raw = build_name(lines)
            c['kind'] = 'main' if c['w'] >= 400 else 'card'
            # suggestion chips: exact 129-130px tall, no caption
            if 126 <= c['h'] <= 133 and 274 <= c['w'] <= 284 and not name:
                c['kind'] = 'chip'
            c['lines'] = raw
            c['name'] = name
            print(f"  [{idx}] ({c['x']},{c['y']},{c['w']},{c['h']}) {c['kind']}: {name!r} raw={raw}")
        products.append(dict(file=fname, size=list(im.size), cards=cards))
    with open(f'{OUT}/products2.json', 'w', encoding='utf-8') as f:
        json.dump(products, f, ensure_ascii=False, indent=1)
    print('saved products2.json')

if __name__ == '__main__':
    main()
