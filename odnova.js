/* ODNOVA°studio — pomiar źródeł zapytań i wspólna obsługa formularzy.
   Bez cookies i bez zapisu w przeglądarce: źródło (strona, z której wysłano zapytanie,
   strona odsyłająca i parametry UTM) trafia tylko do treści zgłoszenia.
   Wysłane zapytanie liczy Cloudflare Web Analytics jako odsłonę „/klik-zapytanie” (bez cookies i bez treści zgłoszenia).
   Analityka: jeśli na stronie jest gtag / plausible / goatcounter, zdarzenia trafią też tam. */
(function () {
  var KEY = '6e18ef03-ca35-41f0-bdea-045a2fa3e894';
  var ENDPOINT = 'https://api.web3forms.com/submit';

  function src() {
    var q = new URLSearchParams(location.search), utm = [];
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'gclid', 'fbclid'].forEach(function (k) {
      if (q.get(k)) utm.push(k + '=' + q.get(k).slice(0, 60));
    });
    var r = document.referrer || '';
    try {
      if (r) { var u = new URL(r); r = u.host === location.host ? 'odnovastudio.com' + u.pathname : u.host + u.pathname; }
    } catch (e) {}
    return { zrodlo_strona: location.pathname, zrodlo_wejscie: r || 'bezpośrednio / nieznane', zrodlo_utm: utm.join(' ') || '-' };
  }

  function cel(n) {
    var p = location.pathname + location.search + location.hash;
    try { history.pushState({}, '', '/klik-' + n); setTimeout(function () { history.replaceState({}, '', p); }, 400); } catch (e) {}
  }

  function track(name, props) {
    if (name === 'zapytanie') cel(name);
    props = props || {};
    props.strona = location.pathname;
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, props);
      if (typeof window.plausible === 'function') window.plausible(name, { props: props });
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'zdarzenie/' + name, title: location.pathname, event: true });
    } catch (e) {}
  }

  function send(data) {
    var s = src(), body = { access_key: KEY };
    for (var k in data) body[k] = data[k];
    for (var j in s) body[j] = s[j];
    return fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.success) throw new Error('web3forms');
      track('zapytanie', { formularz: data.formularz || 'makieta' });
      return j;
    });
  }

  function clean(v) { return (v || '').trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, ''); }

  window.ODNOVA = { src: src, track: track, send: send, clean: clean };

  /* kliknięcia w kontakt */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('wa.me') > -1) track('klik_whatsapp');
    else if (h.indexOf('mailto:') === 0) track('klik_email');
    else if (h.indexOf('tel:') === 0) track('klik_telefon');
  }, true);

  /* formularze „3 warianty” na podstronach (data-odnova) */
  function bind() {
    document.querySelectorAll('form[data-odnova]').forEach(function (f) {
      if (f.__odn) return; f.__odn = 1;
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var d = f.querySelector('input.domain'), em = f.querySelector('input[type=email]');
        var btn = f.querySelector('button[type=submit]'), note = f.querySelector('.note');
        var v = clean(d && d.value);
        if (!v) { d && d.focus(); return; }
        if (em && !em.value) { em.focus(); em.reportValidity && em.reportValidity(); return; }
        var extra = f.querySelector('[name=szczegoly]'), branza = f.getAttribute('data-branza') || '';
        var msg = 'Prośba o trzy warianty nowej strony dla: ' + v + (branza ? ' (' + branza + ')' : '') + (extra && extra.value ? '\n\n' + extra.value : '');
        var bt = btn.textContent; btn.disabled = true; btn.textContent = 'Wysyłam…';
        send({
          formularz: f.getAttribute('data-odnova') || 'makieta',
          subject: 'Nowa prośba o 3 warianty: ' + v + (branza ? ' · ' + branza : ''),
          from_name: 'ODNOVA°studio — formularz makiety',
          replyto: em.value, email: em.value, website: v, message: msg
        }).then(function () {
          f.classList.add('sent'); btn.textContent = 'Wysłane ✓';
          if (note) note.textContent = 'Dziękuję! Odezwę się na ' + em.value + ' — pierwsze warianty w 2–3 dni.';
        }).catch(function () {
          btn.disabled = false; btn.textContent = bt;
          var mail = 'mailto:kontakt@odnovastudio.com?subject=' + encodeURIComponent('Makieta dla ' + v) + '&body=' + encodeURIComponent(msg);
          if (note) note.innerHTML = 'Nie udało się wysłać. <a href="' + mail + '">Napisz bezpośrednio</a> albo spróbuj ponownie.';
        });
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind); else bind();
})();
