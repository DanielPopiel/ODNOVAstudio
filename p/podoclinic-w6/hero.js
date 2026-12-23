// stopa obok listy pokazuje miejsce, o którym czytasz (najechanie, klawiatura albo przewijanie)
(function(){var d=document,m=d.querySelector('.gdzie .st'),g=[].slice.call(d.querySelectorAll('.str')),t=0,rec=false;if(!m)return;
function u(x){m.dataset.on=x.dataset.z}
function f(){t=0;if(rec)return;var s=innerHeight*.5,b=g[0];g.forEach(function(x){if(x.getBoundingClientRect().top<s)b=x});u(b)}
g.forEach(function(x){x.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){rec=true;u(x)}});x.addEventListener('pointerleave',function(){rec=false;f()});x.addEventListener('focusin',function(){u(x)})});
addEventListener('scroll',function(){rec=false;t||(t=requestAnimationFrame(f))},{passive:true});f()})();
