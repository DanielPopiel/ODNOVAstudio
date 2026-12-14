# K2 Wirtualne Spacery — DESIGN

Źródła: `Documents\Claude\K2-Wirtualne-Spacery\` (brief.md, narzedzia/klatki.py, web/k2-wirtualne-spacery). Publikacja: `p/k2-wirtualne-spacery/`.

## Kroje
- Unbounded (nagłówki), Albert Sans (tekst). Bez Fraunces/Inter.

## Paleta (z gradientu logo)
- #d3145d → #832483 → #0993fb (gradient akcentu, przyciski i paski postępu)
- tło ciemne #0b0b12, sekcje jasne #f2f2f5, tekst jasny #fff / ciemny #0b0b12

## Układ
- Hero desktop: przelot kamerą po klatkach (canvas, 117 klatek, 4 sceny: Plac Nowy, Marriott, Balice, BMW; klipy Hailuo 2.3 z ich zdjęć), sticky 520vh, podpisy scen 01/04, finał „To był film. Spacer 3D jest prawdziwy.”
- Hero mobile: panorama 360° (przeciąganie + żyroskop, iOS z przyciskiem zgody), chipy Hotel/Restauracja/Lounge.
- Logotypy (jasna) → realizacje 12 kafli z prawdziwymi spacerami Matterport w <dialog> → „Jak to robimy” W2: chmura punktów → domek (canvas 2D) + 5 kroków → kalkulator (branża + m², log 20–5000) → opinie → o nas (Paweł) → kontakt → stopka.
- Mobile: dolny pasek Zadzwoń/Wycena pod hero, cookies kompaktowe nad paskiem.

## Decyzje
- 2026-12-10: film promocyjny z ich obecnej strony to stock Matterport (Nowy Jork) — nie użyty.
- BMW Dobrzański gra „showroom/nieruchomości” (brak realizacji mieszkania z dobrym zdjęciem).
- Higgsfield: 4 klipy × 10 kr = 40 kr (Hailuo 2.3, 1080p).

## Runda 2 (11.12.2026) — uwagi Daniela
- Hero: klatki były za słabe (1120 px q42, 6 kl./s, odszumianie) → 1440 px q56, 8 kl./s, lekkie odszumianie; przelot 420 → 640vh, żeby sceny nie zmieniały się za szybko. Waga kompletu dużego ok. 16 MB (tylko desktop).
- Krój: Unbounded odrzucony („bajkowy”) → Geologica (nagłówki), Albert Sans bez zmian. Porównane: Familjen, Host Grotesk, Geologica, Onest.
- W2: rysunek z brył 2D odrzucony („słaba jakość”) → Three.js: ok. 88 tys. punktów (53 tys. na telefonie), fala skanu od statywu, orbita kamery, przejście z gradientu marki w kolory materiałów, kursor rozpycha punkty, pinezki startu spaceru. Inspiracja: kropkowe modele ze scrolltide (zakładki X Daniela).
- Naprawione nachodzenie listy etapów na „Jak wygląda współpraca” (opis tylko przy bieżącym etapie).
- Hero (runda 2b): 4 sceny po 6 s → 3 sceny po ok. 11 s (Plac Nowy, Marriott, BMW; Balice wypadło). Każda scena to stary klip + dogrywka Hailuo 1080p 6 s od jego ostatniej klatki (3 × 10 kr.). Hailuo nie robi 10 s w 1080p, a inne modele kosztowały 96–160 kr. za klip. 7 kl./s, b ok. 21 MB.

## Runda 3 (11.12.2026) — uwagi Daniela
- Chmura punktów: z ciemnego pudełka na jasne tło sekcji (bez ramki, delikatna siatka kropek i poświata, krawędzie canvasu wygaszone maską). Kolory materiałów przyciemnione, żeby ściany nie znikały na bieli; czoło fali skanu magenta.
- Bez długiego scrolla: zamiast 330vh przyklejonej sekcji animacja gra sama ok. 13 s, gdy model wjedzie w widok; etapy na liście klikalne, przycisk „Zeskanuj jeszcze raz”. Kamera dopasowana do kadru (odległość liczona z kąta widzenia), cały model mieści się na desktopie i telefonie.
- Kursor: „czarna dziura” odrzucona → lekkie uniesienie punktów na niebiesko + delikatny pierścień zamiast strzałki.
- Różowa linia nad etapami („zwykła”) → interaktywna fala kropek w gradiencie marki z 5 węzłami etapów; fala rośnie pod kursorem i przy najechaniu na etap. Naprawione niewidoczne cyfry etapów (były przezroczyste).
- Logotypy klientów: po najechaniu skan zamienia logo w kropki (linia skanera, licznik „pkt”); na telefonie po kolei same, gdy pasek jest w widoku.
- Runda 3b: kursor bez „kuli” → cząstki rozsypują się jak pył wzdłuż drogi kursora (ślad z 8 ostatnich pozycji, nierówna krawędź, bez niebieskiego zabarwienia) i po ok. 1–2 s wracają na miejsce. Start skanu: rośnie razem z przewijaniem od chwili, gdy model wjeżdża na ekran, a gdy użytkownik się zatrzyma, kończy się sam (ok. 9 s); wcześniej animacja czekała i „nie włączała się”. Naprawiony poziomy pasek przewijania (puste płótna logotypów 300×150).

## Runda 4 (11.12.2026) – pomysły z analizy starej strony i zakładek X
- **Znaczniki na modelu** (koniec animacji, klasa `.cloud.done`): 4 klikalne punkty – Menu i stolik, Film, Rezerwacja pokoju, Opis i cena – z kartą „Znacznik w spacerze”. Powód: pokazują w praktyce dodatki, które K2 sprzedaje (stara strona tylko je opisywała). Na telefonie same kropki, tytuł w karcie.
- **„Zmierz sam”**: przycisk obok „Zeskanuj jeszcze raz”; dwa kliknięcia na model = odległość w metrach (model ma prawdziwą skalę 11 × 8 m, punkt wybierany najbliżej promienia). W trybie pomiaru kamera stoi, pył pod kursorem wyłączony. Powód: dowód, że skan laserowy mierzy.
- **Mapa realizacji z kropek** na końcu sekcji Realizacje (ciemna): 700+ spacerów od 2016, fala odsłania mapę z Krakowa jak skan. Miasta tylko te, które są na stronie (Kraków, Chochołów, Międzyzdroje, Warszawa, Wrocław, Gdańsk) + DE/AT/SK jako kraje – bez zmyślonych realizacji. Lista spacerów z miasta otwiera spacer w modalu. Dane konturów: `jarvis/mozg/lib/countries.geo.json`.
- Do potwierdzenia u K2: lista miast/realizacji za granicą, aktualna liczba spacerów.

## Runda 4b (12.12.2026)
- Mapa: kursor rozrzuca kropki jak pył (ślad 8 pozycji, wraca na miejsce), tak jak chmura punktów.
- Chmura: koniec animacji zostaje w gradiencie marki (magenta → fiolet → błękit), bez kolorów materiałów – Daniel: „fajniej wygląda”. Punkty prawie nie rosną na końcu (drobna faktura).
- Mniej drgania: szum punktów .018 → .004 (zero na końcu), pył .07 → .02, usunięte kołysanie kamery.

## Runda 5 (12.12.2026)
- Hero: klatki źródła na styku scen (76–79 i 149–153) to zdublowane przenikanie – „duchy”. Pomijamy je; przejście między scenami to skan z kropek (półton odsłania nową scenę od lewej, czoło w kolorach marki, stara scena lekko się przybliża). Sąsiednie klatki przenikają się (płynniej), wygładzanie przewijania .14 → .1. Cięcia: `CUTS=[{a:75,b:80},{a:148,b:154}]`.
- Mapa: bez kropek sąsiednich krajów (kontury), przycięta od 11,4° E (mniej Niemiec). Wszystkie 12 spacerów na mapie: Kraków 9 (wachlarz punktów nad miastem), Chochołów, Międzyzdroje, Warszawa (Falmec – showroom w Warszawie wg starej strony). Klik w punkt otwiera spacer. Usunięte Wrocław i Gdańsk (brak spacerów na stronie).
- Chmura: drgania usunięte – ślad kursora narasta płynnie zamiast skoku, kamera nie kiwa się za myszką, punkty min. 1,7 px (bez migotania), bez szumu na rozsypanych punktach. Etykiety znaczników odwracają się w lewo tylko przy prawej krawędzi.

## Runda 6 (12.12.2026)
- Mapa: głównie Polska (13,7–24,4° E, 48,95–55° N), drobniejsza siatka (krok .16°, ok. 3,5 tys. kropek); Niemcy i Słowacja tylko wąskim, przygaszonym pasem.
- Wszystkie realizacje ze starej strony (3 strony listy /realizacje) – 36 spacerów w 10 miejscach; klik otwiera spacer w modalu. Spacery spoza Matterport mają id „mp:<kod>” (odtwarzacz my.mpskin.com, osadzalny). Kraków 21 spacerów w wachlarzu łuków w prawo w górę (nie zasłania Katowic/Żor/Woźnik), podpis „Kraków” pod punktem.
- Pominięty: Interioro Showroom (stara strona nie podaje miasta). Do potwierdzenia u K2: Hotel Pałac Czarny Las = Woźniki.
- Chmura: kursor mocniej i ciekawiej rozbija model (większy zasięg, wir wokół promienia z losowym kierunkiem, siła .62 → .85), dalej płynnie narasta.
- 6b: po wyjechaniu kursorem drobiny nie układają się od razu – chmura wraca ok. 4–5 s (.975 → .992), mapa (.955 → .986); każda drobina w swoim tempie (losowy wykładnik siły), na mapie więcej losowego kierunku.

## Runda 7 (12.12.2026)
- Hero: przejście losowane przy każdym wejściu w styk scen (kierunek pod dowolnym kątem, poszarpane czoło z szumu, różna wielkość drobin), drobniejsza siatka (szer./150), kolorowe drobiny na czole w kolorach marki.
- Mapa: sama Polska (bez Niemiec i Słowacji – Daniel: „żeby nie mieszać”).
- Chmura: mocniejsze rozbijanie (zasięg 1.7 → 2.1, siła .85 → 1.15, ok. 18% drobin wylatuje ponad 3× dalej).

## Runda 8 (13.12.2026)
- Chmura i mapa: „stop klatka” i przeskoki brały się z pierścienia 8 śladów kursora – przy szybkim ruchu stare, wciąż rozrzucone miejsca były nadpisywane i wracały skokiem, a nowy ślad wchodził od razu na pełną siłę. Teraz każda drobina ma własną energię i kierunek (chmura: liczone na CPU, atrybuty aOff/aF), wychylenie wygładzone, ślad dopełniany między pozycjami kursora; po wyjechaniu poza obraz wszystko wraca płynnie, każda drobina we własnym tempie.
- Hero: dogrywki Hailuo miały inne tempo niż stare klipy (Plac Nowy po kl. 40 ok. 5× szybciej, Marriott/BMW prawie stały) + nierówne odstępy klatek. Nowa oś `seq.json → tl` liczona z ruchu obrazu (`scratchpad oś.py`, logika: krok ∝ różnica klatek, udział sceny ∝ ruch^0,6). Przejście skanem: obie sceny grają dalej (stara dojeżdża 5 klatek, nowa rusza 5 klatek), wejście i wyjście trafia dokładnie w zwykłą klatkę; maska bez szczelin na końcu.
- Skan chmury: startuje od zera, gdy model pokaże się na ekranie (top < 82% wys.), najpierw statyw opada na miejsce, potem fala; bez przeskakiwania za przewijaniem.
- Numer telefonu (kontakt i nagłówek): Geologica 500, ciasny odstęp, w kontakcie gradient marki (Albert Sans był „kichą”).

## Runda 9 (13.12.2026)
- Przejście między scenami za krótkie („nie widać”) → nakładka 5 → 14 klatek z każdej sceny (ok. 3× dłużej, ok. 9% przewinięcia), obie sceny dalej grają.
- Jakość: klipy źródłowe to 1080p z AI – ponowny eksport w 1920 px q74 dał minimalną różnicę przy 2× większej wadze (40 MB), więc zostają stare klatki, a miękkość maskują efekty do wyboru: `?fx=ziarno` (domyślny: ziarno filmowe + winieta + lekki kontrast), `?fx=kropki` (obraz przez siatkę kropek 5 px, jak w skanie), `?fx=okno` (kadr w zaokrąglonym oknie na poświacie marki + ziarno). Daniel wybiera.

## Runda 10 (13.12.2026)
- Efekty hero (ziarno/kropki/okno) usunięte – Daniel chce oryginalny obraz.
- Plac Nowy: wycięta dogrywka AI (od ok. połowy kamera skręcała w prawo). Scena 1 = sam oryginalny klip 5,8 s, 12 kl./s (70 czystych klatek, q60). Sekwencja ma teraz 219 klatek, cięcia {69|70} i {138|144}, granice [0,70,142].
- Przejścia łagodniejsze: WF=20 klatek nakładki, oś (`scratchpad/os2.py`) z SLOW=1.8 i płynnym zwolnieniem ruchu w środku przejścia (bez skoku prędkości na wejściu). Progi kropek skanu wyrównane do rozkładu równomiernego, więc obraz odsłania się równo przez ok. 12% przewijania (wcześniej ok. 3%), miękkie czoło (pasmo .42).
- `?test` w adresie wystawia `window.__k2(p)` do sprawdzania kadrów skryptem.

## Runda 11 (13.12.2026)
- Hero: wszystkie 3 sceny tylko z oryginalnych klipów (Plac Nowy, Marriott, BMW po 5,8 s, 12 kl./s, 70 klatek, q60) – dogrywki AI odrzucone, bo zmieniały kierunek kamery (Marriott cofał się zza filaru, BMW skakał kątem). 210 klatek, cięcia {69|70} {139|140}, granice [0,70,140], WF=16, sceny po 1/3 przewijania.
- Mapa: zamiast fali od Krakowa (wyglądało jak „od dołu”) drobiny wlatują nieregularnie z zewnątrz po lekkim łuku i lądują z delikatnym przestrzałem; najpierw środek kraju, brzegi później, każda w swoim tempie (ok. 3 s); miasta „pykają” po ok. 60% wejścia. `?test` wystawia `window.__map(s)`.

## Runda 12 (13.12.2026) – 2 alternatywne hero (propozycja dla klienta)
- Inspiracje z zakładek X Daniela: „cinematic websites” (Viktor Oddy / motionsites), „szkic → dom 3D, po którym się chodzi”, strony 3D ze scrollem (scrolltide).
- `?hero=skaner` (js/hero-alt.js, shader na pełny ekran): wnętrze jako raster kropek w gradiencie marki (wielkość kropki = jasność). Co ok. 6 s wiązka skanera przechodzi pod losowym kątem i odsłania ostre zdjęcie, które kropka po kropce (każda w swoim czasie) wraca do rastra. Kursor = soczewka skanera z lekkim powiększeniem i gasnącym śladem (28 pozycji). Co 10 s lub po kliknięciu kropki przeskakują na kolejne wnętrze (Sukiennice, BMW, Vienna, Tauron, Plac Nowy). Na telefonie soczewka sama „spaceruje”, a palec też skanuje.
- `?hero=przelot` (Three.js, 520vh): Sukiennice → Balice → BMW jako chmury punktów 3D ze zdjęć (głębia z modelu pokoju wokół punktu zbiegu `vp`; z kamery w punkcie 0 obraz = zdjęcie). Przewijanie wlatuje do środka, punkty przy kamerze rozstępują się, wnętrze rozsypuje się w pył, a następne składa się z pyłu. Mysz lekko obraca kamerę.
- Domyślne hero (film) bez zmian; bez parametru nic się nie zmienia.

## Runda 13 (14.12.2026) – Daniel wybrał koncept B „Przelot”, dopracowanie
- Prawdziwa głębia: mapy z Depth Anything V2 Small (ONNX, lokalnie; model w scratchpadzie, nie w repo) → `img/depth/<scena>-d.png` (16-bit log-głębia w R/G, krawędzie obiektów „przyciągnięte”, żeby nie wisiały welony). Wcześniej głębia była zgadywana z perspektywy pokoju.
- Punkty: 800×450 na desktopie; na telefonie siatka tylko na widocznym środku kadru (ok. 300×625), żeby nie było grubych klocków. Wielkość punktu = max(perspektywa, odstęp do sąsiada w 3D) → skośne ściany i podłoga bez dziur. Bufor głębi + znikanie „ziarnem” (nie przezroczystością).
- Ruch: jeden ciągły lot po krzywej Hermite'a; każde wnętrze zaczyna się dokładnie w miejscu aparatu. Wyjście: pył mija kamerę (bliskie punkty pierwsze); wejście: punkty zlatują po promieniach widzenia od dalekich ścian. Po wejściu cienka fala skanu przechodzi przez głębię (kolory marki).
- Kamera omija auto i motocykl w BMW (aim, krótszy lot, na telefonie loty ×0,78); mysz = lekka paralaksa, zapas kadru 8%.
- Final w tym wariancie: „To był przelot. Spacer 3D jest prawdziwy.” Test: `?hero=przelot&test` → `__prz(p)`, `__wave(t)`.

## Runda 14 (14.12.2026) – hero „dom” (?hero=dom)
- Daniel: przelot „nie podoba mi się za bardzo”; chce hero w stylu chmury-domku z sekcji „Jak to robimy”, ale bardziej dopracowane.
- Nowe hero `js/hero-dom.js`: ciemna scena z siatką z kropek; statyw Matterport skanuje mieszkanie 11 × 8 m z 5 pozycji (pierwszy skan sam po wejściu, kolejne przy przewijaniu; fala na podłodze + obracająca się wiązka, czoło skanu w kolorach marki).
- Punkty w prawdziwych kolorach materiałów (deski, płytki, tkaniny) z wypalonym światłem i cieniem przy ścianach; próbkowanie warstwowe = równa gęstość bez dziur.
- Przewijanie: skan → „domek dla lalek” (zewnętrzne ściany od strony kamery same się chowają) → rzut z góry z metrażem pomieszczeń i wymiarami 11,00 × 8,00 m → zejście do salonu na wysokość oczu → napis końcowy.
- Kursor rozsypuje punkty, wracają powoli każdy w swoim tempie (ślad 24 pozycji w shaderze). Telefon: mniej punktów, większe, model obrócony dłuższym bokiem w pion.
- Test: `?hero=dom&test` → `__dom(p)`. Przelot i skaner zostają pod swoimi parametrami.
- R14b (14.12): dwa warianty do porównania w tym samym pliku: B `?hero=dom2` „Hologram” – ten sam skan, ale świecące punkty w gradiencie marki (blending addytywny, przesuwający się pas światła), ciemnofioletowe tło; C `?hero=dom3` „Z rzutu w 3D” – start od rzutu z metrażem, przy przewijaniu ściany rosną z linii planu, meble spadają na miejsce, potem domek dla lalek i wejście do salonu (bez statywu). Na telefonie w C etykiety rzutu pokazują się dopiero po zjechaniu tekstu.
- R14c (14.12): Daniel wybrał B (hologram) – „dopracować jakość, drobinki, fizykę”. Wzorce: Codrops GPGPU „Dreamy particles” (sprężyny + siła myszy + bloom) i UntilLabs (miękkie sprite'y, HDR). Wdrożone tylko w ?hero=dom2: symulacja na GPU (tekstury float: przesunięcie i prędkość; sprężyna do miejsca z różną sztywnością, tłumienie, kursor odpycha od promienia i ciągnie w kierunku ruchu myszy, wir curl bez dodawania energii – wcześniejsza wersja z energią „wybuchała”), wiatr od szybkości przewijania, poświata (HDR → 2 poziomy rozmycia → tone-mapping), fresnel na krawędziach, mgła głębi, migotanie, unoszące się drobinki kurzu, przygaszenie przy wejściu do salonu. Bez EXT_color_buffer_float wraca do starej wersji.
- R14d (14.12): Daniel: „kamera jak klocek”, „ruch myszy ma częściej odświeżać rozbijanie”. Nowy skaner na statywie (wszystkie warianty): zaokrąglony korpus (lathe) z materiałem-hologramem (świecąca obwódka wg kąta + linie skanowania), 3 obiektywy z pierścieniami, dioda, kopułka lidaru z obracającym się pierścieniem, statyw z kolumną, zwężanymi nogami, zastrzałami i stopkami; głowica obraca się skokami co 60° z błyskiem obiektywów na postoju. Fizyka B: promień kursora interpolowany między klatkami (do 8 podkroków), szybki ruch = szerszy ślad, po powrocie kursora ślad startuje od nowa. Test: `__look(x,z,d,h)` pokazuje skaner z bliska.
- R14e (14.12): biały błysk przy rozbijaniu za jasny → rozbite drobinki tylko lekko jaśniejsze w kolorze marki (bez bieli), mniej rosną przy ruchu.
- R14f (14.12): przy ?hero=dom/dom2/dom3/skaner/przelot przez chwilę migało zdjęcie restauracji (poster) – skrypt w <head> dodaje klasę html.halt i CSS chowa poster od pierwszej klatki.
- 14.12: do klienta idą 2 wersje – W1 „Przelot” (domyślna) i W2 „Hologram” (?hero=dom2). Prezentacja p/k2-prezentacja/ (+ PDF, podglad.jpg do maila; budowa: Claude/K2-Wirtualne-Spacery/narzedzia/prez_zrzuty.py, prezentacja.py, prezentacja_pdf.py). Szkic maila w Gmailu z kontakt@ do kontakt@k2wirtualnespacery.pl – wysyła Daniel.
