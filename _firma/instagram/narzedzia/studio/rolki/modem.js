function ROLKA(tl){
 R.className='';R.style.background='#0B7A7A';
 H.el(`<div class="hak" style="color:#fff;text-shadow:0 4px 0 #0006">Pamiętasz ten dźwięk? <em style="color:#FFE86B">Pewnie bolą Cię plecy</em></div>`);
 const okno=(x,y,w,t,h,z=1)=>H.el(`<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;background:#C6C6C6;border:4px solid;border-color:#fff #555 #555 #fff;box-shadow:6px 6px 0 #0005;z-index:${z};font:400 34px/1.35 Tinos;color:#000"><div style="background:linear-gradient(90deg,#1a1a8c,#4a7fd0);color:#fff;font:700 32px Tinos;padding:10px 16px;display:flex;justify-content:space-between">${t}<span style="background:#C6C6C6;color:#000;border:3px solid;border-color:#fff #555 #555 #fff;width:40px;height:38px;line-height:30px;text-align:center;font-size:28px">x</span></div><div style="padding:26px">${h}</div></div>`);
 const guz=x=>`<span style="display:inline-block;border:4px solid;border-color:#fff #555 #555 #fff;padding:8px 32px">${x}</span>`;
 const A=okno(90,470,860,'Połączenie telefoniczne',`<div class="st" style="font-size:42px;min-height:58px"></div><div style="border:3px solid;border-color:#555 #fff #fff #555;height:52px;margin:20px 0;padding:5px;background:#fff"><div class="p1" style="height:100%;background:repeating-linear-gradient(90deg,#1a1a8c 0 26px,#fff 26px 32px)"></div></div><div style="text-align:right">${guz('Anuluj')}</div>`);
 const st=H.q('.st',A),nr='0202122';H.sfx(.05,'modem',1.0);
 POKE.push(t=>{st.textContent=t<1.05?'Wybieranie: '+nr.slice(0,1+Math.floor(t/.14)):t<2.3?'Sprawdzanie hasła...':t<3.65?'Łączenie...':t<14.1?'Połączono: 33,6 kb/s':'ROZŁĄCZONO'});
 const p1=H.q('.p1',A);gsap.set(p1,{clipPath:'inset(0 100% 0 0)'});tl.to(p1,{clipPath:'inset(0 0% 0 0)',duration:3.6,ease:'steps(18)'},0);H.sfx(3.7,'sukces',.7);
 const pi=H.el('<div class="abs" style="left:90px;right:80px;top:940px;font:400 150px/.95 VT323;color:#FFE86B;letter-spacing:.02em"></div>');const px='pi pi pi pi pi piii... iiiuuu kszszszsz bing bong kszszsz';POKE.push(t=>{pi.textContent=t<4.15?px.slice(0,2+Math.floor(px.length*Math.min(1,t/3.6))):''});
 const B=okno(210,820,800,'Pobieranie: hit_lata.mp3',`Pozostało: <span class="cz"></span><div style="border:3px solid;border-color:#555 #fff #fff #555;height:52px;margin:18px 0 10px;padding:5px;background:#fff"><div class="p2" style="height:100%;background:repeating-linear-gradient(90deg,#1a1a8c 0 26px,#fff 26px 32px)"></div></div><b class="pr" style="font-size:44px"></b>`,3);
 tl.from(B,{autoAlpha:0,duration:.01},4.2);H.sfx(4.2,'pop',.9);const cz=H.q('.cz',B),pr=H.q('.pr',B),p2=H.q('.p2',B);
 const pc=t=>t<4.2?0:t<12.6?Math.floor(99*Math.pow((t-4.2)/8.4,.7)):99;
 POKE.push(t=>{const v=pc(t);pr.textContent=v+'%';cz.textContent=v<20?'4 godz. 12 min':v<45?'2 godz. 51 min':v<70?'1 godz. 8 min':v<90?'19 min':v<99?'2 min':'3 sekundy';p2.style.clipPath=`inset(0 ${100-v}% 0 0)`});
 const C=okno(70,1130,640,'Księga gości',`<b>mariusz_87:</b> fajna stronka, zapraszam na moją!!!`,4);tl.from(C,{autoAlpha:0,duration:.01},6.0);H.sfx(6,'pop',.9);
 const D=okno(420,1330,590,'Uwaga',`Najlepiej oglądać w&nbsp;800x600.<div style="margin-top:12px;text-align:center">${guz('OK')}</div>`,5);tl.from(D,{autoAlpha:0,duration:.01},7.6);H.sfx(7.6,'pop',.9);
 const G=H.el('<div class="abs" style="left:80px;top:1390px;z-index:6;background:#000;color:#0F0;font:400 84px VT323;letter-spacing:12px;padding:6px 24px;border:6px ridge #ccc">000147</div>');tl.from(G,{autoAlpha:0,duration:.01},9.1);H.sfx(9.1,'pop',.9);
 [12.2,12.5,12.8,13.1].forEach(t=>H.sfx(t,'tick',1));tl.to(pr,{scale:1.7,transformOrigin:'0 50%',color:'#c00',duration:.25},12.6);
 const M=H.el('<div class="abs" style="left:70px;right:70px;top:900px;z-index:20;background:#FFE86B;color:#111;border-radius:40px;padding:50px 54px;font:800 74px/1.08 Sora;letter-spacing:-.02em;box-shadow:0 40px 0 -10px #0004;transform:rotate(-2deg)">Mama: halo? Halo, dzwonię do cioci!</div>');
 tl.from(M,{scale:.3,opacity:0,duration:.22,ease:'back.out(2)'},13.6);H.sfx(13.6,'thud',1);H.sfx(14.1,'blad',1.3);H.sfx(14.35,'blad',1.1);
 tl.to([A,B,C,D,G],{x:'+=14',duration:.04,repeat:7,yoyo:true},14.1).set(A,{zIndex:22,y:-20},14.1).to(st,{color:'#c00',scale:1.35,transformOrigin:'0 50%',duration:.15},14.1);
 H.koniec(tl,16.2,'Wyślij to komuś, kto też czekał do 99%.','Dziś nikt nie czeka 4 godzin i 12 minut. Szybkość swojej strony sprawdzisz za darmo na odnovastudio.com.');
 return{czas:19.2,muzyka:'brak'};
}
