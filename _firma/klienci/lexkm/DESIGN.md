# lexkm (Kancelaria Radców Prawnych Mroczek & Partnerzy, lexkm.pl)

Warszawa Wola (Okopowa 56) i Ożarów Mazowiecki (Hallera 2), tel. 501 219 214, biuro@lexkm.pl. Kierują: K. Mroczek, R. Nosowski, E. Konarska. Od lutego 2005.
Stan: runda 1, 23.12.2026. Klient 21.12 odpisał „tak poproszę poglądową stronę”. Bez odpowiedzi zostały 3 pytania Daniela.

| | W1 Latarnia | W2 Jakim prawem? | W3 Fakty |
|---|---|---|---|
| Pomysł | ich własna latarnia: noc, snop światła odsłania sprawy, przewijanie robi świt | ich hasło jako pytanie klienta; zdanie dokańcza się przy przewijaniu, odpowiedź wysuwa się ze skrzynki jak list | paremia z ich strony „daj mi fakt, a dam ci prawo”; sześć przedmiotów = sześć obszarów |
| Kroje | Grenze + Gantari (Faculty Glyphic odrzucony przez Daniela 23.12.2026) | Poltawski Nowy + Vend Sans | BioRhyme + Radio Canada Big |
| Paleta | #06161b #0b2a33 #f3a83c #e6edee #a93326 | #d3e0d5 #12231b #1d3fb0 #16362a #fcfdfb | biel + #a23626 #95a6b4 #39594e #b27f31 #9f907c #553639 |
| Hero | WebGL: miesza noc.webp z dzien.webp w stożku światła (kąt liczony jak przy obrocie wokół osi pionowej), lampa w (0.6492, 0.2230) kadru | CSS sticky, JS tylko oznacza aktywne pytanie | pasy flex-grow, sticky plansze |
| Formularz | klasyczny + wykres godzin „kiedy u nas świeci” | zdanie z lukami „Jakim prawem ___?” | co / kiedy / kto po drugiej stronie |

## Zasady
- Bez kursywy-akcentu, nadtytułów, pasów liczb, kart z ikonami. Kwadraty z nazwiskami w W3 to miejsce na portrety.
- Zdjęcia: Gemini (0 kredytów). dzien = zdjęcie z ich strony, noc = jego edycja, pokrywają się co do piksela; nie kadrować osobno.
- W2: przepisy sprawdzone 23.12.2026 w tekstach jednolitych ISAP (k.p.c. 767, k.r.o. 43 i 113, k.c. 481, k.p.a. 127 i 129, pr. up. 491(15)). 19.11.2026 Sejm uchwalił nowelizację pr. upadłościowego: sprawdzić przed wdrożeniem. Treść musi zatwierdzić mecenas.
- Pułapka: `onclick=()=>x.open=false` zwraca false i blokuje link. Zawsze klamry.

## Kolejność przy podmianie materiału
obrazy do web/wN/img -> python3 -m http.server 8099 w web/ -> narzedzia/publikuj.py -> p/lexkm-wN do repo.
