"""Rebuild the 11 optimized monitor-banner images from supplied source photos.

Requires Pillow (pip install pillow). Originals live in assets/category-promo/source.
"""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1] / 'assets/category-promo'
for index in range(1, 12):
    source = root / 'source' / f'{index:02d}.jpg'
    image = Image.open(source).convert('RGB')
    image.thumbnail((800, 1400), Image.Resampling.LANCZOS)
    image.save(root / f'{index:02d}.webp', 'WEBP', quality=84, method=6)
