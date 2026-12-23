# UWAGA (23.12.2026): do maili z makietami używaj nowego wzoru – jarvis/narzedzia/mail_obrazki.py (osobna grafika każdej wersji).
# Grafika podglądu do maila (laptop + telefon + QR), wklejana w treść maila pod linkiem.
# Wzór: Knap-Druk 8.12.2026 (Daniel: „fajnie to wyszło”, robić tak w każdym mailu z podglądem).
#
# Użycie (z katalogu repo):
#   python _firma/narzedzia/wizka_mail.py --slug knapdruk --logo <logo.svg|png> \
#       --tytul "Podgląd nowej|strony drukarni" --pod "Na komputerze i na telefonie.|Agatówka · Stalowa Wola" \
#       [--tlo "#F3F2EE" --tekst "#1E1D1E" --akcent "#B4232E" --font-head Rubik --font-body "Hanken Grotesk"]
# Wynik: p/<slug>/podglad.jpg (2400×1440). Po pushu wklej go w Gmailu W TREŚĆ (nie załącznik),
# z pustą linią między linkiem a grafiką.
import argparse, io, pathlib, tempfile, html, segno
from playwright.sync_api import sync_playwright
from PIL import Image

a = argparse.ArgumentParser()
a.add_argument('--slug', required=True); a.add_argument('--logo', required=True)
a.add_argument('--tytul', required=True); a.add_argument('--pod', default='Na komputerze i na telefonie.')
a.add_argument('--tlo', default='#F3F2EE'); a.add_argument('--tekst', default='#1E1D1E'); a.add_argument('--akcent', default='#B4232E')
a.add_argument('--pasek', default='repeating-linear-gradient(90deg,#11A0DB 0 60px,#E5288A 60px 120px,#F7D417 120px 180px,#1E1D1E 180px 240px)', help='tło paska u góry (CSS)')
a.add_argument('--font-head', default='Rubik'); a.add_argument('--font-body', default='Hanken Grotesk')
a.add_argument('--repo', default=str(pathlib.Path(__file__).resolve().parents[2]))
o = a.parse_args()
url = f'https://www.odnovastudio.com/p/{o.slug}/'
tmp = pathlib.Path(tempfile.mkdtemp())
segno.make(url, error='m').save(str(tmp / 'qr.png'), scale=12, border=2, dark=o.tekst, light='white')
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1440, 'height': 900}); pg.goto(url, wait_until='networkidle'); pg.wait_for_timeout(2500); pg.screenshot(path=str(tmp / 'desk.png'))
    m = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True); m.goto(url, wait_until='networkidle'); m.wait_for_timeout(2500); m.screenshot(path=str(tmp / 'mob.png'))
    br = lambda s: '<br>'.join(html.escape(x) for x in s.split('|'))
    logo = pathlib.Path(o.logo).resolve().as_uri()
    doc = f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family={o.font_head.replace(' ','+')}:wght@600&family={o.font_body.replace(' ','+')}:wght@400&display=swap" rel="stylesheet">
<style>*{{box-sizing:border-box;margin:0}}body{{width:1200px;height:720px;background:{o.tlo};font-family:'{o.font_body}';color:{o.tekst};position:relative;overflow:hidden}}
.strip{{position:absolute;left:0;right:0;top:0;height:10px;background:{o.pasek}}}
.l{{position:absolute;left:56px;top:62px;width:340px}}.logo{{max-width:230px;max-height:100px;display:block}}
h1{{font-family:'{o.font_head}';font-weight:600;font-size:40px;line-height:1.05;letter-spacing:-.02em;margin-top:38px}}
.bar{{width:64px;height:4px;background:{o.akcent};margin:18px 0 14px}}.sub{{font-size:17px;opacity:.75;line-height:1.4}}
.qr{{margin-top:34px;display:flex;gap:18px;align-items:center}}.qr img{{width:132px;height:132px;background:#fff;padding:6px;border:1px solid rgba(0,0,0,.12)}}
.qr b{{font-family:'{o.font_head}';font-weight:600;font-size:19px;display:block}}.qr span{{font-size:14px;opacity:.75;display:block;margin-top:6px}}
.lap{{position:absolute;left:430px;top:70px;width:690px}}.scr{{background:#1E1D1E;border-radius:14px 14px 0 0;padding:12px 12px 14px}}.scr img{{display:block;width:100%;border-radius:3px}}
.base{{height:16px;background:#cfcbc1;border-radius:0 0 10px 10px;margin:0 -30px}}
.ph{{position:absolute;left:968px;top:250px;width:196px;height:410px;background:#1E1D1E;border-radius:30px;padding:9px;box-shadow:0 18px 40px rgba(30,29,30,.28)}}
.ph div{{width:100%;height:100%;border-radius:22px;overflow:hidden}}.ph img{{width:100%;display:block}}
.foot{{position:absolute;left:56px;bottom:30px;font-family:'{o.font_head}';font-weight:600;font-size:13px;letter-spacing:.14em;opacity:.55}}</style></head><body>
<div class="strip"></div><div class="l"><img class="logo" src="{logo}"><h1>{br(o.tytul)}</h1><div class="bar"></div><p class="sub">{br(o.pod)}</p>
<div class="qr"><img src="qr.png"><div><b>Zeskanuj telefonem</b><span>albo otwórz:<br>odnovastudio.com/p/{o.slug}</span></div></div></div>
<div class="lap"><div class="scr"><img src="desk.png"></div><div class="base"></div></div><div class="ph"><div><img src="mob.png"></div></div>
<div class="foot">ODNOVA STUDIO</div></body></html>'''
    (tmp / 'w.html').write_text(doc, encoding='utf-8')
    w = b.new_page(viewport={'width': 1200, 'height': 720}, device_scale_factor=2); w.goto((tmp / 'w.html').as_uri(), wait_until='networkidle'); w.wait_for_timeout(800)
    w.screenshot(path=str(tmp / 'out.png')); b.close()
out = pathlib.Path(o.repo) / 'p' / o.slug / 'podglad.jpg'
Image.open(tmp / 'out.png').convert('RGB').save(out, quality=88, optimize=True)
print('zapisano', out)
