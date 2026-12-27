"""Build the looping 36-second TechMart ad from the six supplied images.

pip install pillow numpy opencv-python-headless imageio-ffmpeg
Each scene lasts 6 seconds. During the final 1.25 s the outgoing art blurs
and recedes, while the next art comes forward with a smooth 3D perspective.
The final scene blends into the first, so the loop has no hard cut.
"""
from pathlib import Path
import math
import subprocess

import cv2
import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets/ad-source"
OUTPUT = ROOT / "assets/hero-ad.mp4"
POSTER = ROOT / "assets/hero-ad-poster.jpg"
CREATIVES = [
    ("asus-tuf.jpg", "ASUS TUF F16", "LAPTOP GAMING", "#f5c96b"),
    ("rtx-3050.jpg", "RTX 3050", "CARD ĐỒ HỌA", "#5bedb2"),
    ("iphone-17-pro.jpg", "iPhone 17 Pro", "ĐIỆN THOẠI", "#ff9a76"),
    ("rtx-4090.jpg", "RTX 4090", "CARD ĐỒ HỌA", "#e4bbc0"),
    ("msi-x870.jpg", "MSI X870", "BO MẠCH CHỦ", "#ee7785"),
    ("asrock-gpu.jpg", "ASRock Radeon", "CARD ĐỒ HỌA", "#ff7488"),
]
W, H, FPS, SECONDS = 720, 1280, 30, 36
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def smoothstep(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def prepare(index, name, title, category, accent):
    rgb = tuple(bytes.fromhex(accent[1:]))
    source = Image.open(SOURCE / name).convert("RGB")
    # Three independent planes: defocused environment, floating image, kinetic type.
    background = ImageOps.fit(source, (800, 1380), method=Image.Resampling.LANCZOS)
    bg = cv2.cvtColor(np.asarray(background), cv2.COLOR_RGB2BGR)
    bg = cv2.GaussianBlur(bg, (0, 0), 46).astype(np.float32)
    bg = np.clip(bg * .25 + np.array([15, 12, 11], dtype=np.float32), 0, 255).astype(np.uint8)
    haze = np.zeros_like(bg)
    cv2.circle(haze, (155, 370), 210, rgb[::-1], -1)
    cv2.circle(haze, (665, 1040), 180, rgb[::-1], -1)
    bg = cv2.addWeighted(bg, 1, cv2.GaussianBlur(haze, (0, 0), 120), .64, 0)

    # Retain the supplied art as-is; slim rim and genuine perspective instead
    # of the thick white picture frame from the first version.
    image = ImageOps.contain(source, (628, 930), method=Image.Resampling.LANCZOS)
    artwork = Image.new("RGBA", (image.width + 8, image.height + 8))
    pen = ImageDraw.Draw(artwork)
    pen.rounded_rectangle((0, 0, artwork.width-1, artwork.height-1), radius=6,
                          fill=(*rgb, 255), outline=(255, 255, 255, 185), width=2)
    artwork.paste(image, (4, 4))
    card = cv2.cvtColor(np.asarray(artwork), cv2.COLOR_RGBA2BGRA)

    # Small persistent brand lockup. Other type animates independently below.
    header = Image.new("RGBA", (W, H))
    pen = ImageDraw.Draw(header)
    pen.text((38, 46), "T", font=ImageFont.truetype(BOLD, 50), fill=(245, 199, 113, 255))
    pen.text((92, 52), "TECHMART", font=ImageFont.truetype(BOLD, 24), fill="white")
    pen.text((94, 84), "THE TECH EDIT / 2026", font=ImageFont.truetype(FONT, 12), fill=(220, 226, 236, 215))
    pen.line((38, 125, 682, 125), fill=(255, 255, 255, 80), width=1)
    footer = Image.new("RGBA", (W, H))
    pen = ImageDraw.Draw(footer)
    pen.text((39, 1073), f"{index + 1:02d}  /  06     •     {category}",
             font=ImageFont.truetype(BOLD, 17), fill=(*rgb, 255))
    pen.text((37, 1113), title, font=ImageFont.truetype(BOLD, 42), fill="white")
    pen.text((40, 1183), "KHÁM PHÁ TẠI TECHMART  ↗", font=ImageFont.truetype(BOLD, 17), fill=(234, 240, 247, 240))
    return bg, card, cv2.cvtColor(np.asarray(header), cv2.COLOR_RGBA2BGRA), cv2.cvtColor(np.asarray(footer), cv2.COLOR_RGBA2BGRA), rgb[::-1]


def project(card, index, local, drift=0):
    """Project the four corners of the artboard through a rotating 3D camera."""
    height, width = card.shape[:2]
    # Slow eased camera arc; avoid oscillating back and forth within a scene.
    arc = smoothstep((local + .5) / 6.5)
    direction = 1 if index % 2 else -1
    yaw = direction * (.21 - .42 * arc)
    pitch = .09 * math.cos(math.pi * arc + index * .7)
    roll = direction * (.023 - .046 * arc)
    cy, sy = math.cos(yaw), math.sin(yaw)
    cp, sp = math.cos(pitch), math.sin(pitch)
    cr, sr = math.cos(roll), math.sin(roll)
    zoom = .95 + .09 * smoothstep((local + .2) / 6)
    center_x = W / 2 + 13 * math.sin(local * .58 + index) + drift
    center_y = 626 + 12 * math.cos(local * .62 + index)
    points = []
    for x, y in [(-width/2, -height/2), (width/2, -height/2),
                 (width/2, height/2), (-width/2, height/2)]:
        xx, zz = x * cy, -x * sy
        yy, zz = y * cp - zz * sp, y * sp + zz * cp
        xx, yy = xx * cr - yy * sr, xx * sr + yy * cr
        scale = 1300 / (1300 + zz)
        points.append([center_x + xx * scale * zoom, center_y + yy * scale * zoom])
    return np.float32(points)


def composite(scene, index, local, drift=0, graphics=True):
    bg, card, header, footer, color = scene
    pan_x = int(40 + 17 * math.sin(local * .4 + index))
    pan_y = int(50 + 18 * math.cos(local * .33 + index))
    frame = bg[pan_y:pan_y + H, pan_x:pan_x + W].copy()
    points = project(card, index, local, drift)
    outline = np.round(points).astype(np.int32)
    # Extruded edge and soft shadow form the lower depth plane.
    shadow = np.zeros((H, W), dtype=np.uint8)
    cv2.fillConvexPoly(shadow, outline + [18, 28], 185)
    shadow = cv2.GaussianBlur(shadow, (0, 0), 24)
    frame = (frame.astype(np.float32) * (1 - shadow[..., None] / 510)).astype(np.uint8)
    cv2.fillConvexPoly(frame, outline + [8, 11], tuple(int(v * .22) for v in color))
    src = np.float32([[0, 0], [card.shape[1]-1, 0],
                      [card.shape[1]-1, card.shape[0]-1], [0, card.shape[0]-1]])
    warp = cv2.warpPerspective(card, cv2.getPerspectiveTransform(src, points), (W, H),
                               flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)
    alpha = warp[:, :, 3:4].astype(np.float32) / 255
    frame = (frame * (1 - alpha) + warp[:, :, :3] * alpha).astype(np.uint8)
    cv2.polylines(frame, [outline], True, color, 1, cv2.LINE_AA)
    # A moving light reflection gives the product/creative surface some gloss.
    light = np.zeros((H, W), dtype=np.uint8)
    sweep = (local * .20 + .18) % 1.4 - .2
    top = points[0] * (1 - sweep) + points[1] * sweep
    bottom = points[3] * (1 - sweep) + points[2] * sweep
    cv2.line(light, tuple(top.astype(int)), tuple(bottom.astype(int)), 12, 18, cv2.LINE_AA)
    light = cv2.GaussianBlur(light, (0, 0), 21)
    # Keep the reflection inside the product plane, so the HUD stays crisp.
    frame = np.clip(frame.astype(np.int16) + (light[..., None] * alpha).astype(np.int16), 0, 255).astype(np.uint8)
    # A delicate atmospheric grid and two drifting light flecks.
    for n in range(2):
        x = int(58 + n * 585 + 17 * math.sin(local * .45 + n))
        y = int(206 + n * 783 + 24 * math.cos(local * .4 + n))
        cv2.circle(frame, (x, y), 2, color, -1, cv2.LINE_AA)
    # Subtle dark gradient separates typography from the image, without a box.
    bottom = frame[1000:H].astype(np.float32)
    gradient = np.linspace(1, .21, H - 1000, dtype=np.float32)[:, None, None]
    frame[1000:H] = (bottom * gradient).astype(np.uint8)
    if not graphics:
        return frame
    return decorate(frame, scene, local, smoothstep((local + .5) / .75))


def decorate(frame, scene, local, visibility, progress=None):
    _, _, header, footer, color = scene
    # The fixed brand layer stays sharp even while artwork racks out of focus.
    brand_alpha = header[:, :, 3:4].astype(np.float32) / 255
    frame = (frame * (1 - brand_alpha) + header[:, :, :3] * brand_alpha).astype(np.uint8)
    offset = int((1 - visibility) * 28)
    matrix = np.float32([[1, 0, 0], [0, 1, offset]])
    kinetic = cv2.warpAffine(footer, matrix, (W, H), flags=cv2.INTER_LINEAR)
    a = kinetic[:, :, 3:4].astype(np.float32) / 255 * visibility
    frame = (frame * (1 - a) + kinetic[:, :, :3] * a).astype(np.uint8)
    cv2.line(frame, (39, 1243), (680, 1243), (80, 80, 80), 2, cv2.LINE_AA)
    length = int(641 * max(0, min(1, (local if progress is None else progress) / 6)))
    cv2.line(frame, (39, 1243), (39 + length, 1243), color, 3, cv2.LINE_AA)
    return frame


def render(scenes, time):
    index = int(time / 6) % len(scenes)
    local = time % 6
    if local < 4.75:
        return composite(scenes[index], index, local)
    next_index = (index + 1) % len(scenes)
    mix = smoothstep((local - 4.75) / 1.25)
    old = composite(scenes[index], index, local, -65 * mix, graphics=False)
    new = composite(scenes[next_index], next_index, local - 6, 65 * (1 - mix), graphics=False)
    # Defocus both depth planes while they pass one another; no black frames.
    defocus = 13 * math.sin(math.pi * mix)
    old = cv2.GaussianBlur(old, (0, 0), .4 + defocus, sigmaY=.4 + defocus * .55)
    new = cv2.GaussianBlur(new, (0, 0), .4 + defocus, sigmaY=.4 + defocus * .55)
    frame = cv2.addWeighted(old, 1 - mix, new, mix, 0)
    # Keep the TechMart lockup sharp; retire old copy before the new copy rises.
    if mix < .52:
        return decorate(frame, scenes[index], local, 1 - smoothstep(mix / .52))
    return decorate(frame, scenes[next_index], 0,
                    .74 * smoothstep((mix - .52) / .48), progress=local)


def main():
    scenes = [prepare(i, *creative) for i, creative in enumerate(CREATIVES)]
    first = render(scenes, 0)
    cv2.imwrite(str(POSTER), first, [cv2.IMWRITE_JPEG_QUALITY, 90])
    command = [imageio_ffmpeg.get_ffmpeg_exe(), "-hide_banner", "-loglevel", "error", "-y",
               "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS),
               "-i", "-", "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "22",
               "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(OUTPUT)]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as process:
        try:
            for frame in range(FPS * SECONDS):
                process.stdin.write(render(scenes, frame / FPS).tobytes())
            process.stdin.close()
            if process.wait() != 0:
                raise RuntimeError("ffmpeg failed to encode the video")
        except BaseException:
            process.kill()
            raise
    print(f"Created {OUTPUT} ({OUTPUT.stat().st_size / 1048576:.1f} MiB)")


if __name__ == "__main__":
    main()
