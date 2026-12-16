# DESIGN.md: IMAGO – okna, drzwi, rolety (oknadrzwirolety)

Krótka karta projektu. Czytana na początku każdej rundy poprawek zamiast całej makiety.

## Klient
- Firma, miasto, branża, obecna strona: IMAGO (Grupa Imago), salony stolarki w Inowrocławiu (al. Niepodległości 80 B, 52 383 22 56) i Barcinie (ul. Słowackiego 28, 52 383 25 84); autoryzowany przedstawiciel Oknoplast; okna, drzwi, rolety, bramy, roletki i żaluzje, moskitiery + serwis. Strona oknadrzwirolety.com (stary szablon Bootstrap/jQuery, kafle, Roboto, liczniki od 0).
- Hasło klienta: „Profesjonalizm absolutny”; „Umów się na darmowy pomiar i wycenę”; „ponad 15 lat doświadczenia”.
- Marki: Oknoplast, Wiśniowski, Porta, Anwis, Aluhaus, Polskone.
- Wątek: formularz „3 warianty” ze strony ODNOVA (Gmail 1a27db079c4f50eb), 2026-12-16. Status: makieta.

## Warianty
| Wariant | Pomysł (1 zdanie) | Kroje | Hero / ruch | Status |
|---|---|---|---|---|
| w1 „Rama” | Marka+: barwy logo, oferta jako ciemna lista wierszy, realizacje 7/5, formularz pomiaru | Familjen Grotesk + Hanken Grotesk | 4 narożniki znaku IMAGO rozjeżdżają się w ramę okna wokół zdjęcia (CSS, clip-path) | makieta |
| w2 „Roleta” | 180°: ciemny, filmowy, oferta zygzakiem, proces 1–4, galeria przewijana w bok | Anybody (wdth 118) + IBM Plex Sans | roleta z lamel zwija się w górę i odsłania widok przez okno łukowe (CSS) | makieta |
| w3 „Pomiar” | Inna opowieść: wszystko prowadzi do darmowego pomiaru, oferta jako tabela-specyfikacja | Brygada 1918 + Schibsted Grotesk | linie wymiarowe szerokość/wysokość rysują się wokół zdjęcia na siatce papieru (SVG liczone JS) | makieta |

## Paleta (z materiału klienta)
- z CSS klienta: grafit #424a4d / #535a5f, szary #7e878b, pomarańcz #ff6333
- w1: tło --bg #e8e9e8 (chłodna szarość zamiast kremu – detektor impeccable), tekst --ink #262c2f, ciemne sekcje --dark #23292c, akcent --or #ff6333, akcent tekstowy --or-t #a8380f
- w2: tło --bg #121516, jasne sekcje --light #eeede8, akcent --or #ff6a3d
- w3: papier --paper #fbfbf8, granat --ink #1c2836 / --navy #18222e, akcent --or #ef5a2a, tekstowy --or-t #b23d14

## Układ
- w1: hero split → oferta (lista wierszy, ciemna) → realizacje 7/5 + 4 miniatury → serwis (ciemny) → dwa salony → formularz pomiaru (grafit) → stopka
- w2: hero pełny ekran → oferta zygzak + 3 mniejsze → proces 1–4 (ciemny) → galeria w bok → serwis → kontakt z kartami salonów
- w3: hero z rysunkiem wymiarowym → pasek „pomiar bezpłatny” → tabela produktów → realizacje mozaika (granat) → serwis → salony
- Znak IMAGO odrysowany jako SVG (viewBox 0 0 47 63), nazwa składana krojem wariantu.

## Odrzucone i dlaczego
- Pas liczb z „O nas” (1500 klientów, 7000 produktów, 10 mld) pominięty – liczniki od 0 i nieweryfikowalne; „ponad 15 lat” tylko w zdaniu.
- Zdjęcia montażu z ludźmi (r11, r12) tylko z daleka, bez twarzy.

## Uwagi Daniela i klienta (najnowsze na górze)
- 2026-12-16: pierwsza wersja trzech wariantów z formularza.

## Pliki
- Zdjęcia ze strony klienta (realizacje 1000×750, kafle oferty 200–600 px – małe, przy wdrożeniu poprosić o oryginały i logo w wektorze).
- Skrypty robocze: /home/jarvis/odnova-makiety/szkice/_okn/skr (prep.py – korekta i webp, shot.py – zrzuty, prez.py – miniatury i QR).
