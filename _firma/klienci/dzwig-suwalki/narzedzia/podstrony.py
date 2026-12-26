"""Podstrony: Gołdap, koszt wynajmu, poradnik. Uruchamiać PO ulepsz.py --na-zywo: python -X utf8 podstrony.py
Szablon = dzwig-olecko/index.html z żywego repo. Dopisuje też linki w pozostałych podstronach i sitemap (można uruchamiać wielokrotnie).
Zasada: zero wymyślonych cen i zleceń; kwoty tylko od taty."""
import re,os,json,html
from PIL import Image
from tresc import GAL
O=os.path.expanduser('~/Documents/GitHub/dzwig-suwalki');Z='https://www.dzwigsuwalki.pl';D='2026-12-23';V='20261226'
rd=lambda f:open(O+'/'+f,encoding='utf8').read()
def zap(f,t):
    os.makedirs(os.path.dirname(O+'/'+f) or O,exist_ok=True);open(O+'/'+f,'w',encoding='utf8',newline='\n').write(t)
POD={n:t for n,_,t in GAL}
LG='          <li><a href="/dzwig-goldap/">Dźwig Gołdap</a></li>\n'
LK='          <li><a href="/ile-kosztuje-wynajem-dzwigu/">Ile kosztuje wynajem</a></li>\n          <li><a href="/poradnik/">Poradnik</a></li>\n'
def linki(s):
    "stopka i kafle miejscowości"
    if '<li><a href="/dzwig-goldap/">' not in s:
        s,c=re.subn(r'( *<li><a href="/dzwig-olecko/">Dźwig Olecko</a></li>\n)',lambda m:m[1]+LG,s);assert c==1
    if '<li><a href="/poradnik/">' not in s:
        s,c=re.subn(r'( *<li><a href="/pomoc-drogowa-dzwig/">Pomoc drogowa z dźwigiem</a></li>\n)',lambda m:m[1]+LK,s);assert c==1
    return s
def kafel(h,t):return f'      <a class="related-card" href="{h}"><span>{t}</span><span class="arrow">→</span></a>\n'
US=[('/montaz-silosow-konstrukcji/','Montaż silosów i konstrukcji'),('/transport-lodzi-jachtow/','Łodzie i jachty'),('/przenoszenie-domkow-modulowych/','Domki, moduły, kontenery'),('/pomoc-drogowa-dzwig/','Pomoc drogowa z dźwigiem')]
MI=[('/','Dźwig Suwałki'),('/dzwig-augustow/','Dźwig Augustów'),('/dzwig-sejny/','Dźwig Sejny'),('/dzwig-olecko/','Dźwig Olecko'),('/dzwig-goldap/','Dźwig Gołdap')]
KOSZT=('/ile-kosztuje-wynajem-dzwigu/','Ile kosztuje wynajem dźwigu')
PO=[('/poradnik/jak-przygotowac-miejsce-dla-dzwigu/','Jak przygotować miejsce dla dźwigu'),('/poradnik/dzwig-35-czy-70-ton/','Dźwig 35 czy 70 ton'),('/poradnik/przeniesienie-domku-letniskowego/','Przeniesienie domku letniskowego'),('/poradnik/dzwig-na-budowie-domu/','Dźwig na budowie domu')]
def zobacz(url,grupy):
    g=''
    for n,l in grupy:g+=f'    <p class="related-label">{n}</p>\n    <div class="related-grid">\n'+''.join(kafel(*x) for x in l if x[0]!=url)+'    </div>\n'
    return '<section class="section">\n  <div class="container">\n    <p class="section-kicker">Zobacz też</p>\n    <h2 class="section-title">Warto przeczytać</h2>\n'+g+'  </div>\n</section>\n\n'
def galeria(l):
    f=''
    for n in l:
        w,h=Image.open(f'{O}/assets/img/webp/{n}.webp').size
        f+=f'      <figure class="gallery-item" data-group="portfolio" data-full="/assets/img/webp/{n}.webp">\n        <img src="/assets/img/webp/{n}-s.webp" alt="{html.escape(POD[n])}" loading="lazy" width="{w}" height="{h}">\n        <figcaption>{POD[n]}</figcaption>\n      </figure>\n'
    return '<section class="section section-dark" id="realizacje">\n  <div class="container">\n    <p class="section-kicker">Realizacje</p>\n    <h2 class="section-title">Zdjęcia z naszej pracy</h2>\n    <div class="gallery">\n'+f+'    </div>\n  </div>\n</section>\n\n'
FIRMA={"@type":"LocalBusiness","@id":Z+"/#firma","name":"Usługi Dźwigowe Andrzej Popiel","telephone":"+48604079734","address":{"@type":"PostalAddress","streetAddress":"Krzywólka 24A","addressLocality":"Suwałki","postalCode":"16-400","addressRegion":"podlaskie","addressCountry":"PL"}}
DATY={}
SZ=linki(rd('dzwig-olecko/index.html'))
def strona(url,title,opis,h1,krotko,kicker,sub,foto,tresc,gal,grupy,graf,okr=(),faq=(),data=None):
    if data:DATY[url]=data
    s=SZ;u=Z+url;num=foto[1:]
    def r(p,z):
        nonlocal s
        s,c=re.subn(p,lambda m:z,s,flags=re.S);assert c==1,(c,p)
    T=html.escape(title);Op=html.escape(opis);assert len(opis)<=165,(len(opis),url);assert len(title)<=66,(len(title),url)
    r(r'<title>.*?</title>',f'<title>{T}</title>');r(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{Op}">')
    r(r'<link rel="canonical"[^>]*>',f'<link rel="canonical" href="{u}">')
    for k,v in(('title',T),('description',Op),('url',u),('image',f'{Z}/assets/img/galeria/galeria-{num}.jpg')):r(rf'<meta property="og:{k}" content="[^"]*">',f'<meta property="og:{k}" content="{v}">')
    r(r'<link rel="stylesheet" href="/assets/css/style.css[^"]*">',f'<link rel="stylesheet" href="/assets/css/style.css?v={V}">')
    r(r'<script src="/assets/js/script.js[^"]*"></script>\n<script src="[^"]*zadzwon.js[^"]*" defer></script>',f'<script src="/assets/js/script.js?v={V}"></script>\n<script src="/assets/js/zadzwon.js?v={V}" defer></script>')
    drog=[('Strona główna','/'),*okr,(krotko,url)]
    G=[{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":Z+h} for i,(n,h) in enumerate(drog)]}]
    if graf=='artykul':G.append({"@type":"Article","headline":h1,"description":opis,"inLanguage":"pl","datePublished":D,"dateModified":D,"image":f'{Z}/assets/img/galeria/galeria-{num}.jpg',"mainEntityOfPage":u,"author":FIRMA,"publisher":FIRMA})
    elif graf:G.append({"@type":"Service","name":h1,"serviceType":"Usługi dźwigowe","provider":FIRMA,"url":u,"description":opis,"areaServed":graf})
    if faq:G.append({"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq]})
    r(r'<script type="application/ld\+json">.*?</script>','<script type="application/ld+json">\n'+json.dumps({"@context":"https://schema.org","@graph":G},ensure_ascii=False,indent=1)+'\n</script>')
    ok=' '.join(f'<a href="{h}">{n}</a> <span>/</span>' for n,h in drog[:-1])
    dol=' <a href="#realizacje" class="btn btn-ghost">Zobacz zdjęcia</a>' if gal else ''
    hero=f'''<section class="subhero">
  <div class="hero-bg">
    <img src="/assets/img/webp/{foto}.webp" alt="{html.escape(POD[foto])}" loading="eager" fetchpriority="high">
    <div class="hero-overlay"></div>
  </div>
  <div class="container subhero-content">
    <nav class="breadcrumbs" aria-label="Okruszki">{ok} {krotko}</nav>
    <p class="hero-kicker">{kicker}</p>
    <h1>{h1}</h1>
    <p class="hero-sub">{sub}</p>
    <div class="hero-cta">
      <a href="tel:604079734" class="btn btn-primary">Zadzwoń: 604 079 734</a>{dol}
    </div>
  </div>
</section>

'''
    if faq:tresc+='\n<h2>Częste pytania</h2>\n<div class="faq-list">'+''.join(f'<details class="faq-item"><summary>{q}</summary><p>{a}</p></details>' for q,a in faq)+'</div>'
    aside=re.search(r'    <aside class="side-card">.*?</aside>\n',s,re.S)[0]
    art=f'<section class="section">\n  <div class="container article-grid">\n    <article class="prose">\n{tresc.strip()}\n    </article>\n{aside}  </div>\n</section>\n\n'
    r(r'<section class="subhero">.*?(?=<section class="section cennik">)',hero+art+(galeria(gal) if gal else '')+zobacz(url,grupy))
    zap(url.strip('/')+'/index.html',s)
    return url
def lista(*x):return '<ul class="check-list">'+''.join(f'<li>{i}</li>' for i in x)+'</ul>'
CENA='<a href="/ile-kosztuje-wynajem-dzwigu/">od czego zależy koszt wynajmu dźwigu</a>'
NOWE=[]
NOWE.append(strona('/dzwig-augustow/','Dźwig Augustów – wynajem dźwigu 35 t i 70 t | Andrzej Popiel','Wynajem dźwigu z operatorem w Augustowie i powiecie: żurawie Liebherr 35 t i 70 t. Budowy, łodzie, domki, pomoc drogowa. Tel. 604 079 734.','Usługi dźwigowe Augustów','Dźwig Augustów','Augustów • powiat augustowski','Dźwigi samojezdne Liebherr 35&nbsp;t i&nbsp;70&nbsp;t z operatorem dla firm i klientów prywatnych z Augustowa i okolic. Wycenę podajemy przez telefon.','g32',f'''
<p><strong>Krótko:</strong> dojeżdżamy do Augustowa dźwigiem 35 t albo 70 t, zawsze z operatorem. Baza jest ok. 35 km dalej, pod Suwałkami. Zadzwoń pod <a href="tel:604079734">604 079 734</a> i powiedz, co trzeba podnieść, a podamy termin i całą cenę z dojazdem.</p>
<h2>Wynajem dźwigu w Augustowie: 35 czy 70 ton</h2>
<div class="table-wrap"><table>
<thead><tr><th>Żuraw samojezdny</th><th>Kiedy go wybrać</th></tr></thead>
<tbody>
<tr><td><strong>Liebherr LTM 1035</strong> (35 t)</td><td>Lżejsze elementy i dobry dojazd blisko miejsca pracy. Jest mniejszy, więc łatwiej wjedzie na ciasną działkę.</td></tr>
<tr><td><strong>Liebherr LTM 1070</strong> (70 t)</td><td>Cięższe silosy, moduły i konstrukcje albo praca, przy której dźwig musi stać dalej od ładunku, na przykład od brzegu jeziora.</td></tr>
</tbody></table></div>
<p>Podane tony to udźwig maksymalny, tuż przy maszynie. Im dalej od niej, tym mniej można podnieść. Wyjaśniamy to w poradniku <a href="/poradnik/dzwig-35-czy-70-ton/">dźwig 35 czy 70 ton</a>.</p>
<h2>Łodzie, jachty i domki nad jeziorami</h2>
<p>Augustów to miasto jezior i Kanału Augustowskiego, dlatego dużo pracy jest tu przy łodziach i domkach. <a href="/transport-lodzi-jachtow/">Wodujemy i wyciągamy łodzie oraz jachty</a>, także tam, gdzie nie ma wygodnego zjazdu do wody. <a href="/przenoszenie-domkow-modulowych/">Ustawiamy też domki letniskowe i całoroczne, moduły oraz kontenery</a>.</p>
<p>Nad wodą najważniejszy jest grunt. Podpory dźwigu mocno naciskają na ziemię, a brzeg bywa podmokły. Wyślij zdjęcie dojazdu i brzegu, wtedy łatwiej ocenić, gdzie dźwig może stanąć.</p>
<h2>Budowy, firmy i gospodarstwa</h2>
{lista('<a href="/poradnik/dzwig-na-budowie-domu/">wiązary dachowe, stropy i materiały na budowie domu</a>,','<a href="/montaz-silosow-konstrukcji/">montaż silosów, zbiorników i konstrukcji stalowych</a>,','przeładunek maszyn i materiałów budowlanych,','montaż reklam i konstrukcji na wysokości,','<a href="/pomoc-drogowa-dzwig/">stawianie przewróconych pojazdów i maszyn</a>.')}
<h2>Co podać przez telefon</h2>
<ol class="step-list">
<li>Co podnosimy i ile to waży.</li>
<li>Na jaką wysokość i jak daleko od miejsca, gdzie może stanąć dźwig.</li>
<li>Adres oraz informację, jaki jest wjazd i grunt.</li>
<li>Termin, na którym Ci zależy.</li>
</ol>
<h2>Okolice Augustowa</h2>
<p>Dojeżdżamy także do pobliskich gmin: Bargłów Kościelny, Lipsk, Nowinka, Płaska i Sztabin.</p>
''',['g02','g01','g25','g41'],[('Usługi',US),('Miejscowości',MI),('Poradnik',[KOSZT]+PO[:2])],["Augustów","powiat augustowski","Bargłów Kościelny","Lipsk","Nowinka","Płaska","Sztabin"],(),[
('Ile kosztuje wynajem dźwigu w Augustowie?','Cena zależy od wielkości dźwigu, czasu pracy, dojazdu i warunków na miejscu. Do Augustowa mamy ok. 35 km i ten dojazd doliczamy do wyceny. Całą cenę podajemy przed zleceniem.'),
('Czy dźwig przyjeżdża z operatorem?','Tak, zawsze. Nie musisz szukać osoby z uprawnieniami.'),
('Czy wynajmujecie też żurawie?','Tak. Dźwig samojezdny i żuraw samojezdny to ta sama maszyna. Mamy dwa: Liebherr 35 t i 70 t.'),
('Czy możecie zwodować łódź w Augustowie?','Tak, jeśli dźwig ma dojazd i twarde miejsce na podpory blisko wody. Podaj masę i długość łodzi oraz wyślij zdjęcie miejsca.')],data='2026-12-26'))
NOWE.append(strona('/dzwig-goldap/','Dźwig Gołdap – dźwigi z operatorem, 35 t i 70 t | Andrzej Popiel','Usługi dźwigowe w Gołdapi i powiecie gołdapskim: Dubeninki, Banie Mazurskie. Dźwigi Liebherr 35 t i 70 t z operatorem. Tel. 604 079 734.','Usługi dźwigowe Gołdap','Dźwig Gołdap','Gołdap • powiat gołdapski','Dźwigi samojezdne Liebherr 35&nbsp;t i&nbsp;70&nbsp;t z operatorem dla firm, rolników i klientów prywatnych z Gołdapi i okolic.','g09',f'''
<h2>Dźwig z operatorem – Gołdap i okolice</h2>
<p>Potrzebujesz dźwigu w Gołdapi? Nasza baza jest pod Suwałkami, ok. 55 km drogą od Gołdapi. Przyjeżdżamy jednym z dwóch dźwigów: Liebherr LTM 1035 (35 t) albo LTM 1070 (70 t). Operator jest zawsze w komplecie.</p>
<p>Który dźwig przyjedzie, zależy od masy ładunku i od tego, jak blisko da się podjechać. Różnicę wyjaśniamy w poradniku <a href="/poradnik/dzwig-35-czy-70-ton/">dźwig 35 czy 70 ton</a>.</p>
<h2>W czym pomagamy</h2>
{lista('<a href="/montaz-silosow-konstrukcji/">montaż silosów, zbiorników i konstrukcji stalowych</a>, także w gospodarstwach,','<a href="/poradnik/dzwig-na-budowie-domu/">wiązary dachowe, stropy i materiały na budowie domu</a>,','<a href="/przenoszenie-domkow-modulowych/">rozładunek i ustawienie domków, modułów i kontenerów</a>,','<a href="/transport-lodzi-jachtow/">podnoszenie i wodowanie łodzi oraz jachtów</a>,','<a href="/pomoc-drogowa-dzwig/">stawianie przewróconych pojazdów i maszyn</a>,','przeładunek maszyn, montaż reklam i elementów na wysokości.')}
<h2>Dojazd i koszt</h2>
<p>Dojazd do Gołdapi doliczamy do wyceny, a całą cenę podajemy przed zleceniem. Przy tej odległości opłaca się dobrze zaplanować dzień: jeśli masz do podniesienia kilka rzeczy, powiedz o wszystkich od razu. Opisaliśmy też, {CENA}.</p>
<h2>Okolice Gołdapi</h2>
<p>Dojeżdżamy do całego powiatu gołdapskiego, czyli do gmin Gołdap, Dubeninki i Banie Mazurskie. Po drodze mamy Filipów i Przerośl.</p>
<h2>Co podać przez telefon</h2>
<p>Wystarczą cztery rzeczy: co podnosimy, ile waży, na jaką wysokość i jak daleko od miejsca, gdzie może stanąć dźwig. Zdjęcie miejsca bardzo pomaga.</p>
''',['g17','g25','g08','g23'],[('Usługi',US),('Miejscowości',MI),('Poradnik',[KOSZT]+PO[:2])],["Gołdap","powiat gołdapski","Dubeninki","Banie Mazurskie"]))
NOWE.append(strona(KOSZT[0],'Ile kosztuje wynajem dźwigu z operatorem? | Dźwig Suwałki','Od czego zależy cena wynajmu dźwigu z operatorem: udźwig, czas pracy, dojazd i warunki na miejscu. Co podać, żeby od razu dostać wycenę. Suwałki i okolice.','Ile kosztuje wynajem dźwigu?','Ile kosztuje wynajem dźwigu','Suwałki i okolice','Od czego zależy cena, o co zapytać przed zamówieniem i jak nie przepłacić.','g17','''
<p><strong>Krótko:</strong> cena zależy od czterech rzeczy: wielkości dźwigu, czasu pracy, dojazdu i warunków na miejscu. U nas podajesz szczegóły przez telefon i znasz całą cenę przed zleceniem.</p>
<h2>Od czego zależy cena</h2>
<div class="table-wrap"><table>
<thead><tr><th>Co wpływa</th><th>Dlaczego</th></tr></thead>
<tbody>
<tr><td><strong>Wielkość dźwigu</strong></td><td>Dźwig 70 t kosztuje więcej niż 35 t. O wyborze decyduje nie tylko masa, ale też odległość od ładunku.</td></tr>
<tr><td><strong>Czas pracy</strong></td><td>Liczy się nie samo podnoszenie, ale też rozstawienie na podporach, podpięcie ładunku i złożenie dźwigu.</td></tr>
<tr><td><strong>Dojazd</strong></td><td>Nasza baza jest pod Suwałkami. Im dalej od niej, tym większy udział dojazdu w cenie.</td></tr>
<tr><td><strong>Warunki na miejscu</strong></td><td>Miękki grunt, ciasny wjazd, linie energetyczne lub praca z drogi wydłużają zlecenie.</td></tr>
</tbody></table></div>
<h2>Dlaczego nie ma tu cennika</h2>
<p>Dwa zlecenia o tej samej masie mogą wymagać różnych dźwigów. Element, który da się podnieść tuż przy dźwigu, to inna praca niż ten sam element przenoszony nad domem. Jedna kwota na stronie wprowadzałaby w błąd, dlatego wyceniamy konkretne zlecenie.</p>
<h2>Co podać, żeby od razu dostać wycenę</h2>
<ol class="step-list">
<li>Co trzeba podnieść i ile to waży. Masę znajdziesz w dokumentacji, na tabliczce albo u producenta.</li>
<li>Wymiary ładunku.</li>
<li>Na jaką wysokość i jak daleko od miejsca, gdzie stanie dźwig.</li>
<li>Adres oraz informację, jaki jest wjazd i grunt.</li>
<li>Termin i zdjęcie miejsca, jeśli możesz je zrobić.</li>
</ol>
<h2>Jak nie przepłacić</h2>
<ul class="check-list">
<li><strong>Przygotuj wszystko przed przyjazdem.</strong> Wolny wjazd i gotowe miejsce skracają pracę. Zobacz, <a href="/poradnik/jak-przygotowac-miejsce-dla-dzwigu/">jak przygotować miejsce dla dźwigu</a>.</li>
<li><strong>Połącz kilka prac.</strong> Dojazd płacisz raz, więc podnieś przy okazji wszystko, co czeka.</li>
<li><strong>Zapewnij pomoc na dole.</strong> Ustal wcześniej, kto odbierze i ustawi ładunek.</li>
<li><strong>Nie zamawiaj za dużego dźwigu.</strong> Czasem 35 t wystarczy, jeśli da się podjechać bliżej. Zobacz <a href="/poradnik/dzwig-35-czy-70-ton/">35 czy 70 ton</a>.</li>
</ul>
<h2>O co zapytać każdą firmę</h2>
<p>Porównujesz oferty? Zapytaj, czy cena jest netto czy brutto, czy obejmuje dojazd i operatora oraz od kiedy liczy się czas pracy. Niska stawka za godzinę nie zawsze oznacza niższy rachunek.</p>
''',None,[('Poradnik',PO),('Miejscowości',MI)],["Suwałki","powiat suwalski","Augustów","Sejny","Olecko","Gołdap"],(),[
('Czy operator jest w cenie?','Tak. Dźwigi wynajmujemy razem z operatorem, więc nie szukasz osoby z uprawnieniami.'),
('Czy dojazd jest płatny osobno?','Koszt dojazdu doliczamy do wyceny. Całą cenę podajemy przed zleceniem.'),
('Czy wycena zobowiązuje do zamówienia?','Nie. Zadzwoń pod 604 079 734, opisz zlecenie i zdecyduj spokojnie.')]))
PR=[('Poradnik','/poradnik/')]
def art(url,title,opis,h1,krotko,sub,foto,tresc,gal):
    NOWE.append(strona(url,title,opis,h1,krotko,'Poradnik',sub,foto,tresc,gal,[('Poradnik',[KOSZT]+PO),('Usługi',US)],'artykul',PR))
art(PO[0][0],'Jak przygotować miejsce dla dźwigu? Lista | Dźwig Suwałki','Wjazd, grunt pod podpory, linie energetyczne i zgoda na zajęcie drogi. Lista rzeczy do sprawdzenia przed przyjazdem dźwigu na działkę lub budowę.','Jak przygotować miejsce dla dźwigu','Jak przygotować miejsce','Co sprawdzić na działce lub budowie, zanim przyjedziemy.','g04','''
<p>Dobrze przygotowane miejsce to krótsza praca i mniej niespodzianek. Większość rzeczy sprawdzisz w kwadrans.</p>
<h2>1. Wjazd</h2>
<p>Dźwig samojezdny jest większy i dużo cięższy od zwykłej ciężarówki. Zmierz bramę i najwęższe miejsce na drodze dojazdowej. Zwróć uwagę na ostre zakręty, niskie gałęzie, przewody nad wjazdem oraz mostki i przepusty. Jeśli masz wątpliwości, wyślij nam zdjęcia.</p>
<h2>2. Grunt pod podpory</h2>
<p>Podczas pracy dźwig stoi na wysuniętych podporach, które mocno naciskają na ziemię. Najlepszy jest teren równy i utwardzony. Powiedz nam, jeśli w pobliżu jest:</p>
<ul class="check-list">
<li>świeżo zasypany wykop,</li>
<li>szambo, studnia, kanał lub piwnica,</li>
<li>skarpa albo brzeg wykopu,</li>
<li>grunt podmokły, na przykład po roztopach lub przy jeziorze.</li>
</ul>
<h2>3. Linie energetyczne</h2>
<p>To najważniejszy punkt. Przepisy o bezpieczeństwie robót budowlanych (rozporządzenie z 6 lutego 2003 r., § 55) określają minimalne odległości od linii napowietrznych. Przy dźwigu mierzy się je do najdalej wysuniętego punktu, razem z ładunkiem.</p>
<div class="table-wrap"><table>
<thead><tr><th>Napięcie linii</th><th>Minimalna odległość w poziomie</th></tr></thead>
<tbody>
<tr><td>do 1 kV</td><td>3 m</td></tr>
<tr><td>powyżej 1 do 15 kV</td><td>5 m</td></tr>
<tr><td>powyżej 15 do 30 kV</td><td>10 m</td></tr>
<tr><td>powyżej 30 do 110 kV</td><td>15 m</td></tr>
<tr><td>powyżej 110 kV</td><td>30 m</td></tr>
</tbody></table></div>
<p>Nie wiesz, jaka to linia? Zrób zdjęcie słupa i powiedz o tym przy zamówieniu. Gdy odległości nie da się zachować, trzeba to wcześniej uzgodnić z operatorem sieci.</p>
<h2>4. Praca z drogi lub chodnika</h2>
<p>Jeśli dźwig ma stanąć na drodze publicznej albo chodniku, zwykle potrzebna jest zgoda zarządcy drogi na zajęcie pasa drogowego. Czasem trzeba też mieć projekt organizacji ruchu. Zajmij się tym co najmniej miesiąc wcześniej, bo formalności trwają.</p>
<h2>5. Ładunek i ludzie</h2>
<ul class="check-list">
<li>Sprawdź masę i wymiary ładunku.</li>
<li>Usuń z niego luźne części.</li>
<li>Przygotuj miejsce, w którym ma stanąć.</li>
<li>Ustal, kto pomoże na dole. Pod ładunkiem nikt nie może stać ani przechodzić.</li>
<li>Odsuń samochody i zadbaj, żeby dzieci i zwierzęta były daleko.</li>
</ul>
<h2>6. Pogoda</h2>
<p>Silny wiatr może przerwać pracę, zwłaszcza przy dużych i lekkich elementach. O tym, czy można bezpiecznie podnosić, decyduje operator. Dobrze mieć zapasowy termin.</p>
''',['g18','g28','g36','g20'])
art(PO[1][0],'Dźwig 35 czy 70 ton? Jak dobrać | Dźwig Suwałki','Dlaczego dźwig 35 t nie zawsze podniesie 35 ton? Prosto o wysięgu, masie ładunku i wyborze między dźwigiem 35 t a 70 t.','Dźwig 35 czy 70 ton: który wybrać?','35 czy 70 ton','Dlaczego lekki ładunek czasem wymaga dużego dźwigu.','g39','''
<p><strong>Krótko:</strong> nie patrz tylko na masę. Równie ważne jest to, jak daleko od dźwigu trzeba przenieść ładunek.</p>
<h2>Co znaczy „35 ton”</h2>
<p>Liczba w nazwie to udźwig maksymalny. Dźwig osiąga go tylko przy najkrótszym wysięgu, gdy ładunek wisi tuż obok niego. Im dalej, tym mniej może podnieść.</p>
<p>To jak z wiadrem wody. Przy ciele niesiesz je bez trudu, ale na wyprostowanej ręce szybko robi się ciężkie. Z dźwigiem jest tak samo: zbyt ciężki ładunek zbyt daleko mógłby go przewrócić.</p>
<h2>Trzy liczby, które decydują</h2>
<ol class="step-list">
<li><strong>Masa</strong> ładunku, razem z hakiem, zawiesiami i trawersą.</li>
<li><strong>Wysięg</strong>, czyli odległość w poziomie od środka obrotu dźwigu do ładunku. Liczy się najdalszy punkt, w którym ładunek się znajdzie.</li>
<li><strong>Wysokość</strong>, na którą trzeba go podnieść, także ponad przeszkodami.</li>
</ol>
<p>Operator sprawdza te liczby w tabeli udźwigów konkretnego dźwigu.</p>
<h2>Kiedy zwykle wystarczy 35 t</h2>
<ul class="check-list">
<li>lżejsze elementy i dobry dojazd blisko miejsca pracy,</li>
<li>rozładunek materiałów i mniejszych maszyn,</li>
<li>typowe prace na działkach i placach budowy.</li>
</ul>
<h2>Kiedy lepiej wziąć 70 t</h2>
<ul class="check-list">
<li>ciężkie silosy, zbiorniki, moduły i prefabrykaty,</li>
<li>dźwig musi stać daleko, na przykład przed domem, a ładunek trafia za dom,</li>
<li>trzeba sięgnąć wysoko i daleko jednocześnie.</li>
</ul>
<h2>Nie znasz masy? Oszacuj</h2>
<p>Pomnóż objętość w metrach sześciennych przez masę materiału:</p>
<div class="table-wrap"><table>
<thead><tr><th>Materiał</th><th>1 m³ waży około</th></tr></thead>
<tbody>
<tr><td>żelbet</td><td>2,5 t</td></tr>
<tr><td>granit (głaz)</td><td>2,6–2,7 t</td></tr>
<tr><td>stal</td><td>7,85 t</td></tr>
<tr><td>woda, na przykład w zbiorniku</td><td>1 t</td></tr>
</tbody></table></div>
<p>To tylko przybliżenie do rozmowy. Do samego podnoszenia potrzebna jest pewna masa, z dokumentów lub od producenta. Pamiętaj, że w zbiorniku lub łodzi może zostać woda.</p>
<h2>Nie musisz wybierać sam</h2>
<p>Zadzwoń i opisz zlecenie, a dobierzemy dźwig. Mamy oba <a href="/#sprzet">żurawie samojezdne w Suwałkach</a>: Liebherr LTM 1035 i LTM 1070.</p>
''',['g07','g13','g22','g37'])
art(PO[2][0],'Przeniesienie domku letniskowego dźwigiem | Dźwig Suwałki','Jak przenieść domek letniskowy lub moduł dźwigiem: czy konstrukcja to wytrzyma, co przygotować, jak wygląda dzień pracy i od czego zależy koszt.','Przeniesienie domku letniskowego dźwigiem','Przeniesienie domku','Czy się da, co przygotować i jak to wygląda krok po kroku.','g25','''
<p>Domek nie zawsze trzeba rozbierać. Jeśli ma sztywną konstrukcję i da się do niego dojechać, często można go podnieść w całości, przewieźć i postawić w nowym miejscu.</p>
<h2>Czy Twój domek się nadaje</h2>
<ul class="check-list">
<li><strong>Najłatwiej:</strong> domki modułowe i całoroczne na ramie oraz kontenery. Są projektowane z myślą o transporcie i zwykle mają punkty podnoszenia.</li>
<li><strong>Do sprawdzenia:</strong> domki drewniane na bloczkach lub legarach. Liczy się stan belek pod podłogą, bo to na nich opiera się całość.</li>
<li><strong>Zwykle nie:</strong> budynki murowane i trwale związane z fundamentem oraz domki ze spróchniałą podstawą.</li>
</ul>
<p>Na początek wyślij zdjęcia z każdej strony, a jeśli się da, także spod podłogi.</p>
<h2>Co przygotować</h2>
<ol class="step-list">
<li><strong>Odłącz media:</strong> prąd, wodę, kanalizację i gaz. Prąd i gaz zostaw osobie z uprawnieniami.</li>
<li><strong>Opróżnij domek.</strong> Meble i sprzęty dokładają masy, a podczas podnoszenia mogą się przesunąć.</li>
<li><strong>Zdemontuj dodatki:</strong> taras, schodki, komin, antenę i rynny, jeśli wystają.</li>
<li><strong>Przygotuj nowe miejsce:</strong> równe i wypoziomowane bloczki, płytę albo stopy.</li>
<li><strong>Zapewnij dojazd</strong> w obu miejscach. Pomoże lista: <a href="/poradnik/jak-przygotowac-miejsce-dla-dzwigu/">jak przygotować miejsce dla dźwigu</a>.</li>
</ol>
<h2>Jak wygląda praca</h2>
<ol class="step-list">
<li>Dźwig staje na podporach, możliwie blisko domku.</li>
<li>Podpinamy zawiesia tak, żeby nie zgnieść ścian ani dachu.</li>
<li>Domek unosi się na kilka centymetrów i sprawdzamy, czy wisi równo.</li>
<li>Ustawiamy go na pojeździe albo od razu w nowym miejscu, jeśli jest w zasięgu.</li>
<li>Na koniec stawiamy domek na podporach i sprawdzamy poziom.</li>
</ol>
<h2>Transport i formalności</h2>
<p>Domki są często szersze niż 2,55 m, czyli przekraczają zwykłą dopuszczalną szerokość pojazdu. Taki przejazd wymaga zezwolenia i zaplanowania trasy. Postawienie domku w nowym miejscu może też wymagać zgłoszenia lub pozwolenia. Zapytaj o to w starostwie albo urzędzie miasta, zanim zamówisz transport.</p>
<h2>Ile to kosztuje</h2>
<p>Najwięcej zależy od masy i wymiarów domku, dojazdu w obu miejscach i długości trasy. Zobacz, '''+CENA+'''. Więcej o samej usłudze: <a href="/przenoszenie-domkow-modulowych/">przenoszenie domków i modułów</a>.</p>
''',['g26','g27','g36'])
art(PO[3][0],'Dźwig na budowie domu: kiedy się przydaje | Dźwig Suwałki','Wiązary dachowe, strop, belki i palety na piętro. Kiedy dźwig na budowie domu się opłaca i jak zaplanować jego przyjazd, żeby nie płacić za czekanie.','Dźwig na budowie domu: kiedy się przydaje','Dźwig na budowie domu','Do czego go użyć i jak zaplanować jeden przyjazd zamiast trzech.','g41','''
<p>Przy budowie domu dźwig zwykle nie jest potrzebny codziennie. Przydaje się w kilku momentach, w których zastępuje wiele godzin noszenia i pozwala bezpiecznie ustawić duże elementy.</p>
<h2>Kiedy zamówić dźwig</h2>
<ul class="check-list">
<li><strong>Wiązary dachowe.</strong> Długie i wiotkie, więc trzeba je podnosić ostrożnie, pionowo i od razu stężać.</li>
<li><strong>Strop z płyt lub ciężkich belek.</strong> Płyty podaje się wprost na ściany.</li>
<li><strong>Stalowe belki i słupy.</strong> Na przykład podciąg nad salonem.</li>
<li><strong>Palety na strop lub dach.</strong> Bloczki, dachówka, wełna. Sprawdź z kierownikiem budowy, gdzie strop może przyjąć taki ciężar.</li>
<li><strong>Duże okna i szyby,</strong> gdy nie da się ich wnieść.</li>
<li><strong>Zbiorniki i szamba betonowe,</strong> gdy dostawca nie ma własnego rozładunku.</li>
<li><strong>Ogród na koniec:</strong> głazy, duże donice, altana.</li>
</ul>
<h2>HDS czy dźwig</h2>
<p>Do zdjęcia palet z samochodu często wystarczy HDS, czyli ciężarówka z żurawikiem. Dźwig samojezdny jest potrzebny, gdy trzeba sięgnąć wyżej lub dalej albo gdy element jest cięższy. Przy wiązarach ważne jest też precyzyjne ustawienie.</p>
<h2>Jak zaplanować przyjazd</h2>
<ol class="step-list">
<li><strong>Umów termin z ekipą i dostawcą.</strong> Dźwig, materiał i ludzie muszą być tego samego dnia.</li>
<li><strong>Zostaw miejsce przy domu.</strong> Hałdy ziemi i palety potrafią zablokować najlepsze ustawienie.</li>
<li><strong>Zasyp wykopy wcześniej</strong> i powiedz nam, gdzie były. Świeży zasyp nie utrzyma podpór.</li>
<li><strong>Połącz prace.</strong> Jeśli podajesz wiązary, od razu wciągnij na górę łaty i dachówkę, o ile konstrukcja na to pozwala.</li>
<li><strong>Miej zapasowy termin</strong> na wypadek silnego wiatru.</li>
</ol>
<h2>Co podać przy zamówieniu</h2>
<p>Podaj masę najcięższego elementu, wysokość budynku i odległość od miejsca, gdzie może stanąć dźwig. Dane o wiązarach i płytach ma producent. Pomoże też rzut działki lub kilka zdjęć.</p>
<p>Zobacz też, '''+CENA+''' i <a href="/poradnik/dzwig-35-czy-70-ton/">który dźwig wybrać</a>.</p>
''',['g18','g30','g24'])
# --- spis poradnika
OP={PO[0][0]:'Wjazd, grunt, linie energetyczne i zgody. Lista przed przyjazdem.',PO[1][0]:'Dlaczego liczy się nie tylko masa, ale też odległość.',PO[2][0]:'Czy się da, co przygotować i jak wygląda praca.',PO[3][0]:'Wiązary, strop, palety na dach. Jak zmieścić się w jednym przyjeździe.',KOSZT[0]:'Od czego zależy cena i jak nie przepłacić.'}
sp='<p>Zebraliśmy odpowiedzi na pytania, które warto zadać przed zamówieniem dźwigu. Piszemy prosto, bez żargonu.</p>\n<div class="post-list">'+''.join(f'<a class="post-item" href="{h}"><strong>{t}</strong><span>{OP[h]}</span></a>' for h,t in [KOSZT]+PO)+'</div>\n<h2>Nie ma tu Twojego pytania?</h2>\n<p>Zadzwoń pod 604 079 734. Powiemy, czy zlecenie da się zrobić i jakim dźwigiem.</p>'
NOWE.append(strona('/poradnik/','Poradnik: wynajem dźwigu bez niespodzianek | Dźwig Suwałki','Praktyczne porady przed zamówieniem dźwigu: koszt wynajmu, wybór 35 czy 70 ton, przygotowanie miejsca, przenoszenie domku i dźwig na budowie domu.','Poradnik: wynajem dźwigu','Poradnik','Dźwig Suwałki','Krótkie i praktyczne odpowiedzi, zanim zamówisz dźwig.','g06',sp,None,[('Usługi',US),('Miejscowości',MI)],None))
# --- linki w treści (26.12): Augustów i żuraw
W_TRESCI=[('transport-lodzi-jachtow','wokół Augustowa, Sejn','wokół Augustowa (zobacz: <a href="/dzwig-augustow/">dźwig w Augustowie</a>), Sejn'),
('montaz-silosow-konstrukcji','Przy wycenie dobierzemy dźwig do konkretnego zlecenia','Oba nasze <a href="/#sprzet">żurawie samojezdne</a> stacjonują pod Suwałkami. Przy wycenie dobierzemy dźwig do konkretnego zlecenia'),
('przenoszenie-domkow-modulowych','albo przeładować go na transport.</p>','albo przeładować go na transport. Domki ustawiamy w Suwałkach i okolicy, także <a href="/dzwig-augustow/">nad jeziorami koło Augustowa</a>.</p>'),
('pomoc-drogowa-dzwig','część z nich z zimy, w trudnych warunkach.</p>','część z nich z zimy, w trudnych warunkach. Oprócz Suwałk jeździmy też <a href="/dzwig-augustow/">dźwigiem do Augustowa</a>.</p>')]
for d,a,b in W_TRESCI:
    f=d+'/index.html';s=rd(f)
    if b not in s:
        assert s.count(a)==1,(d,s.count(a));zap(f,s.replace(a,b))
    DATY['/'+d+'/']='2026-12-26'
# --- linki na starych podstronach
for d in'dzwig-augustow dzwig-olecko dzwig-sejny montaz-silosow-konstrukcji pomoc-drogowa-dzwig przenoszenie-domkow-modulowych transport-lodzi-jachtow'.split():
    f=d+'/index.html';s=linki(rd(f))
    if 'class="related-card" href="/dzwig-goldap/"' not in s:
        i=s.rindex('    </div>',0,s.index('<section class="section cennik">'));dod={'przenoszenie-domkow-modulowych':[PO[2]],'montaz-silosow-konstrukcji':[PO[3]]}.get(d,[])
        s=s[:i]+kafel(*MI[4])+'    </div>\n    <p class="related-label">Poradnik</p>\n    <div class="related-grid">\n'+''.join(kafel(*x) for x in [KOSZT,PO[0],PO[1]]+dod)+s[i:]
    zap(f,s)
s=linki(rd('404.html'));zap('404.html',s)
m=rd('sitemap.xml')
for u in NOWE:
    if f'<loc>{Z}{u}</loc>' not in m:m=m.replace('</urlset>',f'  <url><loc>{Z}{u}</loc><lastmod>{D}</lastmod></url>\n</urlset>')
for u,d in DATY.items():m=re.sub(rf'({re.escape(Z+u)}</loc><lastmod>)[\d-]+',rf'\g<1>{d}',m)
zap('sitemap.xml',m);print('ok',len(NOWE),NOWE)
