module.exports=async({p,say,wait,scroll,end})=>{
 await say('Tak wygląda strona wielu warsztatów…','',110);await wait(700);await scroll(420,1800);await scroll(-420,700);
 await say('A tak może wyglądać po metamorfozie','',110);await wait(1300);
 await p.getByText('Zobacz metamorfozę').click();await say('');await wait(1800);
 await say('Przewiń, a silnik się rozkłada','',90);await wait(300);
 await scroll(2400,5200);await say('');await scroll(2200,3500);await wait(300);
 await end('3 projekty Twojej strony w 2–3 dni.','Płacisz dopiero za ten, który wybierzesz. Napisz „AUDYT” w wiadomości.');await wait(3200);
};
