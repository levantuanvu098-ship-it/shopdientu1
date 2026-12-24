#!/usr/bin/env python3
"""Render debug overlays: green=card, blue=caption strip, red=no name."""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

OUT = '/home/user/shopdientu1/output'
prods = json.load(open(f'{OUT}/products2.json', encoding='utf-8'))
os.makedirs(f'{OUT}/debug', exist_ok=True)
try:
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)
except Exception:
    font = ImageFont.load_default()

only = sys.argv[1:] if len(sys.argv) > 1 else None
for rec in prods:
    if only and rec['file'] not in only:
        continue
    im = Image.open(f"/tmp/arena-coding-uploads/{rec['file']}").convert('RGB')
    d = ImageDraw.Draw(im)
    # unique banner to avoid any display caching
    d.rectangle([0, 0, im.width, 34], fill=(255, 0, 255))
    d.text((8, 4), f"DEBUG {rec['file']}  n={len(rec['cards'])}", fill=(255, 255, 255), font=font)
    for i, c in enumerate(rec['cards']):
        if c.get('kind') == 'chip':
            continue
        col = (0, 190, 0) if c['name'] else (255, 0, 0)
        d.rectangle([c['x'], c['y'], c['x'] + c['w'], c['y'] + c['h']], outline=col, width=3)
        top = c['y'] + c['h'] + 2
        d.rectangle([c['x'], top, c['x'] + c['w'], min(im.height, top + 66)], outline=(0, 120, 255), width=2)
        label = f"{i}:{c['name'] or '???'}"
        ty = c['y'] + 4
        d.rectangle([c['x'], ty, c['x'] + d.textlength(label, font=font) + 8, ty + 26], fill=(255, 255, 0))
        d.text((c['x'] + 4, ty + 2), label, fill=(0, 0, 0), font=font)
    if im.width > 1568:
        im = im.resize((1568, int(im.height * 1568 / im.width)), Image.LANCZOS)
    im.save(f"{OUT}/debug/{rec['file'].replace('.png', '.jpg')}", quality=88)
    print('saved', rec['file'])
