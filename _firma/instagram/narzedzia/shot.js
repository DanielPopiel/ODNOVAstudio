const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
const ALL={ai:8,news:6,booking:5,biuro:5,news2:5};const L=process.argv.slice(2).length?process.argv.slice(2):Object.keys(ALL);
for(const [s,n] of L.map(k=>[k,ALL[k]])){fs.mkdirSync('kar-'+s,{recursive:true});
for(let i=0;i<n;i++){await p.goto('file://'+__dirname+'/karuzela.html#'+s+'/'+i);await p.reload();await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);
const ov=await p.evaluate(()=>{const s=document.querySelector('.s');return [...s.children].some(e=>e.getBoundingClientRect().bottom>1240&&![`foot`,`grid`,`ghost`,`src`].some(c=>e.classList.contains(c)))});
if(ov)console.log('OVERFLOW',s,i);
await p.screenshot({path:`kar-${s}/${String(i+1).padStart(2,'0')}.jpg`,type:'jpeg',quality:92});}}
await b.close();})();
