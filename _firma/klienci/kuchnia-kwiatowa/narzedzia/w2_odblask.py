"""W2: usuwa niebieskie odbicia szyldów z szyby na zdjęciu kwiatomatu z bliska i zapisuje noc-b*.webp.
Użycie: python -I w2_odblask.py <zdjecie-z-bliska.jpg> <folder img>"""
import sys,cv2,numpy as np
from PIL import Image
b=cv2.imread(sys.argv[1]);f=b.astype(int)
mask=np.zeros(b.shape[:2],np.uint8)
for x0,y0,x1,y1 in [(1060,320,1480,470),(1060,340,1130,370),(735,85,785,135)]:
    r=f[y0:y1,x0:x1];m=((r[...,0]-r[...,2]>18)&(r[...,0]-r[...,1]>14)).astype(np.uint8)*255
    mask[y0:y1,x0:x1]|=m
mask=cv2.dilate(mask,np.ones((9,9),np.uint8))
o=cv2.inpaint(b,mask,7,cv2.INPAINT_TELEA)
im=Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGR2RGB))
im.save(sys.argv[2]+'/noc-b.webp',quality=78,method=6)
im.resize((1300,round(1537*1300/2048)),Image.LANCZOS).save(sys.argv[2]+'/noc-b-m.webp',quality=72,method=6)
print('zmienione piksele %',round(mask.mean()/2.55,2))
