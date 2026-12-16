# Wdrożenie klienta „Klienci z Google” – pierwszy tydzień

Start = dzień, w którym przyszła płatność za pierwszy miesiąc. Cel tygodnia: wizytówka uporządkowana, opinie się zbierają, (549/990) strona na żywo, **zapisany punkt startowy**. Od tego dnia liczy się 30 dni gwarancji zwrotu – klient musi zobaczyć ruch w pierwszym tygodniu.

Folder klienta: `_firma/klienci/<slug>/` (DESIGN.md, `WDROZENIE.md` – kopia tej listy z odhaczeniami, `raporty/`).
Apka: Klienci → karta klienta, etap „wdrożenie”, źródło `meta`, pakiet 249 / 549 / 990.

---

## Dzień 0 – zaraz po płatności (Daniel, 15 min telefonu)

- [ ] Faktura wysłana, płatność widoczna. Umowa (piszemy sami) – podpisana albo zaakceptowana mailem.
- [ ] Zapisz w apce: data startu, pakiet, **branża + miasto** (wyłączność: ta para jest od dziś zajęta).
- [ ] Telefon „startowy” – przejdź listę „Co zebrać od klienta” (niżej), resztę klient dośle SMS-em / WhatsAppem.
- [ ] **Dostęp menedżera do wizytówki** – przez telefon, krok po kroku:
  1. Klient otwiera Google Maps → swoja firma → „Edytuj profil” (albo business.google.com).
  2. Menu ⋮ → „Menedżerowie firmy” → „Dodaj” → wpisuje **kontakt@odnovastudio.com** → rola **Menedżer** (nie Właściciel – wizytówka zostaje jego).
  3. Akceptujesz zaproszenie w mailu.
  - Nie ma wizytówki? Zakładamy na **jego** konto Google (skill `wizytowka-google`), weryfikacja (wideo/kartka) potrafi trwać kilka dni – powiedz to od razu.
  - Wizytówka zablokowana / zawieszona / dwie wizytówki tej samej firmy → zapisz, naprawiamy w tygodniu 1 jako priorytet.
- [ ] **Punkt startowy** (bez tego nie pokażemy efektu): Profil firmy → „Skuteczność” → zrzut za ostatnie 3 miesiące: połączenia, trasy, kliknięcia w stronę, wyświetlenia. Plus liczba opinii i średnia, pozycja na 2 frazy z audytu (zrzut z incognito). Zapisz w `raporty/0-start.md`.

## Co zebrać od klienta (lista na SMS)

- [ ] **20–30 zdjęć z telefonu z realizacji** (przed/po, detale, ekipa przy pracy, auto firmowe z logo). Najlepiej przez WhatsApp „jako dokument” (pełna jakość) albo link do Dysku/Zdjęć Google.
- [ ] Logo (jakie jest – nawet zdjęcie naklejki).
- [ ] **Usługi, które chce robić** (top 3) i których NIE chce (żeby nie ściągać złych zapytań).
- [ ] **Obszar działania**: miasto + ile km / jakie miejscowości.
- [ ] **Ceny orientacyjne „od”** (np. łazienka od 1 200 zł/m², glazura od 120 zł/m²) – do podstron i usług na wizytówce.
- [ ] Godziny, telefon do klientów (komórka, która jest przy nim), mail na zapytania.
- [ ] NIP, nazwa jak w CEIDG, rok założenia, ubezpieczenie OC / gwarancja na prace / faktury VAT – argumenty zaufania.
- [ ] **5–10 ostatnich zadowolonych klientów** (imię + telefon) – do pierwszej fali próśb o opinię.
- [ ] Domena i stara strona: kto ma dostęp (hosting, login), czy domena jest na niego. (549/990)
- [ ] Konta: Facebook firmy, Oferteo itd. – tylko linki, do spójności danych.

## Dni 1–2 – wizytówka

- [ ] **Nazwa** dokładnie jak w CEIDG/szyldzie (bez dopisywania „Remonty Radom” – to łamie zasady Google i grozi zawieszeniem).
- [ ] **Kategoria główna** wg frazy, na którą chce telefony (np. „Firma remontowa”, „Dekarz”, „Usługi wykończenia wnętrz”) – podejrzyj kategorie TOP 3 z audytu. Do tego 3–6 dodatkowych.
- [ ] **Opis** (750 znaków): co robi, gdzie, od ilu lat, czym się różni; pierwsze 250 znaków najważniejsze; miasto i usługa naturalnie w zdaniu.
- [ ] **Usługi** – lista z krótkim opisem i ceną „od”.
- [ ] Obszar obsługi (miejscowości), godziny, telefon, strona, atrybuty (faktura VAT, wycena na miejscu itd.).
- [ ] **Zdjęcia**: logo, zdjęcie w tle, 15–20 zdjęć z realizacji na start (bez stocków, bez napisów); resztę dokładamy po 3–5 tygodniowo.
- [ ] **Pierwszy post** (realizacja: zdjęcie + 3 zdania + miasto). Plan: 4 posty/mies.
- [ ] Odpowiedz na wszystkie stare opinie (też negatywne – spokojnie, krótko, bez kłótni).
- [ ] Sprawdź spójność NAP (nazwa, adres, telefon) na Facebooku, Oferteo, Panorama Firm – różnice zapisz, popraw tam, gdzie mamy dostęp.

## Dni 2–3 – opinie na autopilocie

- [ ] Link do opinii: Profil firmy → „Poproś o opinie” → skrócony link (g.page/r/…).
- [ ] **Kod QR** z tym linkiem → plik PNG + **stojak/naklejka A6** do wydruku (klient drukuje albo wysyłamy PDF), tekst: „Zadowolony z remontu? Zostaw opinię – zajmie 30 sekund”.
- [ ] **SMS po zleceniu** – szablon do telefonu klienta (najprostsza wersja: zapisany tekst w telefonie / szybka odpowiedź w WhatsApp):
  > Dzień dobry, tu [imię] z [firma]. Dziękuję za zlecenie! Jeśli jest Pan zadowolony, będę wdzięczny za krótką opinię w Google: [link]. To bardzo pomaga małej firmie.
  - Automat (bramka SMS / formularz „zlecenie zakończone”) – gdy mamy to gotowe w ofercie automatyzacji; na start wystarczy ręczny szablon.
- [ ] **Pierwsza fala**: klient wysyła SMS do 5–10 ostatnich zadowolonych klientów z listy (tego samego dnia, nie hurtem z jednego szablonu – lekko różne teksty).
- [ ] Nigdy: kupowanie opinii, opinie od rodziny „na zlecenie”, rabat za opinię – grozi usunięciem opinii i blokadą.

## Dni 3–6 – strona (pakiet 549 i 990)

- [ ] Brief strony: `_firma/klienci/<slug>/DESIGN.md` (z szablonu `_SZABLON.md`) – kroje, kolory z logo, zdjęcia klienta.
- [ ] Strona do 5 podstron: główna, usługi, realizacje, opinie/o firmie, kontakt. Telefon klikalny na każdym ekranie, formularz zapytania z **powiadomieniem na telefon klienta** (SMS/WhatsApp/mail).
- [ ] **Pierwsze 2 podstrony „usługa + miasto” z cennikiem**, np. „Remont łazienki Radom – ile kosztuje”: cena „od–do” za m² i za całą łazienkę, co wpływa na cenę, 4–6 zdjęć z realizacji w tym mieście, 3–5 pytań FAQ, opinia klienta, przycisk „Zadzwoń”. Frazy wg tego, co wpisują klienci (`STRATEGIA.md`, „frazy z Google”).
- [ ] Dane strukturalne LocalBusiness (nazwa, adres/obszar, telefon, godziny), title i opis z usługą + miastem, szybkość na telefonie.
- [ ] Domena: na klienta (jeśli nowa – kupuje on albo my na niego). Strona na licencji, przechodzi na klienta po 12 mies. / wykup 2 500 zł.
- [ ] Podpięcie strony do wizytówki, Google Search Console (zgłoszenie mapy strony).
- [ ] Sprawdzenie na prawdziwym telefonie (impeccable + mobile) przed pokazaniem klientowi. Klient akceptuje → publikacja.
- [ ] Pakiet 249 bez strony: tylko sprawdź, czy jego strona ma klikalny telefon i miasto w tytule – jeśli nie, napisz mu 2 rzeczy do poprawy.

## Pakiet 990 – dodatkowo w tygodniu 1

- [ ] Dostęp do Google Ads / Meta (konto **klienta**, my jako administrator; budżet reklam płaci klient bezpośrednio).
- [ ] Ustawić mierzenie połączeń (kliknięcia w telefon, formularz) zanim ruszy budżet.
- [ ] Pierwsza kampania na 1–2 frazy „usługa + miasto”, wąski obszar, wykluczenia („praca”, „samemu”, „hurtownia”). Budżet ustalony z klientem na piśmie.
- [ ] Widoczność w ChatGPT/AI: punkt startowy – zapytaj ChatGPT/Perplexity „polecana firma remontowa w [mieście]”, zapisz wynik; plan: spójne dane w katalogach, strona z FAQ, opinie (mamy audyt GEO).

## Dzień 7 – podsumowanie tygodnia dla klienta

- [ ] SMS/mail (szkic – wysyła Daniel): co zrobione (lista 5–6 punktów), link do wizytówki i strony, co dalej w tym miesiącu, prośba: „wysyłaj SMS z opinią po każdym zleceniu, a co tydzień 3–5 zdjęć z budowy na WhatsApp”.
- [ ] Odhacz w `WDROZENIE.md`, etap w apce → „prowadzenie”.

---

## Raport miesięczny (co miesiąc, ok. 5. dnia)

Jedna strona, ten sam styl co audyt (`audyt-szablon.html` jako baza). Dane z Profilu firmy → „Skuteczność” i z formularza strony.

| Miara | Start | Ten miesiąc | Zmiana |
|---|---|---|---|
| Połączenia z wizytówki | | | |
| Prośby o trasę | | | |
| Kliknięcia w stronę | | | |
| Zapytania z formularza strony (549/990) | | | |
| Nowe opinie / średnia | | | |
| Pozycja: „[fraza 1]” | | | |
| Pozycja: „[fraza 2]” | | | |
| (990) Koszt reklam / połączenia z reklam | | | |

Pod tabelą: 3 zdania – co zrobiliśmy (posty, zdjęcia, podstrony), co działa, co w przyszłym miesiącu. Pytanie do klienta: „Ile z tych telefonów skończyło się zleceniem?” – to zapisujemy, bo to jest prawdziwy wynik.

Przy pierwszym raporcie (koniec miesiąca 1) – to moment gwarancji zwrotu: zadzwoń, nie tylko wyślij.

## Czego nie robimy
- Nie przejmujemy własności wizytówki ani domeny (zawsze klienta; my menedżer).
- Nie zmieniamy nazwy firmy na „frazę”, nie zakładamy fałszywych adresów, nie kupujemy opinii.
- Nie obiecujemy pozycji – raportujemy telefony.
- Nic do klienta nie wychodzi bez Daniela (szkice robi Claude).
