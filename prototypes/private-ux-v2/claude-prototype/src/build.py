import base64, re, pathlib
R = pathlib.Path('/home/claude/proto'); APP = pathlib.Path('/home/claude/learntrainer')
def uri(p, mime='image/svg+xml'): return 'data:' + mime + ';base64,' + base64.b64encode(pathlib.Path(p).read_bytes()).decode()
css = (R/'src/style.css').read_text(); js = (R/'src/app.js').read_text().replace('/*SCREENS*/', (R/'src/screens.js').read_text())
ball = re.search(r"motiv: '([^']*)'", (APP/'supabase/functions/_shared/thema.js').read_text().split('fussball: {')[1]).group(1)
js = (js.replace('{{LOGO}}', uri(APP/'public/logo/lerntrainer-schriftzug.svg')).replace('{{LOGO_HELL}}', uri(APP/'public/logo/lerntrainer-schriftzug-hell.svg'))
        .replace('{{SYMBOL}}', uri(APP/'public/logo/lerntrainer-symbol.svg')).replace('{{KI_HEFT}}', uri(APP/'public/ki/heft.svg')).replace('{{KI_ARCADE}}', uri(APP/'public/ki/arcade.svg'))
        .replace('{{PFERDE_BILD}}', (R/'pferde-bild.svg').read_text().replace("'", '"').replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ', 1)).replace('{{FUSSBALL_BILD}}', (R/'fussball-bild.svg').read_text().replace("'", '"')).replace('{{BALL}}', ball.replace("'", '"')))
wb = (APP/'src/welt-bilder.js').read_text()
pico = re.search(r"pirat: '([^']*)'", wb).group(1); muenze = re.search(r"MUENZE = '([^']*)'", wb).group(1)
js = js.replace('{{PICO}}', pico).replace('{{MUENZE}}', muenze)
from PIL import Image
import io, json
BS = pathlib.Path('/home/claude/lerntrainer_pm/baseline')
def jpg(p, w=390, maxh=2600):
    im = Image.open(p).convert('RGB'); im = im.resize((w, int(im.height * w / im.width)))
    if im.height > maxh: im = im.crop((0, 0, w, maxh))
    buf = io.BytesIO(); im.save(buf, 'JPEG', quality=62, optimize=True); return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()
BASE = {'parent': {'heute': ('P02-heute-390-light', 'P02-heute-1440-light'), 'kinder': ('P03-kinder-390-light', None), 'kind': ('P03-kinder-390-light', None), 'neu': ('P05-neuer-block-390-light', None),
                   'abo': ('P14-abo-390-light', None), 'konto': ('P19-einstellungen-390-light', None), 'design': ('P13-design-390-light', None)},
        'kid': {'heute': ('K02-start-heft-390', 'K02-start-heft-1440'), 'heute_arcade': ('K02-start-arcade-390', None), 'heute_fussball': ('K02-start-fussball-390', None), 'ziel': ('K03-ziel-heft-390', None), 'wunsch': ('K07-wunsch-heft-390', None),
                'material': ('K10-hausaufgabe-heft-390', None), 'design': ('K14-mein-design-heft-390', None)}}
out = {}
for role, m in BASE.items():
    out[role] = {}
    for k, (ph, dk) in m.items():
        out[role][k] = {'phone': jpg(BS / 'shots' / (ph + '.jpg'))}
        if dk: out[role][k]['desktop'] = jpg(BS / 'shots' / (dk + '.jpg'), 1000, 1400)
out['kid']['chat'] = {'phone': jpg(BS / 'test-shots/hausaufgabe/handy-ha-gespraech.jpg')}
js = js.replace('{{BASE}}', json.dumps(out))
html = (R/'src/page.html').read_text().replace('{{CSS}}', css).replace('{{JS}}', js)
(R/'dist/index.html').write_text(html); print(len(html), 'bytes')
