"""Buduje W1–W4 -> p/dzwig-suwalki-wN/index.html. python -X utf8 buduj.py"""
import os,sys
sys.path.insert(0,os.path.dirname(__file__))
from tresc import *
H=os.path.dirname(os.path.abspath(__file__));P=os.path.abspath(H+'/../../../../p')
rd=lambda f:open(f'{H}/{f}',encoding='utf8').read()
def zapisz(nr,nazwa,kolor,body,js,pre):
    css=open(f'{P}/dzwig-suwalki/font/w{nr}.css').read()+rd('baza.css')+rd(f'w{nr}.css')
    o=f'{P}/dzwig-suwalki-w{nr}';os.makedirs(o,exist_ok=True);open(o+'/index.html','w',encoding='utf8',newline='\n').write(strona(nr,nazwa,kolor,css,body,js,pre));print(nr,os.path.getsize(o+'/index.html')//1024,'KB')
LAD=[('silos','Silos'),('jacht','Jacht'),('domek','Domek'),('glaz','Głaz')]
hist=lambda s='30vw':''.join(f'<li><a href="{I}{n}.webp" data-lb="{r} rok: {t}">{img(n,t,sizes="(max-width:760px) 80vw, "+s)}</a><b>{r}</b><p>{t}</p></li>' for n,r,t in HIST)
odl='<div class="odl">'+''.join(f'<a href="{Z+h}"><span>{a}</span><span>ok. {k}</span></a>' for a,k,h in MIA)+'</div>'
def w1():
    ul=''.join(f'<li data-i="{i}">{img(n,a)}<h3>'+(f'<a href="{Z+h}">{t}</a>' if h else t)+f'</h3><p>{o}</p>'+(STR if h else '')+'</li>' for i,(t,o,h,n,a) in enumerate(USL))
    pod=''.join(img(n,'','on' if i==0 else '',sizes='40vw') for i,(_,_,_,n,_) in enumerate(USL))
    b=f'''<section class="hero" id="hero" style="padding:0"><div class="pin"><canvas id="scena" aria-label="Model 3D dźwigu, który podnosi ładunek. Przeciągnij, aby obrócić."></canvas><div class="zap"></div>
<div class="ht"><h1>Dźwig Suwałki, 35 i 70 ton z operatorem</h1><p>Dźwig na każdą okazję. Dwa dźwigi samojezdne Liebherr: montaż konstrukcji, przeładunek, łodzie, domki i pomoc drogowa w Suwałkach i całym regionie.</p>{dzwon()}<div class="wyb" role="group" aria-label="Wybierz ładunek na haku"><span>Co podnosimy?</span>{"".join(f'<button type="button" data-lad="{k}" aria-pressed="{"true" if k=="silos" else "false"}">{n}</button>' for k,n in LAD)}</div></div>
<ol class="kroki"><li class="krok on"><b>Dzwonisz i opisujesz</b>Co podnieść, ile waży, na jaką wysokość i gdzie.</li><li class="krok"><b>Dobieramy dźwig</b>35 t lub 70 t i od razu cena.</li><li class="krok"><b>Podnosimy</b>Przyjeżdżamy z operatorem i ustawiamy ładunek na miejscu.</li></ol></div></section>
<section id="uslugi"><div class="w"><h2>Usługi dźwigowe w Suwałkach</h2><div class="us"><ul class="ul">{ul}</ul><div><div class="pod" aria-hidden="true">{pod}</div></div></div></div></section>
<section class="ciem" id="dzwigi"><div class="w"><h2>Park dźwigowy</h2><div class="dz"><article>{img("fleet-35t","Dźwig samojezdny 35 t firmy Popiel z Suwałk")}<div><h3><small>Liebherr LTM 1035</small>35 t</h3><p>{D35}</p></div></article><article>{img("g10","Dźwig samojezdny Liebherr 70 t przy montażu estakady")}<div><h3><small>Liebherr LTM 1070</small>70 t</h3><p>{D70}</p></div></article></div></div></section>
<section id="realizacje"><div class="w"><div class="rn"><h2>Realizacje</h2><p>Od montażu silosów po podnoszenie łodzi. Kliknij zdjęcie, aby je powiększyć.</p></div>{galeria(11)}</div></section>
<section class="ob" id="obszar"><div class="w"><div><h2>Dźwig w Suwałkach i okolicach</h2><p>{OB}</p>{odl}{GM}</div>{radar()}</div></section>
<section id="firma" style="padding-bottom:clamp(50px,6vw,90px)"><div class="w fi"><h2>Lokalna firma rodzinna, na której można polegać</h2><div>{"".join(f"<p>{x}</p>" for x in OF)}</div></div><div class="his"><div class="w"><h2>Wiele lat doświadczenia w tym fachu</h2><p>{HI}</p></div><ul class="tas" tabindex="0" aria-label="Zdjęcia archiwalne">{hist()}</ul></div></section>
<section class="ciem op"><div class="w"><div>{OPI}</div>{img("g11","Bery, pies firmowy, w kabinie dźwigu")}</div></section>
<section id="faq"><div class="w fq"><div><h2>Pytania o wynajem dźwigu</h2><p>Nie ma tu Twojego pytania? Zadzwoń, odpowiemy od razu.</p>{dzwon("btn btn2")}</div>{faq()}</div></section>
<section class="ko" id="kontakt"><div class="w"><div><h2>Wycena indywidualna, od ręki</h2><p>{WY}</p>{KON}</div>{MAP}</div></section>'''
    js='''<script>(function(){var l=[].slice.call(document.querySelectorAll('.ul li')),p=document.querySelectorAll('.pod img'),a=0;l[0].classList.add('on');function u(i){if(i===a)return;p.forEach(function(x){x.classList.remove('byl')});p[a].classList.remove('on');p[a].classList.add('byl');l[a].classList.remove('on');a=i;p[a].classList.add('on');l[a].classList.add('on')}l.forEach(function(x,i){x.addEventListener('mouseenter',function(){u(i)});x.addEventListener('focusin',function(){u(i)})})})()</script><script type="module" src="../dzwig-suwalki/js/dzwig3d.js"></script>'''
    zapisz(1,'Wysięg','#c3d8e1',b,js,['SpecialGothicExpandedOne-latin','SpecialGothicExpandedOne-latin-ext','SpecialGothic-latin'])
HAK='<svg class="hak" viewBox="0 0 60 96" aria-hidden="true"><rect x="8" y="0" width="44" height="40" rx="5" fill="#fff"/><path d="M8 26 34 0h14L8 40zM22 40 52 10v14L36 40z" fill="#d6281e"/><circle cx="30" cy="20" r="8" fill="#22282c"/><path d="M30 40v12a16 16 0 1 1-15 11" fill="none" stroke="#22282c" stroke-width="9" stroke-linecap="round"/></svg>'
ZAW={'jacht':[(22,12),(51,12)],'domek':[(6,34),(94,34)],'silos':[(14,6),(86,6)],'glaz':[(22,34),(72,8)],'modul':[(46,16),(60,20)]}
AL={'jacht':'Jacht motorowy na zawiesiach dźwigu','domek':'Domek modułowy na zawiesiach dźwigu','silos':'Stalowy silos na haku dźwigu','glaz':'Duży głaz ozdobny na haku dźwigu','modul':'Moduł budynku na pasach dźwigu'}
def wisi(k,cls='',eager=False):
    from PIL import Image
    f='silos' if k=='silos' else k;w,h=Image.open(f'{P}/dzwig-suwalki/img/ladunek/{f}.webp').size;s=100*h/w;up={'silos':60,'domek':34,'glaz':38}.get(k,26)
    l=''.join(f'<path d="M{37 if k=='jacht' else 50} 0 {x} {up+y*s/100*(1 if k!="silos" else .5):.1f}"/>' for x,y in ZAW[k])
    return f'<div class="wisi {cls}" data-wisi="{k}"><i class="lina"></i>{HAK}<div class="lad lad-{k}"><svg class="zaw" viewBox="0 0 100 {up+s:.1f}" aria-hidden="true">{l}</svg><img src="{I}ladunek/{f}.webp" width="{w}" height="{h}" alt="{AL[k]}" style="margin-top:{up}%" draggable="false" '+('fetchpriority="high"' if eager else 'loading="lazy"')+'></div></div>'
LN={'silos':'Montaż silosów i konstrukcji','domek':'Przenoszenie domków i modułów','jacht':'Dźwig do łodzi i jachtów','glaz':'Głazy i elementy ogrodowe'}
def w2():
    gl=[(1,'silos'),(2,'domek'),(3,'jacht'),(7,'glaz')]
    pas=''
    for j,(i,k) in enumerate(gl):
        t,o,h,n,a=USL[i];ex={'silos':'Silosy paszowe, zbożowe i przemysłowe, zbiorniki, słupy, wiązary i elementy dachu przy budowie hal, kominy i maszty.','domek':'Domek z fabryki przyjeżdża na naczepie. Podnosimy go i stawiamy dokładnie na przygotowanym fundamencie albo przenosimy w inne miejsce działki.','jacht':'Większy jacht, kadłub bez przyczepy albo miejsce bez zjazdu do wody: wtedy potrzebny jest dźwig. Najwięcej pracy mamy wiosną i jesienią.','glaz':'Duże głazy i kamienne płyty stawiamy tam, gdzie koparka zniszczyłaby trawnik.'}[k]
        pas+=f'<article class="pas pas{j+1}"><div class="w">{wisi(k)}<div class="pt"><h3>{t}</h3><p>{o}</p><p>{ex}</p><a class="wiec" href="{Z+h}">{LN[k]} {STR}</a></div></div></article>'
    re=''.join(f'<li>{img(n,a,sizes="(max-width:760px) 100vw, 25vw")}<h3>'+(f'<a href="{Z+h}">{t} {STR}</a>' if h else t)+f'</h3><p>{o}</p></li>' for t,o,h,n,a in (USL[0],USL[4],USL[5],USL[6]))
    b=f"""<section class="hero" id="hero"><div class="nieb" aria-hidden="true"></div><div class="hs" id="hs">{"".join(wisi(k,"on" if k=="jacht" else "",k=="jacht") for k in ("jacht","domek","silos","glaz"))}</div>
<div class="w hw"><h1>Dźwig Suwałki. Podnosimy <span><button type="button" data-h="jacht" aria-pressed="true">jachty</button>,</span> <span><button type="button" data-h="domek" aria-pressed="false">domki</button>,</span> <span><button type="button" data-h="silos" aria-pressed="false">silosy</button></span> <span>i&nbsp;<button type="button" data-h="glaz" aria-pressed="false">głazy</button>.</span></h1><p>Dwa dźwigi samojezdne Liebherr 35 t i 70 t z operatorem. Montaż konstrukcji, przeładunek, łodzie, domki i pomoc drogowa w Suwałkach i całym regionie.</p><div class="cta">{dzwon()}<a class="tl" href="#realizacje">Zobacz realizacje {STR}</a></div></div></section>
<section id="uslugi" class="us0"><div class="w"><h2>Usługi dźwigowe w Suwałkach</h2><p class="wst">To, co wisi na haku, wycięliśmy z prawdziwych zdjęć naszych zleceń.</p></div>{pas}<div class="w"><ul class="inne">{re}</ul></div></section>
<section id="dzwigi" class="gran"><div class="w"><h2>Park dźwigowy</h2><div class="oba">{img("g07","Oba dźwigi firmy Popiel na placu w bazie pod Suwałkami",sizes="100vw")}</div><div class="dwa"><article><h3>Liebherr LTM 1035 <b>35 t</b></h3><p>{D35}</p></article><article><h3>Liebherr LTM 1070 <b>70 t</b></h3><p>{D70}</p></article></div></div></section>
<section id="realizacje"><div class="w"><h2>Realizacje</h2><p class="wst">Wybór zdjęć z naszej codziennej pracy, od montażu silosów po podnoszenie łodzi. Kliknij zdjęcie, aby je powiększyć.</p>{galeria(12)}</div></section>
<section class="blek opi"><div class="w">{OPI}</div></section>
<section id="firma"><div class="w fi"><div class="ft"><h2>Lokalna firma rodzinna, na której można polegać</h2>{"".join(f"<p>{x}</p>" for x in OF)}</div><figure>{img("g11","Bery, pies firmowy, w kabinie dźwigu")}<figcaption>Bery, nasz pies i stały członek załogi</figcaption></figure></div><div class="w his"><h2>Wiele lat doświadczenia w tym fachu</h2><p class="wst">{HI}</p><ul>{hist("25vw")}</ul></div></section>
<section id="obszar" class="blek"><div class="w"><h2>Dźwig w Suwałkach i okolicach</h2><p class="wst">{OB}</p><ol class="droga"><li><b>Baza</b><span>Dźwig Suwałki</span>miasto i powiat suwalski</li>{"".join(f'<li><b>{k}</b><span><a href="{Z+h}">{a}</a></span>odległość od bazy (ok.)</li>' for a,k,h in MIA)}</ol><div class="gm">{GM}</div></div></section>
<section id="faq"><div class="w fq"><div><h2>Najczęstsze pytania o wynajem dźwigu</h2><p class="wst">Nie ma tu Twojego pytania? Zadzwoń, odpowiemy od razu.</p></div>{faq()}</div></section>
<div class="las" aria-hidden="true"></div><section id="kontakt" class="ziemia"><div class="w ko"><div><h2>Zadzwoń, wycenę podamy od ręki</h2><p class="wst">{WY}</p>{KON}</div>{MAP}</div></section>"""
    zapisz(2,'Na haku','#2468b0',b,'<script src="../dzwig-suwalki/js/hak.js" defer></script>',['WixMadeforDisplay-latin','WixMadeforDisplay-latin-ext','WixMadeforText-latin'])
def w3():
    kaf=''.join(f'<li>{img(n,a,sizes="(max-width:760px) 100vw, 25vw")}<div><h3>'+(f'<a href="{Z+h}">{t}</a>' if h else t)+f'</h3><p>{o}</p></div></li>' for t,o,h,n,a in USL)
    ch=''.join(f'<label><input type="radio" name="co" value="{k}"{" checked" if k=="silos" else ""}><span>{n}</span></label>' for k,n in LAD+[('modul','Kontener'),('inne','Coś innego')])
    b=f"""<section class="hero" id="hero"><div class="w"><h1>Dźwig Suwałki. Ustaw ładunek, a&nbsp;my dobierzemy dźwig</h1><p class="lead">Wynajem dźwigów samojezdnych Liebherr 35 t i 70 t z operatorem w Suwałkach i całym regionie. Firma rodzinna od 2000 roku.</p>
<div class="plan"><form id="plan" onsubmit="return false"><fieldset class="co"><legend>Co podnosimy?</legend>{ch}</fieldset>
<label class="su">Ile waży? <output id="om">6 t</output><input type="range" id="fm" min="1" max="30" value="6"></label><label class="su">Na jaką wysokość? <output id="oh">8 m</output><input type="range" id="fh" min="0" max="25" value="8"></label><label class="su">Jak daleko od dźwigu? <output id="or">10 m</output><input type="range" id="fr" min="4" max="28" value="10"></label><label class="mi">Miejscowość <input type="text" id="fg" autocomplete="address-level2" placeholder="np. Augustów"></label></form>
<figure class="rys"><svg id="rys" viewBox="0 0 900 600" role="img" aria-label="Rysunek: dźwig z wysięgnikiem ustawionym według podanych wymiarów"></svg></figure>
<div class="wyn"><p id="pod" aria-live="polite"></p><div class="ak">{dzwon()}<a class="btn btn2 sms" id="sms" href="sms:+48604079734">Wyślij opis SMS-em</a><a class="btn btn2 eml" id="eml" href="mailto:{M}">Wyślij opis e-mailem</a></div><small>Podpowiedź jest orientacyjna. O doborze dźwigu decyduje operator po rozmowie.</small></div></div></div></section><div class="tasma" aria-hidden="true"></div>
<section id="uslugi" class="jasna"><div class="w"><h2>Usługi dźwigowe w Suwałkach</h2></div><ul class="kaf">{kaf}</ul></section>
<section id="realizacje"><div class="w"><h2>Realizacje</h2><p class="wst">Wybór zdjęć z naszej codziennej pracy. Kliknij zdjęcie, aby je powiększyć.</p>{galeria(10)}</div></section>
<section id="dzwigi" class="pol"><h2 class="skip2">Park dźwigowy</h2><article>{img("fleet-35t","Dźwig samojezdny 35 t firmy Popiel z Suwałk")}<div><h3>35&nbsp;t</h3><p><b>Liebherr LTM 1035.</b> {D35}</p></div></article><article>{img("g13","Dźwig samojezdny Liebherr 70 t podczas pracy")}<div><h3>70&nbsp;t</h3><p><b>Liebherr LTM 1070.</b> {D70}</p></div></article></section>
<section id="faq" class="jasna"><div class="w"><h2>Najczęstsze pytania o wynajem dźwigu</h2>{faq()}</div></section>
<section id="obszar"><div class="w ob"><div>{radar()}</div><div><h2>Dźwig w Suwałkach i okolicach</h2><p>{OB}</p>{odl}{GM}</div></div></section>
<section id="firma" class="jasna"><div class="w fi"><h2>Lokalna firma rodzinna, na której można polegać</h2><div>{"".join(f"<p>{x}</p>" for x in OF)}</div></div><div class="w his"><h2>Od 2000 roku w tym fachu</h2><p class="wst">{HI}</p><ul>{hist("25vw")}</ul></div></section>
<section class="opi"><div class="w"><div>{OPI}</div>{img("g38","Bery, pies firmowy, w okularach ochronnych przy dźwigu")}</div></section>
<section id="kontakt" class="czer"><div class="w ko"><div><h2>Wycena indywidualna, od ręki</h2><p class="wst">{WY}</p>{KON}</div>{MAP}</div></section>"""
    zapisz(3,'Plan podnoszenia','#14181b',b,'<script src="../dzwig-suwalki/js/plan.js" defer></script>',['BarlowCondensed-latin','BarlowCondensed-latin-ext','RadioCanada-latin'])
def w4():
    # kolejność galerii: na początku zdjęcia, których nie ma w innych sekcjach
    kol='g01 g09 g05 g27 g08 g14 g21 g36 g06 g35 g02 g40'.split();stare=GAL[:];GAL.sort(key=lambda x:kol.index(x[0]) if x[0] in kol else 99)
    us=''
    for t,o,h,n,a in USL:
        if n=='g13':n,a='g07','Oba dźwigi samojezdne firmy Popiel na placu w bazie pod Suwałkami'
        im=img(n,a,sizes="(max-width:480px) 100vw, (max-width:1120px) 50vw, 25vw")
        us+='<li>'+(f'<a class="f" href="{Z+h}" tabindex="-1" aria-hidden="true">{im}</a>' if h else f'<div class="f">{im}</div>')+'<h3>'+(f'<a href="{Z+h}">{t}</a>' if h else t)+f'</h3><p>{o}</p>'+(f'<a class="wiec" href="{Z+h}" aria-label="Więcej: {t}">Więcej {STR}</a>' if h else '')+'</li>'
    dz=lambda n,a,m,t,o:f'<article>{img(n,a)}<h3>Liebherr {m} <b>{t}</b></h3><p>{o}</p></article>'
    gl=lambda t,p='':f'<div class="gl"><h2>{t}</h2>'+(f'<p>{p}</p>' if p else '')+'</div>'
    b=f"""<section class="hero" id="hero"><div class="w"><h1>Usługi dźwigowe Suwałki</h1><div class="pod"><p>Dźwig na każdą okazję. Wynajem dwóch dźwigów samojezdnych Liebherr <b>35&nbsp;t i&nbsp;70&nbsp;t</b> z&nbsp;operatorem: montaż konstrukcji, przeładunek, łodzie, domki i pomoc drogowa w Suwałkach i całym regionie.</p><div class="cta">{dzwon()}<a class="btn btn2" href="#realizacje">Zobacz realizacje</a></div></div></div>{img("g13","Dźwig samojezdny Liebherr 70 t firmy Popiel przy montażu stalowej konstrukcji",eager=True,sizes="100vw")}</section>
<section id="uslugi"><div class="w">{gl("Usługi dźwigowe w Suwałkach")}<ul class="us">{us}</ul></div></section>
<section id="dzwigi" class="ciem"><div class="w">{gl("Park dźwigowy")}<div class="dz">{dz("fleet-35t","Dźwig samojezdny 35 t firmy Popiel z Suwałk","LTM 1035","35 t",D35)}{dz("g10","Dźwig samojezdny Liebherr 70 t przy montażu estakady","LTM 1070","70 t",D70)}</div></div></section>
<section id="realizacje"><div class="w">{gl("Realizacje","Wybór zdjęć z naszej codziennej pracy, od montażu silosów po podnoszenie łodzi. Kliknij zdjęcie, aby zobaczyć je w większym rozmiarze.")}{galeria(12)}</div></section>
<section class="ciem" id="firma"><div class="w"><div class="fi"><div><h2>Lokalna firma rodzinna, na której można polegać</h2>{"".join(f"<p>{x}</p>" for x in OF)}</div><figure>{img("g11","Bery, pies firmowy, w kabinie dźwigu")}<figcaption class="cap">Bery, nasz pies i stały członek załogi</figcaption></figure></div>
<div class="his">{gl("Wiele lat doświadczenia w tym fachu",HI)}<ul>{hist("25vw")}</ul></div></div></section>
<section id="obszar"><div class="w ob"><div>{gl("Dźwig w Suwałkach i okolicach",OB)}<div class="gm">{GM}</div></div><div class="odl"><p><span>Dźwig Suwałki</span><span>baza</span></p>{"".join(f'<a href="{Z+h}"><span>{a}</span><span>ok. {k}</span></a>' for a,k,h in MIA)}</div></div></section>
<section class="ciem op"><h2 class="skip">Opinie klientów</h2><div class="w">{OPI}</div></section>
<section id="faq"><div class="w fq"><div class="gl"><h2>Najczęstsze pytania o wynajem dźwigu</h2><p>Nie ma tu Twojego pytania? Zadzwoń, odpowiemy od razu.</p>{dzwon("btn btn2")}</div>{faq()}</div></section>
<section id="kontakt" class="ko"><div class="w"><div>{gl("Wycena indywidualna",WY)}{KON}</div><div class="map2"><iframe src="{EMB}" loading="lazy" title="Mapa dojazdu: Krzywólka 24A, Suwałki"></iframe><a href="{MAPA}" target="_blank" rel="noopener">Zobacz na mapie Google {STR}</a></div></div></section>"""
    b=b.replace(TEL,TEL.replace(" ","&nbsp;"));GAL[:]=stare
    zapisz(4,'Porządek','#14130f',b,'',['PathwayExtreme-latin','PathwayExtreme-latin-ext'])
if __name__=='__main__':
    ktore=sys.argv[1:] or ['1','2','3','4']
    for k in ktore:
        if 'w'+k in globals():globals()['w'+k]()
