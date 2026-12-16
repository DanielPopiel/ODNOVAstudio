# Uruchamiac z katalogu repo ODNOVAstudio: python3 _firma/klienci/oknadrzwirolety/narzedzia/w1_dol.py
# W1 "Doba", runda 4: hero bez zmian (kadry dzien/zmierzch/noc), nowe kroje i caly dol strony.
import re
SRC='_firma/klienci/oknadrzwirolety/kopie/w1-r3-hero.html'
DST='p/oknadrzwirolety-w1/index.html'
s=open(SRC,encoding='utf-8').read()

def rep(a,b):
    global s
    assert a in s,a[:70]
    s=s.replace(a,b,1)

# kroje: Funnel Display + Host Grotesk
s=re.sub(r'<link href="https://fonts.googleapis.com/css2\?[^"]+" rel="stylesheet">',
 '<link href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@400;500;600;700&family=Host+Grotesk:wght@400;500;600&display=swap" rel="stylesheet">',s,1)
rep('--serif:"Brygada 1918",Georgia,serif;--sans:"Albert Sans",system-ui,sans-serif','--serif:"Funnel Display",system-ui,sans-serif;--sans:"Host Grotesk",system-ui,sans-serif')
rep('--paper:#f4f3ef;--white:#fbfbf9;--ink:#20262a;','--paper:#f3f2ee;--white:#fbfaf7;--ink:#1b2125;')
rep('h1,h2,h3{font-family:var(--serif);font-weight:500;margin:0;line-height:1.06;letter-spacing:-.01em}','h1,h2,h3{font-family:var(--serif);font-weight:600;margin:0;line-height:1.02;letter-spacing:-.025em}')
rep('h2 em,h1 em{font-style:italic;font-weight:500;white-space:nowrap}','h2 em,h1 em{font-style:normal;font-weight:400;white-space:nowrap}')
rep('.act-t b{display:block;font:500 1.5rem/1.2 var(--serif);font-style:italic;','.act-t b{display:block;font:600 1.45rem/1.2 var(--serif);')
rep('.brand b{font:600 1.32rem/1 var(--serif);letter-spacing:.06em;','.brand b{font:700 1.3rem/1 var(--serif);letter-spacing:.04em;')

# ---------- CSS dolu strony ----------
a=s.index('/* sekcje */'); b=s.index('</style>')
CSS=r'''/* sekcje */
.sec{padding:clamp(84px,10vw,144px) 0}
.lead{font-size:clamp(1.06rem,1.2vw,1.18rem);color:var(--mut);max-width:32em;line-height:1.6}
h2{font-size:clamp(2.3rem,4.6vw,4.4rem);max-width:none}
.rv{opacity:1}.js .rv{opacity:0;transform:translateY(10px);transition:opacity .6s ease,transform .6s ease}.js .rv.in{opacity:1;transform:none}
.lnk{display:inline-flex;align-items:center;gap:8px;font-weight:600;color:var(--or-t);text-decoration:none;border-bottom:1px solid currentColor;padding-bottom:2px}
.lnk:hover{color:var(--ink)}

/* karuzela marek */
.mq{background:var(--paper);border-bottom:1px solid var(--line);padding:30px 0}
.mq .wrap{display:grid;grid-template-columns:auto 1fr;gap:40px;align-items:center}
.mq-l{font-size:.92rem;color:var(--mut);white-space:nowrap}
.mq-v{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.mq-t{display:flex;width:max-content;animation:mq 34s linear infinite}
.mq:hover .mq-t{animation-play-state:paused}
.mq ul{display:flex;align-items:center;gap:64px;list-style:none;margin:0;padding:0 64px 0 0}
.mq li{white-space:nowrap;font:600 clamp(1.5rem,2.2vw,2rem)/1 var(--serif);letter-spacing:-.02em;color:var(--ink)}
.mq li:nth-child(even){font-weight:400;color:#7b8285}
@keyframes mq{to{transform:translateX(-50%)}}

/* wstęp */
.intro{display:grid;grid-template-columns:minmax(0,8fr) minmax(0,4fr);gap:clamp(36px,6vw,96px);align-items:end}
.intro h2{font-size:clamp(2rem,3.7vw,3.5rem);font-weight:500;line-height:1.08}
.intro h2 b{font-weight:700}
.facts{margin:0;display:grid;gap:0}
.facts div{display:grid;grid-template-columns:7.5em 1fr;gap:12px;padding:15px 0;border-top:1px solid var(--line)}
.facts div:last-child{border-bottom:1px solid var(--line)}
.facts dt{color:var(--mut);font-size:.95rem}.facts dd{margin:0;font-weight:500}

/* oferta */
.white{background:var(--white)}
.of-h{display:flex;justify-content:space-between;align-items:end;gap:40px;flex-wrap:wrap;margin-bottom:clamp(40px,5vw,72px)}
.of{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,6fr);gap:clamp(36px,5vw,88px);align-items:start}
.ofl{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.ofr{border-bottom:1px solid var(--line);padding:22px 0 22px 0;cursor:default;position:relative;transition:padding .35s ease}
.ofr h3{font-size:clamp(1.7rem,2.6vw,2.4rem);font-weight:600;display:flex;align-items:baseline;gap:14px;color:#9aa0a2;transition:color .3s}
.ofr h3 small{font:500 .9rem var(--sans);letter-spacing:0;color:var(--mut)}
.ofr p{max-width:30em;color:var(--mut);margin-top:0;max-height:0;opacity:0;overflow:hidden;transition:max-height .45s ease,opacity .35s ease,margin .35s}
.ofr .tags{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:.88rem;color:var(--ink);max-height:0;opacity:0;overflow:hidden;transition:max-height .45s,opacity .35s,margin .35s}
.ofr.on h3{color:var(--ink)}
.ofr.on p{max-height:9em;opacity:1;margin-top:10px}
.ofr.on .tags{max-height:5em;opacity:1;margin-top:12px}
.ofr::before{content:"";position:absolute;left:0;top:-1px;height:2px;width:0;background:var(--or);transition:width .5s ease}
.ofr.on::before{width:72px}
.ofr .mimg{display:none}
.ofig{position:sticky;top:calc(var(--hdr-h,68px) + 28px);margin:0;aspect-ratio:4/3;overflow:hidden;border-radius:4px;background:#e7e5df}
.ofig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.04);transition:opacity .6s ease,transform 1.2s ease}
.ofig img.on{opacity:1;transform:none}
.ofig figcaption{position:absolute;left:16px;bottom:14px;font-size:.8rem;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.5)}
html:not(.js) .ofr p,html:not(.js) .ofr .tags{max-height:none;opacity:1;margin-top:10px}
html:not(.js) .ofl .ofr h3{color:var(--ink)}

/* proces */
.dark{background:var(--dark);color:#e8ebeb}
.dark .lead{color:#b5bdc0}
.pr-h{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:40px;align-items:end;margin-bottom:clamp(48px,6vw,88px)}
.steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;counter-reset:s}
.steps li{counter-increment:s;padding:26px 28px 0 0;border-top:1px solid rgba(255,255,255,.18);position:relative}
.steps li::before{content:counter(s,decimal-leading-zero);display:block;font:500 clamp(2.6rem,4vw,3.8rem)/1 var(--serif);color:rgba(255,255,255,.28);margin-bottom:26px;transition:color .5s}
.steps li::after{content:"";position:absolute;left:0;top:-1px;height:2px;width:0;background:var(--or);transition:width .9s ease}
.steps li.in::before{color:var(--or)}.steps li.in::after{width:100%}
.steps h3{font-size:1.32rem;font-weight:600;letter-spacing:-.01em;margin-bottom:10px}
.steps p{color:#b5bdc0;font-size:.98rem;max-width:20em}

/* realizacje */
.re-h{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:40px;align-items:end;margin-bottom:clamp(36px,4vw,56px)}
.rg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.rg figure{margin:0}

.rg .ph{overflow:hidden;border-radius:4px;background:#e2e0da}
.rg img{width:100%;height:100%;object-fit:cover;transition:transform 1s ease}
.rg figure:hover img{transform:scale(1.03)}
.rg .ph{aspect-ratio:4/5}
.rg figcaption{display:flex;flex-direction:column;gap:2px;font-size:.88rem;color:var(--mut);padding-top:12px;min-height:40px}
.rg figcaption b{color:var(--ink);font-weight:600}

/* serwis */
.srv{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(40px,6vw,96px);align-items:start}
.sl{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.sl li{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px;padding:18px 10px;border-bottom:1px solid var(--line);transition:background .25s}
.sl li:hover{background:#f3efe9}
.sl b{font:600 1.12rem/1.3 var(--serif);letter-spacing:-.01em}
.sl span{color:var(--mut)}

/* kontakt */
.kont{background:#252c2f;color:#eef0f0}
.kgrid{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:clamp(40px,6vw,96px);align-items:start}
.kont h2 em{color:#fff}
.salons{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:44px}
.salon{border-top:1px solid rgba(255,255,255,.2);padding-top:20px}
.salon h3{font-size:1.6rem;margin-bottom:10px}
.salon p{color:#c3cacc}
.salon .t{display:inline-block;font:600 1.45rem var(--serif);letter-spacing:-.01em;text-decoration:none;margin:14px 0 8px;font-variant-numeric:lining-nums tabular-nums}
.salon .m{color:#ffb79e;text-decoration:none;font-weight:600;display:inline-flex;gap:6px;align-items:center}
.salon .m:hover{color:#fff}
.mail{margin-top:30px;color:#c3cacc}.mail a{color:#fff;font-weight:600}
.form{background:var(--white);color:var(--ink);padding:clamp(26px,3vw,40px);border-radius:6px}
.form h3{font-size:1.7rem;margin-bottom:6px}
.form>p{color:var(--mut);margin-bottom:18px}
.form label{display:block;font-weight:600;font-size:.92rem;margin:14px 0 6px}
.form input,.form select,.form textarea{width:100%;min-height:48px;border:1px solid #cfccc4;border-radius:4px;background:#fff;padding:10px 12px;font:inherit;color:var(--ink)}
.form textarea{min-height:96px;resize:vertical}
.form input:focus,.form select:focus,.form textarea:focus{border-color:var(--or);outline:none;box-shadow:0 0 0 3px rgba(255,99,51,.18)}
.form .two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.form .btn{width:100%;margin-top:22px;min-height:52px}
.form small{display:block;margin-top:12px;color:var(--mut);font-size:.86rem}

/* stopka */
.foot{background:#161b1e;color:#aeb6b9;padding:52px 0 44px;font-size:.92rem}
.foot .wrap{display:flex;flex-wrap:wrap;gap:18px 40px;align-items:center;justify-content:space-between}
.foot .brand b{color:#fff}.foot nav{display:flex;flex-wrap:wrap;gap:8px 22px}
.foot nav a{text-decoration:none}.foot nav a:hover{color:#fff}

.mbar{display:none}
@media (max-width:980px){
 .rg{grid-template-columns:1fr 1fr}
 .intro,.of,.pr-h,.re-h,.srv,.kgrid{grid-template-columns:1fr}
 .ofig{display:none}
 .ofr .mimg{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:4px;margin-bottom:16px}
 .ofr h3{color:var(--ink)}
 .ofl .ofr p,.ofl .ofr .tags{max-height:none;opacity:1;margin-top:10px}
 .ofr::before{width:48px}
 .steps{grid-template-columns:1fr 1fr;gap:34px 0}
}
@media (max-width:760px){
 .mq .wrap{grid-template-columns:1fr;gap:14px}
 .mq ul{gap:40px;padding-right:40px}
 .steps{grid-template-columns:1fr}
 .steps li{padding-right:0}
 .rg{grid-template-columns:1fr 1fr;gap:14px}
 .sl li{grid-template-columns:1fr;gap:4px}
 .salons{grid-template-columns:1fr}
 .facts div{grid-template-columns:6.5em 1fr}
 .mbar{display:grid;grid-template-columns:1fr 1fr;gap:8px;position:fixed;left:0;right:0;bottom:0;z-index:55;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(22,27,30,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transform:translateY(110%);transition:transform .35s}
 .mbar .btn{min-height:46px;padding:0 12px}.mbar .btn-g{color:#fff}
 body.past-hero .mbar{transform:none}
 html:not(.js) .mbar{transform:none}
 .foot{padding-bottom:110px}
}
@media (max-width:760px){.intro h2{font-size:clamp(1.55rem,6.4vw,2rem)}}
@media (max-width:420px){.form .two{grid-template-columns:1fr;gap:0}}
@media (prefers-reduced-motion:reduce){
 .mq-t{animation:none;width:auto}.mq ul[aria-hidden]{display:none}.mq ul{flex-wrap:wrap;gap:14px 40px}
 .js .rv{opacity:1;transform:none;transition:none}
 .steps li::before{color:var(--or)}.steps li::after{width:100%}
}
'''
s=s[:a]+CSS+s[b:]

# ---------- HTML dolu strony ----------
ARR='<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
EXT='<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
BR=['Oknoplast','Wiśniowski','Porta','Anwis','Aluhaus','Polskone']*2
li=''.join(f'<li>{x}</li>' for x in BR)
OF=[('okna','Okna','Oknoplast','o-wnetrze','Duże przeszklenia, okna narożne, łukowe i tarasowe. Pomagamy dobrać profil, szybę i kolor do domu i do budżetu.','<div class="tags"><span>Prolux</span><span>Winergetic Premium</span><span>Winergetic Premium Passive</span><span>Platinium Evolution</span><span>Koncept</span></div>','Salon z dużym oknem tarasowym'),
    ('drzwi','Drzwi','zewnętrzne i wewnętrzne','o-drzwi','Drzwi wejściowe i wewnętrzne sprawdzonych marek, m.in. Porta – bo najważniejsze jest bezpieczeństwo bliskich.','','Antracytowe drzwi wejściowe'),
    ('rolety','Rolety','zewnętrzne','o-rolety','Chronią przed mrozem, słońcem i intruzami. Montujemy je w nowych i w wymienianych oknach.','','Rolety zewnętrzne na elewacji'),
    ('bramy','Bramy garażowe','Wiśniowski','o-brama','Bramy segmentowe Wiśniowski: bezpieczeństwo, trwałość i estetyka, z montażem.','','Brama segmentowa w antracycie'),
    ('roletki','Roletki i żaluzje','Anwis','o-sypialnia','Osłony okienne do każdego pokoju: chronią przed słońcem i dają wnętrzu intymność.','','Plisa w oknie sypialni'),
    ('moskitiery','Moskitiery','','o-sypialnia','Ochrona okien i drzwi przed owadami – latem okno może zostać otwarte.','','Okno z moskitierą')]
rows=''
for i,(k,t,sm,img,p,tags,alt) in enumerate(OF):
    sml=f' <small>{sm}</small>' if sm else ''
    mi='' if k=='moskitiery' else f'<img class="mimg" src="img/{img}.webp" alt="{alt}" width="1152" height="864" loading="lazy">'
    rows+=f'<li class="ofr{" on" if i==0 else ""}" data-i="{i}" tabindex="0">{mi}<h3>{t}{sml}</h3><p>{p}</p>{tags}</li>\n'
figs=''
seen=[]
for i,(k,t,sm,img,p,tags,alt) in enumerate(OF):
    figs+=f'<img data-i="{i}" class="{"on" if i==0 else ""}" src="img/{img}.webp" alt="" width="1152" height="864" loading="lazy" style="{"object-position:30% 50%" if k=="moskitiery" else ""}">'

BODY=f'''
<section class="mq" aria-label="Marki, z którymi pracujemy"><div class="wrap">
<p class="mq-l">Marki, z którymi pracujemy</p>
<div class="mq-v"><div class="mq-t"><ul>{li}</ul><ul aria-hidden="true">{li}</ul></div></div>
</div></section>

<section class="sec">
<div class="wrap intro">
<h2 class="rv"><b>Od ponad 15 lat</b> dobieramy, mierzymy i montujemy okna, drzwi i rolety w domach Inowrocławia, Barcina i okolic.</h2>
<dl class="facts">
<div><dt>Oknoplast</dt><dd>autoryzowany przedstawiciel</dd></div>
<div><dt>Salony</dt><dd>Inowrocław i Barcin</dd></div>
<div><dt>Pomiar</dt><dd>bezpłatny, razem z wyceną</dd></div>
<div><dt>Po montażu</dt><dd>serwis okien, drzwi i rolet</dd></div>
</dl>
</div>
</section>

<section class="sec white" id="oferta">
<div class="wrap">
<div class="of-h"><h2 class="rv">Co montujemy</h2><p class="lead">Wszystko, co zamyka i otwiera dom – dobrane w jednym salonie i zamontowane przez jedną ekipę.</p></div>
<div class="of">
<ul class="ofl" id="ofl">
{rows}</ul>
<figure class="ofig" id="ofig" aria-hidden="true">{figs}<figcaption>Wizualizacje poglądowe</figcaption></figure>
</div>
</div>
</section>

<section class="sec dark" id="proces">
<div class="wrap">
<div class="pr-h"><h2 class="rv">Od pomiaru do&nbsp;serwisu</h2><p class="lead">Jedna firma prowadzi całą wymianę: doradza, mierzy, montuje i wraca, gdy po latach coś trzeba poprawić.</p></div>
<ol class="steps" id="steps">
<li><h3>Salon albo telefon</h3><p>Zapraszamy do salonu w Inowrocławiu lub Barcinie – doradzimy przy wyborze okien, drzwi i rolet.</p></li>
<li><h3>Bezpłatny pomiar</h3><p>Przyjeżdżamy, mierzymy otwory i sprawdzamy ściany, zanim cokolwiek wycenimy.</p></li>
<li><h3>Wycena</h3><p>Dostają Państwo wycenę dla wybranej linii i koloru.</p></li>
<li><h3>Montaż i serwis</h3><p>Montujemy nowoczesnymi technikami, a po latach konserwujemy i naprawiamy.</p></li>
</ol>
</div>
</section>

<section class="sec" id="realizacje">
<div class="wrap">
<div class="re-h"><h2 class="rv">Nasze montaże</h2><p class="lead">Zdjęcia z realizacji IMAGO w okolicy – takie, jakie zrobiliśmy w dniu odbioru.</p></div>
<div class="rg">
<figure class="big"><div class="ph"><img src="img/r21.webp" alt="Łukowe okno narożne w brązowej ramie" width="1600" height="1200" loading="lazy"></div><figcaption><b>Okno łukowe narożne</b><span>okleina drewnopodobna</span></figcaption></figure>
<figure class="sm"><div class="ph"><img src="img/r14.webp" alt="Antracytowe przeszklenie narożne domu" width="1600" height="1200" loading="lazy"></div><figcaption><b>Przeszklenie narożne</b><span>antracyt</span></figcaption></figure>
<figure class="sm"><div class="ph"><img src="img/r32.webp" alt="Budynek z łukowymi oknami i bramami garażowymi" width="1000" height="750" loading="lazy"></div><figcaption><b>Okna łukowe i bramy</b><span>budynek mieszkalny</span></figcaption></figure>
<figure class="wide"><div class="ph"><img src="img/r31.webp" alt="Budynek wielorodzinny z nowymi oknami" width="1000" height="750" loading="lazy" style="object-position:50% 60%"></div><figcaption><b>Budynek wielorodzinny</b><span>okna i drzwi balkonowe</span></figcaption></figure>
</div>
</div>
</section>

<section class="sec white" id="serwis">
<div class="wrap srv">
<div><h2 class="rv">Serwis <em>po latach</em></h2><p class="lead" style="margin-top:20px">Konserwujemy i naprawiamy stolarkę okienną i drzwiową.</p><p style="margin-top:26px"><a class="lnk" href="#pomiar">Zgłoś naprawę {ARR}</a></p></div>
<ul class="sl">
<li><b>Konserwacja i naprawa</b><span>Okna oraz drzwi zewnętrzne i wewnętrzne.</span></li>
<li><b>Montaż i przeróbki</b><span>Bramy, drzwi i okna oraz ich przeróbki.</span></li>
<li><b>Dodatkowe okucia</b><span>Na przykład klamki z kluczem.</span></li>
<li><b>Szyby zespolone</b><span>Wymiana wszystkich rodzajów szyb.</span></li>
<li><b>Nawietrzniki</b><span>Montaż w istniejących oknach.</span></li>
<li><b>Rolety, moskitiery, żaluzje</b><span>Montaż i naprawy.</span></li>
</ul>
</div>
</section>

<section class="sec kont" id="kontakt">
<div class="wrap kgrid">
<div>
<h2 class="rv">Zapraszamy do&nbsp;salonów</h2>
<p class="lead" style="margin-top:18px;color:#c3cacc">Doradzimy przy wyborze okien, drzwi, rolet i bram. Pomiar i wycenę umówimy od razu.</p>
<div class="salons">
<div class="salon"><h3>Inowrocław</h3><p>al. Niepodległości 80 B<br>88-100 Inowrocław</p><a class="t" href="tel:+48523832256">52 383 22 56</a><br><a class="m" href="https://www.google.com/maps/search/?api=1&amp;query=al.+Niepodleg%C5%82o%C5%9Bci+80B+Inowroc%C5%82aw" target="_blank" rel="noopener">Wyznacz trasę {EXT}</a></div>
<div class="salon"><h3>Barcin</h3><p>ul. Słowackiego 28<br>88-190 Barcin</p><a class="t" href="tel:+48523832584">52 383 25 84</a><br><a class="m" href="https://www.google.com/maps/search/?api=1&amp;query=ul.+S%C5%82owackiego+28+Barcin" target="_blank" rel="noopener">Wyznacz trasę {EXT}</a></div>
</div>
<p class="mail">E-mail: <a href="mailto:info@oknadrzwirolety.com">info@oknadrzwirolety.com</a></p>
</div>
<form class="form" id="pomiar" onsubmit="event.preventDefault();this.querySelector('small').textContent='Dziękujemy – oddzwonimy, żeby ustalić termin pomiaru.'">
<h3>Bezpłatny pomiar i wycena</h3>
<p>Zostaw numer – oddzwonimy i ustalimy termin.</p>
<div class="two"><div><label for="f1">Imię</label><input id="f1" autocomplete="given-name"></div><div><label for="f2">Telefon</label><input id="f2" type="tel" autocomplete="tel" required></div></div>
<label for="f3">Miejscowość</label><input id="f3">
<label for="f4">Co wymieniamy?</label><select id="f4"><option>Okna</option><option>Drzwi</option><option>Rolety</option><option>Bramę garażową</option><option>Roletki lub żaluzje</option><option>Moskitiery</option><option>Serwis / naprawa</option></select>
<label for="f5">Wiadomość</label><textarea id="f5" placeholder="np. 6 okien w domu z lat 90."></textarea>
<button class="btn btn-o" type="submit">Umów bezpłatny pomiar</button>
<small>Odpowiadamy w godzinach pracy salonów.</small>
</form>
</div>
</section>
</main>

<footer class="foot">
<div class="wrap">
<a class="brand" href="#top"><svg class="mark" width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 13V4h9M19 4h9v9M4 19v9h9" fill="none" stroke="#c9cfd1" stroke-width="3.4"/><path d="M28 19v9h-9" fill="none" stroke="#ff6333" stroke-width="3.4"/></svg><b>IMAGO</b></a>
<nav><a href="#oferta">Oferta</a><a href="#realizacje">Realizacje</a><a href="#serwis">Serwis</a><a href="#kontakt">Salony</a><a href="mailto:info@oknadrzwirolety.com">info@oknadrzwirolety.com</a></nav>
<span>IMAGO okna drzwi rolety · NIP [uzupełnić]</span>
</div>
</footer>
'''
# hero section konczy sie na pierwszym </section> po id="hero"
h=s.index('<section class="hero"'); a=s.index('</section>',h)+len('</section>')
b=s.index('<div class="mbar">')
s=s[:a]+'\n'+BODY+s[b:]

JS='''/* oferta: aktywny wiersz */
const ofl=document.getElementById('ofl'),ofig=document.getElementById('ofig');
if(ofl&&ofig){const rows=[...ofl.querySelectorAll('.ofr')],ims=[...ofig.querySelectorAll('img')];
 const act=i=>{rows.forEach((r,k)=>r.classList.toggle('on',k===i));ims.forEach((m,k)=>m.classList.toggle('on',k===i))};
 rows.forEach((r,i)=>{r.addEventListener('mouseenter',()=>act(i));r.addEventListener('focus',()=>act(i))});
 if('IntersectionObserver' in window&&matchMedia('(min-width:981px)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)act(+e.target.dataset.i)}),{rootMargin:'-45% 0px -45% 0px'});rows.forEach(r=>io.observe(r))}}
/* proces: etapy zapalane po kolei */
const st=[...document.querySelectorAll('#steps li')];
if('IntersectionObserver' in window){const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=st.indexOf(e.target);setTimeout(()=>e.target.classList.add('in'),i*220);io2.unobserve(e.target)}}),{rootMargin:'0px 0px -15% 0px'});st.forEach(e=>io2.observe(e))}else st.forEach(e=>e.classList.add('in'));
'''
rep('/* galeria */',JS)
open(DST,'w',encoding='utf-8').write(s)
print('ok',len(s))
