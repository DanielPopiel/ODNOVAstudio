# DESIGN.md: Geoplan Usługi Geodezyjne s.c. (geoplan)

## Klient
- Geodeci z Białych Błot koło Bydgoszczy, od 1988 r. (nowa spółka od 2017). Tomasz Kowalewski, Piotr Ćwikliński. Tel. 530 008 808, 52 349 40 68.
- Obecna strona geoplan.pl jest nowa (maj 2026, WordPress/Divi). Argument to nie „stara strona”, tylko lepsza droga klienta i mocniejsze pierwsze wrażenie.
- Wątek: „jeszcze raz w sprawie strony”. 1.12 poprosili o podgląd, 2.12 poszły W1 i W2, 17.12 przypomnienie, cisza. W3 wysyła Daniel najwcześniej 5.01.2027, razem z telefonem.

## Warianty
| Wariant | Pomysł | Kroje | Hero / ruch | Status |
|---|---|---|---|---|
| w1 „Pomiar” | ciemna, filmowa | Red Hat Display / Text | film z drona o zmierzchu | wysłany 2.12, nie ruszać |
| w2 „Mapa” | jasna, techniczna | Anybody, IBM Plex | mały szkic tyczenia | wysłany 2.12, nie ruszać |
| **w3 „Od pustej działki do odbioru domu”** | praca geodety gra główną rolę | **Zalando Sans SemiExpanded** (nagłówki), **Encode Sans Semi Condensed** (tekst) | scena 3D z prawdziwego terenu, sterowana przewijaniem | opublikowany 24.12, nie wysłany |

## Dlaczego powstał W3
- W1: ciemne zdjęcie o zmierzchu, napis w lewym dolnym rogu i licznik 01/03, układ jak ABAK W1. W2: czytelny, ale pusty, szkic działki za mały.

## W3: scena w hero
- Kolejność: puste pole → od stanowiska (tachimetr 3D na statywie) rozchodzi się fala pomiaru, drzewa i domy zamieniają się w mapę → granica działki → promienie i paliki, sznur obrysu → czerwone krawędzie domu → rosną ściany i dach, wraca krajobraz, na końcu trawnik i żywopłot.
- Teren prawdziwy: 400×400 m pod Bydgoszczą z otwartych danych GUGiK (ortofotomapa, NMT 1 m, skaning LiDAR 2024). Rzędne i warstwice są prawdziwe, działka, sieci i dom przykładowe (jest o tym zdanie w stopce, zostawić).
- Czysty WebGL2, bez bibliotek (`scena.js`). Postęp wygładzony, w bezruchu lekki dryf kamery, wiatr i pojedyncze pomiary. Bez WebGL, bez JS i przy ograniczonym ruchu: plakat i trzy kadry w zwykłym układzie.
- Zanim scena się wczyta, napisy i tak idą za przewijaniem (na plakacie). Gdy `scena.js` nie dojdzie albo WebGL padnie, strona działa dalej.
- Od 26.12 zero punktów i pikseli: drzewa z małych kart liści zwróconych do kamery (telefon ok. 30 tys., komputer ok. 58 tys.), domy jako czyste bryły (kształt dachu z LiDAR, okna i dachówka w shaderze), grunt to ortofotomapa oczyszczona z drzew i cieni z wypalonym światłem słońca. Płótno nieprzezroczyste.
- Wysokie drzewa dalej niż 148 m od środka są wycięte: ich korony wisiały nad mgłą.
- Tachimetr (`tachimetr()`, shader `tach`, `ustaw()`): prawdziwa bryła 3D z cieniem, żółty statyw jak na zdjęciu klienta, czerwone detale z logo. Głowica obraca się do mierzonego punktu, dopiero potem idzie promień z obiektywu. Wysokość na ekranie prawie stała (ok. 84–124 px na komputerze, 76 px na telefonie), znika przy `p` .70–.76, zanim staną ściany.
- Kamera: tablice `K` (komputer) i `KM` (telefon). Układ pionowy od proporcji 17/20, ten sam warunek jest w CSS. Zakresy napisów: `data-od` / `data-do` w HTML. Podgląd dowolnego kadru: `?kadr=0.62`.
- Zasłona pod tekstem nigdy nie znika do zera (opacity .004): inaczej przeglądarka gubi 0,25 s przy jej pojawieniu.

## Paleta W3
- mgła `--mgla` #EBF0ED (niebo sceny = tło), papier #F8F9F5, sosna #13211C, tekst #3C4E46, czerwień przycisków i sekcji opinii #C92E10 (kontrast), znak z logo #E83817, panel kopalni #DCE6E1, luneta #04211F.

## Układ W3
- Jedna siatka trzech równych kolumn (`.s3`, `.d2` = dwie kolumny) dla usług, firmy, opinii, pytań i mapy dojazdu; te same odstępy `--od` i `--sek`.
- hero-scena → usługi (sześć równych pól 4:3; tytuły, opisy i linki w tych samych liniach dzięki `subgrid`; kopalnia jako rysunek warstwic, pod każdą usługą link, który ustawia rodzaj prac w formularzu) → Księżyc w krzyżu lunety „Celujemy dokładnie.” → firma od 1988 z autem, cztery równe zdjęcia z terenu 4:5 z krótkim podpisem → opinie na pełnej czerwieni (ocena w pierwszej kolumnie, cytaty w dwóch następnych) → pytania → kontakt na ciemnej zieleni: formularz (otwiera gotowy mail, a gdy poczta się nie otworzy, można skopiować treść) i sieć miejscowości z prawdziwych współrzędnych.
- Zdjęcia z geoplan.pl/realizacje, jedna wspólna korekta. Bez rozpoznawalnych twarzy (pominięte: FIGN7012, IMG_8494) i bez zdjęć stockowych.

## Odrzucone i dlaczego
- Znak z logo jako instrument (30.12): Daniel widział „czerwone kwadraciki”, nie było wiadomo, że to przyrząd.
- National Park (30.12): zaokrąglony krój nie podobał się Danielowi. Nowy jest szeroki i ostry, bliżej napisu w logo.
- Scena z punktów (24.12): Daniel widział „piksele”.
- Asymetryczna siatka usług z różnymi wysokościami zdjęć i pas zdjęć na całą szerokość (24.12): wyglądały nieporządnie.
- Lista haseł przy Księżycu (terminowość, komunikacja): może to napisać każda firma, lepiej mówią o tym opinie.
- Beż w panelu kopalni: jedyny ciepły kolor poza paletą.
- Napis w lewym dolnym rogu, licznik scen, ciemny zmierzch: podobieństwo do ABAK W1.
- Odległości w km na sieci miejscowości: geodeta od razu by je sprawdzał, a były liczone od przybliżonych środków miast.

## Do wdrożenia u klienta
- Prawdziwa wysyłka formularza z serwera i informacja o danych osobowych (treść od klienta).
- Nie sprawdzone na prawdziwym telefonie, tylko w emulacji 390 i 360 px.

## Uwagi Daniela i klienta (najnowsze na górze)
- 2026-12-30 (Daniel): inna czcionka i prawdziwy przyrząd do mierzenia zamiast czerwonego znaczka. Zrobione: Zalando Sans SemiExpanded z mniejszymi rozmiarami nagłówków, tachimetr 3D, nowe plakaty, og.jpg i mail.jpg. Krój ZATWIERDZONY przez Daniela 30.12 (wybrany z próbnika: Mona Sans, Aleo i Fira Sans Condensed odpadły).
- 2026-12-26 (Daniel): hero ma mieć lepszą jakość, „a nie jakieś tam piksele”, a dół ma być schludniejszy (zdjęcia, opisy, czcionki). Zrobione: nowa scena bez punktów, jedna siatka i mniej rozmiarów pisma.
- 2026-12-24: W3 opublikowany.

## Pliki
- Źródła: `Documents\Claude\Geoplan\w3\`: `src/index.src.html`, `src/scena.js`, `narzedzia/`. Zmiana treści: popraw `src`, potem `python -X utf8 narzedzia/buduj.py` (kopiuje do repo). Nie poprawiać `p/geoplan-w3/index.html` ręcznie.
- Dane terenu: `dane_sceny2.py`, potem `wypal_wszystko.sh` (światło na gruncie), wyniki do `dane/`; poprzednia wersja w `stare/` (surowe pliki GUGiK trzeba pobrać od nowa z opendata.geoportal.gov.pl). Po zmianie sceny: `plakaty.py`, `og.py`, `mail.py` (grafika do maila), `buduj.py`. Kontrola: `zrzuty.py`, `klik.py` (menu, formularz, awarie), `plyn.py`. Grafika do maila: `src/mail.jpg`.
