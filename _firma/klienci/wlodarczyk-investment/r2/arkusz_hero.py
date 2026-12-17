# Arkusz kadrów hero: python -I narzedzia/arkusz_hero.py w2 d 6,20,... [crop]
import sys
from PIL import Image
v,t,ps=sys.argv[1],sys.argv[2],[int(x) for x in sys.argv[3].split(',')]
ims=[]
for p in ps:
    im=Image.open(f'zrzuty/{v}-{t}-{p:03d}.png').convert('RGB')
    if t=='d': im=im.crop((560,60,1440,860)).resize((440,400))
    else: im=im.resize((260,563))
    ims.append(im)
w,h=ims[0].size; n=4 if t=='d' else 6
S=Image.new('RGB',(w*n,h*((len(ims)+n-1)//n)),'#888')
for i,im in enumerate(ims): S.paste(im,((i%n)*w,(i//n)*h))
S.save(f'zrzuty/_{v}{t}.jpg',quality=80)
