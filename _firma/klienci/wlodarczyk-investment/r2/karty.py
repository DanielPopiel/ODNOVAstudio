# Karty QR 1000x1400 w paletach wariantów + gołe kody. Uruchamiać z katalogu r2: python -I narzedzia/karty.py
import io, os, segno
from PIL import Image, ImageDraw, ImageFont
F='narzedzia/fonty/'; os.makedirs('karty',exist_ok=True)
def font(n,s): return ImageFont.truetype(F+n,s)
def spaced(d,xy,t,f,fill,sp,anchor_center=True):
    w=sum(d.textlength(c,font=f) for c in t)+sp*(len(t)-1); x=xy[0]-w/2 if anchor_center else xy[0]
    for c in t: d.text((x,xy[1]),c,font=f,fill=fill); x+=d.textlength(c,font=f)+sp
def ctext(d,y,t,f,fill): d.text((500,y),t,font=f,fill=fill,anchor='mt')
V=[dict(v='w1',nazwa='W1 „Klucz”',bg='#0E1522',fg='#ECE6DC',ac='#F4A76A',mu='#B8B2A7',ln='#2A3346',qr='#0E1522',h='castoro.ttf',hi='castoro-i.ttf',b='onest-4.ttf',bb='onest-6.ttf'),
   dict(v='w2',nazwa='W2 „Rzut”',bg='#EEF0EC',fg='#1E2328',ac='#C23A2B',mu='#535B63',ln='#C9CEC8',qr='#1E2328',h='geo-4.ttf',hi='lit-i.ttf',b='geo-4.ttf',bb='geo-5.ttf'),
   dict(v='w3',nazwa='W3 „Adres”',bg='#F2ECE2',fg='#1C1517',ac='#6E1F25',mu='#6B6061',ln='#D9CFC1',qr='#1C1517',h='fd-6.ttf',hi='pet-i.ttf',b='fs-4.ttf',bb='fs-6.ttf')]
for c in V:
    url=f'https://www.odnovastudio.com/p/wlodarczyk-investment-{c["v"]}/'
    q=segno.make(url,error='h'); buf=io.BytesIO(); q.save(buf,kind='png',scale=14,border=2,dark=c['qr'],light='#ffffff'); buf.seek(0)
    code=Image.open(buf).convert('RGB'); code.save(f'karty/qr-{c["v"]}.png')
    im=Image.new('RGB',(1000,1400),c['bg']); d=ImageDraw.Draw(im)
    d.rectangle((36,36,963,1363),outline=c['ln'],width=2)
    if c['v']=='w1':
        lg=Image.open('w1/img/logo.png').convert('RGBA'); lg=lg.resize((340,round(lg.height*340/lg.width)),Image.LANCZOS); im.paste(lg,(330,96),lg); y=96+lg.height+34
    else:
        z=Image.open('w2/img/znak.png').convert('RGBA'); z=z.resize((40,80),Image.LANCZOS)
        f1=font(c['bb'],52); f2=font(c['b'],52); t1='Włodarczyk '; t2='Investment'
        w=d.textlength(t1,font=f1)+d.textlength(t2,font=f2)+60; x=500-w/2
        im.paste(z,(round(x),128),z); x+=60
        d.text((x,140),t1,font=f1,fill=c['fg']); d.text((x+d.textlength(t1,font=f1),140),t2,font=f2,fill=c['mu']); y=270
    ctext(d,y,'Makieta strony',font(c['h'],64),c['fg']); y+=100
    d.line((440,y,560,y),fill=c['ac'],width=3); y+=34
    ctext(d,y,c['nazwa'],font(c['hi'],56),c['ac']); y+=110
    s=520; cd=code.resize((s,s),Image.NEAREST); px=(1000-s)//2
    d.rounded_rectangle((px-28,y-28,px+s+28,y+s+28),radius=14,fill='#ffffff'); im.paste(cd,(px,y)); y+=s+70
    ctext(d,y,'Zeskanuj telefonem',font(c['bb'],34),c['fg']); y+=54
    ctext(d,y,f'odnovastudio.com/p/wlodarczyk-investment-{c["v"]}/',font(c['b'],25),c['mu'])
    d.line((440,1250,560,1250),fill=c['ln'],width=2)
    spaced(d,(500,1278),'ODNOVA STUDIO',font(c['bb'],24),c['mu'],6)
    im.convert('P',palette=Image.ADAPTIVE,colors=64).save(f'karty/karta-qr-wlodarczyk-{c["v"]}.png',optimize=True)
    print(c['v'],'ok')
