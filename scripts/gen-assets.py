"""Generate OG image and favicons for HubVideo."""
from PIL import Image, ImageDraw, ImageFont
import os

OUT = "/home/z/my-project/public"

BG       = (10, 10, 12)
ACCENT   = (255, 255, 255)
SUBTLE   = (180, 180, 180)
RED      = (239, 68, 68)

def get_font(size, bold=False):
    path = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(path, size)

def get_mono(size):
    return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", size)

def make_og():
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img)

    for r in range(400, 0, -2):
        alpha = int(18 * (1 - r / 400))
        c = (min(BG[0] + alpha, 255), min(BG[1] + alpha, 255), min(BG[2] + alpha, 255))
        d.ellipse([w//2 - r, h//2 - r, w//2 + r, h//2 + r], fill=c)

    d.rectangle([0, 0, w, 4], fill=RED)

    logo_font = get_font(22)
    d.text((w//2, 180), "HUBVIDEO", fill=SUBTLE, font=logo_font, anchor="mt")

    h1_font = get_font(62, bold=True)
    d.text((w//2, 260), "Watch the Full Video", fill=ACCENT, font=h1_font, anchor="mt")

    sub_font = get_font(24)
    d.text((w//2, 360), "Continue to watch this video on HubVideo.", fill=SUBTLE, font=sub_font, anchor="mt")

    url_font = get_mono(18)
    d.text((w//2, 430), "hubvideo.online", fill=(120, 120, 120), font=url_font, anchor="mt")

    d.rectangle([0, h-4, w, h], fill=RED)

    img.save(os.path.join(OUT, "og-image.jpg"), "JPEG", quality=92, optimize=True)
    print("og-image.jpg saved")

def make_favicons():
    for sz, name in [(180, "apple-touch-icon.png"), (32, "favicon-32x32.png"), (16, "favicon-16x16.png")]:
        img = Image.new("RGBA", (sz, sz), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        pad = sz * 0.08
        r = sz * 0.12
        d.rounded_rectangle([pad, pad, sz-pad, sz-pad], radius=r, fill=RED)
        cx, cy = sz * 0.52, sz * 0.5
        tri = sz * 0.18
        d.polygon([(cx - tri*0.5, cy - tri*0.6), (cx - tri*0.5, cy + tri*0.6), (cx + tri*0.6, cy)], fill=(255, 255, 255))
        img.save(os.path.join(OUT, name), "PNG", optimize=True)
        print(f"{name} saved")

    img32 = Image.open(os.path.join(OUT, "favicon-32x32.png"))
    img32.save(os.path.join(OUT, "favicon.ico"), format="ICO", sizes=((16,16),(32,32),(48,48)))
    print("favicon.ico saved")

make_og()
make_favicons()