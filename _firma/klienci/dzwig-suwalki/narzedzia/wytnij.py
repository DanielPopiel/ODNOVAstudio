"""Wycina ładunki ze zdjęć (GrabCut po zgrubnym obrysie) -> PNG/WebP z alfą. Użycie: python wytnij.py <galeria> <wyjscie>"""
import sys,os,cv2,numpy as np
G,O=sys.argv[1:3];os.makedirs(O,exist_ok=True)
P={
 'domek':('26',1.5,[(313,96),(392,152),(388,262),(372,275),(222,275),(212,266),(218,147)],5,7),
 'glaz':('22',1.5152,[(610,162),(680,128),(760,106),(832,118),(884,160),(897,230),(893,330),(862,402),(820,432),(700,447),(620,447),(560,430),(500,392),(450,367),(435,350),(450,290),(490,240),(545,190)],8,16),
 'jacht':('32',1.5,[(292,298),(296,280),(332,262),(350,238),(332,226),(336,215),(400,205),(420,198),(500,190),(560,205),(600,222),(612,232),(690,232),(728,256),(727,275),(712,320),(640,342),(500,351),(400,350),(345,342),(343,312)],4,9),
 'silos':('19',2.5,[(301,22),(330,22),(336,45),(341,165),(349,238),(341,242),(334,205),(322,212),(316,212),(303,205),(302,242),(294,242),(295,165),(295,45)],4,9),
 'modul':('27',1.5,[(352,72),(764,103),(771,170),(766,187),(480,196),(352,186)],4,9),
}
for n,(f,s,p,inn,out) in P.items():
    im=cv2.imread(f'{G}/galeria-{f}.jpg');h,w=im.shape[:2]
    pts=np.int32([[x*s,y*s] for x,y in p]);m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[pts],1)
    k=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
    sure=cv2.erode(m,k(inn*2));may=cv2.dilate(m,k(out))
    x,y,ww,hh=cv2.boundingRect(pts);pad=60;X0,Y0,X1,Y1=max(0,x-pad),max(0,y-pad),min(w,x+ww+pad),min(h,y+hh+pad)
    g=np.where(sure>0,1,np.where(m>0,3,np.where(may>0,2,0))).astype(np.uint8)[Y0:Y1,X0:X1].copy()
    c=im[Y0:Y1,X0:X1];cv2.grabCut(c,g,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
    a=((g==1)|(g==3)).astype(np.uint8)
    N,L,st,_=cv2.connectedComponentsWithStats(a);a=(L==1+np.argmax(st[1:,4])).astype(np.uint8) if N>1 else a
    a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,k(4))
    S=2;c=cv2.resize(c,None,fx=S,fy=S,interpolation=cv2.INTER_LANCZOS4)
    al=cv2.GaussianBlur(cv2.resize(a*255,None,fx=S,fy=S,interpolation=cv2.INTER_CUBIC),(0,0),2.2).astype(float)
    al=np.clip((al-120)/90,0,1)
    b=cv2.GaussianBlur(c,(0,0),1.6);c=cv2.addWeighted(c,1.5,b,-.5,0)
    if n=='silos':   # niebo widoczne między nogami i w barierce
        q=cv2.cvtColor(c,cv2.COLOR_BGR2HSV);H=np.arange(c.shape[0])[:,None]-pad*2;H=H/(hh*2)
        blue=(q[...,0]>95)&(q[...,0]<130)&(q[...,1]>110)&((H<.075)|(H>.7))
        al*=1-cv2.GaussianBlur(blue.astype(np.float32),(0,0),1.2)
    ys,xs=np.where(al>.02);r=slice(ys.min(),ys.max()+1),slice(xs.min(),xs.max()+1)
    o=np.dstack([c,(al*255).astype(np.uint8)])[r]
    cv2.imwrite(f'{O}/{n}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,84]);print(n,o.shape,os.path.getsize(f'{O}/{n}.webp')//1024,'KB')
