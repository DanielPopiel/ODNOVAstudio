(function(){var d=document,A=function(s){return[].slice.call(d.querySelectorAll(s))};
// zakładki cennika
var b=A('.zak-m button'),k=A('.karta');function w(i,f){b.forEach(function(x,j){x.setAttribute('aria-selected',i===j);x.tabIndex=i===j?0:-1;k[j].hidden=i!==j});if(f)b[i].focus()}
b.forEach(function(x,i){x.addEventListener('click',function(){w(i)});x.addEventListener('keydown',function(e){var r=/Down|Right/.test(e.key)?1:/Up|Left/.test(e.key)?-1:0;if(r&&/^Arrow/.test(e.key)){e.preventDefault();w((i+r+b.length)%b.length,1)}})});w(0);
// menu w panelu pokazuje, gdzie jesteś
var n=A('.hdr>.nav a'),t=0;function f(){t=0;var c=-1;n.forEach(function(a,i){var s=d.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<innerHeight*.45)c=i});if(innerHeight+scrollY>=d.documentElement.scrollHeight-4)c=n.length-1;n.forEach(function(a,i){a.classList.toggle('tu',i===c)})}
addEventListener('scroll',function(){t||(t=requestAnimationFrame(f))},{passive:true});f()})();
