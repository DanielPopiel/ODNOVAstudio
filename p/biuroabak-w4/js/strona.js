const $ = s => document.querySelector(s);
const root = document.documentElement;
const spokojnie = matchMedia('(prefers-reduced-motion: reduce)');
const plynnie = () => (spokojnie.matches ? 'auto' : 'smooth');

/* ——— regał w hero ——— */
const FAKTY = {
  1992: 'zaczynamy, a w Polsce wchodzi PIT',
  1993: 'wchodzi VAT',
  1995: 'nowa złotówka i ustawa o rachunkowości',
  1997: 'certyfikat Ministra Finansów nr 2167/97',
  1999: 'reforma ZUS',
  2004: 'Polska w Unii i nowa ustawa o VAT',
  2011: 'VAT rośnie do 23%',
  2018: 'JPK także dla najmniejszych firm',
  2020: 'tarcze antykryzysowe',
  2022: 'Polski Ład',
  2026: 'KSeF',
};
const hero = $('.hero'), slot = $('#regal'), podpis = $('#podpis'), domyslny = podpis.innerHTML;

function opisz(i) {
  if (i < 0) { podpis.innerHTML = domyslny; return; }
  const rok = 1992 + i;
  podpis.innerHTML = rok === 2027
    ? '<b>2027</b> <a href="#kontakt">czeka na Państwa firmę</a>'
    : `<b>${rok}</b> ${FAKTY[rok] || `to ${i + 1}. rok naszej pracy`}`;
}

async function regal() {
  const kroj = document.fonts.load('700 40px "Anek Latin"', '1992').then(f => f.length > 0, () => false);
  const naCzas = await Promise.race([kroj, new Promise(r => setTimeout(r, 1800, false))]);
  const { createRegal } = await import('./regal.js');
  const r = createRegal({
    canvas: $('.hero-3d'), host: hero, slot, dprCap: innerWidth < 900 ? 2 : 1.75,
    onFrame: () => { $('#jeszcze').hidden = false; root.classList.add('ulozone'); },
  });
  window.__regal = r;
  if (!naCzas) kroj.then(ok => { if (ok) r.resize(); });   // krój doszedł później: lata rysujemy od nowa
  if (spokojnie.matches) r.finish(); else r.play();
  requestAnimationFrame(() => root.classList.add('regal-ok'));

  $('#jeszcze').addEventListener('click', () => { $('#jeszcze').hidden = true; root.classList.remove('ulozone'); opisz(-1); r.play(); });

  let wybrany = -1, powrot;
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || r.playing) return;
    if (!spokojnie.matches) r.pointer((e.clientX / innerWidth - .5) * 2);
    const i = r.hit(e.clientX, e.clientY);
    if (i !== wybrany) { wybrany = i; r.hover(i); clearTimeout(powrot); if (i >= 0) opisz(i); else powrot = setTimeout(() => opisz(-1), 1500); }
  });
  hero.addEventListener('pointerleave', () => { if (wybrany >= 0) powrot = setTimeout(() => opisz(-1), 1500); wybrany = -1; r.hover(-1); r.pointer(0); });
  slot.addEventListener('click', e => {
    if (r.playing) return;
    const i = r.hit(e.clientX, e.clientY);
    if (i === 35) { $('#kontakt').scrollIntoView({ behavior: plynnie() }); return; }
    wybrany = i; r.hover(i); opisz(i);
  });

  let tik = 0;
  addEventListener('scroll', () => { if (!tik && scrollY < innerHeight * 1.2) tik = requestAnimationFrame(() => { tik = 0; r.kick(); }); }, { passive: true });
  let w = hero.clientWidth, h = hero.clientHeight, tm;
  new ResizeObserver(() => {
    if (!slot.clientWidth || hero.clientWidth === w && Math.abs(hero.clientHeight - h) < 2) return;
    clearTimeout(tm); tm = setTimeout(() => { w = hero.clientWidth; h = hero.clientHeight; r.resize(); }, 120);
  }).observe(hero);
}
regal().catch(() => root.classList.add('regal-zdjecie', 'ulozone'));

/* ——— pasek na telefonie dopiero pod hero ——— */
new IntersectionObserver(([e]) => document.body.classList.toggle('po-hero', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(hero);
new IntersectionObserver(([e]) => document.body.classList.toggle('przy-kontakcie', e.isIntersecting), { rootMargin: '0px 0px -35% 0px' }).observe($('#kontakt'));

/* ——— menu na telefonie ——— */
const mnav = $('.mnav');
mnav.addEventListener('click', e => { if (e.target.closest('a')) mnav.open = false; });
addEventListener('keydown', e => { if (e.key === 'Escape') mnav.open = false; });
document.addEventListener('click', e => { if (mnav.open && !mnav.contains(e.target)) mnav.open = false; });

/* ——— pokaz dodawania wpisu ——— */
matchMedia('(min-width:900px)').addEventListener('change', e => { if (e.matches) $('#probuj').open = true; });
const ed = $('#edytor'), poleT = $('#ed-t'), poleX = $('#ed-x'), lista = $('#wpisy'), stan = $('#ed-s');
const STAN = stan.innerHTML;
ed.addEventListener('submit', e => {
  e.preventDefault();
  const t = poleT.value.trim(), x = poleX.value.trim();
  if (!t) { stan.textContent = 'Brakuje tytułu. Proszę wpisać choć kilka słów.'; poleT.setAttribute('aria-invalid', 'true'); poleT.focus(); return; }
  const li = document.createElement('li'), tm = document.createElement('time'), h = document.createElement('h3'), p = document.createElement('p'), b = document.createElement('button');
  const teraz = new Date();
  tm.dateTime = teraz.toLocaleDateString('sv-SE');
  tm.textContent = teraz.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
  h.textContent = t; p.textContent = x;
  b.type = 'button'; b.className = 'usun'; b.textContent = 'Usuń wpis';
  b.addEventListener('click', () => { li.remove(); stan.innerHTML = STAN; poleT.focus({ preventScroll: true }); });
  li.append(tm, h); if (x) li.append(p); li.append(b);
  li.className = 'nowy';
  lista.prepend(li);
  stan.textContent = 'Opublikowane. Wpis jest pierwszy na liście.';
  const box = li.getBoundingClientRect();
  if (box.top < 90 || box.bottom > innerHeight - 70) li.scrollIntoView({ block: 'center', behavior: plynnie() });
  poleT.value = ''; poleX.value = '';
});
poleT.addEventListener('input', () => { if (poleT.hasAttribute('aria-invalid')) { poleT.removeAttribute('aria-invalid'); stan.innerHTML = STAN; } });
