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
