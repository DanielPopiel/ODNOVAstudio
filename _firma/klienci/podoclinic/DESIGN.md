# DESIGN.md: PodoClinic, Natalia Złotorzyńska (podoclinic)

## Klient
- Gabinet podologiczny, Suwałki, siostra Daniela. Obecna strona: podoclinicsuwalki.pl (Mobirise, repo `Documents/GitHub/podoclinic`, NIE ruszane).
- Zlecenie (23.12.2026): 3 propozycje, nowocześnie, 3D/animacja, lepsze SEO; cennik i opisy muszą zostać.
- Status: W1–W3 odrzucone przez Daniela (23.12: „nic mi nie wpadło w oko”). Runda 3: W4–W6 w kolorach obecnej strony, czekają na wybór.

## Warianty
| Wariant | Pomysł | Kroje | Hero / ruch | Główna sekcja |
|---|---|---|---|---|
| w1 „Pod lupą” | patrzę z bliska | Bona Nova + Reddit Sans | szklana lupa WebGL powiększa prawdziwe hero (zdjęcie + tekst) | lista dolegliwości + szkło z ceną |
| w2 „Mapa stopy” | wskaż, gdzie boli | Afacad Flux | ok. 13 tys. pinów 3D (WebGL2) układa stopę; kursor je wciska; scroll: palce → śródstopie → pięta | cennik z wyszukiwarką, certyfikaty w rzędzie 3D |
| w3 „Brzeg” | stopy niosą Cię całe życie | Livvic | shader: mokry piasek, ślady, fala zmywa (pętla 17 s) | kalkulator kosztu → WhatsApp |

## Paleta
- w1: #fbf9fb, #331627, burgund #6d1238/#8a1c4a (strój ze zdjęcia), piwonia #f3e6ec
- w2: #10181b, #eef1ec, taupe z logo #c4a995, koral #ff7a55
- w3: jezioro #0f5257, #f3f8f7, #dcedeb, akcent #c23c14

## Decyzje
- Zero Higgsfielda i stocku: tylko prawdziwe zdjęcia z jej strony. 3D liczone kodem, bez bibliotek.
- Zdjęcia zmian chorobowych na osobnej podstronie /efekty/, za przyciskiem „Pokaż zdjęcia”.
- SEO: 8 podstron zabiegów, /o-mnie/, /efekty/; unikalne tytuły, jedno H1, dane strukturalne (MedicalBusiness, FAQ, cennik, okruszki), opisy zdjęć.
- Mapa Google dopiero po kliknięciu (szybkość, prywatność).

## Runda 2: po niezależnym audycie UX (23.12.2026)
- W1: lista ze szkłem dopiero od 1240 px (niżej rozwijana lista, bo tekst wylewał się ze szkła); lupa nie zasłania przycisków, a napis powiększa tylko raz; na telefonie widać stopę.
- W2: certyfikaty reagują na mysz i mają stałe podpisy; strefy mieszczą się na laptopie; stopa-obraz bez WebGL2; prostsza scena na słabym sprzęcie; podstrony pokazują właściwą część stopy; scena 3D w osobnej warstwie `.scena-t` (wcześniej nachodziła na cennik).
- W3: odciski lewy/prawy we właściwej kolejności; czytelny link WhatsApp; zabiegi jako lista z cenami zamiast kafli; kalkulator: kontrola i opatrunek nie zerują konsultacji, sama wizyta mobilna prosi o wybór zabiegu.
- Brodawki: przy nazwie „od 130 zł” (cennik bez zmian, 130 zł za 1 sztukę).

## Runda 3: W4–W6 (23.12.2026)
Prośba Daniela: zachować kolorystykę obecnej strony, inne kroje niż na stronach „z AI”, trzy poziomy: minimalistyczna, średnia, bogatsza, ze smakiem, bez fajerwerków.
Paleta wspólna (z CSS podoclinicsuwalki.pl i logo): oliwka #676c58 (ciemniejsza od #757b62, żeby biały tekst był czytelny), szałwia #edefeb, khaki #bdb486, brąz logo #7a5c4c, tekst #33382a.
| Wariant | Kroje | Pomysł |
|---|---|---|
| w4 „Cisza” (minimalistyczna) | Fahkwang (jedyny krój) | biel, listy z cienką linią, zdjęcie z gabinetu rozszerza się do krawędzi przy przewijaniu |
| w5 „Przy boku” (średnia) | Taviraj + Proza Libre | stały oliwkowy panel z menu i telefonem, cennik w zakładkach |
| w6 „Kamienie” (bogatsza) | Marmelad + Ancizar Sans | ślad stopy z logo ułożony z kamieni, w środku zdjęcie; zabiegi jako kamienie |
- Kroje odrzucone w próbie: Laila (błędne „ó” w pliku, wygląda jak „ò”), Niramit (dziury przy „j”), Philosopher (zastępcze „ł”).
- Strona wyboru p/podoclinic/ pokazuje W4–W6, W1–W3 są tylko linkami na dole.

## Runda 4: W6 po uwadze Daniela i researchu (23.12.2026)
Uwaga: „Kamienie” nie najgorsza, ale porozrzucana, bez składu i ładu; zrobić research najlepszych stron gabinetów.
- Obejrzane na zrzutach: Integrated Podiatry (AU), Dębski Clinic (PL), Praxis Leandra Isler (CH), Tia, One Medical, Parsley Health, Midi, Heyday, Skin Laundry, Bespoke Podiatry, Anderson Podiatry, Kindbody, MyHealthPrac, Podologmed.
- Wnioski: jeden motyw na całą stronę (Integrated: jedno zdjęcie stóp i jedno zdanie); wejście przez objaw, nie nazwę zabiegu (Tia „Symptoms we treat”); nagłówek stoi z lewej, treść w liniach z prawej (Dębski); bardzo duży, krótki nagłówek (Leandra Isler); 2 kolory na ekran. Odstrasza: Anderson (5 kolorów, dużo kształtów, wyskakujące okna).
- Zmiany: usunięte kolorowe plamy-zabiegi, zdjęcia w obłych kształtach, kafle cennika w 4 kolorach, brąz i khaki. Zostaje jeden motyw: stopa w hero + ta sama stopa przy liście zabiegów podświetla palce / śródstopie / piętę. Siatka 4 + 8 kolumn wszędzie, promień 20 px, kolory szałwia + oliwka.

## Runda 5: W7 i W8 według dwóch inspiracji Daniela (23.12.2026)
Daniel wskazał integratedpodiatry.com.au (minimalizm) i leandra-isler.ch (efekty przy przewijaniu); chce dwóch wersji „pod podologię”.
- W7 „Dobre ręce” (wzór: Integrated Podiatry): zdjęcie na cały ekran z dużym szeryfowym napisem, potem jedna myśl na środku, dalej pary zdjęcie + tekst, cennik w rozwijanych grupach. Kroje: Gilda Display + Instrument Sans (tylko przyciski). Tło #ecedea. Zdjęcia stonowane filtrem (saturate .4–.62), w menu tylko telefon i „Menu”, małe stopy w rogu „idą” przy przewijaniu.
- W8 „Głębia” (wzór: Leandra Isler): Host Grotesk, tło khaki #ebe7d3, oliwka #676c58, ciemny #2f3327. Ruch 3D: bryła śladu stopy (16 warstw SVG) obraca się przy przewijaniu i od kursora; zdjęcie podnosi się z pochylonej karty na cały ekran; słowa akapitu zapalają się po kolei; zabiegi jako karuzela w głąb (na telefonie zwykła lista z wjazdem); wielkie hasło w trzech rzędach; kafle z plusem.
- Na telefonie i przy „ogranicz ruch” sceny przypięte są wyłączone, zostaje lekki wjazd. Bez JS wszystko widoczne.
- Zdjęcia tylko prawdziwe (Natalii). Do decyzji: czy dorobić w Gemini spokojne zdjęcia stóp w stylu studyjnym (wtedy W7 będzie bliżej wzoru).
- Odrzucony krój: Rosarivo (zepsute polskie znaki).

### Runda 5b: zdjęcia studyjne w W7 (23.12.2026)
- Daniel: „Dorób zdjęcia”. Trzy kadry z darmowego Gemini (szarozielone tło, lniane spodnie, bez twarzy): `stopy-1` (wejście), `stopy-2` (przy „W czym pomagam”), `stopy-3` (pas „Mobilna wizyta”). Źródła 2688 px tylko lokalnie; w repo WebP.
- Prawdziwe zdjęcia zostają tam, gdzie mowa o Natalii i gabinecie: portret w „Kilka słów o mnie”, zdjęcie przy lampie w „Mój gabinet”. Zdjęcia zabiegu i autoklawu zeszły ze strony głównej W7 (są na podstronach).
- Do powiedzenia Natalii: trzy zdjęcia stóp są poglądowe (wygenerowane), przy wdrożeniu można je zastąpić sesją w gabinecie.

### Runda 5c: logo i zdjęcia w W8 (23.12.2026)
- Uwaga Daniela: logo wpadało w czerwień. W oryginale (`logo-2.png-522x163.png`) to przejście od szarobrązu #91827d do piaskowego złota #c7b299, a nasze `logo-ciemne.webp` było płaskie #704c3c. Odtworzone z oryginału z przezroczystością i gradientem; dotyczy wszystkich wersji z jasnym tłem. Nie przemalowywać logo na jeden kolor. Stary plik: `logo-ciemne-przed-r5c.webp`.
- W8: dwa kadry z Gemini na ciepłym kremowym tle: `kamien-1` (karta na wejściu), `kamien-2` (przy haśle „Z sercem, wiedzą i empatią”, przechyla się przy przewijaniu). Prawdziwe zdjęcie Natalii przy lampie przeniesione do „Mój gabinet”.

### Runda 5d: kwiat zamiast bryły stopy w W8 (23.12.2026)
- Daniel: bryła stopy 3D „niezbyt dobrze wygląda”; chce czegoś jak kwiat na leandra-isler.ch, w naprawdę dobrej jakości. Odrzucone: bryła z warstw SVG (wygląda sztucznie). Nie wracać do brył składanych z CSS.
- Zamiast niej rumianek (kojarzony ze zdrowiem i pielęgnacją): film z darmowego Gemini (Veo, 1280×720, 10 s, rozkwit z pąka), 75 klatek wyciętych z tła do WebP z przezroczystością (`p/podoclinic/img/kwiat/00–74.webp`, 495×604, razem ok. 1,3 MB; telefon ładuje co drugą). Skrypt: `narzedzia/kwiat_wytnij.py` (uruchamiać w folderze z klatkami `k/*.png`; liczy ok. 15 min).
- Ruch: po wejściu kwiat sam rozkwita do ok. 56% (komputer) albo do końca (telefon); przewijanie otwiera go do końca, obraca w perspektywie i odsuwa. Bez JS i przy „ogranicz ruch”: nieruchomy otwarty kwiat.

### Runda 5e: nowy kwiat, karty zabiegów, płynność W8 (23.12.2026)
- Daniel: płatki półprzezroczyste → film wygenerowany od nowa (Gemini/Veo) na ciemniejszym, jednolitym tle khaki, żeby biel dała się czysto wyciąć. Teraz 56 klatek 520×550 (`kwiat/00–55.webp`, ok. 1,9 MB), wycinanie w kilka sekund (`narzedzia/kwiat_wytnij.py`, OpenCV). Wniosek: biały obiekt generować na wyraźnie ciemniejszym tle.
- Karty zabiegów (karuzela na komputerze): stopa została, ale przeniesiona do prawego górnego rogu i większa, w lewym rogu nazwa strefy (Paznokcie / Śródstopie / Pięta), karty nie nachodzą już na siebie (rozstaw 1,03 szerokości), środkowa karta ciemnooliwkowa z jasną stopą. Powód: wcześniej karty zasłaniały sobie nawzajem tytuły i stopy, wyglądało to na bałagan.
- Płynność: ruch sterowany przewijaniem idzie za wygładzoną pozycją (dogania przewijanie zamiast skakać z każdym ruchem kółka), wjazdy `[data-t]` liczone z położenia w układzie strony (bez sprzężenia z własnym przesunięciem) i z łagodnym początkiem/końcem.

### Runda 5f: szałwia wpleciona w napis zamiast rumianku (23.12.2026)
- Daniel: rumianek „pierdołowaty, tanie 3D”; na leandra-isler.ch roślina jest duża i przeplata się z napisem. Odrzucone: mały wycięty kwiat-naklejka obok napisu i obracanie go w perspektywie.
- Teraz: duża szałwia (film z darmowego Gemini/Veo, rośnie od dołu kadru), 60 klatek 1280×720 w `p/podoclinic/img/rosl/` (ok. 1,1 MB). Tło filmu przeliczone dokładnie na kolor strony #ebe7d3 (`narzedzia/roslina_tlo.py`), więc nie ma wycinania ani obwódek: roślina wygląda jak sfotografowana na stronie.
- Przeplatanie: liście są PRZED pierwszą linią napisu („Podolog”), a druga linia („w Suwałkach”) jest PRZED rośliną. Technicznie dwie warstwy płótna: tylna pod tekstem, przednia nad tekstem przycięta do wysokości pierwszej linii, z tłem usuwanym w przeglądarce. Położenie łodygi liczone od końca słowa „Podolog”, żeby liść nie zasłaniał liter na żadnej szerokości.
- Ruch: po wejściu roślina sama podrasta do ok. 55%, przewijanie dopowiada resztę; potem lekko odjeżdża w górę i gaśnie pod kartą ze zdjęciem. Telefon: roślina mniejsza, po prawej, za tekstem, bez przeplatania.
- Pliki `img/kwiat/` usunięte.

### Runda 5g: spokojniejsze hero W8 (23.12.2026)
- Daniel: za dużo się dzieje, na starcie ma być sama szałwia. Zdjęcie stóp na starcie jest poza ekranem (też na telefonie: pierwszy ekran = napis, przyciski, szałwia u dołu).
- Kolejność przy przewijaniu (scena 310vh): roślina dorasta przy ostrym napisie → napis gaśnie → zdjęcie wjeżdża od dołu i zakrywa roślinę. Usunięte rozmycie napisu.
- Położenie rośliny liczone też od linku WhatsApp, żeby liście nie wchodziły na przyciski (komputer).

### Runda 5h (23.12.2026): ryciny na kartach, logo, marynarka
- Karty zabiegów W8: proste sylwetki stóp „zbyt proste” → rycina w stylu atlasu (Gemini, `img/stopa-spod.webp`, `img/stopa-gora.webp`, przez `stopy_atlas.py`) + okrągłe powiększenie z osobno narysowanym problemem dla każdego z 8 zabiegów (`stopy8.py`, SVG). Bez drastycznych zdjęć. Na telefonie samo powiększenie. W6 używa nadal starej `stopa()`.
- Logo `logo-ciemne.webp` przyciemnione w tym samym złoto-brązowym odcieniu (#4c3f32 → #7a5d32, kontrast napisu z 2,1:1 na ok. 4,9:1); w W8 większe: 60 px, telefon 50 px. Poprzednie: `logo-ciemne-przed-r5h.webp`.
- Portret: błękitna marynarka → szałwia (`portret_barwa.py`, lokalnie, twarz bez zmian). Wspólny plik dla wszystkich wersji; oryginał `portret-blekit-przed-r5h.webp`. Do akceptacji Natalii.

### Runda 5i (23.12.2026): marynarka od nowa
- Daniel: przebarwienie „słabe”, widać na włosach i przy dłoni. Powód: praca na małym pliku ze strony (652 px). Teraz z oryginału z aparatu (`DSC_0357.jpg`, folder „Strona Podoklinika/Zdjęcia”, 3224×4846): `portret_barwa.py` rozkłada każdy piksel na materiał + włos/skórę/ścianę i podmienia tylko materiał.
- Plik `img/portret-2.webp` (1304×1960, ostrzejszy także na telefonie) zamiast `portret.webp` we wszystkich wersjach. Zasada: retusz zawsze zaczynać od największego oryginału.

### Runda 5j (23.12.2026): galeria, opinie Google, mapka (W7 i W8)
- Daniel: „marynarka super”; prosi o galerię (kilka zdjęć na przykład), opinie Google z oceną 5,0 na dole i mapkę, w stylu każdej wersji.
- Galeria: zdjęcia z sesji w gabinecie (`Strona Podoklinika/Zdjęcia`) + 4 łagodne „przed i po” z obecnej strony + link do 27. W7: spokojna siatka, stonowane kolory. W8: dwie taśmy zdjęć jadące w przeciwne strony przy przewijaniu (telefon: przesuwanie palcem).
- Opinie: 5,0 z 83 opinii (odczyt 23.12.2026), 5 cytatów słowo w słowo bez emotek, imię + inicjał, bez rodziny. W7: jedna naraz, strzałki. W8: wielkie „5,0” i karty. Liczbę opinii aktualizować przed wdrożeniem (`tresc.py`).
- Mapka: własny rysunek w palecie wersji z danych OpenStreetMap (`mapa.py`, podpis obowiązkowy), Google dopiero po kliknięciu. Link i współrzędne wskazują teraz wizytówkę PodoClinic (wcześniej sam adres, punkt ok. 170 m obok).
- Klasa pinezki to `.mpin`, bo `.pin` to scena hero w W8.

### Runda 5k (23.12.2026): menu, barwy zdjęć, płynność, satelita (W7 i W8)
- Menu: Daniel odrzucił białą kartę („zwykłe, nie pasuje do stylu”). Teraz panel z prawej (telefon: cały ekran), duże linki krojem nagłówków między cienkimi liniami, telefon i adres na dole. W7 kamienny i ostre krawędzie, W8 ciemna oliwka i zaokrąglenia (widoczne ≤ 1080 px).
- Zdjęcie gabinetu w W8 było za chłodne do kremu: `narzedzia/barwy.py` ociepla ściany i gasi róż, skóra bez zmian. Ta sama korekta w galerii i portrecie W8; W7 ma swoją, przygaszoną, zapisaną w plikach zamiast filtra CSS.
- Mapka: przełącznik Plan / Mapa Google / Satelita pod mapą, Google ładuje się dopiero po kliknięciu. W7 cienka ramka z marginesem jak passe-partout, W8 bez ramki.
- Płynność: `lekkie.py` (zdjęcia w 2–3 rozmiarach, klatki szałwii z gotową przezroczystością w `img/szalwia/`), `wypal.py` (ryciny stóp jako obrazki zamiast SVG; uruchomić po zmianie `stopy8.py`), potem `buduj.py`. Zdjęcia mają rozmyty podgląd od razu, a dalsze dociągają się w tle po wczytaniu strony. W8 przy procesorze 4× wolniejszym: karuzela z 19 do 50 kl./s, hero z 39 do 59 (pomiar przed i po zmianach w tej rundzie). Nie wracać do filtrów CSS na zdjęciach, `getImageData` w pętli i dużych SVG na ruchomych kartach.

## Runda 6: Natalia wybrała W8 (mail, 2.01.2027)
- Wybór: szałwia (W8), kolorystyka zostaje. W gabinecie i na wizytówkach ma beż; tło W8 już jest beżowe, więc palety nie ruszamy.
- Nowa usługa „Pobieranie wymazów mykologicznych”, 220 zł: własna sekcja `#wymaz` ze zdjęciem z gabinetu, cennik, podstrona paznokci zmienionych chorobowo, lista w formularzu.
- Wizyty mobilne: dopłata 50% (było błędnie 30%). Zostają tylko w cenniku, bo Natalia musi je mieć, ale nie chce, żeby o nie proszono. Usunięte: blok „Zapytaj o dojazd”, wybór „U mnie w domu”, zdania w „O mnie”, opis dla Google. Nie przywracać.
- 18 nowych kolaży: `efekty/28–45` (`nowe_2027.py`), „przed” zawsze na górze albo z lewej; na /efekty/ idą pierwsze, na głównej tylko łagodne. Zielony paznokieć przyszedł dwa razy, użyty raz. Z kadru wymazu wycięta podpisana szalka. Oryginały: Dysk Google, Podoklinika/Zdjęcia od Natalii 2027-01-02 (nie do repo). Natalia dośle kolejne.
- `buduj.py w8` buduje tylko W8. W1–W7 nie były przebudowane po zmianie `tresc.py`.

## Obecna strona (repo podoclinic), 26.12.2026
- Dodane pod „podolog Suwałki”: sekcja „Podolog w Suwałkach” pod hero, „Z jakim problemem przyjść do podologa?” (6 problemów z cenami), pytanie o cenę w FAQ, tytuł „Podolog Suwałki – PodoClinic…”, linki z podstron (commit c40de2b).
- Przy wdrożeniu W7/W8 zachować: tytuł zaczynający się od „Podolog Suwałki”, tę odpowiedź blisko góry i ceny przy problemach. Ceny są teraz na stronie głównej i w page3.html: zmieniać w obu miejscach.
- Punkt odniesienia (28 dni do 24.12): „podolog suwałki” 312 wyświetleń, 23 kliknięcia, miejsce 3,9; sprawdzić ok. 20.01.

- 27.12.2026: cennik (page3) dostał nagłówek, najważniejsze ceny na górze i 6 pytań o ceny; „O mnie” (page5) nowy tytuł z nazwiskiem, nagłówek i opisy certyfikatów; page2, 3, 5, 6 mają adres kanoniczny, a zapomniana kopia cennika („page3 — kopia.html”) wskazuje na page3. Na „podolog suwałki cennik” główny ma być cennik.
- Ceny są teraz także w sekcji na górze page3 i w „Pytania o ceny”: przy zmianie poprawić razem z cennikiem i stroną główną.
- Google 27.12 („podolog suwałki”): mapa: Kożuchowska, PodoClinic (5,0, 83 opinie), Berkane; strony: berkane.pl, potem PodoClinic. Spadek 353 → 202 kończy się 25.12, czyli przed zmianami z 26.12.

## Do potwierdzenia z Natalią
- ROZSTRZYGNIĘTE 2.01.2027: wizyty mobilne +50% oraz dojazd. Poprawione też w cenniku działającej podoclinicsuwalki.pl (page3.html), razem z wymazami 220 zł.
- Nazwisko: strona Złotorzyńska, certyfikaty i profile Popiel.
- Modzele i pękające pięty: w cenniku jest pozycja „od 130 zł”, a zabiegi podstawowy i rozszerzony kosztują 170 i 210 zł. Którą cenę pokazywać przy dolegliwości?
- Godziny przyjęć (brak na stronie). Blog (page4) miał same tytuły bez treści, pominięty.

## Pliki
- `narzedzia/tresc.py` (cała treść i ceny), `zrodla/` (wygląd), `buduj.py` (budowa), `sprawdz.py` (czy nic nie zginęło), `zdjecia.py`.
- Wdrożenie: `python -X utf8 _firma/klienci/podoclinic/narzedzia/buduj.py --wdrozenie w2 KATALOG` (sitemap, canonical, przekierowania page2–page6). Zachować CNAME, plik google4e05…html i zliczanie kliknięć Cloudflare z `assets/js/zadzwon.js`.

**Search Console (27.12):** prośba o indeksowanie przyjęta: strona główna, page3 (cennik), page5 (O mnie); mapa witryny przesłana ponownie (5 podstron).
