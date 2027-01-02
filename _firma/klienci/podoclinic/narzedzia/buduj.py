"""Buduje warianty w1–w6 strony PodoClinic. Z katalogu repo ODNOVAStudio:
  python -X utf8 _firma/klienci/podoclinic/narzedzia/buduj.py                 -> p/podoclinic-w1..w6 (makiety, noindex)
  python -X utf8 _firma/klienci/podoclinic/narzedzia/buduj.py --wdrozenie w2 KATALOG -> gotowa strona pod domenę klientki
Treść: tresc.py. Wygląd i ruch: zrodla/."""
import json,re,sys,shutil
from html import escape as e
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from tresc import *
from stopy8 import rycina_lekka
T=Path(__file__).parent; Z=T/'zrodla'; WYM=json.loads((T/'wymiary.json').read_text())
DOM='https://www.podoclinicsuwalki.pl/'
NAV=[('zabiegi','Zabiegi'),('cennik','Cennik'),('o-mnie','O mnie'),('faq','Pytania'),('kontakt','Kontakt')]
W={
 'w1':dict(n='Pod lupą',font='family=Bona+Nova:wght@400;700&family=Reddit+Sans:wght@400;500;600',kolor='#fbf9fb',h1=['Twój podolog','w Suwałkach.','Patrzę z bliska.'],
   nav=[('co-dolega','Co Ci dolega'),('cennik','Cennik'),('o-mnie','O mnie'),('faq','Pytania'),('kontakt','Kontakt')]),
 'w2':dict(n='Mapa stopy',font='family=Afacad+Flux:wght@300;400;500;600;700',kolor='#10181b',h1=['Podolog w Suwałkach.','Wskaż, gdzie boli.'],
   nav=[('mapa','Mapa stopy'),('cennik','Cennik'),('o-mnie','O mnie'),('faq','Pytania'),('kontakt','Kontakt')]),
 'w3':dict(n='Brzeg',font='family=Livvic:wght@400;500;600;700',kolor='#0f5257',h1=['Podolog w Suwałkach.','Stopy niosą Cię','całe życie.'],
   nav=[('zabiegi','Zabiegi'),('cennik','Policz koszt'),('o-mnie','O mnie'),('faq','Pytania'),('kontakt','Kontakt')]),
 'w4':dict(n='Cisza',font='family=Fahkwang:wght@300;400;500',kolor='#ffffff',h1=['Podolog w\u00a0Suwałkach'],nav=NAV),
 'w5':dict(n='Przy boku',font='family=Taviraj:wght@400;500&family=Proza+Libre:wght@400;500;600',kolor='#676c58',h1=['Podolog','w Suwałkach.','Spokojnie, dokładnie.'],nav=NAV),
 'w7':dict(n='Dobre ręce',font='family=Gilda+Display&family=Instrument+Sans:wght@400;500;600',kolor='#ecedea',h1=['Podolog w Suwałkach.','Stopy w dobrych rękach.'],nav=[('zabiegi','Zabiegi'),('cennik','Cennik'),('o-mnie','O mnie'),('galeria','Galeria'),('opinie','Opinie'),('faq','Pytania'),('kontakt','Kontakt')]),
 'w8':dict(n='Głębia',font='family=Host+Grotesk:wght@300;400;500;600',kolor='#ebe7d3',h1=['Podolog','w Suwałkach'],nav=[('zabiegi','Zabiegi'),('cennik','Cennik'),('o-mnie','O mnie'),('galeria','Galeria'),('opinie','Opinie'),('kontakt','Kontakt')]),
 'w6':dict(n='Kamienie',font='family=Marmelad&family=Ancizar+Sans:wght@400;500;600',kolor='#edefeb',h1=['Podolog','w Suwałkach'],nav=NAV),
}
OPIS='Gabinet podologiczny w Suwałkach: wrastające paznokcie, odciski, modzele, pękające pięty, brodawki, grzybica paznokci. Cennik i opinie. Tel. 606 457 876.'
STRZ='<svg class="strz" viewBox="0 0 24 12" aria-hidden="true"><path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
FON='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>'

class S:  # kontekst strony
    def __init__(s,v,R,wdr): s.v,s.R,s.wdr=v,R,wdr; s.I=R+('img/' if wdr else '../podoclinic/img/'); s.home=R or './'
def img(s,plik,alt,cls='',lazy=True,sizes=''):
    w,h=WYM[plik]; return f'<img src="{s.I}{plik}" alt="{e(alt)}" width="{w}" height="{h}"'+(f' class="{cls}"' if cls else '')+(' loading="lazy" decoding="async"' if lazy else ' fetchpriority="high"')+'>'
def pozycje(z): return [(n,c) for _,p in CENNIK for n,c,_ in p if any(n.startswith(x) for x in z['ceny'])]
def zurl(s,z): return f'{s.R}zabiegi/{z["slug"]}/'

def schema(s,typ,z=None):
    biz={'@type':'MedicalBusiness','@id':DOM+'#gabinet','name':'PodoClinic, gabinet podologiczny Natalia Złotorzyńska','url':DOM,'telephone':TEL_L,'email':MAIL,'image':DOM+'img/gabinet.webp','medicalSpecialty':'https://schema.org/Podiatric','priceRange':'50–400 zł','paymentAccepted':'karta, BLIK, gotówka','currenciesAccepted':'PLN',
     'address':{'@type':'PostalAddress','streetAddress':'Władysława Łokietka 51','postalCode':'16-400','addressLocality':'Suwałki','addressRegion':'podlaskie','addressCountry':'PL'},'geo':{'@type':'GeoCoordinates','latitude':54.10123,'longitude':22.89560},'areaServed':'Suwałki i okolice','hasMap':MAPA,'sameAs':[FB,IG],
     'founder':{'@type':'Person','name':'Natalia Złotorzyńska','jobTitle':'Podolog, kosmetolog','alumniOf':'Uniwersytet Medyczny w Białymstoku'}}
    g=[]
    if typ=='home':
        biz['hasOfferCatalog']={'@type':'OfferCatalog','name':'Cennik','itemListElement':[{'@type':'OfferCatalog','name':k,'itemListElement':[{'@type':'Offer','itemOffered':{'@type':'Service','name':n},'priceSpecification':{'@type':'PriceSpecification','priceCurrency':'PLN',('minPrice' if c.startswith('od') else 'price'):int(''.join(x for x in c if x.isdigit()))}} for n,c,_ in p if not c.startswith('+')]} for k,p in CENNIK]}
        g=[biz,{'@type':'FAQPage','mainEntity':[{'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}} for q,a in FAQ]}]
    else:
        nm={'zabieg':z and z['nazwa'],'o-mnie':'O mnie','efekty':'Efekty zabiegów'}[typ]
        g=[{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'PodoClinic','item':DOM},{'@type':'ListItem','position':2,'name':nm}]}]
        if z: g.append({'@type':'MedicalProcedure','name':z['nazwa'],'description':z['co'],'howPerformed':'; '.join(z['kroki']),'provider':{'@id':DOM+'#gabinet'}} if 0 else {'@type':'Service','name':z['nazwa'],'description':z['co'],'areaServed':'Suwałki','provider':biz})
    return '<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org','@graph':g},ensure_ascii=False)+'</script>'

def menu(s,nav):
    ef=f'{nav}<a href="{s.R}efekty/">Efekty zabiegów</a>'
    if s.v not in ('w7','w8'): return f'<details class="mnav"><summary>Menu</summary><nav aria-label="Menu mobilne">{ef}<a href="tel:{TEL_L}">Zadzwoń: {TEL}</a></nav></details>'
    return f'<details class="mnav pan"><summary><span class="mo">Menu</span><span class="mz">Zamknij</span></summary><nav aria-label="Menu"><div class="mn-l">{ef}</div><div class="mn-d"><a href="tel:{TEL_L}">{FON}{TEL}</a><p>{ADRES}</p></div></nav></details>'
TLA={}
def tla(s,h):  # maleńki rozmyty podgląd pod każdym zdjęciem: widać go od razu, zanim zdjęcie się pobierze
    from PIL import Image; import base64,io
    def f(m):
        p=m[1]
        if p not in TLA:
            i=Image.open('p/podoclinic/img/'+p); TLA[p]=''
            if i.mode=='RGB':
                i.thumbnail((14,14)); b=io.BytesIO(); i.save(b,'WEBP',quality=35,method=6); TLA[p]=base64.b64encode(b.getvalue()).decode()
        return f'<img style="background:url(data:image/webp;base64,{TLA[p]}) 50%/cover"{m[0][4:]}' if TLA[p] else m[0]
    return re.sub(r'<img(?=[^>]*loading="lazy")[^>]*? src="'+re.escape(s.I)+r'([^"]+\.webp)"[^>]*>',f,h)
def strona(s,sciezka,title,desc,cialo,sch,klasa=''):
    v=W[s.v]; R=s.R
    nav=''.join(f'<a href="{s.home if klasa else ""}#{i}">{t}</a>' for i,t in v['nav'])
    og=(DOM+'img/' if s.wdr else 'https://www.odnovastudio.com/p/podoclinic/img/')+f'og-{s.v}.jpg'
    url=(DOM if s.wdr else f'https://www.odnovastudio.com/p/podoclinic-{s.v}/')+sciezka
    rob=f'<link rel="canonical" href="{url}">' if s.wdr else '<meta name="robots" content="noindex,nofollow">'
    hero=f'<script src="{R}hero.js" defer></script>' if not klasa else ''
    return f'''<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title><meta name="description" content="{e(desc)}">{rob}
<meta property="og:type" content="website"><meta property="og:locale" content="pl_PL"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{og}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="{v['kolor']}"><link rel="icon" href="{s.I}favicon.png">
<script>document.documentElement.classList.add('js')</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{v['font']}&display=swap">
<link rel="stylesheet" href="{R}style.css">{sch}</head>
<body class="{s.v} {klasa or 'glowna'}"><a class="skip" href="#tresc">Przejdź do treści</a>
<header class="hdr"><a class="logo" href="{s.home}" aria-label="PodoClinic, strona główna"><img src="{s.I}logo-{'jasne' if s.v in ('w2','w3','w5') else 'ciemne'}.webp" alt="PodoClinic, gabinet podologiczny" width="522" height="163"></a>
<nav class="nav" aria-label="Menu">{nav}</nav><a class="htel" href="tel:{TEL_L}">{TEL}</a><a class="btn hbtn" href="{s.home if klasa else ''}#kontakt">Umów wizytę</a>
{menu(s,nav)}</header>
<main id="tresc">{cialo}</main>
<footer class="ftr"><div class="wrap"><div class="ftr-a"><img src="{s.I}logo-{"ciemne" if s.v in ("w4","w7") else "jasne"}.webp" alt="PodoClinic" width="522" height="163" loading="lazy"><p>{ADRES}<br><a href="tel:{TEL_L}">{TEL}</a><br><a href="mailto:{MAIL}">{MAIL}</a></p></div>
<nav aria-label="Zabiegi"><b>Zabiegi</b>{''.join(f'<a href="{zurl(s,z)}">{z["nazwa"]}</a>' for z in ZABIEGI)}</nav>
<nav aria-label="Gabinet"><b>Gabinet</b><a href="{R}o-mnie/">O mnie i certyfikaty</a><a href="{s.home}#cennik">Cennik</a><a href="{R}efekty/">Efekty zabiegów</a><a href="{FB}" rel="noopener" target="_blank">Facebook</a><a href="{IG}" rel="noopener" target="_blank">Instagram</a></nav></div>
<p class="wrap cop">© Natalia Złotorzyńska, PodoClinic Suwałki</p></footer>
<div class="mbar"><a href="tel:{TEL_L}">{FON}Zadzwoń</a><a href="{s.home if klasa else ''}#kontakt">Umów wizytę</a></div>
<dialog class="lb" aria-label="Powiększone zdjęcie"><button type="button" aria-label="Zamknij">Zamknij</button><img alt=""><p></p></dialog>
<script src="{R}app.js" defer></script>{hero}</body></html>'''

# ---------- wspólne klocki ----------
def h1(v,linie): return '<h1>'+' '.join(f'<span>{x}</span>' for x in linie)+'</h1>'
def cta(): return f'<div class="cta"><a class="btn" href="tel:{TEL_L}">{FON}{TEL}</a><a class="lnk" href="#kontakt">Napisz na WhatsApp {STRZ}</a></div>'
def faq(ile=None,wyb=None):
    f=[FAQ[i] for i in wyb] if wyb else FAQ
    return '<div class="faq">'+''.join(f'<details{" open" if i==0 else ""}><summary><h3>{q}</h3></summary><p>{a}</p></details>' for i,(q,a) in enumerate(f))+'</div>'
def opis(o): return ''.join(f'<p>{x}</p>' for x in o.split('\n')) if o else ''
def certy(s): return '<ul class="certy">'+''.join(f'<li><button type="button" data-lb="{s.I}cert/{i:02d}.webp" data-pod="{e(n)}, {d}">{img(s,f"cert/{i:02d}.webp","Certyfikat: "+n)}<span>{n}</span><small>{d}</small></button></li>' for i,(n,d) in enumerate(CERT,1))+'</ul>'
def kontakt(s,tyt,lead):
    op=''.join(f'<option>{z["problem"]}</option>' for z in ZABIEGI)
    return f'''<section id="kontakt" class="kon"><div class="wrap kon-g"><div><h2>{tyt}</h2><p class="lead">{lead}</p>
<dl class="dane"><div><dt>Telefon</dt><dd><a href="tel:{TEL_L}">{TEL}</a></dd></div><div><dt>WhatsApp</dt><dd><a href="https://wa.me/{TEL_L[1:]}">+48 {TEL}</a></dd></div><div><dt>E-mail</dt><dd><a href="mailto:{MAIL}">{MAIL}</a></dd></div><div><dt>Adres</dt><dd><a href="{MAPA}" target="_blank" rel="noopener">{ADRES.replace("16-400 Suwałki","<span class=nw>16-400 Suwałki</span>")}</a></dd></div></dl></div>
<form class="wa" data-tel="{TEL_L[1:]}"><h3>Napisz, co się dzieje</h3><label>Problem<select name="p"><option value="">Wybierz lub zostaw puste</option>{op}<option>Wymaz mykologiczny</option><option>Coś innego / nie wiem</option></select></label>
<label>Kiedy Ci pasuje?<input name="k" type="text" placeholder="np. wtorek po 15" autocomplete="off"></label><button class="btn" type="submit">Otwórz WhatsApp z tą wiadomością</button><small>Wiadomość wysyłasz dopiero w WhatsAppie. Strona niczego nie zapisuje.</small></form></div>
<div class="wrap doj"><div><h3>Jak dojechać?</h3><p>{DOJAZD}</p><p><a class="lnk" href="{MAPA}" target="_blank" rel="noopener">Otwórz trasę w Mapach Google {STRZ}</a></p></div>{mapa(s)}</div></section>'''
def atuty(a): return '<dl class="atuty">'+''.join(f'<div><dt>{t}</dt><dd>{o}</dd></div>' for t,o in (ATUTY[i] for i in a))+'</dl>'
def zr(s,p,sz,alt,sufy=('-m','')):
    w,h=WYM[p+'.webp'];return f'<img src="{s.I}{p}{sufy[0]}.webp" srcset="'+', '.join(f'{s.I}{p}{x}.webp {WYM[p+x+".webp"][0]}w' for x in sufy)+f'" sizes="{sz}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
def zdj(s,n,alt,szer): return f'<button type="button" data-lb="{s.I}{s.v}/galeria-{n}.webp" data-pod="{alt}">'+zr(s,f'{s.v}/galeria-{n}',szer,alt,('-s','-m',''))+'</button>'
def pion(n): return WYM[f'galeria/{n}.webp'][1]>WYM[f'galeria/{n}.webp'][0]
def przedpo(s): return '<ul class="pp">'+''.join(f'<li><button type="button" data-lb="{s.I}efekty/{i:02d}.webp" data-pod="{t}: przed zabiegiem i po zabiegu">{img(s,f"efekty/{i:02d}.webp",f"{t} przed zabiegiem i po zabiegu w gabinecie PodoClinic")}</button></li>' for i,t in PRZEDPO)+'</ul>'
GWIAZDKI='<span class="gw" role="img" aria-label="5 na 5 gwiazdek">'+'<svg viewBox="0 0 20 19" aria-hidden="true"><path fill="currentColor" d="M10 0l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L10 15.2l-6.1 3.4 1.4-6.8L.2 7.1l6.9-.8z"/></svg>'*5+'</span>'
def cytat(o,kl=''): return f'<figure class="cyt{kl}"><blockquote><p>{o[1]}</p></blockquote><figcaption>{o[0]}</figcaption></figure>'
def wszystkie(): return f'<a class="lnk" href="{MAPA}" target="_blank" rel="noopener">Wszystkie opinie w Google {STRZ}</a>'
def mapa(s):
    if s.v not in ('w7','w8'): return f'<div class="mapa" data-src="{MAPA_EMBED}"><button type="button" class="btn">Pokaż mapę</button><small>Mapa ładuje się z Google po kliknięciu.</small></div>'
    return f'<div class="mp"><div class="mapa rys">{img(s,f"mapa-{s.v}.webp","Mapka okolic gabinetu: ulica Łokietka w Suwałkach, między Filipowską, Jagiełły i Bakałarzewską")}<a class="mpin" href="{MAPA}" target="_blank" rel="noopener"><span>PodoClinic</span></a></div><div class="mp-p"><div role="group" aria-label="Widok mapy"><button type="button" aria-pressed="true" data-m="">Plan</button><button type="button" aria-pressed="false" data-m="{MAPA_EMBED}">Mapa Google</button><button type="button" aria-pressed="false" data-m="{MAPA_EMBED.replace("z=15","z=18")}&amp;t=h">Satelita</button></div><small>Dane planu: © autorzy OpenStreetMap</small></div></div>'
def efekty_zaj(s): return f'<a class="lnk" href="{s.R}efekty/">Zobacz {sum(len(l) for _,l in EFEKTY)} zdjęć przed i po {STRZ}</a>'

# ---------- W1 „Pod lupą” ----------
def w1(s):
    li=''.join(f'<li{" class=on" if i==0 else ""}><h3><button type="button" aria-expanded="{"true" if i==0 else "false"}">{z["problem"]}</button></h3><div class="pan"><b>{z["nazwa"]}</b><p>{z["cel"]}</p><span class="cena">{z["od"]}</span><a class="lnk" href="{zurl(s,z)}">Jak wygląda wizyta {STRZ}</a></div></li>' for i,z in enumerate([ZABIEGI[i] for i in (5,3,0,1,2,4,6,7)]))
    cen=''.join(f'<section class="ck"><h3>{k}</h3><div>'+''.join(f'<div class="cp"><div><h4>{n}</h4>{opis(o)}</div><b>{c}</b></div>' for n,c,o in p)+'</div></section>' for k,p in CENNIK)
    return f'''<section class="hero" id="hero"><img class="foto" src="{s.I}gabinet.webp" srcset="{s.I}gabinet-m.webp 1000w, {s.I}gabinet.webp 2000w" sizes="(max-width:820px) 190vw, 100vw" alt="Podolog Natalia Złotorzyńska ogląda stopę pacjenta pod lampą z lupą w gabinecie PodoClinic w Suwałkach" width="2000" height="1331" fetchpriority="high">
<div class="hero-t wrap">{h1('w1',W['w1']['h1'])}<p>{HASLO}</p>{cta()}</div><canvas id="lupa" aria-hidden="true"></canvas></section>
<section id="co-dolega" class="dol"><div class="wrap"><h2>Co Ci dolega?</h2><div class="dol-g"><ul class="lista">{li}</ul><div class="szklo" aria-hidden="true"></div></div></div></section>
<section id="o-mnie" class="om"><div class="wrap om-g"><figure>{img(s,'portret-2.webp','Natalia Złotorzyńska, podolog i kosmetolog, z zielonym kubkiem w dłoniach')}</figure><div><h2>Kilka słów o mnie</h2>{''.join(f'<p>{x}</p>' for x in BIO)}<a class="lnk" href="{s.R}o-mnie/">Moja droga i 15 certyfikatów {STRZ}</a></div></div></section>
<section id="cennik" class="cen"><div class="wrap"><h2>Cennik</h2>{cen}</div></section>
<section class="ster"><div class="wrap ster-g"><div><h2>Czysto, spokojnie, po kolei</h2>{atuty([4,2,3,0,1,6])}</div><figure>{img(s,'sterylizacja.webp','Narzędzia podologiczne wkładane do autoklawu w gabinecie PodoClinic')}</figure></div></section>
<section class="mob"><div class="wrap mob-g">{img(s,'zabieg.webp','Podolog w różowych rękawiczkach nakłada preparat na paznokieć stopy')}<div><h2>Mobilna wizyta</h2><p class="lead">{ATUTY[5][1]}</p><a class="lnk" href="#kontakt">Zapytaj o dojazd {STRZ}</a></div></div></section>
<section id="faq" class="pyt"><div class="wrap pyt-g"><div><h2>Najczęściej zadawane pytania</h2><p>{efekty_zaj(s)}</p></div>{faq()}</div></section>
{kontakt(s,'Umów wizytę','Zadzwoń albo ułóż wiadomość w kilku kliknięciach. Skierowanie nie jest potrzebne.')}'''

# ---------- W2 „Mapa stopy” ----------
STREFY=[('paznokcie','Palce i paznokcie','Wrastanie, zgrubienie, przebarwienie, uraz.'),('srodstopie','Śródstopie i podeszwa','Tu stopa przyjmuje nacisk, więc tu powstają odciski, modzele i zrogowacenia. Tu lubią też siadać brodawki.'),('pieta','Pięta','Sucha, zgrubiała skóra pęka. Zabieg rozszerzony obejmuje pękające pięty i dobór dalszej pielęgnacji.')]
def w2(s):
    def st(k,n,o):
        return f'<section class="krok" data-strefa="{k}" id="strefa-{k}"><div><h2>{n}</h2><p>{o}</p><ul class="zlista">'+''.join(f'<li><a href="{zurl(s,z)}"><span>{z["problem"]}<small>{z["nazwa"]}</small></span><b>{z["od"]}</b></a></li>' for z in ZABIEGI if z['strefa']==k)+'</ul></div></section>'
    cen=''.join(f'<tbody data-k="{i}"><tr class="kat"><th colspan="2" scope="colgroup">{k}</th></tr>'+''.join(f'<tr><td><h3>{n}</h3>{opis(o)}</td><td>{c}</td></tr>' for n,c,o in p)+'</tbody>' for i,(k,p) in enumerate(CENNIK))
    return f'''<div class="scena" id="mapa"><div class="scena-t" aria-hidden="true"><canvas id="piny"></canvas></div>
<section class="krok k0" data-strefa=""><div>{h1('w2',W['w2']['h1'])}<p>{HASLO}</p><div class="strefy" role="group" aria-label="Wybierz miejsce na stopie">{''.join(f'<a href="#strefa-{k}">{n}</a>' for k,n,_ in STREFY)}</div>{cta()}</div></section>
{''.join(st(*x) for x in STREFY)}</div>
<section id="cennik" class="cen"><div class="wrap"><div class="cen-h"><h2>Cennik</h2><label>Szukaj w cenniku<input type="search" id="szukaj" placeholder="np. odcisk, klamra, brodawka" autocomplete="off"></label></div>
<div class="kats" role="group" aria-label="Kategorie">{'<button type="button" aria-pressed="true" data-k="">Wszystko</button>'+''.join(f'<button type="button" aria-pressed="false" data-k="{i}">{k}</button>' for i,(k,_) in enumerate(CENNIK))}</div>
<table>{cen}</table><p class="brak" hidden>Nie ma takiej pozycji. Zadzwoń: <a href="tel:{TEL_L}">{TEL}</a>.</p></div></section>
<section id="o-mnie" class="om"><div class="om-g"><figure>{img(s,'cazki.webp','Natalia Złotorzyńska patrzy przez cążki podologiczne trzymane w różowej rękawiczce')}</figure><div class="om-t"><h2>Kilka słów o mnie</h2>{''.join(f'<p>{x}</p>' for x in BIO)}<a class="lnk" href="{s.R}o-mnie/">Pełna historia {STRZ}</a></div></div></section>
<section class="tas"><div class="wrap"><h2>15 certyfikatów i zaświadczeń</h2></div><div class="tas-o" tabindex="0" role="region" aria-label="Certyfikaty, przewijaj w bok">{certy(s)}</div></section>
<section class="gab"><div class="wrap"><h2>Jak pracuję</h2>{atuty(range(7))}<figure>{img(s,'gabinet2.webp','Zabieg podologiczny pod lampą z lupą, gabinet PodoClinic Suwałki')}</figure></div></section>
<section id="faq" class="pyt"><div class="wrap"><h2>Najczęściej zadawane pytania</h2>{faq()}<p>{efekty_zaj(s)}</p></div></section>
{kontakt(s,'Umów wizytę','Powiedz, gdzie boli. Resztę ustalimy na miejscu.')}'''

# ---------- W3 „Brzeg” ----------
def w3(s):
    kar=''.join(f'<li><a href="{zurl(s,z)}"><h3>{z["nazwa"]}</h3><p>{z["dla"]}</p><span>{z["od"]} {STRZ}</span></a></li>' for z in [ZABIEGI[i] for i in (5,3,0,1,2,4,6,7)])
    def poz(i,j,n,c,o):
        k=int(''.join(x for x in c if x.isdigit())); m=c.startswith('+')
        return f'<label class="lp"><input type="checkbox" value="{0 if m else k}"{" data-od" if c.startswith("od") else ""}{" data-mob" if m else ""}{" data-kons" if n.startswith("Konsult") else ""}{" data-niezab" if n.startswith(("Wizyta kontrolna","Kontrola po","Nałożenie")) else ""} data-n="{e(n)}"><span><strong>{n}</strong>{opis(o)}</span><b>{c}</b></label>'
    cen=''.join(f'<fieldset><legend>{k}</legend>'+''.join(poz(i,j,*x) for j,x in enumerate(p))+'</fieldset>' for i,(k,p) in enumerate(CENNIK))
    kro=[('Rozmowa',FAQ[1][1]),('Zabieg',FAQ[2][1]+' '+FAQ[3][1]),('Zalecenia',ATUTY[3][1]),('Płatność',FAQ[8][1])]
    return f'''<section class="hero" id="hero"><canvas id="brzeg" aria-hidden="true"></canvas><div class="hero-t wrap">{h1('w3',W['w3']['h1'])}<p>{HASLO}</p>{cta()}</div></section>
<section id="o-mnie" class="om"><div class="wrap om-g"><div><h2>Kilka słów o mnie</h2>{''.join(f'<p>{x}</p>' for x in BIO)}<a class="lnk" href="{s.R}o-mnie/">Więcej o mnie i certyfikaty {STRZ}</a></div><figure>{img(s,'natalia-frezarka.webp','Natalia Złotorzyńska w bordowym stroju zabiegowym z frezarką podologiczną')}</figure></div></section>
<section id="zabiegi" class="zab"><div class="wrap"><h2>W czym mogę pomóc</h2><ul class="kar">{kar}</ul></div></section>
<section class="wiz"><div class="wrap"><h2>Pierwsza wizyta, krok po kroku</h2><ol class="slady">{''.join(f'<li><svg viewBox="0 0 60 130" aria-hidden="true"><use href="#stopa"/></svg><h3>{t}</h3><p>{o}</p></li>' for t,o in kro)}</ol></div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="stopa" viewBox="0 0 60 130"><path d="M20 126C8 126 6 112 9 98c3-13 0-22-3-34C2 46 12 36 27 36s27 9 25 27c-1 13-10 18-13 30-3 13-3 33-19 33Z"/><ellipse cx="15" cy="17" rx="9" ry="13"/><ellipse cx="30" cy="17" rx="5.5" ry="8"/><ellipse cx="41" cy="22" rx="4.8" ry="7"/><ellipse cx="49.500" cy="30" rx="4.200" ry="6"/><ellipse cx="55" cy="40" rx="3.600" ry="5"/></symbol></svg></section>
<section id="cennik" class="cen"><div class="wrap"><h2>Policz koszt wizyty</h2><p class="lead">Zaznacz, czego potrzebujesz. Suma jest orientacyjna, ostateczną cenę potwierdzam w gabinecie.</p><form class="licz" data-tel="{TEL_L[1:]}">{cen}<div class="suma" aria-live="polite"><div><span>Razem</span><b id="suma">0 zł</b><small id="suma-i">Nic jeszcze nie zaznaczono</small></div><button class="btn" type="submit" disabled><span class="dl">Wyślij listę na WhatsApp</span><span class="kr">Wyślij</span></button></div></form></div></section>
<section class="mob"><div class="wrap mob-g"><h2>Mobilna wizyta</h2><div><p class="lead">{ATUTY[5][1]}</p><a class="btn" href="tel:{TEL_L}">{FON}Zapytaj o dojazd</a></div></div></section>
<section class="gab"><div class="wrap gab-g"><figure>{img(s,'gabinet2.webp','Zabieg podologiczny pod lampą z lupą, gabinet PodoClinic Suwałki')}</figure><div><h2>Mój gabinet</h2>{atuty([0,1,2,3,4,6])}<p>{efekty_zaj(s)}</p></div></div></section>
<section id="faq" class="pyt"><div class="wrap"><h2>Najczęściej zadawane pytania</h2>{faq()}</div></section>
{kontakt(s,'Umów wizytę','Najszybciej telefonicznie. Możesz też wysłać gotową wiadomość.')}'''

# ---------- W4–W6: kolory obecnej strony ----------
KOL=(5,3,0,1,2,4,6,7)
def poz(p): return ''.join(f'<div class="poz"><h4>{n}</h4><b>{c}</b>{opis(o)}</div>' for n,c,o in p)
def bio(): return ''.join(f'<p>{x}</p>' for x in BIO)
def w4(s):
    sp=''.join(f'<li><a href="{zurl(s,z)}"><h3>{z["problem"]}</h3><b>{z["od"]}</b><small>{z["nazwa"]}</small></a></li>' for z in [ZABIEGI[i] for i in KOL])
    return f'''<section class="hero"><div class="wrap">{h1('w4',W['w4']['h1'])}<div class="hero-p"><p>{HASLO}</p>{cta()}</div></div><div class="kadr"><img src="{s.I}gabinet.webp" srcset="{s.I}gabinet-m.webp 1000w, {s.I}gabinet.webp 2000w" sizes="(max-width:820px) 160vw, 100vw" alt="Podolog Natalia Złotorzyńska ogląda stopę pacjenta pod lampą z lupą w gabinecie PodoClinic w Suwałkach" width="2000" height="1331" fetchpriority="high"></div></section>
<section id="zabiegi" class="sek"><div class="wrap dwa"><h2>W czym pomagam</h2><ul class="spis">{sp}</ul></div></section>
<section id="o-mnie" class="sek om"><div class="wrap dwa"><div class="lew">{img(s,'portret-2.webp','Natalia Złotorzyńska, podolog i kosmetolog, z zielonym kubkiem w dłoniach')}</div><div class="txt"><h2>Kilka słów o mnie</h2>{bio()}<a class="lnk" href="{s.R}o-mnie/">Moja droga i 15 certyfikatów {STRZ}</a></div></div></section>
<section id="cennik" class="sek"><div class="wrap dwa"><h2>Cennik</h2><div>{''.join(f'<div class="grupa"><h3>{k}</h3>{poz(p)}</div>' for k,p in CENNIK)}</div></div></section>
<section class="sek"><div class="wrap dwa"><h2>Jak pracuję</h2><div>{atuty(range(7))}</div></div></section>
<section id="faq" class="sek"><div class="wrap dwa"><div class="lew"><h2>Najczęściej zadawane pytania</h2><p>{efekty_zaj(s)}</p></div>{faq()}</div></section>
{kontakt(s,'Umów wizytę','Zadzwoń albo napisz. Skierowanie nie jest potrzebne.')}'''
def w5(s):
    kr=''.join(f'<li><a href="{zurl(s,z)}"><h3>{z["problem"]}</h3><b>{z["od"]}</b><p>{z["cel"]}</p></a></li>' for z in [ZABIEGI[i] for i in KOL])
    return f'''<section class="hero"><div class="hero-t">{h1('w5',W['w5']['h1'])}<p>{HASLO}</p>{cta()}</div><figure>{img(s,'cazki.webp','Podolog Natalia Złotorzyńska patrzy przez cążki podologiczne trzymane w różowej rękawiczce',lazy=False)}</figure></section>
<section id="zabiegi" class="sek"><div class="wrap"><h2>Z czym możesz przyjść</h2><ul class="kraty">{kr}</ul></div></section>
<section id="cennik" class="sek jasny"><div class="wrap"><h2>Cennik</h2><div class="zak"><div class="zak-m" role="tablist" aria-label="Kategorie cennika">{''.join(f'<button type="button" role="tab" id="zk{i}" aria-controls="kt{i}" aria-selected="{"true" if i==0 else "false"}">{k}</button>' for i,(k,_) in enumerate(CENNIK))}</div><div>{''.join(f'<div class="karta" role="tabpanel" id="kt{i}" aria-labelledby="zk{i}"><h3>{k}</h3>{poz(p)}</div>' for i,(k,p) in enumerate(CENNIK))}</div></div></div></section>
<section id="o-mnie" class="om"><div class="om-g"><figure>{img(s,'portret-2.webp','Natalia Złotorzyńska, podolog i kosmetolog, z zielonym kubkiem w dłoniach')}</figure><div class="om-t"><h2>Kilka słów o mnie</h2>{bio()}<a class="lnk" href="{s.R}o-mnie/">Pełna historia i 15 certyfikatów {STRZ}</a></div></div></section>
<section class="sek jak"><div class="wrap"><h2>Jak pracuję</h2><div class="jak-g">{atuty(range(7))}<figure>{img(s,'gabinet2.webp','Zabieg podologiczny pod lampą z lupą, gabinet PodoClinic Suwałki')}{img(s,'sterylizacja.webp','Narzędzia podologiczne wkładane do autoklawu')}</figure></div></div></section>
<section id="faq" class="sek"><div class="wrap pyt-g"><div><h2>Najczęściej zadawane pytania</h2>{efekty_zaj(s)}</div>{faq()}</div></section>
{kontakt(s,'Umów wizytę','Najszybciej telefonicznie. Możesz też wysłać gotową wiadomość.')}'''
SLAD='M84 300C84 218 178 186 288 192C412 199 478 274 462 380C450 456 408 500 397 572C386 650 362 746 272 746C178 746 160 660 178 582C196 500 84 420 84 300Z'
PALCE=[(132,112,64,84,-8),(246,104,42,58,-2),(331,113,36,49,6),(403,151,31,41,16),(459,211,26,34,24)]
def palec(p,k): x,y,rx,ry,o=p; return f'<ellipse class="{k}" cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" transform="rotate({o} {x} {y})"/>'
def stopa(on): return f'<svg class="st" viewBox="56 16 440 742" data-on="{on}" aria-hidden="true"><path class="pod-st" d="{SLAD}"/>{"".join(palec(p,"z-paznokcie") for p in PALCE)}<path class="z-srodstopie" d="M106 306C108 238 188 210 284 216C388 222 446 288 434 366C424 428 372 446 296 440C212 434 104 394 106 306Z"/><path class="z-pieta" d="M202 660C200 612 238 584 284 584C334 584 364 616 360 658C356 702 322 726 278 726C236 726 204 704 202 660Z"/></svg>'
def w6(s):
    gr=''.join(f'<div class="str" data-z="{k}"><div class="str-h">{stopa(k)}<div><h3>{n}</h3><p>{o}</p></div></div><ul class="zl">'+''.join(f'<li><a href="{zurl(s,z)}"><h4>{z["problem"]}<small>{z["nazwa"]}</small></h4><b>{z["od"]}</b>{STRZ}</a></li>' for z in [ZABIEGI[i] for i in KOL] if z['strefa']==k)+'</ul></div>' for k,n,o in STREFY)
    return f'''<section class="hero"><div class="wrap"><div class="hero-g"><div>{h1('w6',W['w6']['h1'])}<p>{HASLO}</p>{cta()}</div>
<svg class="slad" viewBox="66 22 422 726" role="img" aria-label="Ślad stopy, a w nim podolog Natalia Złotorzyńska przy pracy w gabinecie"><defs><clipPath id="cs"><path d="{SLAD}"/></clipPath></defs>
<g class="k" style="--i:0"><g clip-path="url(#cs)"><image href="{s.I}gabinet.webp" x="-318" y="190" width="841" height="560"/></g></g>{''.join(f'<g class="k" style="--i:{i}">{palec(p,"pal")}</g>' for i,p in enumerate(PALCE,1))}</svg></div>
<ul class="fakty"><li>{ADRES}</li><li>Wizyty w gabinecie i w domu pacjenta</li><li>Płatność kartą, BLIKIEM lub gotówką</li></ul></div></section>
<section id="zabiegi" class="sek bialy"><div class="wrap os"><div class="gdzie"><h2>Gdzie uwiera?</h2>{stopa('paznokcie')}</div><div>{gr}</div></div></section>
<section id="o-mnie" class="sek om"><div class="wrap om-g"><figure>{img(s,'portret-2.webp','Natalia Złotorzyńska, podolog i kosmetolog, z zielonym kubkiem w dłoniach')}</figure><div><h2>Kilka słów o mnie</h2>{bio()}<a class="lnk" href="{s.R}o-mnie/">Więcej o mnie i 15 certyfikatów {STRZ}</a></div></div></section>
<section id="cennik" class="sek cen bialy"><div class="wrap os"><h2>Cennik</h2><div>{''.join(f'<div class="kat"><h3>{k}</h3>{poz(p)}</div>' for k,p in CENNIK)}<div class="mob"><div><h3>Mobilna wizyta</h3><p>{ATUTY[5][1]}</p></div><a class="btn" href="tel:{TEL_L}">{FON}Zapytaj o dojazd</a></div></div></div></section>
<section class="sek gab"><div class="wrap"><h2>Mój gabinet</h2>{img(s,'gabinet2.webp','Zabieg podologiczny pod lampą z lupą, gabinet PodoClinic Suwałki','duze')}{atuty([0,1,2,3,4,6])}</div></section>
<section id="faq" class="sek pyt bialy"><div class="wrap os"><div><h2>Najczęściej zadawane pytania</h2>{efekty_zaj(s)}</div>{faq()}</div></section>
{kontakt(s,'Umów wizytę','Zadzwoń albo ułóż wiadomość w kilku kliknięciach. Skierowanie nie jest potrzebne.')}'''

# ---------- W7 „Dobre ręce” i W8 „Głębia” (runda 5: wg inspiracji Daniela) ----------
def grupy(): return ''.join(f'<details class="grp"{" open" if i==0 else ""}><summary><h3>{k}</h3></summary><div>{poz(p)}</div></details>' for i,(k,p) in enumerate(CENNIK))
DOL='<svg viewBox="0 0 22 12" aria-hidden="true"><path d="M1 1l10 10L21 1" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'
KROKI='<div class="kroki" aria-hidden="true"><svg viewBox="0 0 30 40" fill="currentColor"><g class="kl"><ellipse cx="8" cy="29" rx="5" ry="8" transform="rotate(-8 8 29)"/><circle cx="3.6" cy="17.5" r="1.9"/><circle cx="7.8" cy="16" r="1.7"/><circle cx="11.6" cy="17" r="1.5"/></g><g class="kp"><ellipse cx="22" cy="15" rx="5" ry="8" transform="rotate(8 22 15)"/><circle cx="18.4" cy="3" r="1.5"/><circle cx="22.2" cy="2" r="1.7"/><circle cx="26.4" cy="3.5" r="1.9"/></g></svg></div>'
def w7(s):
    sp=''.join(f'<li><a href="{zurl(s,z)}"><span>{z["problem"]}</span><b>{z["od"]}</b></a></li>' for z in [ZABIEGI[i] for i in KOL])
    return f'''<section class="hero"><img class="tlo" src="{s.I}stopy-1.webp" srcset="{s.I}stopy-1-m.webp 1000w, {s.I}stopy-1.webp 2000w" sizes="(max-width:820px) 380vw, 100vw" alt="Zadbane bose stopy skrzyżowane w kostkach na jasnym, szarozielonym tle" width="2000" height="1125" fetchpriority="high"><div class="hero-t">{h1('w7',W['w7']['h1'])}<p>{HASLO}</p></div><a class="dol" href="#witaj" aria-label="Przewiń niżej">{DOL}</a></section>
<section id="witaj" class="mysl"><p class="odk">{BIO[5]}</p>{cta()}</section>
<section id="o-mnie" class="para"><div class="wrap para-g"><figure class="odk">{zr(s,'w7/portret','(max-width:820px) 74vw, 33vw','Natalia Złotorzyńska, podolog i kosmetolog, z zielonym kubkiem w dłoniach')}</figure><div class="txt odk"><h2>Kilka słów o mnie</h2>{''.join(f'<p>{x}</p>' for i,x in enumerate(BIO) if i!=5)}<a class="lnk" href="{s.R}o-mnie/">Więcej o mnie i 15 certyfikatów {STRZ}</a></div></div></section>
<section id="zabiegi" class="para odw"><div class="wrap para-g"><figure class="odk">{img(s,'stopy-2.webp','Bose stopy wspięte na palce, widziane od tyłu')}</figure><div class="txt odk"><h2>W czym pomagam</h2><ul class="spis">{sp}</ul></div></div></section>
<section id="cennik" class="cen"><div class="wask"><h2 class="srod odk">Cennik</h2>{grupy()}</div></section>
<section class="para"><div class="wrap para-g"><figure class="odk">{zr(s,'w7/gabinet','(max-width:820px) 74vw, 33vw','Podolog Natalia Złotorzyńska ogląda stopę pacjenta pod lampą z lupą w gabinecie PodoClinic w Suwałkach')}</figure><div class="txt odk"><h2>Mój gabinet</h2>{atuty([0,1,2,3,4,6])}</div></div></section>
<section id="galeria" class="gal"><div class="wrap"><h2 class="srod odk">Galeria</h2><ul class="gal-g">{''.join(f'<li class="odk{" pi" if pion(n) else ""}">{zdj(s,n,a,"(max-width:820px) 62vw, 55vw")}</li>' for n,a in (GALERIA[i] for i in (0,1,5,2,4,6)))}</ul><div class="pp-h odk"><h3>Przed i po</h3>{efekty_zaj(s)}</div>{przedpo(s)}</div></section>
<section class="pas"><img src="{s.I}stopy-3.webp" srcset="{s.I}stopy-3-m.webp 1000w, {s.I}stopy-3.webp 1800w" sizes="(max-width:820px) 180vw, 100vw" alt="Osoba siedząca na drewnianym stołku, bose stopy oparte o podłogę" width="1800" height="1012" loading="lazy" decoding="async"><div class="pas-t odk"><h2>{ATUTY[5][0]}</h2><p>{ATUTY[5][1]}</p><a class="lnk" href="#kontakt">Zapytaj o dojazd {STRZ}</a></div></section>
<section id="faq" class="pyt"><div class="wask"><h2 class="srod odk">Najczęściej zadawane pytania</h2>{faq()}</div></section>
<section id="opinie" class="opi"><div class="wask"><h2 class="sr">Opinie pacjentów</h2><p class="oc odk"><b>{OCENA}</b>{GWIAZDKI}<span>{ILE_OPINII} opinie w Google</span></p><div class="cyty odk" aria-live="polite">{''.join(cytat(o,' akt' if i==0 else '') for i,o in enumerate(OPINIE))}</div><div class="opi-n odk"><button type="button" aria-label="Poprzednia opinia">{STRZ}</button><button type="button" aria-label="Następna opinia">{STRZ}</button></div><p class="opi-w">{wszystkie()}</p></div></section>
{kontakt(s,'Umów wizytę','Zadzwoń albo napisz. Skierowanie nie jest potrzebne.')}{KROKI}'''
def bryla():
    a,b=(0x45,0x4a,0x39),(0x7f,0x85,0x6d);n=16
    def k(i): return '#%02x%02x%02x'%tuple(round(a[j]+(b[j]-a[j])*i/(n-1)) for j in range(3))
    return '<div class="bryla-w" aria-hidden="true"><div class="bryla">'+''.join(f'<svg viewBox="56 16 440 742" style="--z:{i}" fill="{k(i)}"><path d="{SLAD}"/>{"".join(palec(p,"p") for p in PALCE)}</svg>' for i in range(n))+'</div></div>'
def kwiat(s):
    n=ROSL_N; return f'<div class="rosl" aria-hidden="true" data-src="{s.I}szalwia/" data-n="{n}" data-b="{",".join(map(str,WYM["szalwia"]))}"><img src="{s.I}rosl/{n-1:02d}.webp" alt="" width="1280" height="720"><canvas></canvas></div><div class="rosl2" aria-hidden="true"><canvas></canvas></div>'
ROSL_N=60
def w8(s):
    ka=''.join(f'<li><a class="kf" data-t="x" data-i="{i%4}" href="{zurl(s,z)}"><span class="zn">{dict(paznokcie="Paznokcie",srodstopie="Śródstopie",pieta="Pięta")[z["strefa"]]}</span>{rycina_lekka(z["slug"],s.I,WYM)}<h3>{z["problem"]}</h3><small>{z["nazwa"]}</small><span class="kf-d"><b>{z["od"]}</b>{STRZ}</span></a></li>' for i,z in enumerate(ZABIEGI[i] for i in KOL))
    pl=''.join(f'<div data-t="x" data-i="{i%3}"><dt>{ATUTY[j][0]}</dt><dd>{ATUTY[j][1]}</dd></div>' for i,j in enumerate([0,1,2,3,4,6]))
    return f'''<section class="hero scena"><div class="pin"><div class="wrap sc-g">{h1('w8',W['w8']['h1'])}<div class="sc-p"><p>{HASLO}</p>{cta()}</div></div>{kwiat(s)}
<figure class="karta" data-t="x"><img src="{s.I}kamien-1.webp" srcset="{s.I}kamien-1-m.webp 1000w, {s.I}kamien-1.webp 2000w" sizes="(max-width:820px) 170vw, 100vw" alt="Bose stopy stojące na gładkim, jasnym kamieniu na kremowym tle" width="2000" height="1125" fetchpriority="high"></figure></div></section>
<section class="witaj"><div class="wrap"><p>{BIO[1]}</p><hr></div></section>
<section id="zabiegi" class="tor"><div class="tor-pin"><div class="wrap"><div class="tor-h"><h2>W czym pomagam</h2><a class="lnk" href="#cennik">Cały cennik {STRZ}</a></div><ul class="karty">{ka}</ul></div></div></section>
<section id="wymaz" class="sek wym"><div class="wrap wym-g"><div><h2>Pobieranie wymazów mykologicznych</h2><p class="lead">{WYMAZ}</p><p class="wym-c">220 zł</p><a class="btn" href="tel:{TEL_L}">{FON}{TEL}</a></div><figure data-t="y">{zr(s,'w8/wymaz','(max-width:820px) 90vw, 40vw','Podolog Natalia Złotorzyńska w maseczce i czarnych rękawiczkach pobiera wymaz z paznokcia stopy')}</figure></div></section>
<section class="haslo3"><p><span class="rz" style="--k:-1">Z sercem,</span><span class="rz" style="--k:1">wiedzą</span><span class="rz" style="--k:-1">i empatią</span></p><p class="po wrap">zadbam o zdrowie Twoich stóp.</p><figure class="h3f">{img(s,'kamien-2.webp','Bosa stopa oparta na trzech gładkich, jasnych kamieniach')}</figure></section>
<section id="o-mnie" class="sek om"><div class="wrap om-g"><figure><div data-t="y">{zr(s,'w8/portret','(max-width:820px) 90vw, 40vw','Natalia Złotorzyńska, podolog i kosmetolog, z zielonym kubkiem w dłoniach')}</div></figure><div><h2>Kilka słów o mnie</h2>{''.join(f'<p>{x}</p>' for i,x in enumerate(BIO) if i not in (1,4,5))}<a class="lnk" href="{s.R}o-mnie/">Więcej o mnie i 15 certyfikatów {STRZ}</a></div></div></section>
<section id="cennik" class="sek cen"><div class="wrap os"><h2>Cennik</h2><div>{grupy()}</div></div></section>
<section class="sek"><div class="wrap"><h2>Mój gabinet</h2><figure class="gab" data-t="x">{zr(s,'w8/gabinet','(max-width:820px) 130vw, (max-width:1320px) 92vw, 1210px','Podolog Natalia Złotorzyńska ogląda stopę pacjenta pod lampą z lupą w gabinecie PodoClinic w Suwałkach',('-s','-m',''))}</figure><dl class="plusy">{pl}</dl></div></section>
<section id="galeria" class="gal"><div class="wrap"><h2>Galeria</h2></div>{''.join('<ul class="tasma" data-k="%d" tabindex="0" aria-label="Zdjęcia z gabinetu, przesuń w bok">%s</ul>'%(k,''.join(f'<li>{zdj(s,n,a,"(max-width:820px) 60vw, 42vw")}</li>' for n,a in g)) for k,g in ((1,GALERIA[:4]),(-1,GALERIA[4:])))}<div class="wrap"><div class="pp-h"><h3>Przed i po</h3>{efekty_zaj(s)}</div>{przedpo(s)}</div></section>
<section id="faq" class="sek pyt"><div class="wrap os"><h2>Najczęściej zadawane pytania</h2>{faq()}</div></section>
<section id="opinie" class="sek opi"><div class="wrap"><div class="opi-h"><h2>{OCENA}</h2><div>{GWIAZDKI}<p>{ILE_OPINII} opinie w Google</p>{wszystkie()}</div></div><div class="cyty">{''.join(f'<div data-t="x" data-i="{i%3}">{cytat(o)}</div>' for i,o in enumerate(OPINIE))}</div></div></section>
{kontakt(s,'Umów wizytę','Zadzwoń albo ułóż wiadomość w kilku kliknięciach. Skierowanie nie jest potrzebne.')}'''

# ---------- podstrony ----------
def okr(s,t): return f'<nav class="okr" aria-label="Okruszki"><a href="{s.home}">PodoClinic</a> / <span>{t}</span></nav>'
def zabieg(s,z):
    h=z['nazwa']+(' w Suwałkach' if z['slug']!='krwiak-podpaznokciowy' else ': pomoc w Suwałkach')
    ex=f'<h2>Dodatkowo</h2><ul class="ex">{"".join(f"<li>{x}</li>" for x in z["extra"])}</ul>' if z['extra'] else ''
    inne=''.join(f'<a href="{zurl(s,x)}">{x["nazwa"]} {STRZ}</a>' for x in ZABIEGI if x is not z)
    return f'''<section class="pod-h f{ZABIEGI.index(z)%3}" data-strefa="{z["strefa"]}"><div class="wrap">{okr(s,z["nazwa"])}<h1>{h}</h1><p class="lead"><b>Cel wizyty:</b> {z["cel"]}</p><div class="cta"><a class="btn" href="tel:{TEL_L}">{FON}{TEL}</a><span class="cena">{z["od"]}</span></div></div></section>
<section class="pod"><div class="wrap pod-g"><article><h2>Dla kogo</h2><p>{z["dla"]}</p><h2>Na czym polega</h2><p>{z["co"]}</p><h2>Przebieg zabiegu</h2><ol class="proc">{"".join(f"<li>{x}</li>" for x in z["kroki"])}</ol>{ex}<h2>Zanim przyjdziesz</h2>{faq(wyb=[0,2,3,6,8])}</article>
<aside><h2>Cena</h2><dl class="mc">{"".join(f"<div><dt>{n}</dt><dd>{c}</dd></div>" for n,c in pozycje(z))}</dl><a class="lnk" href="{s.home}#cennik">Cały cennik {STRZ}</a><h2>Inne zabiegi</h2><nav class="inne" aria-label="Inne zabiegi">{inne}</nav></aside></div></section>'''
def omnie(s):
    f={'w1':('cazki.webp','Natalia Złotorzyńska patrzy przez cążki podologiczne'),'w2':('portret-2.webp','Natalia Złotorzyńska, podolog'),'w3':('portret-2.webp','Natalia Złotorzyńska, podolog')}.get(s.v,('cazki.webp','Natalia Złotorzyńska patrzy przez cążki podologiczne') if s.v!='w5' else ('natalia-frezarka.webp','Natalia Złotorzyńska z frezarką podologiczną'))
    return f'''<section class="pod-h f3"><div class="wrap">{okr(s,"O mnie")}<h1>Natalia Złotorzyńska, podolog w Suwałkach</h1><p class="lead">Dyplomowany podolog i kosmetolog, Uniwersytet Medyczny w Białymstoku.</p></div></section>
<section class="pod"><div class="wrap pod-g omp"><article>{''.join(f'<p>{x}</p>' for x in O_MNIE)}</article><aside><figure>{img(s,*f,lazy=False)}</figure></aside></div></section>
<section class="cer"><div class="wrap"><h2>Certyfikaty i szkolenia</h2>{certy(s)}</div></section>'''
def efekty(s):
    gr=''.join(f'<h2>{t}</h2><ul class="efe">'+''.join(f'<li><button type="button" data-lb="{s.I}efekty/{i:02d}.webp" data-pod="{t}, zdjęcie {k}">{img(s,f"efekty/{i:02d}.webp",("Paznokieć" if t=="Paznokcie" else "Skóra dłoni" if i==45 else "Skóra stopy")+f" przed zabiegiem i po zabiegu podologicznym w PodoClinic Suwałki, zdjęcie {k}")}</button></li>' for k,i in enumerate(l,1))+'</ul>' for t,l in EFEKTY)
    return f'''<section class="pod-h"><div class="wrap">{okr(s,"Efekty zabiegów")}<h1>Efekty zabiegów podologicznych</h1><p class="lead">Zdjęcia przedstawiające przykładowe zabiegi w moim gabinecie podologicznym.</p></div></section>
<section class="pod efs"><div class="wrap"><div class="zgoda"><p>To zdjęcia zmian chorobowych paznokci i skóry, przed zabiegiem i po nim.</p><button type="button" class="btn">Pokaż zdjęcia</button></div><div class="efg">{gr}</div></div></section>'''

def buduj(v,cel,wdr=False):
    cel=Path(cel); cel.mkdir(parents=True,exist_ok=True); mapa=[]
    def zapisz(sc,R,title,desc,f,typ,klasa,z=None):
        s=S(v,R,wdr); d=cel/sc; d.mkdir(parents=True,exist_ok=True); mapa.append(sc)
        (d/'index.html').write_text((lambda h:tla(s,h) if v in ('w7','w8') else h)(strona(s,sc,title,desc,f(s),schema(s,typ,z),klasa)),encoding='utf8',newline='\n')
    zapisz('','','Podolog Suwałki, gabinet PodoClinic | Natalia Złotorzyńska',OPIS,globals()[v],'home','')
    for z in ZABIEGI: zapisz(f'zabiegi/{z["slug"]}/','../../',z['title'],z['desc'],lambda s,z=z:zabieg(s,z),'zabieg','podstrona',z)
    zapisz('o-mnie/','../','Natalia Złotorzyńska, podolog Suwałki | O mnie | PodoClinic','Podolog i kosmetolog po Uniwersytecie Medycznym w Białymstoku, 15 certyfikatów i zaświadczeń. Poznaj Natalię Złotorzyńską z gabinetu PodoClinic w Suwałkach.',omnie,'o-mnie','podstrona')
    zapisz('efekty/','../','Efekty zabiegów przed i po, podolog Suwałki | PodoClinic','Zdjęcia przed zabiegiem i po nim: paznokcie zmienione chorobowo, wrastające, pękające pięty, odciski. Gabinet podologiczny PodoClinic w Suwałkach.',efekty,'efekty','podstrona')
    (cel/'style.css').write_text((Z/'baza.css').read_text(encoding='utf8')+(Z/f'{v}.css').read_text(encoding='utf8').replace('IMG','img/' if wdr else '../podoclinic/img/'),encoding='utf8',newline='\n')
    (cel/'app.js').write_text((Z/'app.js').read_text(encoding='utf8'),encoding='utf8',newline='\n')
    (cel/'hero.js').write_text((Z/f'{v}.js').read_text(encoding='utf8'),encoding='utf8',newline='\n')
    if wdr:
        shutil.copytree('p/podoclinic/img',cel/'img',dirs_exist_ok=True)
        (cel/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{DOM}{m}</loc></url>\n' for m in mapa)+'</urlset>\n',encoding='utf8')
        (cel/'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {DOM}sitemap.xml\n')
        for st,no in {'page2':'efekty/','page3':'#cennik','page4':'','page5':'o-mnie/','page6':''}.items():
            (cel/f'{st}.html').write_text(f'<!DOCTYPE html><html lang="pl"><meta charset="utf-8"><title>PodoClinic</title><link rel="canonical" href="{DOM}{no.split("#")[0]}"><meta http-equiv="refresh" content="0;url=/{no}"><a href="/{no}">Przejdź dalej</a></html>',encoding='utf8')

def wybor():
    op={'w7':('Dobre ręce','Minimalistyczna','Na wzór Integrated Podiatry: jedno zdjęcie i jedna myśl na ekran, jeden elegancki krój pisma, dużo ciszy. Zdjęcia są stonowane, a cennik chowa się w rozwijanych grupach.'),
     'w8':('Głębia','Z efektami 3D','Szałwia rośnie przy przewijaniu i przeplata się z wielkim napisem, zdjęcie podnosi się z pochylonej karty na cały ekran, zabiegi przesuwają się w głąb jak karuzela. Ciepłe kolory i duże litery.'),
     'w6':('Kamienie','Uporządkowana','Jeden motyw: ślad stopy z logo, a w środku Ty przy pracy. Ta sama stopa pokazuje przy zabiegach, o którym miejscu czytasz. Reszta strony stoi na równej, spokojnej siatce.')}
    b=''.join(f'<article><a href="../podoclinic-{v}/"><img src="img/og-{v}.jpg" width="1200" height="630" alt="Podgląd wersji {t}"></a><div><h2>{t}</h2><p><b>{o}</b></p><p>{k}</p><a class="b" href="../podoclinic-{v}/">Otwórz wersję</a></div></article>' for v,(t,o,k) in op.items())
    Path('p/podoclinic/index.html').write_text(f'''<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PodoClinic: propozycje nowej strony</title><meta name="robots" content="noindex,nofollow"><meta property="og:title" content="PodoClinic: propozycje nowej strony"><meta property="og:image" content="https://www.odnovastudio.com/p/podoclinic/img/og-w7.jpg"><link rel="icon" href="img/favicon.png"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Proza+Libre:wght@400;600&family=Taviraj&display=swap"><style>*{{box-sizing:border-box}}body{{margin:0;background:#edefeb;color:#33372b;font:1.1rem/1.6 "Proza Libre",system-ui,sans-serif}}main{{max-width:1180px;margin:auto;padding:clamp(36px,6vw,84px) 20px}}h1,h2{{font-family:Taviraj,serif;font-weight:400}}.st{{margin-top:80px}}.st a{{color:inherit;display:inline-block;padding:8px 0}}h1{{font-size:clamp(2.1rem,5vw,3.8rem);line-height:1.05;letter-spacing:-.02em;margin:0 0 16px;text-wrap:balance}}main>p{{max-width:62ch;margin:0}}article{{display:grid;grid-template-columns:1.45fr 1fr;gap:clamp(20px,4vw,56px);align-items:center;margin-top:clamp(44px,6vw,76px)}}img{{width:100%;height:auto;display:block;border-radius:16px}}h2{{font-size:2rem;margin:0 0 10px;line-height:1.1}}article p{{margin:0 0 12px}}.b{{display:inline-block;margin-top:8px;padding:13px 24px;background:#676c58;color:#fff;border-radius:99px;text-decoration:none;font-weight:600}}.b:hover{{background:#4b503f}}@media(max-width:760px){{article{{grid-template-columns:1fr}}}}</style></head><body><main><h1>PodoClinic: pomysły na nową stronę</h1><p>Wszystkie w kolorach obecnej strony: oliwka, szałwia, khaki i brąz z logo. W każdej są te same opisy, cały cennik, pytania, certyfikaty i zdjęcia efektów. Otwórz je na telefonie i na komputerze.</p>{b}<p class="st">Wcześniejsze propozycje: <a href="../podoclinic-w4/">Cisza</a>, <a href="../podoclinic-w5/">Przy boku</a>, <a href="../podoclinic-w1/">Pod lupą</a>, <a href="../podoclinic-w2/">Mapa stopy</a>, <a href="../podoclinic-w3/">Brzeg</a>.</p></main></body></html>''',encoding='utf8',newline='\n')
if __name__=='__main__':
    if '--wdrozenie' in sys.argv: i=sys.argv.index('--wdrozenie'); buduj(sys.argv[i+1],sys.argv[i+2],True)
    else:
        wer=[a for a in sys.argv[1:] if a in W]   # np. buduj.py w8 = tylko wybrana wersja
        for v in wer or W: buduj(v,f'p/podoclinic-{v}')
        if not wer: wybor()
    print('ok')
