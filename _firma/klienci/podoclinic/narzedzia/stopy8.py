"""Ryciny na kartach zabiegów W8: cała stopa + okrągłe powiększenie z konkretnym problemem. Współrzędne w jednostkach ryciny (750x1000)."""
import math,re,random
T='#34392b';G='#b1603f';C='#7c3a26';O='#c4943a'
# obrysy paznokci zdjęte z ryciny (od palucha do małego palca)
PAZ='M228 155C238 149 248 147 257 147C269 147 281 150 289 159C293 163 293 170 292 177L288 196C286 205 281 210 274 213C264 217 250 218 240 215C229 212 223 206 222 194C221 182 223 168 225 160C226 157 227 156 228 155Z'
INNE=('M345 155C352 149 374 148 382 157C386 163 382 175 377 180C370 185 352 183 346 178C341 173 341 160 345 155Z','M413 192C420 184 440 187 446 196C449 201 445 212 440 216C432 219 417 217 413 210C410 205 411 196 413 192Z','M469 241C477 235 492 238 497 246C499 252 497 260 492 263C485 266 473 263 469 257C466 252 467 244 469 241Z')
def pl(x,y,rx,ry,k='g',o=1): return f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="url(#{k}@)" opacity="{o}"/>'
def lin(d,w=1.8,k=T,o=1,x=''): return f'<path d="{d}" fill="none" stroke="{k}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" opacity="{o}"{x}/>'
def luk(x,y,rx,ry,a,b,f=0):
    """łuk elipsy od kąta a do b (stopnie), obrócony o f"""
    p=[]
    for j in range(13):
        q=math.radians(a+(b-a)*j/12);u,v=rx*math.cos(q),ry*math.sin(q);c,s=math.cos(math.radians(f)),math.sin(math.radians(f));p.append(f'{x+u*c-v*s:.1f} {y+u*s+v*c:.1f}')
    return 'M'+'L'.join(p)
def wrastajacy():
    # wał paznokciowy nachodzi na brzeg płytki; kontur tylko od strony paznokcia, na zewnątrz miękki cień i kreskowanie
    r=pl(299,188,31,48,o=.95)+pl(300,190,17,34,o=.95)+pl(218,198,12,26,o=.55)
    r+='<path d="M291 155C300 162 304 178 301 193C299 205 292 213 281 218C286 208 286 199 285 190C284 177 287 165 291 155Z" fill="#eab8a0" opacity=".75"/>'+pl(292,192,11,26,o=.9)
    r+=lin('M291 154C287 165 284 177 285 190C286 199 286 209 280 218',2.4,'#5d2a1a')+lin('M283 166C280 178 280 194 281 207',1.1,T,.55)
    for j in range(13):
        y=161+j*4.3;w=8+9*math.sin(math.pi*(j+1)/14);x=290.5-3.5*math.sin(math.pi*(j+.5)/13);r+=lin(f'M{x+2:.1f} {y:.1f}q{w*.55:.1f} {1.2:.1f} {w:.1f} {4.6+j*.12:.1f}',.75,C,.75,f' stroke-dasharray="{6+j%3*2} 1.4"')
    r+=lin('M306 164C312 178 312 196 306 210M312 172C316 184 315 198 311 208',.8,C,.55,' stroke-dasharray="8 2 4 2"')
    return r+lin('M217 178Q213 192 217 208',.8,C,.6)
def odciski():
    r=''
    for x,y,s in ((452,350,1.15),(486,312,.62),(420,316,.5)):
        r+=pl(x,y,40*s,38*s,'g',.75)+pl(x,y,23*s,22*s,'o')+pl(x-1*s,y-1*s,10*s,9.5*s,'c')
        for j,(q,a,b) in enumerate(((20,200,400),(17,20,250),(13.5,150,420),(10.5,-30,220))): r+=lin(luk(x,y,q*s,q*s*.95,a,b,j*23),.95 if s>1 else .8,C,.75,f' stroke-dasharray="{9-j} 1.6"')
        r+=f'<circle cx="{x-2*s:.1f}" cy="{y-2.5*s:.1f}" r="{2.6*s:.1f}" fill="#fff3d9" opacity=".75"/>'
    # linie papilarne omijają odcisk
    for q in (30,35,40): r+=lin(luk(452,350,q,q*.9,110,250,0)+luk(452,350,q,q*.9,-60,70,0),.6,T,.5,' stroke-dasharray="7 2 3 2"')
    return r
def modzele():
    los=random.Random(4);r=''
    for x,y,rx,ry,f,n in ((466,346,50,38,-12,11),(290,376,38,29,-22,8)):
        r+=pl(x,y,rx*1.35,ry*1.4,'g',.32)
        for u,v,m in ((0,0,1),(-.34,.12,.7),(.36,-.1,.72),(.1,.3,.62)): r+=pl(x+u*rx,y+v*ry,rx*m,ry*m,'o',.62)
        for j in range(n):   # zgrubiały naskórek: łukowate linie jak na rycinie
            v=-1+2*(j+.5)/n;w=math.sqrt(max(0,1-v*v))*(.9+los.random()*.14);yy=y+v*ry
            r+=lin(f'M{x-rx*w:.1f} {yy+rx*w*.18:.1f}Q{x+los.uniform(-4,4):.1f} {yy-7:.1f} {x+rx*w:.1f} {yy-rx*w*.16:.1f}',.95,C,.62,f' stroke-dasharray="{los.randint(9,17)} {los.choice((1.6,2.4,3.4))} {los.randint(4,9)} 2"')
        r+=lin(luk(x,y,rx*1.02,ry*1.03,95,215,f)+luk(x,y,rx*1.02,ry*1.03,-40,60,f),1.1,C,.75,' stroke-dasharray="12 2.4 5 2"')
    return r
def piety():
    los=random.Random(7);r='<clipPath id="h@"><path d="M264 740C266 790 274 826 296 860C316 886 344 897 372 897C408 897 438 884 454 850C466 822 471 790 472 740Z"/></clipPath><g clip-path="url(#h@)">'+pl(368,868,116,56,'o',.7)+pl(368,872,110,48)
    for a,(kat,dl) in enumerate(((24,34),(37,58),(50,40),(63,70),(77,48),(91,62),(105,44),(119,66),(133,42),(147,54),(158,32))):
        t=math.radians(kat);ux,uy=math.cos(t),math.sin(t);px,py=-uy,ux;bx,by=369+97*ux,784+107*uy;L=[];P=[];S=[]
        for j in range(8):
            q=j/7;o=los.uniform(-3.2,3.2) if 0<j<7 else 0;x=bx-ux*dl*q+px*o;y=by-uy*dl*q+py*o;w=2.3*(1-q)**.8;S.append((x,y));L.append(f'{x+px*w:.1f} {y+py*w:.1f}');P.append(f'{x-px*w:.1f} {y-py*w:.1f}')
        r+=f'<path d="M{"L".join(L+P[::-1])}Z" fill="{C}"/>'+lin('M'+'L'.join(L),.8,'#fff0dc',.8,' transform="translate(1.4 -.6)"')
        x,y=S[3];z=1 if a%2 else -1;r+=lin(f'M{x:.1f} {y:.1f}l{(px*z*7-ux*6):.1f} {(py*z*7-uy*6):.1f}l{(px*z*2-ux*6):.1f} {(py*z*2-uy*6):.1f}',1.1,C)
    for j in range(16):   # suchy, łuszczący się naskórek
        t=math.radians(28+j*8);q=los.uniform(52,84);x,y=369+q*math.cos(t),784+q*1.08*math.sin(t);r+=lin(f'M{x:.1f} {y:.1f}q3 -3 7 -1',.8,C,.6)
    return r+'</g>'
def brodawki():
    los=random.Random(11);r=''
    for x,y,s in ((444,344,22),(483,320,12.5),(479,365,10),(420,313,8.5)):
        r+=pl(x,y,s*1.9,s*1.8,'g',.8);ob='';n=22
        for j in range(n+1):
            k=2*math.pi*(j%n)/n;q=s*(1+.07*math.sin(3*k+x)+.05*math.sin(5*k));z=s*(1.13+.07*math.sin(3*k+x));w=k+math.pi/n
            ob+=(f'M{x+q*math.cos(k):.1f} {y+q*.93*math.sin(k):.1f}' if j==0 else f'Q{x+z*math.cos(w-2*math.pi/n):.1f} {y+z*.93*math.sin(w-2*math.pi/n):.1f} {x+q*math.cos(k):.1f} {y+q*.93*math.sin(k):.1f}')
        r+=f'<path d="{ob}Z" fill="#e2bd8c" stroke="{C}" stroke-width="1"/>'+pl(x,y,s*.95,s*.88,'g',.5)
        # brodawkowata powierzchnia: drobne guzki w spirali, bez obrysów
        m=int(s*3.1)
        for j in range(m):
            q=s*.88*math.sqrt((j+.5)/m);k=j*2.39996;a=s*.105+.55
            r+=f'<ellipse cx="{x+q*math.cos(k):.1f}" cy="{y+q*.93*math.sin(k):.1f}" rx="{a*los.uniform(.85,1.2):.1f}" ry="{a*los.uniform(.8,1.1):.1f}" fill="url(#b@)" opacity=".92"/>'
        for j in range(int(s*.55)):
            k=los.uniform(0,6.28);q=s*los.uniform(.1,.72);r+=f'<circle cx="{x+q*math.cos(k):.1f}" cy="{y+q*math.sin(k):.1f}" r="{los.uniform(.7,1.3):.1f}" fill="#3c1712" opacity=".9"/>'
    for q in (30,35,40): r+=lin(luk(444,344,q,q*.92,105,240),.6,T,.5,' stroke-dasharray="7 2 3 2"')
    return r
def grzybica():
    los=random.Random(3);k=f'<path d="{PAZ}" fill="#e6c57c" opacity=".85"/>'+pl(262,154,46,30,'n')+pl(236,190,20,34,'n',.55)+pl(284,176,16,34,'n',.7)
    for x in range(226,292,5):   # pobrużdżona, krusząca się płytka
        k+=lin(f'M{x+3} 150q{los.uniform(-3,3):.1f} 14 {los.uniform(-3,1):.1f} {los.uniform(20,34):.0f}t{los.uniform(-3,1):.1f} {los.uniform(14,28):.0f}',los.choice((.7,1,1.4)),'#6b4316',.65)
    k+=lin('M226 163Q240 154 257 154T290 166M227 169Q244 159 260 160T291 172',1.1,'#6b4316',.8)
    for j in range(26): k+=f'<circle cx="{los.uniform(228,290):.1f}" cy="{los.uniform(150,176):.1f}" r="{los.uniform(.6,1.8):.1f}" fill="{los.choice(("#6b4316","#fff1cf","#8a5a1f"))}" opacity=".8"/>'
    r=pl(257,182,48,50,'g',.4)+f'<clipPath id="h@"><path d="{PAZ}"/></clipPath><g clip-path="url(#h@)">{k}</g>'
    r+=lin('M226 156Q229 148 240 145l5 1.6 6 -2.4 7 1.8 7 -1.6 6 2.6 8 .4 5 3.6 6 5',2.2,'#6b4316')
    for d,(x,y) in zip(INNE[::2],((363,160),(483,247))): r+=f'<path d="{d}" fill="#e0b965" opacity=".72"/>'+pl(x,y,16,9,'n',.8)
    return r
def krwiak():
    r=pl(257,186,50,50,'g',.3)+f'<clipPath id="h@"><path d="{PAZ}"/></clipPath><g clip-path="url(#h@)">'
    for x,y,a,b,o in ((258,192,34,26,.8),(250,186,22,20,.9),(268,196,20,18,.9),(262,176,14,12,.65),(256,193,20,15,1)): r+=pl(x,y,a,b,'k',o)
    r+=lin('M240 172q-3 -5 -1 -9M275 178q5 -6 5 -11M246 208q-6 1 -9 -2',1.6,'#6d2b34',.5)+lin(''.join(f'M{x} 160Q{x-3} 184 {x-3} 210' for x in range(238,288,7)),.6,'#f3dfe0',.28)
    return r+lin('M235 166Q233 180 235 192',3,'#fff',.55)+'</g>'
def ulamany():
    z='259 142L262 153L267 157L268 165L274 170L275 178L281 182L283 190L290 194'
    r=f'<path d="M{z}C296 189 297 176 294 164C292 156 281 147 259 142Z" fill="#f1d8c5" opacity=".96"/>'+pl(284,166,22,28,'g',.75)
    r+=lin('M270 153q9 2 15 9M273 160q8 3 14 10M278 168q6 3 11 9M282 177q4 2 8 6',.8,C,.7)
    r+=lin('M'+z.replace('259 142','260 147'),2.6,'#fff',.85,' transform="translate(-1.5 1)"')+lin('M'+z.replace('259 142','260 147'),1.7)
    return r+lin('M268 165l-6 6 1 8 -5 7 1 8',1.3)+lin('M262 171l-5 2M258 186l-5 4',.9)+lin('M262 153l-7 3 -2 5',1)
RYS={'wrastajace-paznokcie':(wrastajacy,1,(272,184)),'usuwanie-odciskow':(odciski,0,(452,338)),'podstawowy-zabieg-podologiczny':(modzele,0,(466,346)),'rozszerzony-zabieg-podologiczny':(piety,0,(369,836)),
 'brodawki-wirusowe':(brodawki,0,(454,338)),'paznokcie-zmienione-chorobowo':(grzybica,1,(257,182)),'krwiak-podpaznokciowy':(krwiak,1,(257,182)),'rekonstrukcja-paznokcia':(ulamany,1,(263,178))}
def gr(k,*s): return f'<radialGradient id="{k}@"'+(' cx=".38" cy=".32" r=".75"' if k=='b' else '')+'>'+''.join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o,c,a in s)+'</radialGradient>'
GR=gr('g',(0,G,.66),(.45,G,.36),(1,G,0))+gr('o',(0,'#c08a34',.8),(.6,'#d0a254',.6),(.85,'#d8b06a',.3),(1,'#d8b06a',0))+gr('c',(0,'#5d2a1a',.95),(.5,'#8a4a2a',.7),(1,'#8a4a2a',0))+gr('n',(0,'#7a4a14',.85),(.55,'#9c6a24',.5),(1,'#9c6a24',0))+gr('b',(0,'#f8e8c8',1),(.6,'#dcb07c',1),(1,'#b67c4e',1))+gr('k',(0,'#3a1220',.92),(.55,'#5a2032',.7),(1,'#7b3a48',0))
LX,LY,LR=68,200,64
def rycina(slug,I):
    f,gora,(tx,ty)=RYS[slug];i='z-'+slug[:9]
    im,x,y,w,h,s,z=('stopa-gora',172,122,410,350,.5,1.22) if gora else ('stopa-spod',200,92,352,816,.32,1.06)
    if slug=='rozszerzony-zabieg-podologiczny': z=.62
    ox,oy=318-(x+w)*s,2-y*s;cx,cy=ox+tx*s,oy+ty*s;r=LR/z*s;dx,dy=LX-cx,LY-cy;d=math.hypot(dx,dy)
    lk=f'<path class="lk" d="M{cx+dx/d*r:.1f} {cy+dy/d*r:.1f}L{LX-dx/d*LR:.1f} {LY-dy/d*LR:.1f}"/>' if d>r+LR+3 else ''
    img=f'<image href="{I}{im}.webp" x="{x}" y="{y}" width="{w}" height="{h}"/>'
    return f'''<span class="ryc" aria-hidden="true"><svg viewBox="0 0 320 268"><defs>{GR.replace('@',i)}<clipPath id="l{i}"><circle cx="{LX}" cy="{LY}" r="{LR}"/></clipPath><g id="s{i}">{img}{f().replace('@',i)}</g></defs><use href="#s{i}" transform="translate({ox:.1f} {oy:.1f}) scale({s})"/><circle class="cel" cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}"/>{lk}<circle class="tl" cx="{LX}" cy="{LY}" r="{LR}"/><g clip-path="url(#l{i})"><use href="#s{i}" transform="translate({LX-tx*z:.1f} {LY-ty*z:.1f}) scale({z})"/></g><circle class="ob" cx="{LX}" cy="{LY}" r="{LR}"/></svg></span>'''

def rycina_lekka(slug,I,wym):
    """Rysunek jako gotowy obrazek (wypal.py), na wierzchu tylko linie, które zmieniają kolor na aktywnej karcie."""
    h=rycina(slug,I);lin=''.join(re.findall(r'<circle class="(?:cel|ob)"[^>]*/>|<path class="lk"[^>]*/>',h));w,k=wym[f'w8/ryc-{slug}.webp']
    return f'<span class="ryc" aria-hidden="true"><img src="{I}w8/ryc-{slug}.webp" alt="" width="{w}" height="{k}" loading="lazy" decoding="async"><svg viewBox="0 0 320 268">{lin}</svg></span>'
