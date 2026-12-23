// zdjęcie rozszerza się do krawędzi ekranu przy przewijaniu
(function(){var k=document.querySelector('.kadr');if(!k||matchMedia('(prefers-reduced-motion:reduce)').matches)return;var t=0;
function f(){t=0;var r=k.getBoundingClientRect(),v=innerHeight;k.style.setProperty('--k',Math.max(0,Math.min(1,scrollY/Math.max(1,r.top+scrollY-v*.12))).toFixed(4))}
addEventListener('scroll',function(){t||(t=requestAnimationFrame(f))},{passive:true});addEventListener('resize',f);f()})();
