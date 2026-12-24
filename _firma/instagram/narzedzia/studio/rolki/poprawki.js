function ROLKA(tl){
 R.className='ciemne siatka';
 H.el('<div class="hak">Klient ma tylko <em>drobne poprawki</em></div>');
 const w=H.el(`<div class="abs" style="left:70px;right:70px;top:430px;height:860px;border-radius:44px;overflow:hidden;isolation:isolate;background:#FBF7F0;color:#2a1c12;box-shadow:0 50px 100px -40px #000">
  <div id="tlo" class="abs" style="inset:0;background:#FBF7F0"></div>
  <div id="logo" class="abs" style="left:48px;top:44px;font:400 46px Calistoga;color:#B4441F;transform-origin:0 0;z-index:5;white-space:nowrap">Forno</div>
  <div id="nav" class="abs" style="right:48px;top:56px;font:600 26px Inter;color:#7a6a5d">Menu &nbsp; Dowóz &nbsp; Kontakt</div>
  <div id="h" class="abs" style="left:48px;top:170px;width:560px;font:400 92px/1.02 Calistoga;letter-spacing:-.01em">Pizza z pieca, nie z folii</div>
  <div id="p" class="abs" style="left:48px;top:500px;width:430px;font:500 30px/1.45 Inter;color:#6b5a4c">Ciasto rośnie 48 godzin. Wypiekamy 90 sekund.</div>
  <div id="b" class="abs" style="left:48px;top:650px;background:#B4441F;color:#fff;font:700 32px Inter;padding:28px 42px;border-radius:20px">Zamów z dowozem</div>
  <img id="im" class="abs" src="pizza.svg" style="right:-120px;top:330px;width:520px;height:520px;object-fit:cover;border-radius:50%;transform:scale(1)">
 </div>`);
 const g=s=>H.q(s,w);
 const dy=[['Logo większe',1.0],['Jeszcze większe',2.5],['Trochę więcej koloru',4.0],['A może Comic Sans?',5.6],['I żeby się ruszało',7.2],['I konfetti, bo to radosna firma',9.0]];
 const kl=H.el('<div class="abs" style="left:70px;right:70px;top:1330px;height:220px"></div>');
 dy.forEach(([x,t],i)=>{const e=H.el(`<div class="bb ja" style="position:absolute;right:0;top:0;max-width:100%;font-size:50px;padding:30px 42px;margin:0;border-radius:44px 44px 12px 44px;background:#fff;color:#0e0f14">${x}</div>`,kl);
  tl.from(e,{scale:.4,opacity:0,duration:.28,ease:'back.out(2)'},t).to(e,{y:-70,opacity:0,duration:.2},(dy[i+1]?.[1]||11.0)-.06);H.sfx(t,'pop',1)});
 tl.to(g('#logo'),{scale:2.1,duration:.35,ease:'back.out(2)'},1.5);H.sfx(1.5,'thud',.7);
 tl.to(g('#logo'),{scale:4.6,duration:.4,ease:'back.out(2)'},3.0).to(g('#h'),{y:120,duration:.3},3.0).to(g('#nav'),{y:-120,duration:.2},3.0);H.sfx(3.0,'thud',1);
 tl.set(g('#tlo'),{background:'linear-gradient(120deg,#FFF200,#FF2FA0 55%,#00E1FF)'},4.55).set(g('#h'),{color:'#1200FF'},4.55).set(g('#logo'),{color:'#00A000'},4.55).set(g('#b'),{background:'#FF0000',borderRadius:0},4.55).set(g('#p'),{color:'#7000A0'},4.55);H.sfx(4.55,'blad',.8);
 tl.set([g('#logo'),g('#h'),g('#p'),g('#b')],{fontFamily:'"Comic Relief"'},6.15).set(g('#h'),{fontSize:84,fontWeight:700},6.15);H.sfx(6.15,'blad',.8);
 tl.to(g('#im'),{rotation:900,duration:3.6,ease:'none'},7.7).to(g('#h'),{rotation:5,duration:.18,repeat:19,yoyo:true,ease:'sine.inOut'},7.7).to(g('#b'),{scale:1.25,duration:.15,repeat:23,yoyo:true},7.7).to(g('#logo'),{skewX:14,duration:.2,repeat:17,yoyo:true},7.7);H.sfx(7.7,'whoosh',.8);
 const kol=['#FF2FA0','#FFF200','#00E1FF','#6A4DF6','#00E5B0','#FF6A00'];
 for(let i=0;i<90;i++){const c=H.el(`<div class="abs" style="left:${rnd()*940}px;top:-70px;width:${16+rnd()*18}px;height:${24+rnd()*20}px;background:${kol[i%6]};z-index:9"></div>`,w);tl.to(c,{y:960,x:(rnd()-.5)*260,rotation:rnd()*900,duration:1.3+rnd()*.8,ease:'none'},9.4+rnd()*.7)}
 H.sfx(9.4,'sukces',.9);
 // cisza i puenta
 const c=H.el('<div class="abs" style="inset:0;background:#0E0F14ee"></div>');tl.from(c,{autoAlpha:0,duration:.12},11.3);
 const e=H.el('<div class="abs" style="left:70px;right:70px;top:800px"><div class="bb ja" style="max-width:100%;font-size:60px;line-height:1.2;padding:44px 52px;background:#fff;color:#0e0f14;border-radius:54px 54px 14px 54px">A możemy wrócić do pierwszej wersji?</div></div>');
 tl.from(e,{scale:.5,opacity:0,duration:.3,ease:'back.out(1.7)'},11.9);H.sfx(11.9,'pop',1);H.sfx(12.0,'ding',.8);
 H.koniec(tl,13.9,'Wyślij to swojemu grafikowi.','Zasłużył. My pokazujemy trzy różne projekty, zanim ktoś poprosi o większe logo.');
 return{czas:16.8,muzyka:'energia',glos:.75};
}
