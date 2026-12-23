"""Marynarka na portrecie: błękit -> kolor z palety strony. Działa lokalnie, twarz i reszta zdjęcia bez zmian.
Użycie: python -I portret_barwa.py zrodlo.jpg wynik  (obszar włosów dobrany do zdjęcia 652x980)"""
import numpy as np,cv2,sys
src,out=sys.argv[1:3]
I=cv2.imread(src).astype(np.float32)/255;H,W=I.shape[:2];k=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
box=lambda x,r:cv2.boxFilter(x,-1,(2*r+1,2*r+1));G=lambda x,s:cv2.GaussianBlur(x,(0,0),s)
def gf(I,p,r,eps):  # guided filter z kolorowym wzorcem
    mI=box(I,r);mp=box(p,r);cov=np.stack([box(I[...,c]*p,r)-mI[...,c]*mp for c in range(3)],-1)
    S=np.zeros((H,W,3,3),np.float32)
    for i in range(3):
        for j in range(3): S[...,i,j]=box(I[...,i]*I[...,j],r)-mI[...,i]*mI[...,j]
    a=np.linalg.solve(S+eps*np.eye(3,dtype=np.float32),cov[...,None])[...,0];b=mp-(a*mI).sum(-1)
    return (box(a,r)*I).sum(-1)+box(b,r)
Y,X=np.mgrid[0:H,0:W].astype(np.float32);yy=np.clip((Y-352)/14,0,1)
d=I[...,0]-I[...,2]  # niebieski minus czerwony
j=((d>.2)&(yy>.5)).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(j,8)
j=np.isin(l,[i for i in range(1,n) if s[i,4]>60]).astype(np.uint8)
dj=np.median(d[j>0]);print('niebieskosc marynarki',dj)
wl=np.zeros((H,W),np.float32);cv2.fillPoly(wl,[np.array([[222,392],[262,500],[205,640],[172,720],[95,775],[55,775],[78,640],[145,480]],np.int32)],1);wl=G(wl,4)
tlo=.10*(1-wl)-.16*wl                    # punkt "zero": ściana i bluzka są lekko niebieskie, włosy brązowe
ref=np.maximum(G(d*j,14)/np.maximum(G(j.astype(np.float32),14),1e-3),.22)
al=np.clip((d-tlo)/np.maximum(ref*.86-tlo,.05),0,1)
al*=G(cv2.dilate(j,k(11)).astype(np.float32),1.5)
al=np.clip((gf(I,al,4,2e-4)-.04)/.9,0,1)*yy
al=np.where(cv2.erode(j,k(7))>0,np.maximum(al,yy),al)
al=np.maximum(al,np.clip((d+.03)/.1,0,1)*np.clip(wl*1.6,0,1)*yy)  # prześwity materiału między pasmami włosów
# czysty kolor materiału pod brzegami
c=(al>.93).astype(np.float32)[...,None];J=G(I*c,5)/np.maximum(G(c[...,0],5),1e-3)[...,None];J2=G(I*c,18)/np.maximum(G(c[...,0],18),1e-3)[...,None]
J=np.where(G(c[...,0],5)[...,None]>.05,J,J2);t=np.clip((al-.85)/.12,0,1)[...,None];J=J*(1-t)+I*t
lab=cv2.cvtColor(np.clip(J,0,1).astype(np.float32),cv2.COLOR_BGR2Lab);L=lab[...,0];Lm=np.median(L[al>.97]);o=[]
for nz,(tl,ta,tb) in {'oliwka':(50,-5,13),'szalwia':(60,-6,13)}.items():
    r=L/Lm;nl=np.clip(tl*np.where(r>1,1+(r-1)*1.2,r**1.1),0,98).astype(np.float32);f=np.clip(nl/tl,.45,1.15)
    Jn=cv2.cvtColor(np.stack([nl,ta*f,tb*f],-1).astype(np.float32),cv2.COLOR_Lab2BGR)
    q=np.clip(I+al[...,None]*(Jn-J),0,1)
    # resztki błękitu tuż przy materiale do neutralnych
    z=G(cv2.dilate(j,k(9)).astype(np.float32),1.5)*yy;m=np.maximum(q[...,0]-np.maximum(q[...,2],q[...,1]),0);q[...,0]-=m*z*.9
    q[...,0]-=np.maximum(q[...,0]-q[...,1],0)*z                      # liliowe obwódki przy dłoniach i włosach
    db=np.maximum(q[...,0]-q[...,2],0)*(1-al)*yy*np.clip(1-(q[...,1]-q[...,2])*8,0,1);q[...,0]-=db*.45;q[...,2]+=db*.35  # niebieski odblask na ścianie i bluzce (kubek zostaje)
    o.append(q);cv2.imwrite(f'{out}-{nz}.png',(q*255).round().astype(np.uint8))
cv2.imwrite(out+'-siatka.png',(np.hstack([x[340:] for x in o])*255).astype(np.uint8));cv2.imwrite(out+'-al.png',(al*255).astype(np.uint8))
