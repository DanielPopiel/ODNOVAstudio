// Rolka „strona od zera w 15 sekund”. d={hak,url,foto,poz,kroje:[…],kroj,skala,tytul,pod,kolory:[[tło,tekst,akcent]…],uslugi:[[n,c]…],btn,toast,muzyka}
function BUDOWA(tl,d){
 R.className='ciemne siatka';
 H.el(`<div class="hak">${d.hak}</div>`);
 const zeg=H.el('<div class="abs sora" style="right:70px;top:500px;font-weight:800;font-size:64px;color:#00E5B0;font-variant-numeric:tabular-nums">00:00</div>');
 const krok=H.el('<div class="abs" style="left:70px;top:508px;font:600 42px Inter;color:#a9abb8">Szkic</div>');
 const KR=[[0,'Szkic'],[2.1,'Zdjęcie'],[3.1,'Krój pisma'],[5.0,'Kolor'],[6.8,'Oferta'],[8.5,'Przycisk'],[10.2,'Klient']];
 POKE.push(t=>{zeg.textContent='00:'+String(Math.min(15,Math.floor(t*1.27))).padStart(2,'0');let k=KR[0][1];KR.forEach(([a,b])=>{if(t>=a)k=b});krok.textContent=k});
 const P=H.el('<div class="abs" style="left:0;top:0;width:1080px;height:1920px;perspective:2200px"><div class="f abs" style="left:215px;top:610px;width:650px;height:1040px;border-radius:70px;background:#1d2029;padding:16px;box-shadow:0 60px 120px -30px #000"><div class="s" style="position:relative;width:100%;height:100%;border-radius:56px;overflow:hidden;background:#fff;color:#15161c"></div></div></div>');
 const f=H.q('.f',P),s=H.q('.s',P);
 const k0=d.kolory[d.kolory.length-1];
 s.innerHTML=`<div class="n abs" style="left:36px;right:36px;top:40px;display:flex;justify-content:space-between;align-items:center"><b class="naz" style="font-size:38px;opacity:0">${d.nazwa}</b><i style="width:54px;height:6px;background:currentColor;box-shadow:0 14px 0 currentColor;opacity:.8"></i></div>
 <div class="ph abs" style="left:0;right:0;top:112px;height:372px;background:url(../../../../img/${d.foto}) ${d.poz||'center'}/cover"></div>
 <div class="ty abs" style="left:36px;right:30px;top:508px;font-size:${d.skala||66}px;line-height:1.02;opacity:0">${d.tytul}</div>
 <div class="us abs" style="left:36px;right:36px;top:${d.usTop||666}px">${d.uslugi.map(u=>`<div class="u" style="display:flex;justify-content:space-between;padding:15px 0;border-bottom:2px solid;border-color:#8884;font:600 30px Inter"><span>${u[0]}</span><b>${u[1]}</b></div>`).join('')}</div>
 <div class="bt abs" style="left:36px;right:36px;bottom:36px;height:100px;border-radius:26px;display:grid;place-items:center;font:700 34px Inter">${d.btn}</div>
 <div class="sz abs" style="inset:0"><i class="w" style="left:36px;top:44px;width:190px;height:36px"></i><i class="w" style="left:0;right:0;top:112px;height:372px;border-radius:0;background:repeating-linear-gradient(45deg,#e9e9f0 0 26px,#dfdfe8 26px 52px)"></i><i class="w" style="left:36px;top:514px;width:500px;height:54px"></i><i class="w" style="left:36px;top:584px;width:360px;height:54px"></i><i class="w" style="left:36px;right:36px;top:684px;height:38px"></i><i class="w" style="left:36px;right:36px;top:748px;height:38px"></i><i class="w" style="left:36px;right:36px;bottom:36px;height:100px;border-radius:26px"></i></div>`;
 const q=x=>H.q(x,s),W=H.qa('.w',s);W.forEach(w=>{w.style.position='absolute';w.style.background=w.style.background||'#e2e2ea';if(!w.style.borderRadius)w.style.borderRadius='12px'});
 W.forEach((w,i)=>{tl.from(w,{y:(i%2?1:-1)*340,x:(i%3-1)*260,rotation:(i%2?14:-14),opacity:0,duration:.34,ease:'power4.out'},1.0+i*.11);H.sfx(1.12+i*.11,'tick',.8)});
 // pierwsza klatka = gotowy efekt, potem rozsypka do zera
 const g=s.cloneNode(true);f.appendChild(g);g.style.cssText+=`;position:absolute;left:16px;top:16px;width:618px;height:1008px;background:${k0[0]};color:${k0[1]};z-index:7`;H.qa('.w',g).forEach(w=>w.remove());const gq=x=>H.q(x,g);gq('.ty').style.cssText+=`;opacity:1;font-family:${d.kroj[0]};font-weight:${d.kroj[1]}`;gq('.naz').style.cssText+=`;opacity:1;font-family:${d.kroj[0]};font-weight:${d.kroj[1]}`;gq('.bt').style.cssText+=`;background:${k0[2]};color:${k0[3]||'#fff'}`;
 [...g.children].forEach((e,i)=>{if(!e.classList.contains('sz')){tl.to(e,{y:900+i*60,rotation:(i%2?1:-1)*14,duration:.42,ease:'power3.in'},.55+i*.03)}});tl.to(g,{backgroundColor:'#ffffff',duration:.2},.7).set(g,{autoAlpha:0},1.0);H.sfx(.5,'whoosh',1);
 // zdjęcie
 gsap.set(q('.ph'),{clipPath:'inset(0 100% 0 0)'});tl.to(q('.ph'),{clipPath:'inset(0 0% 0 0)',duration:.55,ease:'power3.inOut'},2.1).set(W[1],{autoAlpha:0},2.7);H.sfx(2.15,'migawka',1);H.sfx(2.2,'swish',.8);
 tl.fromTo(f,{scale:1},{scale:1.035,duration:.16,repeat:1,yoyo:true},2.4);
 // krój
 tl.set([W[2],W[3]],{autoAlpha:0},3.1).set(q('.ty'),{opacity:1},3.1);
 const KF=d.kroje;KF.forEach((x,i)=>{const t=3.1+i*.2;tl.set(q('.ty'),{fontFamily:x[0],fontWeight:x[1],fontSize:x[2]||d.skala||66},t);H.sfx(t,'click',.9)});
 const tk=3.1+KF.length*.2;tl.set(q('.ty'),{fontFamily:d.kroj[0],fontWeight:d.kroj[1],fontSize:d.skala||66},tk).fromTo(q('.ty'),{scale:1.12},{scale:1,transformOrigin:'0 50%',duration:.25,ease:'back.out(3)',immediateRender:false},tk);H.sfx(tk,'thud',1);
 gsap.set(q('.naz'),{fontFamily:d.kroj[0],fontWeight:d.kroj[1]});tl.set(q('.naz'),{opacity:1},tk).set(W[0],{autoAlpha:0},tk);
 // kolor
 d.kolory.forEach((c,i)=>{const t=5.0+i*.24;tl.set(s,{background:c[0],color:c[1]},t).set(W[6],{background:c[2]},t);H.sfx(t,i===d.kolory.length-1?'thud':'pop',.8)});
 // oferta
 gsap.set(q('.us'),{autoAlpha:0});tl.set([W[4],W[5]],{autoAlpha:0},6.8).set(q('.us'),{autoAlpha:1},6.8);H.qa('.u',s).forEach((u,i)=>{tl.from(u,{x:180,opacity:0,duration:.28,ease:'power3.out'},6.8+i*.22);H.sfx(6.8+i*.22,'pop2',.7)});
 // przycisk
 gsap.set(q('.bt'),{background:k0[2],color:k0[3]||'#fff',autoAlpha:0});tl.set(W[6],{autoAlpha:0},8.5).set(q('.bt'),{autoAlpha:1},8.5).from(q('.bt'),{scale:.5,duration:.35,ease:'back.out(2.6)'},8.5);H.sfx(8.5,'thud',.8);
 // pokaz 3D
 tl.to(f,{rotationY:-22,rotationX:6,scale:.97,duration:.6,ease:'power2.inOut'},9.1).to(f,{rotationY:0,rotationX:0,scale:1,duration:.5,ease:'power2.inOut'},9.75);H.sfx(9.1,'whoosh',.7);
 const pal=H.el('<div class="abs" style="left:540px;top:1580px;width:96px;height:96px;margin:-48px;border-radius:50%;background:#fff5;border:5px solid #fff;z-index:8"></div>');gsap.set(pal,{y:300,opacity:0});
 tl.to(pal,{y:0,opacity:1,duration:.35,ease:'power2.out'},10.1).to(pal,{scale:.7,duration:.08,repeat:1,yoyo:true},10.5).to(q('.bt'),{scale:.95,duration:.08,repeat:1,yoyo:true},10.5).to(pal,{opacity:0,duration:.2},10.75);H.sfx(10.5,'click',1);
 const to=H.el(`<div class="abs" style="left:130px;right:130px;top:660px;background:#fff;color:#0e0f14;border-radius:34px;padding:34px 40px;box-shadow:0 40px 90px #000a;z-index:9"><div style="font:600 28px Inter;color:#0E8A66">Nowa wiadomość</div><div style="font:700 40px/1.25 Inter;margin-top:8px">${d.toast}</div></div>`);
 tl.from(to,{y:-160,opacity:0,scale:.9,duration:.35,ease:'back.out(1.6)'},10.9);H.sfx(10.9,'ding',1);
 H.koniec(tl,12.5,'Jaka branża następna?','Napisz ją w komentarzu. Kolejną stronę z tej serii zbuduję właśnie dla niej.');
 return{czas:15.4,muzyka:d.muzyka||'house',glos:.85};
}
