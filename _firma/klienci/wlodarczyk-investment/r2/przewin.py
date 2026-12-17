# Zrzuty ekranu w punktach przewijania strony: python -I narzedzia/przewin.py w1 1440 sel:frac,sel:frac ...  (frac = część wysokości elementu)
import asyncio, sys
from playwright.async_api import async_playwright
v,w=sys.argv[1],int(sys.argv[2]); pts=sys.argv[3].split(','); mob=w<800
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        c=await b.new_context(viewport={'width':w,'height':900 if not mob else 844},is_mobile=mob,has_touch=mob); pg=await c.new_page(); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(f'http://localhost:5096/{v}/',wait_until='networkidle'); await pg.wait_for_timeout(1500)
        for i,pt in enumerate(pts):
            sel,fr=pt.split(':'); fr=float(fr)
            y=await pg.evaluate(f"(()=>{{const e=document.querySelector('{sel}');const r=e.getBoundingClientRect();return scrollY+r.top+{fr}*(r.height-innerHeight*(r.height>innerHeight?1:0))}})()")
            await pg.evaluate(f'scrollTo(0,{y})'); await pg.wait_for_timeout(1700)
            await pg.screenshot(path=f'zrzuty/p-{v}-{w}-{i}.png')
        print('błędy',errs); await b.close()
asyncio.run(main())
