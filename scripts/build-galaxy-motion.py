"""Turn the supplied abstract wallpapers into a seamless, silent backdrop.

A slow camera move travels across each piece; soft near/far planes add parallax.
A depth-of-field dissolve connects the nine moods, including the final-to-first
loop. The supplied artwork is retained in assets/galaxy-source for rebuilding.
Requires Pillow, NumPy, OpenCV and imageio-ffmpeg (as with the other builders).
Run: python scripts/build-galaxy-motion.py
"""
from pathlib import Path
import math
import subprocess

import cv2
import imageio_ffmpeg
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'assets/galaxy-source'
OUTPUT = ROOT / 'assets/galaxy-motion.mp4'
POSTER = ROOT / 'assets/galaxy-motion-poster.jpg'
W, H, FPS, HOLD, TRANSITION = 960, 540, 15, 3.0, 1.0
SCENE = round(FPS * (HOLD + TRANSITION))  # Three full seconds, then one-second dissolve.
FILES = [
    'painted-glyphs.jpg', 'lavender-fold.jpg', 'lime-sculpture.jpg',
    'midnight-blue-arc.jpg', 'rose-coil.jpg', 'violet-loop.jpg',
    'aqua-coil.jpg', 'cyan-wave.jpg', 'chromatic-coil.jpg',
]
# Only a small portion of each tall picture travels through the crop over
# four seconds; a quieter camera lets the shapes feel deep, not hurried.
RANGES = [(.43,.50),(.31,.39),(.34,.42),(.30,.38),(.40,.48),
          (.36,.44),(.33,.41),(.32,.40),(.32,.40)]
Y, X = np.mgrid[:H, :W].astype(np.float32)


def prepare(filename):
    photo = Image.open(SOURCE / filename).convert('RGB')
    width = 1150
    photo = photo.resize((width, round(photo.height * width / photo.width)), Image.Resampling.LANCZOS)
    art = cv2.cvtColor(np.asarray(photo), cv2.COLOR_RGB2BGR)
    return art, cv2.GaussianBlur(art, (0, 0), 21)


def frame(index, local, sources):
    art, blur = sources[index]
    phase = local / (SCENE / FPS)
    ease = phase * phase * (3 - 2 * phase) if phase >= 0 else phase
    h, w = art.shape[:2]
    room = h - H - 35
    lo, hi = RANGES[index]
    # The camera floats gently over the tall art, not just zooming in place.
    cy = round(np.clip((lo + (hi - lo) * ease) * room, 0, room))
    cx = round((w-W) * (.47 + .035 * math.sin(phase * math.pi * .9 + index)))
    cx = max(0, min(cx, w-W))
    near = art[cy:cy+H, cx:cx+W].astype(np.float32)
    far = blur[max(0,cy-18):max(0,cy-18)+H, max(0,cx-15):max(0,cx-15)+W]
    if far.shape != (H,W,3):
        far = cv2.resize(blur[cy:cy+H,cx:cx+W], (W,H))
    far = far.astype(np.float32)
    # Off-axis parallax: the side edges reveal a soft farther plane, while the
    # sculptural center stays sharp. An intentional top fade protects the menu.
    edge = np.clip((np.abs(X-W*.5) / (W*.5) - .49) * .33, 0, .17)
    image = near * (1-edge[:, :, None]) + far * edge[:, :, None]
    sheen = np.exp(-((X - W*(.31 + .22*phase)) / 265)**2) * .065
    image *= 1 + sheen[:, :, None]
    shade = np.clip(.16 + .29*(1-Y/H)**2 + .06*np.abs(X-W*.5)/(W*.5),0,.50)
    image *= (1 - shade[:, :, None])
    return image.astype(np.uint8)


def render(t, sources):
    duration = SCENE / FPS
    index = int(t / duration) % len(sources)
    local = t % duration
    outgoing = frame(index, local, sources)
    transition = TRANSITION
    if local > duration - transition:
        progress = (local - (duration-transition)) / transition
        eased = progress*progress*(3-2*progress)
        # Render the incoming piece from the same phase it will have at its
        # first frame. This also makes the fourth-to-first edit seamless.
        incoming = frame((index+1) % len(sources), local-duration, sources)
        if eased < .5:
            outgoing = cv2.GaussianBlur(outgoing, (0,0), .01 + eased*9)
        else:
            incoming = cv2.GaussianBlur(incoming, (0,0), .01 + (1-eased)*9)
        return cv2.addWeighted(outgoing,1-eased,incoming,eased,0)
    return outgoing


def main():
    sources = [prepare(file) for file in FILES]
    first = render(0, sources)
    Image.fromarray(cv2.cvtColor(first, cv2.COLOR_BGR2RGB)).save(POSTER, quality=88, optimize=True)
    cmd = [imageio_ffmpeg.get_ffmpeg_exe(), '-hide_banner', '-loglevel', 'error', '-y',
           '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
           '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p',
           '-movflags', '+faststart', str(OUTPUT)]
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as process:
        try:
            for n in range(len(sources)*SCENE):
                process.stdin.write(render(n/FPS, sources).tobytes())
            process.stdin.close()
            if process.wait() != 0:
                raise RuntimeError('Could not encode the abstract background')
        except BaseException:
            process.kill()
            raise
    print(f'{OUTPUT}: {OUTPUT.stat().st_size / 1048576:.2f} MiB, {len(sources)*SCENE/FPS:.0f} s')


if __name__ == '__main__':
    main()
