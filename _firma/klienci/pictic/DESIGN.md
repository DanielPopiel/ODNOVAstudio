# PicTic (pictic.pl) – facelift sklepu z obrazami na płótnie

**Status (9.12.2026):** zimny lead, pomysł Daniela. Jedna wersja: `p/pictic/`. Klient jeszcze nie widział.

## Obecna strona
WordPress + WooCommerce, motyw WoodMart, wykonawca MaxBrand.net. Obrazy kwadratowe 50–100 cm: 197/257/297/347/397 zł. Blog aktywny (kilka wpisów tygodniowo). Kontakt: info@pictic.pl, +48 729 911 011, pn–pt 10–17.
Słabości: angielski baner „FREE SHIPPING… $150” przy cenach w zł, „Obraz na zamówienie” bez cen, przykładów i formularza, duplikaty nazw (Echo Ciszy ×2), brak adresu/NIP.

## Kierunek
Facelift, nie nowa platforma: logo, kolory, WordPress, WooCommerce i blog zostają. „Wow” = przymierzalnia „Przymierz obraz na swojej ścianie” (skala względem sofy 220 cm, kolory ścian, własne zdjęcie lokalnie, przeciąganie) + hero sterowane przewijaniem (ten sam pokój, 4 obrazy, zmienia się kolor ściany).

## System
- Logo: oryginalny PNG 148 px, powiększony ×4 z alfą (`img/logo.png`, `img/logo-jasne.png` na ciemne tło). Poprosić o wektor.
- Kolory: tusz #1a1918, czerwień z logo #eb2f3e → przyciski #d42634, ciemne sekcje #161514/#23211f, papier #f4f3f0. Ściany hero: #cfc4b6, #c6d0d8, #e6e0d6, #c2cbc3.
- Kroje: Red Hat Display (800/900, geometryczny jak logo) + Instrument Sans.
- Rytm: hero ściana → biała (pokoje) → ciemna (przymierzalnia) → papier (bestsellery) → ciemna (tematy) → biała (zamówienie) → ciemna (opinie) → biała (blog) → czerwony newsletter → ciemna stopka.
- Zdjęcia: pliki v0 przycięte do 7–83,5% (bez plakietki PIC TIC w rogu); znaki wodne „pictic” zostają (przy wdrożeniu pliki bez znaków).
- Budowa obrazków: `Documents\Claude\Pictic\narzedzia\assets.py`.

## Wdrożenie (do wyceny)
Facelift na WoodMart: motyw potomny + własne style, nowa strona główna, karta produktu z „Przymierz”, strona „Na zamówienie” z formularzem. Moduł przymierzalni jako osobny dodatek (shortcode/wtyczka czytająca warianty WooCommerce).
