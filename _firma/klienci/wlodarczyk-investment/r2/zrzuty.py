# Zrzuty hero w kilku punktach animacji. Uruchamiać z r2 (serwer na 5096): python -I narzedzia/zrzuty.py
import asyncio, sys, os
from playwright.async_api import async_playwright
BASE = 'http://localhost:5096/'
PS = {'w1': [0, .22, .38, .47, .62, .78, 1], 'w2': [0, .12, .3, .4, .55, .68, 1]} if len(sys.argv) < 2 else {sys.argv[1]: [float(x) for x in sys.argv[2].split(',')]}
VIEWS = [('d', 1440, 900, False), ('m', 390, 844, True)]
async def main():
    os.makedirs('zrzuty', exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for v, ps in PS.items():
            for tag, w, h, mob in VIEWS:
                ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1 if not mob else 2, is_mobile=mob, has_touch=mob)
                pg = await ctx.new_page(); errs = []
                pg.on('pageerror', lambda e: errs.append(str(e)))
                await pg.goto(BASE + v + '/', wait_until='networkidle'); await pg.wait_for_timeout(4000)
                for q in ps:
                    await pg.evaluate(f'window.__seek({q})'); await pg.wait_for_timeout(250)
                    await pg.evaluate(f'window.__seek({q})')
                    await pg.screenshot(path=f'zrzuty/{v}-{tag}-{int(q*100):03d}.png')
                sw = await pg.evaluate('document.documentElement.scrollWidth')
                print(v, tag, 'błędy:', errs, 'scrollWidth', sw, '/', w)
                await ctx.close()
        await b.close()
asyncio.run(main())
