"""Film rośliny na jasnym tle -> klatki WebP z tłem wyrównanym dokładnie do koloru strony (#ebe7d3). Uruchamiać w folderze z k/*.png."""
import numpy as np,glob,os,cv2
from PIL import Image
T=np.array([235,231,211],np.float32);fs=sorted(glob.glob('k/*.png'))[:60];H,W=720,1280
X,Y=np.meshgrid(np.arange(W)/W,np.arange(H)/H);P=np.stack([np.ones_like(X),X,Y,X*X,Y*Y,X*Y,X**3,Y**3,X*X*Y,X*Y*Y],-1).astype(np.float32)
bok=np.abs(X-.5)>.36;k=np.ones((3,3),np.uint8);tot=0
def fit(a,m):
    ys,xs=np.nonzero(m);s=slice(None,None,23);A=P[ys[s],xs[s]]
    return np.stack([P@np.linalg.lstsq(A,a[ys[s],xs[s],c],rcond=None)[0] for c in range(3)],-1)
for i,f in enumerate(fs):
    a=np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    pl=fit(a,bok);d=cv2.GaussianBlur(np.abs(a-pl).max(-1),(0,0),1.2)
    m=(d>13).astype(np.uint8);pl=fit(a,cv2.dilate(m,k,iterations=22)==0)
    d=cv2.GaussianBlur(np.abs(a-pl).max(-1),(0,0),1.0);m=(d>11).astype(np.uint8)
    o=a*T/np.maximum(pl,1)
    w=cv2.GaussianBlur(cv2.dilate(m,k,iterations=5).astype(np.float32),(0,0),5)[...,None]
    o=T+(o-T)*np.clip(w*1.6,0,1)
    p='wy/%02d.webp'%i;Image.fromarray(np.clip(o,0,255).round().astype('uint8')).save(p,quality=80,method=6);tot+=os.path.getsize(p)
print('klatek',len(fs),'razem kB',tot//1024)
s=Image.new('RGB',(5*324,2*184),(235,231,211))
for j,i in enumerate(np.linspace(0,len(fs)-1,10).round().astype(int)):
    im=Image.open('wy/%02d.webp'%i).convert('RGB');im.thumbnail((320,180));s.paste(im,(j%5*324+2,j//5*184+2))
s.save('wy-siatka.png');b=np.asarray(Image.open('wy/59.webp').convert('RGB'));print('rogi',b[5,5],b[5,-5],b[400,40],b[700,1200])
