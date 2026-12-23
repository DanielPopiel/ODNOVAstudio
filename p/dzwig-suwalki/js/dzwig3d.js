import * as T from './three.module.min.js';
const cv=document.getElementById('scena'),hero=document.getElementById('hero'),kroki=[...document.querySelectorAll('.krok')];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,MOB=matchMedia('(max-width:900px)');
let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){document.documentElement.classList.add('bez3d')}
if(R)start();
function start(){
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),C=new T.PerspectiveCamera(27,1,1,400);
S.add(new T.HemisphereLight(0xeaf4ff,0xc9c4b6,2));
const sun=new T.DirectionalLight(0xfff3dc,2.1);sun.position.set(-22,42,30);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-32,right:32,top:34,bottom:-16,near:5,far:120});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;S.add(sun);
const mat=(c,r=.5,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const Y=mat(0xffbe00,.42),Yd=mat(0xe5a800,.5),K=mat(0x24272a,.6),K2=mat(0x3a3f43,.6),G=mat(0xb9c0c4,.35,.15),SZ=new T.MeshStandardMaterial({color:0x16222b,roughness:.12,metalness:.35}),BI=mat(0xf3f3ee,.5),CZ=mat(0xd6281e,.5);
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const box=(p,m,w,h,d,x,y,z)=>add(p,new T.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(p,m,r,h,x,y,z,ax,r2=r,seg=24)=>{const o=add(p,new T.CylinderGeometry(r2,r,h,seg),m,x,y,z);if(ax==='z')o.rotation.x=Math.PI/2;if(ax==='x')o.rotation.z=Math.PI/2;return o};
const napis=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const pasy=new T.MeshStandardMaterial({roughness:.5,map:napis(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#d6281e';for(let i=-4;i<8;i+=2){g.beginPath();g.moveTo(i*24,h);g.lineTo(i*24+24,h);g.lineTo(i*24+24+h,0);g.lineTo(i*24+h,0);g.fill()}})});
const ton=new T.Mesh(new T.PlaneGeometry(400,400),new T.ShadowMaterial({opacity:.24,color:0x1a2a33}));ton.rotation.x=-Math.PI/2;ton.receiveShadow=true;S.add(ton);
/* podwozie: przód w -X */
const auto=new T.Group();S.add(auto);
box(auto,K,12.4,.75,2.3,0,1.35,0);box(auto,K2,8.4,.16,2.72,1.7,1.8,0);
const kab=new T.Shape([[-6.75,.75],[-6.95,1.6],[-6.55,2.95],[-4.5,3.05],[-4.4,.75]].map(a=>new T.Vector2(...a)));
const kg=new T.ExtrudeGeometry(kab,{depth:2.5,bevelEnabled:true,bevelSize:.09,bevelThickness:.09,bevelSegments:3});kg.translate(0,0,-1.25);add(auto,kg,Y);
const sz=box(auto,SZ,.06,1.02,2.3,-6.86,2.24,0);sz.rotation.z=-.29;
for(const z of[-1.36,1.36]){box(auto,SZ,1.35,.85,.05,-5.55,2.35,z);box(auto,K,.07,.95,.06,-5.5,2.35,z)}
box(auto,K,.35,.34,2.6,-6.9,.86,0);for(const z of[-.95,.95])box(auto,BI,.06,.2,.42,-7.1,1.12,z);
for(const z of[-.8,.8])cyl(auto,mat(0xff7a00,.3),.1,.22,-5,3.24,z);
box(auto,Y,2.2,.7,2.6,-3.1,1.95,0);
for(const x of[-5.15,-2.75,2.3,4.7])for(const z of[-1.12,1.12]){cyl(auto,mat(0x1b1c1d,.92),.72,.5,x,.72,z,'z',.72,36);cyl(auto,Yd,.4,.53,x,.72,z,'z',.4,20);cyl(auto,K,.13,.58,x,.72,z,'z')}
for(const z of[-1.37,1.37]){box(auto,Y,1.9,.5,.05,-.35,1.36,z);box(auto,pasy,.7,.42,.06,5.75,1.45,z)}
box(auto,pasy,.06,.42,2.2,6.24,1.45,0);
const pod=[];for(const x of[-4,3.5+2.4])for(const s of[-1,1]){const g=new T.Group();auto.add(g);box(g,K,.42,.36,2.6,0,1.05,0);box(g,pasy,.46,.42,.08,0,1.05,s*1.32);const n=new T.Group();n.position.set(0,1.05,s*1.12);g.add(n);cyl(n,G,.12,1.05,0,-.48,0);cyl(n,K,.42,.1,0,-1,0);pod.push({g,n,s,x})}
/* nadwozie */
const nad=new T.Group();nad.position.set(.9,1.9,0);auto.add(nad);
cyl(nad,K,1.12,.34,0,.1,0,'',1.12,40);box(nad,Y,4.1,.95,1.25,1,.72,.35);box(nad,Y,1.9,1.5,.18,.75,1.45,-.42);box(nad,Y,1.9,1.5,.18,.75,1.45,.55);
box(nad,K2,1.15,1.35,2.55,3.15,.98,0);box(nad,pasy,.06,.9,2.4,3.75,.98,0);
const op=new T.Group();op.position.set(-.55,.35,-1.15);nad.add(op);const os=new T.Shape([[-.95,0],[-1.1,.75],[-.75,1.7],[.55,1.75],[.6,0]].map(a=>new T.Vector2(...a)));const og=new T.ExtrudeGeometry(os,{depth:.86,bevelEnabled:true,bevelSize:.05,bevelThickness:.05});og.translate(0,0,-.43);add(op,og,Y);for(const z of[-.5,.5])box(op,SZ,1.05,.85,.03,-.2,1.12,z);const of=box(op,SZ,.05,1.15,.76,-.98,1.05,0);of.rotation.z=-.3;
/* wysięgnik: obrót w nadwoziu, wskazuje -X przy kącie 0 */
const wys=new T.Group();wys.position.set(1.75,2,.07);nad.add(wys);
const DL=9.6,sek=[];
[[.98,.92,Y],[.82,.77,Y],[.68,.64,Y],[.55,.52,K]].forEach(([h,w,m],i)=>{const g=new T.Group();wys.add(g);box(g,m,DL,h,w,-DL/2,0,0);box(g,K,.14,h+.1,w+.1,-DL+.05,0,0);sek.push(g)});
const NT=napis(1024,96,(g,w,h)=>{g.fillStyle='#17191a';g.font='700 74px "Special Gothic",Arial';g.textBaseline='middle';g.fillText('POPIEL  604 079 734',30,h/2+4)});
for(const s of[1,-1]){const p=new T.Mesh(new T.PlaneGeometry(6.6,.62),new T.MeshStandardMaterial({map:NT,transparent:true,roughness:.5}));p.position.set(-4.9,0,s*.475);if(s<0)p.rotation.y=Math.PI;sek[0].add(p)}
const gl=new T.Group();sek[3].add(gl);gl.position.x=-DL;box(gl,K,.7,.75,.5,-.1,-.1,0);cyl(gl,G,.36,.16,-.32,-.18,0,'z');
const sil=cyl(nad,Yd,.27,1,0,0,.07),tlo=cyl(nad,G,.17,1,0,0,.07);
const A=new T.Vector3(-.75,1.05,.07),B=new T.Vector3(),Vy=new T.Vector3(0,1,0),V=new T.Vector3();
const mied=(o,a,b,k=1)=>{V.subVectors(b,a);const l=V.length();o.scale.set(1,l*k,1);o.position.copy(a).addScaledVector(V,k/2);o.quaternion.setFromUnitVectors(Vy,V.normalize())};
/* hak i ładunki (współrzędne świata) */
const wah=new T.Group();S.add(wah);const lina=[-.14,.14].map(x=>{const o=cyl(wah,K,.035,1,x,-.5,0);return o});
const hak=new T.Group();wah.add(hak);box(hak,pasy,.72,.75,.34,0,.25,0);cyl(hak,K,.3,.4,0,.35,0,'z');const h=add(hak,new T.TorusGeometry(.24,.075,10,26,4.6),K,0,-.42,0);h.rotation.z=-2.2;
const LAD={};
const zaw=(g,y,pt)=>{for(const[x,yy,z]of pt){const o=new T.Mesh(new T.CylinderGeometry(.045,.045,1,8),new T.MeshStandardMaterial({color:0xe8571c,roughness:.8}));o.castShadow=true;mied(o,new T.Vector3(0,y,0),new T.Vector3(x,yy,z));g.add(o)}};
{const g=LAD.silos=new T.Group(),sr=mat(0xdde3e6,.35,.12);g.H=8.4;cyl(g,sr,1.25,5,0,5.3,0,'',1.25,48);for(const y of[3.6,4.9,6.2])add(g,new T.TorusGeometry(1.26,.035,8,48),G,0,y,0).rotation.x=Math.PI/2;cyl(g,sr,.16,1.5,0,2.05,0,'',1.25,48);cyl(g,sr,1.25,.35,0,7.97,0,'',.55,48);for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;cyl(g,G,.085,3.6,Math.cos(a)*1.2,1.8,Math.sin(a)*1.2)}for(let i=0;i<12;i++){const a=i/12*6.283;cyl(g,K2,.02,.6,Math.cos(a)*1.2,8,Math.sin(a)*1.2)}add(g,new T.TorusGeometry(1.2,.03,6,48),K2,0,8.3,0).rotation.x=Math.PI/2;zaw(g,10.4,[[.8,8,.8],[-.8,8,.8],[.8,8,-.8],[-.8,8,-.8]]);g.top=10.4}
{const g=LAD.domek=new T.Group(),dr=mat(0xa8733f,.75),da=mat(0x2b2f33,.6);const s=new T.Shape([[-2.1,.3],[2.1,.3],[2.1,3],[0,4.7],[-2.1,3]].map(a=>new T.Vector2(...a)));const q=new T.ExtrudeGeometry(s,{depth:5.4,bevelEnabled:false});q.translate(0,0,-2.7);add(g,q,dr);for(const k of[-1,1]){const o=box(g,da,2.95,.16,5.8,k*1.1,3.98,0);o.rotation.z=-k*.68}box(g,da,4.3,.3,5.5,0,.15,0);const o=new T.Shape([[-1.6,.5],[1.6,.5],[1.6,2.85],[0,4.1],[-1.6,2.85]].map(a=>new T.Vector2(...a)));add(g,new T.ShapeGeometry(o),SZ,0,0,2.73);for(const x of[-.55,.55])box(g,da,.1,3.2,.08,x,2.05,2.76);box(g,da,3.2,.1,.08,0,2.8,2.76);zaw(g,8.6,[[2,3.1,2.4],[-2,3.1,2.4],[2,3.1,-2.4],[-2,3.1,-2.4]]);g.top=8.6;g.rotation.y=.5}
{const g=LAD.jacht=new T.Group(),bi=mat(0xf6f7f5,.22),gr=mat(0x1b2126,.4);
 const kad=(d,y0,y1,m)=>{const N=26,P=[],I=[];for(let i=0;i<=N;i++){const u=i/N,x=-4.4+8.8*u,w=1.42*Math.pow(1-Math.pow(Math.max(0,(u-.35)/.65),2.4),.8)+.02;const wd=w*d(0),kil=y0+(u>.7?(u-.7)*2.3*(y1-y0)*.9:0),bu=y1+(u>.45?(u-.45)*.7*(y1>1.1?1:0):0);P.push(x,kil,0, x,kil+(bu-kil)*.35,wd*.72, x,bu,w*d(1), x,bu,-w*d(1), x,kil+(bu-kil)*.35,-wd*.72)}for(let i=0;i<N;i++)for(let j=0;j<5;j++){const a=i*5+j,b=i*5+(j+1)%5,c=a+5,e=b+5;I.push(a,b,c,b,e,c)}for(let j=1;j<4;j++)I.push(0,j+1,j);const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setIndex(I);const n=q.toNonIndexed();n.computeVertexNormals();const mm=m.clone();mm.side=T.DoubleSide;return add(g,n,mm)};
 kad(()=>1,0,.75,gr);kad(k=>k?1.03:1.01,.55,1.75,bi);
 const n=new T.Shape([[-2.6,0],[1.7,0],[.7,1.25],[-2.5,1.3]].map(a=>new T.Vector2(...a)));const q=new T.ExtrudeGeometry(n,{depth:1.9,bevelEnabled:true,bevelSize:.06,bevelThickness:.06});q.translate(0,1.75,-.95);add(g,q,SZ);box(g,bi,4.1,.14,2.35,-1.1,3.15,0);box(g,bi,1.7,.12,1.6,1.9,1.96,0);for(const z of[-1,1])for(let i=0;i<5;i++)cyl(g,G,.02,.6,1.4+i*.55,2.25,z*(1.2-i*.19));
 const pas=mat(0xe8571c,.8);for(const x of[-2.2,1.3])for(const z of[-1.5,1.5])box(g,pas,.22,2,.03,x,1,z*.99);
 zaw(g,8,[[-2.2,1.9,1.5],[-2.2,1.9,-1.5],[1.3,1.9,1.5],[1.3,1.9,-1.5]]);g.top=8;g.rotation.y=.42}
{const g=LAD.glaz=new T.Group();const q=new T.IcosahedronGeometry(1.7,5),p=q.attributes.position;for(let i=0;i<p.count;i++){V.fromBufferAttribute(p,i);const n=V.clone().normalize(),k=1+.13*Math.sin(n.x*3.1+1)*Math.cos(n.y*2.7)+.07*Math.sin(n.z*6.3+n.x*4)+.03*Math.sin(n.y*15+n.z*11);V.multiplyScalar(k);p.setXYZ(i,V.x*1.35,Math.max(V.y,-1.25)+1.3,V.z)}q.computeVertexNormals();add(g,q,new T.MeshStandardMaterial({color:0xb98f78,roughness:.95,flatShading:true}));zaw(g,6.2,[[1.5,1.9,.9],[-1.5,1.9,.9],[1.5,1.9,-.9],[-1.5,1.9,-.9]]);g.top=6.2}
let akt='silos',zmiana=1;for(const k in LAD){LAD[k].visible=k===akt;wah.add(LAD[k])}
document.querySelectorAll('[data-lad]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.lad===akt)return;document.querySelectorAll('[data-lad]').forEach(x=>x.setAttribute('aria-pressed',x===b));LAD[akt].visible=false;akt=b.dataset.lad;LAD[akt].visible=true;zmiana=0;vb+=.02;rys()}));
/* oś czasu */
const cl=x=>Math.min(1,Math.max(0,x)),ea=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)},mx=(a,b,t)=>a+(b-a)*t;
let t=RM?.72:0,cel=RM?.72:.5,kat=0,kv=0,vb=0,ba=0,cz=0,obr=0,obrC=0,wid=true,run=0,poc=performance.now();
const P=new T.Vector3();let skala=1;
function poza(){
 const po=ea(t,0,.16),sl=ea(t,.1,.42),un=ea(t,.12,.44),te=ea(t,.2,.5),he=ea(t,.5,1);
 for(const q of pod){q.g.position.set(q.x,0,q.s*mx(.05,1.75,po));q.n.scale.y=mx(.35,1,po)}
 auto.position.y=0;nad.rotation.y=mx(0,-Math.PI+.42,sl);
 const a=mx(.035,1.09,un);wys.rotation.z=-a;const ex=mx(.25,5.7,te);sek.forEach((g,i)=>g.position.x=-i*ex);
 B.set(-4.1,-.5,0).applyAxisAngle(new T.Vector3(0,0,1),-a).add(wys.position);mied(sil,A,B,.55);const M=new T.Vector3().lerpVectors(A,B,.45);mied(tlo,M,B);
 S.rotation.y=obr;S.updateMatrixWorld(true);gl.getWorldPosition(P);S.worldToLocal(P);
 const L=LAD[akt],hp=ea(t,.4,.5);let yh=mx(P.y-1.6,L.top+.75,hp);yh+=he*(P.y-2.6-L.top-1.2)*.8;
 wah.position.copy(P);wah.position.y-=.4;const dl=P.y-.4-yh;wah.rotation.z=kat;
 lina.forEach(l=>{l.scale.y=Math.max(.1,dl);l.position.y=-dl/2});hak.position.y=-dl-.2;
 const pok=ea(t,.44,.5);for(const k in LAD)LAD[k].position.y=-dl-.75-LAD[k].top;L.visible=pok>.02;L.scale.setScalar(Math.max(.001,pok*mx(.9,1,zmiana)));
 const w=cv.clientWidth/cv.clientHeight,m=MOB.matches,od=(m?mx(72,96,ea(t,.1,.5)):mx(50,80,ea(t,.1,.5)))*Math.max(1,(m?.82:1.5)/w),ky=mx(-.32,.12,ea(t,0,1));
 const sx=m?mx(-1,3,ea(t,.1,.5)):-w*od*.24*mx(.38,.2,ea(t,.1,.5)),sy=mx(m?6:5.6,m?12.5:11.6,ea(t,.1,.5));
 C.position.set(sx+Math.sin(ky)*od,sy+mx(3,-3,ea(t,.4,1)),Math.cos(ky)*od);C.lookAt(sx,sy,0);
}
function rozm(){const w=cv.clientWidth,h=cv.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,MOB.matches?1.6:1.75));R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();rys()}
function rys(){if(!run&&wid){cz=performance.now();run=requestAnimationFrame(petla)}}
function przew(){if(MOB.matches||RM)return;const r=hero.getBoundingClientRect(),p=cl(-r.top/(r.height-innerHeight));cel=.5+.5*cl(p*1.12);kroki.forEach((k,i)=>k.classList.toggle('on',i===Math.min(kroki.length-1,Math.floor(p*kroki.length*.999))));rys()}
function petla(n){run=0;const dt=Math.min(.05,(n-cz)/1000);cz=n;
 if(MOB.matches&&!RM){const s=(n-poc)/1000;cel=s<4.2?.5*cl(s/4)+.0:.5+.5*(.5-.5*Math.cos(Math.max(0,s-4.6)*.42))}
 const st=t;if(t<.5&&cel>=.5&&!MOB.matches)t=Math.min(.5,t+dt/4.2);else t+=(cel-t)*Math.min(1,dt*4.5);
 obr+=(obrC-obr)*Math.min(1,dt*6);zmiana=Math.min(1,zmiana+dt*3);vb+=(t-st)*.05;
 kv+=(-kat*2.4-kv*.55)*dt+vb*.6;vb=0;kat+=kv*dt;const wi=RM?0:Math.sin(n/1900)*.012;const z=kat;kat+=wi;poza();kat=z;R.render(S,C);
 if(!cv.classList.contains('ok'))cv.classList.add('ok');if(!RM&&wid)run=requestAnimationFrame(petla)}
let px=null;cv.addEventListener('pointerdown',e=>{px=e.clientX-obrC*300;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(px!==null){obrC=Math.max(-1.1,Math.min(1.1,(e.clientX-px)/300));rys()}});for(const v of['pointerup','pointercancel'])cv.addEventListener(v,()=>px=null);
new IntersectionObserver(e=>{wid=e[0].isIntersecting;if(wid)rys()}).observe(hero);
addEventListener('scroll',przew,{passive:true});addEventListener('resize',()=>{rozm();przew()});document.fonts.ready.then(rozm);rozm();przew();
window.__dzwig={ust:v=>{t=cel=v;poza();R.render(S,C)}};
}
