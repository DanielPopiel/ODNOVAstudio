"""Grafiki reklam „Klienci z Google” (styl D: ciemne tło, Sora + Inter, fiolet → turkus).
Tło/ilustracja z Gemini (grafiki/zrodla/gN.png), tekst nakładany tutaj, żeby polskie znaki były bez błędów.
Uruchom: python -X utf8 generator.py  → grafiki/KZG-Kn-1x1.png i -9x16.png
"""
import asyncio, base64, pathlib
from playwright.async_api import async_playwright

TU = pathlib.Path(__file__).parent
ZR, OUT = TU / "grafiki" / "zrodla", TU / "grafiki"

def b64(p):
    p = ZR / p
    mime = "png" if p.suffix == ".png" else "jpeg"
    return f"data:image/{mime};base64," + base64.b64encode(p.read_bytes()).decode()

CSS = '''<link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@400;500;600;700&display=block" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}
html,body{width:WPX;height:HPX;overflow:hidden}
body{font-family:Inter,sans-serif;color:#fff;background:#0C0C12;position:relative}
.img{position:absolute;inset:0;background-size:cover;background-position:center}
.fade{position:absolute;inset:0}
h1{font-family:Sora;font-weight:800;letter-spacing:-.035em;line-height:1.02;text-shadow:0 4px 30px rgba(0,0,0,.5)}
.grad{background:linear-gradient(100deg,#9B80FF,#3FA6D8 55%,#10D9C0);-webkit-background-clip:text;color:transparent;text-shadow:none}
.sub{color:#D6D7E2;line-height:1.38;text-shadow:0 2px 16px rgba(0,0,0,.7)}
.pill{display:inline-flex;align-items:center;gap:.45em;background:rgba(12,12,18,.72);border:1.5px solid rgba(255,255,255,.18);backdrop-filter:blur(8px);border-radius:999px;font-weight:600}
.price{display:inline-block;background:#fff;color:#0E0F14;border-radius:22px;font-family:Sora;font-weight:800;letter-spacing:-.02em;box-shadow:0 30px 60px -20px rgba(0,0,0,.8)}
.price small{font-family:Inter;font-weight:600;color:#4A4C5C;letter-spacing:0}
.dot{width:.55em;height:.55em;border-radius:50%;background:#10D9C0;box-shadow:0 0 14px #10D9C0}
.brand{font-family:Sora;font-weight:700;letter-spacing:-.01em;opacity:.92}
</style>'''

def page(w, h, body):
    return f'<!doctype html><html lang="pl"><head><meta charset="utf-8">{CSS.replace("WPX", f"{w}px").replace("HPX", f"{h}px")}</head><body>{body}</body></html>'

# Treść kątów: (plik tła, nagłówek, podtytuł, cena/etykieta, pigułka)
KATY = {
    "K1-oferta": ("g1.png",
        'Strona + wizytówka<br>Google + opinie.<br><span class="grad">0 zł na start.<br>549 zł / mies.</span>',
        "Dla pierwszych 10 firm budowlanych.<br>Jedna firma z branży na miasto.",
        None, "Pakiet założycielski"),
    "K2-mapy": ("g2.png",
        'Klient wpisuje<br>„remont łazienki”.<br><span class="grad">Widzi 3 firmy.<br>Jest Twoja?</span>',
        "Darmowy audyt: gdzie jesteś w Mapach Google<br>i co poprawić, żeby dzwonili do Ciebie.",
        ("0 zł na start", "potem 549 zł netto / mies. · 10 pierwszych firm"), "Darmowy audyt"),
    "K3-gwarancja": ("g3.png",
        'Więcej telefonów<br>z Google w&nbsp;90&nbsp;dni.<br><span class="grad">Albo kończysz<br>umowę bez kar.</span>',
        "Liczymy telefony i trasy z&nbsp;Twojej wizytówki.<br>Raport co miesiąc, czarno na białym.",
        ("0 zł na start", "potem 549 zł netto / mies. · 10 pierwszych firm"), "Gwarancja 90 dni"),
    "K4-sezon": ("g4.png",
        'Sezon rusza w&nbsp;marcu.<br><span class="grad">Klienci szukają<br>wykonawcy już teraz.</span>',
        "Strona i wizytówka potrzebują 2–3 miesięcy,<br>żeby zaczęły dzwonić. Zdąż przed wiosną.",
        ("0 zł na start", "potem 549 zł netto / mies. · 10 pierwszych firm"), "Sezon 2027"),
    "K5-zlecenie": ("g5.png",
        'Jedna łazienka<br>= 15 000 zł.<br><span class="grad">Abonament<br>= 549 zł / mies.</span>',
        "Strona, wizytówka Google i opinie w cenie,<br>którą agencje biorą za samą wizytówkę.<br>0 zł na start dla pierwszych 10 firm.",
        None, "Jedno zlecenie zwraca rok"),
    "K6-10-miejsc": ("g6.png",
        'Szukam 10 firm<br>budowlanych.<br><span class="grad">0 zł na start.</span>',
        "Strona + wizytówka Google + opinie za 549&nbsp;zł/mies.<br>Jedna firma z branży na miasto: kto pierwszy,<br>ten ma swoje miasto.",
        ("10 miejsc", "potem start 990 zł"), "Pakiet założycielski"),
}

def kreacja(key, sq):
    bg, h1, sub, price, pill = KATY[key]
    W, H = (1080, 1080) if sq else (1080, 1920)
    fade = ("linear-gradient(180deg,rgba(12,12,18,.96) 0%,rgba(12,12,18,.82) 34%,rgba(12,12,18,.15) 62%,rgba(12,12,18,.55) 100%)" if sq
            else "linear-gradient(180deg,rgba(12,12,18,.2) 0%,rgba(12,12,18,.93) 14%,rgba(12,12,18,.9) 52%,rgba(12,12,18,.15) 74%,rgba(12,12,18,.6) 100%)")
    s = 1.0 if sq else 1.42
    top = 64 if sq else 330
    pr = ""
    if price:
        pr = (f'<div class="price" style="position:absolute;right:{int(56*s)}px;bottom:{int(56*s) if sq else 380}px;'
              f'padding:{int(18*s)}px {int(26*s)}px;font-size:{int(46*s)}px;transform:rotate(-2deg)">{price[0]}'
              f'<br><small style="font-size:{20 if sq else 23}px">{price[1]}</small></div>')
    body = f'''<div class="img" style="background-image:url({b64(bg)});{'top:300px' if not sq else ''}"></div>
<div class="fade" style="background:{fade}"></div>
<div style="position:absolute;left:0;right:0;top:{top}px;padding:0 {int(66*s) if sq else 80}px">
 <div class="pill" style="font-size:{int(21*s)}px;padding:{int(9*s)}px {int(18*s)}px;margin-bottom:{int(22*s)}px"><span class="dot"></span>{pill}</div>
 <h1 style="font-size:{72 if sq else 112}px">{h1}</h1>
 <p class="sub" style="font-size:{26 if sq else 38}px;margin-top:{22 if sq else 40}px">{sub}</p>
</div>
{pr}
<div class="brand" style="position:absolute;left:{int(66*s) if sq else 80}px;bottom:{int(50*s) if sq else 300}px;font-size:{int(24*s)}px">ODNOVA<span style="color:#10D9C0">°</span>studio</div>'''
    return page(W, H, body)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for key in KATY:
            if not (ZR / KATY[key][0]).exists():
                print("brak tła:", key); continue
            for sq, (w, h), suf in [(True, (1080, 1080), "1x1"), (False, (1080, 1920), "9x16")]:
                pg = await b.new_page(viewport={"width": w, "height": h})
                await pg.set_content(kreacja(key, sq)); await pg.wait_for_timeout(1800)
                await pg.screenshot(path=str(OUT / f"KZG-{key}-{suf}.png")); await pg.close()
                print("ok", key, suf)
        await b.close()

asyncio.run(main())
