# Zrzut całej strony pod hero (po przewinięciu, żeby zadziałało odsłanianie). python -I narzedzia/strona.py w1 1440 [m]
import asyncio, sys
from playwright.async_api import async_playwright
v, w = sys.argv[1], int(sys.argv[2]); mob = len(sys.argv) > 3
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        ctx = await b.new_context(viewport={'width': w, 'height': 900 if not mob else 844}, is_mobile=mob, has_touch=mob, device_scale_factor=1)
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        bad = []; pg.on('response', lambda r: bad.append(r.url) if r.status >= 400 else None)
        await pg.goto(f'http://localhost:5096/{v}/', wait_until='networkidle'); await pg.wait_for_timeout(1500)
        H = await pg.evaluate('document.documentElement.scrollHeight')
        for y in range(0, H, 500):
            await pg.evaluate(f'scrollTo(0,{y})'); await pg.wait_for_timeout(60)
        await pg.wait_for_timeout(900)
        top = await pg.evaluate("document.getElementById('start').nextElementSibling.offsetTop")
        info = await pg.evaluate('''()=>{const W=innerWidth;const o=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>W+1}).map(e=>e.className||e.tagName).slice(0,5);
          const hid=[...document.querySelectorAll('.rv,.steps4 li')].filter(e=>!e.classList.contains('in')).length;
          const small=[...document.querySelectorAll('a,button,summary,input,select')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height<34&&getComputedStyle(e).display!='none'}).map(e=>e.textContent.trim().slice(0,20)).slice(0,8);
          return {sw:document.documentElement.scrollWidth,over:o,hid,small,imgs:[...document.images].filter(i=>i.complete&&!i.naturalWidth).length}}''')
        await pg.screenshot(path=f'zrzuty/strona-{v}-{w}.png', full_page=True, clip={'x': 0, 'y': top, 'width': w, 'height': H - top})
        print(v, w, 'błędy', errs, 'http>=400', bad, info)
        await b.close()
asyncio.run(main())
