(function(){
var d=document,$=function(s,r){return(r||d).querySelector(s)},A=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var hdr=$('.hdr'),m=function(){d.documentElement.style.setProperty('--hdr',hdr.offsetHeight+'px')};m();addEventListener('resize',m);
var mn=$('.mnav');mn.addEventListener('click',function(e){if(e.target.closest('a'))mn.open=false});
d.addEventListener('click',function(e){if(mn.open&&!mn.contains(e.target)){mn.open=false;e.preventDefault()}});
d.addEventListener('keydown',function(e){if(e.key==='Escape')mn.open=false});
var h=$('.hero,.k0,.pod-h');function sc(){hdr.classList.toggle('zj',scrollY>20);d.body.classList.toggle('za-hero',!h||h.getBoundingClientRect().bottom<innerHeight*.5)}sc();addEventListener('scroll',sc,{passive:true});
// WhatsApp
function wa(t,x){window.open('https://wa.me/'+t+'?text='+encodeURIComponent(x),'_blank','noopener')}
A('.wa').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var p=f.p.value,k=f.k.value.trim();
 wa(f.dataset.tel,'Dzień dobry, chcę umówić wizytę'+(f.g?' '+f.g.value:'')+'.'+(p?' Problem: '+p+'.':'')+(k?' Pasuje mi: '+k+'.':''))})});
// mapa po kliknięciu
A('.mapa button').forEach(function(b){b.addEventListener('click',function(){var o=b.parentNode,i=d.createElement('iframe');i.src=o.dataset.src;i.title='Mapa dojazdu do gabinetu PodoClinic';i.loading='lazy';o.textContent='';o.appendChild(i)})});
// W7, W8: plan / mapa Google / satelita (Google ładuje się dopiero po kliknięciu)
A('.mp').forEach(function(o){var B=A('.mp-p button',o),r=$('.mapa',o);B.forEach(function(b){b.addEventListener('click',function(){var f=$('iframe',r),u=b.dataset.m;B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});o.classList.toggle('gg',!!u);if(f)f.remove();if(u){f=d.createElement('iframe');f.src=u;f.title=b.textContent+': dojazd do gabinetu PodoClinic';r.appendChild(f)}})})});
// po wczytaniu strony zdjęcia z dalszych sekcji pobierają się w tle po kolei, żeby były gotowe przed przewinięciem
addEventListener('load',function(){var c=navigator.connection;if(c&&c.saveData)return;setTimeout(function(){var L=A('img[loading=lazy]');function n(){var i;while((i=L.shift())&&i.complete&&i.naturalWidth);if(!i)return;i.addEventListener('load',n,{once:true});i.addEventListener('error',n,{once:true});i.loading='eager'}n();n()},500)});
// powiększanie zdjęć
var lb=$('.lb');A('[data-lb]').forEach(function(b){b.addEventListener('click',function(){var i=$('img',lb);i.src=b.dataset.lb;i.alt=$('img',b).alt;$('p',lb).textContent=b.dataset.pod;lb.showModal()})});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.closest('button'))lb.close()});
// zgoda na zdjęcia zmian chorobowych
var zg=$('.zgoda button');if(zg)zg.addEventListener('click',function(){$('.efs').classList.add('jawne')});
// W1: lista problemów
A('.lista>li').forEach(function(li,_,all){var b=$('button',li),on=function(t){var bylo=li.classList.contains('on');A('.lista>li').forEach(function(x){x.classList.remove('on');$('button',x).setAttribute('aria-expanded','false')});if(t&&bylo)return;li.classList.add('on');b.setAttribute('aria-expanded','true')};
 b.addEventListener('click',function(){on(innerWidth<1240)});b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&innerWidth>=1240)on()});b.addEventListener('focus',function(){if(innerWidth>=1240)on()})});
// W2: cennik z wyszukiwarką
var sz=$('#szukaj');if(sz){var kat='',n=function(s){return s.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
 var fil=function(){var q=n(sz.value.trim()).split(/\s+/).filter(Boolean).map(function(w){return w.length>5?w.slice(0,w.length-2):w}),ile=0;A('.cen tbody').forEach(function(t){var w=0,kn=n($('.kat',t).textContent);A('tr:not(.kat)',t).forEach(function(r){var x=kn+' '+n(r.textContent),ok=(kat===''||t.dataset.k===kat)&&q.every(function(k){return x.indexOf(k)>-1});r.hidden=!ok;w+=ok});t.hidden=!w;ile+=w});$('.brak').hidden=!!ile};
 sz.addEventListener('input',fil);A('.kats button').forEach(function(b){b.addEventListener('click',function(){A('.kats button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});kat=b.dataset.k;fil()})})}
// W3: kalkulator
var li=$('.licz');if(li){var pol=function(){return A('input:checked',li)},lic=function(){var c=pol(),od=false,mob=false,s=0,zab=c.some(function(x){return!('kons'in x.dataset)&&!('mob'in x.dataset)&&!('niezab'in x.dataset)});
  c.forEach(function(x){if('mob'in x.dataset)mob=true;if('od'in x.dataset)od=true;if(!('kons'in x.dataset&&zab))s+=+x.value});
  $('#suma').textContent=mob&&!s?'Wybierz też zabieg':(od&&s?'od ':'')+s+' zł'+(mob?' + dojazd':'');var i=c.length?'Zaznaczone pozycje: '+c.length:'Nic jeszcze nie zaznaczono';if(zab&&c.some(function(x){return'kons'in x.dataset}))i+='. Konsultacja przy zabiegu jest bezpłatna';if(mob)i+='. Wizyta mobilna: dopłata wyceniana indywidualnie';$('#suma-i').textContent=i;$('button',li).disabled=!c.length};
 li.addEventListener('change',lic);lic();li.addEventListener('submit',function(e){e.preventDefault();wa(li.dataset.tel,'Dzień dobry, interesuje mnie:\n'+pol().map(function(x){return'- '+x.dataset.n}).join('\n')+(/zł/.test($('#suma').textContent)?'\nOrientacyjnie: '+$('#suma').textContent+'.':'')+' Kiedy jest wolny termin?')})}
})();
