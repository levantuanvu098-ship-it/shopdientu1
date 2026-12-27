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
    ("asus-tuf.jpg", "ASUS TUF / GAMING LAPTOP", "#f5c96b"),
    ("rtx-3050.jpg", "GEFORCE / RTX 3050", "#5bedb2"),
    ("iphone-17-pro.jpg", "IPHONE / 17 PRO", "#ff9a76"),
    ("rtx-4090.jpg", "GEFORCE / RTX 4090", "#e4bbc0"),
    ("msi-x870.jpg", "MSI / X870 GAMING", "#ee7785"),
    ("asrock-gpu.jpg", "ASROCK / GRAPHICS", "#ff7488"),
]
W, H, FPS, SECONDS = 720, 1280, 24, 36
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def smoothstep(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def prepare(index, name, label, accent):
    rgb = tuple(bytes.fromhex(accent[1:]))
    source = Image.open(SOURCE / name).convert("RGB")
    # Large background for a separate, slower parallax plane behind the artwork.
    background = ImageOps.fit(source, (800, 1380), method=Image.Resampling.LANCZOS)
    bg = cv2.cvtColor(np.asarray(background), cv2.COLOR_RGB2BGR)
    bg = cv2.GaussianBlur(bg, (0, 0), 38).astype(np.float32)
    bg = np.clip(bg * .35 + np.array([15, 11, 9], dtype=np.float32), 0, 255).astype(np.uint8)
    # Bake soft color haze once, rather than blurring the whole frame every tick.
    haze = np.zeros_like(bg)
    cv2.circle(haze, (145, 360), 210, rgb[::-1], -1)
    cv2.circle(haze, (660, 1050), 190, rgb[::-1], -1)
    haze = cv2.GaussianBlur(haze, (0, 0), 110)
    bg = cv2.addWeighted(bg, 1, haze, .5, 0)

    image = ImageOps.contain(source, (630, 930), method=Image.Resampling.LANCZOS)
    artwork = Image.new("RGBA", (image.width + 18, image.height + 18))
    pen = ImageDraw.Draw(artwork)
    pen.rounded_rectangle((1, 1, artwork.width - 2, artwork.height - 2), 12,
                          fill=(236, 241, 250, 255), outline=(*rgb, 255), width=3)
    artwork.paste(image, (9, 9))
    card = cv2.cvtColor(np.asarray(artwork), cv2.COLOR_RGBA2BGRA)

    # Foreground HUD remains legible while the product plane moves independently.
    hud = Image.new("RGBA", (W, H))
    pen = ImageDraw.Draw(hud)
    pen.rounded_rectangle((35, 38, 685, 113), radius=22, fill=(8, 14, 23, 205),
                          outline=(*rgb, 130), width=2)
    pen.ellipse((54, 65, 69, 80), fill=rgb)
    pen.text((84, 59), "TECHMART  /  QUẢNG CÁO", font=ImageFont.truetype(BOLD, 18), fill="white")
    pen.rounded_rectangle((35, 1161, 685, 1262), radius=20, fill=(8, 14, 23, 185),
                          outline=(*rgb, 85), width=2)
    pen.text((54, 1180), label, font=ImageFont.truetype(BOLD, 22), fill="white")
    pen.text((54, 1225), f"{index + 1:02d}  /  06", font=ImageFont.truetype(FONT, 16), fill=(*rgb, 255))
    for n in range(6):
        pen.rounded_rectangle((527 + n * 25, 1229, 543 + n * 25, 1234), radius=2,
                              fill=(*rgb, 255) if n == index else (255, 255, 255, 90))
    return bg, card, cv2.cvtColor(np.asarray(hud), cv2.COLOR_RGBA2BGRA), rgb[::-1]


def project(card, index, local, drift=0):
    """Project the four corners of the artboard through a rotating 3D camera."""
    height, width = card.shape[:2]
    yaw = .17 * math.sin(.72 * local + index * 1.8)
    pitch = .095 * math.cos(.68 * local + index * 1.3)
    roll = .022 * math.sin(.9 * local + index * 1.7)
    cy, sy = math.cos(yaw), math.sin(yaw)
    cp, sp = math.cos(pitch), math.sin(pitch)
    cr, sr = math.cos(roll), math.sin(roll)
    zoom = .94 + .08 * smoothstep((local + .2) / 6)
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


def composite(scene, index, local, drift=0):
    bg, card, hud, color = scene
    pan_x = int(40 + 15 * math.sin(local * .42 + index))
    pan_y = int(50 + 17 * math.cos(local * .37 + index))
    frame = bg[pan_y:pan_y + H, pan_x:pan_x + W].copy()
    points = project(card, index, local, drift)
    outline = np.round(points).astype(np.int32)
    # Extruded edge and soft shadow form the lower depth plane.
    shadow = np.zeros((H, W), dtype=np.uint8)
    cv2.fillConvexPoly(shadow, outline + [18, 28], 185)
    shadow = cv2.GaussianBlur(shadow, (0, 0), 24)
    frame = (frame.astype(np.float32) * (1 - shadow[..., None] / 510)).astype(np.uint8)
    cv2.fillConvexPoly(frame, outline + [5, 9], tuple(int(v * .28) for v in color))
    src = np.float32([[0, 0], [card.shape[1]-1, 0],
                      [card.shape[1]-1, card.shape[0]-1], [0, card.shape[0]-1]])
    warp = cv2.warpPerspective(card, cv2.getPerspectiveTransform(src, points), (W, H),
                               flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)
    alpha = warp[:, :, 3:4].astype(np.float32) / 255
    frame = (frame * (1 - alpha) + warp[:, :, :3] * alpha).astype(np.uint8)
    cv2.polylines(frame, [outline], True, color, 2, cv2.LINE_AA)
    # A moving light reflection gives the product/creative surface some gloss.
    light = np.zeros((H, W), dtype=np.uint8)
    sweep = (local * .20 + .18) % 1.4 - .2
    top = points[0] * (1 - sweep) + points[1] * sweep
    bottom = points[3] * (1 - sweep) + points[2] * sweep
    cv2.line(light, tuple(top.astype(int)), tuple(bottom.astype(int)), 12, 18, cv2.LINE_AA)
    light = cv2.GaussianBlur(light, (0, 0), 21)
    # Keep the reflection inside the product plane, so the HUD stays crisp.
    frame = np.clip(frame.astype(np.int16) + (light[..., None] * alpha).astype(np.int16), 0, 255).astype(np.uint8)
    # Ambient orbit details animate at a different rate to the moving product.
    for n in range(3):
        x = int(55 + n * 286 + 24 * math.sin(local * (.8 + n*.2) + n))
        y = int(170 + n * 335 + 26 * math.cos(local * (.7 + n*.2)))
        cv2.circle(frame, (x, y), 3, color, -1, cv2.LINE_AA)
    hud_alpha = hud[:, :, 3:4].astype(np.float32) / 255
    return (frame * (1 - hud_alpha) + hud[:, :, :3] * hud_alpha).astype(np.uint8)


def render(scenes, time):
    index = int(time / 6) % len(scenes)
    local = time % 6
    if local < 4.75:
        return composite(scenes[index], index, local)
    next_index = (index + 1) % len(scenes)
    mix = smoothstep((local - 4.75) / 1.25)
    old = composite(scenes[index], index, local, -65 * mix)
    new = composite(scenes[next_index], next_index, local - 6, 65 * (1 - mix))
    # Defocus both depth planes while they pass one another; no black frames.
    old = cv2.GaussianBlur(old, (0, 0), .2 + 15 * mix)
    new = cv2.GaussianBlur(new, (0, 0), .2 + 15 * (1 - mix))
    return cv2.addWeighted(old, 1 - mix, new, mix, 0)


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
