"""Zdjęcia od Natalii z 2.01.2027 -> img/efekty/28–45.webp (3:4, bez ramek, najpierw „przed”) i img/w8/wymaz.webp.
Z katalogu repo: python -X utf8 _firma/klienci/podoclinic/narzedzia/nowe_2027.py KATALOG_Z_ORYGINALAMI   (potem buduj.py w8)"""
import json,sys
from pathlib import Path
from PIL import Image,ImageOps
sys.path.insert(0,str(Path(__file__).parent));import barwy
S=Path(sys.argv[1]);G=Path('p/podoclinic/img');WY=Path(__file__).parent/'wymiary.json';w=json.loads(WY.read_text(encoding='utf8'));L=Image.LANCZOS
ot=lambda n:ImageOps.exif_transpose(Image.open(S/f'{n}.jpg')).convert('RGB')
def kad(im,pr,y=.5):   # kadr o proporcji pr, środek w pionie na wysokości y
    W,H=im.size;a,h=(W,W/pr) if W/H<pr else (H*pr,H);x=(W-a)/2;t=min(max(y*H-h/2,0),H-h);return im.crop((round(x),round(t),round(x+a),round(t+h)))
def zap(nr,im):
    im.resize((900,1200),L).save(G/f'efekty/{nr:02d}.webp',quality=78,method=6);w[f'efekty/{nr:02d}.webp']=[900,1200]
def stos(nr,a,b,ya,yb):
    o=Image.new('RGB',(900,1200));[o.paste(kad(m,1.5,y).resize((900,600),L),(0,k*600)) for k,(m,y) in enumerate(((a,ya),(b,yb)))];zap(nr,o)
def pola(im,ram):      # wycina pola kolażu, ram = (x0,y0,x1,y1) jako ułamki
    return [im.crop(tuple(round(v*(im.width if i%2==0 else im.height)) for i,v in enumerate(r))) for r in ram]
pol=lambda im:pola(im,((0,0,.5,1),(.5,0,1,1)))
DWA=((.0155,.0215,.494,.983),(.508,.0215,.986,.983))
CZT=((.0215,.0215,.494,.494),(.506,.0215,.979,.494),(.0215,.506,.494,.979),(.506,.506,.979,.979))
a,b=pol(ot('d01'));stos(28,b,a,.54,.6)
for nr,n,ya,yb in ((30,'d03',.55,.62),(31,'d04',.51,.54),(32,'d05',.68,.62),(34,'d07',.53,.65)): stos(nr,*pol(ot(n)),ya,yb)
for nr,n in ((29,'d02'),(33,'d06'),(35,'d08'),(36,'d09'),(37,'d10'),(38,'d11'),(40,'aC715')): zap(nr,kad(ot(n),.75))
stos(39,*pola(ot('a5B86'),((.028,.021,.972,.493),(.028,.507,.972,.978))),.5,.5)
a,b=pola(ot('a1E1F'),DWA);stos(41,b,a,.64,.62)
stos(43,*pola(ot('aC949'),DWA),.45,.45);stos(44,*pola(ot('a4537'),DWA),.45,.42)
def cztery(nr,m):
    o=Image.new('RGB',(900,1200));[o.paste(kad(x,.75).resize((450,600),L),(i%2*450,i//2*600)) for i,x in enumerate(m)];zap(nr,o)
a,b,c,d=pola(ot('a0845'),CZT);cztery(42,(a,d,c,b))
cztery(45,pola(ot('a40D7'),CZT))
# pobieranie wymazu: kadr bez podpisanej szalki z lewej
im=barwy.w8(ot('wymaz').crop((290,390,1536,1948)))
for suf,s in (('',1200),('-m',700)):
    q=im.resize((s,round(im.height*s/im.width)),L);q.save(G/f'w8/wymaz{suf}.webp',quality=80,method=6);w[f'w8/wymaz{suf}.webp']=list(q.size)
WY.write_text(json.dumps(w,ensure_ascii=False,indent=1),encoding='utf8',newline='\n')
