// Regał ABAK: 36 segregatorów (1992–2027). Pomieszane układają się w kolejności,
// a z ich grzbietów powstaje „35”. Rysuje tylko wtedy, gdy coś się rusza.
import * as THREE from './three.module.min.js';

const COLS = 12, ROWS = 3, N = 36, LAST = 35;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const inOut = t => { t = clamp(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const outExpo = t => t >= 1 ? 1 : 1 - Math.pow(2, -9 * clamp(t, 0, 1));

// zamiany w obrębie półki: [rząd, kolumna, kolumna]; kolejność = kolejność ruchu
const SWAPS = [
  [[0, 7], [2, 10], [4, 9], [1, 6], [3, 11]],
  [[1, 8], [5, 11], [0, 6], [3, 9], [2, 7]],
  [[2, 9], [0, 5], [4, 10], [1, 7], [3, 8]],
];
const GAP = .5, DUR = 1.12, WAIT = .55, LASTIN = WAIT + GAP * 4 + DUR * .72;
export const TOTAL = LASTIN + 1.1;

const BLUES = ['#2C97D3', '#2791CC', '#319CD8', '#238AC4', '#2E99D5', '#2A94CF'];
const RED = '#E02E2E';

export function createRegal({ canvas, host, slot, onFrame, dprCap = 2 }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera();
  camera.matrixAutoUpdate = true;

  // miękkie studio do odbić na metalu i okładkach
  const env = new THREE.Scene();
  env.background = new THREE.Color('#9fb6c4');
  const panel = (x, y, z, w, h, c, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m);
  };
  panel(-6, 6, 5, 7, 5, '#ffffff', 3.2); panel(7, 2, 5, 3, 8, '#eaf6ff', 1.8); panel(0, -7, 3, 14, 5, '#5b7486', .8); panel(0, 8, -2, 14, 6, '#ffffff', 1.6);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(env, .04).texture;
  scene.environmentIntensity = .3;
  pm.dispose();

  scene.add(new THREE.HemisphereLight('#ffffff', '#cfe3ef', 1.42));
  const sun = new THREE.DirectionalLight('#ffffff', 1.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -.0006;
  scene.add(sun, sun.target);

  const world = new THREE.Group();
  scene.add(world);
  const css = getComputedStyle(document.documentElement);
  const WALL = css.getPropertyValue('--wall').trim() || '#E7F2F9';

  const binders = [];
  let G = null;            // geometria bieżącego układu
  let atlas = null;

  // ——— „35” z jednej grubej kreski, rozpięte na trzy półki ———
  function drawDigits(c, w, h, lw) {
    const i = lw / 2, mx = w * .086, gap = w * .115;
    const dw = (w - mx * 2 - gap) / 2, t = h * .112 + i, b = h * .945 - i, m = (t + b) / 2 - h * .008;   // nad cyframi zostaje niebieski pas z latami
    const R = Math.min(dw * .42, (m - t) * .5);
    c.lineWidth = lw; c.lineCap = 'butt'; c.lineJoin = 'round'; c.strokeStyle = '#fff';
    let l = mx, r = mx + dw - i;
    c.beginPath();
    c.moveTo(l, t); c.lineTo(r - R, t); c.arcTo(r, t, r, t + R, R); c.lineTo(r, m - R * .8); c.arcTo(r, m, r - R * .8, m, R * .8); c.lineTo(l + dw * .36, m);
    c.moveTo(r - R * .9, m); c.arcTo(r, m, r, m + R * .8, R * .8); c.lineTo(r, b - R); c.arcTo(r, b, r - R, b, R); c.lineTo(l, b);
    c.stroke();
    l = mx + dw + gap + i; r = w - mx - i;
    c.lineJoin = 'miter';
    c.beginPath();
    c.moveTo(w - mx, t); c.lineTo(l, t); c.lineTo(l, m); c.lineTo(r - R, m); c.arcTo(r, m, r, m + R, R); c.lineTo(r, b - R); c.arcTo(r, b, r - R, b, R); c.lineTo(l - i, b);
    c.stroke();
  }

  function buildAtlas(g) {
    const cw = 160, ch = Math.round(cw * g.bh / g.bw);
    const cv = document.createElement('canvas');
    cv.width = cw * COLS; cv.height = ch * ROWS;
    const c = cv.getContext('2d');
    const k = cw / g.bw, W = g.w * k, H = g.h * k;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < N; i++) {
      const col = i % COLS, row = Math.floor(i / COLS), x = col * cw, y = row * ch;
      c.save();
      c.beginPath(); c.rect(x, y, cw, ch); c.clip();
      c.fillStyle = i === LAST ? RED : BLUES[(i * 5 + row) % BLUES.length];
      c.fillRect(x, y, cw, ch);
      // fragment malowidła, który wypada na ten grzbiet
      c.save();
      c.translate(x - col * cw, y - (row * g.p + g.top) * k);
      drawDigits(c, W, H, W * .118);
      c.restore();
      const pod = c.getImageData(x + cw * .14, y + ch * .09, cw * .72, ch * .165).data;
      let bialo = 0; for (let n = 0; n < pod.length; n += 4) bialo += pod[n] > 235 && pod[n + 1] > 235;
      bialo /= pod.length / 4;
      // drobne ziarno okleiny
      for (let n = 0; n < 420; n++) { c.fillStyle = rnd() > .5 ? 'rgba(255,255,255,.05)' : 'rgba(12,40,60,.045)'; c.fillRect(x + rnd() * cw, y + rnd() * ch, 1 + rnd() * 9, 1); }
      // lekko wypukły grzbiet
      const s = c.createLinearGradient(x, 0, x + cw, 0);
      s.addColorStop(0, 'rgba(10,45,70,.34)'); s.addColorStop(.07, 'rgba(10,45,70,.10)'); s.addColorStop(.2, 'rgba(255,255,255,.10)');
      s.addColorStop(.6, 'rgba(255,255,255,0)'); s.addColorStop(.92, 'rgba(10,45,70,.10)'); s.addColorStop(1, 'rgba(10,45,70,.36)');
      c.fillStyle = s; c.fillRect(x, y, cw, ch);
      const v = c.createLinearGradient(0, y, 0, y + ch);
      v.addColorStop(0, 'rgba(10,45,70,.16)'); v.addColorStop(.12, 'rgba(10,45,70,0)'); v.addColorStop(.9, 'rgba(10,45,70,0)'); v.addColorStop(1, 'rgba(10,45,70,.18)');
      c.fillStyle = v; c.fillRect(x, y, cw, ch);
      // rok na pełnej etykiecie: kolor taki, jakiego jest pod nią więcej
      const lx = x + cw * .14, lw = cw * .72, ly = y + ch * .09, lh = ch * .165;
      const jasno = bialo > .5, tlo = jasno ? '#f7fbfd' : i === LAST ? RED : '#2C97D3';
      c.fillStyle = tlo; c.beginPath(); c.roundRect(lx, ly, lw, lh, cw * .045); c.fill();
      c.strokeStyle = c.fillStyle = jasno ? '#172A38' : '#ffffff'; c.lineWidth = cw * .02; c.stroke();
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${cw * .285}px "Anek Latin", sans-serif`;
      c.fillText(String(1992 + i), x + cw / 2, ly + lh * .54);
      // otwór na palec
      const hx = x + cw / 2, hy = y + ch * .8, hr = cw * .165;
      const hg = c.createRadialGradient(hx, hy + hr * .5, hr * .1, hx, hy, hr);
      hg.addColorStop(0, '#2d4a5e'); hg.addColorStop(1, '#0c1b26');
      c.fillStyle = hg; c.beginPath(); c.arc(hx, hy, hr, 0, 7); c.fill();
      c.restore();
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    return t;
  }

  function gradientTex(stops, vertical = true) {
    const cv = document.createElement('canvas'); cv.width = vertical ? 4 : 256; cv.height = vertical ? 256 : 4;
    const c = cv.getContext('2d'), g = c.createLinearGradient(0, 0, vertical ? 0 : 256, vertical ? 256 : 0);
    stops.forEach(([o, col]) => g.addColorStop(o, col)); c.fillStyle = g; c.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  function measure() {
    const hr = host.getBoundingClientRect(), sr = slot.getBoundingClientRect();
    const W = Math.round(hr.width), H = Math.round(hr.height), p = sr.height / ROWS;
    const board = Math.max(9, p * .062), top = p * .1, bh = p - top - board, bw = sr.width / COLS;
    return { W, H, x: sr.left - hr.left, y: sr.top - hr.top, w: sr.width, h: sr.height, p, board, top, bh, bw, bd: bh * .82, D: Math.max(1050, W * 1.18) };
  }

  const slotX = (g, i) => g.x + (i % COLS + .5) * g.bw;
  const slotY = (g, i) => -(g.y + Math.floor(i / COLS) * g.p + g.top + g.bh / 2);

  function build() {
    const g = G = measure();
    world.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    world.clear(); binders.length = 0;
    if (atlas) atlas.dispose();
    atlas = buildAtlas(g);

    const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    renderer.setPixelRatio(dpr);
    renderer.setSize(g.W, g.H, false);

    const back = -g.bd * 1.12, wide = g.W * 3, cx = g.W / 2;
    // tył regału: kolor ściany strony, cień pod każdą półką
    const wallTex = gradientTex([[0, '#a7cbe0'], [.1, '#c0dbea'], [.3, '#d9ebf5'], [.62, WALL], [1, WALL]]);
    for (let r = 0; r < ROWS; r++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(wide, g.p), new THREE.MeshBasicMaterial({ map: wallTex }));
      m.position.set(cx, -(g.y + (r + .5) * g.p), back); world.add(m);
    }
    // cień na tylnej ścianie od lecących segregatorów
    const catcher = new THREE.Mesh(new THREE.PlaneGeometry(wide, g.h), new THREE.ShadowMaterial({ opacity: .16, color: '#123b57' }));
    catcher.position.set(cx, -(g.y + g.h / 2), back + 1); catcher.receiveShadow = true; world.add(catcher);
    // półki
    const boardMat = new THREE.MeshStandardMaterial({ color: '#adbac3', roughness: .75, envMapIntensity: .3, emissive: '#acd0e6', emissiveIntensity: .38 });
    const front = 10, depth = front - back;
    for (let r = 0; r <= ROWS; r++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(wide, g.board, depth), boardMat);
      b.position.set(cx, -(g.y + r * g.p - g.board / 2), back + depth / 2);
      b.receiveShadow = true; b.castShadow = false; world.add(b);
    }
    // boki regału
    [g.x - g.board * .5 - 1, g.x + g.w + g.board * .5 + 1].forEach(x => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(g.board, g.h, depth - 1), boardMat);
      s.position.set(x, -(g.y + g.h / 2) + g.board, back + depth / 2 - .5);
      s.receiveShadow = true; world.add(s);
    });

    // segregatory
    const w = g.bw - Math.max(.8, g.bw * .022), h = g.bh, rad = Math.max(1.4, g.bw * .055), bev = Math.max(.6, g.bw * .022);
    const sh = new THREE.Shape();
    const hw = w / 2 - bev, hh = h / 2 - bev;
    sh.moveTo(-hw + rad, -hh); sh.lineTo(hw - rad, -hh); sh.quadraticCurveTo(hw, -hh, hw, -hh + rad); sh.lineTo(hw, hh - rad); sh.quadraticCurveTo(hw, hh, hw - rad, hh); sh.lineTo(-hw + rad, hh); sh.quadraticCurveTo(-hw, hh, -hw, hh - rad); sh.lineTo(-hw, -hh + rad); sh.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);
    const base = new THREE.ExtrudeGeometry(sh, { depth: g.bd - bev * 2, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 3, curveSegments: 5 });
    base.translate(0, 0, -g.bd + bev);              // przód grzbietu na z = 0
    const pos = base.attributes.position;
    const faceMat = new THREE.MeshStandardMaterial({ map: atlas, roughness: .5 });
    const ringGeo = new THREE.TorusGeometry(g.bw * .19, g.bw * .034, 14, 40);
    const ringMat = new THREE.MeshStandardMaterial({ color: '#e9eef2', metalness: 1, roughness: .22, envMapIntensity: 2.4 });
    const paperGeo = new THREE.BoxGeometry(w * .72, 2, g.bd * .8);
    const paperMat = new THREE.MeshStandardMaterial({ color: '#f3f8fb', roughness: .95 });
    for (let i = 0; i < N; i++) {
      const geo = base.clone(), uv = geo.attributes.uv, col = i % COLS, row = Math.floor(i / COLS);
      for (let n = 0; n < uv.count; n++) uv.setXY(n, (col + clamp(pos.getX(n) / g.bw + .5, .004, .996)) / COLS, 1 - (row + clamp(.5 - pos.getY(n) / g.bh, .004, .996)) / ROWS);
      const sideMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(i === LAST ? RED : BLUES[(i * 5 + row) % BLUES.length]).multiplyScalar(.86), roughness: .6 });
      const grp = new THREE.Group();
      const body = new THREE.Mesh(geo, [faceMat, sideMat]); body.castShadow = body.receiveShadow = true;
      const ring = new THREE.Mesh(ringGeo, ringMat); ring.position.set(0, h / 2 - g.bh * .8, .4);
      const paper = new THREE.Mesh(paperGeo, paperMat); paper.position.set(0, h / 2 - .6, -g.bd * .52);
      grp.add(body, ring, paper);
      world.add(grp);
      binders.push({ i, grp, z: 0, v: 0, tz: 0 });
    }

    sun.position.set(g.x + g.w * .1, -g.y + g.h * .55, 1500);
    sun.target.position.set(g.x + g.w * .5, -(g.y + g.h * .55), 0);
    const cam = sun.shadow.camera, half = Math.max(g.w, g.h) * .78;
    cam.left = -half; cam.right = half; cam.top = half; cam.bottom = -half; cam.near = 200; cam.far = 3200; cam.updateProjectionMatrix();
  }

  // ——— ruch ———
  const view = { mx: 0, tx: 0 };
  let time = TOTAL, playing = false, hover = -1, raf = 0, last = 0, override = null;

  // skąd segregator i startuje w swoim rzędzie i kiedy rusza
  const plan = Array.from({ length: N }, (_, i) => ({ from: i, step: -1, lane: 0 }));
  SWAPS.forEach((row, r) => row.forEach(([a, b], step) => {
    const A = r * COLS + a, B = r * COLS + b;
    Object.assign(plan[A], { from: B, step, lane: 0 }); Object.assign(plan[B], { from: A, step, lane: 1 });
  }));

  function place(b, t) {
    const g = G, pl = plan[b.i];
    let x = slotX(g, b.i), y = slotY(g, b.i), z = b.z, ry = 0, rz = 0;
    if (b.i === LAST) {
      const u = (t - LASTIN) / 1.05;
      const out = g.bd * 1.12;
      const s = outExpo(u * 1.35), q = smooth((u - .42) / .5);
      x += (1 - s) * (g.W - g.x + g.bw * 3); z += out * (1 - q); ry = -(1 - s) * .5;
      b.grp.visible = u > 0;
    } else if (pl.step >= 0) {
      const u = (t - WAIT - pl.step * GAP - (Math.floor(b.i / COLS)) * .09) / DUR;
      const x0 = slotX(g, pl.from), lane = g.bd * (pl.lane ? 2.15 : 1.08);
      const go = inOut((u - .2) / .56), o = smooth(u / .3), n = smooth((u - .7) / .3);
      z += lane * (o - n);
      ry = Math.sin(Math.PI * clamp((u - .2) / .56, 0, 1)) * (x > x0 ? .2 : -.2);
      rz = Math.sin(Math.PI * clamp((u - .2) / .56, 0, 1)) * (x > x0 ? -.035 : .035);
      y += g.p * .05 * Math.sin(Math.PI * clamp((u - .1) / .8, 0, 1));
      x = x0 + (x - x0) * go;
    }
    b.grp.position.set(x, y, z); b.grp.rotation.set(0, ry, rz);
  }

  function setCamera() {
    if (override) { override(camera, G); return; }
    const g = G, r = host.getBoundingClientRect();
    const cx = g.W / 2 + view.mx * g.W * .035;
    const cy = -clamp(innerHeight / 2 - r.top, g.H * .2, g.H * 1.25);
    camera.position.set(cx, cy, g.D); camera.rotation.set(0, 0, 0);
    const n = 40, f = g.D + g.bd * 4, k = n / g.D;
    camera.projectionMatrix.makePerspective(-cx * k, (g.W - cx) * k, -cy * k, (-g.H - cy) * k, n, f);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }

  function draw() { binders.forEach(b => place(b, time)); setCamera(); renderer.render(scene, camera); }

  function frame(now) {
    raf = 0;
    const dt = Math.min(.034, (now - last) / 1000 || .016); last = now;
    let busy = false;
    if (playing) { time += dt; busy = true; if (time >= TOTAL) { time = TOTAL; playing = false; onFrame && onFrame('done'); } }
    for (const b of binders) {
      const near = hover < 0 || Math.floor(hover / COLS) !== Math.floor(b.i / COLS) ? 9 : Math.abs(hover - b.i);
      b.tz = (near === 0 ? .4 : near === 1 ? .1 : near === 2 ? .03 : 0) * G.bd + (b.i === LAST ? .09 * G.bd : 0);
      b.v += ((b.tz - b.z) * 170 - b.v * 19) * dt; b.z += b.v * dt;
      if (Math.abs(b.v) > .4 || Math.abs(b.tz - b.z) > .15) busy = true; else { b.z = b.tz; b.v = 0; }
    }
    view.mx += (view.tx - view.mx) * Math.min(1, dt * 5);
    if (Math.abs(view.tx - view.mx) > .002) busy = true;
    draw();
    if (busy) kick();
  }
  function kick() { if (!raf) { if (performance.now() - last > 80) last = performance.now(); raf = requestAnimationFrame(frame); } }

  build();
  return {
    kick, TOTAL,
    play() { time = 0; playing = true; hover = -1; binders.forEach(b => { b.z = b.v = 0; }); kick(); },
    finish() { time = TOTAL; playing = false; binders.forEach(b => { b.z = b.i === LAST ? .09 * G.bd : 0; b.v = 0; }); kick(); onFrame && onFrame('done'); },
    seek(t, h = -1) { time = t; playing = false; hover = h; binders.forEach(b => { b.z = b.i === h ? .4 * G.bd : b.i === LAST ? .09 * G.bd : 0; b.v = 0; }); draw(); },
    resize() { const t = time; build(); time = t; kick(); },
    pointer(nx) { view.tx = nx; kick(); },
    hover(i) { if (i !== hover) { hover = i; kick(); } },
    get playing() { return playing; },
    hit(cx, cy) {
      const r = slot.getBoundingClientRect(); const x = cx - r.left, y = cy - r.top;
      if (x < 0 || y < 0 || x >= r.width || y >= r.height) return -1;
      return Math.floor(y / G.p) * COLS + Math.floor(x / G.bw);
    },
    debug: { scene, camera, renderer, binders, get G() { return G; }, set override(f) { override = f; }, sun },
  };
}
