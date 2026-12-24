#!/usr/bin/env python3
"""Render the final self-contained HTML: base64 product cards grouped by category."""
import base64, json, os
from collections import Counter, defaultdict

OUT = '/home/user/shopdientu1/output'
items = json.load(open(f'{OUT}/items.json', encoding='utf-8'))

counts = Counter(it['cat'] for it in items)
# biggest groups first, 'Khác' always last
order = sorted([c for c in counts if c != 'Khác'], key=lambda c: -counts[c])
if counts.get('Khác'):
    order.append('Khác')

by_cat = defaultdict(list)
for it in items:
    by_cat[it['cat']].append(it)

def b64(path):
    with open(path, 'rb') as f:
        return base64.b64encode(f.read()).decode()

# pre-encode unique crops
enc = {}
for it in items:
    if it['crop'] not in enc:
        enc[it['crop']] = b64(f"{OUT}/crops/{it['crop']}")

total = len(items)
files = len({it['file'] for it in items})

parts = []
parts.append('''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Danh sách sản phẩm</title>
<style>
  *{box-sizing:border-box}
  body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;
       background:#f2f2f5;color:#16161a;margin:0;padding:28px 22px 60px}
  header{max-width:1280px;margin:0 auto 8px}
  h1{font-size:27px;margin:0 0 6px;letter-spacing:-.3px}
  .sub{color:#6e6e73;font-size:14px;margin-bottom:6px}
  .toc{font-size:13px;color:#48484a;line-height:1.9;margin:10px 0 4px}
  .toc a{color:#c41230;text-decoration:none;margin-right:12px;white-space:nowrap}
  .toc a:hover{text-decoration:underline}
  main{max-width:1280px;margin:0 auto}
  h2{font-size:19px;margin:34px 0 14px;padding:10px 16px;background:#fff;
     border-left:6px solid #e60023;border-radius:8px;
     box-shadow:0 1px 3px rgba(0,0,0,.09);display:flex;justify-content:space-between;
     align-items:baseline;gap:10px}
  h2 .cnt{font-size:13px;font-weight:500;color:#8e8e93}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(184px,1fr));gap:14px}
  .card{background:#fff;border-radius:10px;overflow:hidden;
        box-shadow:0 1px 4px rgba(0,0,0,.10);transition:transform .15s,box-shadow .15s}
  .card:hover{transform:translateY(-3px);box-shadow:0 6px 16px rgba(0,0,0,.16)}
  .ph{width:100%;aspect-ratio:1/1;background:#fafafa;display:flex;align-items:center;justify-content:center}
  .ph img{width:100%;height:100%;object-fit:contain;display:block}
  .nm{padding:9px 11px 12px;font-size:13px;font-weight:600;line-height:1.4;word-break:break-word}
  footer{max-width:1280px;margin:46px auto 0;text-align:center;color:#a1a1a6;font-size:12px}
  @media (max-width:520px){.grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}}
</style>
</head>
<body>
<header>
  <h1>Danh sách sản phẩm</h1>
  <div class="sub">__TOTAL__ sản phẩm · cắt từ __FILES__ ảnh nguồn · ảnh + tên hiển thị theo từng nhóm</div>
  <div class="toc">__TOC__</div>
</header>
<main>
'''.replace('__TOTAL__', str(total)).replace('__FILES__', str(files))
   .replace('__TOC__', ' · '.join(f'<a href="#c{i}">{c} ({counts[c]})</a>' for i, c in enumerate(order))))

for i, cat in enumerate(order):
    its = by_cat[cat]
    parts.append(f'<h2 id="c{i}"><span>{cat}</span><span class="cnt">{len(its)} sản phẩm</span></h2>\n<div class="grid">')
    for it in its:
        name = (it['name'] or '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
        parts.append(
            '<div class="card"><div class="ph"><img src="data:image/jpeg;base64,%s" alt="%s" loading="lazy"></div>'
            '<div class="nm">%s</div></div>' % (enc[it['crop']], name, name))
    parts.append('</div>')

parts.append('</main>\n<footer>Danh sách được tạo tự động từ các ảnh Pinterest đã cắt và đối chiếu tên sản phẩm.</footer>\n</body>\n</html>')

html = '\n'.join(parts)
path = f'{OUT}/danh-sach-san-pham.html'
with open(path, 'w', encoding='utf-8') as f:
    f.write(html)
print('written', path, f'{os.path.getsize(path)/1024/1024:.2f} MB', 'items', total)
