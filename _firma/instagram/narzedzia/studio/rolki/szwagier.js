function ROLKA(tl){
 R.className='jasne siatka';
 H.el('<div class="hak">Szwagier zrobi Ci stronę <em>za grilla</em></div>');
 const tel=H.el('<div class="tel" style="top:430px;height:1160px"><div class="hd"><div class="av">S</div><div><b>Szwagier</b><i>online</i></div></div></div>');
 const strona='<div style="width:640px;margin-top:16px;border-radius:30px;overflow:hidden;border:3px solid #ddd;background:#fff"><div style="height:300px;background:repeating-linear-gradient(45deg,#FFC400 0 46px,#15161c 46px 92px);display:grid;place-items:center"><div style="background:#fff;padding:26px 40px;font:700 50px Tinos;border:5px solid #15161c">STRONA W BUDOWIE</div></div><div style="padding:22px 28px;font:600 30px Inter;color:#5b5d6d">twojafirma.pl</div></div>';
 const ms=[
  {t:0,kto:'dz',x:'12 marca'},
  {t:0,kto:'ja',x:'Wiesz może, ile kosztuje strona dla firmy?'},
  {t:0,kto:'on',x:'Po co przepłacać? Zrobię Ci tę stronę w weekend'},
  {t:.9,kto:'ja',x:'Serio? Ile?'},
  {t:1.7,kto:'on',x:'Postawisz grilla i kwita'},
  {t:3.0,kto:'dz',x:'14 czerwca'},
  {t:3.3,kto:'ja',x:'I jak tam strona?'},
  {t:4.4,pis:.7,kto:'on',x:'Prawie gotowa'},
  {t:5.5,kto:'dz',x:'2 września'},
  {t:5.8,kto:'ja',x:'A teraz?'},
  {t:6.9,pis:.7,kto:'on',x:'Dobieram kolory'},
  {t:8.0,kto:'dz',x:'24 listopada'},
  {t:8.3,kto:'on',x:'No, wchodź i podziwiaj'},
  {t:9.1,kto:'kart',x:strona},
  {t:10.9,kto:'ja',x:'Daj chociaż hasło do domeny'},
  {t:13.3,pis:1.6,kto:'on',x:'Jakiej domeny'}];
 H.czat(tl,tel,ms);H.sfx(9.1,'blad',.7);H.sfx(13.3,'thud',.8);
 tl.fromTo(tel,{y:0},{y:-14,duration:.09,repeat:3,yoyo:true},13.3);
 H.koniec(tl,14.9,'Oznacz szwagra.','A domenę kup na siebie. To jedyne, czego nie da się odkręcić przy grillu.');
 return{czas:17.6,muzyka:'jasna',glos:.8};
}
