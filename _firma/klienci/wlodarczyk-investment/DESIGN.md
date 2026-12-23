# DESIGN.md: Włodarczyk Investment (wlodarczyk-investment)

## Klient
- Biuro nieruchomości, ul. Żwakowska 20, 43-100 Tychy; Pn–Pt 9–18; tel. biura 533 601 898. Obecna strona: wlodarczyk-investment.pl (ciemna, złoto #caa35a, oferty i agenci z Firestore, zdjęcia z Unsplash, nie własne).
- Hasło: „Od marzeń do kluczy”. Ton: spokojny, „bez presji, bez chaosu”. 10 usług: sprzedaż, zakup, najem, rynek pierwotny, skup, home staging, fotografia, LiDAR/spacer 3D, dron, wykończenia.
- Oferty (Firestore, 12.2026): WI-2026-0001 Tychy Żwaków 49,55 m² 445 950 zł; WI-2026-0004 Katowice Wełnowiec 51,30 m² 523 260 zł; WI-2026-0002 ROD Tychy 203 m² 78 900 zł. Agenci: Szymon Włodarczyk (właściciel), Adam Ronkiewicz, Franciszek Hejczyk.
- Wątek: formularz „3 warianty” (Gmail 1a283726833dd17c), 2026-12-17. Status: makieta.

## Warianty (runda 2, 17.12.2026 – zastępuje rundę 1 pod tymi samymi adresami)
| Wariant | Pomysł (1 zdanie) | Kroje | Hero / ruch | Status |
|---|---|---|---|---|
| w3 „Klucz” (od r5; wcześniej w1) | ciemny, filmowy: klucz → drzwi → salon | Castoro (prosty + kursywa) + Onest | three.js: klucz GLB (Higgsfield meshy) wjeżdża w zamek i się przekręca (ostrze znika za okluderem), brelok wisi i kołysze się; potem film drzwi→salon klatkami na canvasie (68 kl., 2 komplety); telefon: pętla czasowa | makieta |
| w2 „Rzut” | jasny, kreślarski: rzut → makieta 3D → home staging | Geologica 300–600 + Literata italic | rzut WI-2026-0001 rysuje się sam, ściany rosną (2,60 m), przekrój i obrót, kamera wchodzi przez okno loggii, przenikanie w film pusty→urządzony (75 kl.); bez chmury punktów | makieta |
| w1 „Adres” (od r5; wcześniej w3) | kremowo-bordowy, typograficzny, w duchu Awwwards (Home of Ambrose, Hubtown) | Funnel Display/Sans + Petrona italic | słowo DOM, litera O = okno rosnące na cały ekran; oferty jako przyklejone karty z licznikiem 01/03; zdjęcie usług za kursorem; żywy zegar i status „otwarte” | makieta (runda 4) |

## Paleta
- W3: krem #F2ECE2, bordo #6E1F25 (hover #561419), atrament #1C1517, róż #E9D5C9, mute #6B6061; stopka #140F10.
- W1: ink #0E1522, sun #F4A76A (akcent; na jasnym tle #9A4A1C), bone #ECE6DC, mute #B8B2A7, stopka #0A101B.
- W2: papier #EEF0EC (siatka 32 px), grafit #1E2328, czerwień #C23A2B (przyciski; na ciemnym #EE6E5D), mute #535B63; ściany makiety: kapsle grafitowe #2B3036.

## Układ
- W1: hero → oferty (jasna: wyróżniona oferta z tabelą + 2 wiersze) → usługi + produkcja oferty (ciemna) → droga do kluczy 4 etapy, linia akcentu (jasna) → cytat na kadrze z filmu (ciemna) → zespół 3 portrety (jasna) → kontakt + formularz na jasnej planszy (ciemna) → stopka.
- W2: hero (podział 4,2/7,8) → suwak przed/po (ciemna) → oferty jako tabela-specyfikacja z mini-rzutami SVG (jasna) → „Legenda: co robimy” A–E + 1–5 (ciemna) → harmonogram jak wykres Gantta + cytat (jasna) → zespół jako lista + formularz z chipami (ciemna) → stopka.
- Limity klienta: H1 ≤ clamp(2.2rem,4vw,3.75rem), H2 ≤ 2.6rem, tekst 16–17 px / 1.6, akapity ≤ 65 znaków.

## Odrzucone i dlaczego
- Brak zdjęć nieruchomości klienta (strona ma Unsplash, oferty bez zdjęć) → hero rysowane kodem, fotografia = portrety agentów.
- Instagram klienta zablokowany bez logowania; zdjęcia z Map nie pobrane.

## Uwagi Daniela i klienta (najnowsze na górze)
- 2026-12-23 strona 2, ODRZUCONY start z wyciętym Szymonem („słabe”). Start = prawdziwe nagranie z drona od klienta, dalej jego zdjęcia ofert i zespołu. Nie robić kolejnych wersji startu przed dostaniem materiału.
- 2026-12-23 strona 2: `p/wlodarczyk-investment-strona-2/`, bo klientowi podoba się wiktorczabara.pl. Szymon na ciemnym starcie ze światłem z okna, rozsuwane portrety, czerń/biel/bordo, Noto Serif Display + Funnel Sans. Odrzucone: Rufina i Prata (brak polskich znaków), Gilda Display i Libre Caslon (są u innych klientów). Nie animować `filter` (zacina telefon). Generator: `buduj.py --wersja-b`.
- 2026-12-23 wdrożenie etap 1: `p/wlodarczyk-investment-strona/` na bazie W1 (12 stron, generator w `Documents\Claude\Wlodarczyk Investment\strona`, NIE edytować HTML w repo). Karta oferty: galeria, pionowy film, dane, przyklejony agent z formularzem, plan okolicy z OpenStreetMap zamiast drona. „Finansowanie” → „Wykończenia” (jest u klienta). Odrzucone: wymyślone metraże pokoi i opinie; mapy SVG (blokowały telefon) → WebP.
- 2026-12-18 runda 5: „Adres najlepszy” → zostaje W1, Klucz przeniesiony na W3. W2: migotanie wierzchu ścian (polygonOffset, ściany bez przyjmowania cienia); zdjęcie na podłodze w skosie odrzucone → prostokątne okno rośnie z miejsca salonu, makieta znika, bez czerwonej linii; podświetlenie wiersza tabeli szersze od treści. Klucz: kadr usług dopasowany do wysokości ekranu, samo przenikanie.
- 2026-12-18 runda 4: W2 hero „ucięte, rzuty niedokładne, dziwne przejścia” → ściany jako pełne linie z otworami (narożniki przedłużone o pół grubości, nadproża w ścianie), jasne ściany z grafitowym przekrojem, kamera bez orbity (z góry → skos → salon), zdjęcie salonu odrywa się od podłogi makiety (homografia CSS matrix3d) zamiast przenikania 3D w film, kadr bez winiety, etapy chowają się na niskich ekranach. W1: klucz wchodzi pod kątem 48° (frontalnie był kreską), zoom do zamka; kadry usług przenikają się (nie „przewracają”); dziurka od klucza w cytacie usunięta jako przekombinowana → zdjęcie w łuku drzwi + paralaksa; zespół jako wizytówki 85×55 z przechyleniem pod kursorem. Nowy W3 „Adres”.
- 2026-12-17 runda 3: „nadal jak strony z AI” → ruch przy przewijaniu wyprowadzony z hero. W1: drzwi rozsuwają się na zdjęcie oferty, klucz jedzie po linii etapów, cytat odsłania się przez dziurkę od klucza, przyklejony kadr usług. W2: nagłówki kreślone z kreską wymiarową, duży rzut kreślony przewijaniem, suwak sam pokazuje przed/po. Hero W2: bez obrotu o 122° i przelotu przez ściany (był „nagły obrót”), nadproża (były „dziury w ścianie”), bez mebli-brył i z pełnymi podłogami (była „dziwna podłoga”).
- 2026-12-17 runda 2: Daniel chciał prawdziwego 3D z efektem wow i ostrzejszych limitów typografii; zakazane Fraunces, Spectral, Young Serif, Zilla Slab, Archivo, Bodoni Moda oraz powtórka Marcellus/Newsreader z rundy 1. Hero obu wariantów zaakceptowane („Akceptuję, buduj resztę”). Audyt impeccable: 24 poprawki wdrożone (fokus w tonacji sekcji, kroki bez wielkich numerów, grubsza Geologica 400, RODO w formularzach, rzut 3-pokojowy w tabeli, harmonogram ze skalą, różne teksty W1/W2). Odrzucone z audytu: miniatury ofert z obcym zdjęciem (wprowadzałyby w błąd), wymyślone opinie Google (zostały miejsca „[uzupełnić]”).
- 2026-12-17: pierwsza wersja, kontrola makiety_kontrola.py: 0 problemów.

## Pliki
- `_firma/klienci/wlodarczyk-investment/pobrane/` (logo, portrety, dane ofert), `narzedzia/obrazy.py`, `zrzuty.py`, `arkusz.py`, `prezentacja.py`.
