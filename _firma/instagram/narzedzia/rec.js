// node rec.js <name> <url> <scenario>
const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
const [,,name,url,scen]=process.argv;
const OV=`(()=>{const d=document.createElement('div');d.id='igov';d.style.cssText='position:fixed;left:16px;right:16px;top:70px;z-index:2147483647;pointer-events:none;font:800 26px/1.15 Inter,system-ui,sans-serif;color:#fff;text-align:center;transition:opacity .35s, transform .35s;opacity:0;transform:translateY(-8px)';document.body.appendChild(d);
const st=document.createElement('style');st.textContent='#igov span{background:#6a4df6;padding:6px 12px;border-radius:12px;box-decoration-break:clone;-webkit-box-decoration-break:clone;box-shadow:0 8px 30px rgba(0,0,0,.35)} #igov small{display:block;margin-top:10px} #igov small span{background:#0e0f14;font-weight:600;font-size:17px} a[href*="portfolio"],.back{display:none!important}';document.head.appendChild(st);
window.say=(t,s,top)=>{d.style.opacity=0;setTimeout(()=>{d.style.top=(top||70)+'px';d.innerHTML=t?('<span>'+t+'</span>'+(s?'<small><span>'+s+'</span></small>':'')):'';d.style.opacity=t?1:0;d.style.transform='none'},t===undefined?0:180)};})()`;
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:432,height:768},deviceScaleFactor:2.5,isMobile:true,hasTouch:true});
 const p=await ctx.newPage();await p.goto(url,{waitUntil:'networkidle'});await p.waitForTimeout(1500);
 await p.evaluate(OV);
 const dir=name+'_f';fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir);
 const cdp=await ctx.newCDPSession(p);const frames=[];
 cdp.on('Page.screencastFrame',async f=>{frames.push(f.metadata.timestamp);fs.writeFileSync(`${dir}/${String(frames.length).padStart(5,'0')}.jpg`,Buffer.from(f.data,'base64'));cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{});});
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:88,maxWidth:1080,maxHeight:1920,everyNthFrame:1});
 const say=(t,s,top)=>p.evaluate(([t,s,top])=>window.say(t,s,top),[t,s,top]);
 const wait=ms=>p.waitForTimeout(ms);
 const scroll=(px,ms)=>p.evaluate(([px,ms])=>new Promise(r=>{document.documentElement.style.scrollBehavior='auto';document.body.style.scrollBehavior='auto';const t0=performance.now();let done=0;const e=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;const f=now=>{const k=Math.min(1,(now-t0)/ms);const want=px*e(k);const d=want-done;done=want;window.scrollBy(0,d);document.body.scrollBy(0,d);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)}),[px,ms]);
 const end=(a,b2)=>p.evaluate(([a,b2])=>{const c=document.createElement('div');c.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#0e0f14;color:#fff;display:flex;flex-direction:column;justify-content:center;padding:40px 30px;font-family:Inter,system-ui,sans-serif;opacity:0;transition:opacity .4s';c.innerHTML='<p style="font:600 15px Inter;letter-spacing:.14em;color:#00ae88;margin:0 0 18px">ODNOVA°STUDIO</p><p style="font:800 38px/1.08 Inter;margin:0">'+a+'</p><p style="font:500 19px/1.4 Inter;color:#b9bac6;margin:20px 0 0">'+b2+'</p><p style="font:700 20px Inter;margin:34px 0 0;color:#a594ff">odnovastudio.com</p>';document.body.appendChild(c);requestAnimationFrame(()=>c.style.opacity=1)},[a,b2]);
 // tiny continuous jiggle keeps screencast producing frames on static screens
 const S=require(require('path').resolve(scen));await S({p,say,wait,scroll,end});
 await cdp.send('Page.stopScreencast');await b.close();
 // concat with real durations
 let L='';for(let i=0;i<frames.length;i++){const d=i<frames.length-1?frames[i+1]-frames[i]:3.2;L+=`file '${dir}/${String(i+1).padStart(5,'0')}.jpg'\nduration ${Math.max(d,0.001).toFixed(4)}\n`;}
 L+=`file '${dir}/${String(frames.length).padStart(5,'0')}.jpg'\n`;fs.writeFileSync(name+'.txt',L);
 execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i ${name}.txt -vf "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p" -c:v libx264 -preset veryfast -crf 20 -movflags +faststart ${name}.mp4`);
 console.log(name,frames.length,'frames');
})();
