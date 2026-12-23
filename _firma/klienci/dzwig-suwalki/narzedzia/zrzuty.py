"""Zrzuty i kontrola: python zrzuty.py <nr> <katalog> <szer> <wys> [cala]  (serwer: python -m http.server 8137 w p/)"""
import sys,io
from playwright.sync_api import sync_playwright as P
from PIL import Image
n,S,w,h=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);cala=len(sys.argv)>5
with P() as p:
    b=p.chromium.launch(args=[] if n!='1' else ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    g=b.new_page(viewport={'width':w,'height':h});er=[]
    g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 else 0)
    g.goto(f'http://localhost:8137/dzwig-suwalki-w{n}/');g.wait_for_timeout(5000 if n=='1' else 2200)
    g.screenshot(path=f'{S}/w{n}-{w}-hero.png')
    if cala:
        H=g.evaluate('document.body.scrollHeight');L=[];st=h-72
        for y in range(0,H,st):
            g.evaluate(f'scrollTo({{top:{y},behavior:"instant"}})');g.wait_for_timeout(260)
            a=Image.open(io.BytesIO(g.screenshot())).convert('RGB');W=620 if w>900 else 300;L.append(a.resize((W,int(h*W/w))))
        k=5 if w>900 else 10;hh=L[0].height;o=Image.new('RGB',(k*(W+8),(-(-len(L)//k))*(hh+8)),'magenta')
        for i,a in enumerate(L):o.paste(a,(i%k*(W+8),i//k*(hh+8)))
        o.save(f'{S}/w{n}-{w}.jpg',quality=78);print('wysokość',H)
    print(n,w,'overflow',g.evaluate('document.documentElement.scrollWidth-innerWidth'),'zepsute',g.evaluate('[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.getAttribute("src")).length'),'małe cele',g.evaluate('[...document.querySelectorAll("a,button,summary")].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height<34&&!e.closest("svg,p,h1,h3,.praw")}).map(e=>e.textContent.trim().slice(0,24)+" "+Math.round(e.getBoundingClientRect().height)).slice(0,8)'),er)
    b.close()
