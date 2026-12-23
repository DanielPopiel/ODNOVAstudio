import numpy as np,glob,os,sys
from PIL import Image,ImageFilter,ImageDraw
fs=sorted(glob.glob('k/*.png'));T=np.array([235,231,211],float)
H,W=720,1280;X,Y=np.meshgrid(np.arange(W)/W,np.arange(H)/H)
P=np.stack([np.ones_like(X),X,Y,X*X,Y*Y,X*Y],-1)
bok=(np.abs(X-.5)>.27)
out=[];box=[W,H,0,0]
for f in fs:
    a=np.asarray(Image.open(f).convert('RGB')).astype(float)
    pl=np.stack([P@np.linalg.lstsq(P[bok],a[bok][:,k],rcond=None)[0] for k in range(3)],-1)
    d=np.abs(a-pl).max(-1)
    z0=Image.fromarray(((d>13)*255).astype('uint8')).filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.MaxFilter(9))
    r0=np.nonzero(np.asarray(z0)[600])[0];ImageDraw.floodfill(z0,(int(r0[np.argmin(np.abs(r0-640))]),600),200)
    zg=np.asarray(Image.fromarray(((np.asarray(z0)==200)*255).astype('uint8')).filter(ImageFilter.MaxFilter(33)))>0
    xx=np.arange(W);p2=a.copy()
    for y in range(H):
        ok=~zg[y]
        if ok.all() or not ok.any(): continue
        for k in range(3): p2[y,:,k]=np.interp(xx,xx[ok],a[y,ok,k])
    pl=np.stack([np.asarray(Image.fromarray(p2[...,k].round().astype('uint8')).filter(ImageFilter.GaussianBlur(5))).astype(float) for k in range(3)],-1)
    d=np.abs(a-pl).max(-1)
    db=np.asarray(Image.fromarray(np.clip(d*4,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.6))).astype(float)/4
    klucz=((d>13)|(db>7))&zg
    m=Image.fromarray((klucz*255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(7))
    # tylko część połączona z łodygą, potem wypełnij dziury (zalej tło od rogu)
    mm=np.asarray(m);xs0=np.nonzero(mm[600])[0];sx=int(xs0[np.argmin(np.abs(xs0-640))])
    z=m.copy();ImageDraw.floodfill(z,(sx,600),200);z=Image.fromarray(((np.asarray(z)==200)*255).astype('uint8')).copy()
    ImageDraw.floodfill(z,(2,2),128);pelna=(np.asarray(z)!=128)
    mk=Image.fromarray((pelna*255).astype('uint8'))
    al=np.asarray(mk.filter(ImageFilter.GaussianBlur(1.1))).astype(float)/255
    al=np.clip((al-.18)/.64,0,1)
    core=np.asarray(Image.fromarray(((d>22)*255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.5))).astype(float)/255
    norm=np.clip(a*(T/pl),0,255)
    rgb=a*core[...,None]+norm*(1-core[...,None])
    al*=np.clip((H-8-np.arange(H))/90,0,1)[:,None]   # łodyga wygasa u dołu
    ys,xs=np.nonzero(al>.02);box=[min(box[0],xs.min()),min(box[1],ys.min()),max(box[2],xs.max()),max(box[3],ys.max())]
    out.append(np.dstack([rgb,al*255]).round().astype('uint8'))
print('ramka',box)
cx=(box[0]+box[2])//2;w=max(box[2]-box[0],1)+40;x0=max(0,cx-w//2);y0=max(0,box[1]-20)
print('kadr',x0,y0,w,H-y0)
os.makedirs('wy',exist_ok=True);tot=0
for i,o in enumerate(out):
    im=Image.fromarray(o).crop((x0,y0,x0+w,H));p='wy/%02d.webp'%i;im.save(p,quality=82,method=6,alpha_quality=90);tot+=os.path.getsize(p)
print('klatek',len(out),'rozmiar',im.size,'razem kB',tot//1024)
s=Image.new('RGB',(5*260,2*330),(235,231,211))
for j,i in enumerate([0,8,16,24,32,40,48,56,66,74]):
    im=Image.open('wy/%02d.webp'%i);im.thumbnail((250,320));s.paste(im,(j%5*260+5,j//5*330+5),im)
s.save('wy-siatka.png')
d=Image.new('RGB',(2*im.width+30,im.height+10),(47,51,39))
for j,i in enumerate([20,74]):
    im=Image.open('wy/%02d.webp'%i);im.thumbnail((250,320));d.paste(im,(j*260+5,5),im)
d.save('wy-ciemne.png')
