# Kopiuje r2/w1, w2 i w3 do repo ODNOVAStudio (p/wlodarczyk-investment-wN), dokłada og:*, odświeża stronę prezentacji.
# Uruchamiać z katalogu r2: python -I narzedzia/publikuj.py
import os, shutil, re
from PIL import Image
REPO=os.path.expanduser('~/Documents/Claude Code/ODNOVAStudio/')
OPIS={'w3':('Włodarczyk Investment · Od marzeń do kluczy','Biuro nieruchomości w Tychach: sprzedaż, zakup i najem mieszkań, home staging, skany 3D.'),
      'w2':('Włodarczyk Investment · Najpierw rzut. Potem dom.','Biuro nieruchomości w Tychach: rzut, skan 3D i home staging dla każdej oferty.'),
      'w1':('Włodarczyk Investment · Twój następny adres','Biuro nieruchomości w Tychach: mieszkania na sprzedaż i wynajem, prowadzone osobiście od wyceny do kluczy.')}
for v in ['w1','w2','w3']:
    dst=REPO+f'p/wlodarczyk-investment-{v}'
    if os.path.isdir(dst): shutil.rmtree(dst)
    shutil.copytree(v,dst,ignore=shutil.ignore_patterns('*.png.tmp','og.png','_*'))
    p=dst+'/index.html'; s=open(p,encoding='utf-8').read()
    url=f'https://www.odnovastudio.com/p/wlodarczyk-investment-{v}/'; t,d=OPIS[v]
    og=(f'<meta property="og:type" content="website">\n<meta property="og:title" content="{t}">\n<meta property="og:description" content="{d}">\n'
        f'<meta property="og:url" content="{url}">\n<meta property="og:image" content="{url}og.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n')
    s=re.sub(r'<meta property="og:[^>]*>\n?','',s)
    s=s.replace('<meta name="robots" content="noindex,nofollow">','<meta name="robots" content="noindex,nofollow">\n'+og,1)
    open(p,'w',encoding='utf-8').write(s)
    pi=REPO+'p/wlodarczyk-investment-prezentacja/img/'
    im=Image.open(f'{v}/og.jpg'); w,h=im.size; nw=round(h*1.6); im.crop(((w-nw)//2,0,(w-nw)//2+nw,h)).resize((960,600),Image.LANCZOS).save(pi+f'{v}.webp',quality=82)
    Image.open(f'karty/qr-{v}.png').resize((290,290),Image.NEAREST).save(pi+f'qr-{v}.png')
    print(v,'->',dst)
