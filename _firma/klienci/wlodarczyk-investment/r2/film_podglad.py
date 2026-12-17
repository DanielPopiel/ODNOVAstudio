# Film podglądu z klatek (zrzut w każdym punkcie animacji). python -I narzedzia/film_podglad.py w1 150 [m]
import asyncio, sys, os, shutil
from playwright.async_api import async_playwright
v, n = sys.argv[1], int(sys.argv[2]); mob = len(sys.argv) > 3
async def main():
    out = f'zrzuty/_kl_{v}{"m" if mob else ""}'; shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        vp = {'width': 390, 'height': 844} if mob else {'width': 1280, 'height': 720}
        ctx = await b.new_context(viewport=vp, device_scale_factor=2 if mob else 1, is_mobile=mob, has_touch=mob)
        pg = await ctx.new_page(); await pg.goto(f'http://localhost:5096/{v}/', wait_until='networkidle'); await pg.wait_for_timeout(4200)
        for i in range(n + 1):
            q = i / n; q = q * q * (3 - 2 * q)
            await pg.evaluate(f'window.__seek({q:.4f})')
            await pg.screenshot(path=f'{out}/{i:04d}.jpg', type='jpeg', quality=88, timeout=120000)
        for k in range(n + 1, n + 25): shutil.copy(f'{out}/{n:04d}.jpg', f'{out}/{k:04d}.jpg')
        await ctx.close(); await b.close()
    sc = '' if not mob else ',scale=780:-2'
    os.system(f'ffmpeg -v error -y -framerate 20 -i {out}/%04d.jpg -vf "format=yuv420p{sc}" -c:v libx264 -crf 21 zrzuty/podglad-{v}{"-telefon" if mob else ""}.mp4')
    shutil.rmtree(out); print('ok')
asyncio.run(main())
