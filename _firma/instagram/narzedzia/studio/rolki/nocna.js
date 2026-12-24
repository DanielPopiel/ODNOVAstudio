function ROLKA(tl){
 R.className='ciemne siatka';
 H.el('<div class="hak">Sobota, 23:14. Klient pisze <em>do trzech firm</em></div>');
 const z=H.el('<div class="abs sora" style="left:70px;top:420px;font-weight:800;font-size:96px;letter-spacing:-.03em;color:#fff;font-variant-numeric:tabular-nums">23:14<span style="font:600 38px Inter;color:#a9abb8;margin-left:22px;letter-spacing:0" class="d">sobota</span></div>');
 const F=['Firma A','Firma B','Firma C'].map((n,i)=>H.el(`<div class="abs" style="left:70px;right:70px;top:${570+i*352}px;height:328px;border-radius:38px;background:#1B1D26;overflow:hidden"><div class="abs" style="left:32px;top:24px;font:700 32px Inter;color:#8b8d9a">${n}</div><div class="k abs" style="left:32px;right:32px;top:78px"></div></div>`));
 const msg=(i,t,kto,x,o={})=>{const e=H.el(`<div class="bb ${kto}" style="max-width:86%;font-size:34px;margin-top:10px;padding:18px 26px;${kto==='on'?'background:#2C2F3B;color:#fff;':''}${o.css||''}">${x}</div>`,H.q('.k',F[i]));if(t>0)tl.from(e,{scale:.6,opacity:0,duration:.26,ease:'back.out(1.8)'},t);H.sfx(t,kto==='ja'?'pop2':'pop',.9);const kk=H.q('.k',F[i]),y=Math.min(0,328-78-24-(e.offsetTop+e.offsetHeight));if(t>0&&y<0)tl.to(kk,{y,duration:.25,ease:'power2.out'},t);return e};
 const q='Dzień dobry, macie wolny termin we wtorek?';
 const p=[0,1,2].map(i=>msg(i,i*.3,'ja',q));H.sfx(0,'pop2',.9);
 const a1=H.el('<div style="font:500 27px Inter;color:#8b8d9a;text-align:right;margin-top:12px">Wyświetlono</div>',H.q('.k',F[0]));tl.from(a1,{opacity:0,duration:.2},2.0);
 msg(1,2.6,'on','Jesteśmy nieczynni. Zapraszamy w poniedziałek.');
 msg(2,3.4,'on','Tu asystent AI firmy C. Wtorek 10:00 czy 14:30?',{css:'background:#0E8A66;'});
 tl.to(F[2],{boxShadow:'0 0 0 5px #00E5B0',duration:.2},3.4);
 // dalszy ciąg w C: przewinięcie
 const kc=H.q('.k',F[2]);const c1=msg(2,5.0,'ja','10:00');const c2=msg(2,6.0,'on','Zapisane. Do zobaczenia we wtorek.',{css:'background:#0E8A66;'});
H.sfx(6.05,'ding',1);
 F.forEach((f,i)=>{const m=H.el('<div class="abs" style="left:0;right:0;top:0;height:74px;background:#1B1D26"></div>',f);const n=H.el(`<div class="abs" style="left:32px;top:24px;font:700 32px Inter;color:${i===2?'#00E5B0':'#8b8d9a'}">Firma ${'ABC'[i]}</div>`,f)});
 // poniedziałek
 const d=H.q('.d',z),tn=z.firstChild;POKE.push(t=>{let g='23:14',n='sobota';if(t>=3.3)g='23:15';if(t>=6)g='23:16';if(t>=7.6){const u=Math.min(1,(t-7.6)/.9);if(u<1){const m=Math.floor(u*1440*1.7);g=String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');n='niedziela'}else{g='08:07';n='poniedziałek'}}tn.textContent=g;d.textContent=n});
 H.sfx(7.5,'riser',.9);H.sfx(8.5,'thud',.9);
 const ka=H.q('.k',F[0]),kb=H.q('.k',F[1]);
 msg(0,8.9,'on','Dzień dobry! Kiedy pasuje?');
 msg(0,10.2,'ja','Już umówione, dziękuję');
 msg(1,9.5,'on','W czym możemy pomóc?');
 msg(1,10.6,'ja','Już umówione, dziękuję');
 tl.to([F[0],F[1]],{opacity:.45,duration:.3},11.3);H.sfx(11.3,'blad',.7);
 H.koniec(tl,12.6,'Kto odpisze pierwszy, ten ma zlecenie.','Czat na stronę odpowiada też w nocy i mówi wprost, że jest AI. Od 59 zł miesięcznie plus wdrożenie.');
 return{czas:15.9,muzyka:'spokojna',glos:.9};
}
