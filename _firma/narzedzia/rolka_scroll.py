"""Rolka FB 9:16 z przewijania strony (realizacji albo makiety) – za darmo, bez Higgsfield.

Nagrywa stronę klatka po klatce w widoku telefonu (360x640 @3x = 1080x1920).
Czas strony jest zatrzymany i przesuwany o 1/30 s na klatkę (zegar JS + animacje CSS),
więc wjazdy i efekty wychodzą płynnie, niezależnie od szybkości komputera.
Na wierzch: hak na starcie (prosty krój + kursywa), plansza końcowa ODNOVA, muzyka z Pixabay.

Użycie:
  python -X utf8 _firma/narzedzia/rolka_scroll.py <url_lub_ścieżka> <wyjście.mp4>
      [--hak "Linia 1|linia kursywą"] [--muzyka house_soft] [--sek 18] [--ukryj "selektor,selektor"]

--ukryj: elementy do schowania (np. logo z nazwą firmy przy makietach leadów).
"""
import argparse, io, math, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

W, H, FPS = 1080, 1920, 30
FF = r"C:\Users\popek\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1.2-full_build\bin\ffmpeg.exe"
FD = r"D:\Claude AI Video\Testy\Montaroo-kopia\Program\silnik\fonts"
PIX = r"C:\Users\popek\Documents\Claude\ODNOVA-Social\muzyka\pixabay"
FIOLET, MORSKI = (123, 92, 255), (0, 224, 180)


def font(path, px, wght=None):
    f = ImageFont.truetype(path, px)
    if wght:
        try:
            osi = f.get_variation_axes()
            f.set_variation_by_axes([wght if b"eight" in o["name"] else min(32, max(o["minimum"], px / 3)) for o in osi])
        except Exception:
            pass
    return f


INTER = os.path.join(FD, "Inter.ttf")
KURS = r"C:\Windows\Fonts\georgiai.ttf"


def ease_io(x):
    x = max(0.0, min(1.0, x))
    return 0.5 - 0.5 * math.cos(math.pi * x)


def ease_out(x, p=3):
    return 1 - (1 - max(0.0, min(1.0, x))) ** p


# ---------- nakładki ----------
def warstwa_haka(linie, t):
    """Hak na środku ekranu: ciemna karta, pierwsza linia Inter ExtraBold, druga Georgia kursywą. Wjazd od dołu."""
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    a = ease_out(t / 0.6)
    if a <= 0:
        return im
    d = ImageDraw.Draw(im)
    fb, fk = font(INTER, 78, 800), font(KURS, 86)
    x0, y0 = 84, 760 + int((1 - a) * 50)
    h = 70 + 104 * len(linie)
    d.rounded_rectangle([x0 - 40, y0 - 40, W - 84 + 40, y0 - 40 + h], 34, fill=(12, 11, 18, int(228 * a)))
    for x in range(x0, x0 + 140):  # krótka kreska w barwach marki
        k = (x - x0) / 140
        c = tuple(int(FIOLET[j] * (1 - k) + MORSKI[j] * k) for j in range(3))
        d.line([(x, y0 - 40 + h - 26), (x, y0 - 40 + h - 20)], fill=c + (int(255 * a),))
    y = y0
    for i, txt in enumerate(linie):
        d.text((x0, y), txt, font=fb if i == 0 else fk,
               fill=((255, 255, 255) if i == 0 else (196, 180, 255)) + (int(255 * a),))
        y += 104
    return im


def plansza_koncowa(t):
    """Ciemna plansza: ODNOVA°studio + zaproszenie. t = sekundy od wejścia."""
    im = Image.new("RGB", (W, H), (12, 11, 18))
    d = ImageDraw.Draw(im)
    # gradientowa linia
    for x in range(84, W - 84):
        k = (x - 84) / (W - 168)
        c = tuple(int(FIOLET[j] * (1 - k) + MORSKI[j] * k) for j in range(3))
        d.line([(x, 760), (x, 766)], fill=c)
    a1, a2, a3 = ease_out(t / 0.5), ease_out((t - 0.35) / 0.5), ease_out((t - 0.8) / 0.5)

    def tekst(xy, s, f, kol, a):
        if a <= 0:
            return
        lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(lay).text((xy[0], xy[1] + int((1 - a) * 30)), s, font=f, fill=kol + (int(255 * a),))
        im.paste(lay, (0, 0), lay)

    tekst((84, 560), "Twoja strona też", font(INTER, 80, 800), (255, 255, 255), a1)
    tekst((84, 660), "może tak wyglądać.", font(KURS, 84), (196, 180, 255), a1)
    tekst((84, 830), "Darmowy projekt nowej strony", font(INTER, 50, 500), (220, 220, 230), a2)
    tekst((84, 900), "w 2–3 dni, bez zobowiązań.", font(INTER, 50, 500), (220, 220, 230), a2)
    tekst((84, 1080), "ODNOVA°studio", font(INTER, 64, 800), (255, 255, 255), a3)
    tekst((84, 1165), "odnovastudio.com", font(INTER, 50, 500), MORSKI, a3)
    return im


# ---------- nagranie ----------
JS_KROK = """(dt) => {
  for (const a of document.getAnimations()) {
    if (a.playState === 'finished' || a.currentTime === null) continue;
    try { a.currentTime = a.currentTime + dt; } catch (e) {}
  }
}"""


def nagraj(url, sek_scroll, hak, ukryj, wyjscie, muzyka):
    kl_start, kl_scroll = int(2.2 * FPS), int(sek_scroll * FPS)
    sek_konc = 3.0
    ff = subprocess.Popen([FF, "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
                           wyjscie + ".bez_audio.mp4"], stdin=subprocess.PIPE)
    with sync_playwright() as p:
        br = p.chromium.launch()
        ctx = br.new_context(viewport={"width": 360, "height": 640}, device_scale_factor=3,
                             is_mobile=True, has_touch=True, locale="pl-PL",
                             user_agent="Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36")
        pg = ctx.new_page()
        pg.clock.install()
        pg.goto(url, wait_until="load")
        pg.clock.run_for(1500)
        css = "html{scroll-behavior:auto!important}::-webkit-scrollbar{display:none}"
        if ukryj:
            css += ukryj + "{visibility:hidden!important}"
        pg.add_style_tag(content=css)
        cdp = ctx.new_cdp_session(pg)
        cdp.send("Animation.enable")
        cdp.send("Animation.setPlaybackRate", {"playbackRate": 0})
        wys = pg.evaluate("document.documentElement.scrollHeight") - 640
        # przystanki: początki sekcji, maks. 7, przewijanie z łagodnym hamowaniem przy każdej
        tops = pg.evaluate("""() => [...document.querySelectorAll('section, footer')]
            .map(s => Math.round(s.getBoundingClientRect().top + scrollY)).filter(y => y > 200)""")
        tops = sorted(set(min(t, wys) for t in tops))
        stopy = [0]
        for t in tops:
            if t - stopy[-1] > 450:
                stopy.append(t)
        if len(stopy) > 8:
            idx = np.linspace(0, len(stopy) - 1, 8).round().astype(int)
            stopy = [stopy[i] for i in idx]
        # zbyt długie skoki dzielimy, żeby treść nie rozmywała się w przelocie
        gesto = [stopy[0]]
        for t in stopy[1:]:
            n = math.ceil((t - gesto[-1]) / 1800)
            gesto += [round(gesto[-1] + (t - gesto[-1]) * k / n) for k in range(1, n + 1)]
        stopy = gesto[:11]
        print("przystanki:", stopy, "wysokość:", wys)
        n_seg = len(stopy) - 1
        dt = 1000 / FPS

        def klatka():
            png = pg.screenshot(type="jpeg", quality=95)
            return Image.open(io.BytesIO(png)).convert("RGB")

        def krok():
            pg.clock.run_for(dt)
            pg.evaluate(JS_KROK, dt)

        # 1) hero z hakiem
        for i in range(kl_start):
            krok()
            im = klatka()
            im.paste(lay := warstwa_haka(hak, i / FPS), (0, 0), lay)
            ff.stdin.write(im.tobytes())
        # 2) przewijanie: każdy odcinek = 70% ruch (ease in-out) + 30% postój
        for i in range(kl_scroll):
            u = i / kl_scroll * n_seg
            s = min(int(u), n_seg - 1)
            f = u - s
            y = stopy[s] + (stopy[s + 1] - stopy[s]) * ease_io(f / 0.7)
            pg.evaluate("y => window.scrollTo(0, y)", y)
            krok()
            im = klatka()
            if i < 12:  # hak gaśnie na początku ruchu
                lay = warstwa_haka(hak, 2.2)
                al = np.array(lay)
                al[..., 3] = (al[..., 3] * (1 - i / 12)).astype(np.uint8)
                lay = Image.fromarray(al)
                im.paste(lay, (0, 0), lay)
            ff.stdin.write(im.tobytes())
        ostatnia = im
        br.close()
    # 3) plansza końcowa z przenikaniem
    for i in range(int(sek_konc * FPS)):
        pl = plansza_koncowa(i / FPS)
        if i < 9:
            pl = Image.blend(ostatnia, pl, i / 9)
        ff.stdin.write(pl.tobytes())
    ff.stdin.close()
    ff.wait()
    dl = 2.2 + sek_scroll + sek_konc
    mp3 = os.path.join(PIX, muzyka + ".mp3")
    start = 0
    try:
        import json
        start = json.load(open(os.path.join(PIX, "analiza.json"), encoding="utf-8"))[muzyka]["start"]
    except Exception:
        pass
    subprocess.run([FF, "-y", "-loglevel", "error", "-i", wyjscie + ".bez_audio.mp4",
                    "-ss", str(max(0, start - 1)), "-i", mp3,
                    "-filter_complex", f"[1:a]atrim=0:{dl},afade=t=in:d=0.8,afade=t=out:st={dl-1.5}:d=1.5,volume=0.8[a]",
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k",
                    "-shortest", "-movflags", "+faststart", wyjscie], check=True)
    os.remove(wyjscie + ".bez_audio.mp4")
    print("gotowe:", wyjscie, f"{dl:.1f} s")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("url")
    ap.add_argument("wyjscie")
    ap.add_argument("--hak", default="Nowa strona|w 7 dni.")
    ap.add_argument("--muzyka", default="house_soft")
    ap.add_argument("--sek", type=float, default=17)
    ap.add_argument("--ukryj", default="")
    a = ap.parse_args()
    url = a.url if a.url.startswith("http") else "file:///" + os.path.abspath(a.url).replace("\\", "/")
    nagraj(url, a.sek, a.hak.split("|"), a.ukryj, os.path.abspath(a.wyjscie), a.muzyka)
