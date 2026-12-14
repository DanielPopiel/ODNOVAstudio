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

/* ───────────── B: PRZELOT (R13) ─────────────
   Każde wnętrze to chmura punktów 3D: kolor ze zdjęcia, głębia z mapy policzonej modelem Depth Anything V2 (img/depth/*-d.png,
   8-bit log-głębia 1…far). Z punktu, w którym stał aparat, chmura wygląda dokładnie jak zdjęcie; ruch kamery pokazuje, że to przestrzeń.
   Przewijanie = jeden ciągły lot po krzywej przez kolejne wnętrza: poprzednie rozwiewa się w pył mijający kamerę,
   następne zlatuje się po promieniach widzenia (od dalekich ścian do bliskich), a po wejściu przez wnętrze przechodzi fala skanu. */
function przelot() {
  const CFG = { sukiennice: { far: 12, T: 2.6, aim: [.5, .47] }, balice: { far: 14, T: 2.8, aim: [.4, .47] }, bmw: { far: 11, T: 1.35, aim: [.44, .43] } }; // aim: dokąd leci kamera (omija auto i motocykl)
  const keys = ['sukiennice', 'balice', 'bmw'], list = keys.map(k => VEN[k]), n = list.length;
  hero.classList.add('fly'); hero.style.height = (MOB ? 460 : 520) + 'vh';
  const OVR = 1.08; // lekki zapas kadru, żeby ruch myszy nie odsłaniał krawędzi chmury
  stage.style.background = '#0b0b12 url(' + list[0].img + ') center/cover no-repeat';
  const cv = document.createElement('canvas'); cv.className = 'altcv'; cv.style.opacity = 0; cv.style.transition = 'opacity .9s ease'; stage.appendChild(cv);
  let R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance' }); } catch (e) { return; }
  const dpr = Math.min(devicePixelRatio || 1, MOB ? 2 : 1.75); R.setPixelRatio(dpr); R.setClearColor(0x0b0b12, 1);
  const scene = new THREE.Scene(); const FOV = 50; const cam = new THREE.PerspectiveCamera(FOV, 16 / 9, .02, 80);
  const tanH = Math.tan(FOV / 2 * Math.PI / 180), AS = 16 / 9;
  // siatka punktów tylko na widocznym fragmencie zdjęcia (na pionowym telefonie to wąski środek kadru)
  const A0 = pin.clientWidth / pin.clientHeight, FX = Math.min(1, A0 / (16 / 9) * 1.04), FY = Math.min(1, (16 / 9) / A0 * 1.04);
  const U0 = .5 - FX / 2, V0 = .5 - FY / 2;
  const GW = MOB ? Math.round(Math.min(560, 300 * Math.max(1, A0 / .55))) : 800, GH = Math.round(GW * (FY * 9) / (FX * 16));
  const gu = xx => U0 + FX * xx / GW, gv = y => V0 + FY * y / GH, CELL = 2 * tanH * FY / GH;
  const common = { uF: { value: 1 }, uSize: { value: 1 }, uK: { value: 1 }, uOut: { value: 0 }, uWave: { value: -9 }, uCam: { value: new THREE.Vector3() }, uMaxPx: { value: 12 }, uFar: { value: 12 } };
  const vs = `
attribute vec3 aCol; attribute vec4 aRnd; attribute float aD; attribute float aS;
uniform float uF; uniform float uSize, uK, uOut, uWave, uMaxPx, uFar; uniform vec3 uCam;
varying vec3 vC; varying float vS;
vec3 brand(float x){ vec3 a=vec3(.827,.078,.365), b=vec3(.514,.141,.514), c=vec3(.035,.576,.984); return x<.5?mix(a,b,x*2.):mix(b,c,x*2.-1.); }
float h1(float x){ return fract(sin(x*91.345)*47453.5453); }
void main(){
  vec3 p=position; float r=aRnd.w, r2=h1(r+aD), dn=log(aD)/log(uFar); // 0 blisko … 1 daleko
  /* zlatywanie: punkt nadlatuje z głębi po swoim promieniu widzenia (obraz z miejsca aparatu jest od razu „na swoim miejscu”), daleko najpierw */
  float dl=.62*((1.-dn)*.7+r*.3);
  float k=clamp((uK-dl)/.38,0.,1.); k=1.-pow(1.-k,3.);
  p=p*(1.+(1.-k)*(1.4+r2*2.2))+aRnd.xyz*(1.-k)*(1.-k)*.9;
  /* rozwiewanie: bliskie punkty pierwsze, pył mija kamerę */
  float od=.55*(dn*.75+r*.25);
  float o=clamp((uOut-od)/.45,0.,1.); o=o*o;
  p+=vec3(aRnd.xy*2.2,6.5+r2*5.)*o+aRnd.xyz*o*o*1.5;
  /* przy samej kamerze punkty rozstępują się na boki */
  vec3 rel=p-uCam; float dz=-rel.z;
  float nr=1.-smoothstep(.05,.55,dz);
  p.xy+=normalize(rel.xy+vec2(1e-4))*nr*nr*.35;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  float dist=max(.04,-mv.z);
  /* widoczność: rozpuszczanie „ziarnem” zamiast przezroczystości (zgodne z buforem głębi) */
  float vis=k*(1.-o)*smoothstep(.04,.22,dz);
  float sz=clamp(max(uSize*aD,aS*uF)/dist,1.,uMaxPx*(1.-o*.75))*mix(.55,1.,vis); // aS: odstęp do sąsiadów w przestrzeni – skośne ściany i podłoga bez dziur
  /* fala skanu przechodzi przez głębię: kolorowa krawędź jak w skanerze */
  float e=(aD-uWave)/(.045*aD+.03); float w=exp(-e*e)*step(-8.,uWave); // cienkie czoło fali
  float tr=uWave>aD&&uWave>-8.?exp(-(uWave-aD)*1.1):0.; // krótki ślad za falą
  float g=clamp(position.x/(aD*1.6)*.5+.5+(r-.5)*.12,0.,1.);
  vec3 tint=brand(g);
  float L=dot(aCol,vec3(.3,.59,.11));
  float dust=clamp((1.-k)*1.3+o*1.2,0.,1.);
  vC=mix(aCol,tint*(.45+1.1*L),dust*.85);
  vC=mix(vC,tint*1.6+.18,w*(.3+.7*step(.42,r2))); vC+=tint*tr*.16;
  sz*=1.+w*.5;
  gl_PointSize=sz; vS=sz;
  gl_Position=projectionMatrix*mv;
  if(vis<r2*.98+.01) gl_Position=vec4(2.,2.,2.,1.);
}`;
  const fs = `precision highp float; varying vec3 vC; varying float vS; void main(){ vec2 q=gl_PointCoord-.5; if(vS>7. && dot(q,q)>.25) discard; gl_FragColor=vec4(vC,1.); }`; // małe punkty jako kwadraty – bez dziur między nimi

  const clouds = new Array(n), O = [new THREE.Vector3()];
  // ścieżka lotu: każde wnętrze zaczyna się tam, gdzie stał aparat; kamera leci w stronę punktu zbiegu
  const DIR = keys.map(k => { const a = CFG[k].aim; return new THREE.Vector3((a[0] * 2 - 1) * tanH * AS * .45, (1 - a[1] * 2) * tanH * .3, -1).normalize(); });
  const TM = MOB ? .78 : 1; // na wąskim ekranie bliskie przedmioty wypełniają kadr – krótszy lot
  for (let k = 0; k < n; k++) O.push(O[k].clone().addScaledVector(DIR[k], CFG[keys[k]].T * TM));
  const TG = O.map((_, k) => { const a = DIR[Math.max(0, k - 1)], b = DIR[Math.min(n - 1, k)], T = CFG[keys[Math.min(n - 1, k)]].T * TM; return a.clone().add(b).normalize().multiplyScalar(T); });
  function path(i, s, out) { // Hermite między O[i] a O[i+1]
    const s2 = s * s, s3 = s2 * s, h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + s, h01 = -2 * s3 + 3 * s2, h11 = s3 - s2;
    return out.set(0, 0, 0).addScaledVector(O[i], h00).addScaledVector(TG[i], h10).addScaledVector(O[i + 1], h01).addScaledVector(TG[i + 1], h11);
  }

  function build(k, im, dm) {
    const v = list[k], far = CFG[keys[k]].far, lf = Math.log(far);
    const c = document.createElement('canvas'); c.width = GW; c.height = GH; const x = c.getContext('2d', { willReadFrequently: true });
    x.imageSmoothingQuality = 'high'; const iw = im.naturalWidth, ih = im.naturalHeight; x.drawImage(im, U0 * iw, V0 * ih, FX * iw, FY * ih, 0, 0, GW, GH); const col = x.getImageData(0, 0, GW, GH).data;
    const DW = dm.naturalWidth, DH = dm.naturalHeight; const c2 = document.createElement('canvas'); c2.width = DW; c2.height = DH;
    const x2 = c2.getContext('2d', { willReadFrequently: true }); x2.drawImage(dm, 0, 0); const dd = x2.getImageData(0, 0, DW, DH).data;
    const N = GW * GH, P = new Float32Array(N * 3), C = new Float32Array(N * 3), Rn = new Float32Array(N * 4), D = new Float32Array(N), S = new Float32Array(N);
    // głębia w środku każdej komórki: interpolacja dwuliniowa log-głębi (bez schodków 8-bit)
    const dAt = (u, w) => { const fx = Math.min(DW - 1.001, Math.max(0, u * DW - .5)), fy = Math.min(DH - 1.001, Math.max(0, w * DH - .5));
      const x0 = fx | 0, y0 = fy | 0, ax = fx - x0, ay = fy - y0, I = (X, Y) => { const o = (Y * DW + X) * 4; return dd[o] * 256 + dd[o + 1]; };
      const q = (I(x0, y0) * (1 - ax) + I(x0 + 1, y0) * ax) * (1 - ay) + (I(x0, y0 + 1) * (1 - ax) + I(x0 + 1, y0 + 1) * ax) * ay;
      return Math.exp(q / 65535 * lf); };
    const ray = (u, w, d, o) => { o[0] = (u * 2 - 1) * tanH * AS * d; o[1] = (1 - w * 2) * tanH * d; o[2] = -d; return o; };
    for (let y = 0, i = 0; y < GH; y++) for (let xx = 0; xx < GW; xx++, i++) D[i] = dAt(gu(xx + .5), gv(y + .5));
    // odstęp do sąsiada w prawo/w dół w 3D (z pominięciem krawędzi obiektów) – żeby skośne ściany i podłoga nie miały dziur
    const A = [0, 0, 0], B = [0, 0, 0];
    for (let y = 0, j = 0; y < GH; y++) for (let xx = 0; xx < GW; xx++, j++) {
      let m = 0; ray(gu(xx + .5), gv(y + .5), D[j], A);
      for (const [ox, oy] of [[xx < GW - 1 ? 1 : -1, 0], [0, y < GH - 1 ? 1 : -1]]) {
        const q = j + ox + oy * GW, rr = D[q] / D[j]; if (rr > 1.1 || rr < 1 / 1.1) continue;
        ray(gu(xx + ox + .5), gv(y + oy + .5), D[q], B); m = Math.max(m, Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]));
      }
      S[j] = Math.min(m, CELL * D[j] * 3.5) * 1.12;
    }
    for (let y = 0, i = 0; y < GH; y++) for (let xx = 0; xx < GW; xx++, i++) {
      const u = gu(xx + .5 + (Math.random() - .5) * .7), w = gv(y + .5 + (Math.random() - .5) * .7);
      ray(u, w, D[i], A); P[i * 3] = A[0]; P[i * 3 + 1] = A[1]; P[i * 3 + 2] = A[2];
      C[i * 3] = col[i * 4] / 255; C[i * 3 + 1] = col[i * 4 + 1] / 255; C[i * 3 + 2] = col[i * 4 + 2] / 255;
      const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1);
      Rn[i * 4] = Math.sin(b) * Math.cos(a); Rn[i * 4 + 1] = Math.sin(b) * Math.sin(a); Rn[i * 4 + 2] = Math.cos(b); Rn[i * 4 + 3] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aCol', new THREE.BufferAttribute(C, 3));
    g.setAttribute('aRnd', new THREE.BufferAttribute(Rn, 4)); g.setAttribute('aD', new THREE.BufferAttribute(D, 1)); g.setAttribute('aS', new THREE.BufferAttribute(S, 1));
    const U = THREE.UniformsUtils.clone(common); U.uFar.value = far;
    const m = new THREE.ShaderMaterial({ uniforms: U, vertexShader: vs, fragmentShader: fs, depthTest: true, depthWrite: true });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.visible = false; pts.position.copy(O[k]); scene.add(pts);
    clouds[k] = pts; size();
  }
  const load = k => Promise.all([loadImg(list[k].img), loadImg('img/depth/' + keys[k] + '-d.png')]).then(([a, b]) => build(k, a, b));
  // pierwsze wnętrze od razu, kolejne w wolnej chwili
  load(0).then(() => { let k = 1; const next = () => { if (k < n) load(k++).then(() => setTimeout(next, 60)); }; setTimeout(next, 300); });
  setScene(0, n, list[0]);
  $('#final h2').textContent = 'To był przelot. Spacer 3D jest prawdziwy.';
  $('#ahint span').textContent = MOB ? 'Przewijaj – wlatujesz do środka' : 'Przewijaj – wlatujesz do środka · ruszaj myszą';

  function size() {
    const w = pin.clientWidth, h = pin.clientHeight; R.setSize(w, h, false); cv.style.width = w + 'px'; cv.style.height = h + 'px';
    const a = w / h; cam.aspect = a;
    // kadr „cover” jak zdjęcie 16:9, z lekkim zapasem
    const th = (a >= AS ? tanH * AS / a : tanH) / OVR; cam.fov = 2 * Math.atan(th) * 180 / Math.PI; cam.updateProjectionMatrix();
    const bw = (a >= AS ? w : h * AS) * OVR, bh = bw / AS; stage.style.backgroundSize = bw + 'px ' + bh + 'px';
    const pxPer = (h * dpr / 2) / th * CELL; // pikseli ekranu na komórkę siatki z miejsca aparatu
    clouds.forEach(c => { if (!c) return; c.material.uniforms.uF.value = h * dpr / 2 / th; c.material.uniforms.uSize.value = pxPer * 1.6; c.material.uniforms.uMaxPx.value = 14 * dpr; });
  }
  addEventListener('resize', size); size();

  let mx = 0, my = 0, smx = 0, smy = 0, sp = 0, world = -1, vis = true, shown = false, waveT0 = -99, waveK = 0, last = performance.now();
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } });
  function prog() { const r = hero.getBoundingClientRect(); const span = hero.offsetHeight - pin.offsetHeight; return Math.min(1, Math.max(0, -r.top / (span * .96))); }
  new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(pin);
  const ease = x => x * x * (3 - 2 * x), cl = x => Math.min(1, Math.max(0, x));
  const pos = new THREE.Vector3(), look = new THREE.Vector3(), ahead = new THREE.Vector3(), hc = hero.querySelector('.hcopy');
  const OUT0 = .7, IN0 = .66; // od którego miejsca sceny zaczyna się przejście
  let tv = 0;
  function frame(force) {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; tv += dt;
    const tg = prog(); sp = RM || force || !shown ? tg : sp + (tg - sp) * (1 - Math.exp(-dt * 5.5));
    smx += (mx - smx) * (1 - Math.exp(-dt * 2.6)); smy += (my - smy) * (1 - Math.exp(-dt * 2.6));
    const seg = sp * n, wi = Math.min(n - 1, Math.floor(seg)), s = Math.min(1, seg - wi);
    if (!clouds[wi]) return;
    // fala skanu: przy pierwszym pokazaniu i po wejściu do każdego wnętrza
    const wsc = s > .985 && wi < n - 1 ? wi + 1 : wi;
    if (wsc !== world) { world = wsc; setScene(wsc, n, list[wsc]); waveT0 = tv + (shown ? .1 : .5); waveK = wsc; }
    // kamera: ciągły lot po krzywej, ostatnie wnętrze kończy się w połowie drogi
    const sc = wi === n - 1 ? s - .38 * s * s : s;
    path(wi, sc, pos);
    path(wi, Math.min(1, sc + .08), ahead).sub(pos).normalize();
    const idle = RM ? 0 : 1;
    const ox = smx * .07 + Math.sin(tv * .21) * .018 * idle, oy = -smy * .045 + Math.sin(tv * .17 + 1) * .012 * idle;
    cam.position.set(pos.x + ox, pos.y + oy, pos.z);
    look.copy(pos).addScaledVector(ahead, 4).add({ x: ox * -.9 + smx * .1, y: oy * -.9 - smy * .06, z: 0 });
    cam.lookAt(look);
    clouds.forEach((c, k) => {
      if (!c) return; const U = c.material.uniforms; let K = 0, Ou = 0, on = false;
      if (k === wi) { on = true; K = 1; Ou = k < n - 1 ? ease(cl((s - OUT0) / (1 - OUT0))) : 0; }
      else if (k === wi + 1 && s > IN0) { on = true; K = cl((s - IN0) / (1 - IN0 - .02)); }
      c.visible = on; U.uK.value = K; U.uOut.value = Ou;
      U.uCam.value.copy(cam.position).sub(c.position);
      U.uWave.value = k === waveK && !RM ? (tv - waveT0) * 5.2 - .5 : -9;
      if (U.uWave.value > CFG[keys[k]].far + 2) U.uWave.value = -9;
    });
    R.render(scene, cam);
    if (!shown) { shown = true; cv.style.opacity = 1; }
    const fa = Math.max(0, 1 - sp / .07); hc.style.opacity = fa; hc.style.pointerEvents = fa < .2 ? 'none' : 'auto';
    $('#scn').style.opacity = sp > .03 ? 1 : 0;
    $('#progBar').style.width = (sp * 100).toFixed(2) + '%';
    $('#final').classList.toggle('on', sp > .975);
  }
  function loop() { requestAnimationFrame(loop); if (vis) frame(); else last = performance.now(); }
  loop();
  if (/[?&]test\b/.test(location.search)) window.__wave = t => { last = performance.now(); waveT0 = tv - t; frame(true); };
  if (/[?&]test\b/.test(location.search)) window.__prz = p => { document.documentElement.style.scrollBehavior = 'auto'; const span = hero.offsetHeight - pin.offsetHeight; scrollTo(0, hero.offsetTop + p * span * .96); last = performance.now(); frame(true); return !!clouds[Math.min(n - 1, Math.floor(p * n))]; };
}
