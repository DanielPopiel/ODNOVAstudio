# DESIGN.md: IMAGO – okna, drzwi, rolety (oknadrzwirolety)

Krótka karta projektu. Czytana na początku każdej rundy poprawek zamiast całej makiety.

## Klient
- Firma, miasto, branża, obecna strona: IMAGO (Grupa Imago), salony stolarki w Inowrocławiu (al. Niepodległości 80 B, 52 383 22 56) i Barcinie (ul. Słowackiego 28, 52 383 25 84); autoryzowany przedstawiciel Oknoplast; okna, drzwi, rolety, bramy Wiśniowski, roletki i żaluzje, moskitiery + serwis. Strona oknadrzwirolety.com (stary szablon Bootstrap, kafle, liczniki od 0).
- Hasło klienta: „Profesjonalizm absolutny”, „więcej światła, ciepła i ciszy w Twoim domu”, „Umów się na darmowy pomiar i wycenę”, „ponad 15 lat doświadczenia”. Marki: Oknoplast, Wiśniowski, Porta, Anwis, Aluhaus, Polskone.
- Wątek: formularz „3 warianty” ze strony ODNOVA (Gmail 1a27db079c4f50eb), 2026-12-16. Status: makieta (runda 2).

## Warianty (runda 2 – zbudowane od zera)
| Wariant | Pomysł (1 zdanie) | Kroje | Hero / ruch | Status |
|---|---|---|---|---|
| w1 „Doba” | Marka+: hasło klienta „światło, ciepło, cisza” jako doba w życiu domu | Brygada 1918 (prosty + kursywa) + Albert Sans | r33 przy przewijaniu przechodzi z dnia przez zmierzch w noc, okna zapalają się po kolei (kafelki światła l0–l9 liczone z jasności szyby – ramy i balustrady zostają ciemne), łuk słońca w rogu; telefon: gra sam w pętli z powrotem przez świt | makieta |
| w2 „Lamele” | 180°: ciemny, filmowy, techniczny | Schibsted Grotesk + Newsreader italic + IBM Plex Sans | zewnętrzna roleta CSS: najpierw szczeliny między lamelami, potem pancerz zwija się w skrzynkę i odsłania r22 (widok przez okno łukowe); telefon: gra sam 4 s | makieta |
| w3 „Montaż” | Inna opowieść: droga klienta od pomiaru do gotowego okna | Familjen Grotesk + EB Garamond italic + Hanken Grotesk | time-lapse budowy r11 → r12 → r14 odsłaniany pionową linią słupka (clip-path), podpis „etap X z 3”; telefon: pętla | makieta |

## Paleta (z materiału klienta)
- marka (CSS klienta): grafit #424a4d, pomarańcz #ff6333
- w1: papier --paper #f4f3ef, biel --white #fbfbf9, tekst --ink #20262a, ciemne --dark #1e2427, kontakt --gr #424a4d, akcent --or #ff6333
- w2: antracyt #15191b / #1d2326, jasne #efeee9, akcent #ff6333 (tekst na jasnym #b8401a)
- w3: papier #f6f5f1, grafit #24292b, ciemne #2a3033, akcent #ff6333 (tekst #b8401a)

## Układ
- w1: hero doba → wstęp + fakty (dl) → oferta: Okna Oknoplast duże + lista 5 produktów z miniaturami → ciemna „wieczór” (mróz/słońce/spokój + r22) → realizacje 7/5 → serwis + marki → kontakt grafit z formularzem → stopka
- w2: hero roleta → oferta jako ciemna lista-specyfikacja (miniatura przy najechaniu) → jasna „Rolety, które znikają w skrzynce” → ciemna galeria → serwis → pas marek → kontakt → stopka
- w3: hero montaż → „Jak to wygląda” 4 etapy na osi → „Co montujemy” → ciemne realizacje → serwis → marki → kontakt
- Znak IMAGO odrysowany jako SVG (4 narożniki, prawy dolny pomarańczowy), nazwa składana krojem wariantu.

## Odrzucone i dlaczego
- Runda 1 (Rama / Roleta / Pomiar) – Daniel: „oklepane, z błędami” (W1: pas marek łamał się i dotykał krawędzi, W2: podpisy zdjęć wychodziły za ekran na telefonie). Zbudowane od nowa.
- Hero „okno otwiera się, kamera wjeżdża” – zajęte przez Oknonet W2.
- Galeria przewijana w bok (W1) – kontrola zgłaszała podpisy poza ekranem; zamieniona na siatkę 7/5.
- r13 – widać twarz montera; pominięte. Liczby z „O nas” (liczniki od 0) – pominięte.

## Uwagi Daniela i klienta (najnowsze na górze)
- 2026-12-16 (runda 2): „strony muszą robić efekt wow i się wyróżniać, nie mogą wyglądać jak oklepane strony z AI; dopracowane, bez błędów”.
- 2026-12-16: pierwsza wersja trzech wariantów z formularza.

## Pliki
- Zdjęcia ze strony klienta (realizacje 1000×750, kafle oferty 200–600 px – małe; przy wdrożeniu poprosić o oryginały i logo w wektorze).
- Skrypty: /home/jarvis/odnova-makiety/szkice/_okn/skr – prep2.py (korekta, webp, ×1,6 dla kadrów hero), swiatla.py (kafelki światła W1), shot2.py (zrzuty), prez2.py (miniatury, QR, og.jpg). Fakty: szkice/_okn/fakty.md.
