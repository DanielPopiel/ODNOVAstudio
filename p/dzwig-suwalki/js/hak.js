/* Wahadło: ładunki na haku reagują na przewijanie, kursor i przeciąganie. */
(function(){
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,W=[].map.call(document.querySelectorAll('[data-wisi]'),function(e,i){return {e:e,a:0,v:0,on:false,drag:0,f:i*1.7}}),raf=0,last=0;
var hs=document.getElementById('hs'),bt=[].slice.call(document.querySelectorAll('[data-h]')),auto=0;
function pokaz(k,r){W.forEach(function(w){if(hs.contains(w.e)){var o=w.e.dataset.wisi===k;if(o&&!w.e.classList.contains('on')){w.v=(r||1)*.55}w.e.classList.toggle('on',o)}});bt.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.h===k)})}
bt.forEach(function(b){b.addEventListener('click',function(){clearInterval(auto);pokaz(b.dataset.h)})});
if(!RM){var K=bt.map(function(b){return b.dataset.h}),n=0;auto=setInterval(function(){if(document.hidden||scrollY>innerHeight*.6)return;n=(n+1)%K.length;pokaz(K[n],n%2?1:-1)},5200)}
if(RM)return;
function kat(w,e){var r=w.e.parentNode.getBoundingClientRect(),x=r.left+w.e.offsetLeft+w.e.offsetWidth/2,t=r.top+w.e.offsetTop;return Math.max(-.5,Math.min(.5,-Math.atan2(e.clientX-x,Math.max(200,e.clientY-t))))}
W.forEach(function(w){w.e.addEventListener('pointerdown',function(e){if(e.pointerType==='touch'){w.v+=(e.clientX>w.e.getBoundingClientRect().left+w.e.offsetWidth/2?1:-1)*.5;return}clearInterval(auto);w.drag=1;w.c=kat(w,e);w.e.setPointerCapture(e.pointerId)});
w.e.addEventListener('pointermove',function(e){if(w.drag)w.c=kat(w,e);else if(e.pointerType==='mouse')w.v-=Math.max(-20,Math.min(20,e.movementX))*.0011});
['pointerup','pointercancel'].forEach(function(v){w.e.addEventListener(v,function(){w.drag=0})})});
var io=new IntersectionObserver(function(E){E.forEach(function(x){var w=W.filter(function(q){return q.e===x.target})[0];w.on=x.isIntersecting});idz()},{rootMargin:'80px'});W.forEach(function(w){io.observe(w.e)});
var sy=scrollY;addEventListener('scroll',function(){var d=Math.max(-60,Math.min(60,scrollY-sy));sy=scrollY;W.forEach(function(w,i){if(w.on)w.v+=d*.0007*(i%2?1:-1)})},{passive:true});
function idz(){if(!raf&&W.some(function(w){return w.on})){last=performance.now();raf=requestAnimationFrame(krok)}}
function krok(t){raf=0;var dt=Math.min(.04,(t-last)/1000);last=t;W.forEach(function(w){if(!w.on)return;if(w.drag){var p=w.a;w.a+=(w.c-w.a)*Math.min(1,dt*10);w.v=(w.a-p)/Math.max(dt,.008)}else{w.v+=(-7*w.a-.55*w.v)*dt;w.v=Math.max(-1.1,Math.min(1.1,w.v));w.a+=w.v*dt}w.e.style.transform='rotate('+(w.a+Math.sin(t/1500+w.f)*.012).toFixed(4)+'rad)'});idz()}
})();
