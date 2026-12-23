/* HERO: litera O rośnie w okno na mieszkanie */
(function(){var H=document.documentElement;if(!H.classList.contains('js')||H.classList.contains('rm'))return;
var $=function(s){return document.querySelector(s)},MOB=H.classList.contains('mob');
var pin=$('#pin'),stage=$('#stage'),win=$('#win'),img=win.querySelector('img'),word=$('#word'),D=$('#lD'),M=$('#lM'),O=$('#lO'),ring=$('#ring'),top=$('#htop'),cap=$('#hcap'),hdr=$('#hdr');
var clamp=function(x,a,b){return Math.min(b==null?1:b,Math.max(a||0,x))},seg=function(p,a,b){return clamp((p-a)/(b-a))},io=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},eo=function(t){return 1-Math.pow(1-t,3)};
var cx=0,cy=0,r0=0,rMax=1,t0=performance.now(),P=0,last=t0,K0='';
function measure(){word.style.transform='';var pb=pin.getBoundingClientRect(),ob=O.getBoundingClientRect();
 cx=ob.left-pb.left+ob.width/2;cy=ob.top-pb.top+ob.height/2;var bw=parseFloat(getComputedStyle(ring).borderTopWidth)||0;r0=Math.max(4,ob.width/2-bw);
 rMax=Math.hypot(Math.max(cx,pb.width-cx),Math.max(cy,pb.height-cy))+4}
measure();addEventListener('resize',measure);document.fonts&&document.fonts.ready.then(measure);
function target(now){if(MOB){var T=11,t=((now-t0)/1000)%T;
  // telefon: pauza, okno się otwiera, pauza na zdjęciu, zamyka się
  return t<1.6?0:t<4.6?(t-1.6)/3:t<8.4?1:t<10.4?1-(t-8.4)/2:0}
 var r=stage.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
window.__seek=function(p){window.__fp=p}; // do zrzutów
function frame(now){var dt=Math.min(.05,(now-last)/1000);last=now;
 var T=window.__fp!=null?window.__fp:target(now);P=(MOB||window.__fp!=null)?T:P+(T-P)*Math.min(1,dt*7);if(Math.abs(T-P)<1e-4)P=T;
 var sy=Math.round(scrollY),key=P+'|'+sy+'|'+cx+'|'+rMax;if(key===K0){if(vis)requestAnimationFrame(frame);else run=false;return}K0=key;
 var p=P,e=io(seg(p,.04,.72)),k=e;
 var r=r0+(rMax-r0)*Math.pow(k,1.6);
 win.style.setProperty('--r',r.toFixed(1)+'px');win.style.setProperty('--cx',cx.toFixed(1)+'px');win.style.setProperty('--cy',cy.toFixed(1)+'px');
 win.style.setProperty('--ws',(1.28-.28*eo(seg(p,.04,.85))).toFixed(4));win.style.setProperty('--wo',eo(seg(p,.6,.9)).toFixed(3));
 ring.style.transform='scale('+(r/r0).toFixed(4)+')';ring.style.opacity=(1-seg(p,.45,.7)).toFixed(3);
 var sx=innerWidth*.55*eo(seg(p,.02,.5));D.style.transform='translateX('+(-sx).toFixed(1)+'px)';M.style.transform='translateX('+sx.toFixed(1)+'px)';
 D.style.opacity=M.style.opacity=(1-seg(p,.12,.42)).toFixed(3);
 var to=1-seg(p,.02,.2);top.style.opacity=to.toFixed(3);top.style.transform='translateY('+(-30*(1-to)).toFixed(1)+'px)';top.style.visibility=to<.01?'hidden':'visible';
 var co=eo(seg(p,.74,.92));cap.style.opacity=co.toFixed(3);cap.style.visibility=co<.01?'hidden':'visible';cap.style.transform='translateY('+(20*(1-co)).toFixed(1)+'px)';
 var dark=r>Math.max(cy,innerHeight*.5)*1.02;hdr.classList.toggle('ov',dark&&(MOB||p<.995));
 var sb=stage.getBoundingClientRect().bottom;hdr.classList.toggle('solid',sb<hdr.offsetHeight+2||(!dark&&p>0.01&&!MOB));
 if(vis)requestAnimationFrame(frame);else run=false}
var vis=true,run=true;new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!run){run=true;last=performance.now();requestAnimationFrame(frame)}}).observe(pin);
requestAnimationFrame(frame);
})();
