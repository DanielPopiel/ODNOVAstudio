/* K2 – hero R14: ?hero=dom  „Od skanu do spaceru”
   Ciemna scena. Kamera Matterport na statywie skanuje mieszkanie z 5 pozycji (pierwszy skan sam po wejściu, kolejne przy przewijaniu).
   Z punktów w prawdziwych kolorach powstaje model: widok „domku dla lalek” (ściany od strony kamery same się chowają),
   potem rzut z góry z wymiarami i metrażem, a na końcu kamera schodzi na wysokość oczu i wchodzi do salonu.
   Kursor rozsypuje punkty, które wracają powoli, każdy w swoim tempie. */
import * as THREE from './three.module.min.js';

const $ = s => document.querySelector(s);
const hero = $('#start'), pin = hero.querySelector('.pin'), stage = hero.querySelector('.stage');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB = matchMedia('(max-width:760px), (pointer:coarse) and (max-width:1024px)').matches;
const HOVER = matchMedia('(hover:hover)').matches;
const TEST = new URLSearchParams(location.search).has('test');
/* warianty: dom = A „Skan” (prawdziwe kolory), dom2 = B „Hologram” (świecące punkty w kolorach marki), dom3 = C „Z rzutu w 3D” (rzut, z którego rosną ściany) */
const V = (new URLSearchParams(location.search).get('hero') || 'dom').toLowerCase();
const HOLO = V === 'dom2', RISE = V === 'dom3';

hero.classList.remove('fly', 'win'); hero.classList.add('alt', 'alt-dom', 'alt-' + V, 'fly');
hero.style.height = (MOB ? 430 : 480) + 'vh';
stage.style.background = HOLO ? 'radial-gradient(110% 90% at 62% 48%,#151230 0%,#08071a 55%,#030308 100%)' : 'radial-gradient(120% 90% at 60% 45%,#14141f 0%,#09090f 55%,#050508 100%)';

/* ───────── geometria mieszkania (metry; 11 × 8 m, wys. 2,7 m) ───────── */
const H = 2.7, CX = 5.5, CZ = 4;
const DEN = MOB ? 330 : 760;
const P = [], C = [], NN = [], S = [], NR = [];
const L = new THREE.Vector3(.42, .8, .38).normalize();
const SPOT = [[2.6, 2.3], [2.9, 6.3], [7.55, 6.45], [8.7, 2.4], [9.95, 6.55]];
const SPOTN = ['salon', 'kuchnia i jadalnia', 'przedpokój', 'sypialnia', 'łazienka'];
const hexc = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
function scanOf(x, z) {
  if (x < 6.27) return z < 4.9 ? 0 : 1;
  if (z < 4.47) return 3;
  return x < 8.87 ? 2 : 4;
}
/* kind: 0 podłoga, 1 ściana, 2 mebel, 3 korona ściany (rzut), 5 światło */
function pt(x, y, z, col, n, kind, cut) {
  const sc = scanOf(x, z), sp = SPOT[sc];
  P.push(x - CX, y, z - CZ);
  let sh = kind === 5 ? 1.25 : .6 + .4 * Math.max(0, n[0] * L.x + n[1] * L.y + n[2] * L.z) + .06;
  if (kind === 1) sh *= .74 + .26 * Math.min(1, y / .4);          // cień przy podłodze
  const j = .94 + Math.random() * .1;
  C.push(Math.min(1, col[0] * sh * j), Math.min(1, col[1] * sh * j), Math.min(1, col[2] * sh * j));
  NN.push(cut ? cut[0] : 0, 0, cut ? cut[1] : 0); NR.push(n[0], n[1], n[2]);
  S.push(sc, Math.hypot(x - sp[0], y - 1.2, z - sp[1]) + Math.random() * .12, Math.random(), kind);
}
const cnt = a => Math.max(1, Math.round(a * DEN));
/* prostokąt: o + u*s + v*t; n = normalna (do światła); fc(x,y,z) może zwrócić kolor albo null (dziura) */
function rect(o, u, v, dens, col, n, kind, fc, cut) {
  const lu = Math.hypot(...u), lv = Math.hypot(...v), m = cnt(lu * lv * dens);
  const base = typeof col === 'string' ? hexc(col) : col;
  /* próbkowanie warstwowe (siatka z losowym przesunięciem): równa gęstość bez skupisk i dziur */
  const nu = Math.max(1, Math.round(Math.sqrt(m * lu / lv))), nv = Math.max(1, Math.round(m / nu));
  for (let i = 0; i < nu * nv; i++) {
    const s = ((i % nu) + Math.random()) / nu, t = (Math.floor(i / nu) + Math.random()) / nv;
    const x = o[0] + u[0] * s + v[0] * t, y = o[1] + u[1] * s + v[1] * t, z = o[2] + u[2] * s + v[2] * t;
    let c = base; if (fc) { c = fc(x, y, z, s, t, base); if (!c) continue; }
    pt(x, y, z, c, n, kind, cut);
  }
}
function box(x0, y0, z0, x1, y1, z1, col, d = 1.3, kind = 2, fc) {
  const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0;
  rect([x0, y1, z0], [dx, 0, 0], [0, 0, dz], d, col, [0, 1, 0], kind, fc);
  rect([x0, y0, z0], [dx, 0, 0], [0, dy, 0], d, col, [0, 0, -1], kind, fc);
  rect([x0, y0, z1], [dx, 0, 0], [0, dy, 0], d, col, [0, 0, 1], kind, fc);
  rect([x0, y0, z0], [0, 0, dz], [0, dy, 0], d, col, [-1, 0, 0], kind, fc);
  rect([x1, y0, z0], [0, 0, dz], [0, dy, 0], d, col, [1, 0, 0], kind, fc);
}
function cyl(cx, cz, r, y0, y1, col, d = 1.3, kind = 2, top = true) {
  const c = hexc(col), m = cnt(2 * Math.PI * r * (y1 - y0) * d);
  for (let i = 0; i < m; i++) { const a = Math.random() * 6.2832; pt(cx + Math.cos(a) * r, y0 + Math.random() * (y1 - y0), cz + Math.sin(a) * r, c, [Math.cos(a), 0, Math.sin(a)], kind); }
  if (top) { const k = cnt(Math.PI * r * r * d); for (let i = 0; i < k; i++) { const a = Math.random() * 6.2832, q = r * Math.sqrt(Math.random()); pt(cx + Math.cos(a) * q, y1, cz + Math.sin(a) * q, c, [0, 1, 0], kind); } }
}
function blob(cx, cy, cz, rx, ry, rz, col, d = 1.3, kind = 2, cf) {
  const c = hexc(col), m = cnt(4 * Math.PI * Math.pow((rx * ry + ry * rz + rx * rz) / 3, 1) * d);
  for (let i = 0; i < m; i++) {
    const u = Math.random() * 2 - 1, a = Math.random() * 6.2832, k = Math.sqrt(1 - u * u), nx = k * Math.cos(a), nz = k * Math.sin(a);
    const y = cy + u * ry; if (y < 0) continue;
    pt(cx + nx * rx, y, cz + nz * rz, cf ? cf(u) : c, [nx, u, nz], kind);
  }
}
/* ściana od (x0,z0) do (x1,z1); dziury [s0,s1,y0,y1] w metrach wzdłuż ściany; outer = normalna na zewnątrz (chowanie od strony kamery) */
function wall(x0, z0, x1, z1, holes, outer, col = '#e9e5dd') {
  const lx = x1 - x0, lz = z1 - z0, len = Math.hypot(lx, lz), ux = lx / len, uz = lz / len, T = .12;
  const hole = (s, y) => holes.some(h => s > h[0] && s < h[1] && y > h[2] && y < h[3]);
  const fc = (x, y, z, s, t, b) => hole(s * len, t * H) ? null : b;
  if (outer) {
    const nin = [-outer[0], 0, -outer[1]];
    rect([x0, 0, z0], [lx, 0, lz], [0, H, 0], 1, col, nin, 1, fc, outer);
    rect([x0, H, z0], [lx, 0, lz], [outer[0] * T, 0, outer[1] * T], 2.2, '#cfc9bf', [0, 1, 0], 3, null, outer);
    // szyby: rzadkie, chłodne punkty w otworach okien
    holes.filter(h => h[2] > .3).forEach(h => {
      rect([x0 + ux * h[0], h[2], z0 + uz * h[0]], [ux * (h[1] - h[0]), 0, uz * (h[1] - h[0])], [0, h[3] - h[2], 0], .1, '#7fb2e6', nin, 2, null, outer);
      rect([x0 + ux * h[0] - outer[0] * .02, h[2] - .04, z0 + uz * h[0] - outer[1] * .02], [ux * (h[1] - h[0]), 0, uz * (h[1] - h[0])], [-outer[0] * .2, 0, -outer[1] * .2], 1.6, '#f4f1ea', [0, 1, 0], 2, null, outer);
    });
  } else {
    const nx = -uz, nz = ux;
    rect([x0 + nx * T / 2, 0, z0 + nz * T / 2], [lx, 0, lz], [0, H, 0], 1, col, [nx, 0, nz], 1, fc);
    rect([x0 - nx * T / 2, 0, z0 - nz * T / 2], [lx, 0, lz], [0, H, 0], 1, col, [-nx, 0, -nz], 1, fc);
    rect([x0 - nx * T / 2, H, z0 - nz * T / 2], [lx, 0, lz], [nx * T, 0, nz * T], 2.2, '#cfc9bf', [0, 1, 0], 3, (x, y, z, s) => hole(s * len, H - .01) ? null : hexc('#cfc9bf'));
  }
}
function floor(x0, z0, x1, z1, fc) {
  rect([x0, 0, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], .9, '#000000', [0, 1, 0], 0, (x, y, z) => {
    const c = fc(x, z), e = Math.min(x - x0, x1 - x, z - z0, z1 - z), ao = .72 + .28 * Math.min(1, e / .35);
    return [c[0] * ao, c[1] * ao, c[2] * ao];
  });
}
const tone = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
const OAK = hexc('#b98b5f'), OAK2 = hexc('#c7a27a'), TILE = hexc('#d7dbe0');
const plank = (base, w) => (x, z) => { const i = Math.floor(z / w), f = z / w - i, sx = Math.floor(x / 1.4 + (i % 3) * .37); const k = .9 + .16 * ((Math.sin(i * 12.9898 + sx * 78.233) * 43758.5453) % 1 + 1) % 1; return tone(base, f < .05 ? k * .72 : k); };

// podłogi
floor(0, 0, 6.21, 8, plank(OAK, .19));
floor(6.33, 0, 11, 4.41, plank(OAK2, .19));
floor(6.33, 4.53, 8.81, 8, plank(OAK, .19));
floor(8.93, 4.53, 11, 8, (x, z) => { const fx = (x / .3) % 1, fz = (z / .3) % 1; return (fx < .05 || fz < .05) ? tone(TILE, .78) : TILE; });
// ściany zewnętrzne (okna i drzwi wejściowe)
wall(0, 0, 11, 0, [[.9, 2.9, .85, 2.3], [3.5, 5.5, .85, 2.3], [7.4, 9.9, .85, 2.3]], [0, -1]);
wall(0, 8, 11, 8, [[1.2, 3.4, .85, 2.3], [7.1, 8.0, 0, 2.08]], [0, 1]);
wall(0, 0, 0, 8, [[1.6, 3.4, .85, 2.3], [5.9, 7.4, 1.15, 2.05]], [-1, 0]);
wall(11, 0, 11, 8, [[1.1, 3.3, .85, 2.3], [6.2, 7.0, 1.45, 2.1]], [1, 0]);
// ściany działowe z przejściami
wall(6.27, 0, 6.27, 8, [[5.9, 6.8, 0, 2.08]], null);
wall(6.27, 4.47, 11, 4.47, [[.85, 1.7, 0, 2.08]], null);
wall(8.87, 4.47, 8.87, 8, [[.55, 1.35, 0, 2.08]], null);

// SALON: dywan, sofa narożna, fotel, stolik, szafka RTV + TV, regał, roślina, lampa
rect([1.1, .012, .9], [3.8, 0, 0], [0, 0, 2.7], 1.1, '#cbbba6', [0, 1, 0], 2, (x, y, z, s, t, b) => (s < .03 || s > .97 || t < .04 || t > .96) ? tone(b, .82) : b);
const SOFA = '#6d7189', CUSH = '#8a8ea6';
box(1.2, 0, .45, 4.5, .44, 1.4, SOFA); box(1.2, .44, .45, 4.5, .92, .7, SOFA); box(1.2, .44, .45, 1.45, .66, 1.4, SOFA); box(4.25, .44, .45, 4.5, .66, 1.4, SOFA);
box(1.2, 0, 1.4, 2.15, .44, 2.6, SOFA); box(1.2, .44, 1.4, 1.45, .66, 2.6, SOFA);
[1.95, 2.85, 3.75].forEach(x => blob(x, .62, .82, .38, .2, .14, CUSH, 1.4));
blob(1.7, .58, 2.15, .3, .14, .3, '#d3145d', 1.4);
box(4.9, 0, 2.3, 5.65, .42, 3.05, '#4b4f64'); box(4.9, .42, 2.85, 5.65, .85, 3.05, '#4b4f64');
cyl(3.0, 2.25, .5, .36, .4, '#5e412b', 1.6); cyl(3.0, 2.25, .05, 0, .36, '#1c1c22', 2, 2, false);
blob(3.1, .46, 2.15, .12, .06, .09, '#f0ede6', 1.6);
box(.05, 0, 1.4, .45, .5, 3.6, '#ded8cd'); box(.05, 1.0, 1.85, .08, 1.68, 3.15, '#15151b', 1.4);
box(.08, 0, .25, .45, 2.1, 1.1, '#c8b79f'); [.45, .9, 1.35, 1.8].forEach(y => box(.08, y, .25, .45, y + .03, 1.1, '#a68c6a', 1.6));
[[.15, .5, .4, '#d3145d'], [.15, .95, .6, '#0993fb'], [.15, 1.4, .5, '#832483']].forEach(([x, y, z, c]) => box(x, y + .03, z, x + .22, y + .3, z + .14, c, 1.5));
cyl(5.75, .55, .2, 0, .4, '#b6643f', 1.6); blob(5.75, .95, .55, .42, .45, .42, '#4c8a57', 1.3, 2, u => tone(hexc('#4c8a57'), .8 + .35 * (u * .5 + .5))); blob(5.7, 1.4, .5, .28, .3, .28, '#5c9c63', 1.3);
cyl(4.75, .7, .015, 0, 1.55, '#1c1c22', 3, 2, false); blob(4.75, 1.6, .7, .2, .14, .2, '#ffd58a', 1.6, 5);
// KUCHNIA: zabudowa w L, wyspa, lodówka, szafki górne, jadalnia, lampy wiszące
const FRONT = '#2c3240', TOP = '#e9e3d8';
box(0, 0, 5.4, .62, .88, 7.92, FRONT); box(0, .88, 5.38, .64, .93, 7.92, TOP);
box(.62, 0, 7.3, 2.6, .88, 7.92, FRONT); box(.62, .88, 7.28, 2.62, .93, 7.92, TOP);
box(0, 1.55, 5.4, .36, 2.25, 5.85, FRONT); box(.62, 1.55, 7.56, 2.6, 2.25, 7.92, FRONT);
box(2.65, 0, 7.25, 3.4, 2.05, 7.92, '#c6cbd1');
box(1.6, 0, 5.6, 3.6, .9, 6.5, FRONT); box(1.55, .9, 5.55, 3.65, .95, 6.55, TOP);
[1.95, 2.6, 3.25].forEach(x => { cyl(x, 5.25, .19, .7, .74, '#1c1c22', 1.6); cyl(x, 5.25, .03, 0, .7, '#1c1c22', 3, 2, false); });
[2.1, 3.1].forEach(x => { blob(x, 1.95, 6.05, .16, .12, .16, '#ffd58a', 1.6, 5); cyl(x, 6.05, .008, 2.07, H, '#1c1c22', 4, 2, false); });
box(4.1, .73, 4.0, 5.7, .78, 5.0, '#9a7350'); [[4.15, 4.05], [5.65, 4.05], [4.15, 4.95], [5.65, 4.95]].forEach(([x, z]) => box(x - .03, 0, z - .03, x + .03, .73, z + .03, '#1c1c22', 3));
[[4.5, 3.6, 1], [5.3, 3.6, 1], [4.5, 5.4, -1], [5.3, 5.4, -1]].forEach(([x, z, d]) => { box(x - .21, .42, z - .21, x + .21, .47, z + .21, '#d3145d', 1.5); const bz = d > 0 ? z - .21 : z + .17; box(x - .21, .47, bz, x + .21, .92, bz + .04, '#d3145d', 1.5); });
blob(4.9, 1.85, 4.5, .26, .1, .26, '#ffd58a', 1.6, 5); cyl(4.9, 4.5, .008, 1.95, H, '#1c1c22', 4, 2, false);
// PRZEDPOKÓJ: szafa, ławka, lustro, wycieraczka
box(6.4, 0, 4.6, 8.75, 2.3, 5.2, '#d2cabd'); [7.2, 7.98].forEach(x => box(x, .05, 5.2, x + .02, 2.25, 5.22, '#9b9184', 2));
box(8.2, 0, 7.0, 8.78, .45, 7.9, '#8a6a4d'); box(8.8, .9, 6.0, 8.83, 2.0, 6.7, '#a9c3d9', 1.6);
rect([7.05, .012, 7.2], [1.0, 0, 0], [0, 0, .6], 1.3, '#4a4458', [0, 1, 0], 2);
// SYPIALNIA: łóżko, szafki nocne, lampki, szafa, biurko, krzesło
box(7.4, 0, .25, 9.6, .35, 2.45, '#8a6a4d'); box(7.35, .35, .2, 9.65, 1.15, .32, '#8a6a4d');
box(7.45, .35, .35, 9.55, .55, 2.4, '#ece8ef'); rect([7.45, .56, 1.55], [2.1, 0, 0], [0, 0, .85], 1.6, '#832483', [0, 1, 0], 2);
blob(7.95, .66, .7, .4, .1, .2, '#f7f6f8', 1.5); blob(9.05, .66, .7, .4, .1, .2, '#f7f6f8', 1.5);
[[6.85, 7.3], [9.7, 10.15]].forEach(([a, b]) => { box(a, 0, .25, b, .5, .7, '#d8d0c3'); blob((a + b) / 2, .72, .45, .12, .1, .12, '#ffd58a', 1.6, 5); });
box(10.3, 0, 2.6, 10.95, 2.2, 4.35, '#dcd5c9'); box(10.28, .05, 3.47, 10.3, 2.15, 3.49, '#9b9184', 2);
box(6.45, .72, 3.6, 7.85, .76, 4.3, '#efe9df'); box(6.5, 0, 3.65, 6.55, .72, 4.25, '#d8d0c3'); box(7.75, 0, 3.65, 7.8, .72, 4.25, '#d8d0c3');
box(6.95, .44, 2.95, 7.4, .49, 3.4, '#0993fb', 1.5); box(6.95, .49, 2.95, 7.4, .9, 2.99, '#0993fb', 1.5);
rect([7.6, .012, 2.6], [1.6, 0, 0], [0, 0, 1.2], 1.2, '#b9b2c6', [0, 1, 0], 2);
// ŁAZIENKA: wanna, umywalka z szafką, lustro, WC, prysznic (szkło)
box(9.0, 0, 7.15, 10.95, .58, 7.92, '#f1f3f5', 1.4, 2, (x, y, z, s, t, b) => (y > .57 && x > 9.12 && x < 10.83 && z > 7.25 && z < 7.82) ? tone(b, .82) : b);
box(10.45, 0, 4.6, 10.95, .55, 5.6, '#7a5a40'); box(10.42, .55, 4.58, 10.97, .6, 5.62, '#f1f3f5'); box(10.93, 1.0, 4.7, 10.96, 1.85, 5.5, '#a9c3d9', 1.6);
box(9.15, 0, 4.62, 9.55, .42, 5.1, '#f1f3f5'); box(9.15, .42, 4.58, 9.55, .8, 4.68, '#f1f3f5');
rect([9.0, 0, 6.2], [1.1, 0, 0], [0, 2.05, 0], .12, '#a9d0f0', [0, 0, 1], 2);

/* dane do shaderów */
const N = P.length / 3;
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
geo.setAttribute('aCol', new THREE.Float32BufferAttribute(C, 3));
geo.setAttribute('aN', new THREE.Float32BufferAttribute(NN, 3));
geo.setAttribute('aS', new THREE.Float32BufferAttribute(S, 4));
/* B: normalne (poświata na krawędziach jak w hologramie) i adres punktu w teksturze symulacji */
const SIM_S = Math.ceil(Math.sqrt(P.length / 3));
if (HOLO) {
  geo.setAttribute('aNrm', new THREE.Float32BufferAttribute(NR, 3));
  const uv = new Float32Array(P.length / 3 * 2); for (let i = 0; i < P.length / 3; i++) { uv[i * 2] = (i % SIM_S + .5) / SIM_S; uv[i * 2 + 1] = (Math.floor(i / SIM_S) + .5) / SIM_S; }
  geo.setAttribute('aUv', new THREE.BufferAttribute(uv, 2));
}
const MAXR = [0, 0, 0, 0, 0], DS = [[], [], [], [], []];
for (let i = 0; i < N; i++) { const k = S[i * 4], d = S[i * 4 + 1]; DS[k].push(d); if (d > MAXR[k]) MAXR[k] = d; }
const SORT = DS.map(a => Float32Array.from(a).sort());

/* ───────── render ───────── */
const cv = document.createElement('canvas'); cv.className = 'altcv'; stage.appendChild(cv);
let R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: true, powerPreference: 'high-performance' }); } catch (e) { throw e; }
const dpr = Math.min(devicePixelRatio || 1, MOB ? 2 : 1.75); R.setPixelRatio(dpr); R.setClearColor(0x000000, 0);
const scene = new THREE.Scene(), FOV = MOB ? 52 : 40, cam = new THREE.PerspectiveCamera(FOV, 1, .05, 120);
const TR = 24;
const U = {
  uRev: { value: [0, 0, 0, 0, 0] }, uT: { value: 0 }, uF: { value: 1 }, uW: { value: HOLO ? (MOB ? .056 : .036) : (MOB ? .072 : .046) }, uMaxPx: { value: 14 },
  uPlan: { value: 0 }, uDust: { value: 0 }, uHolo: { value: HOLO ? 1 : 0 }, uRise: { value: RISE ? 0 : 9 }, tOff: { value: null }, tVel: { value: null }, uSim: { value: 0 }, uGain: { value: 1 }, uFogN: { value: 8 }, uFogF: { value: 30 }, uDrop: { value: RISE ? 0 : 9 }, uCam: { value: new THREE.Vector3() },
  uTO: { value: Array.from({ length: TR }, () => new THREE.Vector4(0, 0, 0, -99)) }, uTD: { value: Array.from({ length: TR }, () => new THREE.Vector3(0, 0, -1)) },
};
const mat = new THREE.ShaderMaterial({
  uniforms: U,
  vertexShader: `
attribute vec3 aCol; attribute vec3 aN; attribute vec4 aS;
uniform sampler2D tOff, tVel; uniform float uSim, uFogN, uFogF;
attribute vec2 aUv; attribute vec3 aNrm;
varying float vSpd;
uniform float uRev[5]; uniform float uT, uF, uW, uMaxPx, uPlan, uDust, uHolo, uRise, uDrop; uniform vec3 uCam;
uniform vec4 uTO[${TR}]; uniform vec3 uTD[${TR}];
varying vec3 vC; varying float vA; varying float vPx;
vec3 brand(float x){ vec3 a=vec3(.827,.078,.365), b=vec3(.514,.141,.514), c=vec3(.035,.576,.984); return x<.5?mix(a,b,x*2.):mix(b,c,x*2.-1.); }
float h1(float x){ return fract(sin(x*91.345)*47453.5453); }
void main(){
  vec3 p=position; int sc=int(aS.x+.5); float d=aS.y, r=aS.z, kind=aS.w;
  float rev=uRev[0]; if(sc==1) rev=uRev[1]; else if(sc==2) rev=uRev[2]; else if(sc==3) rev=uRev[3]; else if(sc==4) rev=uRev[4];
  float e=rev-d, vis=step(0.,e), fr=vis*(1.-smoothstep(0.,.75,e));
  /* punkt „wpada” na miejsce z lekkim opóźnieniem za czołem fali */
  p.y+=fr*fr*(.06+.1*r);
  /* C: ściany rosną z linii rzutu, meble spadają na miejsce (każdy punkt z małym opóźnieniem) */
  float drop=1.;
  if(uRise<8.){
    float del=r*.18+(position.x+5.5)/11.*.32+(position.z+4.)/8.*.1;
    if((kind>.5&&kind<1.5)||(kind>2.5&&kind<3.5)){ float k=clamp((uRise-del)/.5,0.,1.); k=1.-pow(1.-k,3.); p.y*=k; }
    if(kind>1.5&&kind<2.5||kind>4.5){ float k=clamp((uDrop-del*1.4)/.45,0.,1.); drop=k; k=1.-pow(1.-k,4.); p.y+=(1.-k)*(3.5+r*2.5); }
  }
  /* domek dla lalek: ściana zewnętrzna między kamerą a wnętrzem znika */
  float cut=1.; if(dot(aN,aN)>.1){ cut=1.-smoothstep(-.3,1.1,dot(aN,uCam-p)); }
  /* pył pod kursorem: ślad z ostatniej sekundy-dwóch, każdy punkt wraca w swoim tempie */
  /* B: przesunięcie i prędkość z symulacji fizyki (GPU) */
  float spd=0.;
  if(uSim>.5){ p+=texture2D(tOff,aUv).xyz; spd=length(texture2D(tVel,aUv).xyz); }
  vSpd=spd;
  vec3 off=vec3(0.); float best=0.;
  if(uDust>0.){
    for(int i=0;i<${TR};i++){
      vec4 o=uTO[i]; float age=uT-o.w, life=1.1+1.5*r; if(age<0.||age>life) continue;
      vec3 w=p-o.xyz, dd=uTD[i]; float t=dot(w,dd); if(t<0.) continue;
      vec3 v=w-dd*t; float l=length(v), RR=.38+.34*h1(r*7.1); if(l>RR) continue;
      float u=1.-l/RR, k=u*u*(3.-2.*u)*(1.-smoothstep(0.,life,age))*smoothstep(-.02,.12,age);
      if(k>best){ best=k; off=normalize(v+vec3(1e-4))*.55+vec3(h1(r*3.1)-.5,h1(r*5.3)-.25,h1(r*9.7)-.5)*1.25; }
    }
  }
  best*=uDust; p+=off*best*.42;
  vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv;
  float px=uW*(1.+fr*1.5)*(1.+best*.5)*(1.+min(spd,3.)*.12)*uF/max(.05,-mv.z);
  gl_PointSize=clamp(px,1.,uMaxPx); vPx=gl_PointSize;
  vec3 c=aCol;
  /* rzut: wszystko przygasa, korony ścian robią się białe jak linie planu */
  float pk=kind<.5?.42:(kind<1.5?.3:(kind<2.5?.22:(kind<3.5?-1.:.6)));
  vec3 pc=pk<0.?vec3(1.):c*pk; c=mix(c,pc,uPlan);
  c=mix(c,brand(aS.x/4.),fr*.85)+fr*fr*.25;
  c=mix(c,brand(r)*1.15,best*.65);
  if(uHolo>.5){
    float lu=dot(aCol,vec3(.3,.59,.11)); vec3 g=brand(clamp((position.x+5.5)/11.*.75+(position.z+4.)/8.*.25,0.,1.));
    float band=exp(-pow((p.y-mod(uT*.9,4.2)+.6)*5.,2.));
    /* krawędzie widziane z boku świecą mocniej (fresnel), dalekie punkty gasną (mgła), każdy lekko migocze */
    float fres=1.; if(uSim>.5){ vec3 vd=normalize(uCam-p); fres=1.-abs(dot(normalize(aNrm),vd)); fres=.78+.85*fres*fres; }
    float fog=1.-.62*smoothstep(uFogN,uFogF,-mv.z);
    float tw=.82+.18*sin(uT*(1.7+3.1*r)+r*61.);
    c=mix(g*(.35+1.05*lu+(kind<.5?.18:0.))*fres,vec3(1.),pk<0.?uPlan:0.)*(1.+band*.9)*fog*tw+fr*g*.35+best*g*.6;
    float hot=clamp(spd*.45,0.,1.); c=mix(c,mix(g,vec3(1.),.22)*1.05,hot*.55)*(1.-.3*hot); // rozbite drobinki lekko jaśniejsze, bez białego prześwietlenia
  }
  vC=c; vA=vis*cut*drop;
  if(vA<.004) gl_Position=vec4(2.,2.,2.,1.);
}`,
  fragmentShader: `
varying vec3 vC; varying float vA; varying float vPx; varying float vSpd;
float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
uniform float uHolo, uGain;
void main(){ vec2 q=gl_PointCoord-.5;
  if(uHolo>.5){ float rr=length(q); if(rr>.5) discard; float a=pow(1.-smoothstep(0.,.5,rr),1.6); gl_FragColor=vec4(vC*a*vA*.95*uGain,1.); return; }
  if(vPx>3.5&&dot(q,q)>.25) discard; if(vA<.999&&hash(gl_FragCoord.xy)>vA) discard; gl_FragColor=vec4(vC,1.); }`,
});
if (HOLO) { mat.transparent = true; mat.depthWrite = false; mat.blending = THREE.AdditiveBlending; }
const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);

/* ───────── B: fizyka cząsteczek na GPU + poświata (bloom) ─────────
   Każdy punkt ma sprężynę do swojego miejsca (sztywność i tłumienie różne dla każdego), kursor odpycha go od promienia
   i ciągnie w kierunku ruchu myszy, a energia zamienia się w wir (pole curl – bez „zlewów”). Wraca z lekkim przestrzeleniem. */
const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quadGeo = new THREE.PlaneGeometry(2, 2);
const QV = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const quad = m => { const sc = new THREE.Scene(); sc.add(new THREE.Mesh(quadGeo, m)); return sc; };
const canFloat = HOLO && !!R.extensions.get('EXT_color_buffer_float');
let SIM = null, BLOOM = null;
if (canFloat) {
  const NP = P.length / 3, SS = SIM_S, rest = new Float32Array(SS * SS * 4);
  for (let i = 0; i < NP; i++) { rest[i * 4] = P[i * 3]; rest[i * 4 + 1] = P[i * 3 + 1]; rest[i * 4 + 2] = P[i * 3 + 2]; rest[i * 4 + 3] = S[i * 4 + 2]; }
  const tRest = new THREE.DataTexture(rest, SS, SS, THREE.RGBAFormat, THREE.FloatType); tRest.needsUpdate = true;
  const mk = () => new THREE.WebGLRenderTarget(SS, SS, { type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false, stencilBuffer: false });
  const off = [mk(), mk()], vel = [mk(), mk()];
  const CURL = `
vec3 cA(vec3 p,float t){
  return vec3(sin(1.5*p.x+t)*-1.6*sin(1.6*p.y) - 1.9*cos(1.9*p.z+t)*cos(1.1*p.x),
              sin(1.7*p.y+t)*-1.3*sin(1.3*p.z) - 1.5*cos(1.5*p.x+t)*cos(1.6*p.y),
              sin(1.9*p.z+t)*-1.1*sin(1.1*p.x) - 1.7*cos(1.7*p.y+t)*cos(1.3*p.z)); }
vec3 curl(vec3 p,float t){ return cA(p,t)+.5*cA(p*2.3+7.,t*1.3); }`;
  const SU = { tRest: { value: tRest }, tOff: { value: null }, tVel: { value: null }, uDt: { value: 0 }, uT: { value: 0 }, uIn: { value: 0 },
    uRO: { value: new THREE.Vector3() }, uRD: { value: new THREE.Vector3(0, 0, -1) }, uRV: { value: new THREE.Vector3() }, uWind: { value: 0 }, uRad: { value: .6 } };
  const velM = new THREE.ShaderMaterial({ uniforms: SU, vertexShader: QV, fragmentShader: `
precision highp float; varying vec2 vUv;
uniform sampler2D tRest,tOff,tVel; uniform float uDt,uT,uIn,uWind,uRad; uniform vec3 uRO,uRD,uRV;${CURL}
void main(){
  vec4 R0=texture2D(tRest,vUv); float r=R0.w; vec3 o=texture2D(tOff,vUv).xyz, v=texture2D(tVel,vUv).xyz, p=R0.xyz+o;
  vec3 F=-o*(9.*(.45+1.1*r));                                   // sprężyna do miejsca
  if(uIn>.001){ vec3 w=p-uRO; float t=dot(w,uRD);
    if(t>0.){ vec3 rad=w-uRD*t; float l=length(rad), RR=uRad*(.8+.4*fract(r*13.7));
      if(l<RR){ float u=1.-l/RR, f=u*u*(3.-2.*u)*uIn;
        F+=normalize(rad+vec3(1e-4,0.,0.))*f*(30.+22.*r)+uRV*f*(4.5+3.*r)+vec3(0.,f*(3.+5.*fract(r*7.3)),0.); } } }
  vec3 cu=curl(p*.85,uT*.35);
  F+=cu*(.05+uWind*.35);                                         // delikatny oddech + wiatr od przewijania
  v+=F*uDt;
  /* wir: kierunek ruchu skręca wzdłuż pola curl, prędkość się nie zwiększa (bez niekontrolowanej energii) */
  float sv=length(v); if(sv>1e-4){ vec3 cd=normalize(cu+vec3(1e-4)); v=mix(v,cd*sv,clamp(uDt*(1.6+2.*r),0.,1.)); }
  v*=exp(-(2.2+2.4*r)*uDt);
  gl_FragColor=vec4(v,1.);
}` });
  const posM = new THREE.ShaderMaterial({ uniforms: SU, vertexShader: QV, fragmentShader: `
precision highp float; varying vec2 vUv; uniform sampler2D tOff,tVel; uniform float uDt;
void main(){ vec3 o=texture2D(tOff,vUv).xyz+texture2D(tVel,vUv).xyz*uDt; float l=length(o); if(l>3.) o*=3./l; gl_FragColor=vec4(o,1.); }` });
  const velS = quad(velM), posS = quad(posM);
  let ci = 0;
  [off[0], off[1], vel[0], vel[1]].forEach(rt => { R.setRenderTarget(rt); R.setClearColor(0, 0); R.clear(); }); R.setRenderTarget(null);
  SIM = {
    SU, step(dt, o0, d0, o1, d1) {
      /* mysz między klatkami: promień kursora przechodzi płynnie przez pośrednie położenia (do 8 kroków),
         więc szybki ruch rozbija drobinki ciągłym śladem, a nie dziurami co klatkę */
      const n = Math.max(dt > .02 ? 2 : 1, Math.min(8, Math.ceil(d0.distanceTo(d1) / .006))), h = dt / n; SU.uDt.value = h;
      for (let k = 0; k < n; k++) {
        const q = (k + 1) / n; SU.uRO.value.lerpVectors(o0, o1, q); SU.uRD.value.lerpVectors(d0, d1, q).normalize();
        SU.tOff.value = off[ci].texture; SU.tVel.value = vel[ci].texture; R.setRenderTarget(vel[1 - ci]); R.render(velS, quadCam);
        SU.tVel.value = vel[1 - ci].texture; R.setRenderTarget(off[1 - ci]); R.render(posS, quadCam);
        ci = 1 - ci;
      }
      R.setRenderTarget(null); U.tOff.value = off[ci].texture; U.tVel.value = vel[ci].texture;
    }
  };
  U.uSim.value = 1;
  /* poświata: scena w HDR → jasne części w 1/3 i 1/7 rozdzielczości → rozmycie → złożenie z łagodnym tone-mappingiem */
  const hdr = (w, h, d) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: d, stencilBuffer: false });
  const main = hdr(4, 4, true), L = [[hdr(4, 4), hdr(4, 4)], [hdr(4, 4), hdr(4, 4)]];
  const BU = { tSrc: { value: null }, uDir: { value: new THREE.Vector2() }, uThr: { value: 0 } };
  const brightM = new THREE.ShaderMaterial({ uniforms: BU, vertexShader: QV, fragmentShader: `varying vec2 vUv; uniform sampler2D tSrc; uniform float uThr;
    void main(){ vec3 c=texture2D(tSrc,vUv).rgb; float m=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(uThr,uThr+.35,m),1.); }` });
  const blurM = new THREE.ShaderMaterial({ uniforms: BU, vertexShader: QV, fragmentShader: `varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uDir;
    void main(){ vec3 c=texture2D(tSrc,vUv).rgb*.227; c+=(texture2D(tSrc,vUv+uDir*1.38).rgb+texture2D(tSrc,vUv-uDir*1.38).rgb)*.316; c+=(texture2D(tSrc,vUv+uDir*3.23).rgb+texture2D(tSrc,vUv-uDir*3.23).rgb)*.07; gl_FragColor=vec4(c,1.); }` });
  const CU = { tS: { value: main.texture }, tB1: { value: L[0][0].texture }, tB2: { value: L[1][0].texture }, uK: { value: 1 } };
  const compM = new THREE.ShaderMaterial({ uniforms: CU, vertexShader: QV, transparent: true, blending: THREE.NoBlending, fragmentShader: `varying vec2 vUv; uniform sampler2D tS,tB1,tB2; uniform float uK;
    void main(){ vec3 c=texture2D(tS,vUv).rgb+texture2D(tB1,vUv).rgb*.75*uK+texture2D(tB2,vUv).rgb*.9*uK;
      c=1.-exp(-c*1.45); float a=clamp(max(c.r,max(c.g,c.b))*1.05,0.,1.); gl_FragColor=vec4(c,a); }` });
  const brS = quad(brightM), blS = quad(blurM), coS = quad(compM);
  BLOOM = {
    CU, size(w, h) { main.setSize(w, h); L[0].forEach(t => t.setSize(Math.max(1, w / 3 | 0), Math.max(1, h / 3 | 0))); L[1].forEach(t => t.setSize(Math.max(1, w / 7 | 0), Math.max(1, h / 7 | 0))); },
    render() {
      R.setRenderTarget(main); R.setClearColor(0, 0); R.clear(); R.render(scene, cam);
      let src = main.texture;
      L.forEach((lv, i) => {
        const w = lv[0].width, h = lv[0].height;
        BU.tSrc.value = src; BU.uThr.value = i ? 0 : .22; R.setRenderTarget(lv[0]); R.render(brS, quadCam);
        for (let k = 0; k < 2; k++) {
          BU.tSrc.value = lv[0].texture; BU.uDir.value.set(1 / w * (1 + k), 0); R.setRenderTarget(lv[1]); R.render(blS, quadCam);
          BU.tSrc.value = lv[1].texture; BU.uDir.value.set(0, 1 / h * (1 + k)); R.setRenderTarget(lv[0]); R.render(blS, quadCam);
        }
        src = lv[0].texture;
      });
      R.setRenderTarget(null); R.setClearColor(0, 0); R.clear(); R.render(coS, quadCam);
    }
  };
}

/* B: drobinki kurzu unoszące się wokół modelu (miękkie, rozmyte, bardzo powolne) */
if (HOLO) {
  const n = MOB ? 500 : 1400, a = new Float32Array(n * 3), rr = new Float32Array(n);
  for (let i = 0; i < n; i++) { a[i * 3] = (Math.random() - .5) * 18; a[i * 3 + 1] = Math.random() * 5.3; a[i * 3 + 2] = (Math.random() - .5) * 14; rr[i] = Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('aR', new THREE.BufferAttribute(rr, 1));
  const m = new THREE.ShaderMaterial({ uniforms: { uT: U.uT, uF: U.uF }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uT,uF; varying float vA; varying vec3 vC;
      vec3 brand(float x){ vec3 a=vec3(.827,.078,.365), b=vec3(.514,.141,.514), c=vec3(.035,.576,.984); return x<.5?mix(a,b,x*2.):mix(b,c,x*2.-1.); }
      attribute float aR;
      void main(){ float r=aR; vec3 p=position+vec3(sin(uT*.13+r*40.)*.6, 0., cos(uT*.11+r*23.)*.6);
        p.y=mod(position.y+uT*(.05+.09*r),5.3)-.3;
        vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((.05+.09*r)*uF/max(.1,-mv.z),1.,40.); vA=smoothstep(-.3,.4,p.y)*(1.-smoothstep(4.,5.,p.y))*(.25+.45*fract(r*7.1))*(.6+.4*sin(uT*(.8+r)+r*30.)); vC=brand(fract(r*3.3)); }`,
    fragmentShader: `varying float vA; varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor=vec4(vC*pow(1.-d*2.,2.)*vA*.5,1.); }` });
  const motes = new THREE.Points(g, m); motes.frustumCulled = false; scene.add(motes);
}

/* podłoga studia: delikatna siatka z kropek, gaśnie z odległością */
{
  const g = [], c = [];
  for (let a = -16; a <= 16; a += 1) for (let b = -16; b <= 16; b += .1) {
    [[a, b], [b, a]].forEach(([x, z]) => { const rr = Math.hypot(x, z * 1.2); if (rr > 16) return; const f = Math.max(0, 1 - rr / 16); const inside = Math.abs(x) < 5.6 && Math.abs(z) < 4.1; if (inside) return; g.push(x, -.005, z); c.push(.18 * f + .02, .18 * f + .02, .26 * f + .03); });
  }
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(g, 3)); gg.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  const gm = new THREE.PointsMaterial({ size: MOB ? 2.2 : 1.6, sizeAttenuation: false, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const gp = new THREE.Points(gg, gm); gp.renderOrder = -1; scene.add(gp);
}

/* statyw z kamerą Matterport + fala skanu na podłodze + wiązka */
const trip = new THREE.Group(); scene.add(trip);
/* kamera 3D na statywie (R14d): zaokrąglony korpus z 3 obiektywami z przodu, kopułka lidaru na górze, płytka montażowa,
   statyw z kolumną, trzema zwężanymi nogami, zastrzałami i stopkami. Krawędzie świecą jak hologram; głowica obraca się skokami
   co 60° i przy każdym postoju „robi zdjęcie” (błysk obiektywów) – tak pracuje prawdziwy skaner. */
const TM_ = [];
const mm = (o) => { const m = new THREE.MeshBasicMaterial(Object.assign({ transparent: true }, o)); m.userData.op = o.opacity ?? 1; TM_.push(m); return m; };
const lm = (c, op) => { const m = new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: op }); m.userData.op = op; TM_.push(m); return m; };
/* materiał „hologram”: ciemny środek, świecąca obwódka zależna od kąta patrzenia + delikatne linie skanowania */
const rim = (base, glow, k = 1) => { const m = new THREE.ShaderMaterial({ transparent: true, uniforms: { uOp: { value: 1 }, uB: { value: new THREE.Color(base) }, uG: { value: new THREE.Color(glow) }, uK: { value: k } },
  vertexShader: 'varying vec3 vN, vV; varying float vY; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); vY=(modelMatrix*vec4(position,1.)).y; gl_Position=projectionMatrix*mv; }',
  fragmentShader: 'uniform float uOp,uK; uniform vec3 uB,uG; varying vec3 vN, vV; varying float vY; void main(){ float f=pow(1.-abs(dot(normalize(vN),vV)),2.4); float ln=smoothstep(.35,.5,abs(fract(vY*90.)-.5))*.18; gl_FragColor=vec4(uB+uG*(f*1.9+ln)*uK, uOp*(.9+f*.1)); }' });
  m.userData.op = 1; m.userData.rim = 1; TM_.push(m); return m; };
const bodyM = rim(0x0f0e22, 0xb07bff), edgeM = lm(0xe6e2ff, .5), legM = rim(0x15142c, 0x8f8cff, .8), legE = lm(0xb9b6e8, .35);
const glassM = mm({ color: 0x0b1a33, opacity: 1 }), lensR = mm({ color: 0x0993fb, opacity: 1 }), ledM = mm({ color: 0xd3145d, opacity: 1 }), flashM = mm({ color: 0xffffff, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const withEdges = (geo, m, e, th = 28) => { const g = new THREE.Group(); g.add(new THREE.Mesh(geo, m)); g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, th), e)); return g; };
// statyw
const TRIP_H = 1.02;
trip.add(withEdges(new THREE.CylinderGeometry(.018, .022, .5, 12), legM, legE).translateY(TRIP_H - .25));           // kolumna
trip.add(withEdges(new THREE.CylinderGeometry(.045, .05, .05, 20), legM, legE).translateY(TRIP_H - .47));         // głowica nóg
[0, 1, 2].forEach(i => {
  const a = i * 2.094 + .5, fx = Math.cos(a) * .46, fz = Math.sin(a) * .46, hy = TRIP_H - .47;
  const v0 = new THREE.Vector3(Math.cos(a) * .04, hy, Math.sin(a) * .04), v1 = new THREE.Vector3(fx, 0.02, fz), len = v0.distanceTo(v1);
  const leg = withEdges(new THREE.CylinderGeometry(.016, .009, len, 8), legM, legE, 40);
  leg.position.copy(v0).add(v1).multiplyScalar(.5); leg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v1.clone().sub(v0).normalize()); trip.add(leg);
  const ft = new THREE.Mesh(new THREE.SphereGeometry(.022, 10, 8), legM); ft.position.copy(v1); trip.add(ft);
  const b0 = new THREE.Vector3(0, TRIP_H - .72, 0), b1 = v0.clone().lerp(v1, .42), bl = b0.distanceTo(b1);      // zastrzał
  const br = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, bl, 6), legM); br.position.copy(b0).add(b1).multiplyScalar(.5); br.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b1.clone().sub(b0).normalize()); trip.add(br);
});
// głowica (obraca się)
const head = new THREE.Group(); head.position.y = TRIP_H; trip.add(head);
head.add(withEdges(new THREE.CylinderGeometry(.06, .06, .018, 24), legM, legE).translateY(.009));               // płytka
const prof = []; const BH = .27, BR = .085;
for (let i = 0; i <= 16; i++) { const k = i / 16, lo = Math.min(1, k * 7), hi = Math.min(1, (1 - k) * 6), rd = Math.sqrt(1 - (1 - lo) ** 2) * Math.sqrt(1 - (1 - hi) ** 2); prof.push(new THREE.Vector2(Math.max(.012, BR * (1 - .1 * k) * (.35 + .65 * rd)), k * BH)); }
const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), bodyM); body.position.y = .02; head.add(body);
const frontG = new THREE.Group(); frontG.position.set(0, .02, 0); head.add(frontG);
[.205, .135, .065].forEach((y, i) => {                                                                          // 3 obiektywy (RGB + 2 głębia)
  const r = i === 0 ? .03 : .022, z = BR * (1 - .12 * y / BH) - .004;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .006, 8, 28), lensR); ring.position.set(0, y, z + .004); frontG.add(ring);
  const gl = new THREE.Mesh(new THREE.CircleGeometry(r, 28), glassM); gl.position.set(0, y, z + .003); frontG.add(gl);
  const fl = new THREE.Mesh(new THREE.CircleGeometry(r * 2.4, 24), flashM); fl.position.set(0, y, z + .02); frontG.add(fl);
});
const led = new THREE.Mesh(new THREE.BoxGeometry(.04, .006, .004), ledM); led.position.set(0, .245, BR * .88 + .004); frontG.add(led);
const dome = new THREE.Mesh(new THREE.SphereGeometry(.04, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), bodyM); dome.position.y = .02 + BH; head.add(dome);
const lidar = new THREE.Mesh(new THREE.TorusGeometry(.042, .004, 6, 32), lensR); lidar.rotation.x = Math.PI / 2; lidar.position.y = .02 + BH + .012; head.add(lidar);
const seamM = mm({ color: 0xe9e4ff, opacity: .9 });
[.03, .02 + BH - .03].forEach(y => { const sr = new THREE.Mesh(new THREE.TorusGeometry(BR * (1 - .1 * y / BH) * .985, .0025, 6, 48), seamM); sr.rotation.x = Math.PI / 2; sr.position.y = y; head.add(sr); });
const headM = { set opacity(v) { TM_.forEach(m => { if (m.userData.rim) m.uniforms.uOp.value = v; else m.opacity = m.userData.op * v; }); } }, lensM = {}, ink = {};
const ringM = new THREE.MeshBasicMaterial({ color: 0xd3145d, transparent: true, opacity: .7, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
const ring = new THREE.Mesh(new THREE.RingGeometry(.985, 1, 128), ringM); ring.rotation.x = -Math.PI / 2; ring.position.y = .02; scene.add(ring);
const beamG = new THREE.BufferGeometry(); beamG.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3));
const beamM = new THREE.MeshBasicMaterial({ color: 0xff3f8f, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
const beam = new THREE.Mesh(beamG, beamM); scene.add(beam);

/* wymiary na rzucie */
const dimM = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
const dv = [];
const seg = (a, b) => dv.push(new THREE.Vector3(...a), new THREE.Vector3(...b));
seg([-5.5, .02, 4.55], [5.5, .02, 4.55]); seg([-5.5, .02, 4.4], [-5.5, .02, 4.7]); seg([5.5, .02, 4.4], [5.5, .02, 4.7]);
seg([-6.05, .02, -4], [-6.05, .02, 4]); seg([-6.2, .02, -4], [-5.9, .02, -4]); seg([-6.2, .02, 4], [-5.9, .02, 4]);
const dims = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(dv), dimM); scene.add(dims);

/* etykiety HTML */
const LAB = [
  { p: [-2.4, 0, -1.2], h: 'Salon z aneksem', v: '49,6 m²' }, { p: [3.2, 0, -1.8], h: 'Sypialnia', v: '20,5 m²' },
  { p: [2.05, 0, 1.4], h: 'Przedpokój', v: '8,5 m²' }, { p: [4.45, 0, 2.6], h: 'Łazienka', v: '7,1 m²' },
  { p: [0, 0, 4.9], h: '', v: '11,00 m', dim: 1 }, { p: [-6.5, 0, 0], h: '', v: '8,00 m', dim: 1 },
].map(o => { const el = document.createElement('div'); el.className = 'dlab' + (o.dim ? ' dim' : ''); el.innerHTML = (o.h ? '<b>' + o.h + '</b>' : '') + '<span>' + o.v + '</span>'; pin.appendChild(el); return { el, v: new THREE.Vector3(...o.p) }; });
const hud = document.createElement('div'); hud.className = 'dhud'; hud.setAttribute('aria-hidden', 'true'); pin.appendChild(hud);

/* ───────── kamera: klatki kluczowe (cel, odchylenie, nachylenie, odległość ×D) ───────── */
let D = 16;
const QY = MOB ? Math.PI / 2 : 0; // na telefonie model obrócony dłuższym bokiem w pion
const KF = RISE ? [
  { s: 0, t: [0, 0, .05], yaw: QY, pit: 1.53, d: MOB ? 1.3 : 1.02 },
  { s: .07, t: [0, 0, .05], yaw: QY, pit: 1.53, d: MOB ? 1.25 : 1.02 },
  { s: .34, t: [0, .4, 0], yaw: MOB ? .95 : -.3, pit: .68, d: MOB ? .82 : 1 },
  { s: .62, t: [0, .4, 0], yaw: MOB ? 1.9 : .55, pit: .6, d: MOB ? .8 : .96 },
  { s: .8, t: [-1.2, .5, -.6], yaw: MOB ? 1.2 : .2, pit: .5, d: MOB ? .62 : .7 },
  { s: 1, t: [-2.3, 1.0, -1.3], yaw: -.18, pit: .08, abs: 3.6 },
] : [
  { s: 0, t: [-2.2, .5, -1.0], yaw: -.62, pit: .6, d: MOB ? .5 : .62 },
  { s: .34, t: [0, .4, 0], yaw: MOB ? .95 : -.3, pit: .68, d: MOB ? .82 : 1 },
  { s: .56, t: [0, .4, 0], yaw: MOB ? 1.9 : .55, pit: .6, d: MOB ? .8 : .96 },
  { s: .64, t: [0, 0, .05], yaw: QY, pit: 1.53, d: MOB ? .95 : 1.02 },
  { s: .8, t: [0, 0, .05], yaw: QY, pit: 1.53, d: MOB ? .95 : 1.02 },
  { s: 1, t: [-2.3, 1.0, -1.3], yaw: -.18, pit: .08, abs: 3.6 },
];
const sm5 = x => x * x * x * (x * (x * 6 - 15) + 10), cl = (a, b, x) => Math.max(0, Math.min(1, (x - a) / (b - a)));
const tg = new THREE.Vector3();
function camAt(s, mx, my) {
  let i = 0; while (i < KF.length - 2 && s > KF[i + 1].s) i++;
  const a = KF[i], b = KF[i + 1], k = sm5(cl(a.s, b.s, s));
  const yaw = a.yaw + (b.yaw - a.yaw) * k + mx * .22 * (1 - U.uPlan.value * .85), pit = Math.min(1.54, a.pit + (b.pit - a.pit) * k + my * .08 * (1 - U.uPlan.value));
  const d0 = a.d * D, d1 = b.abs ? b.abs : b.d * D;
  const rd = b.abs ? d0 * Math.pow(d1 / d0, k) : d0 + (d1 - d0) * k; // ostatni odcinek: zbliżenie wykładnicze (stałe tempo)
  tg.set(a.t[0] + (b.t[0] - a.t[0]) * k, a.t[1] + (b.t[1] - a.t[1]) * k, a.t[2] + (b.t[2] - a.t[2]) * k);
  cam.position.set(tg.x + Math.sin(yaw) * Math.cos(pit) * rd, tg.y + Math.sin(pit) * rd, tg.z + Math.cos(yaw) * Math.cos(pit) * rd);
  cam.lookAt(tg);
}

/* ───────── rozmiar ───────── */
let W = 1, Hh = 1;
function size() {
  W = pin.clientWidth; Hh = pin.clientHeight; R.setSize(W, Hh, false); cam.aspect = W / Hh; cam.updateProjectionMatrix();
  const vf = FOV * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * cam.aspect);
  D = 6.9 / Math.sin(Math.min(vf, hf * (MOB ? 1.12 : 1)) / 2);
  U.uF.value = Hh * dpr / 2 / Math.tan(vf / 2); U.uMaxPx.value = 16 * dpr; U.uFogN.value = D * .75; U.uFogF.value = D * 1.6;
  if (BLOOM) BLOOM.size(Math.round(W * dpr), Math.round(Hh * dpr));
}
new ResizeObserver(size).observe(pin); size();

/* ───────── wejście, mysz ───────── */
let inside = false, mx = 0, my = 0, smx = 0, smy = 0, idleX = 0;
const mouse = new THREE.Vector2(9, 9), ray = new THREE.Raycaster();
if (HOVER && !RM) {
  pin.addEventListener('pointermove', e => { const r = pin.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; mouse.set(x * 2 - 1, -(y * 2 - 1)); mx = x - .5; my = y - .5; inside = true; });
  pin.addEventListener('pointerleave', () => { inside = false; });
}
let ti = 0, lastPush = -9; const lastD = new THREE.Vector3();
function pushTrail(t) {
  ray.setFromCamera(mouse, cam); const d = ray.ray.direction;
  if (t - lastPush < .045 || (d.distanceTo(lastD) < .004 && t - lastPush < .22)) return;
  lastPush = t; lastD.copy(d);
  U.uTO.value[ti].set(ray.ray.origin.x, ray.ray.origin.y, ray.ray.origin.z, t); U.uTD.value[ti].copy(d); ti = (ti + 1) % TR;
}

/* ───────── teksty etapów ───────── */
const STG = RISE ? [
  ['Rzut z wymiarami', () => '85,7 m² · 4 pomieszczenia'],
  ['Ściany rosną', () => 'z rzutu powstaje bryła'],
  ['Model 3D', () => 'widok „domku dla lalek”'],
  ['Spacer 3D', () => 'klient wchodzi do środka'],
] : [
  ['Skan kamerą Matterport', i => 'pozycja ' + (i + 1) + ' z 5 · ' + SPOTN[i]],
  ['Model 3D', () => 'widok „domku dla lalek”'],
  ['Rzut z wymiarami', () => '85,7 m² · 4 pomieszczenia'],
  ['Spacer 3D', () => 'klient wchodzi do środka'],
];
$('#ticks').innerHTML = (RISE ? [.08, .34, .82] : [.34, .58, .82]).map(g => `<b style="left:${g * 100}%"></b>`).join('');
const fin = $('#final');
fin.querySelector('h2').textContent = RISE ? 'Z rzutu do spaceru. Twoje wnętrze może być następne.' : 'To był skan. Twoje wnętrze może być następne.';
fin.querySelector('p').textContent = 'Spacer 3D, widok „domku dla lalek” i rzut z wymiarami powstają z jednego skanu kamerą Matterport.';
const fb = fin.querySelector('.btn'); fb.textContent = 'Zobacz prawdziwy spacer 3D'; fb.dataset.tour = 'qr1H7UVVqhH'; fb.dataset.name = 'Vienna House Amber Baltic';
const go = $('#scnGo'); go.dataset.tour = 'qr1H7UVVqhH'; go.dataset.name = 'Vienna House Amber Baltic';
const ah = $('#ahint span'); if (ah) ah.textContent = (RISE ? 'Przewijaj – rzut, model, spacer' : 'Przewijaj – skan, model, rzut') + (MOB ? '' : ' · ruszaj myszą');
let lastTxt = '';
function setTxt(i, sub) {
  const k = i + '|' + sub; if (k === lastTxt) return; lastTxt = k;
  $('#scnCnt').textContent = '0' + (i + 1) + ' / 04';
  $('#scnNm').innerHTML = STG[i][0] + ' <small>' + sub + '</small>';
}

/* ───────── pętla ───────── */
let sp = -1, t0 = performance.now(), last = t0, vis = true, intro = RM ? 1 : 0;
new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { rootMargin: '100px' }).observe(pin);
const pv = new THREE.Vector3();
const scrollP = () => { const r = hero.getBoundingClientRect(), span = hero.offsetHeight - innerHeight; return Math.max(0, Math.min(1, -r.top / Math.max(1, span))); };
const SCN = [0, 0, 0, 0, 0];
function scanProg(s) {
  if (RISE) { SCN.fill(intro); return SCN; }
  SCN[0] = intro;
  for (let k = 1; k < 5; k++) { const a = .035 + (k - 1) * .075; SCN[k] = RM ? 1 : cl(a, a + .066, s); }
  return SCN;
}
function render(s, t) {
  const sc = scanProg(s);
  for (let k = 0; k < 5; k++) U.uRev.value[k] = (1 - Math.pow(1 - sc[k], 1.6)) * (MAXR[k] + 1.1); // zapas: po skanie żaden punkt nie zostaje na czole fali
  const plan = RISE ? 1 - sm5(cl(.06, .2, s)) : sm5(cl(.585, .645, s)) * (1 - sm5(cl(.8, .87, s)));
  if (RISE) { U.uRise.value = RM ? 2 : cl(.07, .32, s) * 1.6; U.uDrop.value = RM ? 2 : cl(.2, .46, s) * 1.6; }
  U.uPlan.value = plan; U.uT.value = t; U.uGain.value = 1 - .5 * sm5(cl(.8, .97, s)); // przy wejściu do środka mniej nakładających się warstw światła
  smx += ((inside ? mx : Math.sin(t * .23) * .12) - smx) * .05; smy += ((inside ? my : 0) - smy) * .05;
  camAt(s, smx, smy);
  // przesunięcie kadru: na starcie model po prawej (tekst po lewej); na telefonie wyżej (tekst na dole)
  const intoText = 1 - sm5(cl(.02, .16, s));
  if (MOB) cam.setViewOffset(W, Hh, 0, Hh * (RISE ? .25 : .2) * intoText, W, Hh); else cam.setViewOffset(W, Hh, -W * .17 * intoText, 0, W, Hh);
  cam.updateMatrixWorld(); U.uCam.value.copy(cam.position);
  const sdt = Math.min(.05, Math.max(0, t - (render.lt ?? t))); render.lt = t;
  if (SIM) {
    const su = SIM.SU;
    ray.setFromCamera(inside ? mouse : new THREE.Vector2(9, 9), cam);
    const dd = cam.position.distanceTo(tg), mp = ray.ray.origin.clone().addScaledVector(ray.ray.direction, dd);
    if (sdt > 0) { if (!render.mp) render.mp = mp.clone(); const v = mp.clone().sub(render.mp).divideScalar(sdt); if (v.length() > 14) v.setLength(14); su.uRV.value.lerp(v, .5); render.mp.copy(mp); }
    const o1 = ray.ray.origin.clone(), d1 = ray.ray.direction.clone(); if (!render.o0) { render.o0 = o1.clone(); render.d0 = d1.clone(); }
    su.uRad.value = .55 * Math.max(.6, Math.min(1.6, dd / 12)) * (1 + Math.min(.6, su.uRV.value.length() / 9)); // szybki ruch = szerszy ślad
    su.uIn.value += (((inside && s < .97) ? 1 : 0) - su.uIn.value) * .12;
    su.uWind.value += (Math.min(1, Math.abs(s - (render.ls ?? s)) / Math.max(sdt, .001) * 4) - su.uWind.value) * .1; render.ls = s;
    su.uT.value = t; if (sdt > 0 && !RM) SIM.step(sdt, render.o0, render.d0, o1, d1); render.o0.copy(o1); render.d0.copy(d1); if (!inside) render.o0 = null; // po powrocie kursora ślad zaczyna się od nowa, bez przeciągnięcia przez ekran
  } else { U.uDust.value += (((inside && s < .97) ? 1 : 0) - U.uDust.value) * .08; if (inside) pushTrail(t); }
  // statyw: stoi w punkcie aktualnego skanu, przeskakuje łukiem do następnego
  let cur = 0; for (let k = 1; k < 5; k++) if (sc[k] > 0) cur = k;
  const hop = cur > 0 ? sm5(cl(0, .22, sc[cur])) : 1, A = SPOT[Math.max(0, cur - 1)], B = SPOT[cur];
  const tx = (A[0] + (B[0] - A[0]) * hop) - CX, tz = (A[1] + (B[1] - A[1]) * hop) - CZ;
  trip.position.set(tx, Math.sin(hop * Math.PI) * .5, tz);
  const tripA = RISE ? 0 : 1 - sm5(cl(.34, .4, s)); trip.visible = tripA > .01; trip.scale.setScalar(Math.max(.001, tripA)); headM.opacity = tripA;
  { const st = t * .9, k = st - Math.floor(st), e = sm5(Math.min(1, k / .45));       // obrót skokami po 60°, potem postój i zdjęcie
    head.rotation.y = (Math.floor(st) + e) * Math.PI / 3;
    const fl = k > .55 ? Math.exp(-(k - .55) * 18) : 0; flashM.opacity = fl * .9 * tripA; ledM.opacity = tripA * (.55 + .45 * Math.sin(t * 6)); lidar.rotation.z = t * 9; }
  const pr = sc[cur], front = U.uRev.value[cur], scanning = pr > .002 && pr < .998 && hop >= 1;
  ring.visible = beam.visible = scanning && tripA > .01;
  if (ring.visible) {
    ring.position.set(B[0] - CX, .02, B[1] - CZ); ring.scale.setScalar(Math.max(.01, front)); ringM.opacity = .75 * (1 - pr);
    const a0 = t * 3.2, bp = beamG.attributes.position, hx = B[0] - CX, hz = B[1] - CZ;
    bp.setXYZ(0, hx, TRIP_H + .175, hz); bp.setXYZ(1, hx + Math.sin(a0) * front, 0, hz + Math.cos(a0) * front); bp.setXYZ(2, hx + Math.sin(a0) * front, H, hz + Math.cos(a0) * front); bp.needsUpdate = true;
    beamM.opacity = .2 * (1 - pr * .6);
  }
  dimM.opacity = plan * .55;
  if (BLOOM) BLOOM.render(); else R.render(scene, cam);
  // etykiety rzutu
  LAB.forEach(o => {
    pv.copy(o.v).project(cam); const x = (pv.x * .5 + .5) * W, y = (-pv.y * .5 + .5) * Hh;
    o.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-50%)'; o.el.style.opacity = (plan * (MOB ? 1 - intoText : 1)).toFixed(3); // na telefonie etykiety dopiero po zjechaniu tekstu
  });
  // licznik punktów
  let n = 0; for (let k = 0; k < 5; k++) { const a = SORT[k], r = U.uRev.value[k]; let lo = 0, hi = a.length; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < r) lo = m + 1; else hi = m; } n += lo; }
  hud.innerHTML = '<b>' + n.toLocaleString('pl-PL') + '</b> punktów' + (plan > .5 || RISE ? ' · <b>85,7 m²</b>' : '');
  hud.style.opacity = s > .9 ? 0 : 1;
  // UI
  const hc = $('.hcopy'), fa = Math.max(0, 1 - s / .07); hc.style.opacity = fa; hc.style.transform = 'translateY(' + (-(1 - fa) * 30) + 'px)'; hc.style.pointerEvents = fa < .2 ? 'none' : 'auto';
  $('#scn').style.opacity = s > .03 && s < .95 ? 1 : 0;
  $('#progBar').style.width = (s * 100).toFixed(2) + '%';
  fin.classList.toggle('on', s > .965);
  const stg = RISE ? (s < .08 ? 0 : s < .35 ? 1 : s < .83 ? 2 : 3) : (s < .37 ? 0 : s < .6 ? 1 : s < .83 ? 2 : 3); setTxt(stg, STG[stg][1](cur));
}
function frame(now) {
  requestAnimationFrame(frame); if (window.__hold) return;
  const dt = Math.min(.05, (now - last) / 1000); last = now; if (!vis) return;
  const t = (now - t0) / 1000;
  if (!RM && intro < 1 && t > .5) intro = Math.min(1, intro + dt / 2.8);
  const tgv = scrollP(); if (sp < 0) sp = tgv; sp += (tgv - sp) * (1 - Math.exp(-dt * 5.5));
  render(sp, t);
}
requestAnimationFrame(frame);

if (TEST) {
  window.__dom = (s, t = 9) => { document.documentElement.style.scrollBehavior = 'auto'; intro = 1; scrollTo(0, hero.offsetTop + s * (hero.offsetHeight - innerHeight)); sp = s; render(s, t); return N; };
  window.__domN = N;
  window.__look = (tx, tz, d = 1.4, h = 1.2) => { window.__hold = 1; trip.position.set(tx, 0, tz); trip.visible = true; trip.scale.setScalar(1); headM.opacity = 1; cam.clearViewOffset(); cam.position.set(tx + d * .8, h, tz + d); cam.lookAt(tx, h * .75, tz); cam.updateMatrixWorld(); if (BLOOM) BLOOM.render(); else R.render(scene, cam); };
}
