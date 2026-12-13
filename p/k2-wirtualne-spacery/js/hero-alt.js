/* K2 – alternatywne hero (R12): ?hero=skaner | ?hero=przelot */
import * as THREE from './three.module.min.js';

const $ = s => document.querySelector(s);
const hero = $('#start'), pin = hero.querySelector('.pin'), stage = hero.querySelector('.stage');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB = matchMedia('(max-width:760px), (pointer:coarse) and (max-width:1024px)').matches;
const MODE = new URLSearchParams(location.search).get('hero');

const VEN = {
  sukiennice: { nm: 'Galeria Sztuki Polskiej', sub: 'Sukiennice, Kraków', tour: 'wQp1FU5W2Zc', img: 'img/sukiennice-1600.webp', vp: [.5, .47] },
  bmw: { nm: 'BMW Dobrzański', sub: 'salon samochodowy, Kraków', tour: 'aNXGJE1RdGW', img: 'img/bmw-1600.webp', vp: [.6, .42] },
  vienna: { nm: 'Vienna House Amber Baltic', sub: 'hotel, Międzyzdroje', tour: 'qr1H7UVVqhH', img: 'img/vienna-1600.webp', vp: [.55, .44] },
  balice: { nm: 'Kraków Airport Business Lounge', sub: 'lotnisko Balice', tour: 'YgG2nbYxFxR', img: 'img/balice-1600.webp', vp: [.38, .47] },
  tauron: { nm: 'TAURON Arena Kraków', sub: 'hala widowiskowa', tour: 'eECbFJAzMzz', img: 'img/tauron-1600.webp', vp: [.52, .5] },
  placnowy: { nm: 'Plac Nowy 1', sub: 'restauracja, Kraków', tour: 'moWUBmH6YBA', img: 'img/placnowy-1600.webp', vp: [.62, .4] },
};

function setScene(i, n, v) {
  $('#scnCnt').textContent = String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
  $('#scnNm').innerHTML = v.nm + ' <small>' + v.sub + '</small>';
  const a = $('#scnGo'); a.dataset.tour = v.tour; a.dataset.name = v.nm;
}
const loadImg = src => new Promise((ok, no) => { const im = new Image(); im.decoding = 'async'; im.onload = () => ok(im); im.onerror = no; im.src = src; });

hero.classList.remove('fly', 'win'); hero.classList.add('alt', 'alt-' + MODE);
if (MODE === 'skaner') skaner(); else if (MODE === 'przelot') przelot();

/* ───────────── A: SKANER ─────────────
   Wnętrze jako raster kropek w kolorach marki. Wiązka skanera przechodzi przez kadr i odsłania ostre zdjęcie,
   które potem kropka po kropce (każda w swoim czasie) wraca do rastra. Kursor = soczewka skanera z powoli gasnącym śladem.
   Co kilka sekund (albo po kliknięciu) kropki przeskakują na kolejne wnętrze. */
function skaner() {
  const list = ['sukiennice', 'bmw', 'vienna', 'tauron', 'placnowy'].map(k => VEN[k]);
  const cv = document.createElement('canvas'); cv.className = 'altcv'; stage.appendChild(cv);
  let R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: false }); } catch (e) { return; }
  const dpr = Math.min(devicePixelRatio || 1, MOB ? 2 : 1.75); R.setPixelRatio(dpr);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const TR = 28, trail = new Float32Array(TR * 4); // x, y (px urządzenia), czas powstania, aktywny
  const U = {
    uA: { value: null }, uB: { value: null }, uMix: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) },
    uT: { value: 0 }, uCs: { value: 10 }, uSw: { value: -1 }, uSwT: { value: -99 }, uDir: { value: new THREE.Vector2(1, 0) },
    uSpd: { value: 1 }, uTr: { value: trail }, uM: { value: new THREE.Vector3(-1e4, -1e4, 0) }, uRad: { value: 200 }, uIn: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `
precision highp float;
varying vec2 vU;
uniform sampler2D uA, uB; uniform float uMix, uT, uCs, uSwT, uSpd, uRad, uIn; uniform vec2 uRes, uDir; uniform vec3 uM;
uniform vec4 uTr[${TR}];
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
vec2 cover(vec2 px){ vec2 s=uRes/vec2(16.,9.); float k=max(s.x,s.y); vec2 sz=vec2(16.,9.)*k; vec2 o=(uRes-sz)*.5; vec2 uv=(px-o)/sz; return uv; }
vec3 brand(float x){ vec3 a=vec3(.827,.078,.365), b=vec3(.514,.141,.514), c=vec3(.035,.576,.984); return x<.5?mix(a,b,x*2.):mix(b,c,x*2.-1.); }
float lum(vec3 c){ return dot(c,vec3(.299,.587,.114)); }
void main(){
  vec2 px=vU*uRes; vec2 cell=floor(px/uCs), c=(cell+.5)*uCs; float h=hash(cell), h2=hash(cell+17.3);
  /* przejście między wnętrzami – każda kropka przeskakuje w swoim momencie */
  float cm=smoothstep(h*.75,h*.75+.25,uMix);
  /* odsłonięcie wiązką skanera */
  float r=0., glow=0.;
  if(uSwT>-50.){ vec2 cc=c/uRes-.5; float p=dot(cc,uDir)+.5+ (h2-.5)*.02; float since=(uT-uSwT)*uSpd - p; // czas od przejścia czoła (s)
    if(since>0.){ r=clamp(1.-(since-1.2-h*1.6)/1.4,0.,1.); r*=smoothstep(0.,.12,since); }
    float pf=dot((px/uRes-.5),uDir)+.5; float fr=(uT-uSwT)*uSpd; glow=exp(-abs(pf-fr)*uRes.x*.045)*step(0.,fr)*step(fr,1.25); }
  /* soczewka kursora z gasnącym śladem */
  float lens=0.;
  for(int i=0;i<${TR};i++){ vec4 q=uTr[i]; if(q.w<.5) continue; float age=uT-q.z; float d=length(c-q.xy); float m=smoothstep(uRad,uRad*.5,d);
    float k=clamp(1.-(age-.25-h*1.1)/1.3,0.,1.); r=max(r,m*k); }
  float dM=length(px-uM.xy); float mNow=smoothstep(uRad,uRad*.45,dM)*uM.z; r=max(r,mNow);
  lens=(smoothstep(uRad*1.012,uRad*.997,dM)*smoothstep(uRad*.975,uRad*.995,dM))*uM.z;
  r=max(r,uIn);
  /* lekkie powiększenie w soczewce */
  vec2 pxs=px-(px-uM.xy)*.07*mNow;
  vec2 uvC=cover(c), uvP=cover(pxs);
  vec3 colC=mix(texture2D(uA,uvC).rgb,texture2D(uB,uvC).rgb,cm);
  vec3 colP=mix(texture2D(uA,uvP).rgb,texture2D(uB,uvP).rgb,cm);
  float L=lum(colC);
  vec3 tint=brand(clamp(c.x/uRes.x*.9+.05+(h-.5)*.08,0.,1.));
  vec3 dotCol=mix(tint*(.5+1.45*pow(L,.8))+colC*.22, colC, smoothstep(.0,.8,r));
  float pop=1.+sin(cm*3.1416)*.55;
  float rad=uCs*.5*mix(.2+.62*pow(L,.7),1.08,r)*pop;
  float dd=length(px-c);
  float a=1.-smoothstep(rad-1.,rad+.6,dd);
  vec3 bg=vec3(.043,.043,.07);
  vec3 col=mix(bg,dotCol,a);
  /* czoło skanu: kolorowa krawędź kropek */
  float edge=r*(1.-r)*4.; col+=tint*edge*.35*a;
  col=mix(col,colP,smoothstep(.72,.98,r));
  col+=mix(vec3(1.),tint,.35)*glow*.9 + tint*glow*.5*a;
  col=mix(col,mix(vec3(1.),tint,.5),lens*.6);
  gl_FragColor=vec4(col,1.);
}`,
    depthTest: false, depthWrite: false,
  });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

  const texs = []; const tl = new THREE.TextureLoader();
  const getTex = i => texs[i] || (texs[i] = tl.load(list[i].img, t => { t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; }));
  let cur = 0, nxt = 0, mix = 1, mixOn = false;
  U.uA.value = getTex(0); U.uB.value = getTex(0); getTex(1);
  setScene(0, list.length, list[0]);

  function size() { const w = pin.clientWidth, h = pin.clientHeight; R.setSize(w, h, false); cv.style.width = w + 'px'; cv.style.height = h + 'px';
    U.uRes.value.set(w * dpr, h * dpr); U.uCs.value = Math.round((MOB ? 5 : 10) * dpr); U.uRad.value = Math.min(w, h) * (MOB ? .3 : .2) * dpr; }
  addEventListener('resize', size); size();

  let ti = 0, lastP = 0, mx = -1e4, my = -1e4, mIn = 0, mOn = false;
  const t0 = performance.now(); const now = () => (performance.now() - t0) / 1000;
  function push(x, y) { const t = now(); if (t - lastP < .06) return; lastP = t; trail.set([x * dpr, (pin.clientHeight - y) * dpr, t, 1], ti * 4); ti = (ti + 1) % TR; }
  pin.addEventListener('pointermove', e => { const r = pin.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; mOn = !e.target.closest('a,button'); if (mOn) push(mx, my); });
  pin.addEventListener('pointerleave', () => { mOn = false; });
  function sweep() { const an = (Math.random() < .5 ? 0 : Math.PI) + (Math.random() - .5) * .9; U.uDir.value.set(Math.cos(an), Math.sin(an)); U.uSwT.value = now(); U.uSpd.value = MOB ? .42 : .34; }
  function go(i) { if (mixOn) return; nxt = (i + list.length) % list.length; U.uA.value = getTex(cur); U.uB.value = getTex(nxt); getTex((nxt + 1) % list.length); mix = 0; mixOn = true; setScene(nxt, list.length, list[nxt]); nextAt = now() + 10; }
  pin.addEventListener('click', e => { if (e.target.closest('a,button')) return; go(cur + 1); });
  let nextAt = 9, sweepAt = .6, vis = true;
  new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(pin);
  U.uIn.value = RM ? 1 : 0;
  function loop() {
    requestAnimationFrame(loop); if (!vis) return;
    const t = now(); U.uT.value = t;
    if (!RM) {
      if (t > sweepAt) { sweep(); sweepAt = t + (MOB ? 5.2 : 6.4); }
      if (t > nextAt) go(cur + 1);
      if (mixOn) { mix = Math.min(1, mix + 1 / 60 / 1.6); U.uMix.value = mix; if (mix >= 1) { mixOn = false; cur = nxt; U.uA.value = getTex(cur); U.uMix.value = 0; } }
      mIn += ((mOn ? 1 : 0) - mIn) * .12; U.uM.value.set(mx * dpr, (pin.clientHeight - my) * dpr, mIn);
      if (MOB && !mOn) { // na telefonie soczewka sama „spaceruje”
        const ax = pin.clientWidth * (.5 + .32 * Math.sin(t * .37)), ay = pin.clientHeight * (.42 + .16 * Math.sin(t * .53 + 1)); push(ax, ay); }
    }
    R.render(scene, cam);
  }
  loop();
  hero.querySelector('.hcopy').style.opacity = 1;
  $('#ahint span').textContent = MOB ? 'Dotknij i przesuń palcem – skanujesz wnętrze' : 'Prowadź kursorem – skanujesz wnętrze · kliknij, by zmienić';
}

/* ───────────── B: PRZELOT ─────────────
   Każde wnętrze to chmura punktów 3D zbudowana ze zdjęcia (głębia z perspektywy pokoju). Mysz lekko obraca kamerę,
   przewijanie wlatuje do środka: punkty rozstępują się przy kamerze, wnętrze rozsypuje się w pył i składa w kolejne. */
function przelot() {
  const list = ['sukiennice', 'balice', 'bmw'].map(k => VEN[k]);
  hero.classList.add('fly'); hero.style.height = '520vh';
  stage.style.background = '#0b0b12 url(' + list[0].img + ') center/cover';
  const cv = document.createElement('canvas'); cv.className = 'altcv'; cv.style.opacity = 0; cv.style.transition = 'opacity .6s'; stage.appendChild(cv);
  let R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance' }); } catch (e) { return; }
  const dpr = Math.min(devicePixelRatio || 1, 2); R.setPixelRatio(dpr); R.setClearColor(0x0b0b12, 1);
  const scene = new THREE.Scene(); const FOV = 50; const cam = new THREE.PerspectiveCamera(FOV, 16 / 9, .01, 100);
  const GW = MOB ? 320 : 520, GH = Math.round(GW * 9 / 16);
  const tanH = Math.tan(FOV / 2 * Math.PI / 180);
  const common = {
    uSize: { value: 1 }, uK: { value: 0 }, uOut: { value: 0 }, uT: { value: 0 }, uCam: { value: new THREE.Vector3() }, uPx: { value: 1 },
  };
  const vs = `
attribute vec3 aCol; attribute vec4 aRnd; attribute float aD;
uniform float uSize, uK, uOut, uT, uPx; uniform vec3 uCam;
varying vec3 vC; varying float vA;
vec3 brand(float x){ vec3 a=vec3(.827,.078,.365), b=vec3(.514,.141,.514), c=vec3(.035,.576,.984); return x<.5?mix(a,b,x*2.):mix(b,c,x*2.-1.); }
void main(){
  vec3 p=position;
  /* składanie: każdy punkt przylatuje z pyłu w swoim czasie */
  float k=clamp((uK-aRnd.w*.55)/.45,0.,1.); k=1.-pow(1.-k,3.);
  float o=clamp((uOut-aRnd.w*.5)/.5,0.,1.); o=o*o;
  vec3 scat=aRnd.xyz*vec3(5.,3.,6.);
  p=mix(p+scat,p,k);
  p+=aRnd.xyz*o*7.+vec3(0.,0.,o*2.5);
  /* punkty blisko kamery rozstępują się na boki */
  vec3 rel=p-uCam; float dz=-rel.z;
  float near=1.-smoothstep(.15,1.6,dz);
  p.xy+=normalize(rel.xy+vec2(1e-4))*near*near*1.4;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  float dist=max(.05,-mv.z);
  gl_PointSize=clamp(uSize*aD/dist,1.,uPx*11.);
  float t=1.-k*(1.-o*.6);
  float g=clamp(position.x*.12+.5+aRnd.x*.1,0.,1.);
  vC=mix(aCol,brand(g)*(.55+.9*dot(aCol,vec3(.3,.59,.11))),clamp(t*1.1,0.,1.));
  vA=min(k*1.2,1.)*(1.-o)*smoothstep(.02,.25,dz);
}`;
  const fs = `
precision highp float; varying vec3 vC; varying float vA;
void main(){ vec2 q=gl_PointCoord-.5; float d=length(q); if(d>.5) discard; float a=vA*smoothstep(.5,.32,d); gl_FragColor=vec4(vC,a); }`;

  function build(im, v) {
    const c = document.createElement('canvas'); c.width = GW; c.height = GH; const x = c.getContext('2d'); x.drawImage(im, 0, 0, GW, GH);
    const d = x.getImageData(0, 0, GW, GH).data, N = GW * GH;
    const P = new Float32Array(N * 3), C = new Float32Array(N * 3), Rn = new Float32Array(N * 4), D = new Float32Array(N);
    const [vx, vy] = v.vp; let i = 0;
    for (let y = 0; y < GH; y++) for (let xx = 0; xx < GW; xx++, i++) {
      const u = (xx + .5) / GW, w = (y + .5) / GH;
      const dx = (u - vx) / (u < vx ? vx : 1 - vx), dy = (w - vy) / (w < vy ? vy : 1 - vy);
      const m = Math.max(Math.abs(dx), Math.abs(dy) * 1.05);
      const L = (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 255;
      const dep = Math.min(9, Math.max(1.1, 1.25 / (m + .13))) * (1 + (Math.random() - .5) * .025) + L * .06;
      const nx = (u * 2 - 1) * tanH * (16 / 9), ny = (1 - w * 2) * tanH;
      P[i * 3] = nx * dep; P[i * 3 + 1] = ny * dep; P[i * 3 + 2] = -dep; D[i] = dep;
      C[i * 3] = d[i * 4] / 255; C[i * 3 + 1] = d[i * 4 + 1] / 255; C[i * 3 + 2] = d[i * 4 + 2] / 255;
      const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1);
      Rn[i * 4] = Math.sin(b) * Math.cos(a); Rn[i * 4 + 1] = Math.sin(b) * Math.sin(a); Rn[i * 4 + 2] = Math.cos(b); Rn[i * 4 + 3] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aCol', new THREE.BufferAttribute(C, 3));
    g.setAttribute('aRnd', new THREE.BufferAttribute(Rn, 4)); g.setAttribute('aD', new THREE.BufferAttribute(D, 1));
    const U = THREE.UniformsUtils.clone(common);
    const m = new THREE.ShaderMaterial({ uniforms: U, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, blending: THREE.NormalBlending });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.visible = false; scene.add(pts); return pts;
  }
  const clouds = [];
  Promise.all(list.map(v => loadImg(v.img))).then(ims => { ims.forEach((im, k) => clouds[k] = build(im, list[k])); size(); });
  setScene(0, list.length, list[0]);
  $('#ahint span').textContent = MOB ? 'Przewijaj – wlatujesz do środka' : 'Przewijaj – wlatujesz do środka · ruszaj myszą';

  function size() { const w = pin.clientWidth, h = pin.clientHeight; R.setSize(w, h, false); cv.style.width = w + 'px'; cv.style.height = h + 'px';
    cam.aspect = w / h;
    // kadr „cover” jak zdjęcie 16:9
    const a = w / h; cam.fov = a >= 16 / 9 ? 2 * Math.atan(tanH * (16 / 9) / a) * 180 / Math.PI : FOV; cam.updateProjectionMatrix();
    const pxPer = Math.max(w / 16, h / 9) * dpr * 16 / GW;
    clouds.forEach(c => { c.material.uniforms.uSize.value = pxPer * 1.32; c.material.uniforms.uPx.value = dpr; });
  }
  addEventListener('resize', size); size();

  let mx = 0, my = 0, smx = 0, smy = 0, sp = 0, built0 = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; });
  function prog() { const r = hero.getBoundingClientRect(); const span = hero.offsetHeight - pin.offsetHeight; return Math.min(1, Math.max(0, -r.top / (span * .96))); }
  const t0 = performance.now(); let world = 0, vis = true;
  new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(pin);
  const ease = x => x * x * (3 - 2 * x);
  function loop() {
    requestAnimationFrame(loop); if (!vis || !clouds.length) return;
    const t = (performance.now() - t0) / 1000; const tg = prog(); sp += (tg - sp) * (RM ? 1 : .085);
    smx += (mx - smx) * .05; smy += (my - smy) * .05;
    built0 = Math.min(1, built0 + (RM ? 1 : 1 / 60 / 2.4));
    const n = list.length, seg = sp * n, wi = Math.min(n - 1, Math.floor(seg)), s = seg - wi;
    if (wi !== world) { world = wi; setScene(wi, n, list[wi]); }
    let camZ = 0;
    clouds.forEach((c, k) => {
      const U = c.material.uniforms; let K = 0, O = 0, on = false;
      if (k === wi) { on = true; K = k === 0 ? ease(built0) : ease(Math.min(1, s / .22)); O = ease(Math.max(0, (s - .8) / .2)); camZ = -ease(Math.min(1, s / .92)) * 1.55; if (k === n - 1) O = 0; }
      else if (k === wi + 1 && s > .82) { on = true; K = ease((s - .82) / .18) * .35; }
      c.visible = on; U.uK.value = K; U.uOut.value = O; U.uT.value = t; U.uCam.value.set(cam.position.x, cam.position.y, cam.position.z);
    });
    const v = list[wi];
    const lx = (v.vp[0] * 2 - 1) * tanH * (16 / 9) * 6, ly = (1 - v.vp[1] * 2) * tanH * 6;
    cam.position.set(smx * .32 + Math.sin(t * .23) * .05, -smy * .2 + Math.sin(t * .31) * .03, camZ);
    cam.lookAt(lx * .25 + smx * .2, ly * .25 - smy * .12, camZ - 6);
    R.render(scene, cam); if (cv.style.opacity !== '1') cv.style.opacity = 1;
    const hc = hero.querySelector('.hcopy'); const fa = Math.max(0, 1 - sp / .08); hc.style.opacity = fa; hc.style.pointerEvents = fa < .2 ? 'none' : 'auto';
    $('#scn').style.opacity = sp > .03 ? 1 : 0;
    $('#progBar').style.width = (sp * 100).toFixed(2) + '%';
    $('#final').classList.toggle('on', sp > .975);
  }
  loop();
}
