"""Kwiat z filmu na jednolitym, ciemniejszym tle -> klatki WebP z przezroczystością. Uruchamiać w folderze z k/*.png."""
import numpy as np,glob,os,cv2
from PIL import Image
fs=sorted(glob.glob('k/*.png'));H,W=720,1280
X,Y=np.meshgrid(np.arange(W)/W,np.arange(H)/H);P=np.stack([np.ones_like(X),X,Y,X*X,Y*Y,X*Y],-1);bok=np.abs(X-.5)>.3
out=[];box=[W,H,0,0];k3=np.ones((3,3),np.uint8)
for f in fs:
    a=np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    pl=np.stack([P@np.linalg.lstsq(P[bok],a[bok][:,k],rcond=None)[0] for k in range(3)],-1)
    d=np.abs(a-pl).max(-1)
    m=(cv2.GaussianBlur(d,(0,0),.8)>24).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,k3)
    n,lab,st,_=cv2.connectedComponentsWithStats(m,8)
    m=np.isin(lab,[i for i in range(1,n) if st[i,cv2.CC_STAT_AREA]>350]).astype(np.uint8)
    core=cv2.erode(m,k3,iterations=2).astype(np.float32)
    al=cv2.GaussianBlur(cv2.erode(m,k3,iterations=1).astype(np.float32),(0,0),.9)
    al=np.clip((al-.12)/.76,0,1)
    # kolor przy krawędzi bierzemy z wnętrza kwiatu, żeby nie zostawała obwódka w kolorze tła filmu
    cb=cv2.GaussianBlur(core,(0,0),2.2)[...,None];rb=cv2.GaussianBlur(a*core[...,None],(0,0),2.2)/np.maximum(cb,1e-3)
    rgb=np.where(core[...,None]>0,a,np.where(cb>.02,rb,a))
    al*=np.clip((H-6-np.arange(H))/110,0,1)[:,None]
    ys,xs=np.nonzero(al>.02);box=[min(box[0],xs.min()),min(box[1],ys.min()),max(box[2],xs.max()),max(box[3],ys.max())]
    out.append(np.dstack([np.clip(rgb,0,255),al*255]).round().astype('uint8'))
cx=(box[0]+box[2])//2;w=box[2]-box[0]+36;x0=max(0,cx-w//2);y0=max(0,box[1]-18);print('kadr',x0,y0,w,H-y0)
sk=520/w;tot=0
for i,o in enumerate(out):
    im=Image.fromarray(o).crop((x0,y0,x0+w,H));im=im.resize((520,round(im.height*sk)),Image.LANCZOS);p='wy/%02d.webp'%i;im.save(p,quality=76,method=6,alpha_quality=90);tot+=os.path.getsize(p)
print('klatek',len(out),'rozmiar',im.size,'razem kB',tot//1024)
for tlo,nz in(((235,231,211),'jasne'),((47,51,39),'ciemne')):
    s=Image.new('RGB',(5*250,2*330),tlo)
    for j,i in enumerate(np.linspace(0,len(out)-1,10).round().astype(int)):
        im=Image.open('wy/%02d.webp'%i);im.thumbnail((240,320));s.paste(im,(j%5*250+5,j//5*330+5),im)
    s.save('wy-'+nz+'.png')
