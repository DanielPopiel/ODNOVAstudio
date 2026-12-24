function ROLKA(tl){
 R.className='jasne siatka';
 H.el('<div class="hak">Przesuwasz palcem, <em>silnik się rozkłada</em></div>');
 const N=192,im=[];for(let i=1;i<=N;i++){const x=new Image();x.src='../../../../img/engine/e'+String(i).padStart(3,'0')+'.webp';im.push(x)}
 im.forEach(x=>{x.style.display='none';document.body.appendChild(x)});
 const f=H.el('<div class="abs" style="left:110px;top:440px;width:860px;height:1200px;border-radius:78px;background:#15161c;padding:18px;box-shadow:0 70px 130px -50px #000a"><div class="s" style="position:relative;width:100%;height:100%;border-radius:62px;overflow:hidden;background:#fff"><div class="abs" style="left:0;right:0;top:0;height:120px;background:#111;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:0 40px;font:800 46px \'Barlow Condensed\';z-index:4"><span>MOTO <span style="color:#FF6A13">SERWIS</span></span><span style="font:700 26px Inter;background:#FF6A13;color:#111;padding:16px 26px;border-radius:12px">Umów wizytę</span></div><canvas width="1280" height="920" class="abs" style="left:-60px;top:140px;width:944px"></canvas><div class="abs t1" style="left:40px;bottom:210px;font:800 118px/.92 \'Barlow Condensed\';color:#15161c">Znamy każdą<br>śrubę.</div><div class="abs t2" style="left:40px;bottom:120px;font:600 32px Inter;color:#6b6c78">Sprawdzamy po kolei, aż przestanie stukać.</div><div class="abs" style="left:0;bottom:0;height:16px;width:100%;background:#ddd"><div class="pr" style="height:100%;background:#FF6A13;transform-origin:0 0"></div></div></div></div>');
 const c=H.q('canvas',f),x=c.getContext('2d');
 // 0 i koniec = ten sam kadr (pętla)
 const k=[[0,.42],[2.6,1],[3.5,1],[5.6,0],[6.4,0],[9.0,.42]];
 const poz=t=>{for(let i=1;i<k.length;i++)if(t<=k[i][0]){const u=(t-k[i-1][0])/(k[i][0]-k[i-1][0]);return k[i-1][1]+(k[i][1]-k[i-1][1])*(u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2)}return .42};
 POKE.push(t=>{const p=poz(t),i=im[Math.min(N-1,Math.round(p*(N-1)))];x.clearRect(0,0,1280,920);if(i.naturalWidth){const r=1280/i.naturalWidth,h=i.naturalHeight*r;x.drawImage(i,0,(920-h)/2,1280,h)}H.q('.pr',f).style.transform=`scaleX(${p})`});
 const pal=H.el('<div class="abs" style="left:860px;top:1480px;width:130px;height:130px;margin:-65px;border-radius:50%;background:#6A4DF655;border:6px solid #6A4DF6;z-index:9"></div>');
 tl.fromTo(pal,{y:-250},{y:-560,duration:2.6,ease:'sine.inOut'},0).to(pal,{y:0,duration:2.1,ease:'sine.inOut'},3.5).to(pal,{y:-250,duration:2.6,ease:'sine.inOut'},6.4);
 H.sfx(0,'whoosh',.8);[.5,1.0,1.45,1.9,2.3].forEach((t,i)=>H.sfx(t,'klang',.7+i*.08));H.sfx(3.5,'swish',.9);[4.0,4.4,4.75,5.05,5.3].forEach(t=>H.sfx(t,'klang',.6));H.sfx(5.6,'thud',1);H.sfx(6.6,'whoosh',.7);[7.3,7.9,8.5].forEach(t=>H.sfx(t,'klang',.6));
 const n=H.el('<div class="abs" style="left:110px;right:110px;top:1668px;text-align:center;font:600 36px Inter;color:#5b5d6d">To jest strona warsztatu. ODNOVA°studio</div>');
 tl.to({}, {duration:9},0);
 return{czas:9,muzyka:'mocna',glos:.9};
}
