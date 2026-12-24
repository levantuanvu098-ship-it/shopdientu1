#!/usr/bin/env python3
"""Crop all product cards, remove Pinterest UI overlays, resolve names,
group by category. Emits output/crops/*.jpg + output/items.json."""
import json, os, re
import numpy as np
from PIL import Image
from scipy import ndimage

SRC = '/tmp/arena-coding-uploads/'
OUT = '/home/user/shopdientu1/output'
CROPS = f'{OUT}/crops'
os.makedirs(CROPS, exist_ok=True)

prod = json.load(open(f'{OUT}/products2.json', encoding='utf-8'))
corr = json.load(open(f'{OUT}/corrections.json', encoding='utf-8'))
cells = json.load(open(f'{OUT}/image1-cells.json'))
ASSIGN, FIX, MAIN, DROP = (corr.get(k, {}) for k in ('assign', 'name_fix', 'main', 'drop'))
CATFIX = corr.get('cat_fix', {})
CELLNAMES = corr.get('cells', {}).get('image-1.png', {})


def fill_nearest(arr, mask):
    if mask.any():
        idx = ndimage.distance_transform_edt(mask, return_indices=True)[1]
        arr[mask] = arr[idx[0][mask], idx[1][mask]]


def inpaint(arr, log):
    """Remove Pinterest UI overlays from uint8 HxWx3 array (in place)."""
    H, W, _ = arr.shape
    area = H * W
    R = arr[..., 0].astype(int); G = arr[..., 1].astype(int); B = arr[..., 2].astype(int)
    white = (R >= 231) & (G >= 231) & (B >= 231)
    red = (R > 160) & (G < 100) & (B < 110) & ((R - G) > 80) & ((R - B) > 70)
    dark = (R + G + B) < 330
    zones = {'TL': (0.0, 0.55, 0.0, 0.34), 'TR': (0.48, 1.0, 0.0, 0.36),
             'BL': (0.0, 0.60, 0.64, 1.0), 'BR': (0.50, 1.0, 0.62, 1.0)}
    mask = np.zeros((H, W), bool)

    def zone_of(cy, cx):
        for z, (x0, x1, y0, y1) in zones.items():
            if x0 * W <= cx <= x1 * W and y0 * H <= cy <= y1 * H:
                return z
        return None

    # --- red "Luu" buttons: solid red blob, dilated to swallow the AA ring ---
    rl, rn = ndimage.label(red)
    if rn:
        sizes = np.bincount(rl.ravel())
        for sl in ndimage.find_objects(rl):
            ys, xs = sl
            reg = rl[sl]
            lab_id = int(reg.max())
            sz = sizes[lab_id]
            if sz < 1800 or sz > 0.12 * area:
                continue
            if (reg > 0).mean() < 0.45:
                continue
            comp = np.zeros((H, W), bool)
            comp[ys, xs] = reg > 0
            comp = ndimage.binary_dilation(comp, iterations=6)
            # white text inside the red bbox
            sub = white[ys, xs]
            wl, wn = ndimage.label(sub)
            if wn:
                wsz = np.bincount(wl.ravel())
                cen = ndimage.center_of_mass(np.ones(sub.shape, np.uint8), wl, range(1, wn + 1))
                for k in range(1, wn + 1):
                    if wsz[k] < 25:
                        continue
                    cy, cx = cen[k - 1]
                    if wl[int(cy), int(cx)]:
                        wreg = np.zeros((H, W), bool)
                        wreg[ys, xs] = (wl == k)
                        mask |= wreg
            mask |= comp
            log.append('red-btn')

    # --- white UI (pills / share buttons / dots) in the 4 corners ---
    wl, wn = ndimage.label(white)
    if wn:
        sizes = np.bincount(wl.ravel())
        cen = ndimage.center_of_mass(np.ones((H, W), np.uint8), wl, range(1, wn + 1))
        for k in range(1, wn + 1):
            sz = sizes[k]
            if sz < 18 or sz > 0.15 * area:
                continue
            cy, cx = cen[k - 1]
            z = zone_of(cy, cx)
            if not z:
                continue
            sl = (wl == k)
            ys, xs = np.where(sl)
            h = int(ys.max() - ys.min() + 1); w = int(xs.max() - xs.min() + 1)
            if h < 5 or w < 5:
                continue
            if sz / (h * w) < 0.30:      # irregular white product area, not a pill
                continue
            # UI overlays hug the crop border
            if not (ys.min() < 56 or ys.max() > H - 40 or xs.min() < 56 or xs.max() > W - 40):
                continue
            if h > 0.45 * H and w > 0.45 * W:
                continue
            mask |= sl
            # dark content (text / icon) inside the pill bbox
            y0, y1 = max(0, int(ys.min()) - 4), min(H, int(ys.max()) + 5)
            x0, x1 = max(0, int(xs.min()) - 4), min(W, int(xs.max()) + 5)
            inner = np.zeros((H, W), bool)
            if (x1 - x0) <= 99 and (y1 - y0) <= 99:
                inner[y0:y1, x0:x1] = True
            dl, dn = ndimage.label(dark & inner)
            if dn:
                dsz = np.bincount(dl.ravel())
                dcen = ndimage.center_of_mass(np.ones((H, W), np.uint8), dl, range(1, dn + 1))
                for j in range(1, dn + 1):
                    if dsz[j] < 20 or dsz[j] > 3000:
                        continue
                    dy, dx = dcen[j - 1]
                    if ys.min() - 2 <= dy <= ys.max() + 2 and xs.min() - 2 <= dx <= xs.max() + 2:
                        mask |= (dl == j)
            log.append(f'white-{z}')

    # --- pills that merge into a light background: seed from their dark text ---
    # (component approach fails when photo bg >= 231, e.g. bg=252 on image-7[4])
    soft = (R + G + B) < 700            # any non-bright text/gray (letters ~215-230 too)
    dl, dn = ndimage.label(soft & ~mask)
    if dn:
        dsz = np.bincount(dl.ravel())
        objs = ndimage.find_objects(dl)
        cands = []
        for j in range(1, dn + 1):
            sz = dsz[j]
            if sz < 15 or sz > 1500:
                continue
            sl = objs[j - 1]
            ys, xs = sl
            y0, y1, x0, x1 = ys.start, ys.stop, xs.start, xs.stop
            h = y1 - y0; w = x1 - x0
            if h < 5 or h > 42 or w < 7 or w > 320:
                continue
            if not (0.55 <= (w / h) <= 4.0):   # letters line up; icons are square-ish
                continue
            if not (y0 < 40 or y1 > H - 40 or x0 < 40 or x1 > W - 40):
                continue
            z = zone_of((y0 + y1) / 2, (x0 + x1) / 2)
            if not z:
                continue
            cands.append((j, y0, y1, x0, x1, z))
        # group candidates into text lines (nearby bboxes)
        used = set()
        for a in range(len(cands)):
            if a in used:
                continue
            j, ay0, ay1, ax0, ax1, az = cands[a]
            line = [(j, ay0, ay1, ax0, ax1)]
            for b in range(a + 1, len(cands)):
                if b in used:
                    continue
                j2, by0, by1, bx0, bx1, bz = cands[b]
                if bz != az:
                    continue
                if abs((by0 + by1) / 2 - (ay0 + ay1) / 2) > 26:
                    continue
                if min(ax1, bx1) - max(ax0, bx0) > -16:   # x-gap <= 16
                    line.append((j2, by0, by1, bx0, bx1))
                    used.add(b)
            used.add(a)
            ly0 = min(x[1] for x in line); ly1 = max(x[2] for x in line)
            lx0 = min(x[3] for x in line); lx1 = max(x[4] for x in line)
            total = sum(dsz[x[0]] for x in line)
            lw = lx1 - lx0; lh = ly1 - ly0
            if lw < 16 or lw > 330 or lh < 8 or lh > 50:
                continue
            if total < 40 or total > 9000:
                continue
            if not (ly0 < 40 or ly1 > H - 40 or lx0 < 40 or lx1 > W - 40):
                continue
            # must hug a vertical side: keeps bottom-center bezel logos safe
            if not (lx0 < 110 or lx1 > W - 110):
                continue
            # pill rect = text line + padding
            ry0 = max(0, ly0 - 10); ry1 = min(H, ly1 + 10)
            rx0 = max(0, lx0 - 20); rx1 = min(W, lx1 + 20)
            rect = np.zeros((H, W), bool)
            rect[ry0:ry1, rx0:rx1] = True
            bright = (R >= 238) & (G >= 238) & (B >= 238)
            if bright[rect].mean() < 0.55:      # not a white pill plateau
                continue
            # colored product may poke into the padded bottom rows: ignore them
            core = np.zeros((H, W), bool)
            core[max(0, ly0 - 10):min(H, ly1 + 4), rx0:rx1] = True
            sat = (np.max(arr, 2).astype(int) - np.min(arr, 2).astype(int)) > 20
            if sat[core & rect].mean() > 0.15:   # colored product area, not a pill
                continue
            # fill: bright pill/bg pixels + small dark glyphs inside the rect
            m = rect & ((R + G + B) >= 700)
            neutral = (np.max(arr, 2).astype(int) - np.min(arr, 2).astype(int)) < 30
            dl2, dn2 = ndimage.label(soft & neutral & rect & ~mask)
            if dn2:
                s2 = np.bincount(dl2.ravel())
                c2 = ndimage.center_of_mass(np.ones((H, W), np.uint8), dl2, range(1, dn2 + 1))
                for t in range(1, dn2 + 1):
                    if s2[t] < 1600:
                        gy = c2[t - 1][0]
                        if ly0 - 4 <= gy <= ly1 + 4:
                            m |= (dl2 == t)
            if m.sum() < 400:
                continue
            mask |= m
            log.append(f'pill-{az}')

    # --- mid-gray UI (dots, chevrons) 195..230 neutral, hugging an edge ---
    mx = arr.max(2).astype(int); mn = arr.min(2).astype(int)
    grayui = (mx - mn < 22) & (mx >= 195) & (mx < 231)
    gl, gn = ndimage.label(grayui)
    if gn:
        gsz = np.bincount(gl.ravel())
        gcen = ndimage.center_of_mass(np.ones((H, W), np.uint8), gl, range(1, gn + 1))
        for k in range(1, gn + 1):
            sz = gsz[k]
            if sz < 20 or sz > 0.04 * area:
                continue
            cy, cx = gcen[k - 1]
            z = zone_of(cy, cx)
            if not z:
                continue
            sl = (gl == k)
            ys, xs = np.where(sl)
            h = int(ys.max() - ys.min() + 1); w = int(xs.max() - xs.min() + 1)
            if h < 5 or w < 5 or sz / (h * w) < 0.35:
                continue
            if not (ys.min() < 40 or ys.max() > H - 40 or xs.min() < 40 or xs.max() > W - 40):
                continue
            mask |= sl
            log.append(f'gray-{z}')

    fill_nearest(arr, mask)
    return mask.any()


# ---------------- categories ----------------
def category(name):
    n = name.lower()
    if re.search(r'tai nghe|presonus|earphone|headphone', n): return 'Tai nghe'
    if 'apple watch' in n or re.search(r'\bwatch\b', n): return 'Đồng hồ'
    if 'máy ảnh' in n or 'eos 60d' in n or 'canon eos' in n: return 'Máy ảnh'
    if re.search(r'điện thoại|iphone|oppo|poco|xiaomi|smartphone', n): return 'Điện thoại'
    if re.search(r'\bipad\b|tablet', n): return 'Máy tính bảng'
    if re.search(r'giá đỡ|kệ |sạc |adapter|hub\b', n): return 'Phụ kiện'
    if re.search(r'màn hình|monitor|\bimac\b|philips|viewsonic|ktc |hp 27|ips7', n): return 'Màn hình'
    if re.search(r'combo pc|pc gaming|máy tính để bàn', n): return 'Máy tính bộ'
    if re.search(r'laptop|macbook|ordinateur|legion|strix g|notebook|zephyrus|gt83|\bloq\b|pc portable|victus', n): return 'Laptop'
    if re.search(r'bo mạch chủ|mainboard|motherboard', n): return 'Bo mạch chủ'
    if re.search(r'\bram\b|hyperx|kingston|gskill|lexar|\bfury\b', n): return 'RAM'
    if re.search(r'ổ cứng|\bssd\b|predator gm7000', n): return 'Ổ cứng'
    if re.search(r'\bcpu\b|ryzen', n): return 'CPU'
    if re.search(r'nguồn|\bpsu\b|apvia|kcas|es850|power supply|\bthor\b', n): return 'Nguồn'
    if re.search(r'tản nhiệt|quạt|\bcooler\b', n): return 'Tản nhiệt'
    if re.search(r'vỏ case|\bcase\b|nzxt', n): return 'Vỏ case'
    if re.search(r'\bvga\b|geforce|\brtx\b|\bgtx\b|radeon|видеокарта|carte graphique|graphics card|igame|inno3d|gigabyte|placa de video|colorful|七彩虹|geforc', n):
        return 'Card đồ họa (VGA)'
    return 'Khác'


items = []

for rec in prod:
    f = rec['file']
    A = ASSIGN.get(f, {}); N = FIX.get(f, {}); M = MAIN.get(f, {})
    D = set(str(x) for x in DROP.get(f, []))
    CF = CATFIX.get(f, {})
    img = Image.open(SRC + f).convert('RGB')
    for i, c in enumerate(rec['cards']):
        if str(i) in D:
            continue
        kind = c.get('kind', 'card')
        if kind == 'chip':
            continue
        name = A.get(str(i)) or N.get(str(i)) or M.get(str(i)) or c.get('name') or ''
        if not name:
            continue
        box = (int(c['x']), int(c['y']), int(c['x'] + c['w']), int(c['y'] + c['h']))
        crop = img.crop(box)
        arr = np.asarray(crop).copy()
        log = []
        inpaint(arr, log)
        out = Image.fromarray(arr)
        fn = f'{f[:-4]}-{i:02d}.jpg'
        out.save(f'{CROPS}/{fn}', quality=88)
        cat = CF.get(str(i)) or category(name)
        items.append({'file': f, 'idx': i, 'kind': kind, 'name': name,
                      'cat': cat, 'crop': fn, 'w': out.width, 'h': out.height, 'ov': log})

# image-1 iPhone grid cells
if CELLNAMES:
    img = Image.open(SRC + 'image-1.png').convert('RGB')
    for i, (x0, y0, x1, y1) in enumerate(cells):
        name = CELLNAMES.get(str(i))
        if not name:
            continue
        crop = img.crop((x0, y0, x1, y1))
        arr = np.asarray(crop).copy()
        log = []
        # floating screenshot UI icon overlapping the last cell (bottom-right circle)
        H, W, _ = arr.shape
        if i == 29:
            mx = arr.max(2).astype(int); mn = arr.min(2).astype(int)
            gray = (mx - mn < 26) & (mx > 115) & (mx < 220)   # translucent gray circle
            sub = np.zeros((H, W), bool)
            sub[int(H * 0.55):, int(W * 0.10):] = True
            wl, wn = ndimage.label(gray & sub)
            if wn:
                sizes = np.bincount(wl.ravel())
                for k in range(1, wn + 1):
                    if sizes[k] < 300 or sizes[k] > 0.4 * H * W:
                        continue
                    sl = (wl == k)
                    ys, xs = np.where(sl)
                    bw = int(xs.max() - xs.min() + 1); bh = int(ys.max() - ys.min() + 1)
                    if sizes[k] / (bw * bh) > 0.45 and bh < 0.6 * H and bw < 0.95 * W:
                        m = np.zeros((H, W), bool)
                        m[max(0, int(ys.min()) - 3):int(ys.max()) + 4,
                          max(0, int(xs.min()) - 3):int(xs.max()) + 4] = True
                        fill_nearest(arr, m)
                        log = ['icon-br']
                        break
        fn = f'image-1-{i:02d}.jpg'
        Image.fromarray(arr).save(f'{CROPS}/{fn}', quality=88)
        cat = CATFIX.get('image-1.png', {}).get(str(i)) or 'Điện thoại'
        items.append({'file': 'image-1.png', 'idx': i, 'kind': 'cell', 'name': name,
                      'cat': cat, 'crop': fn, 'w': x1 - x0, 'h': y1 - y0, 'ov': log})

json.dump(items, open(f'{OUT}/items.json', 'w'), ensure_ascii=False, indent=1)
from collections import Counter
print('items:', len(items))
print('by cat:', dict(Counter(x['cat'] for x in items)))
print('inpainted:', [(x['file'], x['idx'], x['ov']) for x in items if x['ov']])
