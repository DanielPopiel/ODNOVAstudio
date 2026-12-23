"""Marynarka na portrecie: błękit -> szałwia, z oryginału z aparatu (DSC_0357.jpg). Działa lokalnie.
Każdy piksel rozkłada na: u * materiał + v * to, co przed/obok (włos, skóra, ściana) i podmienia tylko materiał.
Użycie: python -I portret_barwa.py DSC_0357.jpg wynik.png [L a b]"""
import sys,cv2,numpy as np
src,out=sys.argv[1:3];TL,TA,TB=[float(x) for x in sys.argv[3:6]] or (60,-6,13)
K=3.95334;X0,Y0=320,480;W,H=round(652*K),round(980*K)
I=cv2.imread(src)[Y0:Y0+H,X0:X0+W].astype(np.float32)/255;H,W=I.shape[:2]
el=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
def G(x,s):   # szybkie rozmycie (duże na pomniejszonym obrazie)
    f=max(1,int(s/4));h,w=x.shape[:2]
    if f==1: return cv2.GaussianBlur(x,(0,0),s)
    return cv2.resize(cv2.GaussianBlur(cv2.resize(x,(w//f,h//f),interpolation=cv2.INTER_AREA),(0,0),s/f),(w,h),interpolation=cv2.INTER_LINEAR)
def lokalny(m,ss):   # średni kolor pikseli z maski: najbliższe okolice, potem coraz dalsze
    m=m.astype(np.float32);r=np.zeros_like(I);z=np.zeros((H,W,1),np.float32)
    for s in ss:
        d=G(m,s)[...,None];c=G(I*m[...,None],s)/np.maximum(d,1e-4);w=np.clip(d/.06,0,1)*(1-z);r+=c*w;z+=w
    return r+c*(1-z)
S=cv2.GaussianBlur(I,(0,0),1.2);b,g,r=[S[...,i] for i in range(3)];mx=np.maximum(b,.06)
br,bg=(b-r)/mx,(b-g)/mx
Y=np.arange(H,dtype=np.float32)[:,None]/K;dol=Y>338
nieb=((br>.27)&(bg>.10)&dol).astype(np.uint8)
n,l,s,_=cv2.connectedComponentsWithStats(nieb,8);nieb=np.isin(l,np.nonzero(s[1:,4]>400)[0]+1).astype(np.uint8)
pewny=cv2.erode(nieb,el(5));
def pole(*w):
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[(np.array(w)*K).round().astype(np.int32)],1);return m
WLOSY=pole((225,385),(246,470),(243,508),(205,640),(172,730),(130,745),(95,785),(60,785),(78,640),(140,480))   # tu w prześwitach jest wyłącznie marynarka
RAMIE=pole((101,378),(93,380),(73,419),(38,482),(60,505),(101,505))   # jasny odblask na rękawie to też materiał
BLUZKA=pole((248,508),(300,520),(441,546),(446,600),(404,698),(300,694),(276,704),(250,692),(226,640),(226,572))
KUBEK=pole((303,712),(436,716),(431,775),(418,846),(384,853),(320,832),(303,770))
cieple=(br<-.18)&(BLUZKA==0);kubek=(bg<-.03)&(br>.05)
neutr=cv2.morphologyEx(((br>-.18)&(br<.12)&(bg<.07)&(WLOSY==0)&(RAMIE==0)).astype(np.uint8),cv2.MORPH_OPEN,el(21))   # tylko duże płaszczyzny: ściana, bluzka (nie prześwity we włosach)
obcy=(cv2.erode((cieple|kubek).astype(np.uint8),el(3))|cv2.erode(neutr,el(5)))
zasieg=cv2.dilate(nieb,el(121))|WLOSY
J=lokalny(pewny,(10,30,90));F=lokalny(obcy,(4,12,40,120));Fb=lokalny(cv2.erode(neutr,el(5))*BLUZKA,(8,30,120));B_=cv2.GaussianBlur(BLUZKA.astype(np.float32),(0,0),6)[...,None];F=F*(1-B_)+Fb*B_
# I = u*J + v*F (najmniejsze kwadraty, u,v >= 0)
d=lambda p,q:(p*q).sum(-1)
JJ,FF,JF,IJ,IF=d(J,J),d(F,F),d(J,F),d(I,J),d(I,F);det=np.maximum(JJ*FF-JF*JF,1e-5)
u=(IJ*FF-IF*JF)/det;v=(IF*JJ-IJ*JF)/det
u,v=np.where(v<0,IJ/np.maximum(JJ,1e-5),u),np.where(u<0,IF/np.maximum(FF,1e-5),v);u=np.maximum(u,0);v=np.maximum(v,0)
wn=cv2.GaussianBlur(cv2.erode(nieb,el(17)).astype(np.float32),(0,0),3)   # głęboko w materiale: tylko materiał
u=u*(1-wn)+IJ/np.maximum(JJ,1e-5)*wn;v=v*(1-wn)
rs=I-u[...,None]*J-v[...,None]*F
# nowy kolor materiału: ta sama jasność względna, odcień z palety
LJ=cv2.cvtColor(np.clip(J,0,1),cv2.COLOR_BGR2Lab)[...,0];Lm=np.median(LJ[pewny>0]);q=LJ/Lm
nl=np.clip(TL*np.where(q>1,1+(q-1)*1.15,q**1.08),0,96);f=np.clip(nl/TL,.4,1.12)
Jn=cv2.cvtColor(np.stack([nl,TA*f,TB*f],-1).astype(np.float32),cv2.COLOR_Lab2BGR)
cz=u/np.maximum(u+v,1e-3);b_=B_[...,0]
a=np.clip((cz-.04-.16*b_)/(.12+.23*b_),0,1)*cv2.GaussianBlur(zasieg.astype(np.float32),(0,0),4)*np.clip((Y-338)/6,0,1)
ra=G(pole((0,520),(70,395),(92,372),(98,372),(98,400),(60,460),(0,600)).astype(np.float32),8);a=a*(1-ra)+G(np.nan_to_num(a),5)*ra;u=u*(1-ra)+G(u,5)*ra;v=v*(1-ra)+G(v,5)*ra   # nieostra krawędź ramienia
cz=(u/np.maximum(u+v,1e-3))[...,None];kol=lambda x:x/np.maximum(x.mean(-1,keepdims=True),.03)
nowy=u[...,None]*Jn+v[...,None]*F+rs.mean(-1,keepdims=True)*(cz*kol(Jn)+(1-cz)*np.clip(kol(F),0,2))   # drobne różnice jasności w kolorze tego, na czym leżą
a=np.nan_to_num(a)*(1-cv2.GaussianBlur(KUBEK.astype(np.float32),(0,0),1.5));nowy=np.nan_to_num(nowy);o=I*(1-a[...,None])+nowy*a[...,None]
# niebieski odblask marynarki na ścianie i bluzce -> neutralny (skóra, włosy i kubek zostają)
m=o.mean(-1);sat=(o.max(-1)-o.min(-1))/np.maximum(o.max(-1),.05);nb=np.clip((o[...,0]-o[...,2]),0,1)*np.clip(1-a*u*1.5,0,1)*np.clip((.3-sat)/.1,0,1)*np.clip((o[...,0]-o[...,1]+.01)/.02,0,1)*np.clip((Y-338)/40,0,1)*(1-KUBEK)
o[...,0]-=nb*.55;o[...,2]+=nb*.3
fi=np.maximum(np.minimum(o[...,0],o[...,2])-o[...,1],0)*cv2.GaussianBlur(cv2.dilate(nieb,el(41)).astype(np.float32),(0,0),4)*(1-BLUZKA);o[...,0]-=fi   # fioletowe obwódki przy dłoniach
kr=cv2.GaussianBlur(cv2.dilate(KUBEK,el(17)).astype(np.float32),(0,0),1.5)*np.clip((G(bg,2)+.12)/.05,0,1)*np.clip((br-.02)/.05,0,1)*(1-a);o[...,0]-=np.clip(o[...,0]-o[...,1]*.88,0,.3)*kr;o[...,2]+=.02*kr   # błękitne odbicie marynarki w kubku
# szałwia i włosy mają zawsze mniej błękitu niż zieleni: resztki fioletu w pasmach i przy dłoniach
wz=G(WLOSY.astype(np.float32),5)*(1-BLUZKA);o[...,0]-=np.maximum(o[...,0]-.83*o[...,1],0)*wz
br_=G(cv2.dilate(nieb,el(33)).astype(np.float32),2)*np.clip((F[...,2]/np.maximum(F[...,0],.02)-1.2)/.15,0,1)*(1-B_[...,0]);o[...,0]-=np.maximum(o[...,0]-.88*o[...,1],0)*br_
kk=G(cv2.dilate(KUBEK,el(29)).astype(np.float32),2)*(1-B_[...,0])*(np.arange(W)/K>418)*(o[...,1]>=o[...,2]);o[...,0]-=np.maximum(o[...,0]-.9*o[...,1],0)*kk
o=np.clip(o,0,1);cv2.imwrite(out,(o*255).round().astype(np.uint8))
