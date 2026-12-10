"""Kontaktbogen Coding Lab: python3 bogen.py <ordner> <ausgabe.png>"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]
H, PAD = 300, 14
try:
    F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); FB = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20); FT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 28)
except OSError:
    F = FB = FT = ImageFont.load_default()
SPALTEN = [('390-lernen', 'Handy · Lernen'), ('390-code', 'Handy · Code'), ('390-spiel', 'Handy · Spiel'), ('820x1180-lernen', 'Tablet hoch · Lernen'), ('820x1180-code', 'Tablet hoch · Code'), ('820x1180-spiel', 'Tablet hoch · Spiel'), ('1180x820-code', 'Tablet quer'), ('1440', 'Desktop 1440')]
ZEILEN = [(z, t) for z in ['L1-start', 'L1-geloest', 'L2-start', 'L2-geloest'] for t in ['hell', 'dunkel']]
EXTRA = [('L2-schreibfehler-390-code', 'Schreibfehler · Handy'), ('L2-schreibfehler-1440', 'Schreibfehler · Desktop'), ('L2-ki-390', 'KI · Handy'), ('L2-ki-1440', 'KI · Desktop')]
def lade(name):
    p = os.path.join(src, name + '.png')
    if not os.path.exists(p): return None
    im = Image.open(p).convert('RGB'); return im.resize((round(im.width * H / im.height), H))
rows = []
for z, t in ZEILEN: rows.append((z.replace('L1', 'Lektion 1').replace('L2', 'Lektion 2').replace('-start', ' · Start').replace('-geloest', ' · Herausforderung gelöst') + ' · ' + t, [(lade(z + '-' + s + '-' + t), lbl) for s, lbl in SPALTEN]))
for t in ['hell', 'dunkel']: rows.append(('Fehler und KI · ' + t, [(lade(n + '-' + t), lbl) for n, lbl in EXTRA]))
W = PAD + max(sum((im.width if im else 160) + PAD for im, _ in r) for _, r in rows)
HT = 70 + sum(30 + H + 24 + PAD for _ in rows)
s = Image.new('RGB', (W, HT), (236, 233, 226)); d = ImageDraw.Draw(s)
d.text((PAD, 18), 'Lerntrainer Coding Lab – Prototyp (Inkrement 1), 10.12.2026 · Block Challenge, Lektion 1 und 2', font=FT, fill=(20, 24, 40)); y = 70
for titel, r in rows:
    d.text((PAD, y), titel, font=FB, fill=(30, 34, 52)); y += 30; x = PAD
    for im, lbl in r:
        if im: s.paste(im, (x, y)); w = im.width
        else: w = 160; d.rectangle((x, y, x + w, y + H), fill=(255, 255, 255))
        d.text((x, y + H + 4), lbl, font=F, fill=(70, 74, 90)); x += w + PAD
    y += H + 24 + PAD
s.save(out, optimize=True); print(out, s.size, os.path.getsize(out) // 1024, 'KB')
