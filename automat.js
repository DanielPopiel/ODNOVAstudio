/* ODNOVA°studio — analiza automatyzacji (/automatyzacje/).
   Wejście: adres strony (opcjonalnie) + 4 krótkie odpowiedzi. Google PageSpeed zwraca listę plików, które ładuje strona główna klienta;
   po adresach rozpoznaję czat, rezerwacje, pomiar, reklamy, newsletter i opinie. Reszta to reguły w pick().
   PSI_KEY: ten sam celowo publiczny klucz co w audyt.js (ograniczony do PageSpeed i odnovastudio.com). Zmieniasz tu, zmień też tam. */
(function () {
  var PSI_KEY = 'AIzaSyCbbYYCQzjYlezipL4PlkE28zEJx0AdDi4';
  var $ = function (id) { return document.getElementById(id); };
  var form = $('amForm'), run = $('amRun'), res = $('amRes'), hero = $('amHero');
  if (!form) return;
  var last = null, timer = null, ctl = null;

  /* [klucz, nazwa, co daje, [[wzorzec adresu, nazwa narzędzia]…]] */
  var D = [
    ['chat', 'Czat na stronie', [[/tawk\.to/, 'Tawk.to'], [/smartsupp/, 'Smartsupp'], [/livechatinc|livechat\.com/, 'LiveChat'], [/tidio/, 'Tidio'], [/crisp\.chat/, 'Crisp'], [/intercom/, 'Intercom'], [/zdassets|zendesk/, 'Zendesk'], [/callpage/, 'CallPage'], [/thulium/, 'Thulium'], [/userlike/, 'Userlike'], [/plugins\/(creame-whatsapp-me|click-to-chat)/, 'przycisk WhatsApp']]],
    ['book', 'Rezerwacje online', [[/booksy/, 'Booksy'], [/znanylekarz|docplanner/, 'ZnanyLekarz'], [/calendly/, 'Calendly'], [/versum/, 'Versum'], [/reservio/, 'Reservio'], [/simplybook/, 'SimplyBook'], [/bookero/, 'Bookero'], [/plugins\/(ameliabooking|bookly|booking|wp-booking)/, 'wtyczka rezerwacji'], [/profitroom|upperbooking/, 'Profitroom'], [/idobooking/, 'IdoBooking'], [/hotres/, 'Hotres'], [/efitness|gymmanager|wod\.guru/, 'system klubowy'], [/calendar\.google\.com/, 'Google Kalendarz']]],
    ['rev', 'Opinie pokazane na stronie', [[/trustindex/, 'Trustindex'], [/trustmate/, 'TrustMate'], [/elfsight/, 'Elfsight'], [/plugins\/(wp-reviews|widget-google-reviews|google-reviews|wp-google-places)/, 'wtyczka opinii']]],
    ['stat', 'Pomiar odwiedzin', [[/google-analytics|googletagmanager/, 'Google Analytics / Tag Manager'], [/clarity\.ms/, 'Microsoft Clarity'], [/hotjar/, 'Hotjar'], [/plausible/, 'Plausible'], [/matomo|piwik/, 'Matomo'], [/cloudflareinsights/, 'Cloudflare']]],
    ['ads', 'Śledzenie reklam', [[/connect\.facebook\.net/, 'Piksel Meta'], [/googleadservices|doubleclick/, 'Google Ads'], [/analytics\.tiktok/, 'TikTok'], [/snap\.licdn/, 'LinkedIn']]],
    ['mail', 'Newsletter', [[/mailerlite/, 'MailerLite'], [/getresponse/, 'GetResponse'], [/freshmail/, 'FreshMail'], [/chimpstatic|list-manage/, 'Mailchimp'], [/sendinblue|brevo/, 'Brevo'], [/klaviyo/, 'Klaviyo'], [/plugins\/(wysija|mailpoet|newsletter)/, 'wtyczka newslettera']]]
  ];

  /* ceny = klocki niżej na tej stronie; zmiana ceny w automatyzacje.html → zmień też tutaj */
  var K = {
    opinie: ['Opinie Google na autopilocie', 490, 99],
    zapytania: ['Żaden klient nie ucieka', 690, 49],
    wizyty: ['Mniej nieobecności', 390, 79],
    rezerwacje: ['Rezerwacje na stronie', 290, 0],
    asystent: ['Asystent na stronie', 590, 59],
    recepcja: ['Recepcja przez telefon', 1990, 690]
  };

  function clean(v) { return (v || '').trim().replace(/\s+/g, '').replace(/^https?:\/\//i, '').replace(/\/+$/, ''); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function zl(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, ' ') + ' zł'; }
  function track(n, p) { if (window.ODNOVA) ODNOVA.track(n, p); }
  function val(n) { return (form.querySelector('[name=' + n + ']:checked') || {}).value; }
  function answers() { return { termin: val('termin'), zap: +val('zap'), rev: +val('rev') }; }

  function detect(j) {
    var a = j.lighthouseResult.audits, nr = a['network-requests'], items = nr && nr.details && nr.details.items;
    if (!items || !items.length) return null;
    var urls = items.map(function (i) { return String(i.url || '').toLowerCase().slice(0, 300); });
    return D.map(function (d) {
      var f = [];
      d[2].forEach(function (p) { if (f.indexOf(p[1]) < 0 && urls.some(function (u) { return p[0].test(u); })) f.push(p[1]); });
      return { k: d[0], name: d[1], found: f };
    });
  }
  function has(f, k) { return f && f.some(function (x) { return x.k === k && x.found.length; }); }
  function nameOf(f, k) { var r = f && f.filter(function (x) { return x.k === k; })[0]; return r && r.found[0]; }

  /* Reguły doboru: punkty z odpowiedzi i z tego, co widać na stronie. Zostają najwyżej 3 klocki z ≥3 pkt. */
  function pick(q, f) {
    var L = [], add = function (k, p, why) { if (p >= 3) L.push({ k: k, p: p, why: why }); };
    var t = q.termin === 'tak', b = nameOf(f, 'book');
    add('opinie', q.rev < 10 ? 7 : q.rev < 50 ? 4 : 0, q.rev < 10
      ? 'Masz mniej niż 10 opinii, a klient porównuje je w Mapach, zanim zadzwoni. Prośba po każdej usłudze wychodzi sama, więc nikt o niej nie zapomina.'
      : 'Masz już trochę opinii. Regularny dopływ nowych pokazuje, że firma działa na bieżąco, i nie wymaga proszenia przy kasie.');
    add('zapytania', q.zap >= 20 ? 8 : q.zap >= 6 ? 5 : t ? 1 : 3, q.zap >= 20
      ? 'Przy ponad 20 zapytaniach tygodniowo z kilku miejsc łatwo komuś nie odpisać. Jedna lista i przypomnienie po 24 h to pilnują.'
      : q.zap >= 6 ? 'Kilkanaście zapytań tygodniowo da się ogarnąć w głowie, dopóki nie przyjdzie gorszy dzień. Jedna lista pilnuje każdego.'
        : 'Zapytań jest mało, więc każde jest cenne. Powiadomienie na telefon pozwala odpowiedzieć pierwszemu.');
    add('wizyty', t ? 6 : 0, 'Klienci umawiają się na termin, więc każda nieobecność to pusta godzina. SMS dzień wcześniej daje czas, żeby oddać termin komuś innemu.' + (b ? ' Podłączę się do tego, co już masz (' + b + ').' : ''));
    add('rezerwacje', t && !b ? (f ? 4.5 : 3.5) : 0, f ? 'Nie widzę rezerwacji na stronie głównej. Klient, który szuka terminu wieczorem, musi czekać z telefonem do rana.' : 'Klient może wybrać termin sam, także wieczorem, bez czekania na telefon.');
    add('asystent', q.zap >= 20 && !has(f, 'chat') ? 4.2 : 0, 'Przy tylu zapytaniach część pytań się powtarza: cena, godziny, dojazd. Czat odpowiada na nie od razu, na podstawie Twojej strony.');
    add('recepcja', q.zap >= 20 && t ? 3.2 : 0, 'Dużo telefonów i umawianie terminów to typowa sytuacja, w której część połączeń zostaje bez odpowiedzi.');
    return L.sort(function (x, y) { return y.p - x.p; }).slice(0, 3);
  }

  function cost(L) {
    var w = 0, m = 0, n = 0;
    L.forEach(function (x) { w += K[x.k][1]; m += K[x.k][2]; if (K[x.k][2]) n++; });
    return { w: w, m: n > 1 ? Math.round(m * .85) : m, r: n > 1 };
  }

  function loss() {
    var n = Math.max(0, +$('amN').value || 0), v = Math.max(0, +$('amV').value || 0), s = n * v;
    $('amLoss').textContent = zl(s);
    $('amLossT').textContent = s > 0 ? 'tyle miesięcznie kosztują puste terminy. Przypomnienia: od 79 zł miesięcznie.' : 'Wpisz liczby ze swojej firmy.';
  }

  function render(r) {
    var L = r.list = pick(r.q, r.found), c = r.cost = cost(L), n = L.length;
    $('amHost').textContent = r.host ? 'Analiza dla ' + r.host : 'Analiza Twojej firmy';
    var few = r.q.zap < 6;
    $('amTitle').textContent = few ? 'Najpierw klienci, potem automatyzacja' : n === 0 ? 'Nie dokładałbym teraz niczego' : n === 1 ? 'Zacząłbym od jednej rzeczy' : 'Zacząłbym od ' + (n === 2 ? 'dwóch' : 'trzech') + ' rzeczy';
    $('amSum').textContent = few ? 'Przy kilku zapytaniach tygodniowo większą różnicę zrobi widoczność w Google.' + (n ? ' Z automatyzacji wybrałbym na początek to:' : '') : n === 0 ? 'Z Twoich odpowiedzi nie wynika, żeby automatyzacja szybko się zwróciła. Jeśli coś zajmuje Ci godziny co tydzień, opisz to niżej.'
      : 'W tej kolejności, bo tak wynika z Twoich odpowiedzi' + (r.found ? ' i z tego, co widzę na stronie.' : '.');
    $('amList').innerHTML = L.map(function (x) {
      var k = K[x.k];
      return '<li><div><h3>' + k[0] + '</h3><p>' + esc(x.why) + '</p></div><p class="am-pr"><b>od ' + zl(k[1]) + '</b><span>' + (k[2] ? 'potem od ' + k[2] + ' zł / mies.' : 'jednorazowo') + '</span></p></li>';
    }).join('');
    $('amCost').hidden = n < 2;
    $('amCost').innerHTML = 'Razem od <b>' + zl(c.w) + '</b> za wdrożenie' + (c.m ? ' i od <b>' + c.m + ' zł</b> miesięcznie' + (c.r ? ', z rabatem 15%' : '') : '') + '. Ceny netto, bez rocznej umowy.';
    $('amFew').hidden = !few;
    $('amAudit').href = '/darmowy-audyt-strony/' + (r.host ? '?start=1&url=' + encodeURIComponent(r.host) : '');
    $('amSeeBox').hidden = !r.found && !r.miss;
    $('amSee').innerHTML = (r.found || []).map(function (x) {
      var y = x.found.length;
      return '<li class="' + (y ? 'y' : 'n') + '"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="' + (y ? 'M4.5 10.5l3.6 3.6 7.4-8' : 'M5.5 10h9') + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>' + x.name + '</b><span>' + (y ? esc(x.found.join(', ')) : 'nie widzę') + '</span></li>';
    }).join('');
    $('amSeeN').textContent = r.found ? 'Sprawdziłem stronę główną. Narzędzia z podstron albo włączane dopiero po zgodzie na cookies mogą się tu nie pokazać.'
      : 'Nie udało się teraz zajrzeć na ' + r.host + ', więc analiza opiera się tylko na Twoich odpowiedziach. Stronę sprawdzę ręcznie, gdy poprosisz o propozycję.';
    $('amLossBox').hidden = r.q.termin !== 'tak'; loss();
    var f = $('amMail'); f.classList.remove('sent'); f.querySelector('button').disabled = false; f.querySelector('button').textContent = 'Poproś o propozycję';
  }

  function done(r) {
    clearInterval(timer); last = r; render(r);
    run.hidden = true; hero.hidden = true; res.hidden = false; res.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'auto' });
    track('automat_wynik', { klocki: r.list.map(function (x) { return x.k; }).join(',') });
  }

  function back(empty) {
    if (ctl) { ctl.abort(); ctl = null; }
    clearInterval(timer); res.hidden = run.hidden = true; hero.hidden = false; form.hidden = false;
    if (empty) $('amUrl').value = '';
    $('amUrl').focus({ preventScroll: true }); form.scrollIntoView({ block: 'center' });
  }

  function look(v) {
    var q = answers(), t0 = Date.now(), steps = run.querySelectorAll('li');
    $('amSite').textContent = v; form.hidden = true; run.hidden = false; run.focus({ preventScroll: true }); run.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    clearInterval(timer);
    timer = setInterval(function () {
      var s = (Date.now() - t0) / 1000, k = s < 4 ? 0 : s < 16 ? 1 : 2;
      $('amProg').style.transform = 'scaleX(' + Math.min(.95, 1 - Math.exp(-s / 14)) + ')'; $('amSec').textContent = Math.floor(s) + ' s';
      steps.forEach(function (li, i) { li.className = i < k ? 'done' : i === k ? 'now' : ''; });
    }, 300);
    var c = ctl = new AbortController(), to = setTimeout(function () { c.abort(); }, 75000);
    fetch('https://www.googleapis.com/pagespeedonline/v5/runPagespeed?strategy=mobile&category=performance&url=' + encodeURIComponent('https://' + v) + '&key=' + PSI_KEY, { signal: c.signal })
      .then(function (r) { return r.json(); }).then(function (j) { return j.lighthouseResult ? detect(j) : null; }).catch(function () { return null; })
      .then(function (f) { clearTimeout(to); if (ctl !== c) return; ctl = null; done({ host: v, q: q, found: f, miss: !f }); });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var u = $('amUrl'), v = clean(u.value);
    if (v && !/\.[a-z]{2,}/i.test(v)) { u.setCustomValidity('Wpisz adres, np. twojafirma.pl, albo zostaw pole puste'); u.reportValidity(); u.focus(); return; }
    track('automat_start', { strona_podana: v ? 'tak' : 'nie' });
    if (v) look(v); else done({ host: '', q: answers(), found: null });
  });
  $('amUrl').addEventListener('input', function () { this.setCustomValidity(''); });
  $('amStop').addEventListener('click', function () { back(false); });
  $('amAgain').addEventListener('click', function () { back(false); });
  ['amN', 'amV'].forEach(function (i) { $(i).addEventListener('input', loss); });

  $('amMail').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = this, em = f.email, btn = f.querySelector('button'), note = f.querySelector('.note'), r = last;
    if (f.botcheck.checked) return;
    if (!em.value || !em.checkValidity()) { em.focus(); em.reportValidity(); return; }
    var kl = r.list.map(function (x) { return K[x.k][0]; }).join(', ') || 'brak rekomendacji';
    var msg = 'Strona: ' + (r.host || 'nie podano') + '\nUmawia na termin: ' + r.q.termin + '\nZapytań tygodniowo: ' + (r.q.zap >= 20 ? 'ponad 20' : r.q.zap >= 6 ? '6–20' : 'do 5') +
      '\nOpinie Google: ' + (r.q.rev >= 50 ? '50+' : r.q.rev >= 10 ? '10–49' : 'poniżej 10') + '\n\nPokazana rekomendacja: ' + kl + '\nKoszt na stronie: od ' + r.cost.w + ' zł + od ' + r.cost.m + ' zł/mies.' +
      (r.found ? '\n\nNa stronie głównej:\n' + r.found.map(function (x) { return x.name + ': ' + (x.found.join(', ') || 'nie widać'); }).join('\n') : '') +
      (r.q.termin === 'tak' ? '\n\nPuste terminy: ' + $('amN').value + ' × ' + $('amV').value + ' zł' : '') + (f.uwagi.value.trim() ? '\n\nUwagi: ' + f.uwagi.value.trim() : '');
    btn.disabled = true; btn.textContent = 'Wysyłam…';
    Promise.resolve().then(function () { return ODNOVA.send({ formularz: 'analiza automatyzacji', from_name: 'ODNOVA°studio: analiza automatyzacji', replyto: em.value, email: em.value, website: r.host, subject: 'Automatyzacje: ' + (r.host || em.value) + ' · ' + kl, message: msg }); })
      .then(function () { f.classList.add('sent'); btn.textContent = 'Wysłane ✓'; note.textContent = 'Dziękuję! Odpiszę na ' + em.value + ' w ciągu 24 h z konkretną propozycją.'; track('automat_lead'); })
      .catch(function () { btn.disabled = false; btn.textContent = 'Poproś o propozycję'; note.innerHTML = 'Nie udało się wysłać. <a href="mailto:kontakt@odnovastudio.com?subject=' + encodeURIComponent('Automatyzacje: ' + (r.host || 'moja firma')) + '&body=' + encodeURIComponent(msg) + '">Napisz bezpośrednio</a> albo spróbuj ponownie.'; });
  });

  var pre = new URLSearchParams(location.search).get('url');
  if (pre) { $('amUrl').value = clean(pre).slice(0, 120); setTimeout(function () { form.scrollIntoView({ block: 'center' }); }, 60); }
})();
