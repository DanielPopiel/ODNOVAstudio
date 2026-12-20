// Rolka z wdrożonej realizacji (bez przycisku metamorfozy): dzwigsuwalki.pl
module.exports=async({p,say,wait,scroll,end})=>{
 await say('Firma dźwigowa z Suwałk. Tak wygląda jej nowa strona','Realizacja ODNOVA°studio',600);await wait(2600);
 await say('Telefon i realizacje pod kciukiem, od pierwszego ekranu','',600);await wait(1800);
 await say('');await scroll(1600,3600);await wait(400);
 await say('Konkret zamiast ogólników: dźwigi, udźwig, obszar','',90);await scroll(2200,4200);await say('');
 await scroll(3200,4800);await wait(300);
 await end('Twoja firma też może tak wyglądać.','3 projekty Twojej strony w 2–3 dni, płacisz za wybrany. Napisz „AUDYT” w wiadomości.');await wait(3300);
};
