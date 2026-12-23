"""Zdjęcia z obecnej strony (repo podoclinic) -> lekkie WebP. Uruchamiać z katalogu repo ODNOVAStudio."""
import re,os,json
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageOps
S=os.path.expanduser('~/Documents/GitHub/podoclinic/');I=S+'assets/images/';O='p/podoclinic/img/'
def zapisz(src,dst,w,q=80):
    im=ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+dst,quality=q,method=5); return dst,im.size
def obrazy(p): 
    s=open(S+p,encoding='utf8').read(); return list(dict.fromkeys(re.findall(r'<img[^>]*src="assets/images/([^"]+)"',s)))
z=[(I+'dsc-42-2000x1331.jpeg','gabinet.webp',2000,80),(I+'dsc-42-2000x1331.jpeg','gabinet-m.webp',1000,76),
 (I+'dsc-43-2000x1331.jpeg','gabinet2.webp',1600,80),(I+'dsc-357-815x1225.jpeg','portret.webp',900,84),(I+'dsc-0130.jpg-815x1225.jpeg','cazki.webp',900,84),
 (I+'dsc-0230.jpg-815x542.jpeg','sterylizacja.webp',900,84),(I+'dsc-10-815x542.jpg','zabieg.webp',900,84),(I+'fb1.jpg-1256x1264.jpeg','natalia-frezarka.webp',1004,84)]
ef=[f for f in obrazy('page2.html') if 'logo' not in f]; ce=[f for f in obrazy('page5.html') if 'logo' not in f and 'dsc' not in f]
z+=[(I+f,'efekty/%02d.webp'%(i+1),720,76) for i,f in enumerate(ef)]+[(I+f,'cert/%02d.webp'%(i+1),900,78) for i,f in enumerate(ce)]
with ThreadPoolExecutor(6) as p: r=dict(p.map(lambda a:zapisz(*a),z))
json.dump(r,open('_firma/klienci/podoclinic/narzedzia/wymiary.json','w'),indent=0)
for i,f in enumerate(ef,1): print('E%02d'%i,f)
for i,f in enumerate(ce,1): print('C%02d'%i,f)
