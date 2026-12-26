"""W5: kopia obecnej strony (repo dzwig-suwalki) + poprawki 1–7. python -X utf8 ulepsz.py -> p/dzwig-suwalki-w5/; z --na-zywo -> prawdziwe repo dzwig-suwalki (bez commita).
Źródło: zamrożona strona sprzed zmian w oryginal/ (commit 60d70a7)."""
import re,os,html,sys,shutil,glob
from PIL import Image
from tresc import GAL,Z
H=os.path.dirname(os.path.abspath(__file__));P=os.path.abspath(H+'/../../../../p');R=H+'/oryginal';ZYWO='--na-zywo' in sys.argv;V='20261226'
O=os.path.expanduser('~/Documents/GitHub/dzwig-suwalki') if ZYWO else P+'/dzwig-suwalki-w5';os.makedirs(O,exist_ok=True)
rd=lambda f:open(f,encoding='utf8').read()
def zap(f,t):open(f'{O}/{f}','w',encoding='utf8',newline='\n').write(t)
s=rd(R+'/index.html');I='/assets/img/webp/' if ZYWO else '../dzwig-suwalki/img/';F='/assets/video/' if ZYWO else ''
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# --- wersja pokazowa: noindex, bez statystyk, linki do żywych podstron
NS='\n<noscript><style>#gallery .is-extra{display:block}.gallery-more{display:none}</style></noscript>'
if ZYWO:
    r('<link rel="stylesheet" href="/assets/css/style.css">',f'<link rel="stylesheet" href="/assets/css/style.css?v={V}">'+NS)
    r('<meta property="og:image" content="https://www.dzwigsuwalki.pl/assets/img/hero.jpg">','<meta property="og:image" content="https://www.dzwigsuwalki.pl/assets/img/og.jpg">')
    r('<script src="assets/js/script.js"></script>\n<script src="assets/js/zadzwon.js" defer></script>',f'<script src="/assets/js/script.js?v={V}"></script>\n<script src="/assets/js/zadzwon.js?v={V}" defer></script>')
else:
    r('<link rel="canonical" href="https://www.dzwigsuwalki.pl/">','<meta name="robots" content="noindex,nofollow">')
    s=re.sub(r'<!-- Cloudflare Web Analytics -->.*?<!-- End Cloudflare Web Analytics -->\n?','',s,flags=re.S)
    s=re.sub(r'(rel="(?:icon|apple-touch-icon)" href=")/',r'\1'+Z+'/',s)
    r('<link rel="stylesheet" href="/assets/css/style.css">','<link rel="stylesheet" href="style.css">'+NS);r('<a href="/">Dźwig Suwałki</a>','<a href="#top">Dźwig Suwałki</a>')
    s=re.sub(r'href="/(?=[a-z])',f'href="{Z}/',s)
    r('content="https://www.dzwigsuwalki.pl/assets/img/hero.jpg">','content="https://www.odnovastudio.com/p/dzwig-suwalki-w5/og.jpg">')
    r('<script src="assets/js/script.js"></script>\n<script src="assets/js/zadzwon.js" defer></script>','<script src="script.js"></script>')
# --- 1. film na górze (Gemini, z galeria-09; pętla tam i z powrotem: petla.py -> hero.mp4, hero-m.mp4, hero-start.jpg w p/dzwig-suwalki-w5/)
r('<img src="assets/img/hero.jpg" alt="Dźwig samojezdny Liebherr w Suwałkach podczas montażu konstrukcji stalowej" loading="eager" fetchpriority="high">','''<video id="heroFilm" autoplay muted loop playsinline preload="auto" poster="'''+F+'''hero-start.jpg" width="1920" height="1080" role="img" aria-label="Żółty dźwig samojezdny Liebherr przy silosach przemysłowych, widok z góry">
      <source src="'''+F+'''hero-m.mp4" type="video/mp4" media="(max-width: 760px)">
      <source src="'''+F+'''hero.mp4" type="video/mp4">
    </video>
    <script>/* bez filmu, gdy ktoś ogranicza animacje albo oszczędza dane: zostaje pierwszy kadr */
      (function(){var v=document.getElementById("heroFilm"),c=navigator.connection;
      if(matchMedia("(prefers-reduced-motion: reduce)").matches||(c&&c.saveData)){v.removeAttribute("autoplay");v.preload="none";v.pause();return;}
      if("IntersectionObserver" in window)new IntersectionObserver(function(e){if(e[e.length-1].isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){});}else v.pause();}).observe(v);})();</script>''')
r('</head>','<link rel="preload" as="image" href="'+F+'hero-start.jpg" fetchpriority="high">\n</head>')
# --- 2. ikony zamiast emoji
def ik(d,k='ikona'):return f'<svg class="{k}" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>'
IK={'🏗️':'<path d="M3 13h11v4H3zM5 13 18 3v5M18 8a1.8 1.8 0 1 1-1.8 1.8"/><circle cx="6" cy="19" r="2"/><circle cx="11" cy="19" r="2"/>',
'🏭':'<path d="M4 7h6v8l-2 3H6l-2-3zM14 7h6v8l-2 3h-2l-2-3zM4 7l3-3 3 3M14 7l3-3 3 3M3 21h18"/>',
'🏠':'<path d="M5 12v8h14v-8M3 13l9-7 9 7M10 20v-5h4v5M12 6V2"/>',
'⛵':'<path d="M2 13h20l-3 5H6zM6 13V8h6l4 5M9 8V5M3 21h18"/>',
'🚛':'<path d="M2 6h11v10H2zM13 9h5l4 4v3h-9"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>',
'📐':'<path d="M4 3h16v8H4zM12 11v10M8 21h8M8 7h8"/>',
'📦':'<path d="m12 3 8 4v9l-8 5-8-5V7zM4 7l8 4 8-4M12 11v10"/>',
'🪨':'<path d="m3 19 2-8 5-6 6 2 5 7v5zM10 5l2 6-7 4M12 11l9 3"/>'}
for e,d in IK.items():r(f'<div class="service-icon">{e}</div>',f'<div class="service-icon">{ik(d)}</div>')
KI={'📞':'<path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>','✉️':'<path d="M3 5h18v14H3zM3 6l9 7 9-7"/>','📍':'<path d="M12 21s7-6.2 7-12A7 7 0 0 0 5 9c0 5.800 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>','🗺️':'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>'}
for e,d in KI.items():r(f'<div class="contact-icon">{e}</div>',f'<div class="contact-icon">{ik(d)}</div>')
# --- 4 i 5. galeria: 12 najlepszych na start, poprawne podpisy, bez powtórki (galeria-15 = galeria-13), lekkie miniatury
KAT={'p':('przemysl','Przemysł i budowa'),'l':('lodzie','Łodzie i jachty'),'d':('drogowa','Pomoc drogowa'),'z':('zycie','Z życia firmy')}
kol='g32 g26 g03 g13 g30 g10 g05 g11 g01 g14 g22 g19'.split();G=sorted(GAL,key=lambda x:kol.index(x[0]) if x[0] in kol else 99)
def fig(n,alt,cap,tag,att,ex=''):
    w,h=Image.open(f'{P}/dzwig-suwalki/img/{n}.webp').size
    return f'      <figure class="gallery-item{ex}" {att} data-full="{I}{n}.webp">\n        <img src="{I}{n}-s.webp" alt="{html.escape(alt)}" loading="lazy" width="{w}" height="{h}">\n        <figcaption>{cap} <span class="tag">{tag}</span></figcaption>\n      </figure>\n'
nowa=''.join(fig(n,t,t,KAT[k][1],f'data-category="{KAT[k][0]}"','' if i<12 else ' is-hidden is-extra') for i,(n,k,t) in enumerate(G))
s,c=re.subn(r'(<div class="gallery" id="gallery">\n).*?(    </div>\n)',lambda m:m[1]+nowa+m[2]+f'    <div class="gallery-more"><button type="button" class="btn btn-ghost" id="galleryMore">Pokaż wszystkie zdjęcia ({len(G)})</button></div>\n',s,flags=re.S);assert c==1
def his(m):return f'data-full="{I}h{m[1]}.webp">\n        <img src="{I}h{m[1]}-s.webp"'
s,c=re.subn(r'>\n\s*<img src="assets/img/historia/historia-(\d\d)\.jpg"',lambda m:' '+his(m),s);assert c==8
r('assets/img/galeria/fleet-35t.jpg',I+'fleet-35t.webp');r('assets/img/galeria/galeria-13.jpg',I+'g13.webp')
r('alt="Dźwig Liebherr 70 ton przy montażu zbiorników przemysłowych"','alt="Dźwig Liebherr 70 ton przy montażu stalowej konstrukcji"')
# --- 3 i 7. kolejność sekcji: opinie pod zdjęciem, historia niżej
main=s[s.index('<!-- ===== HERO'):s.index('</main>')];cz=re.split(r'(?=<!-- ===== )',main)[1:];S={re.match(r'<!-- ===== (.*?) =====',x)[1]:x for x in cz}
kolej=['HERO','OPINIE','USŁUGI','PARK DŹWIGOWY','O FIRMIE','GALERIA','OBSZAR','HISTORIA FIRMY','FAQ','CENNIK','KONTAKT'];assert set(kolej)==set(S),S.keys()
s=s.replace(main,''.join(S[k] for k in kolej))
r('''      <a href="#o-firmie">O firmie</a>
      <a href="#sprzet">Park dźwigowy</a>
      <a href="#uslugi">Usługi</a>
''','''      <a href="#uslugi">Usługi</a>
      <a href="#sprzet">Park dźwigowy</a>
      <a href="#o-firmie">O firmie</a>
''')
r('<a href="#o-firmie" class="scroll-down"','<a href="#uslugi" class="scroll-down"')
# --- 6. pasek „Zadzwoń” z numerem na telefonie
r('<!-- ===== LIGHTBOX ===== -->','<a class="call-bar" href="tel:604079734">'+ik(KI['📞'])+'Zadzwoń: 604 079 734</a>\n\n<!-- ===== LIGHTBOX ===== -->')
# --- 9. „żuraw Suwałki” (26.12): odpowiedź na początku usług i wyjaśnienie przy sprzęcie
r('<h2 class="section-title">Usługi dźwigowe w Suwałkach</h2>\n','''<h2 class="section-title">Usługi dźwigowe w Suwałkach</h2>
    <p class="section-lead">Szukasz żurawia lub dźwigu w Suwałkach? Mamy dwa żurawie samojezdne Liebherr, 35&nbsp;t i&nbsp;70&nbsp;t. Wynajmujemy je zawsze z operatorem. Zadzwoń: <a href="tel:604079734">604&nbsp;079&nbsp;734</a>, a podamy termin i cenę.</p>
''')
i=s.index('<!-- ===== O FIRMIE');k=s.rindex('  </div>\n</section>',0,i)
s=s[:k]+'''    <div class="crane-note">
      <h3>Żuraw czy dźwig? Chodzi o tę samą maszynę</h3>
      <div class="crane-note-text">
        <p>Fachowa nazwa naszych maszyn to <strong>żuraw samojezdny</strong>. Na budowie prawie każdy mówi na nie „dźwig”, a w przepisach dozoru technicznego dźwig to winda. Możesz używać obu nazw, zrozumiemy.</p>
        <p>Żuraw samojezdny przyjeżdża na własnych kołach, staje na podporach i po pracy odjeżdża. Sprawdza się przy zleceniach na kilka godzin albo dni. Na wielomiesięczną budowę wysokiego budynku wybiera się raczej żuraw wieżowy, a do zdjęcia palet z samochodu często wystarczy HDS.</p>
        <p><a href="/poradnik/dzwig-35-czy-70-ton/">Jak wybrać żuraw: 35 czy 70 ton</a></p>
      </div>
    </div>
'''+s[k:]
r('"name": "Wynajem dźwigu samojezdnego 35 t z operatorem"','"name": "Wynajem dźwigu (żurawia samojezdnego) 35 t z operatorem"');r('"name": "Wynajem dźwigu samojezdnego 70 t z operatorem"','"name": "Wynajem dźwigu (żurawia samojezdnego) 70 t z operatorem"')
s=s.replace('Wynajem dźwigu w Suwałkach: Liebherr 35 t i 70 t z operatorem, firma rodzinna od 2000 r. Montaż, łodzie, domki, pomoc drogowa. Wycena od ręki po telefonie: 604 079 734.','Wynajem dźwigu w Suwałkach: żurawie samojezdne Liebherr 35 t i 70 t z operatorem. Firma rodzinna od 2000 r. Wycena od ręki po telefonie: 604 079 734.');assert s.count('żurawie samojezdne Liebherr 35 t i 70 t z operatorem. Firma')==2
if ZYWO:r('Regularnie jeździmy też do Augustowa, Sejn i Olecka,','Regularnie jeździmy też <a href="/dzwig-augustow/">dźwigiem do Augustowa</a>, Sejn i Olecka,')
# --- 8. Gołdap, koszt i poradnik (podstrony.py)
if ZYWO:
    r('Dźwig Olecko</strong><span>odległość od bazy (ok.)</span></a>','Dźwig Olecko</strong><span>odległość od bazy (ok.)</span></a>\n      <a class="area-card" href="/dzwig-goldap/"><b class="area-km">55 km</b><strong>Dźwig Gołdap</strong><span>odległość od bazy (ok.)</span></a>')
    r('          <li><a href="/dzwig-olecko/">Dźwig Olecko</a></li>\n','          <li><a href="/dzwig-olecko/">Dźwig Olecko</a></li>\n          <li><a href="/dzwig-goldap/">Dźwig Gołdap</a></li>\n')
    r('          <li><a href="/pomoc-drogowa-dzwig/">Pomoc drogowa z dźwigiem</a></li>\n','          <li><a href="/pomoc-drogowa-dzwig/">Pomoc drogowa z dźwigiem</a></li>\n          <li><a href="/ile-kosztuje-wynajem-dzwigu/">Ile kosztuje wynajem</a></li>\n          <li><a href="/poradnik/">Poradnik</a></li>\n')
    PO=[('ile-kosztuje-wynajem-dzwigu','Ile kosztuje wynajem dźwigu'),('poradnik/jak-przygotowac-miejsce-dla-dzwigu','Jak przygotować miejsce dla dźwigu'),('poradnik/dzwig-35-czy-70-ton','Dźwig 35 czy 70 ton'),('poradnik/przeniesienie-domku-letniskowego','Przeniesienie domku letniskowego'),('poradnik/dzwig-na-budowie-domu','Dźwig na budowie domu'),('poradnik','Cały poradnik')]
    i=s.index('<!-- ===== CENNIK');k=s.rindex('</section>',0,i)
    s=s[:k]+'  <div class="container home-guide">\n    <h3>Poradnik przed zamówieniem dźwigu</h3>\n    <div class="related-grid">\n'+''.join(f'      <a class="related-card" href="/{h}/"><span>{t}</span><span class="arrow">→</span></a>\n' for h,t in PO)+'    </div>\n  </div>\n'+s[k:]
zap('index.html',s)
# --- skrypt
j=rd(R+'/assets/js/script.js')
def q(a,b):
    global j
    assert j.count(a)==1,(j.count(a),a);j=j.replace(a,b)
q('''        var show = filter === "all" || item.getAttribute("data-category") === filter;
        item.classList.toggle("is-hidden", !show);
      });
''','''        var show = filter === "all"
          ? allShown || !item.classList.contains("is-extra")
          : item.getAttribute("data-category") === filter;
        item.classList.toggle("is-hidden", !show);
      });
      if (moreBtn) moreBtn.hidden = allShown || filter !== "all";
''')
q('  filterBtns.forEach(function (btn) {\n    btn.addEventListener','''  /* Na start 12 zdjęć, reszta po kliknięciu */
  var allShown = false;
  var moreBtn = document.getElementById("galleryMore");
  if (moreBtn) moreBtn.addEventListener("click", function () {
    allShown = true;
    moreBtn.hidden = true;
    portfolioItems.forEach(function (item) { item.classList.remove("is-hidden"); });
  });

  filterBtns.forEach(function (btn) {
    btn.addEventListener''')
q('lightboxImg.src = img.src;','lightboxImg.src = item.getAttribute("data-full") || img.src;')
q('  /* ---------- Footer year','''  /* ---------- Pasek „Zadzwoń” na telefonie: dopiero pod górnym zdjęciem ---------- */
  var hero = document.querySelector(".hero");
  var callBar = document.querySelector(".call-bar");
  if (hero && callBar && "IntersectionObserver" in window) {
    callBar.classList.add("call-bar-off");
    new IntersectionObserver(function (e) {
      callBar.classList.toggle("call-bar-off", e[0].isIntersecting);
    }, { rootMargin: "-90px 0px 0px 0px" }).observe(hero);
  }

  /* ---------- Footer year''')
zap('assets/js/script.js' if ZYWO else 'script.js',j)
zap('assets/css/style.css' if ZYWO else 'style.css',rd(R+'/assets/css/style.css').rstrip()+'\n\n'+rd(H+'/w5.css'))
if ZYWO:
    # przycisk z zadzwon.js zostaje na podstronach, na głównej zastępuje go pasek; zliczanie kliknięć działa wszędzie
    z=rd(R+'/assets/js/zadzwon.js');a='  document.body.appendChild(b);';assert z.count(a)==1
    zap('assets/js/zadzwon.js',z.replace(a,"  if (!document.querySelector('.call-bar')) document.body.appendChild(b);"))
    for d in('assets/img/webp','assets/video'):os.makedirs(f'{O}/{d}',exist_ok=True)
    for n in sorted(set(re.findall(r'/assets/img/webp/([\w-]+\.webp)',s))):shutil.copy(f'{P}/dzwig-suwalki/img/{n}',f'{O}/assets/img/webp/{n}')
    W=P+'/dzwig-suwalki-w5/'
    for n in('hero.mp4','hero-m.mp4','hero-start.jpg'):shutil.copy(W+n,f'{O}/assets/video/{n}')
    shutil.copy(W+'og.jpg',O+'/assets/img/og.jpg')
    m=rd(O+'/sitemap.xml');zap('sitemap.xml',re.sub(r'(dzwigsuwalki\.pl/</loc><lastmod>)[\d-]+',r'\g<1>2026-12-26',m))
print('ok',len(G),'zdjęć',os.path.getsize(O+'/index.html')//1024,'KB')
