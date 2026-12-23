# lexkm (Kancelaria Radców Prawnych Mroczek & Partnerzy, lexkm.pl)

Warszawa Wola (Okopowa 56) i Ożarów Mazowiecki (Hallera 2), tel. 501 219 214, biuro@lexkm.pl. Kierują: K. Mroczek, R. Nosowski, E. Konarska. Od lutego 2005.
Stan: runda 3, 23.12.2026. Klient 21.12 odpisał „tak poproszę poglądową stronę”. Bez odpowiedzi zostały 3 pytania Daniela.

| | W1 Latarnia | W2 Jakim prawem? | W3 Fakty |
|---|---|---|---|
| Pomysł | ich własna latarnia: noc, snop światła odsłania sprawy, przewijanie robi świt | ich hasło jako pytanie klienta; zdanie dokańcza się przy przewijaniu, odpowiedź wysuwa się ze skrzynki jak list | paremia z ich strony „daj mi fakt, a dam ci prawo”; sześć przedmiotów = sześć obszarów |
| Kroje | Trirong 300 + Gantari (odrzucone: Faculty Glyphic, Grenze) | Poltawski Nowy + Vend Sans | BioRhyme + Radio Canada Big |
| Paleta | #06161b #0b2a33 #f3a83c #e6edee #a93326 | #d9e4db #12231b #1f5c45 #16362a #fcfdfb (kobalt #1d3fb0 odrzucony: za duży kontrast z zielenią) | biel + #a23626 #95a6b4 #39594e #b27f31 #9f907c #553639 |
| Hero | WebGL: miesza noc.webp z dzien.webp w stożku światła (kąt liczony jak przy obrocie wokół osi pionowej), lampa w (0.6492, 0.2230) kadru | lista pytań + zdjęcie skrzynek; JS przesuwa kadr na inną skrzynkę i wysuwa list (współrzędne drzwiczek w skrypcie, zdjęcie 2688x1512) | pasy flex-grow, sticky plansze |
| Formularz | klasyczny + wykres godzin „kiedy u nas świeci” | zdanie z lukami „Jakim prawem ___?” | co / kiedy / kto po drugiej stronie |

## Zasady
- Bez kursywy-akcentu, nadtytułów, pasów liczb, kart z ikonami. Kwadraty z nazwiskami w W3 to miejsce na portrety.
- Zdjęcia: Gemini (0 kredytów). dzien = zdjęcie z ich strony, noc = jego edycja, pokrywają się co do piksela; nie kadrować osobno.
- W2: przepisy sprawdzone 23.12.2026 w tekstach jednolitych ISAP (k.p.c. 767, k.r.o. 43 i 113, k.c. 481, k.p.a. 127 i 129, pr. up. 491(15)). 19.11.2026 Sejm uchwalił nowelizację pr. upadłościowego: sprawdzić przed wdrożeniem. Treść musi zatwierdzić mecenas.
- Pułapka: `onclick=()=>x.open=false` zwraca false i blokuje link. Zawsze klamry.

## Kolejność przy podmianie materiału
obrazy do web/wN/img -> python3 -m http.server 8099 w web/ -> narzedzia/publikuj.py -> p/lexkm-wN do repo.

## Runda 2 (23.12.2026, uwagi Daniela)
- W1 „niegłupie, ale trochę statyczna, nie jestem pewien czcionki”: chmury i woda płyną (maska.webp: R niebo, G woda), deszcz znika o świcie, snop idzie za kursorem, słowa/lista/nazwiska/kroki/godziny ożywają przy wejściu. Mniejsze nagłówki. Tekst o mapach morskich usunięty.
- W2 „litery strasznie wielkie, często tak robisz, brak loga, menu niewyraźne”: H1 do 3,2 rem, H2 do 2,4 rem, znak koperta-M, białe menu z podświetleniem, strona krótsza (3,7 tys. zamiast 9,5 tys. px).
- W3 „bardzo fajna, fajna czcionka”: krój bez zmian. Znak zawieszka-M, stałe menu z paskiem sześciu kolorów, formularz jako biała zawieszka z polami i wyborem sprawy zdjęciami.
- Zasada na przyszłość: H1 do ok. 3,2-4,9 rem, H2 do ok. 2,9 rem.

## Runda 3 (23.12.2026, uwagi Daniela)
- W1 „za dużo bajerów ze światłami”: zostaje jeden snop w hero, lekki deszcz, płynące chmury. Usunięte: snop za kursorem (flaga ZA_KURSOREM w skrypcie), bursztynowe snopy na liście spraw, przelot światła po nazwiskach, pulsowanie soczewki, lampki przy krokach.
- W2 „niebieski nie pasuje do zielonego”: akcent to butelkowa zieleń #1f5c45, także w znaku, favikonie i na karcie QR.
- W3 „sekcja z cytatem pusta”: ciemna sekcja z tabelą „Państwo przynoszą → My dajemy”. Osoby: zamiast kolorowych pól zdjęcia pustego krzesła (Gemini, ta sama seria) z etykietą „Miejsce na portret”. Nie wstawiać wygenerowanych twarzy pod prawdziwymi nazwiskami.

## Runda 4 (23.12.2026)
- W1: przy płynących chmurach rozjeżdżała się lewa krawędź latarni (maska nieba obejmowała wieżę). maska.webp: wieża i brzeg wycięte z kanału R. Nie ruszać progu bez sprawdzenia kadru ok. 145% wysokości ekranu.
- Telefon 390 px: W1–W3 bez przewijania w bok, 0 błędów JS, menu i dolny pasek działają.
- Grafiki do maila (wzór PicTic, osobna na wersję): p/lexkm-mail/lexkm-latarnia.jpg, lexkm-jakim-prawem.jpg, lexkm-fakty.jpg; skrypt: Claude\Mroczek i Partnerzy\narzedzia\mailimg.py.
