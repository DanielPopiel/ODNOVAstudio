# Kadry hero przez __seek: python -I narzedzia/hero_kadry.py w2 1440x900 0,10,30,...  -> zrzuty/<v>-k-<w>-<p>.png + arkusz
import sys,asyncio
from playwright.async_api import async_playwright
from PIL import Image
v,wh,ps=sys.argv[1],sys.argv[2],[int(x) for x in sys.argv[3].split(',')]
w,h=map(int,wh.split('x'))
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':w,'height':h})
        err=[]; pg.on('pageerror',lambda e:err.append(str(e)))
        await pg.goto(f'http://localhost:5096/{v}/'); await pg.wait_for_timeout(5500)
        ims=[]
        for p in ps:
            await pg.evaluate(f'window.__seek({p/100})'); await pg.wait_for_timeout(350)
            f=f'zrzuty/{v}-k-{w}-{p:03d}.png'; await pg.screenshot(path=f); ims.append(Image.open(f).convert('RGB'))
        print('bledy',err); await b.close()
    s=360/ims[0].width; ims=[i.resize((360,int(i.height*s))) for i in ims]
    n=4; W,H=ims[0].size; S=Image.new('RGB',(W*n,H*((len(ims)+n-1)//n)),'#888')
    for i,im in enumerate(ims): S.paste(im,((i%n)*W,(i//n)*H))
    S.save(f'zrzuty/_{v}-k-{w}.jpg',quality=82)
asyncio.run(main())
