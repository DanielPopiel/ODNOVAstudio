// sceny 3D sterowane przewijaniem: rozkwitający rumianek, zdjęcie podnoszące się z płaskiej karty, karuzela zabiegów w głąb, słowa zapalane po kolei
(function(){var d=document,B=d.body;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var desk=innerWidth>820,$=function(s){return d.querySelector(s)},A=function(s){return[].slice.call(d.querySelectorAll(s))},cl=function(x,a,b){return x<a?a:x>b?b:x};
B.classList.add('t3');if(desk)B.classList.add('d3');
var sc=$('.scena'),pin=$('.pin'),tor=$('.tor'),kf=A('.kf'),wt=$('.witaj p'),ha=$('.haslo3'),ts=A('[data-t]'),sl=[],mx=0,my=0,t=0;
if(wt){wt.innerHTML=wt.textContent.trim().split(/\s+/).map(function(x){return'<span>'+x+'</span>'}).join(' ');sl=A('.witaj p span')}
if(desk&&tor){tor.classList.add('cf');kf.forEach(function(c,i){c.addEventListener('focus',function(){if(!c.matches(':focus-visible'))return;var r=tor.getBoundingClientRect();scrollTo({top:scrollY+r.top+i/(kf.length-1)*(r.height-innerHeight),behavior:'instant'})})})}
// kwiat: klatki filmu rysowane na płótnie; sam rozkwita po wejściu, resztę dopowiada przewijanie
var kw=$('.kwiat'),kN=kw?+kw.dataset.n:0,kI=[],kc=-1,kin=0,kF=desk?Math.round(kN*.6):kN-1,ks=desk?1:2,cv,cx;
function krys(v){var j=Math.round(cl(v,0,kN-1)/ks)*ks;if(j>kN-1)j-=ks;while(j>=0&&!(kI[j]&&kI[j].complete&&kI[j].naturalWidth))j-=ks;if(j<0||j===kc)return;kc=j;cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(kI[j],0,0,cv.width,cv.height);kw.classList.add('on')}
if(kw){cv=kw.querySelector('canvas');cx=cv.getContext('2d');for(var q=0;q<kN;q+=ks){kI[q]=new Image();kI[q].onload=req;kI[q].src=kw.dataset.src+('0'+q).slice(-2)+'.webp'}
 kI[0].addEventListener('load',function(){var s0=performance.now(),T=desk?3200:3400;(function krok(n){var u=cl((n-s0)/T,0,1);kin=kF*(1-Math.pow(1-u,3));req();if(u<1)requestAnimationFrame(krok)})(s0)})}
function req(){t||(t=requestAnimationFrame(f))}
var sy=scrollY;function oy(el){var y=0;while(el){y+=el.offsetTop;el=el.offsetParent}return y}
function f(){t=0;var vh=innerHeight,r,p,e,i,k,o,dy=scrollY-sy;sy=Math.abs(dy)<.5?scrollY:sy+dy*(desk?.13:.24);var of=scrollY-sy;
 if(desk&&sc){r=sc.getBoundingClientRect();if(r.bottom>-50){p=cl(-(r.top+of)/(r.height-vh),0,1);e=cl((p-.03)/.8,0,1);e=e*e*(3-2*e);pin.style.setProperty('--p',p.toFixed(4));pin.style.setProperty('--e',e.toFixed(4));pin.style.setProperty('--mx',mx.toFixed(2));pin.style.setProperty('--my',my.toFixed(2))}}
 if(kw)krys(desk&&sc?Math.max(kin,kin>=kF-.5?kF+(kN-1-kF)*cl((p||0)/.34,0,1):0):kin);
 if(sl.length){r=wt.getBoundingClientRect();k=cl((vh*.84-r.top-of)/(r.height+vh*.28),0,1)*(sl.length+2);for(i=0;i<sl.length;i++){o=(.16+.84*cl(k-i,0,1)).toFixed(2);if(sl[i]._o!==o){sl[i]._o=o;sl[i].style.opacity=o}}}
 if(ha){r=ha.getBoundingClientRect();ha.style.setProperty('--s',cl((r.top+of+r.height/2-vh/2)/vh,-1,1).toFixed(3))}
 if(desk&&tor){r=tor.getBoundingClientRect();if(r.top<vh&&r.bottom>0){var pos=cl(-(r.top+of)/(r.height-vh),0,1)*(kf.length-1),sp=Math.min(innerWidth*.27,370)*1.03,ak=Math.round(pos);
  kf.forEach(function(c,i){var dd=i-pos,a=Math.abs(dd),li=c.parentNode;li.style.transform='translate3d('+(dd*sp).toFixed(1)+'px,0,'+(-a*170).toFixed(1)+'px) rotateY('+cl(-dd*22,-50,50).toFixed(1)+'deg)';li.style.opacity=cl(2.5-a*.72,0,1).toFixed(2);c.classList.toggle('akt',i===ak);li.style.zIndex=100-Math.round(a*10)})}}
 ts.forEach(function(x){if(desk&&(x.classList.contains('kf')||x.classList.contains('karta')))return;if(!x.offsetParent)return;var q=cl((vh*1.02-(oy(x)-sy))/(vh*.55)-(+x.dataset.i||0)*.14,0,1);q=(q*q*(3-2*q)).toFixed(3);if(x._q!==q){x._q=q;x.style.setProperty('--q',q)}});
 if(sy!==scrollY)req()}
if(desk)addEventListener('pointermove',function(e){mx=(e.clientX/innerWidth-.5)*16;my=(e.clientY/innerHeight-.5)*-9;req()},{passive:true});
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);f()})();
