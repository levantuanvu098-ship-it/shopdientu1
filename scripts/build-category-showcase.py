"""Prepare four transparent product cutouts from existing catalog photography.

Requires pillow, numpy and opencv-python-headless. Source photos remain unchanged.
"""
from pathlib import Path
import cv2
import numpy as np
from PIL import Image
ROOT = Path(__file__).resolve().parents[1]
SOURCES = {
    'phone': 'assets/products/iphone/ipx1.jpg',
    'laptop': 'assets/web/microsoft-surface-laptop-13-inch-tim.jpg',
    'component': 'assets/products/verified/zotac-gaming-geforce-rtx-4090-amp-extreme-airo.jpg',
    'audio': 'assets/products/verified/sony-wh-1000xm5-black.jpg',
}
OUT = ROOT / 'assets/category-showcase'
OUT.mkdir(parents=True, exist_ok=True)
for name, source in SOURCES.items():
    image = np.asarray(Image.open(ROOT / source).convert('RGB'))
    # These four catalog shots have a white studio backdrop. Fill the product's
    # internal white details, but leave the exterior white background transparent.
    near_white = np.all(image > 243, axis=2)
    mask = (~near_white).astype(np.uint8) * 255
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    filled = np.zeros_like(mask)
    for contour in contours:
        if cv2.contourArea(contour) > image.shape[0] * image.shape[1] * .0006:
            cv2.drawContours(filled, [contour], -1, 255, -1)
    filled = cv2.GaussianBlur(filled, (0, 0), .8)
    yy, xx = np.where(filled > 10)
    if not len(xx):
        raise ValueError(f'No product found in {source}')
    margin = 5
    left, right = max(0, xx.min()-margin), min(image.shape[1], xx.max()+margin+1)
    top, bottom = max(0, yy.min()-margin), min(image.shape[0], yy.max()+margin+1)
    rgba = np.dstack((image, filled))[top:bottom, left:right]
    Image.fromarray(rgba, 'RGBA').save(OUT / f'{name}.webp', 'WEBP', quality=92, method=6)
    print(name, rgba.shape, (OUT / f'{name}.webp').stat().st_size)
