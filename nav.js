/* Menu podstron ODNOVA°studio: rozwijanie na telefonie i przesuwana pigułka (strona główna ma własną wersję ze śledzeniem sekcji). */
(function () {
  var top = document.querySelector('.top'), nav = top && top.querySelector('.nav');
  if (!nav) return;
  var b = top.querySelector('.menu-btn'), m = document.getElementById('mnav');
  function set(o) { m.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }
  b.addEventListener('click', function () { set(!m.classList.contains('open')); });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('open')) { set(false); b.focus(); } });
  var pill = nav.querySelector('.npill'), act = nav.querySelector('[aria-current]'), shown = false;
  function move(a) {
    if (!a) { pill.style.opacity = 0; shown = false; return; }
    if (!shown) pill.style.transition = 'none';
    pill.style.width = a.offsetWidth + 'px'; pill.style.transform = 'translateX(' + a.offsetLeft + 'px)';
    pill.offsetWidth; pill.style.transition = ''; pill.style.opacity = 1; shown = true;
  }
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('mouseenter', function () { move(a); }); });
  nav.addEventListener('mouseleave', function () { move(act); });
  addEventListener('resize', function () { move(act); });
  move(act); if (document.fonts) document.fonts.ready.then(function () { move(act); });
})();
