"""og.jpg 1200x630 dla wariantów: python og.py [nr] (serwer: python -m http.server 8137 w p/)"""
import os,io,sys
from playwright.sync_api import sync_playwright as P
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../../p')
with P() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for n in (sys.argv[1] if len(sys.argv)>1 else '1234'):
        g=b.new_page(viewport={'width':1440,'height':756});g.goto(f'http://localhost:8137/dzwig-suwalki-w{n}/')
        g.wait_for_timeout(9000 if n=='1' else 2500)
        if n=='1':g.add_style_tag(content='.kroki{display:none!important}')
        Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1200,630),1).save(f'{R}/dzwig-suwalki-w{n}/og.jpg',quality=84);g.close()
    b.close()
