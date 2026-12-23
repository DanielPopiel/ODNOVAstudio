# Lekkie wersje zdjęć dla W7 i W8: dokładny kadr z układu, korekta barw z barwy.py, 2–3 rozmiary; klatki szałwii z przezroczystym tłem.
# Uruchamiać z katalogu repo: python -X utf8 _firma/klienci/podoclinic/narzedzia/lekkie.py   (potem buduj.py)
import json,sys,numpy as np
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
sys.path.insert(0,str(Path(__file__).parent))
import barwy
G=Path('p/podoclinic/img');WY=Path(__file__).parent/'wymiary.json'
def zapisz(im,nazwa,szer,q=80):
    w={}
    for suf,s in szer.items():
        a=im if s>=im.width else im.resize((s,round(im.height*s/im.width)),Image.LANCZOS)
        p=G/f'{nazwa}{suf}.webp';p.parent.mkdir(parents=True,exist_ok=True);a.save(p,quality=q,method=6);w[f'{nazwa}{suf}.webp']=a.size
    return w
def zdjecie(z):
    zr,nazwa,kadr,kolor,szer=z;im=Image.open(G/zr).convert('RGB')
    if kadr:
        pr,px,py=kadr;W,H=im.size;w,h=(W,W/pr) if W/H<pr else (H*pr,H);x,y=(W-w)*px,(H-h)*py;im=im.crop((round(x),round(y),round(x+w),round(y+h)))
    return zapisz(getattr(barwy,kolor)(im) if kolor else im,nazwa,szer)
def maska(i):   # tło (235,231,211) -> przezroczyste, bez obwódki
    a=np.asarray(Image.open(G/f'rosl/{i:02d}.webp').convert('RGB'),float);t=np.array([235,231,211.]);m=np.abs(a-t).max(-1);al=np.clip((m-12)/24,0,1)[...,None]
    return Image.fromarray(np.concatenate([np.clip((a-t*(1-al))/np.maximum(al,.04),0,255)*(al>0),al*255],-1).round().astype('uint8'))
def klatka(z):
    i,b=z;maska(i).crop(b).save(G/f'szalwia/{i:02d}.webp',quality=52,alpha_quality=45,method=6)
def ramka(i): return maska(i).getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()
if __name__=='__main__':
    P=[('gabinet.webp','w7/gabinet',(3/4,.63,.5),'w7',{'':900,'-m':560}),('portret-2.webp','w7/portret',(3/4,.5,.5),'w7',{'':900,'-m':560}),
       ('gabinet.webp','w8/gabinet',None,'w8',{'':1800,'-m':1200,'-s':800}),('portret-2.webp','w8/portret',(4/5,.5,.12),None,{'':1000,'-m':640})]
    P+=[(f'galeria/{n:02d}.webp',f'{v}/galeria-{n:02d}',None,v,{'':1400,'-m':900,'-s':600}) for v in ('w7','w8') for n in range(1,9)]
    (G/'szalwia').mkdir(exist_ok=True);w=json.loads(WY.read_text(encoding='utf8'))
    with ProcessPoolExecutor(4) as e:
        for x in e.map(zdjecie,P): w.update(x)
        r=[x for x in e.map(ramka,range(60)) if x];b=(max(0,min(x[0] for x in r)-4),max(0,min(x[1] for x in r)-4),min(1280,max(x[2] for x in r)+4),min(720,max(x[3] for x in r)+4))
        list(e.map(klatka,[(i,b) for i in range(60)]))
    w['szalwia']=list(b);WY.write_text(json.dumps(w,ensure_ascii=False,indent=1),encoding='utf8',newline='\n');print('ramka szałwii',b)
