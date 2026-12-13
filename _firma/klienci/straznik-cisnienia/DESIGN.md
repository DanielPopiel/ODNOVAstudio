# Strażnik Ciśnienia – DESIGN

Klient: straznikcisnienia.pl (P.P.H.U. NAMI Jan Nagadowski, NIP 657 007 93 49). Produkt: nakrętka na wentyl pokazująca kolorem ciśnienie w oponie. Auto / motocykl / rower + współpraca (hurt, floty).
Stara strona: jednostronicowy szablon (2020), brak zdjęcia produktu, sekcje: hero → opis → cena → 3 korzyści → kontakt. Kolory marki: #1eacc7 / #009fbd. Logo: biały napis + turkusowa linia auta (logo.png 6534 px z alfą).

## W1 „Spojrzenie” (prostsza, jasna) – p/straznik-cisnienia-w1/
- Tło #f1f4f5, granat #0f1c2a, turkus marki #1eacc7 (na jasnym tekst #0a7186), statusy #1fa463 / #e8a317 / #e0453a.
- Kroje: Saira (wdth 112–118%, nawiązuje do kursywy logo) + Figtree.
- Hero: SVG nakrętki z okienkiem + suwak „ciśnienie w oponie” → kolor okienka, podkreślenia w H1 i statusu. Demo samo „spuszcza powietrze”, dopóki ktoś nie dotknie suwaka.
- Kolejność: hero → jak działa (3 kroki, zapalają się po kolei) → auto z góry (4 wskaźniki, tył L robi się czerwony) + korzyści → cennik (tabela na nocnej drodze) → FAQ → zamówienie (turkus) → stopka z NIP/REGON.

## W2 „Przegląd” (wow, ciemna) – p/straznik-cisnienia-w2/
- Tło #060b11, tekst #e9f0f4, turkus #1eacc7, statusy #36d17f / #f2b632 / #ff5a47.
- Kroje: Chakra Petch + Onest.
- Hero: koło 3D w three.js (0.170 z jsDelivr), sticky 520vh. Etapy przewijania: toczy się → kamera na wentyl, nakrętka się nakręca → spadek ciśnienia (zielony→żółty→czerwony, lekki „flak”) → dopompowane, odjazd kamery. Zapas bez WebGL: SVG koła.
- Kolejność: 3D → trzy zdania na nocnej drodze → „Do czego” (wiersze: auto/motocykl/rower/floty, jasna) → cennik + zdjęcie manometru → zamówienie + FAQ (jasna) → stopka.

## Do potwierdzenia z klientem
- Ile nakrętek w zestawie i jakie dokładnie kolory/progi pokazuje okienko (w makiecie zielony/żółty/czerwony, wartości poglądowe).
- Cennik: na starej stronie „43 zł przy 10 zestawach lub 49 zł przy 36” – sprzeczne; w makiecie 67,45 zł (1 szt. z przesyłką) i 43 zł od 10 szt.
- Zdjęcia produktu – na stronie nie ma ani jednego; potrzebna sesja produktowa (albo render 3D z W2).

## Runda 2 (10.12.2026) – treść sprzedażowa, fakty od klienta, audyt
- Główne warianty dla klienta: p/straznik-cisnienia-hero-jasna/ („Dzień”, Albert Sans) i p/straznik-cisnienia-hero/ („Makro”, Hanken Grotesk). W1/W2 tylko poprawione fakty.
- Fakty: wskaźnik ma 2 kolory (zielony/czerwony) – usunięty kadr żółty z przelotu (N 7→6), żółta nakrętka na l5 przebarwiona na zieloną; 4 szt. w zestawie; opony do 3 atm (z listy wypadły szosa i auta dostawcze).
- Jeden cennik: zestaw 4 szt. 67,45 zł z dostawą / od 10 zestawów 43 zł / firmy i logo – wycena. Hasło „od 43 zł” usunięte (mylące).
- Nowe sekcje: „Pół bara…” (5 konkretnych skutków dla bezpieczeństwa), Portfel / Środowisko, kalkulator (5% spalania przy −0,5 bar), „Strażnik z logo” (B2B), FAQ o sztukach, ciśnieniu, kolorach, logo; pasek zaufania pod cennikiem.
- Źródła liczb: PZPO (−0,5 bar → do 4 m dłuższe hamowanie, 1/3 krótszy bieżnik; −1 bar → +30% aquaplaning), UNECE/Michelin via Auto Świat (42% kierowców, +5% paliwa).
- Błąd naprawiony: klasa odsłaniania `.in` kolidowała z kontenerem `.in` (wyśrodkowane nagłówki) → `.vis`.
- Audyt: p/straznik-cisnienia-audyt/ (Familjen Grotesk + IBM Plex Mono do cytatów ze strony), język „czerwone/zielone okienko”.
- Runda 2b (10.12): Daniel: „wszystko super wielkie” → nagłówki ×0,84, tekst ×0,94, odstępy sekcji ~×0,8 (audyt + hero + hero-jasna; skrypt /home/claude/sc/kompakt.py).
- Runda 3 (11.12): przy Portfel/Środowisko liniowe ikony SVG w kółkach (dystrybutor, opona, stoper / liść, kropla z drobinkami, obieg), ikony w nagłówkach (portfel, glob), zielona kreska Środowiska i duży, bardzo blady globus z bieżnikiem na obwodzie, obracający się lekko przy przewijaniu. #dlaczego overflow:hidden (globus wystawał).
- Runda 4 (11.12): globus odrzucony („nie do końca mi się podoba”) – usunięty z obu; ikony i zielone akcenty zostają. W jasnej pod „Pół bara…” zdjęcie czerwonego okienka (kr.webp) z podpisem + lewa kolumna sticky, żeby nie było pustego ciemnego pola.
- Runda 5 (13.12): mobile hero jasnej – kadr wypełnia ekran (grid 1fr/auto zamiast 55svh), tekst pod kadrem w stałym polu 208px (118px przy niskich ekranach), bez pustki pod przyciskami.
