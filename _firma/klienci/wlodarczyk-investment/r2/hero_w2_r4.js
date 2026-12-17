/* ---------- mieszkanie WI-2026-0001 (rzut poglądowy, metry) ---------- */
// ściana = pełna linia [x1,z1,x2,z2,grubość,wysokość] + otwory [od,do,parapet,nadproże] liczone od początku linii.
// Końce przedłużone o pół grubości, więc narożniki są pełne (bez szczelin i schodków).
const WH=2.6;
const LINES=[
 [0,0,8.6,0,.25,WH,[[.4,4.6,0,2.3],[6.2,7.6,.9,2.4]]],
 [8.6,0,8.6,5.8,.25,WH,[]],
 [8.6,5.8,0,5.8,.25,WH,[[6.65,7.6,0,2.1]]],
 [0,5.8,0,0,.25,WH,[]],
 [5,0,5,3.4,.12,WH,[]],
 [5,3.4,8.6,3.4,.12,WH,[[.3,1.1,0,2.1]]],
 [0,4.5,5,4.5,.12,WH,[[3.2,4.1,0,2.1]]],
 [6.4,3.4,6.4,5.8,.12,WH,[[1.2,2.0,0,2.1]]],
 [0,-1.65,0,0,.2,WH,[]],[5,-1.65,5,0,.2,WH,[]],
 [0,-1.65,5,-1.65,.1,1.05,[]]
];
const ROOMS=[
 ['Salon z aneksem','22,40',[0,0,5,4.5],0xD7B48A],['Sypialnia','12,10',[5,0,8.6,3.4],0xD3B28C],
 ['Łazienka','4,90',[6.4,3.4,8.6,5.8],0xDADDDB],['Przedpokój','10,15',[0,4.5,6.4,5.8],0xCDAF8B,[5,3.4,6.4,4.5]],
 ['Loggia','8,21',[0,-1.65,5,0],0xC9CBC6]
];
const C=new THREE.Vector3(4.3,0,2.05);
// oś czasu (p 0..1): rzut → ściany → najazd na salon → zdjęcie salonu odrywa się od podłogi → home staging
const TM=MOB?{d:[0,.12],g:[.14,.34],f:[.34,.5],ci:[.47,.5],cl:[.5,.62],v:[.64,.985],lb:[.1,.16,.4,.47]}
            :{d:null,g:[.04,.26],f:[.26,.44],ci:[.4,.44],cl:[.44,.58],v:[.6,.985],lb:[0,0,.36,.42]};
let DRAW=MOB?null:0;

let gl=null;
async function initGL(){
 const cv=$('#gl'); let r;
 try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return null}
 const {RoomEnvironment}=await import('./js/jsm/environments/RoomEnvironment.js');
 r.setPixelRatio(Math.min(devicePixelRatio,MOB?1.5:2)); r.outputColorSpace=THREE.SRGBColorSpace;
 r.toneMapping=THREE.ACESFilmicToneMapping; r.toneMappingExposure=1.0;
 r.shadowMap.enabled=true; r.shadowMap.type=THREE.PCFSoftShadowMap;
 const scene=new THREE.Scene(); scene.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture; scene.environmentIntensity=.6;
 const cam=new THREE.PerspectiveCamera(30,1,.1,120);
 scene.add(new THREE.HemisphereLight(0xffffff,0xC8C2B8,.85));
 const sun=new THREE.DirectionalLight(0xFFE9CF,2.3); sun.position.set(C.x-5,10,C.z-7); sun.target.position.copy(C); scene.add(sun,sun.target);
 sun.castShadow=true; sun.shadow.mapSize.set(MOB?1024:2048,MOB?1024:2048); Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:30}); sun.shadow.bias=-.0004; sun.shadow.normalBias=.02;
 const root=new THREE.Group(); scene.add(root);
 const slab=new THREE.Mesh(new THREE.BoxGeometry(9.4,.18,8.2),new THREE.MeshStandardMaterial({color:0xE4E6E1,roughness:.95,transparent:true,opacity:0}));
 slab.position.set(4.3,-.09,2.075); slab.receiveShadow=true; root.add(slab);
 const floors=[];
 ROOMS.forEach(([n,a,rc,col,extra])=>{[rc,extra].filter(Boolean).forEach(([x1,z1,x2,z2])=>{
  const m=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),new THREE.MeshStandardMaterial({color:col,roughness:.85,transparent:true,opacity:0}));
  m.rotation.x=-Math.PI/2; m.position.set((x1+x2)/2,.003,(z1+z2)/2); m.receiveShadow=true; root.add(m); floors.push(m)})});
 // ściany: jeden materiał boków, grafitowy przekrój na wierzchu; całość rośnie jednym skalowaniem w pionie
 const wallMat=new THREE.MeshStandardMaterial({color:0xF4F2ED,roughness:.9});
 const capMat=new THREE.MeshBasicMaterial({color:0x252A30});
 const walls=new THREE.Group(); root.add(walls);
 let total=0; const lines=LINES.map(([x1,z1,x2,z2,t,h,ops])=>{
  const L=Math.hypot(x2-x1,z2-z1), e=t/2, piv=new THREE.Group();
  piv.position.set(x1,0,z1); piv.rotation.y=-Math.atan2(z2-z1,x2-x1); walls.add(piv);
  const inner=new THREE.Group(); inner.position.x=-e; piv.add(inner); // początek przedłużony o pół grubości
  const box=(a,b,y0,y1)=>{ if(b-a<1e-3||y1-y0<1e-3)return;
   const m=new THREE.Mesh(new THREE.BoxGeometry(b-a,y1-y0,t),wallMat); m.position.set(e+(a+b)/2,(y0+y1)/2,0); m.castShadow=m.receiveShadow=true; inner.add(m);
   const c=new THREE.Mesh(new THREE.PlaneGeometry(b-a,t),capMat); c.rotation.x=-Math.PI/2; c.position.set(e+(a+b)/2,y1+.003,0); inner.add(c)};
  // odcinki pełne między otworami + parapety i nadproża
  let s=-e; const so=[...ops].sort((p,q)=>p[0]-q[0]);
  so.forEach(([a,b,sill,head])=>{box(s,a,0,h); box(a,b,0,sill); box(a,b,head,h); s=b}); box(s,L+e,0,h);
  const o={piv:inner,L:L+2*e,start:total}; total+=L; return o});
 // szkło
 const glassMat=new THREE.MeshPhysicalMaterial({color:0xBFD6DF,transparent:true,opacity:0,roughness:.05});
 [[.4,4.6,0,2.3],[6.2,7.6,.9,1.5]].forEach(([a,b,y0,h])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(b-a,h),glassMat); m.position.set((a+b)/2,y0+h/2,0); walls.add(m)});
 // obrys salonu (czerwona linia przy najeździe)
 const hl=new THREE.Mesh(new THREE.RingGeometry(1,1,4),new THREE.MeshBasicMaterial({color:0xC23A2B,transparent:true,opacity:0}));
 const hlLine=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[.12,.12],[4.88,.12],[4.88,4.38],[.12,4.38]].map(([x,z])=>new THREE.Vector3(x,.02,z))),new THREE.LineBasicMaterial({color:0xC23A2B,transparent:true,opacity:0}));
 root.add(hlLine);
 const labs=ROOMS.map(([n,a,[x1,z1,x2,z2]])=>{const d=document.createElement('div'); d.className='lab'; d.innerHTML='<b>'+n+'</b><span>'+a+' m²</span>'; $('#labels').appendChild(d); return {d,v:new THREE.Vector3((x1+x2)/2,.05,(z1+z2)/2)}});
 const tv=new THREE.Vector3();
 function resize(){r.setSize(cv.clientWidth,cv.clientHeight,false);cam.aspect=cv.clientWidth/cv.clientHeight;cam.updateProjectionMatrix()}
 resize();
 const D2R=Math.PI/180;
 const sph=(c,az,el,d)=>new THREE.Vector3(c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az));
 const SAL=new THREE.Vector3(2.5,0,2.25);
 const look=new THREE.Vector3();
 function update(p,mx,my){
  const fit=cam.aspect<1?1.75:(cam.aspect<1.25?1.25:1);
  const draw=DRAW==null?seg(p,...TM.d):DRAW, grow=eio(seg(p,...TM.g)), foc=eio(seg(p,...TM.f));
  lines.forEach(o=>{const k=clamp((draw*total-o.start)/(o.L*.85)); o.piv.scale.x=Math.max(k,1e-4); o.piv.visible=k>0});
  walls.scale.y=Math.max(grow,.004);
  const fo=eo(seg(grow,.15,.75)); floors.forEach(f=>{f.material.opacity=fo; f.material.transparent=fo<.995; f.material.depthWrite=fo>.5});
  slab.material.opacity=fo; slab.material.transparent=fo<.995; glassMat.opacity=.3*seg(grow,.5,1);
  hlLine.material.opacity=seg(foc,.2,.6)*(1-seg(p,TM.cl[0],TM.cl[0]+.03));
  // kamera stoi po stronie loggii; jeden spokojny ruch: z góry → skos → bliżej salonu. Bez obrotu wokół modelu.
  const az=lerp(198,206,grow)+lerp(0,-6,foc)+mx*4*(1-foc), el=lerp(88,50,grow)+lerp(0,8,foc)+my*-3*(1-foc);
  const dist=lerp(lerp(19.5,18,grow),11.5,foc)*fit;
  look.copy(C).lerp(SAL,foc);
  cam.position.copy(sph(look,az*D2R,el*D2R,dist)); cam.up.set(0,1,0); cam.lookAt(look);
  r.render(scene,cam);
  const lo=(MOB?seg(p,TM.lb[0],TM.lb[1]):seg(draw,.8,1))*(1-seg(p,TM.lb[2],TM.lb[3]));
  labs.forEach(l=>{tv.copy(l.v).project(cam); l.d.style.opacity=tv.z<1?lo:0;
   l.d.style.transform='translate('+((tv.x*.5+.5)*cv.clientWidth).toFixed(1)+'px,'+((-tv.y*.5+.5)*cv.clientHeight).toFixed(1)+'px) translate(-50%,-50%)'});
 }
 // narożniki kartki zdjęcia leżącej na podłodze salonu (proporcje kadru), w pikselach widoku
 function floorQuad(w,h){
  const cw=4.5, cd=Math.min(4.1,cw*h/w), z0=2.25-cd/2, z1=2.25+cd/2, x0=2.5-cw/2, x1=2.5+cw/2;
  const P=v=>{v.project(cam);return [(v.x*.5+.5)*cv.clientWidth,(-v.y*.5+.5)*cv.clientHeight]};
  const far=[P(new THREE.Vector3(x0,.02,z1)),P(new THREE.Vector3(x1,.02,z1))].sort((a,b)=>a[0]-b[0]);
  const near=[P(new THREE.Vector3(x0,.02,z0)),P(new THREE.Vector3(x1,.02,z0))].sort((a,b)=>a[0]-b[0]);
  return [far[0],far[1],near[1],near[0]]; // TL,TR,BR,BL
 }
 return {resize,update,floorQuad};
}

/* ---------- homografia: prostokąt w×h → dowolny czworokąt (CSS matrix3d) ---------- */
function quadMatrix(w,h,q){
 const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q;
 const dx1=x1-x2,dx2=x3-x2,dy1=y1-y2,dy2=y3-y2,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,den=dx1*dy2-dx2*dy1;
 const g=(sx*dy2-dx2*sy)/den, hh=(dx1*sy-sx*dy1)/den;
 const a=x1-x0+g*x1, b=x3-x0+hh*x3, c=x0, d=y1-y0+g*y1, e=y3-y0+hh*y3, f=y0;
 // podział przez w,h (prostokąt źródłowy)
 return 'matrix3d('+[a/w,d/w,0,g/w, b/h,e/h,0,hh/h, 0,0,1,0, c,f,0,1].map(v=>+v.toFixed(8)).join(',')+')';
}

/* ---------- pętla ---------- */
let P=0, mx=0, my=0, tmx=0, tmy=0, t0=performance.now(), last2=t0;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine) view.addEventListener('pointermove',e=>{const b=view.getBoundingClientRect();tmx=(e.clientX-b.left)/b.width-.5;tmy=(e.clientY-b.top)/b.height-.5});
const stage=$('#stage'), bar=$('#bar'), steps=[...document.querySelectorAll('#steps li')], glc=$('#gl'), labels=$('#labels');
function size(){dpr=Math.min(devicePixelRatio,MOB?1.5:2);W=fc.clientWidth;Hh=fc.clientHeight;fc.width=W*dpr;fc.height=Hh*dpr;last='';if(gl)gl.resize()}
function target(now){
 if(MOB){const T=19,t=((now-t0)/1000)%T; return {p:clamp(t/16.5),dip:t>T-.7?(t-(T-.7))/.7:t<.5?1-t/.5:0}}
 const r=stage.getBoundingClientRect(); return {p:clamp(-r.top/(r.height-innerHeight)),dip:0}}
function tick(now){frame(now);requestAnimationFrame(tick)}
window.__seek=p=>{window.__fp=p;frame(performance.now())};
const RECT=()=>[[0,0],[W,0],[W,Hh],[0,Hh]];
function frame(now){
 const dt=Math.min(.05,(now-last2)/1000); last2=now;
 const T=window.__fp!=null?{p:window.__fp,dip:0}:target(now); P=(MOB||window.__fp!=null)?T.p:P+(T.p-P)*Math.min(1,dt*6); if(Math.abs(T.p-P)<1e-4)P=T.p;
 mx+=(tmx-mx)*Math.min(1,dt*3); my+=(tmy-my)*Math.min(1,dt*3);
 const p=P, NG=!gl;
 if(DRAW!=null&&DRAW<1){const k=(now-t0-500)/2400; DRAW=k>0?eio(Math.min(1,k)):0}
 if(gl&&p<TM.v[0]+.02) gl.update(p,mx,my);
 // kartka ze zdjęciem: najpierw leży na podłodze salonu, potem unosi się i wypełnia kadr
 const ci=seg(p,...TM.ci), cl=eio(seg(p,...TM.cl));
 let op, tr='none', sh=0;
 if(NG){op=eo(seg(p,TM.ci[0],TM.cl[1]))}
 else{op=eo(ci);
  if(cl<1&&W>0){const q=gl.floorQuad(W,Hh), R=RECT(); tr=quadMatrix(W,Hh,q.map((c,i)=>[lerp(c[0],R[i][0],cl),lerp(c[1],R[i][1],cl)]))}
  sh=Math.sin(cl*Math.PI)}
 fc.style.transform=tr; fc.style.opacity=(op*(1-T.dip)).toFixed(3);
 fc.style.boxShadow=sh>.01?'0 '+(30*sh).toFixed(1)+'px '+(60*sh).toFixed(1)+'px rgba(30,35,40,'+(.28*sh).toFixed(3)+')':'none';
 drawFilm(Math.round(frameAt(seg(p,...TM.v))));
 glc.style.opacity=((1-seg(p,TM.cl[1]-.02,TM.cl[1]+.01))*(1-T.dip)).toFixed(3); labels.style.opacity=1-T.dip;
 if(!MOB){bar.style.transform='scaleX('+p.toFixed(4)+')';
  let a=0; steps.forEach((li,i)=>{if(p>=+li.dataset.a-.001)a=i}); steps.forEach((li,i)=>li.classList.toggle('on',i===a))}
}
addEventListener('resize',size); size(); loadFrames();
initGL().then(g=>{gl=g;if(g)g.resize();else H.classList.add('nogl')}).catch(e=>console.warn('3D niedostępne',e));
requestAnimationFrame(tick);
