# Testy: bez JS, reduced-motion, 360 px, menu mobilne. python -I narzedzia/tryby.py
import asyncio, sys
from playwright.async_api import async_playwright
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=A)
        for v in (sys.argv[1:] or ['w1','w2']):
            for name,kw in [('nojs',dict(java_script_enabled=False,viewport={'width':1440,'height':900})),
                            ('rm',dict(reduced_motion='reduce',viewport={'width':1440,'height':900})),
                            ('nojs-m',dict(java_script_enabled=False,viewport={'width':390,'height':844},is_mobile=True,has_touch=True)),
                            ('360',dict(viewport={'width':360,'height':740},is_mobile=True,has_touch=True))]:
                c=await b.new_context(**kw); pg=await c.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
                await pg.goto(f'http://localhost:5096/{v}/',wait_until='networkidle'); await pg.wait_for_timeout(1200)
                info=await pg.evaluate('''()=>({sw:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,
                  hidden:[...document.querySelectorAll('h1,h2,h3,p,li')].filter(e=>{const s=getComputedStyle(e);return e.getBoundingClientRect().height&&parseFloat(s.opacity)<.99}).length})''')
                await pg.screenshot(path=f'zrzuty/tryb-{v}-{name}.png')
                if name=='360':
                    s=await pg.query_selector('.mnav summary')
                    if s:
                        await s.click(); await pg.wait_for_timeout(300)
                        await pg.screenshot(path=f'zrzuty/tryb-{v}-menu.png')
                        l=await pg.query_selector('.mnav nav a[href="#kontakt"]')
                        if l: await l.click(); await pg.wait_for_timeout(1200)
                        y=await pg.evaluate("Math.round(document.getElementById('kontakt').getBoundingClientRect().top)")
                        op=await pg.evaluate("document.querySelector('.mnav').open")
                        info['menu->kontakt top']=y; info['menu open after']=op
                print(v,name,errs,info)
                await c.close()
        await b.close()
asyncio.run(main())
