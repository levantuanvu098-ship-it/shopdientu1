"""Render the silent, looping featured-products hero from the nine provided photos.

Run with Pillow, NumPy, OpenCV and imageio-ffmpeg installed:
    python scripts/build-featured-video.py
The source artwork remains in assets/featured-source for reproducible rebuilds.
"""
from pathlib import Path
import math
import subprocess
import cv2
import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'assets/featured-source'
OUTPUT = ROOT / 'assets/featured-edit.mp4'
POSTER = ROOT / 'assets/featured-edit-poster.jpg'
W, H, FPS, SCENE = 960, 360, 15, 30  # Nine scenes, two seconds each.
SCENES = [
    ('rog-duo.jpg', 'ROG ZEPHYRUS DUO', 'LAPTOP GAMING', (188, 158, 255)),
    ('zenbook.jpg', 'ZENBOOK SPACE EDITION', 'CREATOR LAPTOP', (168, 135, 250)),
    ('mouse.jpg', 'WIRELESS SYMM', 'ACCESSORIES', (255, 187, 94)),
    ('xiaomi.jpg', 'XIAOMI 15 ULTRA', 'SMARTPHONE', (235, 183, 117)),
    ('vivo.jpg', 'VIVO X100 PRO', 'SMARTPHONE', (153, 196, 255)),
    ('iphone-15.jpg', 'IPHONE 15 PRO', 'SMARTPHONE', (206, 185, 161)),
    ('asus-tuf.jpg', 'ASUS TUF F16', 'LAPTOP GAMING', (246, 197, 101)),
    ('rtx-3050.jpg', 'GEFORCE RTX 3050', 'PC COMPONENTS', (123, 227, 176)),
    ('iphone-17-concept.jpg', 'IPHONE 17 PRO', 'CONCEPT ART', (255, 155, 104)),
]


def scene_art(filename, accent):
    source = Image.open(SOURCE / filename).convert('RGB')
    # The blurred backplate keeps the photo's palette without enlarging its embedded copy.
    bg = np.asarray(ImageOps.fit(source, (W, H), method=Image.Resampling.LANCZOS))[:, :, ::-1].copy()
    bg = cv2.GaussianBlur(bg, (0, 0), 35).astype(np.float32) * .29
    bg += np.array([15, 14, 12], dtype=np.float32)
    bg = np.clip(bg, 0, 255).astype(np.uint8)
    card = ImageOps.contain(source, (262, 322), method=Image.Resampling.LANCZOS)
    card = np.asarray(card)[:, :, ::-1].copy()
    # Colored back panel, not a crop of the supplied design.
    panel = np.zeros((card.shape[0] + 6, card.shape[1] + 6, 3), np.uint8)
    panel[:] = accent[::-1]
    panel[3:-3, 3:-3] = card
    return bg, panel


def render_scene(i, phase, prepared):
    bg, card = prepared[i]
    _, name, category, accent = SCENES[i]
    out = bg.copy()
    # Gentle stage lights and a vignette frame the supplied graphic.
    yy, xx = np.mgrid[0:H, 0:W]
    glow = np.exp(-(((xx - 718) / 290) ** 2 + ((yy - 175) / 170) ** 2) * 2.0) * .14
    out = np.clip(out.astype(np.float32) + glow[:, :, None] * np.array(accent[::-1]), 0, 255).astype(np.uint8)
    out = cv2.rectangle(out, (0, 0), (W - 1, H - 1), (47, 50, 67), 1)
    # A floating, slightly yawed portrait moves continuously across the stage.
    ch, cw = card.shape[:2]
    drift = 16 * (phase - .5)
    tilt = 11 * math.sin(phase * math.pi * .8 + i * .8)
    cx, cy = 732 + drift, 177 - 4 * math.sin(phase * math.pi)
    points = np.float32([[cx - cw/2 + tilt, cy - ch/2], [cx + cw/2 - tilt, cy - ch/2 + 4],
                         [cx + cw/2 + tilt, cy + ch/2 - 4], [cx - cw/2 - tilt, cy + ch/2]])
    shadow = np.zeros((H, W), np.uint8)
    cv2.fillConvexPoly(shadow, np.int32(points + [14, 14]), 175)
    shadow = cv2.GaussianBlur(shadow, (0, 0), 18)
    out = (out.astype(np.float32) * (1 - shadow[:, :, None].astype(np.float32) / 400)).astype(np.uint8)
    src = np.float32([[0, 0], [cw-1, 0], [cw-1, ch-1], [0, ch-1]])
    transformed = cv2.warpPerspective(card, cv2.getPerspectiveTransform(src, points), (W, H))
    mask = cv2.warpPerspective(np.full((ch, cw), 255, np.uint8), cv2.getPerspectiveTransform(src, points), (W, H))
    alpha = mask[:, :, None].astype(np.float32) / 255
    out = (out * (1 - alpha) + transformed * alpha).astype(np.uint8)
    cv2.polylines(out, [np.int32(points)], True, accent[::-1], 2, cv2.LINE_AA)
    # Copy stays within the video; page heading remains real text outside the media.
    cv2.putText(out, 'TECHMART  /  THE TECH EDIT', (65, 83), cv2.FONT_HERSHEY_SIMPLEX, .54, (218, 224, 241), 1, cv2.LINE_AA)
    cv2.line(out, (65, 99), (480, 99), (83, 91, 112), 1, cv2.LINE_AA)
    cv2.putText(out, category.upper(), (65, 146), cv2.FONT_HERSHEY_SIMPLEX, .58, accent[::-1], 1, cv2.LINE_AA)
    cv2.putText(out, name, (65, 207), cv2.FONT_HERSHEY_SIMPLEX, .78, (255, 255, 255), 2, cv2.LINE_AA)
    cv2.putText(out, f'{i+1:02d} / {len(SCENES):02d}    COLLECTION', (65, 294), cv2.FONT_HERSHEY_SIMPLEX, .49, (189, 195, 211), 1, cv2.LINE_AA)
    cv2.line(out, (65, 313), (500, 313), (88, 96, 119), 2, cv2.LINE_AA)
    cv2.line(out, (65, 313), (65 + round(435 * phase), 313), accent[::-1], 2, cv2.LINE_AA)
    return out


def main():
    prepared = [scene_art(file, color) for file, _, _, color in SCENES]
    first = render_scene(0, .2, prepared)
    Image.fromarray(cv2.cvtColor(first, cv2.COLOR_BGR2RGB)).save(POSTER, quality=88, optimize=True)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    args = [ffmpeg, '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}',
            '-r', str(FPS), '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'veryfast',
            '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(OUTPUT)]
    proc = subprocess.Popen(args, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    try:
        for i in range(len(SCENES)):
            for f in range(SCENE):
                phase = f / SCENE
                frame = render_scene(i, phase, prepared)
                if f >= SCENE - 8:
                    t = (f - (SCENE - 8)) / 8
                    t = t * t * (3 - 2 * t)
                    incoming = render_scene((i + 1) % len(SCENES), t * .16, prepared)
                    frame = cv2.addWeighted(frame, 1-t, incoming, t, 0)
                proc.stdin.write(frame.tobytes())
    finally:
        proc.stdin.close()
    log = proc.stderr.read().decode(errors='replace')
    if proc.wait():
        raise RuntimeError(log[-3000:])
    print(f'{OUTPUT}: {OUTPUT.stat().st_size / 1e6:.2f} MB, {len(SCENES)*SCENE/FPS:.0f} s')


if __name__ == '__main__':
    main()
