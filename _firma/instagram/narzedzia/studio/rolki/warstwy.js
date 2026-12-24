function ROLKA(tl){
 R.className='ciemne siatka';
 H.el('<div class="hak">Strona internetowa <em>rozłożona na części</em></div>');
 const L=[
  ['Domena','Adres strony. Kup go na swoją firmę, nie na wykonawcę.','#6A4DF6',`<div style="position:absolute;left:36px;right:36px;top:360px;background:#fff;color:#0e0f14;border-radius:26px;padding:34px;font:700 44px Inter;text-align:center">twojafirma.pl</div>`],
  ['Hosting','Miejsce, w którym strona mieszka. Małej firmie wystarczy proste.','#2B2F3D',[0,1,2,3].map(i=>`<div style="position:absolute;left:44px;right:44px;top:${120+i*170}px;height:120px;border-radius:18px;background:#3A3F52"><i style="position:absolute;right:30px;top:46px;width:26px;height:26px;border-radius:50%;background:#00E5B0"></i></div>`).join('')],
  ['Treść','Co robisz, gdzie i za ile. To ona sprzedaje.','#F7F7F4',`<div style="position:absolute;left:40px;top:468px;right:30px;font:800 44px/1.08 Sora;color:#0e0f14">Podłogi w Lublinie</div><div style="position:absolute;left:40px;top:545px;font:600 34px Inter;color:#555">Od 120 zł za metr</div>`],
  ['Zdjęcia','Twoje realizacje, nie bank zdjęć.','#00000000',`<div style="position:absolute;left:0;right:0;top:110px;height:330px;background:url(../../../../img/po_remoncie.png) center/cover;border-radius:0"></div>`],
  ['Dane dla Google','Nazwa, adres i godziny zapisane w kodzie.','#00000000',`<div style="position:absolute;left:40px;right:40px;top:690px;background:#0E0F14;color:#00E5B0;border-radius:18px;padding:24px;font:500 25px/1.5 'JetBrains Mono'">"@type": "LocalBusiness"<br>"openingHours": "Mo-Fr"</div>`],
  ['Przycisk','Telefon pod kciukiem, na każdej podstronie.','#00000000',`<div style="position:absolute;left:40px;right:40px;bottom:40px;background:#00E5B0;color:#0e0f14;border-radius:26px;padding:36px;text-align:center;font:800 40px Inter">Zadzwoń</div>`]];
 const sc=H.el('<div class="abs" style="left:0;top:380px;width:1080px;height:1000px;perspective:2600px"><div class="g" style="position:absolute;left:280px;top:20px;width:520px;height:900px;transform-style:preserve-3d"></div></div>');
 const g=H.q('.g',sc);const E=L.map((l,i)=>H.el(`<div class="abs" style="inset:0;border-radius:52px;background:${l[2]};overflow:hidden;${l[2]==='#00000000'?'border:3px dashed #ffffff55;':'box-shadow:0 0 0 3px #ffffff22;'}">${l[3]}</div>`,g));
 const G=118;gsap.set(g,{rotationX:56,rotationZ:-34,scale:.86,y:40});
 E.forEach((e,i)=>{tl.fromTo(e,{z:(i-2.5)*24},{z:(i-2.5)*G,duration:.9,ease:'back.out(1.4)'},0)});H.sfx(0,'whoosh',1);H.sfx(.55,'thud',.8);
 tl.to(g,{rotationZ:-26,duration:10.4,ease:'none'},0);
 const O=H.el('<div class="abs" style="left:70px;right:110px;top:1370px;height:270px"></div>');
 L.forEach((l,i)=>{const t=1.2+i*1.5,e=H.el(`<div class="abs" style="left:0;right:0;top:0"><div style="font:800 62px Sora;letter-spacing:-.02em"><span style="color:#00E5B0">${i+1}</span>&nbsp; ${l[0]}</div><div style="font:500 40px/1.34 Inter;color:#c9cad4;margin-top:14px">${l[1]}</div></div>`,O);
  tl.from(e,{x:60,opacity:0,duration:.26,ease:'power3.out'},t);if(i<5)tl.to(e,{x:-60,opacity:0,duration:.16},t+1.36);else tl.to(e,{opacity:0,duration:.2},10.3);
  H.sfx(t,'pop',.9);tl.to(E.filter((_,k)=>k!==i),{opacity:.2,duration:.22},t).to(E[i],{opacity:1,x:26,y:-26,duration:.22},t).to(E[i],{x:0,y:0,duration:.2},t+1.3)});
 tl.to(E,{opacity:1,duration:.2},10.3).to(E,{z:0,duration:.45,ease:'power3.in'},10.4).to(g,{rotationX:0,rotationZ:0,scale:1.04,y:60,duration:.6,ease:'power3.inOut'},10.5);
 tl.to(E[4],{autoAlpha:0,duration:.15},10.75);E.slice(3).forEach(e=>tl.set(e,{borderColor:'transparent'},10.8));H.sfx(10.5,'whoosh',.9);H.sfx(10.95,'thud',1);H.sfx(11.1,'ding',.7);
 H.koniec(tl,12.6,'Której warstwy brakuje u Ciebie?','Darmowy audyt na odnovastudio.com pokaże to w około 30 sekund.');
 return{czas:15.5,muzyka:'mocna',glos:.8};
}
