// sceny 3D sterowane przewijaniem: rosnąca szałwia wpleciona w napis, zdjęcie podnoszące się z płaskiej karty, karuzela zabiegów w głąb, słowa zapalane po kolei
(function(){var d=document,B=d.body;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var desk=innerWidth>820,$=function(s){return d.querySelector(s)},A=function(s){return[].slice.call(d.querySelectorAll(s))},cl=function(x,a,b){return x<a?a:x>b?b:x};
B.classList.add('t3');if(desk)B.classList.add('d3');
var sc=$('.scena'),pin=$('.pin'),kar=$('.karta'),tor=$('.tor'),kf=A('.kf'),wt=$('.witaj p'),ha=$('.haslo3'),ta=A('.tasma'),ts=A('[data-t]'),sl=[],mx=0,my=0,t=0;
if(wt){wt.innerHTML=wt.textContent.trim().split(/\s+/).map(function(x){return'<span>'+x+'</span>'}).join(' ');sl=A('.witaj p span')}
if(desk&&tor){tor.classList.add('cf');kf.forEach(function(c,i){c.addEventListener('focus',function(){if(!c.matches(':focus-visible'))return;var r=tor.getBoundingClientRect();scrollTo({top:scrollY+r.top+i/(kf.length-1)*(r.height-innerHeight),behavior:'instant'})})})}
// kwiat: klatki filmu rysowane na płótnie; sam rozkwita po wejściu, resztę dopowiada przewijanie
var kw=$('.rosl'),kN=kw?+kw.dataset.n:0,kI=[],kc=-1,kin=0,kb=kw?kw.dataset.b.split(',').map(Number):0,kF=desk?Math.round(kN*.55):kN-1,ks=desk?1:2,cv,cx,k2=desk?$('.rosl2'):null,c2,x2,sp2=$('.scena h1 span+span'),sp1=$('.scena h1 span'),kx=.49;
function kroz(){var r=kw.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(kw.offsetWidth*d);cv.height=Math.round(kw.offsetHeight*d);pom();if(c2){c2.width=cv.width;c2.height=cv.height}kc=-1;
 if(desk&&sp1&&scrollY<5){var R=document.createRange();R.selectNodeContents(sp1);kx=cl((R.getBoundingClientRect().right-r.left+.5*parseFloat(getComputedStyle(sp1).fontSize))/r.width,.3,.7);var L=$('.sc-p .lnk');if(L)kx=cl(Math.max(kx,(L.getBoundingClientRect().right-r.left+20)/r.width+.44*1.2*r.height/r.width),.3,.66)}}
// rozpakowane w tle są tylko klatki w pobliżu bieżącej: rysowanie nie czeka na dekodowanie, a pamięć zostaje mała
function okno(j){kI.forEach(function(o,q){var a=Math.abs(q-j);if(a<=9){if(o.b&&!o.m&&!o.w){o.w=1;createImageBitmap(o.b).then(function(m){o.w=0;o.m=m;req()},function(){o.b=0})}}else if(a>14&&o.m&&q!==kc){o.m.close();o.m=0}})}
function krys(v){var j=Math.round(cl(v,0,kN-1)/ks)*ks;if(j>kN-1)j-=ks;okno(j);while(j>=0&&!(kI[j]&&kI[j].m))j-=ks;if(j<0||j===kc)return;kc=j;
 var W=cv.width,H=cv.height,im=kI[j].m,h=H*(desk?1.2:.62),w=h*16/9,x=W*(desk?kx:.66)-.5*w,y=desk?H*.035-.12*h:H-h,s=h/720;
 w=(kb[2]-kb[0])*s;x+=kb[0]*s;y+=kb[1]*s;h=(kb[3]-kb[1])*s;cx.clearRect(0,0,W,H);cx.drawImage(im,x,y,w,h);kw.classList.add('on');
 if(c2){x2.clearRect(0,0,W,H);x2.drawImage(im,x,y,w,h)}}
if(kw){cv=kw.querySelector('canvas');cx=cv.getContext('2d');if(k2){c2=k2.querySelector('canvas');x2=c2.getContext('2d')}kroz();addEventListener('resize',function(){kroz();req()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){kroz();req()});
 // najpierw co czwarta klatka wzrostu (szybki start na słabym łączu), potem reszta, a dalszy ruch dopiero po wczytaniu strony
 var gr=function(j){if(kI[j]||j%ks||j>=kN)return;var o=kI[j]={};return o.g=fetch(kw.dataset.src+('0'+j).slice(-2)+'.webp').then(function(r){return r.ok?r.blob():0}).then(function(b){o.b=b;req()},function(){})},q,pr=[];
 for(q=0;q<=kF;q+=4)pr.push(gr(q));
 for(q=0;q<=kF;q++)gr(q);
 var dal=function(){setTimeout(function(){for(var q=kF+1;q<kN;q++)gr(q)},300)};if(d.readyState==='complete')dal();else addEventListener('load',dal);
 Promise.race([Promise.all(pr),new Promise(function(ok){setTimeout(ok,3000)})]).then(function(){var s0=performance.now(),T=desk?3200:3400;(function krok(n){var u=cl((n-s0)/T,0,1);kin=kF*(1-Math.pow(1-u,3));req();if(u<1)requestAnimationFrame(krok)})(s0)})}
function req(){t||(t=requestAnimationFrame(f))}
var sy=scrollY;function oy(el){var y=0;while(el){y+=el.offsetTop;el=el.offsetParent}return y}
// pozycje mierzone raz (i po zmianie wysokości strony), nie w każdej klatce
function pom(){ts.forEach(function(x){x._w=!!x.offsetParent&&!(desk&&(x.classList.contains('kf')||x.classList.contains('karta')));if(x._w)x._y=oy(x)});ta.forEach(function(x){x._m=x.scrollWidth-x.clientWidth})}
function us(e,k,v){if(e['$'+k]!==v){e['$'+k]=v;e.style.setProperty(k,v)}}
function f(){t=0;var vh=innerHeight,p=0,e,i,k,o,dy=scrollY-sy;sy=Math.abs(dy)<.5?scrollY:sy+dy*(desk?.13:.24);var of=scrollY-sy,
 // najpierw wszystkie odczyty, potem wszystkie zapisy
 rs=desk&&sc?sc.getBoundingClientRect():0,b2=k2&&sp2&&rs.bottom>0?sp2.getBoundingClientRect():0,q2=b2?k2.getBoundingClientRect():0,q3=b2?k2.offsetHeight:1,rw=sl.length?wt.getBoundingClientRect():0,rh=ha?ha.getBoundingClientRect():0,rt=desk&&tor?tor.getBoundingClientRect():0,ra=desk?ta.map(function(x){return x.getBoundingClientRect()}):[];
 if(rs){p=cl(-(rs.top+of)/(rs.height-vh),0,1);if(rs.bottom>-50){e=cl((p-.24)/.66,0,1);e=e*e*(3-2*e);o=cl((p-.3)/.34,0,1);us(pin,'--o',o.toFixed(4));us(pin,'--p',p.toFixed(4));us(pin,'--e',e.toFixed(4));if(kar&&kar._p!==(e>.985)){kar._p=e>.985;kar.classList.toggle('pel',kar._p)}us(pin,'--mx',mx.toFixed(2));us(pin,'--my',my.toFixed(2))}}
 if(kw&&(!rs||rs.bottom>0))krys(rs?Math.max(kin,kin>=kF-.5?kF+(kN-1-kF)*cl(p/.34,0,1):0):kin);
 if(b2)us(k2,'--yb',((b2.top+b2.height*.1-q2.top)/(q2.height/q3||1)).toFixed(1)+'px');
 if(rw&&rw.top<vh*1.2&&rw.bottom>-vh){k=cl((vh*.84-rw.top-of)/(rw.height+vh*.28),0,1)*(sl.length+2);for(i=0;i<sl.length;i++){o=(.16+.84*cl(k-i,0,1)).toFixed(2);if(sl[i]._o!==o){sl[i]._o=o;sl[i].style.opacity=o}}}
 if(rh&&rh.top<vh*1.3&&rh.bottom>-vh*.3)us(ha,'--s',cl((rh.top+of+rh.height/2-vh/2)/vh,-1,1).toFixed(3));
 if(rt&&rt.top<vh&&rt.bottom>0){var pos=cl(-(rt.top+of)/(rt.height-vh),0,1)*(kf.length-1),sp=Math.min(innerWidth*.27,370)*1.03,ak=Math.round(pos);
  kf.forEach(function(c,i){var dd=i-pos,a=Math.abs(dd),li=c.parentNode,wi=a<3.6;if(li._v!==wi){li._v=wi;li.style.visibility=wi?'':'hidden'}if(!wi)return;li.style.transform='translate3d('+(dd*sp).toFixed(1)+'px,0,'+(-a*170).toFixed(1)+'px) rotateY('+cl(-dd*22,-50,50).toFixed(1)+'deg)';li.style.opacity=cl(2.5-a*.72,0,1).toFixed(2);if(c._a!==(i===ak)){c._a=i===ak;c.classList.toggle('akt',c._a)}var zz=100-Math.round(a)*10;if(li._z!==zz){li._z=zz;li.style.zIndex=zz}})}
 ta.forEach(function(x,i){var r=ra[i];if(!r||r.top>vh+80||r.bottom<-80)return;k=cl(1-(r.top+of+r.height)/(vh+r.height),0,1);if(x.dataset.k<0)k=1-k;x.scrollLeft=k*x._m});
 ts.forEach(function(x){if(!x._w)return;var q=cl((vh*1.02-(x._y-sy))/(vh*.55)-(+x.dataset.i||0)*.14,0,1);q=(q*q*(3-2*q)).toFixed(3);if(x._q!==q){x._q=q;x.style.setProperty('--q',q);x.classList.toggle('got',q==='1.000')}});
 if(sy!==scrollY)req()}
pom();addEventListener('load',function(){pom();req()});if(window.ResizeObserver){var bh=0;new ResizeObserver(function(){if(B.offsetHeight!==bh){bh=B.offsetHeight;pom();req()}}).observe(B)}
if(desk)addEventListener('pointermove',function(e){mx=(e.clientX/innerWidth-.5)*16;my=(e.clientY/innerHeight-.5)*-9;req()},{passive:true});
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);f()})();
