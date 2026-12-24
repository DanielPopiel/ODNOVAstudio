# DESIGN.md: Kuchnia Kwiatowa (kuchnia-kwiatowa)

## Klient
- Kwiaciarnia i pracownia florystyczna, Zielona Góra, ul. Batorego 81a. Obecna strona: kuchniakwiatowa.com (stan z 2023: stare logo, „jedyny kwiatomat”).
- 2.12.2026 klientka: „najlepiej będzie się zadzwonić, bo tam jest wiele nieaktualnych rzeczy, typu mam 6 kwiatomatów, inne logo itd.”
- Status: czeka na telefon 4.01.2027. Do tego czasu nic nie wysyłać.

## Warianty
### W1 „Pakowanie”: `p/kuchnia-kwiatowa/`
Hero (bukiet pakowany w papier, 120 klatek sterowanych przewijaniem).
- Kroje: Petrona + Golos Text. Golos Text jest na czarnej liście (`kroje.py` zwraca ZAKAZ); został, bo runda 24.12 była „wygląd zostaje”. Zmienić, jeśli projekt pójdzie do realizacji.
- Paleta: #1D5361 morski, #B31270 magenta, #9BD4CF mięta, #123A44 ciemna sekcja, #7A2B4E śliwka, biel.
- Sekcje: hero → o nas → oferta → kwiatomaty (zdjęcie, 3 kroki, mapa z listą) → opinie → pytania → kontakt.

### W2 „Nocna witryna”: `p/kuchnia-kwiatowa-w2/` (24.12.2026, Daniel: „jakiś inny wariant, fajny, coś innego w ogóle”)
Strona jak front kwiatomatu nocą. W1 sprzedaje bukiet, W2 sprzedaje sieć 6 kwiatomatów i dopiero potem pracownię.
- Kroje: Elsie (nagłówki, zawijasy jak w jej logo) + Encode Sans. Ligatury Elsie wyłączone („st” dostawało pętelkę). Cyfry i telefony zawsze w Encode Sans.
- Paleta z jej zdjęcia: noc #0B0A09, drewno okienek #EBCB97, czerwień róż #D60141 (przyciski); sekcje w kolorach papierów do pakowania: mięta #CFE3DC, róż #F4D2CB, wino #5B0F28, maślany #F6E6AE, brzeg ząbkowany jak po nożyczkach.
- Hero (`noc.js`): dwa prawdziwe zdjęcia tego samego automatu (z szyldem i z bliska) zgrane perspektywą. Macierz H w `noc.js` policzona z punktów wspólnych (SIFT). Kamera sama podjeżdża 4,2 s, bukiety się podmieniają, ramki zostają w miejscu. Potem: komputer wybiera numer na „ekranie”, telefon dotyka okienka. Przy podmianie któregoś zdjęcia macierz i współrzędne okienek (tablica `O`) trzeba policzyć od nowa.
- Ceny przy okienkach (50, 80, 120, 180, 240 zł) są odczytane z etykiet na zdjęciu z kwietnia 2026 i tak podpisane. Okienka bez czytelnej etykiety nie mają ceny.
- „Pokaż najbliższy”: położenie liczone w przeglądarce, nic nie jest wysyłane. Zdanie „Jest 2:14. Pracownia śpi, kwiatomaty nie” liczy się z zegara (czas polski, święta uwzględnione).
- Z szyby na zdjęciu usunięte niebieskie odbicia szyldów: `narzedzia/w2_odblask.py`.
- Sekcje: hero → kwiatomaty z mapą → oferta jako podświetlone okienka z uchylanymi drzwiczkami → Joanna i opinie → zamówienie (formularz jak bilecik) → pytania.
- Po przeglądzie UX (24.12): światło pada tylko na wybrane okienko (nie na listwy), przycisk „Pokaż cały kwiatomat” wraca do szyldu, „Zamów podobny” wpisuje bukiet do formularza, „Znajdź najbliższy” od razu pyta o położenie i daje przycisk „Prowadź”, po godzinach na telefonie głównym przyciskiem są „Kwiatomaty”, a nie „Zadzwoń”. Opinie skrócone z siedmiu do czterech.
- Odrzucone w W2: jasna karta „ekranu” w hero (najjaśniejsza w kadrze, przebijała kwiaty; są krążki z numerami jak w automacie), smugi „szkła” na zdjęciach, zagięcia papieru w tle, dymki przy pinezkach (lista z „Dojazd” jest obok).
- Do dopisania po rozmowie: co zrobić, gdy płatność przeszła, a okienko się nie otworzyło (odpowiedź i numer musi podać klientka).

## Pliki
- **Poprawiać bezpośrednio `p/kuchnia-kwiatowa/index.html`.** Nie uruchamiać `Documents/Claude/Kuchnia Kwiatowa/narzedzia/publikuj_h3.py`: kasuje folder i odtwarza starą wersję.
- Mapa: `narzedzia/mapa_osm.py` + `mapa_osm_zapytanie.txt` (Overpass → JSON → `img/mapa.svg`, 32 kB; skrypt podaje też pozycje pinezek w %).
- Nieużywane po 24.12: `img/358a7a5152.webp` (stare logo), `img/d9286452c1.webp` (stary automat).

## Runda 24.12.2026: co zmienione
- Pasek „Makieta strony…” usunięty.
- Logo: okrągłe, złoty rant, łąkowe kwiaty. W nagłówku duże na górze strony, maleje po przewinięciu, bo w 48 px napis jest nieczytelny.
- Sekcja na 6 kwiatomatów: własna mapa w kolorach strony, najechanie na adres podświetla pinezkę i odwrotnie.
- Zdjęcie automatu: aktualne, z nowym szyldem (stare pokazywało poprzednią maszynę i stare logo).
- Godziny pn.–sob. 10–18, działające linki Regulamin, Polityka i „Napisz opinię”, usunięte „NIP [uzupełnić]”, daty opinii jako pora roku (względne się starzały).

## Źródła (sprawdzone 23–24.12.2026)
| Co | Źródło |
|---|---|
| Logo | zdjęcie profilowe facebook.com/kuchniakwiatowa z 13.03.2025, to samo na Instagramie; 960 px, brak wersji wektorowej |
| **6 kwiatomatów, komplet potwierdzony 24.12.2026** | film klientki z 24.12.2026 na IG @kwiatomaty_24h_zielonagora (instagram.com/p/DhU78ZrgBC2): „6 kwiatomatów w Zielonej Górze”: Batorego 81a przy Bricomarché, Kożuchowska 8 przy Biedronce, os. Kaszubskie 3 Galeria Zygula, Głogowska 1 przy Shellu, al. Konstytucji 20 przy Focus Mall, Lwowska 2 przy Kauflandzie |
| al. Konstytucji 3 Maja 20 = stacja Circle K | Google Maps; wizytówka kwiatomatu też podaje „Lokalizacja: Circle K”, ale jej pinezka stoi ok. 300 m obok, więc współrzędne bierzemy z adresu |
| Lwowska 2 | punkt poprzedniego automatu (Kwietny Zakamarek, „Zamknięte na stałe”), przejęty od 1.09.2026; klientka nie ma tam jeszcze własnej wizytówki Google |
| Zdjęcie automatu | wizytówka Google kwiatomatu przy Batorego, dodane przez właścicielkę, kwiecień 2026 |
| Godziny pracowni | wizytówka Google (nie ma ich na stronie klientki) |
| 518 351 789 | strona, Facebook, Instagram |
| 41 opinii | wizytówka Google |

## Odrzucone i dlaczego
- ul. Wyszyńskiego 24 (Circle K): była we wpisach z maja 2025, ale Google oznacza ją „Zamknięte na stałe” i nie ma jej w nowszym opisie na IG.

## Rozbieżności do wyjaśnienia
- Telefon: strona/FB/IG 518 351 789, wizytówka Google pracowni 530 150 530, kwiatomaty 693 264 270 i 733 228 008.
- Firma: regulamin na jej stronie podaje KLAR sp. z o.o. (NIP 7821989530), makieta podawała „Joanna Kucharska”. W stopce jest teraz sama nazwa kwiaciarni.
- Kod pocztowy: strona 65-735, wizytówka Google 65-119.
- Makiety nie wspominają o sklepie kuchniakwiatowa.bukietto.pl, dostawie, flower boxach, świecach i komuniach, a klientka to pokazuje.
- Formularz w makiecie niczego nie wysyła. Zdjęcie w „O nas” to kadr przykładowy (jest podpisane).

## Pytania na telefon 4.01.2027
1. Kwiatomaty: lista 6 adresów z jej filmu z 24.12 jest na stronie, tylko potwierdzić, że nic się nie zmienia.
2. Czy poprawić z nią wizytówki Google: brakuje Lwowskiej 2, a pinezka przy Focus Mall stoi w złym miejscu?
3. Który numer ma być na stronie: 518 351 789 czy 530 150 530? Czy kwiatomaty mają osobny?
4. Czy pracownia jest czynna pn.–sob. 10–18?
5. Czy może przysłać logo w oryginale (PDF, AI lub SVG)?
6. Jakie dane firmy wpisać: KLAR sp. z o.o. czy inne?
7. Czy pokazać dostawę i zamówienia online (sklep Bukietto)? Czego w ofercie brakuje albo co wypadło?
8. Czy ma zdjęcia pracowni, bukietów i nowych kwiatomatów, których możemy użyć?
9. W2: czy pokazywać ceny z okienek (na zdjęciu z kwietnia od 50 do 240 zł) i czy dalej bukiety stoją w wodzie z odżywką (tak mówią etykiety na zdjęciu)?
10. Co ma zrobić klient, gdy zapłacił, a okienko się nie otworzyło? Pod jaki numer dzwoni w nocy?
