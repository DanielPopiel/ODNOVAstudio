// sceny 3D sterowane przewijaniem: bryła śladu stopy, zdjęcie podnoszące się z płaskiej karty, karuzela zabiegów w głąb, słowa zapalane po kolei
(function(){var d=document,B=d.body;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var desk=innerWidth>820,$=function(s){return d.querySelector(s)},A=function(s){return[].slice.call(d.querySelectorAll(s))},cl=function(x,a,b){return x<a?a:x>b?b:x};
B.classList.add('t3');if(desk)B.classList.add('d3');
var sc=$('.scena'),pin=$('.pin'),tor=$('.tor'),kf=A('.kf'),wt=$('.witaj p'),ha=$('.haslo3'),ts=A('[data-t]'),sl=[],mx=0,my=0,t=0;
if(wt){wt.innerHTML=wt.textContent.trim().split(/\s+/).map(function(x){return'<span>'+x+'</span>'}).join(' ');sl=A('.witaj p span')}
if(desk&&tor){tor.classList.add('cf');kf.forEach(function(c,i){c.addEventListener('focus',function(){if(!c.matches(':focus-visible'))return;var r=tor.getBoundingClientRect();scrollTo({top:scrollY+r.top+i/(kf.length-1)*(r.height-innerHeight),behavior:'instant'})})})}
function req(){t||(t=requestAnimationFrame(f))}
function f(){t=0;var vh=innerHeight,r,p,e,i,k,o;
 if(desk&&sc){r=sc.getBoundingClientRect();if(r.bottom>-50){p=cl(-r.top/(r.height-vh),0,1);e=cl((p-.03)/.8,0,1);e=e*e*(3-2*e);pin.style.setProperty('--p',p.toFixed(4));pin.style.setProperty('--e',e.toFixed(4));pin.style.setProperty('--mx',mx.toFixed(2));pin.style.setProperty('--my',my.toFixed(2))}}
 if(sl.length){r=wt.getBoundingClientRect();k=cl((vh*.84-r.top)/(r.height+vh*.28),0,1)*(sl.length+2);for(i=0;i<sl.length;i++){o=(.16+.84*cl(k-i,0,1)).toFixed(2);if(sl[i]._o!==o){sl[i]._o=o;sl[i].style.opacity=o}}}
 if(ha){r=ha.getBoundingClientRect();ha.style.setProperty('--s',cl((r.top+r.height/2-vh/2)/vh,-1,1).toFixed(3))}
 if(desk&&tor){r=tor.getBoundingClientRect();if(r.top<vh&&r.bottom>0){var pos=cl(-r.top/(r.height-vh),0,1)*(kf.length-1),sp=Math.min(innerWidth*.27,370)*.9;
  kf.forEach(function(c,i){var dd=i-pos,a=Math.abs(dd),li=c.parentNode;li.style.transform='translate3d('+(dd*sp).toFixed(1)+'px,0,'+(-a*170).toFixed(1)+'px) rotateY('+cl(-dd*27,-60,60).toFixed(1)+'deg)';li.style.opacity=cl(2.1-a*.5,0,1).toFixed(2);li.style.zIndex=100-Math.round(a*10)})}}
 ts.forEach(function(x){if(desk&&(x.classList.contains('kf')||x.classList.contains('karta')))return;var m=x.offsetParent?x.getBoundingClientRect():null;if(!m)return;x.style.setProperty('--q',cl((vh*1.02-m.top)/(vh*.5)-(+x.dataset.i||0)*.14,0,1).toFixed(3))})}
if(desk)addEventListener('pointermove',function(e){mx=(e.clientX/innerWidth-.5)*16;my=(e.clientY/innerHeight-.5)*-9;req()},{passive:true});
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);f()})();
