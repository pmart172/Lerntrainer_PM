"""Vorher/Nachher-Blätter für UX V2: python3 ux-v2/sheet.py <vorher-ordner> <nachher-ordner> <ausgabe.jpg> <titel> id[,id] ...
Jede id ist ein Dateiname ohne Endung (z. B. P02-heute-390-light). Fehlt das Vorher-Bild, steht dort „neu“.
Zwei Namen mit Komma: vorher,nachher (wenn sich die Seite umbenannt hat)."""
import sys, os
from PIL import Image, ImageDraw, ImageFont
before, after, out, title, *ids = sys.argv[1:]
COL, MAXH, PAD = 420, 1500, 16
try:
    F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 18); FB = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 24)
except OSError:
    F = FB = ImageFont.load_default()
def load(folder, name):
    for ext in ('.png', '.jpg'):
        p = os.path.join(folder, name + ext)
        if os.path.exists(p):
            im = Image.open(p).convert('RGB'); w = COL if im.width <= 900 else COL * 2
            im = im.resize((w, round(im.height * w / im.width))); return im.crop((0, 0, w, min(im.height, MAXH)))
    return None
rows = []
for spec in ids:
    b, a = (spec.split(',') + [spec])[:2] if ',' in spec else (spec, spec)
    rows.append((a, load(before, b), load(after, a)))
W = PAD + max((r[1].width if r[1] else COL) + PAD + (r[2].width if r[2] else COL) + PAD for r in rows)
H = 60 + sum(30 + max(r[1].height if r[1] else 60, r[2].height if r[2] else 60) + PAD for r in rows)
sheet = Image.new('RGB', (W, H), (236, 236, 240)); d = ImageDraw.Draw(sheet)
d.text((PAD, 16), title, font=FB, fill=(20, 20, 30)); y = 60
for name, b, a in rows:
    d.text((PAD, y), name + '   vorher → nachher', font=F, fill=(60, 60, 70)); y += 30; x = PAD
    for im in (b, a):
        if im: sheet.paste(im, (x, y)); x += im.width + PAD
        else: d.rectangle((x, y, x + COL, y + 60), fill=(255, 255, 255)); d.text((x + 12, y + 18), 'neu', font=F, fill=(90, 90, 100)); x += COL + PAD
    y += max(b.height if b else 60, a.height if a else 60) + PAD
sheet.save(out, quality=82); print(out, sheet.size)
