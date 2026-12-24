function ROLKA(tl){
 R.className='fiolet';
 H.el('<div class="hak">Prawda czy mit? <em>Trzy pytania o internet</em></div>');
 const P=[['Błąd 404 wziął nazwę od pokoju 404 w CERN','MIT','To zwykła numeracja. Czwórka na początku oznacza błąd w zapytaniu.'],
  ['Pierwsza strona internetowa świata nadal działa','PRAWDA','Jest z 1991 roku. Wpisz info.cern.ch i zobacz sam.'],
  ['„Lorem ipsum” to przypadkowe słowa','MIT','To pocięty traktat Cycerona z 45 roku przed naszą erą.']];
 const T=[0,4.7,9.4];
 P.forEach(([q,o,w],i)=>{const t=T[i];
  const k=H.el(`<div class="abs" style="left:70px;right:70px;top:470px;height:1040px;border-radius:52px;background:#fff;color:#0E0F14;padding:64px 58px;box-shadow:0 60px 110px -40px #1a0c66"><div style="font:700 36px Inter;color:#6A4DF6">${i+1} z 3</div><div style="font:800 78px/1.1 Sora;letter-spacing:-.03em;margin-top:28px;text-wrap:balance">${q}</div><div class="pa" style="position:absolute;left:58px;right:58px;bottom:64px;height:22px;border-radius:20px;background:#ECEAF8;overflow:hidden"><div style="height:100%;background:#6A4DF6;transform-origin:0 0"></div></div><div class="od" style="position:absolute;left:58px;right:58px;bottom:64px"><div class="pi" style="display:inline-block;font:800 112px Sora;letter-spacing:-.03em;color:#fff;background:${o==='MIT'?'#E0324A':'#0E8A66'};padding:8px 44px 18px;border-radius:26px">${o}</div><div style="font:500 42px/1.36 Inter;margin-top:32px;color:#3c3e4c">${w}</div></div></div>`);
  if(i){tl.fromTo(k,{x:1100,rotation:7},{x:0,rotation:0,duration:.34,ease:'power3.out'},t);H.sfx(t,'swish',1)}
  tl.fromTo(H.q('.pa>div',k),{scaleX:1},{scaleX:0,duration:2.0,ease:'none'},t+.2);[.3,.8,1.3,1.8].forEach(x=>H.sfx(t+x,'tick',.8));
  gsap.set(H.q('.od',k),{autoAlpha:0});tl.set(H.q('.pa',k),{autoAlpha:0},t+2.2).set(H.q('.od',k),{autoAlpha:1},t+2.2).fromTo(H.q('.pi',k),{scale:2.6,rotation:-14,opacity:0},{scale:1,rotation:-4,opacity:1,duration:.22,ease:'power4.in',transformOrigin:'30% 50%'},t+2.2);H.sfx(t+2.4,'thud',1.1);H.sfx(t+2.42,o==='MIT'?'blad':'sukces',.7);
  tl.fromTo(k,{y:0},{y:10,duration:.05,repeat:3,yoyo:true},t+2.42);
  if(i<2)tl.to(k,{x:-1100,rotation:-7,duration:.3,ease:'power3.in'},t+4.45)});
 const e=H.koniec(tl,14.2,'Ile miałeś dobrze?','Napisz w komentarzu: 0, 1, 2 czy 3.');e.style.background='#0E0F14';
 return{czas:17,muzyka:'house',glos:.8};
}
