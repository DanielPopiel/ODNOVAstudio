"""Mapka dojazdu w kolorach wersji, z danych OpenStreetMap (© autorzy OpenStreetMap, podpis jest na stronie).
  python -X utf8 _firma/klienci/podoclinic/narzedzia/mapa.py osm.json   -> p/podoclinic/img/mapa-w7.webp, mapa-w8.webp
osm.json: odpowiedź Overpass „out geom” dla okolic gabinetu. Gabinet leży w 36% szerokości i 50% wysokości obrazka (pinezkę rysuje strona)."""
import json,sys,io,math
from pathlib import Path
from html import escape
from PIL import Image
from playwright.sync_api import sync_playwright
LAT,LON=54.10123,22.8955986; W,H=1100,760; PX=.56   # px na metr
kx=111320*math.cos(math.radians(LAT))*PX; ky=111320*PX
xy=lambda p:((p['lon']-LON)*kx+W*.36,(LAT-p['lat'])*ky+H/2)
KOL={'w7':dict(tlo='#dcdfd6',bud='#cdd1c5',ziel='#cfd6c4',woda='#bccac8',ul='#eff0ec',gl='#ffffff',tor='#a9ae9d',tx='#4b503f',ob='#dcdfd6',f='Instrument+Sans:wght@500',ff='Instrument Sans'),
     'w8':dict(tlo='#dcd6b8',bud='#cbc49f',ziel='#c6c79c',woda='#adbba7',ul='#ebe7d3',gl='#f7f4e6',tor='#9a9678',tx='#2f3327',ob='#dcd6b8',f='Host+Grotesk:wght@500',ff='Host Grotesk')}
KR={'Władysława Jagiełły':'Jagiełły','Generała Zygmunta Podhorskiego':'Podhorskiego','Mikołaja Reja':'Reja','Generała Kazimierza Pułaskiego':'Pułaskiego','Władysława Łokietka':'Łokietka','Generała Władysława Sikorskiego':'Sikorskiego','Generała Józefa Dwernickiego':'Dwernickiego','Mieszka I':'Mieszka I','Filipowska':'Filipowska','Bakałarzewska':'Bakałarzewska','Świerkowa':'Świerkowa','Zarzecze':'Zarzecze','Szpitalna':'Szpitalna','Raczkowska':'Raczkowska'}
SZ={'motorway':13,'trunk':13,'primary':13,'secondary':12,'tertiary':9.5,'unclassified':6,'residential':5.5,'living_street':5,'pedestrian':4}
def rysuj(el,k):
    war={n:[] for n in('ziel','woda','bud','ul','gl','tor')}; naz={}
    for e in el:
        t=e['tags'];g=[xy(p) for p in e.get('geometry',[])]
        if len(g)<2 or not any(-60<x<W+60 and -60<y<H+60 for x,y in g): continue
        d='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in g); h=t.get('highway')
        if 'building' in t: war['bud'].append(f'<path d="{d}Z"/>')
        elif h in SZ:
            war['gl' if SZ[h]>9 else 'ul'].append(f'<path d="{d}" stroke-width="{SZ[h]}"/>')
            if t.get('name') in KR: naz.setdefault(t['name'],[]).append(g)
        elif t.get('natural')=='water': war['woda'].append(f'<path d="{d}Z" stroke="none"/>')
        elif 'waterway' in t: war['woda'].append(f'<path d="{d}" fill="none" stroke-width="7"/>')
        elif 'railway' in t: war['tor'].append(f'<path d="{d}"/>')
        else: war['ziel'].append(f'<path d="{d}Z"/>')
    defs,tx,zaj=[],[],[(W*.36-80,H/2-110,W*.36+80,H/2+30)]
    for i,(n,L) in enumerate(sorted(naz.items(),key=lambda a:a[0]!='Władysława Łokietka')):
        # najdłuższy odcinek w kadrze po sklejeniu końców
        L=[x[:] for x in L];zm=True
        while zm:
            zm=False
            for a in L:
                for b in L:
                    if a is not b and a and b:
                        for A,B in((a,b),(a,b[::-1]),(a[::-1],b)):
                            if math.dist(A[-1],B[0])<1.5: L.remove(a);L.remove(b);L.append(A+B[1:]);zm=True;break
                    if zm:break
                if zm:break
        s=KR[n];dl=len(s)*12.5+10;naj=None
        for g in L:
            for a in range(len(g)):
                l=0
                for b in range(a+1,len(g)):
                    l+=math.dist(g[b-1],g[b])
                    if l>=dl:
                        q=g[a:b+1];X=[p[0] for p in q];Y=[p[1] for p in q];bx=(min(X)-12,min(Y)-12,max(X)+12,max(Y)+12)
                        if bx[0]>14 and bx[1]>14 and bx[2]<W-14 and bx[3]<H-14 and not any(bx[0]<z[2] and bx[2]>z[0] and bx[1]<z[3] and bx[3]>z[1] for z in zaj):
                            krz=l/max(1,math.dist(q[0],q[-1]));oc=krz*3+math.dist(((bx[0]+bx[2])/2,(bx[1]+bx[3])/2),(W/2,H/2))/500
                            if krz<1.06 and (naj is None or oc<naj[0]): naj=(oc,q,bx)
                        break
        if naj:
            _,q,bx=naj;zaj.append(bx);q=q[::-1] if q[-1][0]<q[0][0] else q
            defs.append(f'<path id="n{i}" d="M{"L".join(f"{x:.1f} {y:.1f}" for x,y in q)}"/>');tx.append(f'<text dy="7"><textPath href="#n{i}" startOffset="50%" text-anchor="middle">{escape(s)}</textPath></text>')
    print([t.split('>')[2].split('<')[0] for t in tx])
    j=''.join
    return f'''<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family={k['f']}&display=block"><style>body{{margin:0}}svg{{display:block}}</style><svg width="{W}" height="{H}" viewBox="0 0 {W} {H}" style="background:{k['tlo']}"><defs>{j(defs)}</defs>
<g fill="{k['ziel']}">{j(war['ziel'])}</g><g fill="{k['woda']}" stroke="{k['woda']}">{j(war['woda'])}</g><g fill="{k['bud']}">{j(war['bud'])}</g><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="{k['tor']}" stroke-width="2.5" stroke-dasharray="9 6">{j(war['tor'])}</g><g stroke="{k['ul']}">{j(war['ul'])}</g><g stroke="{k['gl']}">{j(war['gl'])}</g></g>
<g font-family="{k['ff']}" font-weight="500" font-size="22" fill="{k['tx']}" stroke="{k['ob']}" stroke-width="4.5" stroke-linejoin="round" paint-order="stroke">{j(tx)}</g></svg>'''
el=json.loads(Path(sys.argv[1]).read_text(encoding='utf8'))['elements']
with sync_playwright() as p:
    g=p.chromium.launch().new_page(viewport=dict(width=W,height=H),device_scale_factor=2)
    for v,k in KOL.items():
        g.set_content(rysuj(el,k),wait_until='networkidle');g.evaluate('document.fonts.ready');c=f'p/podoclinic/img/mapa-{v}.webp'
        Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1760,1216),Image.LANCZOS).save(c,quality=78,method=6);print(c,Path(c).stat().st_size//1024,'KB')
