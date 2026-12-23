// kamienie lekko uciekają od kursora, każdy na swojej głębokości
(function(){var h=document.querySelector('.hero'),k=[].slice.call(document.querySelectorAll('.slad .k'));if(!matchMedia('(hover:hover)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
h.addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;k.forEach(function(g){var s=+g.dataset.g;g.style.translate=(-x*s).toFixed(1)+'px '+(-y*s).toFixed(1)+'px'})});
h.addEventListener('pointerleave',function(){k.forEach(function(g){g.style.translate='0px 0px'})})})();
