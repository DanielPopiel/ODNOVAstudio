"""Render mini-audytu ODNOVA.

  python audyt_render.py pdf  <p/slug-audyt/index.html> "<Nazwa firmy>"
      -> Documents\\Claude\\ODNOVA-audyty-PDF\\<Nazwa firmy> - audyt Google i social media.pdf
         (jedna długa strona, szerokość 900 px, wysokość = treść)
  python audyt_render.py post <post.html> <wyjście.png>
      -> PNG 1080x1350 (próbka posta 4:5)
  python audyt_render.py shot <index.html> <folder>
      -> zrzuty pełnej strony 1440 i 390 px do sprawdzenia
"""
import sys, pathlib
from playwright.sync_api import sync_playwright

PDF_DIR = pathlib.Path.home() / "Documents" / "Claude" / "ODNOVA-audyty-PDF"


def url(p):
    return pathlib.Path(p).resolve().as_uri()


def pdf(src, name):
    out = PDF_DIR / f"{name} - audyt Google i social media.pdf"
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 900, "height": 1200})
        pg.goto(url(src), wait_until="networkidle")
        pg.wait_for_timeout(800)
        pg.evaluate("document.fonts.ready")
        h = pg.evaluate("Math.ceil(document.documentElement.scrollHeight)") + 4
        pg.add_style_tag(content=f"@page{{size:900px {h}px;margin:0}}html,body{{-webkit-print-color-adjust:exact;print-color-adjust:exact}}")
        pg.emulate_media(media="screen")
        pg.pdf(path=str(out), width="900px", height=f"{h}px", print_background=True,
               margin={"top": "0", "right": "0", "bottom": "0", "left": "0"}, page_ranges="1")
        b.close()
    print(out, h)


def post(src, out):
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 1080, "height": 1350})
        pg.goto(url(src), wait_until="networkidle")
        pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(500)
        pg.screenshot(path=out, clip={"x": 0, "y": 0, "width": 1080, "height": 1350})
        b.close()
    print(out)


def shot(src, folder):
    pathlib.Path(folder).mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        for w in (1440, 390):
            pg = b.new_page(viewport={"width": w, "height": 900})
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(url(src), wait_until="networkidle")
            pg.wait_for_timeout(600)
            info = pg.evaluate("""()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,
              broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src)})""")
            pg.screenshot(path=f"{folder}/full-{w}.png", full_page=True)
            print(w, info, errs)
            pg.close()
        b.close()


if __name__ == "__main__":
    cmd = sys.argv[1]
    {"pdf": pdf, "post": post, "shot": shot}[cmd](*sys.argv[2:])
