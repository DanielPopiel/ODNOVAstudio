# Blog ODNOVA°studio — strategia SEO i instrukcja dla automatu

Plik nie jest publikowany (katalogi/pliki z `_` GitHub Pages pomija). Czyta go zaplanowane zadanie, które co tydzień pisze nowy wpis.

## Cel
Ruch organiczny z Google od właścicieli firm, którzy szukają strony, widoczności w Google, marketingu i (w przyszłości) automatyzacji. Każdy wpis kończy się CTA „darmowa makieta”. Mierzymy zapytaniami z formularza/WhatsAppa, nie odsłonami.

## Zasady wpisu (każdy, bez wyjątku)
1. **Jedna główna fraza** + 3–6 pobocznych; fraza w tytule, pierwszym akapicie, w jednym H2 i w `slug`.
2. **Intencja zgodna z frazą.** Przed pisaniem sprawdź top 10 w Google (WebSearch) i napisz coś pełniejszego i konkretniejszego niż najlepszy wynik: liczby, tabele, listy kontrolne, przykłady z branż.
3. **Długość: 1 800–3 500 słów** dla poradników, ale bez lania wody — każdy akapit odpowiada na pytanie.
4. **Struktura:** krótka odpowiedź na górze (lead + tabela), potem H2 z pytaniami, które ludzie zadają; sekcja FAQ (4–6 pytań) w front matter — trafia do danych strukturalnych FAQPage.
5. **E-E-A-T:** pisz z perspektywy praktyka (Daniel robi strony dla kancelarii, firm budowlanych, gabinetów, hoteli, siłowni). Nie wymyślaj case studies ani liczb; dane rynkowe tylko z wyszukanych źródeł, sparafrazowane. Ceny ODNOVA tylko z `index.html` (sekcja Oferta).
6. **Linkowanie wewnętrzne:** min. 2 linki do innych wpisów z bloga (gdy istnieją) i 1 do `/#zamow`. Gdy nowy wpis pasuje do starszego, dopisz w starszym link do nowego.
7. **Nie** wspominaj, że autor jest pilotem; nie używaj zdjęć twarzy.
8. Język: polski, „Ty” do czytelnika, krótkie zdania, bez korpomowy i bez emoji.
9. `description` ≤ 155 znaków, `seo_title` ≤ 60 znaków.

## Mapa fraz (kolejka — bierz pierwszą nieodhaczoną z najwyższym priorytetem)
Priorytet: **A** = intencja zakupowa / blisko oferty, **B** = poradnik, który buduje zaufanie, **C** = przyszłe usługi.

### Klaster: strony (`cluster: strony`)
- [x] A ile kosztuje strona internetowa → `/blog/ile-kosztuje-strona-internetowa/` (filar)
- [ ] A strona internetowa dla małej firmy — co musi mieć (lista kontrolna)
- [ ] A strona internetowa dla kancelarii adwokackiej / radcy prawnego
- [ ] A strona internetowa dla firmy budowlanej
- [ ] A strona dla gabinetu stomatologicznego
- [ ] A strona dla biura rachunkowego
- [ ] A strona dla hotelu / pensjonatu (rezerwacje bez prowizji Booking)
- [ ] A strona dla siłowni / klubu fitness
- [ ] B WordPress czy strona statyczna — co wybrać dla firmy
- [ ] B przebudowa strony internetowej — kiedy warto i jak nie stracić pozycji w Google
- [ ] B jak napisać teksty na stronę firmową (z szablonem)
- [ ] B strona one page czy kilka podstron
- [ ] B domena i hosting — jak wybrać i nie przepłacić przy odnowieniu
- [ ] B ile trwa zrobienie strony internetowej

### Klaster: Google (`cluster: google`)
- [ ] A wizytówka Google — jak założyć i zweryfikować profil firmy (krok po kroku)
- [ ] A jak wypozycjonować firmę lokalnie (Mapy Google + strona)
- [ ] A ile kosztuje pozycjonowanie strony dla małej firmy
- [ ] B Google Search Console dla właściciela firmy — 3 raporty, które trzeba sprawdzać
- [ ] B dlaczego mojej strony nie ma w Google (indeksowanie)
- [ ] B jak zdobywać opinie Google od klientów (szablony wiadomości)
- [ ] B SEO a AI Overviews — jak firma ma być widoczna w odpowiedziach AI
- [ ] B szybkość strony i Core Web Vitals po ludzku

### Klaster: marketing (`cluster: marketing`)
- [ ] C reklama na Facebooku i Instagramie dla małej firmy — budżet i pierwsze kroki
- [ ] C Google Ads czy pozycjonowanie — co wybrać na start
- [ ] C cold mailing do firm — jak pisać, żeby odpisywali (i co mówi prawo)
- [ ] C jak mierzyć, czy strona przynosi klientów (formularz, telefon, WhatsApp)

### Klaster: automatyzacje (`cluster: automatyzacje`)
- [ ] C automatyzacja w małej firmie — 10 procesów, które AI zrobi za Ciebie
- [ ] C chatbot na stronę firmową — czy warto i ile kosztuje
- [ ] C automatyczne przypomnienia o wizytach i opinie po usłudze
- [ ] C KSeF i faktury — automatyzacja dla jednoosobowej firmy

Nowe frazy dopisuj na koniec właściwego klastra, gdy wyjdą z Search Console (zapytania z wyświetleniami, ale bez dedykowanego wpisu) albo z sekcji „Podobne pytania” w Google.

## Procedura automatu (co tydzień)
1. `git pull`, przeczytaj ten plik i listę istniejących wpisów w `blog/_posty/`.
2. Wybierz frazę (najwyższy priorytet, pierwsza nieodhaczona). Zrób 4–8 wyszukiwań: top wyniki, „podobne pytania”, aktualne ceny/dane.
3. Napisz `blog/_posty/RRRR-MM-DD-<slug>.md` wg zasad wyżej.
4. Dopisz linki wewnętrzne w 1–2 starszych wpisach.
5. Odhacz frazę tutaj (`[x]` + adres).
6. `python3 blog/_build.py` — musi przejść bez błędów; sprawdź wygenerowany HTML (tytuł, description, JSON-LD).
7. Commit na gałęzi `main` z opisem „Blog: <tytuł>” i push (Daniel zatwierdził automatyczną publikację — patrz notatka niżej).
8. Wyślij Danielowi krótkie podsumowanie: tytuł, fraza, link.

## Pomiar (co miesiąc)
Search Console → Skuteczność → filtr strony `/blog/`: wyświetlenia, kliknięcia, średnia pozycja per wpis. Wpisy z pozycją 8–20 aktualizuj w pierwszej kolejności (dopisz sekcje odpowiadające na zapytania, które już dają wyświetlenia) — to najszybsza droga do kliknięć.
