/* ODNOVA°studio — darmowy audyt strony (/darmowy-audyt-strony/).
   Pomiar: Google PageSpeed Insights API v5 (mobile). Lead: web3forms przez window.ODNOVA.send (odnova.js).
   KLUCZ PSI_KEY jest celowo publiczny: w Google Cloud ograniczony do PageSpeed Insights API i do https://www.odnovastudio.com/* (23.12.2026).
   Bez klucza Google często odpowiada 429 — wtedy strona przechodzi w tryb „sprawdzę ręcznie” i nadal zbiera lead. */
(function () {
  var PSI_KEY = 'AIzaSyCbbYYCQzjYlezipL4PlkE28zEJx0AdDi4';
  var W = { speed: .3, mobile: .25, seo: .25, gbp: .2 };
  var $ = function (id) { return document.getElementById(id); };
  var form = $('auForm'), run = $('auRun'), res = $('auRes'), fail = $('auFail');
  if (!form) return;
  var last = null, timer = null;

  /* Wyjaśnienia po ludzku. Klucz = id audytu Lighthouse. [obszar, tytuł, dlaczego to ważne, waga 1–3] */
  var T = {
    'largest-contentful-paint': ['speed', 'Główna treść pojawia się za późno', 'Klient na telefonie czeka na pierwszy ekran. Google liczy ten czas (LCP) wprost do pozycji w wynikach; dobry wynik to poniżej 2,5 s.', 3],
    'first-contentful-paint': ['speed', 'Długo widać pusty ekran', 'Zanim cokolwiek się pokaże, część osób już wraca do wyników wyszukiwania — prosto do konkurencji.', 2],
    'total-blocking-time': ['speed', 'Strona „zamarza” po załadowaniu', 'Za dużo skryptów naraz: przyciski i menu przez chwilę nie reagują na dotyk.', 2],
    'cumulative-layout-shift': ['mobile', 'Elementy skaczą podczas ładowania', 'Tekst i przyciski przesuwają się, gdy doładowują się zdjęcia albo reklamy. Łatwo kliknąć nie to, co trzeba.', 2],
    'speed-index': ['speed', 'Strona długo „składa się” na oczach', 'Pierwszy ekran wypełnia się powoli, kawałek po kawałku.', 1],
    'render-blocking-resources': ['speed', 'Pliki blokują wyświetlenie strony', 'Przeglądarka musi najpierw pobrać style i skrypty, zanim pokaże cokolwiek. Da się to przestawić bez zmiany wyglądu.', 2],
    'render-blocking-insight': ['speed', 'Pliki blokują wyświetlenie strony', 'Przeglądarka musi najpierw pobrać style i skrypty, zanim pokaże cokolwiek. Da się to przestawić bez zmiany wyglądu.', 2],
    'uses-optimized-images': ['speed', 'Zdjęcia są za ciężkie', 'Te same zdjęcia mogą ważyć kilka razy mniej bez widocznej różnicy. To zwykle najszybsza poprawa szybkości.', 3],
    'modern-image-formats': ['speed', 'Zdjęcia w starych formatach', 'WebP lub AVIF to ta sama jakość przy dużo mniejszej wadze pliku.', 2],
    'uses-responsive-images': ['speed', 'Telefon pobiera zdjęcia w rozmiarze na monitor', 'Na mały ekran wystarczy mniejszy plik — dziś telefon ściąga wersję kilka razy większą.', 2],
    'image-delivery-insight': ['speed', 'Zdjęcia są za ciężkie', 'Zdjęcia można zmniejszyć, przekonwertować do WebP i dopasować do ekranu bez widocznej różnicy w jakości.', 3],
    'offscreen-images': ['speed', 'Wszystkie zdjęcia ładują się od razu', 'Zdjęcia niżej na stronie mogą ładować się dopiero przy przewijaniu.', 1],
    'unused-javascript': ['speed', 'Nieużywane skrypty', 'Strona pobiera kod, którego nie używa (często z motywu lub wtyczek). Każdy kilobajt to dłuższe ładowanie na telefonie.', 2],
    'unused-css-rules': ['speed', 'Nieużywane style', 'Duża część stylów nie jest potrzebna na tej stronie, a i tak trzeba je pobrać.', 1],
    'total-byte-weight': ['speed', 'Strona waży za dużo', 'Duża waga to wolne ładowanie poza Wi-Fi i zjadanie pakietu danych klienta.', 2],
    'uses-text-compression': ['speed', 'Serwer nie kompresuje plików', 'Włączenie kompresji to jedna zmiana na serwerze, a pliki tekstowe robią się kilka razy lżejsze.', 2],
    'server-response-time': ['speed', 'Serwer odpowiada wolno', 'Zanim strona zacznie się ładować, serwer długo myśli. Winny bywa tani hosting albo przeładowana wtyczkami instalacja.', 3],
    'document-latency-insight': ['speed', 'Serwer odpowiada wolno', 'Zanim strona zacznie się ładować, serwer długo myśli albo przekierowuje. Winny bywa hosting albo konfiguracja.', 3],
    'redirects': ['speed', 'Niepotrzebne przekierowania', 'Każde przekierowanie po drodze to dodatkowe opóźnienie, zanim klient cokolwiek zobaczy.', 1],
    'uses-long-cache-ttl': ['speed', 'Powracający klient ładuje wszystko od nowa', 'Pliki nie są zapamiętywane w przeglądarce, więc druga wizyta jest tak samo wolna jak pierwsza.', 1],
    'cache-insight': ['speed', 'Powracający klient ładuje wszystko od nowa', 'Pliki nie są zapamiętywane w przeglądarce, więc druga wizyta jest tak samo wolna jak pierwsza.', 1],
    'font-display': ['speed', 'Tekst znika, póki nie wczyta się czcionka', 'Przez chwilę klient widzi stronę bez napisów.', 1],
    'font-display-insight': ['speed', 'Tekst znika, póki nie wczyta się czcionka', 'Przez chwilę klient widzi stronę bez napisów.', 1],
    'lcp-discovery-insight': ['speed', 'Główne zdjęcie ładuje się za późno', 'Najważniejszy obraz na górze strony jest pobierany na końcu kolejki.', 2],
    'third-party-summary': ['speed', 'Zewnętrzne dodatki spowalniają stronę', 'Czaty, piksele, widżety i mapy z innych serwisów ładują się razem ze stroną.', 1],
    'third-parties-insight': ['speed', 'Zewnętrzne dodatki spowalniają stronę', 'Czaty, piksele, widżety i mapy z innych serwisów ładują się razem ze stroną.', 1],
    'viewport': ['mobile', 'Strona nie jest przystosowana do telefonu', 'Bez tego ustawienia telefon pokazuje pomniejszoną wersję komputerową. Google ocenia strony w wersji mobilnej, więc to mocno szkodzi pozycji.', 3],
    'viewport-insight': ['mobile', 'Strona nie jest przystosowana do telefonu', 'Bez tego ustawienia telefon pokazuje pomniejszoną wersję komputerową. Google ocenia strony w wersji mobilnej, więc to mocno szkodzi pozycji.', 3],
    'font-size': ['mobile', 'Tekst za mały na telefonie', 'Żeby przeczytać, trzeba powiększać palcami.', 2],
    'tap-targets': ['mobile', 'Przyciski i linki za małe na palec', 'Łatwo kliknąć obok albo w sąsiedni link.', 2],
    'target-size': ['mobile', 'Przyciski i linki za małe na palec', 'Łatwo kliknąć obok albo w sąsiedni link.', 2],
    'color-contrast': ['mobile', 'Tekst słabo widoczny', 'Za mały kontrast koloru tekstu i tła — w słońcu na telefonie prawie nieczytelne.', 1],
    'image-alt': ['seo', 'Zdjęcia bez opisów', 'Google nie widzi, co jest na zdjęciach, więc nie pokaże ich w grafice. Czytniki ekranu też nie.', 1],
    'document-title': ['seo', 'Brak tytułu strony', 'Tytuł to niebieski link w wynikach Google. Bez niego Google wymyśla go sam.', 3],
    'meta-description': ['seo', 'Brak opisu w wynikach Google', 'Opis pod linkiem w Google zachęca do kliknięcia. Bez niego Google wycina przypadkowy fragment strony.', 2],
    'is-on-https': ['seo', 'Strona nie jest w pełni bezpieczna (https)', 'Przeglądarka może pokazywać „Niezabezpieczona”, a Google woli strony z certyfikatem SSL.', 3],
    'http-status-code': ['seo', 'Serwer zwraca błąd', 'Strona odpowiada kodem błędu — Google może jej nie zindeksować.', 3],
    'is-crawlable': ['seo', 'Strona zablokowana dla Google', 'Ustawienia mówią robotom Google, żeby jej nie indeksowały. Wtedy nie ma jej w wynikach wcale.', 3],
    'robots-txt': ['seo', 'Błędny plik robots.txt', 'Plik z instrukcjami dla Google ma błędy.', 1],
    'link-text': ['seo', 'Linki typu „kliknij tutaj”', 'Google nie wie, dokąd prowadzi link bez opisu.', 1],
    'crawlable-anchors': ['seo', 'Linki, których Google nie odczyta', 'Część linków jest zrobiona tak, że robot nie może za nimi pójść.', 1],
    'canonical': ['seo', 'Błędny adres kanoniczny', 'Google może uznać stronę za kopię innej.', 2],
    'hreflang': ['seo', 'Błędne oznaczenie wersji językowych', 'Google może pokazywać złą wersję językową.', 1],
    'html-has-lang': ['seo', 'Brak oznaczenia języka strony', 'Google i czytniki ekranu nie wiedzą, że strona jest po polsku.', 1],
    'errors-in-console': ['mobile', 'Błędy w kodzie strony', 'Coś na stronie nie działa poprawnie — czasem formularz, czasem mapa albo galeria.', 1],
    'inspector-issues': ['mobile', 'Błędy w kodzie strony', 'Przeglądarka zgłasza problemy, które mogą psuć działanie części strony.', 1],
    'label': ['mobile', 'Pola formularza bez opisów', 'Formularz trudniej wypełnić na telefonie i z czytnikiem ekranu.', 1]
  };
  var NAMES = { speed: 'Szybkość', mobile: 'Telefon', seo: 'Google (SEO)', gbp: 'Wizytówka Google' };

  function clean(v) { return (v || '').trim().replace(/\s+/g, '').replace(/^https?:\/\//i, '').replace(/\/+$/, ''); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lvl(v) { return v == null ? 'na' : v >= 90 ? 'ok' : v >= 50 ? 'mid' : 'bad'; }
  function sec(ms) { return (ms / 1000).toFixed(1).replace('.', ','); }
  function track(n, p) { if (window.ODNOVA) ODNOVA.track(n, p); }

  /* Jeden widok naraz: formularz → pomiar → wynik albo błąd. Pomiar pojawia się w miejscu formularza. */
  function show(el) { [form, run, res, fail].forEach(function (x) { x.hidden = x !== el; }); }
  function backToForm(empty) {
    show(form); if (empty) $('auUrl').value = '';
    $('auUrl').focus({ preventScroll: true }); if (!empty) $('auUrl').select();
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function progress() {
    var t0 = Date.now(), steps = run.querySelectorAll('li');
    clearInterval(timer);
    timer = setInterval(function () {
      var s = (Date.now() - t0) / 1000, p = Math.min(95, 100 * (1 - Math.exp(-s / 16)));
      $('auProg').style.transform = 'scaleX(' + p / 100 + ')'; $('auSec').textContent = Math.floor(s) + ' s';
      var k = s < 3 ? 0 : s < 14 ? 1 : s < 24 ? 2 : 3;
      steps.forEach(function (li, i) { li.className = i < k ? 'done' : i === k ? 'now' : ''; });
    }, 300);
  }

  function gbpScore() {
    var g = (form.querySelector('[name=gbp]:checked') || {}).value, r = +(form.querySelector('[name=rev]:checked') || {}).value;
    if (g === 'nie') return { v: 0, txt: 'brak wizytówki', g: g };
    if (g === 'tak') return { v: r >= 50 ? 100 : r >= 10 ? 85 : r >= 1 ? 60 : 40, txt: 'opinii: ' + (r >= 50 ? '50+' : r >= 10 ? '10–49' : r >= 1 ? '1–9' : '0'), g: g, r: r };
    return { v: null, txt: 'nie sprawdzono', g: g };
  }

  function analyse(j, url) {
    var lr = j.lighthouseResult, c = lr.categories, a = lr.audits;
    var perf = Math.round((c.performance.score || 0) * 100), seo = Math.round((c.seo.score || 0) * 100);
    var acc = c.accessibility ? Math.round((c.accessibility.score || 0) * 100) : perf;
    /* Lighthouse 13 zastąpił „viewport” audytem „viewport-insight”; brak danych nie może oznaczać błędu */
    var vpa = a.viewport || a['viewport-insight'], vp = !vpa || vpa.score == null || vpa.score >= .9, https = !a['is-on-https'] || a['is-on-https'].score === 1;
    var cls = a['cumulative-layout-shift'] ? Math.round((a['cumulative-layout-shift'].score || 0) * 100) : 100;
    var mobile = Math.round(.4 * (vp ? 100 : 0) + .3 * acc + .3 * Math.round((perf + cls) / 2));
    if (!https) seo = Math.min(seo, 60);
    var gb = gbpScore();
    var sc = { speed: perf, mobile: mobile, seo: seo, gbp: gb.v };
    var tw = 0, ts = 0;
    for (var k in sc) if (sc[k] != null) { tw += W[k]; ts += W[k] * sc[k]; }
    var total = Math.round(ts / tw);

    var seen = {}, issues = [];
    Object.keys(a).forEach(function (id) {
      var x = a[id];
      if (x.score == null || x.score >= .9 || x.scoreDisplayMode === 'notApplicable' || x.scoreDisplayMode === 'informative' && !T[id]) return;
      if (x.scoreDisplayMode === 'manual') return;
      var t = T[id];
      if (!t) return;
      if (seen[t[1]]) return; seen[t[1]] = 1;
      var w = t[3] * (x.score < .5 ? 2 : 1);
      issues.push({ id: id, area: t[0], title: t[1], why: t[2], val: x.displayValue || '', w: w });
    });
    if (gb.g === 'nie') issues.push({ area: 'gbp', title: 'Brak wizytówki w Mapach Google', why: 'Gdy ktoś szuka usługi „w pobliżu”, Google pokazuje najpierw mapę z wizytówkami. Bez niej firmy tam nie ma.', val: '', w: 6 });
    else if (gb.g === 'tak' && gb.r < 10) issues.push({ area: 'gbp', title: 'Za mało opinii w Google', why: 'Klienci porównują liczbę gwiazdek i opinii. Poniżej 10 opinii firma wygląda na nową lub mało popularną; prośbę o opinię da się zautomatyzować.', val: '', w: 4 });
    else if (gb.g === '?') issues.push({ area: 'gbp', title: 'Sprawdź wizytówkę Google', why: 'Wpisz w Google nazwę firmy z miastem. Jeśli po prawej nie ma karty z mapą, opiniami i godzinami otwarcia, tracisz klientów z map.', val: '', w: 2 });
    issues.sort(function (p, q) { return q.w - p.w; });

    var m = function (id) { return a[id] && a[id].numericValue; };
    return { url: url, host: url.replace(/^https?:\/\//, '').replace(/\/$/, ''), sc: sc, total: total, gb: gb, issues: issues,
      lcp: m('largest-contentful-paint'), fcp: m('first-contentful-paint'), bytes: m('total-byte-weight'), https: https, vp: vp,
      field: j.loadingExperience && j.loadingExperience.overall_category };
  }

  function verdict(t) {
    if (t >= 85) return ['Strona jest w dobrej formie', 'Technicznie jest dobrze — zostały drobiazgi. Jeśli mimo to mało osób dzwoni, problem leży raczej w treści i wyglądzie niż w technice.'];
    if (t >= 65) return ['Nieźle, ale klienci uciekają po drodze', 'Strona działa, ale kilka rzeczy kosztuje Cię pozycję w Google i część klientów z telefonu.'];
    if (t >= 45) return ['Strona wyraźnie odstaje od konkurencji', 'Na telefonie jest wolna lub niewygodna, a Google to widzi. Część poprawek da się zrobić na obecnej stronie, ale przy tylu punktach zwykle taniej wychodzi nowa.'];
    return ['Strona traci większość klientów z telefonu', 'Wolne ładowanie i braki dla Google sprawiają, że strona słabo pracuje na firmę. W tym stanie nowa strona to zwykle szybszy i tańszy ruch niż łatanie.'];
  }

  function tile(k, r) {
    var v = r.sc[k], d = '';
    if (k === 'speed') d = r.lcp ? 'Główna treść po ' + sec(r.lcp) + ' s' + (r.bytes ? ' · ' + (r.bytes / 1048576).toFixed(1).replace('.', ',') + ' MB' : '') : '';
    if (k === 'mobile') d = r.vp ? 'Dopasowana do ekranu' : 'Nie dopasowuje się do ekranu';
    if (k === 'seo') d = r.https ? 'Bezpieczne połączenie https' : 'Brak pełnego https';
    if (k === 'gbp') d = r.gb.txt;
    return '<div class="au-tile ' + lvl(v) + '"><p class="pk">' + NAMES[k] + '</p><p class="au-tv">' + (v == null ? '—' : v) + '<small>' + (v == null ? '' : '/100') + '</small></p><div class="au-tb"><i style="width:' + (v || 0) + '%"></i></div><p class="au-td">' + esc(d) + '</p></div>';
  }

  function item(i, n) {
    return '<li class="' + i.area + '"><span class="au-n">' + n + '</span><div><p class="au-it">' + esc(i.title) + (i.val ? ' <small>' + esc(i.val) + '</small>' : '') + '</p><p class="au-iw">' + esc(i.why) + '</p><p class="au-ia">' + NAMES[i.area] + '</p></div></li>';
  }

  function render(r, unlocked) {
    var v = verdict(r.total);
    $('auHost').textContent = r.host;
    $('auVerdict').textContent = v[0];
    $('auSummary').textContent = v[1];
    $('auTiles').innerHTML = ['speed', 'mobile', 'seo', 'gbp'].map(function (k) { return tile(k, r); }).join('');
    var ring = $('auRing'); ring.className = 'au-ring ' + lvl(r.total);
    var n = 0, to = r.total, el = $('auTotal');
    (function up() { n = Math.min(to, n + Math.max(1, Math.round(to / 30))); el.textContent = n; ring.style.setProperty('--v', n); if (n < to) requestAnimationFrame(up); })();
    var vis = unlocked ? r.issues : r.issues.slice(0, 2);
    $('auIssuesH').textContent = r.issues.length ? 'Znalazłem ' + r.issues.length + ' ' + (r.issues.length === 1 ? 'rzecz' : r.issues.length < 5 ? 'rzeczy' : 'rzeczy') + ' do poprawy' : 'Nie znalazłem poważnych problemów';
    $('auList').innerHTML = vis.map(function (i, k) { return item(i, k + 1); }).join('');
    var rest = r.issues.length - vis.length;
    $('auLock').hidden = unlocked;
    $('auLockT').textContent = rest > 0 ? 'Odblokuj pozostałe ' + rest + ' i plan poprawek' : 'Plan poprawek i 3 darmowe makiety na e-mail';
    $('auAfter').hidden = !unlocked;
  }

  function reportText(r) {
    return 'Audyt: ' + r.url + '\nWynik ogólny: ' + r.total + '/100\n' +
      ['speed', 'mobile', 'seo', 'gbp'].map(function (k) { return NAMES[k] + ': ' + (r.sc[k] == null ? '—' : r.sc[k]); }).join(' · ') +
      (r.lcp ? '\nGłówna treść (LCP, telefon): ' + sec(r.lcp) + ' s' : '') + (r.bytes ? ' · waga ' + (r.bytes / 1048576).toFixed(1) + ' MB' : '') +
      '\nWizytówka: ' + r.gb.txt + (r.field ? '\nDane z Chrome (prawdziwi użytkownicy): ' + r.field : '') +
      '\n\nDo poprawy:\n' + r.issues.map(function (i, k) { return (k + 1) + '. [' + NAMES[i.area] + '] ' + i.title + (i.val ? ' (' + i.val + ')' : ''); }).join('\n') +
      '\n\nPełny raport PageSpeed: https://pagespeed.web.dev/analysis?url=' + encodeURIComponent(r.url);
  }

  function audit(url) {
    show(run); $('auSite').textContent = url.replace(/^https?:\/\//, ''); progress();
    run.focus({ preventScroll: true }); run.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    var q = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed?strategy=mobile&locale=pl&url=' + encodeURIComponent(url) +
      ['performance', 'seo', 'accessibility', 'best-practices'].map(function (c) { return '&category=' + c; }).join('') + (PSI_KEY ? '&key=' + PSI_KEY : '');
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { ctl && ctl.abort(); }, 90000);
    track('audyt_start');
    fetch(q, ctl ? { signal: ctl.signal } : {}).then(function (r) { return r.json().then(function (j) { j.__s = r.status; return j; }); }).then(function (j) {
      clearTimeout(to); clearInterval(timer);
      if (!j.lighthouseResult) {
        var e = j.error || {}, why = j.__s === 429 ? 'Google PageSpeed ma teraz przeciążony limit zapytań.'
          : /FAILED_DOCUMENT_REQUEST|ERRORED_DOCUMENT_REQUEST|DNS|NO_FCP|unreachable/i.test(e.message || '') ? 'Strona nie odpowiedziała na czas albo blokuje automatyczny pomiar. To samo może widzieć Google.'
          : 'Google PageSpeed nie zwrócił wyniku dla tego adresu.';
        throw { why: why };
      }
      $('auProg').style.transform = 'scaleX(1)';
      last = analyse(j, j.id || url);
      render(last, false); show(res);
      res.scrollIntoView({ behavior: 'smooth', block: 'start' });
      track('audyt_wynik', { wynik: last.total });
    }).catch(function (e) {
      clearTimeout(to); clearInterval(timer);
      $('auFailWhy').textContent = (e && e.why) || 'Pomiar trwał za długo albo przerwało połączenie.';
      last = { url: url, host: url.replace(/^https?:\/\//, ''), failed: true };
      show(fail); fail.scrollIntoView({ behavior: 'smooth', block: 'start' }); track('audyt_blad');
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = clean($('auUrl').value);
    if (!v || !/\.[a-z]{2,}/i.test(v)) { $('auUrl').focus(); $('auUrl').setCustomValidity('Wpisz adres strony, np. twojafirma.pl'); $('auUrl').reportValidity(); return; }
    $('auUrl').setCustomValidity('');
    audit('https://' + v);
  });
  $('auUrl').addEventListener('input', function () { this.setCustomValidity(''); });
  form.querySelectorAll('[name=gbp]').forEach(function (i) { i.addEventListener('change', function () { $('auRev').disabled = form.querySelector('[name=gbp]:checked').value !== 'tak'; }); });
  $('auRev').disabled = true;
  $('auAgain').addEventListener('click', function () { backToForm(true); });
  $('auEdit').addEventListener('click', function () { backToForm(false); });
  $('auRetry').addEventListener('click', function () { audit(last.url); });
  $('auPrint').addEventListener('click', function () { track('audyt_pdf'); window.print(); });

  function lead(f, extra) {
    var em = f.email, btn = f.querySelector('button[type=submit]'), note = f.querySelector('.note');
    if (f.botcheck && f.botcheck.checked) return Promise.resolve();
    if (!em.value || !em.checkValidity()) { em.focus(); em.reportValidity && em.reportValidity(); return null; }
    var bt = btn.textContent; btn.disabled = true; btn.textContent = 'Wysyłam…';
    return ODNOVA.send(extra(em.value)).catch(function () {
      btn.disabled = false; btn.textContent = bt;
      if (note) note.innerHTML = 'Nie udało się wysłać. <a href="mailto:kontakt@odnovastudio.com?subject=' + encodeURIComponent('Audyt strony ' + last.host) + '">Napisz bezpośrednio</a>.';
      throw 0;
    });
  }

  $('auMail').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = this, mk = f.makiety.checked, r = last;
    var p = lead(f, function (em) {
      return { formularz: 'audyt', from_name: 'ODNOVA°studio — audyt strony', replyto: em, email: em, website: r.host,
        subject: 'Audyt: ' + r.host + ' — ' + r.total + '/100' + (mk ? ' · chce 3 makiety' : ''),
        message: (mk ? 'Prosi o 3 darmowe warianty nowej strony.\n\n' : 'Prosi tylko o raport (bez makiet).\n\n') + reportText(r),
        makiety: mk ? 'tak' : 'nie', wynik: r.total };
    });
    if (p) p.then(function () {
      render(r, true);
      $('auAfterT').textContent = 'Dziękuję! Pełny raport jest wyżej, kopię z kolejnością poprawek wyślę na ' + f.email.value + '.';
      $('auAfterD').textContent = mk ? 'Trzy warianty nowej strony dla ' + r.host + ' przygotuję w 2–3 dni, na telefon i komputer. Płacisz tylko za ten, który zaakceptujesz.'
        : 'Jeśli zechcesz zobaczyć, jak mogłaby wyglądać nowa strona, odpisz na maila z raportem — trzy warianty makiety są za darmo.';
      track('audyt_lead', { makiety: mk ? 'tak' : 'nie' });
    }).catch(function () {});
  });

  $('auManual').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = this, r = last;
    var p = lead(f, function (em) {
      return { formularz: 'audyt (ręczny)', from_name: 'ODNOVA°studio — audyt strony', replyto: em, email: em, website: r.host,
        subject: 'Audyt RĘCZNY: ' + r.host, message: 'Automatyczny pomiar się nie udał (' + $('auFailWhy').textContent + ').\nKlient prosi o raport na e-mail.\nWizytówka: ' + gbpScore().txt +
        '\nPageSpeed: https://pagespeed.web.dev/analysis?url=' + encodeURIComponent(r.url) };
    });
    if (p) p.then(function () {
      f.classList.add('sent'); f.querySelector('button').textContent = 'Wysłane ✓';
      f.querySelector('.note').textContent = 'Dziękuję! Raport dla ' + r.host + ' wyślę na ' + f.email.value + ', zwykle w ciągu 24 godzin.';
      track('audyt_lead', { makiety: 'reczny' });
    }).catch(function () {});
  });

  var pre = new URLSearchParams(location.search).get('url');
  if (pre) {
    $('auUrl').value = clean(pre).slice(0, 120);
    /* start=1: ktoś wpisał adres już na stronie głównej albo we wpisie, więc nie każ mu klikać drugi raz */
    if (new URLSearchParams(location.search).get('start') === '1' && /\.[a-z]{2,}/i.test(clean(pre))) audit('https://' + clean(pre).slice(0, 120));
  }
})();
