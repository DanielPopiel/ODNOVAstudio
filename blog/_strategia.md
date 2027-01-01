# Blog ODNOVA°studio — strategia SEO i instrukcja dla automatu

Plik nie jest publikowany (katalogi/pliki z `_` GitHub Pages pomija). Czyta go zaplanowane zadanie, które co tydzień pisze nowy wpis.

## Cel
Ruch organiczny z Google od właścicieli firm, którzy szukają strony, widoczności w Google, marketingu i (w przyszłości) automatyzacji. Każdy wpis kończy się CTA „darmowa makieta”. Mierzymy zapytaniami z formularza/WhatsAppa, nie odsłonami.

## Zasady wpisu (każdy, bez wyjątku)
1. **Jedna główna fraza** + 3–6 pobocznych; fraza w tytule, pierwszym akapicie, w jednym H2 i w `slug`.
2. **Intencja zgodna z frazą.** Przed pisaniem sprawdź top 10 w Google (WebSearch) i napisz coś pełniejszego i konkretniejszego niż najlepszy wynik: liczby, tabele, listy kontrolne, przykłady z branż.
3. **Długość: 1 800–3 500 słów** dla poradników, ale bez lania wody — każdy akapit odpowiada na pytanie.
4. **Struktura:** krótka odpowiedź na górze (lead + tabela), potem H2 z pytaniami, które ludzie zadają; sekcja FAQ (4–6 pytań) w front matter — trafia do danych strukturalnych FAQPage.
5. **E-E-A-T:** pisz z perspektywy praktyka (Daniel robi strony dla kancelarii, firm budowlanych, gabinetów, hoteli, siłowni). Nie wymyślaj case studies ani liczb; dane rynkowe tylko z wyszukanych źródeł, sparafrazowane. Ceny ODNOVA tylko z `index.html` (sekcja Oferta).
6. **Linkowanie wewnętrzne:** min. 2 linki do innych wpisów z bloga (gdy istnieją) i 1 do `/#zamow`. Gdy nowy wpis pasuje do starszego, dopisz w starszym link do nowego.
7. **Nie** wspominaj, że autor jest pilotem; nie używaj zdjęć twarzy.
8. Język: polski, „Ty” do czytelnika, krótkie zdania, bez korpomowy i bez emoji.
9. `description` ≤ 155 znaków, `seo_title` ≤ 60 znaków.

## Strony usług (lejek zakupowy) — nie dublować wpisami
Frazy zakupowe „strona internetowa dla <branży>” mają własne podstrony usług (źródła: `_strony/*.md`, budowane tym samym `blog/_build.py`):
`/strony-internetowe-warszawa/`, `/strona-internetowa-dla-kancelarii/`, `/strona-internetowa-dla-firmy-budowlanej/`, `/strona-internetowa-dla-gabinetu-stomatologicznego/`, `/strona-internetowa-dla-biura-rachunkowego/`, `/strona-internetowa-dla-hotelu/`, `/strona-internetowa-dla-silowni/` oraz kalkulator `/kalkulator-strony-internetowej/`.
- Wpis blogowy o branży z mapy fraz ma mieć **inną, informacyjną intencję** (np. „co musi mieć strona kancelarii — przepisy i lista kontrolna”, „jak gabinet może informować o usługach w internecie”) i **zawsze linkować do podstrony usługi tej branży**. Nie powtarzaj w tytule frazy podstrony usługi.
- Każdy nowy wpis linkuje do kalkulatora albo do pasującej podstrony usługi (oprócz `/#zamow`).
- Nową branżę dodajesz jako `_strony/<slug>.md` (wzór: istniejące pliki) i link w stopce `index.html` (kolumna „Strony dla branż”) oraz w `FOOT` w `_build.py`.

## Dane z Ubersuggest (PL, mies., 2.12.2026)
tworzenie stron internetowych 4400 · strony internetowe warszawa 1000 · strona internetowa cena 880 · strona internetowa dla firmy 480 · tworzenie stron internetowych warszawa 390 · tworzenie stron internetowych cennik 320 · tworzenie stron internetowych <miasto> 170–390 (poznań 320, rzeszów/wrocław/bydgoszcz 260, łódź/siedlce/szczecin 210, kraków/katowice/lublin/toruń 170) · tworzenie stron internetowych dla firm 170 · strona dla kancelarii 30.


## Kolejka nowych podstron usług (piątkowy przebieg automatu, jedna na raz)
Hub `/tworzenie-stron-internetowych/` (fraza 4 400/mies.) linkuje do wszystkich podstron — każdą nową dopisz w jego sekcji „Strony dla branż”.
- [x] tworzenie-stron-internetowych-poznan → `/tworzenie-stron-internetowych-poznan/`
- [x] tworzenie-stron-internetowych-wroclaw → `/tworzenie-stron-internetowych-wroclaw/`
- [x] tworzenie-stron-internetowych-krakow → `/tworzenie-stron-internetowych-krakow/`
- [x] tworzenie-stron-internetowych-lodz → `/tworzenie-stron-internetowych-lodz/`
- [x] tworzenie-stron-internetowych-katowice → `/tworzenie-stron-internetowych-katowice/`
- [x] tworzenie-stron-internetowych-bydgoszcz (+ Toruń) → `/tworzenie-stron-internetowych-bydgoszcz/` (260/mies.; „strony internetowe toruń” 390/mies.)
- [ ] tworzenie-stron-internetowych-lublin
- [ ] tworzenie-stron-internetowych-rzeszow
- [ ] tworzenie-stron-internetowych-siedlce
- [ ] strona-internetowa-dla-firmy-transportowej
Zasada stron miejskich: NIE kopiuj szablonu z podmienioną nazwą miasta (Google traktuje to jako doorway pages). Każda ma mieć unikalną treść: specyfikę lokalnego rynku i branż w tym mieście (sprawdź w sieci), dzielnice i okoliczne miejscowości, jak wygląda współpraca zdalna, lokalne FAQ; min. 900 słów. Nie wymieniaj z nazwy leadów, dla których robiono makiety (to nie są klienci) — w `examples` tylko 4 wdrożone realizacje.

## Mapa fraz (kolejka — bierz pierwszą nieodhaczoną z najwyższym priorytetem)
Priorytet: **A** = intencja zakupowa / blisko oferty, **B** = poradnik, który buduje zaufanie, **C** = przyszłe usługi.

### Klaster: strony (`cluster: strony`)
- [x] A ile kosztuje strona internetowa → `/blog/ile-kosztuje-strona-internetowa/` (filar)
- [x] A strona internetowa dla małej firmy — co musi mieć (lista kontrolna) → `/blog/strona-internetowa-dla-malej-firmy/`
- [x] A strona internetowa dla kancelarii adwokackiej / radcy prawnego (wpis informacyjny: reklama kancelarii prawnej, 70/mies.) → `/blog/reklama-kancelarii-prawnej/`
- [x] A strona internetowa dla firmy budowlanej (wpis informacyjny: marketing firmy budowlanej, 70/mies.; podstrona usługi już istnieje) → `/blog/marketing-firmy-budowlanej/`
- [x] A strona dla gabinetu stomatologicznego (wpis informacyjny: reklama gabinetu stomatologicznego, 50/mies.) → `/blog/reklama-gabinetu-stomatologicznego/`
- [x] A strona dla biura rachunkowego (wpis informacyjny: reklama biura rachunkowego, 140/mies.; jak pozyskać klientów do biura rachunkowego 110/mies.) → `/blog/reklama-biura-rachunkowego/`
- [x] A strona dla hotelu / pensjonatu (wpis informacyjny: prowizja booking, 210/mies.) → `/blog/prowizja-booking/`
- [x] A strona dla siłowni / klubu fitness (wpis informacyjny: reklama siłowni, 40/mies.) → `/blog/reklama-silowni/`
- [ ] B WordPress czy strona statyczna — co wybrać dla firmy
- [ ] B przebudowa strony internetowej — kiedy warto i jak nie stracić pozycji w Google
- [ ] B jak napisać teksty na stronę firmową (z szablonem)
- [ ] B strona one page czy kilka podstron
- [ ] B domena i hosting — jak wybrać i nie przepłacić przy odnowieniu
- [ ] B ile trwa zrobienie strony internetowej

### Klaster: Google (`cluster: google`)
- [x] A audyt wizytówki Google — jak sprawdzić i poprawić profil firmy (fraza główna: optymalizacja wizytówki google 170/mies., audyt wizytówki google 30/mies., wizytówka google pozycjonowanie 210/mies.) → `/blog/optymalizacja-wizytowki-google/`
- [x] A wizytówka Google — jak założyć i zweryfikować profil firmy (krok po kroku) → `/blog/jak-zalozyc-wizytowke-google/`
- [x] A jak wypozycjonować firmę lokalnie (Mapy Google + strona) (fraza główna: pozycjonowanie lokalne 720/mies.) → `/blog/pozycjonowanie-lokalne/`
- [x] A ile kosztuje pozycjonowanie strony dla małej firmy (fraza główna: ile kosztuje pozycjonowanie strony 390/mies.; pozycjonowanie strony cena 1000/mies., pozycjonowanie stron cennik 880/mies.) → `/blog/ile-kosztuje-pozycjonowanie-strony/`
- [ ] B Google Search Console dla właściciela firmy — 3 raporty, które trzeba sprawdzać
- [ ] B dlaczego mojej strony nie ma w Google (indeksowanie)
- [ ] A jak zdobywać opinie Google od klientów legalnie (szablony wiadomości; GSC: „opinie google legalne pozyskiwanie” poz. 18; linkuj do /opinie-google/)
- [ ] B SEO a AI Overviews — jak firma ma być widoczna w odpowiedziach AI
- [ ] B szybkość strony i Core Web Vitals po ludzku

### Klaster: marketing (`cluster: marketing`)
- [ ] C reklama na Facebooku i Instagramie dla małej firmy — budżet i pierwsze kroki
- [ ] C Google Ads czy pozycjonowanie — co wybrać na start
- [ ] C cold mailing do firm — jak pisać, żeby odpisywali (i co mówi prawo)
- [ ] C jak mierzyć, czy strona przynosi klientów (formularz, telefon, WhatsApp)

### Klaster: automatyzacje (`cluster: automatyzacje`)
- [ ] C automatyzacja w małej firmie — 10 procesów, które AI zrobi za Ciebie
- [ ] C chatbot na stronę firmową — czy warto i ile kosztuje
- [ ] C automatyczne przypomnienia o wizytach i opinie po usłudze
- [ ] C KSeF i faktury — automatyzacja dla jednoosobowej firmy

Nowe frazy dopisuj na koniec właściwego klastra, gdy wyjdą z Search Console (zapytania z wyświetleniami, ale bez dedykowanego wpisu) albo z sekcji „Podobne pytania” w Google.

## Procedura automatu (co tydzień)
**Poniedziałek i czwartek: wpis na blog. Środa: dopalanie istniejących stron (sekcja niżej). Piątek: jedna podstrona z „Kolejki nowych podstron usług” (gdy kolejka pusta — wpis na blog).** Po publikacji przygotuj krótki post na Facebook ODNOVAstudio (3–5 zdań, hook w 1. zdaniu, link) i dołącz go do podsumowania dla Daniela — publikuje go sam.
1. `git pull`, przeczytaj ten plik i listę istniejących wpisów w `blog/_posty/`.
2. Wybierz frazę (najwyższy priorytet, pierwsza nieodhaczona). Zrób 4–8 wyszukiwań: top wyniki, „podobne pytania”, aktualne ceny/dane.
3. Napisz `blog/_posty/RRRR-MM-DD-<slug>.md` wg zasad wyżej.
4. Dopisz linki wewnętrzne w 1–2 starszych wpisach.
5. Odhacz frazę tutaj (`[x]` + adres).
6. `python3 blog/_build.py` — musi przejść bez błędów; sprawdź wygenerowany HTML (tytuł, description, JSON-LD).
7. **Materiały do obiegu** — zapisz `blog/_social/RRRR-MM-DD-<slug>.md` (katalog z `_`, nie publikuje się) z trzema blokami:
   - **Post na Facebooka ODNOVAstudio**: 3–6 krótkich zdań z jednym konkretem z wpisu (liczba, błąd, lista), bez emoji-ozdobników, bez wspominania, że Daniel jest pilotem, link do wpisu z `?utm_source=facebook&utm_medium=social&utm_campaign=blog`. Do tego propozycja grafiki (1 zdanie: co na niej napisać).
   - **Fragment do cold maila**: 1–2 zdania „przy okazji — napisałem poradnik o …” z linkiem `?utm_source=mail&utm_medium=email&utm_campaign=blog`, dopasowany do branż, do których wpis pasuje.
   - **Do kogo pasuje**: lista branż z kampanii, którym warto podlinkować wpis.
   Od 4.12.2026 post planuje osobne zadanie „ODNOVA – post FB z bloga” (Chrome na laptopie Daniela, Meta Business Suite, zaplanowany na 12:30 tego samego dnia) — automat SEO **zawsze** zapisuje ten plik, sam niczego na Facebooku nie publikuje.
8. Commit na `main` z opisem „Blog: <tytuł>” i push (Daniel zatwierdził automatyczną publikację).
9. Wyślij Danielowi krótkie podsumowanie: tytuł, fraza, link, a pod spodem gotowy tekst posta na FB i fragment do cold maila (do skopiowania).

## Dopalanie istniejących stron (środa, od 23.12.2026)
Zamiast nowego wpisu popraw 1–2 strony, które Google już pokazuje.
1. Windsor.ai, connector `searchconsole`, konto `https://www.odnovastudio.com/`, ostatnie 28 dni, pola query, page, clicks, impressions, position (oraz to samo bez query).
2. Wybierz strony wg kolejności: (a) pozycja 8–20 i co najmniej 10 wyświetleń, (b) pozycja 20–40 na frazę zakupową („tworzenie stron…”, „strona internetowa… cennik/cena”), (c) dużo wyświetleń bez kliknięć na pozycji ≤10 — wtedy popraw tylko tytuł i opis. Średnia pozycja z kilku wyświetleń nic nie znaczy.
3. Dopisz sekcję (H2/H3) odpowiadającą na zapytania, na które strona się wyświetla, a których nie omawia. Dodaj 2–3 linki do niej z innych stron. Ustaw `updated`. Nie zmieniaj `slug`. Nie ruszaj tej samej strony częściej niż co 3 tygodnie.
4. Zapisz w „Dzienniku dopalania”: data, strona, pozycja i wyświetlenia przed zmianą, co zmieniono. Przy kolejnym przebiegu porównaj z zapisem sprzed 3+ tygodni i dopisz efekt.
5. Zapytania bez dobrej strony dopisz do mapy fraz. Nie celuj w kupowanie opinii.

### Dziennik dopalania
- 23.12.2026 · reklama gabinetu stomatologicznego · poz. 15,9 / 39 wyśw. · sekcja „Jak reklamować gabinet dentystyczny”, nowy tytuł
- 23.12.2026 · reklama kancelarii prawnej · poz. 55,1 / 378 wyśw. · sekcja „Płatna reklama usług prawnych”
- 23.12.2026 · Wrocław · poz. 34,9 / 42 wyśw. · cennik w tytule i H2, sekcje „tania strona” i „WordPress”
- 23.12.2026 · Kraków poz. 38,8 / 6, Poznań poz. 58,3 / 10, Łódź brak danych · cennik w tytule i H2
- 30.12.2026 · reklama biura rachunkowego · poz. 15,0 / 16 wyśw. (fraza główna 18,9 / 10; „jak reklamować biuro rachunkowe” 5, „skuteczna reklama…” 17) · sekcja „Jak reklamować biuro rachunkowe: co odróżnia dobrą reklamę od przeciętnej” (tabela słaba/lepsza wersja w 6 kanałach, hasła do unikania), frazy w keywords; linki z podstrony biura, pozycjonowania lokalnego
- 30.12.2026 · reklama siłowni · poz. 14,3 / 11 wyśw. („reklama klubu fitness” 18 / 3, „reklama w klubach fitness” 29 / 2) · sekcja „Reklama w klubie fitness: co pokazać na miejscu i czy sprzedawać powierzchnię”; linki z podstrony siłowni, pozycjonowania lokalnego, /opinie-google/
- Do sprawdzenia przy następnym przebiegu: podstrona biura rachunkowego poz. 10,9 / 12 i hotelu poz. 11 / 6 („strona dla pensjonatu” 17,7) — blisko top 10.

## Pomiar źródeł zapytań
Każde zgłoszenie z formularzy (strona główna, podstrony usług, kalkulator) ma w mailu z web3forms pola `zrodlo_strona` (skąd wysłano), `zrodlo_wejscie` (strona odsyłająca, np. wpis z bloga albo google.com) i `zrodlo_utm`. Skrypt: `/odnova.js` (bez cookies, nic nie zapisuje w przeglądarce). Kliknięcia WhatsApp/e-mail/telefon i użycie kalkulatora trafiają do analityki, jeśli na stronach zostanie dodany skrypt GA4/Plausible/GoatCounter — kod zdarzeń już jest. Linki do wpisów w postach i mailach zawsze z UTM (wyżej), żeby było widać, który kanał przyprowadził klienta.

## Analityka odwiedzin
Cloudflare Web Analytics (witryna www.odnovastudio.com, bez cookies) — beacon w `index.html`, `polityka-prywatnosci.html`, `en/` i w szablonie `_build.py` (wszystkie wpisy i podstrony usług). Nowe ręcznie pisane strony: dodać ten sam skrypt `static.cloudflareinsights.com/beacon.min.js`.
Facebook ODNOVAstudio jest w `sameAs` danych strukturalnych i w stopkach.

## Pomiar (co miesiąc)
Search Console → Skuteczność → filtr strony `/blog/`: wyświetlenia, kliknięcia, średnia pozycja per wpis. Wpisy z pozycją 8–20 aktualizuj w pierwszej kolejności (dopisz sekcje odpowiadające na zapytania, które już dają wyświetlenia) — to najszybsza droga do kliknięć.

## Darmowy audyt strony (/darmowy-audyt-strony/) — od 2.12.2026

- Źródło: `_strony/audyt.html` (treść), `/audyt.js` (logika), style w `blog/blog.css` (sekcja „darmowy audyt strony”), render w `blog/_build.py` (`render_audyt`).
- Pomiar: Google PageSpeed Insights API (telefon). Klucz w `audyt.js` → `PSI_KEY` działa od 23.12.2026 (Google Cloud, projekt „Claude MCP”, ograniczony do PageSpeed i www.odnovastudio.com, więc nie działa na localhost). Przy błędzie strona przechodzi w tryb „sprawdzę ręcznie”.
- Wynik: szybkość 30%, telefon 25%, SEO 25%, wizytówka 20% (z odpowiedzi użytkownika). Lista problemów: słownik `T` w audyt.js.
- Lead: web3forms → kontakt@, temat „Audyt: domena — XX/100 · chce 3 makiety” albo „Audyt RĘCZNY: domena”. W treści pełna lista punktów i link do PageSpeed.
- Link w menu (podstrony i blog) i stopce. Linkuj z wpisów: „sprawdź swoją stronę w darmowym audycie”. Można podawać adres w linku: `/darmowy-audyt-strony/?url=firma.pl` (pole wypełni się samo — przydatne w cold mailach).

## Popyt i akcja po wejściu (badanie 23.12.2026)
Google Trends, Polska, 12 mies., średnia względem „tworzenie stron internetowych” = 100: pozycjonowanie stron ~470, wizytówka google ~160, projektowanie stron ~45, audyt seo ~28, automatyzacja procesów ~15, audyt strony ~4, audyt strony internetowej, automatyzacja firmy i chatbot na stronę ~0. „Agent ai” (~900) i „opinie google” (~2 500) to głównie zapytania informacyjne albo kupowanie opinii.
- **Ruch ściągamy** na: tworzenie stron (miasta, cena, branże) i wizytówkę Google. „Pozycjonowanie stron” zbyt trudne przy obecnej domenie.
- **Audyt i automatyzacje nie są źródłem ruchu**, tylko akcją po wejściu. Nie pisać wpisów pod „automatyzacja firmy” ani „chatbot na stronę”.
- Strona główna: jeden formularz (makiety), a zaraz pod hero lista „W czym Ci pomóc?” (`#oferta`): strona → formularz, Mapy i reklama → WhatsApp, Google → audyt, ręczna praca → analiza. Bez wyskakujących okien i bez drugiego formularza (decyzja Daniela 23.12: „za dużo tego”). Przykłady stron tylko w hero i Realizacjach. Sekcja „Nudna robota robi się sama” (`#automaty`) pokazuje automatyzacje w pięciu animowanych kafelkach; ceny muszą się zgadzać z `_strony/automatyzacje.html`. Link `/?url=firma.pl` wypełnia adres w formularzu.
- Sekcja `#automaty` (uwaga Daniela 23.12: „za dużo się dzieje”): lista 5 spraw i jedna scena; rusza się tylko wybrana, raz. Nazwy zrozumiałe dla właściciela firmy („Klienci”, nie „CRM”), pojęcie fachowe najwyżej w opisie. Bez ciemnego tła pod tekstem.
- `/automatyzacje/`: natychmiastowa analiza (`/automat.js`): rozpoznaje narzędzia na stronie z PageSpeed `network-requests`, reguły w `pick()`, ceny w `K` muszą się zgadzać z klockami w `_strony/automatyzacje.html`.
- Audyt startuje sam z `?start=1&url=firma.pl` (cold maile: bez `start=1` tylko wypełnia pole).
- Wpisy: pole `akcja:` w front matter (`makieta` / `audyt` / `automat`); bez niego decyduje klaster. Każdy nowy wpis ustawia akcję pasującą do intencji czytelnika.
- Automatyzacje, Google Trends 23.12.2026 (PL, 12 mies., „automatyzacja procesów” = 1): faktury ksef ok. 180, crm ok. 90, n8n ok. 50, chatbot ok. 30, mailing i asystent ai po ok. 8–9, system rezerwacji 2; automatyzacja maili, faktur, sprzedaży, ocr faktur, voicebot ok. 0. Wartości orientacyjne (małe liczby), spora część zapytań o CRM i KSeF jest informacyjna. Wniosek: nazywać usługi po rzeczy („prosty CRM”, „faktury i KSeF”, „czat na stronę”, „rezerwacje”), nie „automatyzacja X”.
