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
