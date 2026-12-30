# DESIGN.md: olimpia-fitness

> Szkic wygenerowany skryptem `design_z_makiety.py`. Uzupełnij sekcje z `_SZABLON.md`.

## olimpia-fitness

- Kroje: Instrument Serif, Hanken Grotesk
- Najczęstsze kolory: #FFFFFF #2A3140 #E8EBF0 #D6D9EC #E2C27A #F5F2EA #16192A #5B6070
- Zmienne CSS:
  - `--bg: #F5F2EA`
  - `--paper: #FFFFFF`
  - `--ink: #16192A`
  - `--mut: #5B6070`
  - `--line: #DAD8D0`
  - `--acc: #161D45`
  - `--dark: #12162E`
  - `--dmut: #A6ADBB`
- Kolejność sekcji: wrap → od2000 → dzisotwarte → stara → common → start

## olimpia-fitness-w1

- Kroje: Big Shoulders Display, Albert Sans
- Najczęstsze kolory: #161D45 #F3EEE2 #1C1A1E #F6F1E4 #000000 #FFFFFF #14182B #FFFDF7
- Zmienne CSS:
  - `--bg: #f3eee2`
  - `--bg2: #1c1a1e`
  - `--ink: #161d45`
  - `--ink2: #f3eee2`
  - `--acc: #d3ab4e`
  - `--acc2: #e3c373`
  - `--onacc: #161d45`
  - `--gd: #755a12`
  - `--line: rgba(22,29,69,.2)`
  - `--paper: #fffdf7`
  - `--hdrbg: rgba(243,238,226,.97)`
  - `--hdrbg2: #f3eee2`
  - `--hdrink: #161d45`
  - `--hdrline: rgba(22,29,69,.16)`
- Kolejność sekcji: hero → bilet → klub → miejsca → strefy → cennik → sec → kontakt

## olimpia-fitness-w2

- Kroje: Teko, Onest
- Najczęstsze kolory: #FFFFFF #0F1530 #F4F5F8 #14182B #12794A #A8281F #0C0F20 #C9CBD8
- Zmienne CSS:
  - `--bg: #f4f5f8`
  - `--bg2: #0f1530`
  - `--ink: #0f1530`
  - `--ink2: #f4f5f8`
  - `--acc: #c1121f`
  - `--acc2: #9e0e19`
  - `--onacc: #fff`
  - `--line: rgba(15,21,48,.16)`
  - `--paper: #fff`
  - `--hdrbg: rgba(244,245,248,.96)`
  - `--hdrbg2: #f4f5f8`
  - `--hdrink: #0f1530`
  - `--hdrline: rgba(15,21,48,.14)`
- Kolejność sekcji: hero → stats → strefy → cennik → klub → opinie → sec → kontakt

## olimpia-fitness-w3

- Kroje: Anton, Hanken Grotesk
- Najczęstsze kolory: #0A0A0A #F4F1EA #FFFFFF #14182B #050505 #111111 #0C0F20 #C9CBD8
- Zmienne CSS:
  - `--bg: #0a0a0a`
  - `--bg2: #181818`
  - `--card: #202020`
  - `--ink: #f4f1ea`
  - `--mute: #b9b4a8`
  - `--acc: #f2c230`
  - `--acc2: #ffd54d`
  - `--onacc: #0a0a0a`
  - `--line: rgba(244,241,234,.14)`
  - `--paper: #f4f1ea`
  - `--hdrbg: rgba(10,10,10,.94)`
  - `--hdrbg2: #0a0a0a`
  - `--hdrink: #f4f1ea`
  - `--hdrline: rgba(244,241,234,.12)`
- Kolejność sekcji: start → klub → strefy → sec → cennik → kontakt

## olimpia-fitness-w4

- Kroje: Kanit, Familjen Grotesk
- Najczęstsze kolory: #FFFFFF #EEEEEE #0B0B0B #000000 #DDDDDD #313131 #00D084 #0693E3
- Zmienne CSS:
  - `--acc: var(--wp--preset--color--akcent,#e2231a)`
  - `--acc2: #bf160e`
  - `--k: #0b0b0b`
  - `--g: #f5f5f5`
  - `--ink: #0b0b0b`
  - `--mute: #4a4a46`
  - `--line: rgba(11,11,11,.12)`
- Kolejność sekcji: start → strefy → klub → galeria → wp-block-group → opinie → cennik → zajecia → aktualnosci → faq → kontakt


## Decyzje – 7–8.12.2026: klient wybrał W3 „Ciężar”, wdrożenie jako motyw WordPress

- W3 zostaje bez zmian wizualnych: czarny #0a0a0a + żółty #f2c230, kroje Anton i Hanken Grotesk (teraz z lokalnych woff2), te same wjazdy i ruch. Powód: klient wybrał ten wygląd.
- Treści pochodzą z briefu Julii Kosakowskiej (Google Doc), poprawione pod SEO. H1 to „25 lat tradycji” z ukrytym dopiskiem „siłownia Saska Kępa, Warszawa”. Tytuł karty zaczyna się od „Siłownia Saska Kępa”. Dodane JSON-LD ExerciseGym.
- Nowe sekcje: usługi (4), historia „kiedyś/dziś”, mozaika „Nasz klub”, opinie, cennik (karnety / senior·student·day pass), zespół (12 osób, monogramy zamiast zdjęć), aktualności (wpisy WP), partnerzy, dojazd, FAQ, kontakt.
- Zdjęcia: tylko prawdziwe kadry klubu z sesji Sony (z01–z42), bez ludzi. Zdjęcia ćwiczących, zespołu, sauny i fizjo oraz stare zdjęcie sali dośle klient. Do tego czasu „kiedyś” = ściana pamiątek (z39).
- Technika jak W4: motyw blokowy (theme.json, bloki core), filtr PHP spłaszcza przyciski do `a.btn`, a adapter JS układa DOM jak w statycznej W3. Źródło jest w folderze klienta `wp/buduj_w3.py`, `wp/src3/` i `wp/eksport_w3.py`. Publikacja to eksport z Playground plus zip motywu i blueprint („Wypróbuj edycję w WordPressie”).
- Audyt impeccable: kontrast listy partnerów podniesiony do #8f8a7e, „Poznaj…” w zespole ma min. 44 px, w eksporcie jest jeden opis meta.
- 9.12: wjazdy kafelków znikały, bo zabezpieczenie w skrypcie po 5 s bez przewijania pokazywało wszystko naraz (pierwszy ekran to samo hero). Teraz pokazuje tylko to, co już jest na ekranie; reszta wjeżdża przy przewijaniu.

- 9.12: Partnerzy z logotypami: MultiSport, Medicover Sport, Technogym jako białe SVG (oficjalne pliki ze stron marek), domyślnie szare (opacity .6), na hover żółte (filtr pod --acc). Fit Profit, Waryński Żelechów i Sevim zostają napisem Anton: brak pewnego logo (fitprofit.pl nie działa; znalezione „Sevim” i „Waryński” to inne firmy).
- 13.12 (materiały od Roberta z 9.12): logo w oryginalnych kolorach (granat + złoto, z PDF klienta) z cienkim kremowym obrysem, bo sam granat ginie na czerni; Robert prosił o oryginalną kolorystykę. Nowa sekcja #fizjo po usługach: tekst, przycisk „Umów wizytę na Booksy” (olimpiafizjo.booksy.com/h), kod QR (tylko desktop) i 3 kadry z gabinetu. Fizjo też w slajdzie 4 hero (kadr bez twarzy, żeby napis nie zasłaniał), kafelku usług i aktualności. „Kiedyś” = sala siłowa z 2016 (stare zdjęcia od Roberta). Łazienki z paczki pominięte (słaba jakość).
- 14.12: regulaminy przeniesione ze starej strony jako podstrony motywu: /regulamin/ (klub, 16 pkt w 4 działach + RODO) i /regulamin-zajec/ (zapisy, wersja PDF z 1.2025: odwołanie 3 h). Treść poprawiona tylko językowo (kwoty i zasady bez zmian), na górze kafle „w skrócie”, numery Anton na żółto, kroki w kółkach, przełącznik między regulaminami, Drukuj. Linki: stopka, notka pod cennikiem, FAQ „Jak zapisać się na zajęcia fitness?”. Powód: profesjonalnie i widocznie, bez zaśmiecania strony głównej. Źródło treści: narzedzia/regulaminy_w3.py.
- 14.12 (r2): przy krokach zapisów zrzuty ekranu eFitness z PDF klubu (13 kadrów, miniatura ≤420 px + „Powiększ” = pełny ekran, Esc zamyka); krok „wejdź na stronę” bez zrzutu (pokazywał starą stronę). Przycisk „Kup karnet” w bloku pytań miał żółty tekst na żółtym (reguła linków) – poprawione.
- 14.12 (r3): logo przerobione (narzedzia/logo_kolor.py): margines przed obrysem, bo obrys był ucięty na końcach sztangi i dole napisu; pełne kolory zamiast 256-kolorowej palety, 738 px szer. (ostre na ekranach 2x–3x).
- 14.12 r4: logo ostrzejsze (cieńszy obrys 3 px przy 720, plik 364 px zmniejszany raz Lanczosem), nagłówek 66 px; „25 lat” → „27 lat” (hero, historia, usługi, opisy) na prośbę Daniela.
- 14.12 r5: logo w nagłówku nie zmniejsza się przy przewijaniu (zawsze 66 px), pliki logo w gotowych rozmiarach 100–262 px (srcset), przeglądarka nie skaluje. Warianty widoczności do wyboru: A obecne, B poświata, C kremowa plakietka, D jasna wersja.
- 14.12 r6: Daniel wybrał logo w oryginalnych kolorach (bez poświaty/plakietki/jasnej wersji). Obrys wygładzony (zaokrąglone narożniki, miękka krawędź), logo 76 px (telefon 56), menu bez animacji wjazdu przy przewijaniu – nie znika i nie skacze.
- 14.12 r7: większe menu – logo 88 px (telefon 62), linki 18 px/600, telefon 17 px/700, pasek 100 px; mieści się od 1024 px.
- 15.12 r8 (mail Roberta 14.12): logo – obwódka tylko przy granatowych napisach (bez sztangi i gwiazdek); w menu „Regulaminy ▾” na prawo od „Kup karnet” (rozwijana lista, w menu mobilnym jako 2 linki); slajdy 2 „Forma w każdym wieku” i 4 „Fizjoterapia w Olimpii” tekstami Roberta; Month 249, Senior 149; sekcja Fizjo z jego tekstem i przyciskami; cennik – 3. zakładka „Solarium · Fizjoterapia” (4,50 zł/min, 200 zł/50 min – z olimpiafitness.pl/cennik, do potwierdzenia); „Kiedyś” = inne zdjęcie z 2016 (k02), przy opiniach z39 (ściana pamiątek).
- 15.12 r9: „Kiedyś” = powolny pokaz 6 zdjęć z 2016 (k02–k07: wolne ciężary, strefa relaksu, sala siłowa, recepcja, hantle, sala fitness), przenikanie 1,8 s co 5 s + lekki najazd, tylko gdy sekcja widoczna; przy ograniczeniu ruchu stoi pierwsze.
- r10 (18.12): Robert zgłosił rozjechany pasek na laptopie (1366–1536 px: „Grafik zajęć”, telefon i „Kup karnet” łamały się na 2–3 linie). Pasek .hdr .wrap szerszy (1520 px), napisy bez łamania, ≤1440 px menu 16 px, ≤1320 px bez numeru telefonu. Sprawdzone 1024–1920: jedna linia.
- r11 (18.12): zdjęcia zespołu od Julii (sesja 18.12, Dysk): portrety 4:5 w kartach (żółta kreska pod zdjęciem, delikatny zoom na hover), zdjęcie grupowe pod neonem OLIMPIA nad siatką (2:1, kadr 22% od góry). Kolejność: osoby ze zdjęciem najpierw; Cząstka, Roman, Jarek nadal monogram. Twarze z łagodniejszą obróbką (color .9), reszta strony bez zmian. Do potwierdzenia: która Magda to manager (Magda1), a która instruktorka (MagdaS1).
- r12 (20.12): wdrożenie przez paczkę dla Testin (hosting nie daje dostępu): WP 7.2 + motyw + baza MySQL pod https://olimpiafitness.pl. Formularz kontaktowy na żywej stronie wysyła przez wp_mail (inc/kontakt.php) – bez wtyczki; w wersji pokazowej nadal atrapa. Wygląd bez zmian.
- r13 (20.12): podstrona /polityka-prywatnosci/ (treść ze starej /rodo/, podstawy prawne poprawione na art. 6 ust. 1 lit. f, dopisany formularz i cookies) w stylu regulaminów, trzecia pigułka w nawigacji dokumentów, link w stopce i przy zgodzie RODO w formularzu. Motyw ma przekierowania 301 starych adresów (inc/przekierowania.php, tylko przy 404). Uwaga: WordPress ma własny szkic „Polityka prywatności” pod tym samym adresem – demo.php go publikuje i ustawia jako stronę prywatności.
- r14 (20.12, Julia): na zdjęciu grupowym czarny cień od dołu (gradient ~58% wysokości) i napis „Jesteśmy dla Ciebie!” w Anton, „Ciebie!” żółte; przyciski „Poznaj Roberta / Monikę / Darka / Svetę” – imiona w bierniku (C.BIERNIK). Magdy potwierdzone: Magda = manager, MagdaS = instruktorka. Cząstka, Roman, Jarek – zdjęcia „do ustalenia” (klient nie ma na tym tle).
- r15 (21.12, Robert): OPEN i FLEX wymagają umowy podpisanej w recepcji – zamiast „Kup Flex/Open” obrysowy czarny przycisk „Zapisz się w klubie” (→ #kontakt), MONTH zostaje żółty „Kup online”. Pod kartami (tylko zakładka Karnety) biała ramka z żółtą kreską i ikoną ⓘ: tekst Julii skrócony (C.KARNETY_UMOWA). Bez formularza – Daniel woli prosto; wp_mail na hostingu Testin niesprawdzony.
- r16 (21.12, Daniel): karnety od najtańszego: OPEN 179 → FLEX 219 → MONTH 249 (wcześniej OPEN w środku); OPEN dalej z etykietą „Najczęściej wybierany”.
- r17 (22.12, mail Roberta z 21.12): treści cennika OPEN/FLEX, Senior 149 w aktualnościach, bez Jumpingu na listach zajęć, „Sewim” przez W. Pod kartami czarny panel „Wybierz swój pakiet. Oszczędź aż 840 zł” (3 paski rocznego kosztu 2148/2628/2988 zł, długości proporcjonalne) – zamiast kopii kafelka z Instagrama. PZU Sport jako białe logo (PNG z JPG klienta); Waryński Żelechów usunięty z partnerów (nie mieścił się w wierszu), zostaje w opisie sprzętu. Jarek: kadr z sesji fizjo (t-jarek).
- r17: /regulamin-platnosci-online/ (treść ze starej strony, uchylone podstawy prawne zastąpione odesłaniem do RODO/„przepisów”). Wersja angielska /en/ + 4 dokumenty: tłumaczenie polskiego HTML słownikiem narzedzia/tlumaczenia_en.json; brak tłumaczenia zatrzymuje budowę (lista: wp/out/braki_en.json, dopisanie: narzedzia/dodaj_en.py). Bez aktualności po angielsku. Przełącznik EN/PL w ramce na końcu paska prowadzi do odpowiednika bieżącej strony.
- r17: naprawione przy okazji: stopka na telefonie (3 kolumny wychodziły poza ekran → 1 kolumna), rozjechany tekst zgody RODO w formularzu.
- r18 (23.12, Robert 22.12): strona ZAAKCEPTOWANA. Ostatnia poprawka: regulamin zapisów, karty partnerskie = Multisport, FitProfit, FitSport, Medicover Sport i PZU Sport (bez OK System), PL + EN. Cząstka „Instruktorka Jumping Fitness” zostaje.
- r19 (23.12, przegląd przed wdrożeniem; wygląd bez zmian): formularz wysyła z istniejącej skrzynki info@ (nie wordpress@), odpowiedź idzie do klienta, kopia w panelu „Wiadomości” na 90 dni (dopisane w polityce prywatności PL/EN). Nowy inc/produkcja.php: podgląd linku og:image, komentarze wyłączone, login admina niewidoczny z zewnątrz. Paczka z .htaccess (https + przyjazne adresy).
- 23.12: Olimpia jest pierwsza w portfolio na odnovastudio.com (PL i EN: hero, pasek „Zaufali mi”, karuzela telefonów, stopka) – Daniel: „jeden z fajniejszych naszych projektów”. Link prowadzi do /p/olimpia-fitness-w3/, bo na olimpiafitness.pl stoi jeszcze stara strona; stąd „wkrótce” zamiast „online”. Po wdrożeniu przez Testin: podmienić link na https://olimpiafitness.pl i usunąć `soon:1` w index.html i en/index.html. Obrazy: nowa/img/olimpia*.jpg, logo-olimpia.png.
- 23.12: Robert zgodził się przez telefon (rozmowa z Danielem) na pokazanie strony w portfolio. Olimpia dodana też jako pierwszy przykład na /strona-internetowa-dla-silowni/. Do zrobienia: przy najbliższym mailu do Roberta dopisać, że strona jest w portfolio.
- r20 (30.12, uwaga Roberta z WhatsAppa): pokaz „Kiedyś” na komputerze stał na ostatnim zdjęciu, bo reguły przenikania z r9 trafiły do środka @media(max-width:760px). Nawias przeniesiony w źródle (wp/buduj_w3.py), na 10 podstronach i w paczce dla Testin. Sprawdzone 1440 px i 375 px, PL i EN. Wniosek: nowy efekt sprawdzać na komputerze i na telefonie.
