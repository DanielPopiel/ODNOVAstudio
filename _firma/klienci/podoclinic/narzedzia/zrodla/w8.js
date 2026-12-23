// sceny 3D sterowane przewijaniem: rosnąca szałwia wpleciona w napis, zdjęcie podnoszące się z płaskiej karty, karuzela zabiegów w głąb, słowa zapalane po kolei
(function(){var d=document,B=d.body;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var desk=innerWidth>820,$=function(s){return d.querySelector(s)},A=function(s){return[].slice.call(d.querySelectorAll(s))},cl=function(x,a,b){return x<a?a:x>b?b:x};
B.classList.add('t3');if(desk)B.classList.add('d3');
var sc=$('.scena'),pin=$('.pin'),tor=$('.tor'),kf=A('.kf'),wt=$('.witaj p'),ha=$('.haslo3'),ta=A('.tasma'),ts=A('[data-t]'),sl=[],mx=0,my=0,t=0;
if(wt){wt.innerHTML=wt.textContent.trim().split(/\s+/).map(function(x){return'<span>'+x+'</span>'}).join(' ');sl=A('.witaj p span')}
if(desk&&tor){tor.classList.add('cf');kf.forEach(function(c,i){c.addEventListener('focus',function(){if(!c.matches(':focus-visible'))return;var r=tor.getBoundingClientRect();scrollTo({top:scrollY+r.top+i/(kf.length-1)*(r.height-innerHeight),behavior:'instant'})})})}
// kwiat: klatki filmu rysowane na płótnie; sam rozkwita po wejściu, resztę dopowiada przewijanie
var kw=$('.rosl'),kN=kw?+kw.dataset.n:0,kI=[],kc=-1,kin=0,kF=desk?Math.round(kN*.55):kN-1,ks=desk?1:2,cv,cx,k2=desk?$('.rosl2'):null,c2,x2,sp2=$('.scena h1 span+span'),sp1=$('.scena h1 span'),kx=.49;
function kroz(){var r=kw.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(kw.offsetWidth*d);cv.height=Math.round(kw.offsetHeight*d);if(c2){c2.width=cv.width;c2.height=cv.height}kc=-1;
 if(desk&&sp1&&scrollY<5){var R=document.createRange();R.selectNodeContents(sp1);kx=cl((R.getBoundingClientRect().right-r.left+.5*parseFloat(getComputedStyle(sp1).fontSize))/r.width,.3,.7);var L=$('.sc-p .lnk');if(L)kx=cl(Math.max(kx,(L.getBoundingClientRect().right-r.left+20)/r.width+.44*1.2*r.height/r.width),.3,.66)}}
function krys(v){var j=Math.round(cl(v,0,kN-1)/ks)*ks;if(j>kN-1)j-=ks;while(j>=0&&!(kI[j]&&kI[j].complete&&kI[j].naturalWidth))j-=ks;if(j<0||j===kc)return;kc=j;
 var W=cv.width,H=cv.height,im=kI[j],h=H*(desk?1.2:.62),w=h*im.naturalWidth/im.naturalHeight,x=W*(desk?kx:.66)-.5*w,y=desk?H*.035-.12*h:H-h;
 cx.fillStyle='#ebe7d3';cx.fillRect(0,0,W,H);cx.drawImage(im,x,y,w,h);kw.classList.add('on');
 if(c2){var hb=Math.round(H*.6),d,a,i,m,al;x2.clearRect(0,0,W,H);x2.drawImage(im,x,y,w,h);x2.clearRect(0,hb,W,H-hb);
  try{d=x2.getImageData(0,0,W,hb);a=d.data;for(i=0;i<a.length;i+=4){m=Math.max(Math.abs(a[i]-235),Math.abs(a[i+1]-231),Math.abs(a[i+2]-211));
   if(m<12)a[i+3]=0;else if(m<36){al=(m-12)/24;a[i]=cl((a[i]-235*(1-al))/al,0,255);a[i+1]=cl((a[i+1]-231*(1-al))/al,0,255);a[i+2]=cl((a[i+2]-211*(1-al))/al,0,255);a[i+3]=al*255}}
   x2.putImageData(d,0,0)}catch(e){x2.clearRect(0,0,W,H)}}}
if(kw){cv=kw.querySelector('canvas');cx=cv.getContext('2d');if(k2){c2=k2.querySelector('canvas');x2=c2.getContext('2d',{willReadFrequently:true})}kroz();addEventListener('resize',function(){kroz();req()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){kroz();req()});
 for(var q=0;q<kN;q+=ks){kI[q]=new Image();kI[q].onload=req;kI[q].src=kw.dataset.src+('0'+q).slice(-2)+'.webp'}
 kI[0].addEventListener('load',function(){var s0=performance.now(),T=desk?3200:3400;(function krok(n){var u=cl((n-s0)/T,0,1);kin=kF*(1-Math.pow(1-u,3));req();if(u<1)requestAnimationFrame(krok)})(s0)})}
function req(){t||(t=requestAnimationFrame(f))}
var sy=scrollY;function oy(el){var y=0;while(el){y+=el.offsetTop;el=el.offsetParent}return y}
function f(){t=0;var vh=innerHeight,r,p,e,i,k,o,dy=scrollY-sy;sy=Math.abs(dy)<.5?scrollY:sy+dy*(desk?.13:.24);var of=scrollY-sy;
 if(desk&&sc){r=sc.getBoundingClientRect();if(r.bottom>-50){p=cl(-(r.top+of)/(r.height-vh),0,1);e=cl((p-.24)/.66,0,1);e=e*e*(3-2*e);o=cl((p-.3)/.34,0,1);pin.style.setProperty('--o',o.toFixed(4));pin.style.setProperty('--p',p.toFixed(4));pin.style.setProperty('--e',e.toFixed(4));pin.style.setProperty('--mx',mx.toFixed(2));pin.style.setProperty('--my',my.toFixed(2))}}
 if(kw)krys(desk&&sc?Math.max(kin,kin>=kF-.5?kF+(kN-1-kF)*cl((p||0)/.34,0,1):0):kin);
 if(k2&&sp2){var b2=sp2.getBoundingClientRect(),q2=k2.getBoundingClientRect();k2.style.setProperty('--yb',((b2.top+b2.height*.1-q2.top)/(q2.height/k2.offsetHeight||1)).toFixed(1)+'px')}
 if(sl.length){r=wt.getBoundingClientRect();k=cl((vh*.84-r.top-of)/(r.height+vh*.28),0,1)*(sl.length+2);for(i=0;i<sl.length;i++){o=(.16+.84*cl(k-i,0,1)).toFixed(2);if(sl[i]._o!==o){sl[i]._o=o;sl[i].style.opacity=o}}}
 if(ha){r=ha.getBoundingClientRect();ha.style.setProperty('--s',cl((r.top+of+r.height/2-vh/2)/vh,-1,1).toFixed(3))}
 if(desk&&tor){r=tor.getBoundingClientRect();if(r.top<vh&&r.bottom>0){var pos=cl(-(r.top+of)/(r.height-vh),0,1)*(kf.length-1),sp=Math.min(innerWidth*.27,370)*1.03,ak=Math.round(pos);
  kf.forEach(function(c,i){var dd=i-pos,a=Math.abs(dd),li=c.parentNode;li.style.transform='translate3d('+(dd*sp).toFixed(1)+'px,0,'+(-a*170).toFixed(1)+'px) rotateY('+cl(-dd*22,-50,50).toFixed(1)+'deg)';li.style.opacity=cl(2.5-a*.72,0,1).toFixed(2);c.classList.toggle('akt',i===ak);li.style.zIndex=100-Math.round(a*10)})}}
 if(desk)ta.forEach(function(x){r=x.getBoundingClientRect();if(r.top>vh+80||r.bottom<-80)return;k=cl(1-(r.top+of+r.height)/(vh+r.height),0,1);if(x.dataset.k<0)k=1-k;x.scrollLeft=k*(x.scrollWidth-x.clientWidth)});
 ts.forEach(function(x){if(desk&&(x.classList.contains('kf')||x.classList.contains('karta')))return;if(!x.offsetParent)return;var q=cl((vh*1.02-(oy(x)-sy))/(vh*.55)-(+x.dataset.i||0)*.14,0,1);q=(q*q*(3-2*q)).toFixed(3);if(x._q!==q){x._q=q;x.style.setProperty('--q',q)}});
 if(sy!==scrollY)req()}
if(desk)addEventListener('pointermove',function(e){mx=(e.clientX/innerWidth-.5)*16;my=(e.clientY/innerHeight-.5)*-9;req()},{passive:true});
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);f()})();
