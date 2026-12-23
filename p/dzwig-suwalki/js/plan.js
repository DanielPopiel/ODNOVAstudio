/* Plan podnoszenia: rysunek z wymiarów + gotowy opis zlecenia (SMS / e-mail). */
(function(){
var $=function(i){return document.getElementById(i)},s=$('rys'),I='../dzwig-suwalki/img/ladunek/';
var L={silos:['silos',2.1,8.4,6],jacht:['jacht',10,3.75,9],domek:['domek',4.6,4.5,8],glaz:['głaz',3,2.2,12],modul:['kontener lub moduł',9,2.63,7],inne:['inny ładunek',3,2.4,5]};
var c={m:6,h:8,r:10},raf=0,st=null;
function v(){return{m:+$('fm').value,h:+$('fh').value,r:+$('fr').value}}
function co(){return document.querySelector('[name=co]:checked').value}
function rys(){var k=co(),l=L[k],lw=l[1],lh=l[2],gy=548,tip=c.h+lh+(k==='silos'?3.4:4.2)+1.6,sk=Math.min(500/(tip+1.5),640/(c.r+lw/2+3),25),x0=170,X=function(m){return x0+m*sk},Y=function(m){return gy-m*sk};
var px=X(0),py=Y(2.7),tx=X(c.r),ty=Y(tip),a=Math.atan2(py-ty,tx-px),len=Math.hypot(tx-px,py-ty),n=[Math.sin(a),Math.cos(a)],o='';
for(var i=0;i<=30;i+=5){var y=Y(i);if(y>20)o+='<path d="M60 '+y+'H880" stroke="#fff" stroke-opacity="'+(i?.09:.0)+'"/>'+(i?'<text x="60" y="'+(y-6)+'" class="sk">'+i+' m</text>':'')}
o+='<path d="M20 '+gy+'H890" stroke="#e9ecea" stroke-width="3"/>';
if(c.h>.3)o+='<rect x="'+(tx-(lw/2+.5)*sk)+'" y="'+Y(c.h)+'" width="'+(lw+1)*sk+'" height="'+c.h*sk+'" fill="url(#kr)" stroke="#6b777d" stroke-width="1.5"/>';
/* wysięgnik: 4 człony */
for(i=3;i>=0;i--){var w=[1.05,.86,.68,.5][i]*sk/2+1.5,q=len*(i+1)/4,q0=i?0:-1*sk,A=[px+Math.cos(a)*q0,py-Math.sin(a)*q0],B=[px+Math.cos(a)*q,py-Math.sin(a)*q];o+='<path d="M'+(A[0]-n[0]*w)+' '+(A[1]-n[1]*w)+'L'+(B[0]-n[0]*w)+' '+(B[1]-n[1]*w)+'L'+(B[0]+n[0]*w)+' '+(B[1]+n[1]*w)+'L'+(A[0]+n[0]*w)+' '+(A[1]+n[1]*w)+'Z" fill="'+(i===3?'#3b4246':['#ffc20a','#f3b500','#e7aa00'][i])+'" stroke="#14181b" stroke-width="1"/>'}
o+='<path d="M'+X(1.1)+' '+Y(2.3)+'L'+(px+Math.cos(a)*len*.2)+' '+(py-Math.sin(a)*len*.2)+'" stroke="#c3cacc" stroke-width="'+Math.max(3,.26*sk)+'"/>';
var R=function(x,y,w,h,f,r){return'<rect x="'+X(x)+'" y="'+Y(y+h)+'" width="'+w*sk+'" height="'+h*sk+'" fill="'+f+'" rx="'+(r||0)*sk+'"/>'};
o+=R(-7.4,1,11,.8,'#59646a')+R(-8,.9,2.3,2.2,'#ffc20a',.25)+R(-7.7,1.9,1.1,.9,'#1b2429',.1)+R(-1.9,1.8,3.4,1.1,'#ffc20a',.15)+R(-3,1.8,1.3,1.3,'url(#pa)')+R(1.2,1.7,1.1,1.8,'#ffc20a',.2)+R(1.55,2.3,.75,.95,'#1b2429',.1);
[-6.6,-4.9,.7,2.4].forEach(function(x){o+='<circle cx="'+X(x)+'" cy="'+Y(.62)+'" r="'+.64*sk+'" fill="#0c0f11" stroke="#59646a" stroke-width="1.5"/><circle cx="'+X(x)+'" cy="'+Y(.62)+'" r="'+.3*sk+'" fill="#ffc20a"/>'});
[-3.6,3.6].forEach(function(x){o+=R(x-.12,0,.24,1.6,'#c3cacc')+R(x-.45,0,.9,.14,'#c3cacc')});
/* człowiek dla skali */
o+='<g fill="#e9ecea">'+R(4.9,0,.42,1.42,'#e9ecea',.2)+'<circle cx="'+X(5.11)+'" cy="'+Y(1.62)+'" r="'+.19*sk+'"/></g>';
/* lina, hak, ładunek */
var top=Y(c.h+lh+.35),hy=top-(k==='silos'?2:2.6)*sk;o+='<path d="M'+tx+' '+ty+'V'+hy+'" stroke="#e9ecea" stroke-width="2.5"/><rect x="'+(tx-.35*sk)+'" y="'+(hy-.5*sk)+'" width="'+.7*sk+'" height="'+.7*sk+'" fill="url(#pa)"/>';
var zx=lw*({jacht:.3,glaz:.3,silos:.36,modul:.12,domek:.46}[k]||.4),zy=top+lh*sk*({domek:.32,jacht:.3,glaz:.22,silos:.06,modul:.18}[k]||0);o+='<path d="M'+(tx-zx*sk)+' '+zy+'L'+tx+' '+(hy+.2*sk)+'L'+(tx+zx*sk)+' '+zy+'" fill="none" stroke="#ff6a1f" stroke-width="3"/>';
o+=k==='inne'?'<rect x="'+(tx-lw/2*sk)+'" y="'+top+'" width="'+lw*sk+'" height="'+lh*sk+'" fill="#8b979d"/><text class="wm" x="'+tx+'" y="'+(top+lh*sk/2+8)+'" text-anchor="middle" style="fill:#14181b">?</text>':'<image href="'+I+k+'.webp" x="'+(tx-lw/2*sk)+'" y="'+top+'" width="'+lw*sk+'" height="'+lh*sk+'" preserveAspectRatio="xMidYMax meet"/>';
/* wymiary */
o+='<path d="M'+px+' '+(gy+12)+'v18M'+tx+' '+(gy+12)+'v18M'+px+' '+(gy+21)+'H'+tx+'" stroke="#ffc20a" stroke-width="2" fill="none"/><text class="wm" x="'+(px+tx)/2+'" y="'+(gy+46)+'" text-anchor="middle">'+Math.round(c.r)+' m</text>';
if(c.h>.6){var hx=Math.min(872,tx+(lw/2+1.2)*sk);o+='<path d="M'+(hx-8)+' '+Y(c.h)+'h16M'+hx+' '+Y(c.h)+'V'+gy+'" stroke="#ffc20a" stroke-width="2" fill="none"/><text class="wm" x="'+(hx-10)+'" y="'+(Y(c.h/2)+7)+'" text-anchor="end">'+Math.round(c.h)+' m</text>'}
s.innerHTML='<defs><pattern id="kr" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#20272b"/><path d="M0 0V12" stroke="#465056" stroke-width="3"/></pattern><pattern id="pa" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#fff"/><rect width="6" height="12" fill="#e0301e"/></pattern></defs>'+o}
function opis(){var x=v(),l=L[co()],g=$('fg').value.trim();$('om').textContent=(x.m===30?'30 t lub więcej':'ok. '+x.m+' t');$('oh').textContent=x.h?x.h+' m':'na ziemię';$('or').textContent=x.r+' m';
var mo=x.m*x.r,dl=Math.hypot(x.r,x.h+l[2]+3),t;
if(mo<=40&&dl<=24)t='<b>Zwykle wystarczy dźwig 35 t.</b> Jest mniejszy i łatwiej nim wjechać na ciasną działkę.';else if(mo<=120&&dl<=36)t='<b>Tu raczej potrzebny jest dźwig 70 t.</b> Ma większy zasięg i siłę.';else t='<b>To zlecenie trzeba omówić przez telefon.</b> Może wystarczy podjechać bliżej albo podzielić ładunek.';$('pod').innerHTML=t;
var b='Dzień dobry, potrzebuję dźwigu z operatorem. Ładunek: '+l[0]+', ok. '+x.m+(x.m===30?' t lub więcej':' t')+'. Wysokość: '+(x.h?x.h+' m':'na ziemi')+'. Odległość od dźwigu: '+x.r+' m.'+(g?' Miejscowość: '+g+'.':'')+' Proszę o wycenę i termin.';
$('sms').href='sms:+48604079734?&body='+encodeURIComponent(b);$('eml').href='mailto:dzwigandrzej@gmail.com?subject='+encodeURIComponent('Zapytanie o dźwig'+(g?', '+g:''))+'&body='+encodeURIComponent(b)}
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function anim(){raf=0;var x=v(),d=0;['h','r'].forEach(function(k){var q=x[k]-c[k];d+=Math.abs(q);c[k]+=RM?q:q*.16});if(d<.03){c.h=x.h;c.r=x.r}rys();if(d>=.03)raf=requestAnimationFrame(anim)}
function zm(){opis();if(!raf)raf=requestAnimationFrame(anim)}
$('plan').addEventListener('input',function(e){if(e.target.name==='co')$('fm').value=L[e.target.value][3];zm()});
if(!RM){c.h=0;c.r=5}opis();rys();zm();
})();
