/* Strona główna wersji B: nagłówek nad ciemnym startem, lekki ruch warstw, zespół, taśma ofert */
(function(){var H=document.documentElement,D=document,$=function(s){return D.querySelector(s)},RM=H.classList.contains('rm');
var st=$('#stage'),hdr=$('#hdr'),mp=$('#mp'),nc=$('#okolica'),q=false;
function f(){q=false;var b=st.getBoundingClientRect().bottom,o=b>hdr.offsetHeight;hdr.classList.toggle('ov',o);hdr.classList.toggle('solid',!o);hdr.classList.toggle('cie',o&&scrollY>40);
 if(RM)return;var y=Math.max(0,scrollY);if(b>0){st.style.setProperty('--wy',(y*.12).toFixed(1)+'px');st.style.setProperty('--ly',(y*.3).toFixed(1)+'px')}
 var r=nc.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)mp.style.setProperty('--my',((r.top+r.height/2-innerHeight/2)/innerHeight*-.07*r.height).toFixed(1)+'px')}
function g(){if(!q){q=true;requestAnimationFrame(f)}}addEventListener('scroll',g,{passive:true});addEventListener('resize',g);f();
var os=[].slice.call(D.querySelectorAll('.os'));function on(o){os.forEach(function(x){x.classList.toggle('on',x===o);x.querySelector('button').setAttribute('aria-pressed',String(x===o))})}
var hv=matchMedia('(hover:hover) and (pointer:fine)').matches;
os.forEach(function(o){o.querySelector('button').addEventListener('click',function(){on(o)});o.addEventListener('focusin',function(){on(o)});if(hv)o.addEventListener('pointerenter',function(){on(o)})});
var t=$('#tor');D.querySelectorAll('.stz button').forEach(function(b){b.addEventListener('click',function(){t.scrollBy({left:+b.dataset.d*(t.firstElementChild.offsetWidth+16),behavior:RM?'auto':'smooth'})})});
})();
