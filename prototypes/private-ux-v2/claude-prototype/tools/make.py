from PIL import Image
import pathlib, html
OUT = pathlib.Path('/home/claude/proto/round4'); IMG = OUT / 'img'
def jpg(src, dst, w):
    im = Image.open(src).convert('RGB')
    if im.width > w: im = im.resize((w, int(im.height * w / im.width)))
    im.save(IMG / dst, 'JPEG', quality=72, optimize=True); return 'img/' + dst
PAIRS = [
 ('01-eltern-heute', 'Parents · Heute (phone)', 'Review item 3. The order is now decisions → children → dates → week → subscription. Running and failed requests appear inside each child’s card, so the separate “Läuft gerade” list is gone. The bell counts the open decisions and goes down as each one is resolved.'),
 ('02-eltern-heute-desktop', 'Parents · Heute (desktop)', 'The same order in two columns: decisions and children on the left; dates, week and subscription on the right.'),
 ('03-kind-heute-heft', 'Child · Heute (Heft)', 'Review item 4. The greeting and points share one line. Only notices that need a tap sit above the learning step, and they are compact. The button comes right after the title, with the progress stamps below it. The “being prepared” line moved under the card.'),
 ('04-kind-heute-fussball', 'Child · Heute (own design, football)', 'The picture moved into the learning card instead of a banner above the greeting. The structure is the same as Heft and Arcade. The design notice now comes from the request state, not from the look.'),
 ('05-kind-heute-arcade', 'Child · Heute (Arcade)', 'The same structure as the other looks, with Arcade words and the level chip.'),
 ('06-kind-lernen', 'Child · Lernen', 'Review item 5. The order is now continue → subjects and Lernseiten → blocks → a compact help list at the end. The four large help cards are gone; the centre button is the main way to get help.'),
 ('07-kind-mitte-knopf', 'Child · centre button (variant C)', 'Review item 2. The page-aware chat is out of the UX redesign, so the centre button opens only the help that exists today. The page-aware chat is still available as a proposal behind the demo switch “KI zur Seite: Vorschlag zeigen”, with a visible label.'),
 ('08-kind-fortschritt', 'Child · Fortschritt', 'Review item 6. “Richtig 76 % über alle Übungen” is gone. “Deine letzten Übungen” shows each exercise with counts, for example “18 von 23 Antworten richtig”. The AI text has its own section, marked “KI”.'),
 ('09-kind-dein-block', 'Child · Dein Block', '“So sicher bist du” is replaced by “Deine letzten Übungen”. Each percentage now has its count and the line “Prozent = richtige Antworten in dieser einen Übung”.'),
 ('10-eltern-neuer-block', 'Parents · Neuer Übungsblock', 'Review item 7. One adaptive form replaces the five steps. A known child or goal is skipped, the summary updates as you type, and entries are kept when you go back and return. Materials are optional and folded away.'),
 ('11-kind-block-wuenschen', 'Child · Block wünschen', 'The child’s wish is the same kind of form. The live summary “Das sieht Papa” shows what was actually typed, and if sending fails, everything entered is kept.'),
 ('12-eltern-auswertung', 'Parents · Auswertung', 'Review item 6. The measured results come first, under “Gemessen”, with counts. The AI’s reading follows separately, marked “KI”, including the points it gave per area.'),
 ('13-eltern-fortschritt', 'Parents · Fortschritt', '“Ergebnisse je Block” (block averages) is replaced by “Letzte Übungen”, one exercise per row with counts. The page also says that exercises can’t be compared with each other.'),
 ('14-kind-heute-desktop', 'Child · Heute (desktop)', 'The same structure on desktop: the learning step on the left, week and rewards on the right.'),
]
NEW = [
 ('p-heute-leer', 'Parents · no child yet'), ('p-heute-ruhig', 'Parents · nothing to decide'), ('p-heute-fehler', 'Parents · block could not be created'), ('p-bloecke-fehler', 'Parents · failure with “Noch einmal anfordern”'),
 ('p-neu-wenig', 'Parents · too few blocks (save without requesting, buy)'), ('p-freigabe-lern', 'Parents · plan Lernbereich, wish needs a block'), ('p-neu-upload', 'Parents · upload failed, nothing charged, entries kept'), ('p-neu-kamera', 'Parents · camera not allowed'),
 ('p-heute-klein', 'Parents · only a class-2 child'), ('p-abo-klein', 'Parents · class 2: KI and block plans unavailable'), ('p-kind-klein', 'Parents · class-2 child page'),
 ('k-heute-keinblock', 'Child · no block'), ('k-wunsch-wartet', 'Child · wish waiting for approval'), ('k-heute-fertig', 'Child · block done, evaluation ready'), ('k-ziel-fertig', 'Child · evaluation (KI) and results'),
 ('k-heute-nurlern', 'Child · plan without KI (no centre button)'), ('k-material-kamera', 'Child · camera not allowed'), ('k-wunsch', 'Child · sending failed, wish kept'),
 ('k-klein-heute', 'Class 2 · Piraten-Insel, read-aloud, big buttons'), ('k-klein-insel', 'Class 2 · the island (subjects as places)'),
 ('k-hub-320', 'Child · centre button at 320 px'), ('k-heute-heft-320', 'Child · Heute at 320 px'), ('p-heute-tabq', 'Parents · tablet landscape'), ('k-heute-tabq', 'Child · tablet landscape with help panel'),
 ('k-ha-desk', 'Child · homework: worksheet and chat side by side (desktop)'), ('k-prop', 'Proposal only · page-aware chat behind the demo switch'),
]
rows = []
for n, t, d in PAIRS:
    w = 1100 if 'desktop' in n else 430
    b = jpg('/tmp/ba/before/' + n + '.png', n + '-vorher.jpg', w); a = jpg('/tmp/ba/after/' + n + '.png', n + '-nachher.jpg', w)
    rows.append('<section class="pair' + (' wide' if 'desktop' in n else '') + '"><h2>' + html.escape(t) + '</h2><p>' + html.escape(d) + '</p><div class="ba"><figure><figcaption>Before · round 3</figcaption><img src="' + b + '" alt="' + html.escape(t) + ', before" loading="lazy"></figure><figure><figcaption>After · round 4</figcaption><img src="' + a + '" alt="' + html.escape(t) + ', after" loading="lazy"></figure></div></section>')
gal = []
for n, t in NEW:
    src = next(p for p in ['/tmp/r4c/' + n + '.png', '/tmp/r4a/' + n + '.png', '/tmp/r4b/' + n + '.png'] if pathlib.Path(p).exists())
    wide = Image.open(src).width > 700
    gal.append('<figure class="' + ('w' if wide else '') + '"><img src="' + jpg(src, 'neu-' + n + '.jpg', 1000 if wide else 400) + '" alt="' + html.escape(t) + '" loading="lazy"><figcaption>' + html.escape(t) + '</figcaption></figure>')
page = '''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Lerntrainer UX V2 – round 4, before and after</title>
<meta name="claude:search" content="Before-and-after screenshots for round 4 of the Lerntrainer UX V2 prototype, one pair per change from the independent review (navigation, Heute, Lernen, Fortschritt, forms), plus the new states such as no child, block failure, too few blocks, camera refused, upload failure, class 2 and tablet landscape.">
<style>
:root{color-scheme:light dark;--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--soft:#6e6e73;--line:#d2d2d7;--acc:#2347b5}
@media (prefers-color-scheme:dark){:root{--bg:#000;--card:#1c1c1e;--ink:#f5f5f7;--soft:#a1a1a6;--line:#38383a;--acc:#7d9bff}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif}
main{max-width:1180px;margin:0 auto;padding:32px 20px 80px}h1{font-size:34px;line-height:1.15;margin:0 0 8px;letter-spacing:-.02em}.lead{color:var(--soft);max-width:760px;margin:0 0 28px}
nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 30px}nav a{color:var(--acc);text-decoration:none;font-weight:600;font-size:14px;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:5px 12px}
.pair{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:20px;margin:0 0 22px}.pair h2{font-size:21px;margin:0 0 6px}.pair p{margin:0 0 14px;color:var(--soft);max-width:820px}
.ba{display:grid;grid-template-columns:repeat(2,minmax(0,430px));gap:20px;justify-content:start}.wide .ba{grid-template-columns:1fr}
figure{margin:0}figcaption{font-size:13px;font-weight:700;color:var(--soft);text-transform:uppercase;letter-spacing:.05em;margin:0 0 8px}
img{display:block;width:100%;height:auto;border-radius:12px;border:1px solid var(--line)}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px}.gal figure{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px}.gal figure.w{grid-column:span 2}
.gal figcaption{text-transform:none;letter-spacing:0;font-size:14px;color:var(--ink);font-weight:600;margin:10px 2px 0}
h2.sec{font-size:26px;margin:40px 0 6px}
@media (max-width:640px){.ba{grid-template-columns:1fr 1fr;gap:10px}.gal figure.w{grid-column:auto}}
</style></head><body><main>
<h1>UX V2 prototype · round 4</h1><p class="lead">Before and after for every significant change from the independent review. Before is round 3, after is round 4, at the same size with the same simulated data. Then the states that are new in round 4, which have no before. The prototype itself has a <b>Zustand</b> switch that shows each of these states.</p>
<nav><a href="#vergleich">Before and after</a><a href="#neu">New states</a></nav>
<h2 class="sec" id="vergleich">Before and after</h2>''' + ''.join(rows) + '''<h2 class="sec" id="neu">New states (round 4)</h2><p class="lead">These states didn’t exist in the prototype before; each one is under Zustand in the demo bar. All data is simulated.</p><div class="gal">''' + ''.join(gal) + '''</div></main></body></html>'''
(OUT / 'index.html').write_text(page); print(len(page), 'bytes;', len(list(IMG.iterdir())), 'images')
