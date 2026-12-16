# Montaż rolek R1/R2 „Klienci z Google”: napisy i plansza końcowa (Playwright) + ffmpeg.
# Klipy z Higgsfield w rolki/klipy/c1..c5.mp4. Wynik: rolki/R1.mp4, rolki/R2.mp4 (1080x1920).
import subprocess, pathlib
from playwright.sync_api import sync_playwright

D = pathlib.Path(__file__).parent / "rolki"
K = D / "klipy"
FF = "ffmpeg"

CSS = """
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@500;600&display=swap');
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1920px;font-family:Inter,sans-serif}
.g{background:linear-gradient(90deg,#9B80FF,#3FA6D8 55%,#10D9C0);-webkit-background-clip:text;background-clip:text;color:transparent}
"""

def cap(text):
    return f"""<style>{CSS}body{{background:transparent}}
.c{{position:absolute;left:70px;right:70px;top:300px;font:800 76px/1.12 Sora;color:#fff;
text-shadow:0 4px 30px rgba(0,0,0,.75),0 2px 6px rgba(0,0,0,.6)}}</style><div class="c">{text}</div>"""

def end(h1):
    return f"""<style>{CSS}body{{background:#0C0C12;color:#fff;position:relative;overflow:hidden}}
body::before{{content:"";position:absolute;width:1300px;height:1300px;left:-110px;top:260px;border-radius:50%;
background:radial-gradient(circle,rgba(155,128,255,.32),rgba(16,217,192,.12) 45%,transparent 70%)}}
.w{{position:absolute;left:84px;right:84px;top:330px}}
.p{{display:inline-block;font:600 30px Sora;letter-spacing:.06em;text-transform:uppercase;padding:14px 24px;border-radius:99px;background:#1A1A26;color:#8FE9CF;margin-bottom:56px}}
h1{{font:800 96px/1.05 Sora;margin-bottom:44px}}
.big{{font:800 150px/1 Sora;margin-bottom:18px}}
.s{{font:600 48px/1.3 Inter;color:#D6D7E0;margin-bottom:14px}}
.l{{position:absolute;left:84px;right:84px;top:1150px;font:700 50px Sora;padding:34px 40px;border-radius:28px;
background:linear-gradient(90deg,#9B80FF,#3FA6D8 55%,#10D9C0);color:#0C0C12;text-align:center}}
.b{{position:absolute;left:84px;top:1330px;font:700 40px Sora;color:#fff}}.b span{{color:#8FE9CF}}</style>
<div class="w"><p class="p">Pakiet założycielski · 10 miejsc</p><h1>{h1}</h1>
<p class="big g">0&nbsp;zł na start</p><p class="s">potem 549&nbsp;zł netto/mies.<br>strona + wizytówka Google + opinie</p>
<p class="s">Jedna firma z branży na miasto.</p></div>
<div class="l">Zostaw numer – oddzwonię</div><p class="b">ODNOVA<span>°</span>studio</p>"""

def png(html, out, transparent=False):
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.set_content(html, wait_until="networkidle")
        pg.wait_for_timeout(400)
        pg.screenshot(path=str(out), omit_background=transparent)
        b.close()

def run(a):
    subprocess.run([FF, "-y", "-loglevel", "error", *a], check=True)

def seg(clip, dur, caption_png, out):
    # klip 720p -> 1080x1920, napis wjeżdża (fade) po 0,3 s
    run(["-i", str(clip), "-loop", "1", "-i", str(caption_png), "-t", str(dur), "-filter_complex",
         "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1[v];"
         "[1:v]format=rgba,fade=in:st=0.3:d=0.4:alpha=1[c];[v][c]overlay=0:0:shortest=1,format=yuv420p",
         "-an", "-c:v", "libx264", "-crf", "18", str(out)])

def card(png_in, dur, out):
    run(["-loop", "1", "-i", str(png_in), "-t", str(dur), "-vf",
         "fps=30,format=yuv420p,fade=in:st=0:d=0.35", "-an", "-c:v", "libx264", "-crf", "18", str(out)])

def concat(parts, out):
    lst = D / "lista.txt"
    lst.write_text("".join(f"file '{p.as_posix()}'\n" for p in parts), encoding="utf8")
    run(["-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", "-movflags", "+faststart", str(out)])

if __name__ == "__main__":
    t = D / "tmp"; t.mkdir(parents=True, exist_ok=True)
    caps = {
        "n1": "Ktoś właśnie szuka firmy od remontu.",
        "n2": "Google pokazuje 3&nbsp;firmy.<br>Twojej tu nie ma?",
        "n3": "Strona + wizytówka + opinie.<br>Robię to za Ciebie.",
        "n4": "Styczeń.<br>Na budowach cisza.",
        "n5": "W marcu klienci już wybrali wykonawcę.<br>W Google.",
    }
    for k, v in caps.items():
        png(cap(v), t / f"{k}.png", transparent=True)
    png(end("Więcej telefonów z Google."), t / "end1.png")
    png(end("Zdąż przed sezonem."), t / "end2.png")
    for i, d in ((1, 3.5), (2, 4.5), (3, 4.0), (4, 4.0), (5, 5.0)):
        seg(K / f"c{i}.mp4", d, t / f"n{i}.png", t / f"s{i}.mp4")
    card(t / "end1.png", 3.5, t / "e1.mp4")
    card(t / "end2.png", 3.5, t / "e2.mp4")
    concat([t / "s1.mp4", t / "s2.mp4", t / "s3.mp4", t / "e1.mp4"], D / "R1.mp4")
    concat([t / "s4.mp4", t / "s5.mp4", t / "e2.mp4"], D / "R2.mp4")
    print("ok")
