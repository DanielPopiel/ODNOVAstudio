# DESIGN.md: Biuro Rachunkowe ABAK (biuroabak)

## Klient
- Biuro Rachunkowe ABAK, Warszawa-Ursynów i Grodzisk Mazowiecki, księgowość od 1992. Obecna strona: biuroabak.pl (WordPress, © 2017, wciąż „25 lat”; sprawdzona 24.12.2026, bez zmian od października).
- Czego chce (mail 7.10.2026): nowa strona na 35-lecie w 2027, nowocześnie i świeżo, działa na telefonie, sam dodaje aktualności, „to nie musi być rozbudowana strona, bo ludzie nie czytają”. Prosił też o przykłady ostatnich prac.
- Status: 12.10 dostał trzy rozbudowane wersje (W1–W3), od tego czasu cisza, bez odmowy. Bez odpowiedzi klienta NIE piszemy, najpierw dzwoni Daniel (karta klienta: 18.01.2027). Audyt sprawy: AUDYT.md.

## Warianty
| Wariant | Pomysł | Kroje | Długość (1440×900) | Status |
|---|---|---|---|---|
| w1 | zmierzch, ciepłe światło w oknach biura | Brygada 1918, Hanken Grotesk | 12,8 ekranu | wysłany 12.10 |
| w2 | liczydło, ciemna zieleń i mosiądz | Imbue, Onest | 9,7 | wysłany 12.10 |
| w3 | jasna, granat i błękit (hero-a…d, scenariusze = próby) | Funnel Display, Funnel Sans | 6,3 | wysłany 12.10 |
| **w4 „Regał 35”** | 35 segregatorów 1992–2026 układa się w porządek i tworzy liczbę „35”, czerwony 2027 czeka na firmę klienta | Anek Latin (jeden krój, szerokość 100–125) | 4,4 (telefon 5,6) | opublikowany 24.12.2026, klient jeszcze nie widział |

## W4: paleta (z logo klienta)
- `--ink #172A38`, `--blue #41AAE1` (sekcja Aktualności), segregatory `#2C97D3`, `--red #E02E2E`, tło `--wall #E7F2F9`, deski `--deska #C7E1F3`, biel.
- Czerwony znaczy jedno: rok 2027 (poza tym tylko logo i kreska w menu). Nie dawać go na przyciski ani ceny.

## W4: układ i ruch
- Hero (regał) → Ceny (cztery segregatory na płask) → Aktualności + okno dodawania wpisu → Opinie i trzy fakty → Kontakt (kadr z czerwonym 2027) → stopka. Oba telefony: nagłówek, hero, kontakt, dolny pasek na telefonie. W nagłówku i w pasku pokazują się dopiero pod hero, bo w hero stoją duże.
- Hero to prawdziwe 3D (three.js, `js/regal.js`): 1 jednostka = 1 px, więc półki 3D stoją równo z półkami w HTML. Układa się raz przy wejściu (ok. 5 s), potem segregator wysuwa się po najechaniu albo dotknięciu i pokazuje fakt z roku (`FAKTY` w `js/strona.js`: tylko daty powszechnie znane + certyfikat z 1997). Klik w 2027 prowadzi do kontaktu.
- Zanim wczyta się 3D: `img/regal-start.webp`; bez JS / WebGL: `img/regal.webp`. Przy wyłączonym ruchu regał jest od razu ułożony.
- Dodawanie wpisu to pokaz: wpis znika po odświeżeniu i strona o tym mówi. Przy wdrożeniu: WordPress.

## Decyzje i powody (24.12.2026)
- Jedna wersja zamiast 3–4 i krótko: tak chciał klient.
- Jubileusz pokazuje przedmiot z ich pracy, nie tort ani złota wstążka. Pomysł „okna biura” i liczydło były już w W1 i W2.
- „35” ma niebieski margines u góry: gdy cyfry dotykały półki, liczba się rozpadała, a lata były nieczytelne.
- Audyt UX (24.12): czerwony 2027 stoi poza „35” (35 lat = 35 niebieskich), H1 wyraźnie większy od H2, pełne etykiety z rokiem zamiast dwukolorowych, na telefonie pokaz dodawania wpisu zwinięty do przycisku. Pominięte: adresy w stopce (powtórka tuż pod kontaktem).
- MultiRach W2 też ma segregatory (ciemne, fotorealistyczne); W4 celowo inne: jasne, z ruchem, inny nagłówek.
- Usunięte jako niepotwierdzone na stronie klienta: „najczęściej wybierana”, „nieprzerwanie”, „klienci od lat dziewięćdziesiątych”, godziny konsultacji.
- Adres mailowy tylko biuro@biuroabak.pl. W2 i W3 podają poczta@biuroabak.pl, którego na stronie klienta NIE ma.

## Ściąga na telefon (Daniel)
„Dzień dobry, Daniel Popiel z ODNOVA Studio. W październiku pokazałem Państwu trzy wersje strony i były za rozbudowane, a prosili Państwo o krótką. Przygotowałem więc jedną nową na 35-lecie: na wejściu 35 segregatorów, od 1992 roku, układa się w liczbę 35, a czerwony 2027 czeka na nowego klienta. Całość to ceny, aktualności, które dodają Państwo sami, i telefony do obu biur. Mogę teraz podesłać link i przykłady naszych ostatnich stron?”

## Do ustalenia z klientem
- Trzy wpisy w Aktualnościach są przykładowe (strona to mówi); płaca minimalna 2027 i limit KSeF sprawdzone 24.12.2026. Czy ceny 99 / 199 / 799 / 35 / 25 zł nadal obowiązują (stara strona, 2017)?
- Prawdziwe zdjęcia biura i zespołu, NIP do stopki, logo w wektorze, adres logowania do Saldeo.

## Pliki
- `p/biuroabak-w4/` (HTML, CSS, `js/`, `img/`, `og.jpg`). Bez skryptu budującego, poprawki wprost w plikach.
- Wcześniejsze rundy: `Documents\Claude\Abak Jan Kułakowski\brief.md`, kopia strony klienta: tamże `analiza\src\`.
- `img/rok-2027.webp`, `img/regal.webp`, `img/regal-start.webp` i `og.jpg` to rendery tego samego regału; po zmianie wyglądu segregatorów trzeba je zrobić od nowa (kamera przez `__regal.debug.override`).
