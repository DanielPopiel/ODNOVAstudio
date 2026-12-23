(function(){var H=document.documentElement,D=document,$=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var RM=H.classList.contains('rm'),hdr=$('#hdr');
function mh(){H.style.setProperty('--hdr-h',hdr.offsetHeight+'px')}mh();addEventListener('resize',mh);
var mn=$('.mnav');D.addEventListener('click',function(e){if(mn.open&&(!mn.contains(e.target)||e.target.closest('nav a')))mn.open=false});
addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.open){mn.open=false;$('summary',mn).focus()}});

/* zegar biura: czas w Tychach i czy biuro jest otwarte (Pn–Pt 9–18) */
var live=$('#live'),clk=$('.clk',live),now=$('#now');
var SW=['1.1','6.1','1.5','3.5','15.8','1.11','11.11','24.12','25.12','26.12'],DN=['w niedzielę','w poniedziałek','we wtorek','w środę','w czwartek','w piątek','w sobotę'];
function wolne(d){var y=d.getFullYear(),w=d.getDay();if(w===0||w===6||SW.indexOf(d.getDate()+'.'+(d.getMonth()+1))>=0)return true;
 var a=y%19,b=y/100|0,c=y%100,h=(19*a+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(c/4|0)-h-c%4)%7,m=(a+11*h+22*l)/451|0,z=h+l-7*m+114,e=new Date(y,(z/31|0)-1,z%31+1),n=Math.round((new Date(y,d.getMonth(),d.getDate())-e)/864e5);return n===1||n===60}
function tick(){var d=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Warsaw'})),h=d.getHours()+d.getMinutes()/60,open=!wolne(d)&&h>=9&&h<18,g=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
 clk.textContent=g;live.classList.toggle('on',open);if(!now)return;now.classList.toggle('on',open);
 var n=new Date(d),i=0;if(h>=9){n.setDate(n.getDate()+1);i=1}while(wolne(n)){n.setDate(n.getDate()+1);i++}
 $('span',now).textContent=open?'Biuro jest teraz otwarte, do 18:00.':'Teraz zamknięte. Otwieramy '+(i===0?'dziś':i===1?'jutro':DN[n.getDay()])+' o 9:00.'}
tick();setInterval(tick,30000);

/* odsłanianie */
var els=$$('.rv,.drop,.ppl,.rzut');
if(RM||!('IntersectionObserver'in window))els.forEach(function(e){e.classList.add('in')});
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});els.forEach(function(e){io.observe(e)});
 // szybkie przewinięcie potrafi przeskoczyć element: po zatrzymaniu odsłaniamy wszystko, co już minęło
 var sw;addEventListener('scroll',function(){clearTimeout(sw);sw=setTimeout(function(){els.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight*.9)e.classList.add('in')})},140)},{passive:true})}

/* filmy: grają bez dźwięku w widoku, kliknięcie włącza dźwięk */
var reels=$$('.reel');
function play(v){if(!v.src)v.src=v.dataset.src;var p=v.play();if(p)p.catch(function(){})}
function mute(r){var v=$('video',r);v.muted=true;r.classList.remove('gra');$('button',r).setAttribute('aria-pressed','false')}
reels.forEach(function(r){var v=$('video',r);v.muted=true;
 $('button',r).addEventListener('click',function(){var on=v.muted;reels.forEach(function(x){if(x!==r)mute(x)});
  if(on){v.muted=false;r.classList.add('gra');this.setAttribute('aria-pressed','true');play(v)}else{mute(r);if(RM)v.pause()}})});
if(reels.length&&'IntersectionObserver'in window){var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=$('video',e.target);if(e.intersectionRatio>=.5){if(!RM)play(v)}else{if(!v.paused)v.pause();mute(e.target)}})},{threshold:[0,.5]});reels.forEach(function(r){vo.observe(r)})}
$$('video.bg').forEach(function(v){new IntersectionObserver(function(e){if(RM)return;e[0].isIntersecting?play(v):v.pause()}).observe(v)});

/* galeria */
var sl=$('.sl');if(sl){var it=[].slice.call(sl.children),cn=$('.gn .num'),ix=function(){return Math.round(sl.scrollLeft/(sl.clientWidth+16))};
 var go=function(n){sl.scrollTo({left:n*(sl.clientWidth+16),behavior:RM?'auto':'smooth'})};
 sl.addEventListener('scroll',function(){cn.textContent=ix()+1+' / '+it.length},{passive:true});
 $$('.gn button').forEach(function(b){b.addEventListener('click',function(){go((ix()+(+b.dataset.d)+it.length)%it.length)})});
 sl.addEventListener('keydown',function(e){if(e.target===sl&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();go(Math.max(0,Math.min(it.length-1,ix()+(e.key==='ArrowRight'?1:-1))))}});
 var lb=$('dialog.lb');$$('figure button',sl).forEach(function(b){b.addEventListener('click',function(){var i=$('img',b);$('img',lb).src=i.dataset.full;$('img',lb).alt=i.alt;$('span',lb).textContent=i.alt+(i.dataset.pog?' (zdjęcie poglądowe)':'');lb.showModal()})});
 lb.addEventListener('click',function(e){if(e.target===lb||e.target.closest('button'))lb.close()})}

/* suwak przed i po */
$$('.pp input').forEach(function(i){var f=function(){i.parentNode.style.setProperty('--x',i.value+'%')};i.addEventListener('input',f);f()});

/* filtry ofert, zapisane w adresie, więc link do wyniku można wysłać */
var fl=$('#filtry');if(fl){var li=$$('#lista>li'),ul=$('#lista'),st=$('#ile'),pu=$('#pusto'),q=new URLSearchParams(location.search);
 ['miasto','typ','od','do','sort'].forEach(function(n){var v=q.get(n),e=fl.elements[n];if(!v||!e)return;if(e.length&&!e.options){[].forEach.call(e,function(x){x.checked=x.value===v})}else e.value=v;if(e.options&&e.selectedIndex<0)e.selectedIndex=0});
 if(!$('[name=miasto]:checked',fl))$('[name=miasto]',fl).checked=true;if(!$('[name=typ]:checked',fl))$('[name=typ]',fl).checked=true;
 var ofe=function(n){if(n===1)return'1 oferta';var a=n%10,b=n%100;return n+(a>=2&&a<=4&&!(b>=12&&b<=14)?' oferty':' ofert')};
 var run=function(w){var d=new FormData(fl),m=d.get('miasto'),t=d.get('typ'),a=+d.get('od')||0,b=+d.get('do')||1/0,s=d.get('sort'),n=0;
  li.forEach(function(x){var c=+x.dataset.cena,ok=(!m||x.dataset.miasto===m)&&(!t||x.dataset.typ===t)&&c>=a&&c<=b;x.hidden=!ok;if(ok)n++});
  li.slice().sort(function(x,y){return s==='rosnaco'?x.dataset.cena-y.dataset.cena:s==='malejaco'?y.dataset.cena-x.dataset.cena:li.indexOf(x)-li.indexOf(y)}).forEach(function(x){ul.appendChild(x)});
  st.textContent=n?'Pokazujemy '+ofe(n):'Brak ofert dla tych filtrów';pu.hidden=!!n;
  if(w){var p=new URLSearchParams();d.forEach(function(v,k){if(v)p.set(k,v)});var z=p.toString();history.replaceState(null,'',z?'?'+z:location.pathname)}
  $('#czysc').hidden=!(m||t||d.get('od')||d.get('do'))};
 D.addEventListener('change',function(e){if(e.target.form===fl)run(1)});fl.addEventListener('submit',function(e){e.preventDefault()});
 $$('[data-czysc]').forEach(function(b){b.addEventListener('click',function(){fl.reset();$$('input[type=radio]',fl).forEach(function(x){x.checked=x.value===''});[$('#sort')].concat($$('select',fl)).forEach(function(x){x.selectedIndex=0});run(1)})});run()}

/* formularze */
var sp=new URLSearchParams(location.search).get('sprawa');if(sp){var rr=$('.form input[name=sprawa][value="'+sp.replace(/[^a-z0-9]/g,'')+'"]');if(rr)rr.checked=true}
$$('.form').forEach(function(f){f.noValidate=true;
 var chk=function(i){var ok=i.checkValidity(),e=$('#'+i.id+'-e');i.setAttribute('aria-invalid',String(!ok));if(e)e.textContent=ok?'':i.dataset.err||'Proszę uzupełnić to pole.';return ok};
 $$('input,textarea',f).forEach(function(i){i.addEventListener('input',function(){if(i.getAttribute('aria-invalid')==='true')chk(i)})});
 f.addEventListener('submit',function(e){e.preventDefault();var bad=$$('input,textarea',f).filter(function(i){return i.id&&!chk(i)});if(bad.length){bad[0].focus();return}
  if(f.elements.strona_www.value)return;var ep=f.dataset.endpoint,b=$('button[type=submit]',f),er=$('.err',f),done=function(c){f.classList.remove('sent','bad');f.classList.add(c)};
  if(!ep){er.textContent=f.dataset.roboczo;done('bad');return}
  b.disabled=true;var o={};new FormData(f).forEach(function(v,k){o[k]=v});if(f.dataset.klucz)o.access_key=f.dataset.klucz;
  fetch(ep,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(o)}).then(function(r){if(!r.ok)throw 0;done('sent');f.reset()}).catch(function(){er.textContent='Wiadomość nie została wysłana. Proszę spróbować jeszcze raz albo zadzwonić: '+f.dataset.tel+'.';done('bad')}).then(function(){b.disabled=false})})});

/* tylko strona główna: zdjęcie usługi za kursorem, linia procesu, karty ofert */
var flo=$('#flo');if(flo&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!RM){var fx=0,fy=0,tx=0,ty=0,vx=0,go2=false,imgs=$$('img',flo);
 var loop=function(){var dx=tx-fx;fx+=dx*.14;fy+=(ty-fy)*.14;vx=vx*.8+dx*.2;flo.style.setProperty('--fx',fx.toFixed(1)+'px');flo.style.setProperty('--fy',fy.toFixed(1)+'px');flo.style.setProperty('--fr',Math.max(-8,Math.min(8,vx*.08)).toFixed(2)+'deg');if(go2)requestAnimationFrame(loop)};
 $$('#svl li').forEach(function(l){l.addEventListener('pointerenter',function(e){var k=l.dataset.img;if(!k){flo.classList.remove('on');return}imgs.forEach(function(i){i.classList.toggle('on',i.dataset.k===k)});if(!flo.classList.contains('on')){fx=tx=e.clientX+28;fy=ty=e.clientY-flo.offsetHeight/2}flo.classList.add('on');if(!go2){go2=true;loop()}});
  l.addEventListener('pointermove',function(e){tx=e.clientX+28;ty=e.clientY-flo.offsetHeight/2;if(tx+flo.offsetWidth>innerWidth-12)tx=e.clientX-flo.offsetWidth-28})});
 $('#svl').addEventListener('pointerleave',function(){flo.classList.remove('on');setTimeout(function(){if(!flo.classList.contains('on'))go2=false},500)})}
var s3=$$('#steps3 li'),dr=$$('.drop'),stg=$('#stage')||$('.ph1,.of-h');
function onS(){if(!RM&&s3.length){var r=s3[0].parentNode.getBoundingClientRect(),k=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(innerHeight*.45)));s3.forEach(function(l,i){l.style.setProperty('--k',Math.min(1,Math.max(0,k*3-i)).toFixed(3))})}
 if(!RM&&innerWidth>1000)dr.forEach(function(d,i){var n=dr[i+1];if(!n)return;var a=d.getBoundingClientRect().top,b=n.getBoundingClientRect().top;d.style.setProperty('--sc',(1-.05*Math.min(1,Math.max(0,1-(b-a)/(innerHeight*.75)))).toFixed(4))});
 if(stg)H.classList.toggle('past-hero',stg.getBoundingClientRect().bottom<innerHeight*.5)}
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);onS();
})();
