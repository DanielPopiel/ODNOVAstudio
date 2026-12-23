# PicTic (pictic.pl) – facelift sklepu z obrazami na płótnie

**Status (9.12.2026):** zimny lead, pomysł Daniela. Jedna wersja: `p/pictic/`. Klient jeszcze nie widział.

## Obecna strona
WordPress + WooCommerce, motyw WoodMart, wykonawca MaxBrand.net. Obrazy kwadratowe 50–100 cm: 197/257/297/347/397 zł. Blog aktywny (kilka wpisów tygodniowo). Kontakt: info@pictic.pl, +48 729 911 011, pn–pt 10–17.
Słabości: angielski baner „FREE SHIPPING… $150” przy cenach w zł, „Obraz na zamówienie” bez cen, przykładów i formularza, duplikaty nazw (Echo Ciszy ×2), brak adresu/NIP.

## Kierunek
Facelift, nie nowa platforma: logo, kolory, WordPress, WooCommerce i blog zostają. „Wow” = przymierzalnia „Przymierz obraz na swojej ścianie” (skala względem sofy 220 cm, kolory ścian, własne zdjęcie lokalnie, przeciąganie) + hero sterowane przewijaniem (ten sam pokój, 4 obrazy, zmienia się kolor ściany).

## System
- Logo: oryginalny PNG 148 px, powiększony ×4 z alfą (`img/logo.png`, `img/logo-jasne.png` na ciemne tło). Poprosić o wektor.
- Kolory: tusz #1a1918, czerwień z logo #eb2f3e → przyciski #d42634, ciemne sekcje #161514/#23211f, papier #f4f3f0. Tło hero = kolor ściany ze zdjęcia: beż #9c9186, terakota #84513d, szałwia #4c514a, grafit #2e2e2c.
- Kroje: **Brygada 1918** (600, nagłówki) + **Figtree** (tekst). Red Hat Display odrzucony przez Daniela 9.12 („nie podoba mi się ta czcionka”), wybrał D · Brygada 1918 z 4 propozycji.
- Wnętrze: prawdziwe zdjęcie salonu z Gemini (ta sama sofa bouclé 220 cm w 4 kolorach ścian: `Documents\Claude\Pictic\gemini\salon-1..4.jpg`). Rysowana sofa SVG odrzucona 9.12 („tandetnie, taka animowana”). Pliki: `img/salon-N.webp` (przymierzalnia), `-m` (telefon), `-w` (hero desktop: boki dobudowane rozciągnięciem krawędzi, `narzedzia/wnetrza_szerokie.py`). Geometria: sofa środek 0,508 / szer. 0,683 szer. kadru / oparcie 0,60 wys. (wersja -w: 0,5145 / 0,4137). Obraz wisi 24 cm nad oparciem, w hero 70×70 cm.
- Rytm: hero ściana → biała (pokoje) → ciemna (przymierzalnia) → papier (bestsellery) → ciemna (tematy) → biała (zamówienie) → ciemna (opinie) → biała (blog) → czerwony newsletter → ciemna stopka.
- Zdjęcia: pliki v0 przycięte do 7–83,5% (bez plakietki PIC TIC w rogu); znaki wodne „pictic” zostają (przy wdrożeniu pliki bez znaków).
- Budowa obrazków: `Documents\Claude\Pictic\narzedzia\assets.py`.

## Wdrożenie (do wyceny)
Facelift na WoodMart: motyw potomny + własne style, nowa strona główna, karta produktu z „Przymierz”, strona „Na zamówienie” z formularzem. Moduł przymierzalni jako osobny dodatek (shortcode/wtyczka czytająca warianty WooCommerce).

## Runda 2 (9.12) – po uwagach Daniela
- Krój i sofa jak wyżej. Hero: tekst biały na zdjęciu z przyciemnieniem od lewej, pasek zaufania przeniesiony pod hero (osobny biały pas).
- Karta produktu jako `<dialog>` (klik w nazwę bestsellera, link `#obraz-PTxxxxxx`): galeria W skali / Obraz / Aranżacja / Detal, rozmiary z cenami, „Przymierz” przenosi do przymierzalni, przyklejony koszyk na telefonie.
- Strona dla klienta `p/pictic/przed-po/`: suwak obecna strona vs nowa (komputer i telefon). Zrzuty: `narzedzia/zrzut_stary.py` (Chrome z oknem – bez okna obrazki WoodMart się nie ładują), potem `narzedzia/przed_po.py`.

## Runda 3 (9.12) – „za duża zmiana”
- Daniel: krój Brygada „nie wygląda profesjonalnie”, czerwień to za duża zmiana – wracamy do systemu obecnej pictic.pl: **Montserrat** (nagłówki, jak w WoodMart) + **Lato** (tekst), akcent **złoto #b59f75** (przyciski przyciemnione do #84704b dla kontrastu białego napisu, najechanie #635a42 – z oryginału). Czerwień zostaje tylko w logo.
- Hero: obraz sam dobiera rozmiar 90/80/70/50 cm, żeby zawsze był odstęp ≥40 px od menu i od kolumny tekstu (wcześniej na niższych ekranach wchodził pod menu); podpis pokazuje rozmiar i cenę.
- Przymierzalnia: miniatury 240 px (`-p-t.webp`, ok. 10 KB), duże pliki 720 px q74 (ok. 80 KB) wczytywane w tle; do czasu wczytania widać miniaturę.

## Runda 4 (9.12) — kroje
- Daniel: Montserrat + Lato „nadal nie wygląda profesjonalnie”. Pokazane 15 par (plansze w Documents\Claude\Pictic\zrzuty\kroje-plansza*.jpg, skrypty narzedzia/kroje.py, kroje2.py).
- Sprawdzone u liderów: Sotheby's Mercury + Benton Sans, Christie's Arizona Serif/Sans, Gagosian Minion + GT America, The Poster Club Epicene + Visuelt, Postera Didot + Barlow — szeryf w nagłówkach + grotesk w tekście.
- Wybrane: **G — Source Serif 4 (nagłówki, waga 500) + Schibsted Grotesk (tekst)**, odpowiednik Sotheby's. Kolorystyka złota bez zmian. Nagłówki z text-wrap:balance (bez sierot „miesiącu.”).

## Runda 5 (9.12) — opinie i ruch
- Opinie krojem pisanym **Caveat** (Daniel: „fajną czcionką, trochę pisaną”); podgląd 6 krojów pisanych: Documents\Claude\Pictic\zrzuty\opinie-kroje.jpg (Kalam, Marck Script, Dancing Script, Shadows Into Light Two, Patrick Hand jako alternatywy).
- Lekkie odsłanianie przy przewijaniu (Daniel: „żeby coś się więcej działo”): nagłówki sekcji, karty bestsellerów, tematy, kroki, opinie, blog, newsletter wjeżdżają 24 px z opóźnieniem po kolei; zdjęcia pokoi odsłaniają się kurtyną od dołu z lekkim oddaleniem; gwiazdki w opiniach wypełniają się od lewej. Bez JS i przy reduced-motion wszystko widoczne. Test: narzedzia/animacje_test.py.
- Sekcja „Albo zacznij od tematu” (Daniel: „niedopracowana, prosta”): przerobiona na galeryjny indeks jak u domów aukcyjnych: duże nazwy tematów Source Serif po lewej, po najechaniu nazwa odjeżdża w prawo w złocie ze złotą kreską, a po prawej duży podgląd obrazu (przenikanie, cień jak zawieszone płótno) z „Zobacz obrazy →”. Na telefonie lista z miniaturami po prawej, bez podglądu.
- Runda 6 (9.12) gęstość: Daniel „za dużo pustych przestrzeni i przewijania, czcionka za duża, mało informacji”. Odstępy sekcji 150→104 px, h2 max 2,6 rem, tekst 1 rem, tematy mniejsze, hero 300→240 vh. Nowa sekcja „O sklepie” (#o-sklepie) przed newsletterem: tekst SEO z pictic.pl skrócony do 6 bloków (h3 + akapit) + linki do kategorii pomieszczeń jako pigułki.

## Runda 7 – po audycie UX przed mailem (11.12.2026)
- Ścieżka zakupu: „Dodaj do koszyka” (karta, pasek mobilny, przymierzalnia) otwiera mini-koszyk z boku (lista, suma, „Przejdź do kasy” → pictic.pl/koszyk/), licznik na ikonie. Powód: wcześniej przycisk wyrzucał na starą stronę – efekt znikał w ostatnim kroku.
- Konkrety z regulaminu pictic.pl (nic nie zgadujemy): wysyłka w 3–5 dni roboczych, płatność przelewem lub HotPay – przy cenie, w karcie, w pasku zaufania (zamiast „Bezpieczne płatności”).
- Przymierzalnia: desktop – miniatury 6×2, CTA „Dodaj do koszyka · cena” mieści się na ekranie; telefon – pasek miniatur tuż pod sceną (display:contents + order), potem ściana, nazwa, cena, rozmiar.
- „Przymierz” na kartach bestsellerów zawsze widoczny z napisem (też na telefonie). Wyszukiwarka zostaje na 390 px, w menu mobilnym pole „Szukaj obrazu”.
- Plakietka „pictic PL” zamalowana w 6 aranżacjach szablonu v7 (assets.py → unbadge). NIP [uzupełnić] usunięty ze stopki. Pogrubienia SEO → linki do kategorii. Opinie na telefonie przewijane w bok. Formularz: focus-visible, nazwy plików, zdanie o zdjęciach + polityka prywatności. Voucher jako karta „200 zł”. Domyślny rozmiar w karcie 90 (jak hero i przymierzalnia); usunięte zmyślone „najczęściej wybierany”.

## W2 Katalog (12.12.2026)
- `p/pictic-w2/` – druga wersja strony w języku katalogu aukcyjnego z hero B (Daniel: „b jest fajne, zróbmy taką wersję”). Kolory jak W1 (papier/tusz/grafit, złoto #b59f75, przyciski #84704b), czerwień tylko w logo. Kroje: **Familjen Grotesk** (nagłówki, tekst) + **Newsreader** (nazwy obrazów, cytaty, kursywa tylko w H1 hero).
- Kolejność: hero B (bez zmian układu; domyślnie 90 cm/347 zł, obraz max 820 px bo pliki mają 720 px, kontrast numeru pozycji) → ciemny pasek warunków (3–5 dni, 14 dni zwrotu, blejtram, przelew/HotPay) → Bestsellery jako katalog (karty z kodem PT, cienkie linie siatki, „50–100 cm · od 197 zł” jedną linią, „Przymierz” zawsze widoczny) → Podgląd na ścianie (ciemna, plansza ze sceną + karta katalogowa Nr/Nazwa/Technika, rozmiary, ściany, 12 miniatur z kodami) → Indeks katalogu (biała: według tematu / według wnętrza + duży podgląd) → Na zamówienie + voucher (ciemna, formularz jak arkusz zlecenia) → Opinie (papier, cytaty Newsreader) → Inspiracje (ciemna) → O sklepie (papier) → stopka z newsletterem.
- Różnice wobec W1: brak salonu w hero i sekcji „pokoje” (pokoje weszły do indeksu), nagłówki sekcji z linią nad tytułem zamiast kart z cieniem, kwadratowe przyciski i segmentowe rozmiary jak w pasku hero, ruch tylko w hero + odsłanianie nagłówków i kart katalogu. Funkcje te same: koszyk (hero, karta, przymierzalnia), karta `<dialog>` z #obraz-PT…, własne zdjęcie pokoju, formularz z RODO.

### Hero C „Ściana w ruchu” – runda 2 (12.12.2026)
- Styki salonów: zamiast przenikania kolorów jedna panorama `p/pictic-hero-c/img/sciana.webp` (+ `-m` na telefon) z narożnym wysunięciem ściany (pilaster 22 cm, cień rzucany w prawo) – kolor zmienia się na narożniku jak przy ścianie akcentowej. Skrypt: `Claude/Pictic/narzedzia/hero_c_sciany.py`. Podłoga przenika się na szerokim odcinku (boki kadrów to poziome smugi desek).
- Nagłówek: Hedvig Letters Serif (plansza `zrzuty/hero-c/kroje.jpg`; odrzucone Libre Caslon Display, Gilda, Marcellus – za cienkie na ścianie; Unbounded, Epilogue – za blisko groteski z B). Na desktopie stoi na pustym odcinku ściany (0,6 H z lewej), sofa i obrazy zaczynają się za nim; na telefonie, tablecie pionowo, bez JS i przy reduced-motion tekst jest nad ścianą.
- Obrazy „mid” przesunięte o ok. 3 cm w prawo, żeby nie wisiały na narożniku. Koniec ścieżki na telefonie liczony od prawej krawędzi ostatniego obrazu (Elvis cały). Podpisy: padding 7/12 px, min. 12 px.

## Hero C, runda 2 (12.12.2026)
- Napis w dwóch krojach jak w B (Daniel: „podoba mi się wersja z dwoma czcionkami”): Familjen Grotesk 500 + Newsreader kursywa na „cały pokój.”; Hedvig i Karla odpadły.
- Za tekstem miękkie światło (radial na ::before), bo lewa część ściany ma winietę; wyłączone w układzie „tekst nad ścianą”.
- Podpis obrazu jak etykieta w galerii (kreska między nazwą a ceną, cyfry tabelaryczne), przyciski z cieniem / matowym tłem.
- Podłoga (12.12): w salon-N-w boki podłogi były rozciągnięte (smugi). 5 wycinków 1911×1075 z przejściami przemalowane w Gemini (tylko podłoga), wklejony sam pas podłogi z miękkim brzegiem: `Documents\Claude\Pictic\narzedzia\hero_c_podloga.py` (źródła w `gemini\podloga\`). Kolejność przy przebudowie: hero_c_sciany.py → kopia do gemini\podloga\sciana-przed.webp → hero_c_podloga.py.

## W3 „Ściana” + prezentacja (13.12.2026)
- `p/pictic-w3/` = hero C (klasy z prefiksem hc-, obrazy na ścianie otwierają kartę #obraz-PT…) + sekcje z W2. Budowa: `Claude/Pictic/narzedzia/buduj_w3.py` (składa z p/pictic-hero-c i p/pictic-w2 – po zmianach w nich przebudować), test `w3_test.py`.
- Różnice wobec W2: kolejność (przymierzalnia zaraz po hero, potem bestsellery, zamówienie, indeks, inspiracje, opinie, o sklepie), ciemne sekcje w kolorach ścian z hero (grafit / terakota / szałwia), pasek warunków jasny, okrągłe przyciski, kropka w kolorze ściany przy nagłówkach sekcji.
- W1: „Darmowa dostawa” usunięta (regulamin pictic.pl: ceny bez dostawy, darmowa tylko z kodem) → „Wysyłka w 3–5 dni”. Zrzut „nowy” w przed-po odświeżony.
- Prezentacja dla klienta: `p/pictic-prezentacja/` (3 wersje, zrzuty komputer+telefon, QR, „co wspólne”, „jak dalej”); budowa `prezentacja.py`, zrzuty `prez_zrzuty.py`.
- 14.12: QR w prezentacji były ucięte (segno bez viewBox po usunięciu width/height) → `omitsize=True`. PDF: `Claude\Pictic\narzedzia\prezentacja_pdf.py`. Gmail: sama podmiana załącznika się nie zapisuje – trzeba zmienić treść (spacja+Backspace) i zamknąć okno szkicu.
- 14.12 (mobile): pod hero W1 i W3 pojawiał się pas koloru tła, gdy przeglądarka chowa pasek adresu (wysokość 100svh = „mały ekran”). Sticky hero ma teraz height:100dvh (W1 .pin, hero C .stick → W3). W3: przyciski i rozmiary w przymierzalni/formularzu były bez stylu (28 px, rozmiary ściśnięte), bo buduj_w3.py wycinał cały CSS hero B, a tam siedziały .btn/.sizes/.size/.price – builder zachowuje je teraz osobno.
- 22.12: klient (Paweł Krukowski) nie lubi przewijania w poziomie, najważniejsza cena. `p/pictic-w4/` = W1 bez przesuwania w bok: hero na jeden ekran (bez przypięcia, kolor ściany przyciskami, pokaz kolorów raz sam), opinie jako lista, miniatury 6×2, tematy bez odjeżdżania. Obrazy z p/pictic/img. Budowa: `Claude/Pictic/narzedzia/buduj_w4.py` (z W1), test `w4_test.py`. Klient prosił o wstrzymanie – link wysłać dopiero, gdy się odezwie. W1: ikony nagłówka na tablecie po prawej.

## 23.12.2026: trzy nowe wersje W5–W7 (po mailu klienta z 22.12)
Klient nie lubi przewijania w bok, liczy się cena. Daniel: W4 to „to, co już mieliśmy”. Wszystkie trzy mają inny pomysł, przewijają się wyłącznie w pionie, a cenę i rozmiary pokazują od razu.
- **W5 „Kamienica”**: jasna, Onest + Literata (kursywa), tło #e8e1d7. Kamera zjeżdża po piętrach domu, w każdym pokoju zmienia się obraz i rozmiar w skali, winda jako nawigacja.
- **W6 „Po zmroku”**: ciemna galeria, EB Garamond + Hanken Grotesk, złoto #d8ab5c. Odjazd od faktury farby do całego obrazu, lampy zapalają się przy przewijaniu, latarka za kursorem.
- **W7 „Żywe obrazy”**: kolor na całą szerokość, Anybody + IBM Plex Sans. Obrazy ruszają się w hero, dobór obrazu do koloru ściany (zestawy ułożone ręcznie w `B`), suwak rozmiaru.
- Portretów prawdziwych osób (Marilyn, Elvis) celowo nie animujemy. Nie pisać „dostawa w cenie” ani „malujemy” (to druk, dostawa liczona w koszyku).
- Źródła: `Documents/Claude/Pictic/narzedzia/nowe/` (`buduj.py`, `w5–w7.html`, wspólne CSS/JS), media: `nowe_media.py`, testy: `nowe_test.py`, `nowe_klik.py`.

### Runda 2 (23.12.2026, uwagi Daniela)
- W5 zaakceptowana co do pomysłu; uwaga: za dużo pustego miejsca w hero. Dom powiększony do połowy ekranu, pod tekstem cztery obrazy z pokojami (skrót na piętro), nagłówek w linii z treścią, winda dopiero w pokojach.
- W7: pomysł z ruchomymi obrazami zostaje. ODRZUCONE jako kiczowe: pomarańcz/koral/róż na całą szerokość, Anybody, żartobliwe hasła („Ten mrugnął. Naprawdę.”). Teraz: jasna ściana galerii #e3e5e1 ze światłem z okna, petrol #1d3a42, butelkowa zieleń, kamień; Ysabeau Office (prosty + kursywa); cztery obrazy jako pudełka 3D, perspektywa idzie za kursorem.
- Filmy: przenikanie końca z początkiem dawało podwójną twarz, teraz ruch tam i z powrotem; kot przycięty do samego mrugnięcia (dalej psuło się ucho).
- Uwaga na krótkie klasy w w7.html (.r, .l) i klasę .in dodawaną przez reveal().

### Runda 3 (23.12.2026): formularz i płynność W5–W7
- Formularz „na zamówienie” wspólny dla W5–W7: pole na zdjęcia z miniaturami, rozmiary jako kwadraty w proporcji, styl do kliknięcia, pola z tłem zamiast ramek.
- W5: dom rysowany jako jedna tekstura WebGL (wgrywana raz), łagodniejszy ruch między piętrami, panel i winda „rozgrzewane” przy wczytywaniu. W6: klatki rozpakowywane z wyprzedzeniem, światło wypalone w swiatlo.webp zamiast filtrów na żywo. W7: film następnego obrazu wczytywany wcześniej, bez filtrów na bokach.
- Pomiar: narzedzia/plynnosc.py (stary/nowy na przemian, rozgrzany profil), narzedzia/slad.py (pierwsze otwarcie). Czysty profil sam z siebie daje przycięcia 200 ms, pojedynczym pomiarom nie ufać.

### Runda 4 (23.12.2026, uwagi Daniela)
- W6: gradient czerń → brąz → krem ODRZUCONY („bardzo słaby efekt”). Zamiast niego salon, w którym przy przewijaniu robi się dzień (#rano, światło wchodzi od okna z lewej).
- W7: panele „Do salonu / gabinetu / Na prezent” miały za dużo pustego miejsca. Pod tekstem są teraz trzy obrazy z nazwą i ceną, klik otwiera kartę.
- p/pictic-nowe/: karty trzech wersji (W5–W7) do maila, budowa narzedzia/nowe/karty.py. Szkic maila w apce, wysyła Daniel.
