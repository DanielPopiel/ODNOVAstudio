// spokojny ruch: zdjęcie w hero lekko rośnie, treść wyłania się raz, małe stopy w rogu „idą” razem z przewijaniem
(function(){var d=document,h=d.querySelector('.hero'),g=d.querySelector('.tlo'),k=d.querySelector('.kroki'),t=0,o=[].slice.call(d.querySelectorAll('.odk'));
function f(){t=0;var y=scrollY;if(y<innerHeight*1.2)g&&(g.style.transform='scale('+(1.04+Math.min(1,y/innerHeight)*.1).toFixed(4)+')');k&&k.classList.toggle('b',Math.floor(y/220)%2===1)}
addEventListener('scroll',function(){t||(t=requestAnimationFrame(f))},{passive:true});f();
if(!('IntersectionObserver'in window)){o.forEach(function(x){x.classList.add('in')});return}
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -3% 0px'});o.forEach(function(x){io.observe(x)})})();

// opinie: jedna na raz, strzałki zmieniają
(function(){var c=[].slice.call(document.querySelectorAll('.opi .cyt')),b=document.querySelectorAll('.opi-n button'),i=0;function z(k){c[i].classList.remove('akt');i=(i+k+c.length)%c.length;c[i].classList.add('akt')}if(b.length){b[0].addEventListener('click',function(){z(-1)});b[1].addEventListener('click',function(){z(1)})}})();
