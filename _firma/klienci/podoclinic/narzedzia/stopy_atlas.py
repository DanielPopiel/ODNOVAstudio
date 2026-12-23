"""Rycina stopy (czarne linie na bieli, Gemini) -> WebP z przezroczystym tłem: linie oliwkowe, wnętrze stopy jasne.
Użycie: python -I stopy_atlas.py folder_z(spod.jpg,gora.jpg) folder_wyjsciowy"""
import sys,cv2,numpy as np
from PIL import Image
we,wy=sys.argv[1:3];LIN=np.array((52,57,43),np.float32);SK=np.array((247,243,230),np.float32)
def zrob(f,box,out,zanik=0):   # box w jednostkach 750x1000
    g=cv2.imread(f'{we}/{f}.jpg',0);k=g.shape[1]/750
    x0,y0,x1,y1=[int(round(v*k)) for v in box];g=g[y0:y1,x0:x1].astype(np.float32);h,w=g.shape
    li=np.clip((243-g)/215,0,1)
    b=cv2.morphologyEx((g<150).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
    b=cv2.copyMakeBorder(b,2,2,2,2,cv2.BORDER_CONSTANT,value=0)
    if zanik: b[-3:,:]=1;b[-2:,:]=0
    m=np.zeros((h+6,w+6),np.uint8);t=b.copy();cv2.floodFill(t,m,(0,0),2);sr=(t!=2).astype(np.uint8)[2:-2,2:-2]
    sr=cv2.erode(sr,np.ones((3,3),np.uint8)).astype(np.float32);sr=cv2.GaussianBlur(sr,(0,0),1)
    li*=cv2.dilate(sr,np.ones((7,7),np.uint8))
    if zanik: r=np.clip((h-np.arange(h))/(zanik*k),0,1)[:,None];r=r*r*(3-2*r);sr*=r;li*=r
    al=li+sr*(1-li);rgb=(LIN*li[...,None]+SK*(sr*(1-li))[...,None])/np.maximum(al,1e-3)[...,None]
    i=Image.fromarray(np.dstack([rgb,al*255]).clip(0,255).round().astype('uint8'));i=i.resize((round((x1-x0)/k*1.6),round((y1-y0)/k*1.6)),Image.LANCZOS)
    i.save(f'{wy}/{out}.webp',quality=72,method=6,alpha_quality=80);print(out,i.size)
zrob('spod',(200,92,552,908),'stopa-spod')
zrob('gora',(172,122,582,472),'stopa-gora',70)
