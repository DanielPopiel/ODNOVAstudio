(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var mn=$('.mnav');$$('.mnav a').forEach(function(a){a.addEventListener('click',function(){mn.open=false})});
document.addEventListener('click',function(e){if(mn.open&&!mn.contains(e.target))mn.open=false});
var hero=$('#hero'),tick=0;function pas(){tick=0;document.body.classList.toggle('za-hero',hero.getBoundingClientRect().bottom<innerHeight*.5)}
addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(pas)},{passive:true});pas();
/* galeria */
var g=$('#gal'),wi=$('#wiecej'),fi=$$('.filtry button');
function filtr(k){fi.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===k)});g.classList.toggle('filtr',k!=='*');$$('li',g).forEach(function(l){l.hidden=k!=='*'&&l.dataset.k!==k});wi.hidden=k!=='*'||g.classList.contains('cala')}
fi.forEach(function(b){b.addEventListener('click',function(){filtr(b.dataset.f)})});
wi.addEventListener('click',function(){g.classList.add('cala');wi.hidden=true});
/* powiększenie */
var d=$('#lb'),im=$('img',d),cp=$('figcaption',d),L=[],i=0;
function pok(n){i=(n+L.length)%L.length;im.src=L[i].href;im.alt=cp.textContent=L[i].dataset.lb}
document.addEventListener('click',function(e){var a=e.target.closest('[data-lb]');if(!a||!d.showModal)return;e.preventDefault();var c=a.closest('ul,ol');L=$$('[data-lb]',c).filter(function(x){return x.offsetParent});pok(L.indexOf(a));d.showModal()});
$('[data-z]',d).onclick=function(){d.close()};$('[data-p]',d).onclick=function(){pok(i-1)};$('[data-n]',d).onclick=function(){pok(i+1)};
d.addEventListener('click',function(e){if(e.target===d||e.target.tagName==='FIGURE')d.close()});
d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')pok(i-1);if(e.key==='ArrowRight')pok(i+1)});
var x0;d.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});d.addEventListener('touchend',function(e){var q=e.changedTouches[0].clientX-x0;if(Math.abs(q)>50)pok(i+(q<0?1:-1))});
/* mapa Google dopiero po kliknięciu */
$$('.mapa').forEach(function(m){$('button',m).onclick=function(){var f=document.createElement('iframe');f.src=m.dataset.src;f.title='Mapa dojazdu: Krzywólka 24A, Suwałki';this.replaceWith(f)}});
})();
