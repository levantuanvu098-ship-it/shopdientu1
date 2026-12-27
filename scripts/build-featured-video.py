"""Build a silent, seamless full-bleed edit from the nine supplied product photos.

Requires Pillow, NumPy, OpenCV and imageio-ffmpeg. Rebuild with:
    python scripts/build-featured-video.py
Source artwork remains in assets/featured-source for reproducibility.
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
W, H, FPS, SCENE = 960, 360, 15, 30  # Nine scenes, two seconds apiece.
FILES = [
    'rog-duo.jpg', 'zenbook.jpg', 'mouse.jpg', 'xiaomi.jpg', 'vivo.jpg',
    'iphone-15.jpg', 'asus-tuf.jpg', 'rtx-3050.jpg', 'iphone-17-concept.jpg',
]


def prepare(filename):
    source = Image.open(SOURCE / filename).convert('RGB')
    # Edge-to-edge image plane: the artwork, not an empty painted canvas,
    # fills every pixel of the video. A second plane preserves the whole poster.
    cover = ImageOps.fit(source, (W + 110, H + 40), Image.Resampling.LANCZOS)
    cover = cv2.cvtColor(np.asarray(cover), cv2.COLOR_RGB2BGR)
    poster = ImageOps.contain(source, (248, H + 6), Image.Resampling.LANCZOS)
    poster = cv2.cvtColor(np.asarray(poster), cv2.COLOR_RGB2BGR)
    return cover, poster


def scene_frame(i, phase, sources):
    cover, _ = sources[i]
    # Moving full-bleed image under three clear product artworks. No vacant
    # typography column, numbered scenes or timeline graphic.
    cx = round(52 + 23 * (phase - .5))
    cy = round(18 + 11 * math.sin(phase * math.pi))
    out = cover[cy:cy + H, cx:cx + W].copy()
    out = cv2.convertScaleAbs(out, alpha=.58, beta=3)
    out = cv2.GaussianBlur(out, (0, 0), 15)
    planes = [((i - 1) % len(sources), 162, .84, -10),
              ((i + 1) % len(sources), 799, .84, 10),
              (i, 480, 1.0, 0)]
    for index, center, scale, yaw in planes:
        poster = sources[index][1]
        if scale != 1:
            poster = cv2.resize(poster, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
        ch, cw = poster.shape[:2]
        x = center + 14 * (phase - .5) * (1 if index % 2 else -1)
        y = H / 2 + 5 * math.sin(phase * math.pi + index * .6)
        tilt = yaw + 6 * math.sin(index * .85 + phase * 1.6)
        corners = np.float32([[x-cw/2+tilt, y-ch/2], [x+cw/2-tilt, y-ch/2+3],
                              [x+cw/2+tilt, y+ch/2-3], [x-cw/2-tilt, y+ch/2]])
        shadow = np.zeros((H, W), np.uint8)
        cv2.fillConvexPoly(shadow, np.int32(corners + [12, 11]), 190)
        shadow = cv2.GaussianBlur(shadow, (0, 0), 13)
        out = (out.astype(np.float32) * (1 - shadow[:, :, None].astype(np.float32) / 390)).astype(np.uint8)
        src = np.float32([[0, 0], [cw-1, 0], [cw-1, ch-1], [0, ch-1]])
        matrix = cv2.getPerspectiveTransform(src, corners)
        plane = cv2.warpPerspective(poster, matrix, (W, H))
        mask = cv2.warpPerspective(np.full((ch, cw), 255, np.uint8), matrix, (W, H))
        alpha = mask[:, :, None].astype(np.float32) / 255
        out = (out * (1 - alpha) + plane * alpha).astype(np.uint8)
    return out


def transition(outgoing, incoming, progress):
    # A shallow depth-of-field pull plus a travelling, feathered image reveal.
    # No overprinted titles, counter or progress meter obscure the supplied art.
    ease = progress * progress * (3 - 2 * progress)
    if ease < .5:
        outgoing = cv2.GaussianBlur(outgoing, (0, 0), ease * 13 + .01)
    if ease < 1:
        incoming = cv2.GaussianBlur(incoming, (0, 0), (1-ease) * 9 + .01)
    # Soft wipe ensures the two different photos do not appear as ghosted doubles.
    edge = (ease * (W + 300)) - 150
    mask = np.clip((edge - np.arange(W, dtype=np.float32)) / 170 + .5, 0, 1)
    return (outgoing * (1 - mask)[None, :, None] + incoming * mask[None, :, None]).astype(np.uint8)


def main():
    sources = [prepare(file) for file in FILES]
    first = scene_frame(0, .15, sources)
    Image.fromarray(cv2.cvtColor(first, cv2.COLOR_BGR2RGB)).save(POSTER, quality=89, optimize=True)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    args = [ffmpeg, '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}',
            '-r', str(FPS), '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'veryfast',
            '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(OUTPUT)]
    proc = subprocess.Popen(args, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    try:
        for i in range(len(FILES)):
            for f in range(SCENE):
                phase = f / SCENE
                frame = scene_frame(i, phase, sources)
                if f >= SCENE - 9:
                    t = (f - (SCENE - 9)) / 9
                    next_frame = scene_frame((i + 1) % len(FILES), t * .2, sources)
                    frame = transition(frame, next_frame, t)
                proc.stdin.write(frame.tobytes())
    finally:
        proc.stdin.close()
    log = proc.stderr.read().decode(errors='replace')
    if proc.wait():
        raise RuntimeError(log[-3000:])
    print(f'{OUTPUT}: {OUTPUT.stat().st_size / 1e6:.2f} MB, {len(FILES)*SCENE/FPS:.0f} s')


if __name__ == '__main__':
    main()
