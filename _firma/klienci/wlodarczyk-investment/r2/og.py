# og.jpg 1200x630 z kadru hero (Playwright, __seek). python -I narzedzia/og.py
import asyncio
from playwright.async_api import async_playwright
from PIL import Image
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=A)
        for v,ps in [('w1',.02),('w2',.42),('w3',0)]:
            c=await b.new_context(viewport={'width':1200,'height':630},device_scale_factor=1); pg=await c.new_page()
            await pg.goto(f'http://localhost:5096/{v}/',wait_until='networkidle'); await pg.wait_for_timeout(4500)
            await pg.evaluate(f'window.__seek&&window.__seek({ps})'); await pg.wait_for_timeout(1500)
            await pg.evaluate(f'window.__seek&&window.__seek({ps})'); await pg.wait_for_timeout(500)
            await pg.screenshot(path=f'{v}/og.png',timeout=120000)
            Image.open(f'{v}/og.png').convert('RGB').save(f'{v}/og.jpg',quality=84); print(v,'ok')
            await c.close()
        await b.close()
asyncio.run(main())
