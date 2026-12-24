function ROLKA(tl){
 R.className='jasne';
 const m=H.el('<div class="abs" style="inset:0;background:#E9EEF0"></div>');
 m.innerHTML='<svg width="1080" height="1920" viewBox="0 0 1080 1920" fill="none"><path d="M-40 420C300 520 420 300 1120 420M-40 900C200 800 500 1000 1120 860M240-20C300 500 180 900 320 1940M780-20C700 400 860 900 760 1940M-40 1380C400 1300 700 1500 1120 1360" stroke="#fff" stroke-width="34"/><path d="M-40 640C300 700 700 560 1120 660M520-20C560 600 480 1200 560 1940" stroke="#fff" stroke-width="16"/><path d="M880 1000c120-60 260 40 240 200s-220 160-280 60-80-200 40-260z" fill="#CFE6CF"/><path d="M-60 60c160-40 260 40 220 160S-20 380-80 300z" fill="#BFDDF0"/></svg>';
 H.el('<div class="abs" style="left:0;right:0;top:0;height:430px;background:linear-gradient(#F7F7F4 78%,#F7F7F400)"></div>');
 const h=H.el('<div class="hak">Cieknie rura. <em>Do kogo dzwonisz?</em></div>');
 const D=[['Hydro-Max','3,9','8 opinii','Zamknięte','#C2352B','Ostatnia opinia: 2 lata temu','#B8BCC4'],
  ['Instal Pogotowie','4,8','41 opinii','Brak godzin otwarcia','#8b8d9a','Bez zdjęć, bez strony','#B8BCC4'],
  ['Wod-Kan Nowak','4,7','63 opinie','Otwarte do 22:00','#0E8A66','„Był po 40 minutach” · wczoraj','img']];
 const K=D.map((d,i)=>{const e=H.el(`<div class="abs" style="left:56px;right:56px;top:${440+i*352}px;height:326px;background:#fff;border-radius:38px;box-shadow:0 20px 50px -18px #0005;padding:34px 36px 30px 36px"><div style="display:flex;gap:28px"><div style="flex:1"><div style="font:800 46px Inter;letter-spacing:-.02em"><span style="color:#6A4DF6">${i+1}.</span> ${d[0]}</div><div class="oc" style="font:600 36px Inter;margin-top:14px;color:#3c3e4c;width:fit-content">${d[1]} <span style="color:#F5A300">★★★★${i?'★':'<span style="color:#ddd">★</span>'}</span> <span style="color:#777;font-weight:500">${d[2]}</span></div><div class="go" style="font:700 36px Inter;margin-top:14px;color:${d[4]};width:fit-content">${d[3]}</div><div class="op" style="font:500 33px Inter;margin-top:14px;color:#5b5d6d;width:fit-content">${d[5]}</div></div><div style="width:190px;height:190px;border-radius:26px;background:${d[6]==='img'?'url(../../../../img/po_remoncie.png) 30% 60%/cover':'#E4E6EA'};display:grid;place-items:center;font:600 26px Inter;color:#9a9ca8">${d[6]==='img'?'':'brak zdjęć'}</div></div></div>`);if(i)0;return e});
 K.forEach((e,i)=>{tl.from(e,{y:90+i*70,duration:.34,ease:'power3.out'},i*.1);H.sfx(i*.14+.05,'pop',.8)});
 // wybór
 const pas=H.el('<div class="abs" style="left:56px;right:56px;top:1512px;height:26px;border-radius:30px;background:#fff;overflow:hidden;box-shadow:0 6px 20px #0002"><div style="height:100%;background:#6A4DF6;transform-origin:0 0"></div></div>');
 const w=H.el('<div class="abs" style="left:56px;right:56px;top:1556px;text-align:center;font:700 42px Inter">Wybierz: 1, 2 czy 3</div>');
 tl.from([pas,w],{autoAlpha:0,duration:.2},.6).fromTo(pas.firstChild,{scaleX:1},{scaleX:0,duration:3.6,ease:'none'},.8);[.8,1.8,2.8,3.6,4.0].forEach(t=>H.sfx(t,'tick',.8));tl.to([pas,w],{autoAlpha:0,duration:.15},4.5);
 const x=(i,s,t)=>{const e=H.q(s,K[i]);const l=H.el('<i style="position:absolute;height:7px;background:#E0324A;border-radius:9px;transform-origin:0 0"></i>',K[i]);const b=e.getBoundingClientRect(),k=K[i].getBoundingClientRect();l.style.left=(e.offsetLeft)+'px';l.style.top=(e.offsetTop+e.offsetHeight/2)+'px';l.style.width=e.offsetWidth+'px';tl.from(l,{scaleX:0,duration:.18,ease:'power2.out'},t);H.sfx(t,'swish',.8)};
 x(0,'.go',4.8);tl.to(K[0],{opacity:.4,scale:.95,duration:.25},5.6);H.sfx(5.6,'blad',.6);
 x(1,'.go',6.4);x(1,'.op',7.0);tl.to(K[1],{opacity:.4,scale:.95,duration:.25},7.8);H.sfx(7.8,'blad',.6);
 tl.to(K[2],{scale:1.04,boxShadow:'0 0 0 8px #0E8A66, 0 40px 80px -20px #0008',duration:.3,ease:'back.out(2)'},8.5);H.sfx(8.5,'sukces',.8);
 const b=H.el('<div class="abs" style="left:56px;right:56px;top:1500px;height:120px;border-radius:34px;background:#0E8A66;color:#fff;display:grid;place-items:center;font:800 46px Inter">Zadzwoń</div>');tl.from(b,{y:80,opacity:0,duration:.3,ease:'back.out(1.8)'},9.0).to(b,{scale:.95,duration:.08,repeat:1,yoyo:true},10.1);H.sfx(10.1,'click',1);[10.4,10.9].forEach(t=>H.sfx(t,'wibr',1));
 const h2=H.el('<div class="hak">Wygrał godzinami, zdjęciem i <em>świeżą opinią</em></div>');gsap.set(h2,{autoAlpha:0});tl.set(h,{autoAlpha:0},8.5).set(h2,{autoAlpha:1},8.5).from(h2,{y:30,duration:.3},8.5);
 H.koniec(tl,12,'Twoja wizytówka: 1, 2 czy 3?','Lista 30 punktów do sprawdzenia w godzinę jest na blogu odnovastudio.com.');
 return{czas:14.9,muzyka:'jasna',glos:.8};
}
