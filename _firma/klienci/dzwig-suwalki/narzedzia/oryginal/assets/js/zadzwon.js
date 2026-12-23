/* Pływający przycisk „Zadzwoń” (telefon) + zliczanie kliknięć w numer.
   Zliczanie: wirtualne odsłony /klik-telefon w Cloudflare Web Analytics (bez ciasteczek). */
(function () {
  var a = document.querySelector('a[href^="tel:"]');
  if (!a) return;
  var tel = a.getAttribute('href');
  var bg = '#FBC02D', fg = '#14130F';
  var ref = document.querySelector('.btn-success, .btn-primary');
  if (ref && !document.querySelector('.main-nav')) { var cs = getComputedStyle(ref); bg = cs.backgroundColor; fg = cs.color; }
  var css = document.createElement('style');
  css.textContent = '.zadzwon-fab{position:fixed;right:14px;bottom:14px;z-index:9999;display:none;align-items:center;gap:8px;padding:13px 20px;border-radius:999px;font:600 16px/1 system-ui,sans-serif;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.28);background:' + bg + ';color:' + fg + '}.zadzwon-fab svg{width:20px;height:20px;fill:currentColor}@media(max-width:820px){.zadzwon-fab{display:inline-flex}}';
  document.head.appendChild(css);
  var b = document.createElement('a');
  b.className = 'zadzwon-fab'; b.href = tel; b.setAttribute('aria-label', 'Zadzwoń');
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>Zadzwoń';
  document.body.appendChild(b);
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (!l) return;
    var p = location.pathname + location.search;
    try { history.pushState({}, '', '/klik-telefon'); setTimeout(function () { history.replaceState({}, '', p); }, 400); } catch (x) {}
  }, true);
})();
