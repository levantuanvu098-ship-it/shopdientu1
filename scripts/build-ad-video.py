"""Rebuild assets/hero-ad.mp4 from the six supplied ad images.

Requires Pillow and imageio-ffmpeg: pip install pillow imageio-ffmpeg
Each creative occupies six seconds; the last dissolve returns to the first frame.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets/ad-source"
OUTPUT = ROOT / "assets/hero-ad.mp4"
CREATIVES = [
    ("asus-tuf.jpg", "ASUS TUF / GAMING LAPTOP", "#f5c96b"),
    ("rtx-3050.jpg", "GEFORCE / RTX 3050", "#5bedb2"),
    ("iphone-17-pro.jpg", "IPHONE / 17 PRO", "#ff9a76"),
    ("rtx-4090.jpg", "GEFORCE / RTX 4090", "#e4bbc0"),
    ("msi-x870.jpg", "MSI / X870 GAMING", "#ee7785"),
    ("asrock-gpu.jpg", "ASROCK / GRAPHICS", "#ff7488"),
]
WIDTH, HEIGHT, FPS = 720, 1280, 24
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def poster(path, index, label, accent, output):
    image = Image.open(path).convert("RGB")
    background = ImageOps.fit(image, (WIDTH, HEIGHT), method=Image.Resampling.LANCZOS)
    background = background.filter(ImageFilter.GaussianBlur(48)).convert("RGBA")
    background.alpha_composite(Image.new("RGBA", (WIDTH, HEIGHT), (7, 12, 23, 167)))
    layer = Image.new("RGBA", (WIDTH, HEIGHT))
    draw = ImageDraw.Draw(layer)
    glow = Image.new("RGBA", (WIDTH, HEIGHT))
    gd = ImageDraw.Draw(glow)
    rgb = tuple(bytes.fromhex(accent[1:]))
    gd.ellipse((-230, 70, 440, 730), fill=(*rgb, 68))
    gd.ellipse((350, 770, 960, 1380), fill=(*rgb, 58))
    background.alpha_composite(glow.filter(ImageFilter.GaussianBlur(100)))

    # A softly tilted, floating artboard: keep all text in the supplied image readable.
    card = ImageOps.contain(image, (640, 1015), method=Image.Resampling.LANCZOS).convert("RGBA")
    border = Image.new("RGBA", (card.width + 18, card.height + 18), (0, 0, 0, 0))
    bd = ImageDraw.Draw(border)
    bd.rounded_rectangle((0, 0, border.width - 1, border.height - 1), 13,
                         fill=(238, 242, 255, 220), outline=(*rgb, 240), width=3)
    border.alpha_composite(card, (9, 9))
    tilted = border.rotate(1.2 if index % 2 else -1.2, expand=True, resample=Image.Resampling.BICUBIC)
    x = (WIDTH - tilted.width) // 2
    y = 155 + (1015 - tilted.height) // 2
    shadow = Image.new("RGBA", (WIDTH, HEIGHT))
    shadow.alpha_composite(Image.new("RGBA", tilted.size, (0, 0, 0, 190)), (x + 12, y + 25))
    background.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(28)))
    background.alpha_composite(tilted, (x, y))

    draw.rounded_rectangle((36, 41, 684, 118), radius=24, fill=(9, 16, 27, 220),
                           outline=(*rgb, 100), width=2)
    draw.ellipse((53, 64, 69, 80), fill=rgb)
    draw.text((83, 58), "TECHMART  /  QUẢNG CÁO", font=ImageFont.truetype(BOLD, 19), fill="white")
    draw.text((52, 1207), label, font=ImageFont.truetype(BOLD, 22), fill="white")
    draw.text((52, 1242), f"{index + 1:02d}  /  06", font=ImageFont.truetype(FONT, 16), fill=(*rgb, 255))
    for n in range(6):
        draw.rounded_rectangle((523 + n * 25, 1233, 539 + n * 25, 1237), radius=2,
                               fill=(*rgb, 255) if n == index else (255, 255, 255, 90))
    draw.arc((582, 1124, 724, 1266), 182, 315, fill=(*rgb, 200), width=3)
    draw.line((36, 174, 36, 1117), fill=(*rgb, 95), width=2)
    background.alpha_composite(layer)
    background.convert("RGB").save(output, quality=92)


def main():
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    with TemporaryDirectory(prefix="techmart-ad-") as temp:
        posters = []
        for i, (name, label, accent) in enumerate(CREATIVES):
            target = Path(temp) / f"{i:02d}.jpg"
            poster(SOURCE / name, i, label, accent, target)
            posters.append(target)
        # The seventh image makes the last fade lead back into the opening frame.
        inputs = []
        for path in posters + posters[:1]:
            inputs += ["-loop", "1", "-framerate", str(FPS), "-t", "6.8", "-i", str(path)]
        filters = []
        for i in range(7):
            # Slow parallax/zoom for depth; alternate movement directions.
            direction = 1 if i % 2 else -1
            filters.append(
                f"[{i}:v]scale=760:1352,zoompan="
                f"z='1.015+0.025*on/163':"
                f"x='(iw-iw/zoom)/2+{direction}*5*sin(on/34)':"
                f"y='(ih-ih/zoom)/2+4*cos(on/41)':"
                f"d=1:s=720x1280:fps={FPS},setsar=1,format=yuv420p[v{i}]"
            )
        previous = "v0"
        for i in range(1, 7):
            output = f"xf{i}"
            filters.append(
                f"[{previous}][v{i}]xfade=transition=fade:duration=0.8:"
                f"offset={6 * i - 0.8:.1f}[{output}]"
            )
            previous = output
        filters.append(f"[{previous}]trim=duration=36,setpts=PTS-STARTPTS[out]")
        command = [ffmpeg, "-hide_banner", "-y", *inputs, "-filter_complex", ";".join(filters),
                   "-map", "[out]", "-an", "-c:v", "libx264", "-preset", "veryfast",
                   "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
                   str(OUTPUT)]
        subprocess.run(command, check=True)
    print(f"Created {OUTPUT} ({OUTPUT.stat().st_size / 1048576:.1f} MiB)")


if __name__ == "__main__":
    main()
