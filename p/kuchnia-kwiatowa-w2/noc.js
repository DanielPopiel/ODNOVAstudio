(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],spokoj=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,o)=>Object.assign(document.createElement(t),o);

/* ---- hero: dwa zdjęcia tego samego kwiatomatu, zgrane ze sobą perspektywą ---- */
const kam=$('#kam'),ka=$('#ka'),kb=$('#kb'),hero=$('#hero'),klaw=$('#klaw'),wy=$('#ek-o'),pod=$('#pod');
// H: zdjęcie z szyldem -> zdjęcie z bliska (oba przeliczone na 1024 px szerokości), z punktów wspólnych
const H=[2.687001185,.067399847,-744.11194,.19273014,2.009454678,-503.252397,.000670574,.00013176,1];
// okienka na zdjęciu z bliska (2048 px): numer, x, y, szer., wys., opis, cena z etykiety na zdjęciu; bez numeru = numer niewidoczny
const O=[['a',0,150,342,612,'Duży bukiet tulipanów','240 zł'],['b',0,790,342,620,'Czerwone róże w różowym papierze'],
[4,1098,172,378,398,'Żonkile i róże w pudełku','180 zł'],[5,1098,598,378,388,'Różowy bukiet z zieloną wstążką'],[6,1098,1008,378,386,'Czerwone róże w miętowym papierze'],
[7,768,165,212,302,'Czerwona kompozycja w pudełku','120 zł'],[8,768,485,212,292,'Pudełko z sercem i różą'],[9,768,798,212,288,'Niebieskie kwiaty w żółtym koszyku'],[10,768,1105,212,288,'Pomarańczowa kompozycja z rączką','50 zł'],
[11,452,165,292,402,'Tulipany w zielonej torebce','80 zł'],[12,452,588,292,388,'Różowy bukiet z tulipanami'],[13,452,1003,292,390,'Czerwone róże w liliowym papierze']]
.map(([n,x,y,w,h,opis,cena])=>({n:String(n),x:x/2,y:y/2,w:w/2,h:h/2,opis,cena}));
const mul=(a,b)=>[0,1,2].flatMap(r=>[0,1,2].map(c=>a[r*3]*b[c]+a[r*3+1]*b[c+3]+a[r*3+2]*b[c+6]));
const pkt=(m,x,y)=>{const w=m[6]*x+m[7]*y+m[8];return[(m[0]*x+m[1]*y+m[2])/w,(m[3]*x+m[4]*y+m[5])/w]};
function homo(s,d){const A=[];for(let i=0;i<4;i++){const[x,y]=s[i],[u,v]=d[i];A.push([x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-v*x,-v*y,v])}
 for(let c=0;c<8;c++){let p=c;for(let r=c+1;r<8;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];
  for(let r=0;r<8;r++)if(r!==c){const f=A[r][c]/A[c][c];for(let k=c;k<9;k++)A[r][k]-=f*A[c][k]}}
 return A.map((r,i)=>r[8]/r[i]).concat(1)}
const css=m=>`matrix3d(${[m[0],m[3],0,m[6],m[1],m[4],0,m[7],0,0,1,0,m[2],m[5],0,m[8]].map(v=>+v.toFixed(8)).join()})`;
const rog=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
let W=1,Hh=1,teraz,klatka,krycie=0;
const rysuj=q=>{teraz=q;const m=homo(q,rog(0,0,W,Hh));kb.style.transform=css(m);ka.style.transform=css(mul(m,H))};
const kryj=v=>{krycie=v;kb.style.opacity=v};
const waski=()=>innerWidth<901;
// trzy kadry w układzie zdjęcia z bliska: szyld (początek), wszystkie okienka, jedno okienko
const szyld=()=>{let w=waski()?846:730,h=w*Hh/W;if(h>764){h=764;w=h*W/Hh}return rog(waski()?112:58,0,w,h).map(p=>pkt(H,...p))};
const calosc=()=>{let w=waski()?774:792,h=w*Hh/W;if(h>850){h=850;w=h*W/Hh}return rog(w<770?752-w:0,(waski()?408:384)-h/2,w,h)};
const naOkno=o=>{const m=waski(),kw=Math.max(m?350:430,o.h*1.22*W/Hh,o.w*1.25),kh=kw*Hh/W;
 return rog(Math.max(0,o.x+o.w/2-kw/2),Math.min(Math.max(8,o.y+o.h/2-kh*(m?.44:.5)),(m?826:762)-kh),kw,kh)};
const mix=(a,b,t)=>a.map((p,i)=>[p[0]+(b[i][0]-p[0])*t,p[1]+(b[i][1]-p[1])*t]);
const gl=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function jedz(cel,ms,co,koniec){cancelAnimationFrame(klatka);if(spokoj){rysuj(cel());co&&co(1);koniec&&koniec();return}
 const od=teraz,szer=q=>Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),r=szer(cel())/szer(od);let uplyw=0,ost=0; // czas liczony klatkami: zacięcie przy wczytywaniu nie zjada początku
 ka.style.willChange=kb.style.willChange='transform';
 const k=t=>{uplyw+=ost?Math.min(40,t-ost):0;ost=t;const p=Math.min(1,uplyw/ms),e=gl(p),u=Math.abs(r-1)<.02?e:(Math.pow(r,e)-1)/(r-1);rysuj(mix(od,cel(),u));co&&co(p);
  if(p<1)klatka=requestAnimationFrame(k);else{ka.style.willChange=kb.style.willChange='';koniec&&koniec()}};klatka=requestAnimationFrame(k)}

let wRuchu=false,gotowe=false,wybrany=null,widok='szyld';
const dotknij='Dotknij okienka i zajrzyj do środka',wstep='Tak samo wybierasz na ekranie przy automacie.';
O.forEach(o=>{const poz=e=>{for(const[k,v]of[['left',o.x],['top',o.y],['width',o.w],['height',o.h]])e.style[k]=v+'px'};
 poz(o.i=el('i'));kb.append(o.i);
 o.b=el('button',{type:'button',onclick:()=>wybierz(o)});poz(o.b);o.b.setAttribute('aria-label','Okienko'+(+o.n?' '+o.n:'')+': '+o.opis);kb.append(o.b);
 if(!+o.n)return;
 o.k=el('button',{type:'button',textContent:o.n,onclick:()=>wybierz(o)});o.k.dataset.n=o.n;o.k.setAttribute('aria-label','Okienko '+o.n);klaw.append(o.k);
 for(const[z,v]of[['pointerenter',1],['focus',1],['pointerleave',0],['blur',0]])o.k.addEventListener(z,()=>o.i.classList.toggle('obr',!!v))});
O.forEach(o=>o.b.dataset.n=o.n);
$('#ekran').hidden=false;
function opisz(){for(const o of O){const t=o===wybrany;o.i.classList.toggle('on',t);o.b.setAttribute('aria-pressed',t);o.k&&o.k.setAttribute('aria-pressed',t)}
 kam.classList.toggle('wyb',!!wybrany);
 for(const[e,t]of[[wy,wstep],[pod,gotowe?dotknij:'']]){e.textContent='';
  if(wybrany){const o=wybrany,a=el('a',{href:'#zamow',textContent:'Zamów podobny',className:'lnk'});
   a.onclick=()=>{$('[name=wiad]').value='Podobny do: '+o.opis[0].toLowerCase()+o.opis.slice(1)+'. '};
   e.append(el('b',{textContent:o.opis+(o.cena?', '+o.cena.replace(' ','\u00a0'):'')}),el('span',{textContent:'Zdjęcie z kwietnia 2026, zawartość się zmienia.'}),a)}
  else if(t)e.append(el('span',{textContent:t}));
  if(gotowe&&widok!=='szyld')e.append(el('button',{type:'button',className:'lnk',textContent:'Pokaż cały kwiatomat',onclick:pokazSzyld}))}}
function koniecWstepu(){if(gotowe)return;gotowe=true;cancelAnimationFrame(klatka);kam.classList.add('gotowe');if(widok==='szyld'&&!wybrany)widok='calosc'}
function wybierz(o){koniecWstepu();wybrany=o===wybrany?null:o;widok=wybrany?'okno':'calosc';
 const s=kb.querySelector('source');if(s&&!s.srcset.endsWith('noc-b.webp'))s.srcset='img/noc-b.webp'; // na telefonie do zbliżeń pełne zdjęcie
 opisz();const z=krycie;jedz(()=>wybrany?naOkno(wybrany):calosc(),z<1?1500:950,p=>kryj(Math.max(z,Math.min(1,p*2.2))))}
function pokazSzyld(){koniecWstepu();wybrany=null;widok='szyld';opisz();jedz(szyld,1700,p=>kryj(1-Math.min(1,Math.max(0,(p-.3)/.35))))}
const wymiar=()=>{W=kam.clientWidth;Hh=kam.clientHeight};
// na komputerze wybiera się klawiaturą, na telefonie dotyka zdjęcia
const dost=()=>O.forEach(o=>{o.b.tabIndex=waski()?0:-1;o.b.setAttribute('aria-hidden',!waski())});
dost();wymiar();
const kadr=()=>wybrany?naOkno(wybrany):widok==='szyld'?szyld():calosc();
if(spokoj){widok='calosc';kryj(1);koniecWstepu()}
rysuj(kadr());opisz();
const ia=ka.querySelector('img'),ib=kb.querySelector('img'),dek=i=>i.decode().catch(()=>{});
dek(ia).then(()=>kam.classList.add('gra'));
Promise.all([dek(ia),dek(ib)]).then(()=>{kam.classList.add('gra');if(gotowe)return;
 setTimeout(()=>{if(gotowe)return;wRuchu=true;jedz(calosc,4200,p=>kryj(Math.min(1,Math.max(0,(p-.46)/.22))),()=>{widok='calosc';koniecWstepu();opisz()})},1300)});
// kadr zmienia wysokość także po wczytaniu krojów, nie tylko przy zmianie okna
new ResizeObserver(()=>{const w=W,h=Hh;wymiar();dost();if(w===W&&h===Hh||!Hh)return;if(!gotowe&&wRuchu)return;if(gotowe){cancelAnimationFrame(klatka);kryj(widok==='szyld'?0:1)}rysuj(kadr())}).observe(kam);

/* ---- która godzina w Zielonej Górze ---- */
const swieto=(y,m,d)=>{const a=y%19,b=y/100|0,c=y%100,e=(19*a+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,f=(32+2*(b%4)+2*(c/4|0)-e-c%4)%7,g=(a+11*e+22*f)/451|0,n=e+f-7*g+114,W=Date.UTC(y,(n/31|0)-1,n%31+1),t=Date.UTC(y,m-1,d);
 return['1-1','1-6','5-1','5-3','8-15','11-1','11-11','12-24','12-25','12-26'].includes(m+'-'+d)||[0,1,60].some(k=>t===W+k*864e5)};
const zt=$('#zam-t'),zt0=zt.textContent;
function zegar(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Warsaw',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'2-digit',weekday:'short',hourCycle:'h23'}).formatToParts(new Date).map(x=>[x.type,x.value])),g=+p.hour,sw=swieto(+p.year,+p.month,+p.day),otw=!sw&&p.weekday!=='Sun'&&g>=10&&g<18;
 $('#teraz').textContent=`Jest ${g}:${p.minute}. `+(sw?'Kwiatomaty działają też dzisiaj.':otw?'Pracownia otwarta do 18:00.':g>=22||g<6?'Pracownia śpi, kwiatomaty nie.':'Pracownia zamknięta, kwiatomaty działają.');
 document.body.classList.toggle('zamkn',!otw);zt.textContent=otw?zt0:(sw?'Dziś święto.':'Pracownia jest teraz zamknięta.')+' Napisz, odezwiemy się w godzinach pracy.'}
zegar();setInterval(zegar,20000);

/* ---- mapa i najbliższy kwiatomat ---- */
let naj='';const li=$$('#adr li'),piny=$$('.pin'),zaznacz=i=>{li.forEach(l=>l.classList.toggle('on',l.dataset.i===i));piny.forEach(p=>{p.classList.toggle('on',p.dataset.i===i);p.setAttribute('aria-pressed',p.dataset.i===i)})};
zaznacz('');
li.forEach(l=>l.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&zaznacz(l.dataset.i)));$('#adr').addEventListener('pointerleave',()=>zaznacz(naj));
piny.forEach(p=>{p.onclick=()=>{zaznacz(naj=p.dataset.i);li[p.dataset.i-1].scrollIntoView({block:waski()?'center':'nearest',behavior:spokoj?'auto':'smooth'})};p.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&zaznacz(p.dataset.i));p.addEventListener('pointerleave',()=>zaznacz(naj))});
const geo=$('#geo'),gt=$('#geo-t'),gp=$('#geo-p');
if(navigator.geolocation){geo.hidden=false;gt.textContent='Zapytamy o położenie. Zostaje na Twoim urządzeniu, nigdzie go nie wysyłamy.';
geo.onclick=()=>{gt.textContent='Szukam…';navigator.geolocation.getCurrentPosition(({coords:c})=>{const R=Math.PI/180,d=li.map(l=>{const[a,o]=l.dataset.p.split(',').map(Number),x=(o-c.longitude)*R*Math.cos((a+c.latitude)/2*R),y=(a-c.latitude)*R;return Math.hypot(x,y)*6371});
 const n=d.indexOf(Math.min(...d)),km=v=>v<1?Math.max(50,Math.round(v*20)*50)+'\u00a0m':v.toFixed(v<10?1:0).replace('.',',')+'\u00a0km';
 li.forEach((l,i)=>{let e=l.querySelector('em');if(!e){e=el('em');l.querySelector('span').append(' ',e)}e.textContent='· '+km(d[i])});
 zaznacz(naj=li[n].dataset.i);gt.textContent='Najbliżej: '+li[n].querySelector('b').textContent+', '+km(d[n])+' w linii prostej.';gp.href=li[n].querySelector('a').href;gp.hidden=false;geo.hidden=true},()=>{gt.textContent='Nie udało się ustalić położenia. Wybierz adres z listy.'},{timeout:9000,maximumAge:6e4})};
$('#hcta').addEventListener('click',()=>{if(!geo.hidden)geo.click()})}

/* ---- okienka pracowni: światło zapala się, drzwiczki się uchylają ---- */
const ok=$$('.okno'),dotyk=matchMedia('(hover:none)').matches;let czeka=false;
const swiec=()=>{czeka=false;for(const o of ok){const r=o.getBoundingClientRect();
 if(!o.dataset.zap&&r.top<innerHeight*.86){o.dataset.zap=1;setTimeout(()=>o.classList.add('sw'),80+Math.random()*420)}
 if(dotyk&&!spokoj)o.classList.toggle('op',r.top<innerHeight*.5&&r.bottom>innerHeight*.42)}
 const h=hero.getBoundingClientRect(),z=$('#form').getBoundingClientRect();
 document.body.classList.toggle('za',h.bottom<innerHeight*.45&&!(z.top<innerHeight*.8&&z.bottom>80))};
addEventListener('scroll',()=>{if(!czeka){czeka=true;requestAnimationFrame(swiec)}},{passive:true});swiec();

/* ---- drobiazgi ---- */
const mm=$('.mm');$$('.mm a').forEach(a=>a.addEventListener('click',()=>{mm.open=false}));
addEventListener('keydown',e=>{if(e.key==='Escape'&&mm.open){mm.open=false;mm.querySelector('summary').focus()}});
addEventListener('pointerdown',e=>{if(mm.open&&!mm.contains(e.target))mm.open=false});
$$('[data-o]').forEach(a=>a.addEventListener('click',()=>{$('#okazja').value=a.dataset.o}));
$('[name=data]').min=new Date().toLocaleDateString('sv');
$('#form').onsubmit=e=>{e.preventDefault();$('#form-t').textContent='To projekt strony, więc formularz jeszcze nie wysyła wiadomości. Zadzwoń: 518 351 789.'};
})();
