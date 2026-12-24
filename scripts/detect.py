#!/usr/bin/env python3
"""Detect Pinterest product cards + caption lines in screenshots."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
import json, os, glob, sys

UPLOADS = '/tmp/arena-coding-uploads'
OUT = '/home/user/shopdientu1/output'
os.makedirs(OUT, exist_ok=True)

def load_mask(path):
    im = Image.open(path).convert('RGB')
    a = np.asarray(im).astype(np.int16)
    nonwhite = (a.min(axis=2) < 250)
    return im, a, nonwhite

def components(mask, min_area=30):
    lab, n = ndimage.label(mask, structure=np.ones((3, 3)))
    out = []
    for i, sl in enumerate(ndimage.find_objects(lab)):
        if sl is None:
            continue
        y0, y1 = sl[0].start, sl[0].stop
        x0, x1 = sl[1].start, sl[1].stop
        area = int((lab[sl] == i + 1).sum())
        if area < min_area:
            continue
        out.append(dict(x=x0, y=y0, w=x1 - x0, h=y1 - y0, area=area,
                        fill=round(area / max(1, (x1 - x0) * (y1 - y0)), 3)))
    return out

def detect_cards(path):
    im, a, nonwhite = load_mask(path)
    W, H = im.size
    comps = components(nonwhite, min_area=4000)

    # card candidates: reasonably sized boxes
    cards = []
    for c in comps:
        if c['w'] < 80 or c['h'] < 80:
            continue
        if c['w'] > W * 0.75 or c['h'] > H * 0.95:
            continue
        if c['area'] < 12000:
            continue
        cards.append(c)

    # split horizontally-merged components at column boundaries
    # infer typical card width from the mode of widths
    if cards:
        widths = sorted(c['w'] for c in cards)
        tw = widths[len(widths) // 2]
        split = []
        for c in cards:
            if c['w'] > tw * 1.6:
                # find white vertical gutters inside
                x0, x1 = c['x'], c['x'] + c['w']
                strip = nonwhite[c['y']:c['y'] + c['h'], x0:x1]
                colfill = strip.mean(axis=0)
                white_cols = colfill < 0.02
                # find runs of white cols >= 8 px
                runs = []
                i = 0
                while i < len(white_cols):
                    if white_cols[i]:
                        j = i
                        while j < len(white_cols) and white_cols[j]:
                            j += 1
                        if j - i >= 8:
                            runs.append((i, j))
                        i = j
                    else:
                        i += 1
                if runs:
                    bounds = [0] + [ (r[0]+r[1])//2 for r in runs ] + [c['w']]
                    for k in range(len(bounds)-1):
                        sx = x0 + bounds[k]; ex = x0 + bounds[k+1]
                        if ex - sx < 80: continue
                        sub = nonwhite[c['y']:c['y']+c['h'], sx:ex]
                        ys, xs = np.nonzero(sub)
                        if len(xs) == 0: continue
                        split.append(dict(x=sx+int(xs.min()), y=c['y']+int(ys.min()),
                                          w=int(xs.max()-xs.min()+1), h=int(ys.max()-ys.min()+1),
                                          area=int(sub.sum()), fill=1.0))
                else:
                    split.append(c)
            else:
                split.append(c)
        cards = split

    # drop cards touching top or bottom edge (cut off)
    cards = [c for c in cards if c['y'] > 3 and c['y'] + c['h'] < H - 3]
    # drop cards touching left/right edge? keep (columns start at x~5)
    return im, a, nonwhite, cards

def detect_text_lines(nonwhite, cards, img_h):
    """dark-ish text components not inside cards, grouped into lines"""
    # text = dark pixels
    return None

def debug_image(path, cards, lines, outpath):
    im = Image.open(path).convert('RGB')
    d = ImageDraw.Draw(im)
    try:
        font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
    except Exception:
        font = ImageFont.load_default()
    for i, c in enumerate(cards):
        d.rectangle([c['x'], c['y'], c['x']+c['w'], c['y']+c['h']], outline=(0,200,0), width=3)
        d.text((c['x']+4, c['y']+4), str(i), fill=(255,0,0), font=font)
    for i, l in enumerate(lines):
        d.rectangle([l['x'], l['y'], l['x']+l['w'], l['y']+l['h']], outline=(0,0,255), width=2)
        d.text((l['x']+2, max(0,l['y']-18)), str(l.get('card',-1)), fill=(255,0,255), font=font)
    im.save(outpath, quality=90)

if __name__ == '__main__':
    files = sorted(glob.glob(f'{UPLOADS}/*.png'), key=lambda x: int(os.path.basename(x).split('-')[1].split('.')[0]))
    for p in files:
        im, a, nonwhite, cards = detect_cards(p)
        print(os.path.basename(p), im.size, 'cards=', len(cards), [ (c['x'],c['y'],c['w'],c['h']) for c in cards ])
