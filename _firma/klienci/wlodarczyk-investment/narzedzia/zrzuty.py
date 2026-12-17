# uruchamiać z katalogu repo ODNOVAstudio: python zrzuty.py w1 [hero]
import sys, os
from playwright.sync_api import sync_playwright
v = sys.argv[1]; mode = sys.argv[2] if len(sys.argv) > 2 else 'full'
path = f'/home/jarvis/odnova-makiety/ODNOVAstudio/p/wlodarczyk-investment-{v}/index.html'
out = '/home/jarvis/odnova-makiety/ODNOVAstudio/_firma/klienci/wlodarczyk-investment/zrzuty'
os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    errs = []
    if mode == 'hero':
        pg = b.new_page(viewport={'width': 1440, 'height': 900})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto('file://' + path); pg.wait_for_timeout(1200)
        H = pg.evaluate("document.getElementById('stage')?document.getElementById('stage').offsetHeight-innerHeight:0")
        for i, f in enumerate([0, .3, .5, .7, 1.0]):
            pg.evaluate(f"window.scrollTo(0,{int(H*f/0.92) if f<1 else H})"); pg.wait_for_timeout(500)
            pg.screenshot(path=f'{out}/{v}-hero-{i}.png')
        pg2 = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=1)
        pg2.goto('file://' + path); pg2.wait_for_timeout(800); pg2.screenshot(path=f'{out}/{v}-m-hero-a.png')
        pg2.wait_for_timeout(6500); pg2.screenshot(path=f'{out}/{v}-m-hero-b.png')
    else:
        for w, h in [(1440, 900), (768, 1024), (390, 844)]:
            pg = b.new_page(viewport={'width': w, 'height': h})
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto('file://' + path); pg.wait_for_timeout(800)
            H = pg.evaluate('document.body.scrollHeight')
            for y in range(0, H, 500):
                pg.evaluate(f'window.scrollTo(0,{y})'); pg.wait_for_timeout(60)
            pg.wait_for_timeout(7000 if w < 900 else 600)
            pg.evaluate('document.querySelectorAll(".rv,.reveal").forEach(e=>e.classList.add("in"))')
            pg.evaluate('window.scrollTo(0,0)'); pg.wait_for_timeout(600)
            pg.screenshot(path=f'{out}/{v}-{w}.png', full_page=True)
    print('errors:', errs)
    b.close()
