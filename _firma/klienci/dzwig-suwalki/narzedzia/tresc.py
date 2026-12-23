"""Treści strony dźwigu (z dzwigsuwalki.pl, bez zmian sensu) + wspólne kawałki HTML dla W1–W3."""
import json,math,html
Z='https://www.dzwigsuwalki.pl';I='../dzwig-suwalki/img/';TEL='604 079 734';T='tel:+48604079734';M='dzwigandrzej@gmail.com'
MAPA='https://www.google.com/maps/place/?q=place_id:ChIJlbcXDkkC4UYRkicDk2VpRoY'
OPINIA='https://search.google.com/local/writereview?placeid=ChIJlbcXDkkC4UYRkicDk2VpRoY'
EMB='https://maps.google.com/maps?q=Us%C5%82ugi%20D%C5%BAwigowe%20Andrzej%20Popiel%2C%20Krzyw%C3%B3lka%2024A%2C%2016-400%20Suwa%C5%82ki&t=&z=11&ie=UTF8&iwloc=&output=embed'
USL=[ # tytuł, opis, podstrona, zdjęcie, alt
('Wynajem dźwigów i żurawi','Wynajem dźwigu samojezdnego 35 t lub 70 t wraz z obsługą operatorską w Suwałkach i regionie.','','g13','Dźwig samojezdny Liebherr 70 t podczas pracy na placu'),
('Montaż konstrukcji przemysłowych','Montaż i przeładunek silosów, zbiorników, estakad i konstrukcji stalowych.','/montaz-silosow-konstrukcji/','g19','Montaż silosu dźwigiem przy hali produkcyjnej'),
('Przenoszenie domków i modułów','Transport i posadowienie domków całorocznych, modułów oraz kontenerów.','/przenoszenie-domkow-modulowych/','g26','Domek modułowy podnoszony dźwigiem z naczepy'),
('Łodzie i jachty','Podnoszenie, transport oraz wodowanie łodzi i jachtów motorowych.','/transport-lodzi-jachtow/','g32','Jacht motorowy podniesiony dźwigiem nad jeziorem'),
('Pomoc drogowa','Stawianie i wyciąganie przewróconych lub uwięzionych pojazdów oraz maszyn.','/pomoc-drogowa-dzwig/','g03','Stawianie przewróconej ciężarówki dźwigiem'),
('Reklamy i konstrukcje wysokie','Montaż masztów, szyldów wielkoformatowych i innych konstrukcji na wysokości.','','g30','Montaż wielkoformatowego szyldu reklamowego dźwigiem'),
('Przeładunek materiałów','Rozładunek i przeładunek materiałów budowlanych oraz maszyn na placach i w magazynach.','','g16','Przeładunek maszyny przemysłowej z naczepy'),
('Prace ogrodowe i krajobrazowe','Transport i ustawianie głazów oraz elementów dekoracyjnych w ogrodach i na działkach.','/przenoszenie-domkow-modulowych/','g22','Głaz ozdobny ustawiany dźwigiem w ogrodzie')]
GAL=[l.split('|') for l in '''g01|l|Transport jachtu motorowego nad jeziorem
g32|l|Załadunek łodzi motorowej nad jeziorem
g26|p|Transport domku modułowego
g03|d|Akcja ratunkowa – stawianie przewróconej ciężarówki
g19|p|Montaż silosu przy hali produkcyjnej
g10|p|Montaż stalowej konstrukcji estakady
g22|p|Głaz przygotowany do ustawienia
g11|z|Załoga w komplecie – nasz pies Bery na służbie
g05|l|Przeładunek kadłuba jachtu aluminiowego
g30|p|Montaż wielkoformatowego szyldu reklamowego
g08|d|Postawienie przewróconego ciągnika
g14|p|Precyzyjne ustawienie silosu
g02|l|Przygotowanie do wodowania łodzi
g04|d|Wyciąganie pojazdu z pobocza przy wsparciu koparki
g06|z|Praca o zachodzie słońca
g07|z|Oba nasze dźwigi na placu w bazie
g09|p|Montaż silosów przemysłowych
g12|z|Wysięgnik dźwigu na tle nieba
g13|p|Montaż stalowego elementu konstrukcji przy stacji
g16|p|Przeładunek maszyny przemysłowej
g17|p|Montaż silosów na terenie zakładu
g18|p|Praca w ograniczonej przestrzeni magazynu
g20|p|Dostawa i montaż zbiornika
g21|p|Transport głazu ozdobnego
g23|p|Przeładunek maszyny budowlanej
g24|p|Osadzanie głazu w docelowym miejscu
g25|p|Przeniesienie domku całorocznego
g27|p|Przeniesienie modułu budynku
g28|p|Wsparcie przy pracach drogowych
g29|p|Przeładunek maszyny drogowej
g31|z|Bery, nasz czworonożny członek zespołu, w akcji
g33|d|Pomoc drogowa przy przewozie uszkodzonej maszyny
g34|z|Bery na posterunku przy pracy dźwigu
g35|p|Przeładunek maszyny przemysłowej w starej hali produkcyjnej
g36|p|Dostawa kontenera technicznego na terenie zakładu
g37|p|Montaż wysokiej konstrukcji przemysłowej przy hali
g38|z|Bery w okularach ochronnych, gotowy do akcji
g39|p|Praca przy zbiornikach i konstrukcji zakładu
g40|p|Prace przy silosach na terenie zakładu
g41|p|Montaż wiązarów dachowych przy budowie hali
g42|z|Pełne wysunięcie wysięgnika na tle nieba'''.split('\n')]
HIST=[('h01','2011','Akcja ratunkowa w trudnych, zimowych warunkach'),('h02','2012','Zabezpieczanie miejsca zdarzenia podczas pomocy drogowej'),('h03','2012','Postawienie przewróconej naczepy w zimowych warunkach'),('h04','2013','Montaż pomnika rakiety – jedno z bardziej nietypowych zleceń'),('h05','2018','Prace dźwigowe na budowie'),('h06','2020','Praca przy zabytkowej kamienicy'),('h07','2020','Prace na wysokości przy elewacji budynku'),('h08','2020','Nasz dźwig podczas pracy w terenie')]
OF=['Usługi Dźwigowe Andrzej Popiel to firma rodzinna z Suwałk. Od 2000 roku świadczymy usługi dźwigowe i wynajmujemy dźwigi z operatorem w Suwałkach, powiecie suwalskim, w całym województwie podlaskim i okolicach. Realizujemy zlecenia dla firm budowlanych, przemysłu, deweloperów, jak również dla klientów indywidualnych.',
'Dysponujemy dwoma dźwigami samojezdnymi Liebherr i własnym transportem, dzięki czemu szybko dojeżdżamy na miejsce i sprawnie wykonujemy zarówno proste, jak i nietypowe zlecenia: od montażu konstrukcji przemysłowych, przez przenoszenie domków i łodzi, po pomoc drogową.',
'Każde zlecenie traktujemy indywidualnie. Doradzamy w wyborze odpowiedniego dźwigu i sposobu wykonania prac, tak aby były bezpieczne i sprawnie przeprowadzone.']
HI='Działamy od 2000 roku. Nasze archiwalne zdjęcia sięgają 2011 roku i pokazują, że przez te lata korzystaliśmy z różnych dźwigów oraz realizowaliśmy bardzo różnorodne zlecenia: od pomocy drogowej, przez prace budowlane, po naprawdę nietypowe akcje.'
D35='Dźwig samojezdny Liebherr LTM 1035 o udźwigu maksymalnym 35 ton. Sprawdza się przy pracach budowlanych, montażu mniejszych konstrukcji, przeładunku materiałów i typowych pracach na działkach prywatnych i placach budowy. Mobilny i szybki w dojeździe.'
D70='Dźwig samojezdny Liebherr LTM 1070 o udźwigu maksymalnym 70 ton. Wykorzystywany przy zadaniach wymagających większego zasięgu i siły: montaż konstrukcji przemysłowych, silosów, dużych elementów prefabrykowanych, modułów oraz przenoszenie obiektów o znacznej masie.'
OB='Nasza baza jest pod Suwałkami, więc na terenie miasta i powiatu suwalskiego jesteśmy szybko. Regularnie jeździmy też do Augustowa, Sejn i Olecka, a na większe zlecenia do całego województwa podlaskiego.'
GM='<p><b>Powiat suwalski:</b> Suwałki, Bakałarzewo, Filipów, Jeleniewo, Przerośl, Raczki, Rutka-Tartak, Szypliszki, Wiżajny.</p><p><b>Dalej:</b> Augustów, Sejny, Puńsk, Krasnopol, Giby, Olecko, Gołdap i całe województwo podlaskie.</p>'
WY='Koszt usługi zależy od rodzaju dźwigu, czasu pracy, odległości od Suwałk oraz zakresu zlecenia. Dlatego każdą wycenę przygotowujemy indywidualnie, po krótkiej rozmowie telefonicznej lub mailowej.'
FAQ=[('Ile kosztuje wynajem dźwigu w Suwałkach?','Cenę ustalamy indywidualnie. Zależy od wybranego dźwigu (35 t lub 70 t), czasu pracy, odległości od Suwałk i zakresu zlecenia. Zadzwoń pod 604 079 734 i opisz, co trzeba podnieść, a wycenę podamy od ręki.'),
('Czy dźwig jest wynajmowany z operatorem?','Tak. Wynajmujemy dźwigi samojezdne razem z obsługą operatorską, więc nie musisz szukać osoby z uprawnieniami.'),
('Jaki dźwig wybrać: 35 czy 70 ton?','Udźwig zależy od wysięgu, czyli od tego, jak daleko od dźwigu trzeba podnieść ładunek. Dźwig 35 t wystarcza przy lżejszych elementach i krótkim wysięgu, a 70 t wybieramy do cięższych silosów, konstrukcji i domków albo gdy dźwig musi stanąć dalej. Pomożemy dobrać sprzęt podczas wyceny.'),
('Na jakim terenie działacie?','Głównie w Suwałkach i powiecie suwalskim, a także w Augustowie, Sejnach, Olecku i w całym województwie podlaskim. Dalsze wyjazdy też są możliwe.'),
('Co przygotować przed przyjazdem dźwigu?','Potrzebny jest dojazd dla dźwigu, utwardzone miejsce na podpory i wolna przestrzeń w zasięgu wysięgnika (uwaga na linie energetyczne). Warto znać masę i wymiary ładunku. Zdjęcie miejsca pracy bardzo ułatwia wycenę.'),
('Czy potrzebne jest pozwolenie, gdy dźwig stoi na drodze?','Jeśli dźwig ma stanąć na drodze publicznej lub chodniku, zwykle potrzebna jest zgoda zarządcy drogi na zajęcie pasa drogowego. Zapytaj nas przy wycenie, czy w Twoim przypadku jest wymagana.'),
('Jak szybko możecie przyjechać?','To zależy od bieżących zleceń. Zadzwoń, a od razu powiemy, kiedy mamy wolny termin.')]
MIA=[('Dźwig Augustów','35 km','/dzwig-augustow/'),('Dźwig Sejny','35 km','/dzwig-sejny/'),('Dźwig Olecko','50 km','/dzwig-olecko/')]
STR='<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>'
TE='<svg class="te" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>'
ZNAK='<svg class="znak" viewBox="0 0 120 120" aria-hidden="true"><g fill="currentColor"><rect x="6" y="100" width="34" height="14"/><path d="M11 97 95 17l8 8-78 86z"/><path d="M95 22h6v36h-6z"/></g><path d="M98 60v6a11 11 0 1 1-11 11" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/></svg>'
LOGO=f'<a class="logo" href="#gora" aria-label="Usługi Dźwigowe Popiel, początek strony">{ZNAK}<span><small>Usługi dźwigowe</small><b>Popiel</b></span></a>'
MENU=[('Usługi','#uslugi'),('Dźwigi','#dzwigi'),('Realizacje','#realizacje'),('Obszar','#obszar'),('O firmie','#firma'),('Pytania','#faq'),('Kontakt','#kontakt')]
e=html.escape
def img(n,alt,cls='',eager=False,sizes='(max-width:760px) 100vw, 50vw'):
    from PIL import Image;import os
    p=os.path.join(os.path.dirname(__file__),'../../../../p/dzwig-suwalki/img/');w,h=Image.open(p+n+'.webp').size;s=Image.open(p+n+'-s.webp').size[0]
    return f'<img class="{cls}" src="{I}{n}-s.webp" srcset="{I}{n}-s.webp {s}w, {I}{n}.webp {w}w" sizes="{sizes}" width="{w}" height="{h}" alt="{e(alt)}" '+('fetchpriority="high">' if eager else 'loading="lazy" decoding="async">')
def dzwon(c='btn',t='Zadzwoń: '):return f'<a class="{c}" href="{T}">{TE}<span>{t}{TEL}</span></a>'
HEAD=f'<header class="hdr" id="hdr">{LOGO}<nav class="nav" aria-label="Menu główne">'+''.join(f'<a href="{b}">{a}</a>' for a,b in MENU)+f'</nav>{dzwon("btn htel","")}<details class="mnav"><summary>Menu</summary><nav aria-label="Menu na telefonie">'+''.join(f'<a href="{b}">{a}</a>' for a,b in MENU)+'</nav></details></header>'
KAT=[('*','Wszystkie'),('p','Przemysł i budowa'),('l','Łodzie i jachty'),('d','Pomoc drogowa'),('z','Z życia firmy')]
def prop(n):
    from PIL import Image;import os
    w,h=Image.open(os.path.join(os.path.dirname(__file__),'../../../../p/dzwig-suwalki/img/',n+'-s.webp')).size;return round(w/h,2)
def galeria(ile=12):
    f='<div class="filtry" role="group" aria-label="Filtruj zdjęcia">'+''.join(f'<button type="button" data-f="{a}" aria-pressed="{"true" if a=="*" else "false"}">{b}</button>' for a,b in KAT)+'</div>'
    k={a:b for a,b in KAT}
    g=''.join(f'<li data-k="{c}" style="--r:{prop(n)}"{" class=wiecej" if i>=ile else ""}><a href="{I}{n}.webp" data-lb="{e(t)}">{img(n,t,sizes="(max-width:760px) 50vw, 33vw")}<span>{t}</span></a></li>' for i,(n,c,t) in enumerate(GAL))
    return f+f'<ul class="gal" id="gal">{g}</ul><button type="button" class="btn btn2" id="wiecej">Pokaż wszystkie zdjęcia ({len(GAL)})</button>'
def faq():return '<div class="faq">'+''.join(f'<details{" open" if i==0 else ""}><summary><h3>{q}</h3></summary><p>{a}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'
OPI=f'<p class="ocena"><b>4,9</b><span class="gw" aria-hidden="true">★★★★★</span><span>średnia z 12 opinii w Google</span></p><p class="cyt">Klienci chwalą szybki dojazd, fachowych operatorów i uczciwe ceny.</p><p class="lin"><a href="{MAPA}" target="_blank" rel="noopener">Przeczytaj opinie {STR}</a><a href="{OPINIA}" target="_blank" rel="noopener">Wystaw opinię {STR}</a></p>'
KON=f'<dl class="kon"><div><dt>Telefon, czynne całą dobę</dt><dd><a class="wtel" href="{T}">{TEL}</a></dd></div><div><dt>E-mail</dt><dd><a href="mailto:{M}">{M}</a></dd></div><div><dt>Adres</dt><dd>Krzywólka 24A, 16-400 Suwałki</dd></div><div><dt>Obszar działania</dt><dd>Suwałki, Augustów, Sejny, Olecko i województwo podlaskie</dd></div></dl>'
MAP=f'<div class="mapa" data-src="{EMB}"><button type="button" class="btn">Pokaż mapę dojazdu</button><a href="{MAPA}" target="_blank" rel="noopener">Zobacz na mapie Google {STR}</a></div>'
def stopka():
    a=lambda t,h:f'<a href="{h}">{t}</a>'
    return f'<footer class="stopka"><div class="w"><div>{LOGO}<p>Dźwigi samojezdne Liebherr 35 i 70 ton z operatorem. Suwałki, województwo podlaskie i okolice. Od 2000 roku.</p></div><nav aria-label="Usługi"><b>Usługi</b>'+a('Montaż silosów i konstrukcji',Z+'/montaz-silosow-konstrukcji/')+a('Łodzie i jachty',Z+'/transport-lodzi-jachtow/')+a('Domki, moduły, kontenery',Z+'/przenoszenie-domkow-modulowych/')+a('Pomoc drogowa z dźwigiem',Z+'/pomoc-drogowa-dzwig/')+'</nav><nav aria-label="Obszar działania"><b>Obszar działania</b>'+a('Dźwig Suwałki','#gora')+''.join(a(x,Z+h) for x,_,h in MIA)+f'</nav><nav aria-label="Google"><b>Google</b>'+a('Wizytówka i opinie',MAPA)+a('Wystaw opinię',OPINIA)+a('Dojazd na mapie',MAPA)+f'</nav><p class="praw">© 2026 Usługi Dźwigowe Andrzej Popiel, NIP 844-131-28-79. Strona: <a href="https://www.odnovastudio.com/">ODNOVA°studio</a></p></div></footer><a class="mbar" href="{T}">{TE}Zadzwoń: {TEL}</a><dialog id="lb" aria-label="Powiększone zdjęcie"><button type="button" data-z aria-label="Zamknij">×</button><button type="button" data-p aria-label="Poprzednie zdjęcie">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" data-n aria-label="Następne zdjęcie">›</button></dialog>'
PKT=[('Augustów',53.843,22.980,1,'/dzwig-augustow/'),('Sejny',54.108,23.348,1,'/dzwig-sejny/'),('Olecko',54.034,22.504,1,'/dzwig-olecko/'),('Gołdap',54.306,22.303,0,''),('Filipów',54.181,22.621,0,''),('Raczki',53.985,22.786,0,''),('Szypliszki',54.250,23.090,0,''),('Jeleniewo',54.203,22.915,0,''),('Wiżajny',54.370,22.869,0,''),('Przerośl',54.249,22.643,0,''),('Bakałarzewo',54.093,22.647,0,''),('Puńsk',54.252,23.180,0,''),('Krasnopol',54.118,23.207,0,''),('Giby',54.040,23.363,0,'')]
def radar():
    k=9.6;X=lambda lo:400+(lo-22.9099)*65.2*k*.98;Y=lambda la:330-(la-54.1232)*111.2*k
    s='<svg class="radar" viewBox="0 0 800 640" role="img" aria-label="Mapa: baza pod Suwałkami i miejscowości, do których dojeżdżamy">'
    for r in(10,20,30):s+=f'<circle cx="400" cy="330" r="{r*k:.0f}"/><text class="km" x="400" y="{330-r*k-5:.0f}">{r} km</text>'
    for n,la,lo,b,h in PKT:
        x,y=X(lo),Y(la);g=f'<circle class="pt" cx="{x:.0f}" cy="{y:.0f}" r="{7 if b else 4}"/><text x="{x:.0f}" y="{y+(26 if b else -10 if n in('Szypliszki','Filipów') else 20):.0f}">{n}</text>'
        if b:g=f'<line x1="400" y1="330" x2="{x:.0f}" y2="{y:.0f}"/>'+g
        s+=(f'<a class="duze" href="{Z+h}">{g}</a>' if b else f'<g>{g}</g>')
    return s+'<g class="baza"><circle cx="400" cy="330" r="13"/><text x="400" y="306">Suwałki, baza</text></g></svg>'
def ld():
    firma=Z+'/#firma';S=[]
    for t,o,h,n,_ in USL:S.append({'@type':'Service','name':t,'description':o,'provider':{'@id':firma},'areaServed':'Suwałki i województwo podlaskie',**({'url':Z+h} if h else {})})
    return json.dumps({'@context':'https://schema.org','@graph':[{'@type':'LocalBusiness','@id':firma,'name':'Usługi Dźwigowe Andrzej Popiel','alternateName':'Dźwig Suwałki','url':Z+'/','telephone':'+48604079734','email':M,'image':[Z+'/assets/img/hero.jpg'],'logo':Z+'/assets/img/logo-popiel-512.png','description':'Usługi dźwigowe i wynajem dźwigów samojezdnych Liebherr 35 t i 70 t z operatorem w Suwałkach i województwie podlaskim. Firma rodzinna działająca od 2000 roku.','foundingDate':'2000','founder':{'@type':'Person','name':'Andrzej Popiel'},'taxID':'8441312879','address':{'@type':'PostalAddress','streetAddress':'Krzywólka 24A','addressLocality':'Suwałki','postalCode':'16-400','addressRegion':'podlaskie','addressCountry':'PL'},'geo':{'@type':'GeoCoordinates','latitude':54.12317,'longitude':22.909948},'openingHoursSpecification':{'@type':'OpeningHoursSpecification','dayOfWeek':['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],'opens':'00:00','closes':'23:59'},'hasMap':MAPA,'sameAs':[MAPA],'areaServed':[{'@type':'City','name':'Suwałki'}]+[{'@type':'City','name':p[0]} for p in PKT]+[{'@type':'AdministrativeArea','name':'województwo podlaskie'}],'hasOfferCatalog':{'@type':'OfferCatalog','name':'Usługi dźwigowe','itemListElement':[{'@type':'Offer','itemOffered':s} for s in S]}},{'@type':'WebSite','@id':Z+'/#website','url':Z+'/','name':'Usługi Dźwigowe Andrzej Popiel','inLanguage':'pl-PL','publisher':{'@id':firma}},{'@type':'FAQPage','@id':Z+'/#faq','mainEntity':[{'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}} for q,a in FAQ]}]},ensure_ascii=False)
def strona(nr,nazwa,kolor,css,body,js,preload):
    t='Dźwig Suwałki: wynajem 35 t i 70 t z operatorem | Popiel';d='Wynajem dźwigu w Suwałkach i okolicy: Liebherr 35 t i 70 t z operatorem. Silosy, łodzie, domki, pomoc drogowa. Firma rodzinna od 2000 r. Tel. 604 079 734.'
    og=f'https://www.odnovastudio.com/p/dzwig-suwalki-w{nr}/og.jpg'
    return f'''<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{t}</title><meta name="description" content="{d}"><meta name="robots" content="noindex,nofollow"><!-- przy wdrożeniu usunąć noindex i dodać: <link rel="canonical" href="{Z}/"> -->
<meta name="theme-color" content="{kolor}"><meta property="og:type" content="website"><meta property="og:locale" content="pl_PL"><meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:image" content="{og}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' rx='16' fill='%23FBC02D'/%3E%3Cg transform='translate(7 5) scale(.88)'%3E%3Cpath d='M9 95 94 14l10 10-77 89z'/%3E%3Cpath d='M99 20v46a12 12 0 1 1-12 12' fill='none' stroke='%23000' stroke-width='12'/%3E%3C/g%3E%3C/svg%3E">
{"".join(f'<link rel="preload" href="../dzwig-suwalki/font/{f}.woff2" as="font" type="font/woff2" crossorigin>' for f in preload)}
<script>document.documentElement.className='js'</script><style>{css}</style><script type="application/ld+json">{ld()}</script></head>
<body id="gora"><a class="skip" href="#tresc">Przejdź do treści</a>{HEAD}<main id="tresc">{body}</main>{stopka()}<script src="../dzwig-suwalki/js/wspolne.js" defer></script>{js}</body></html>'''
