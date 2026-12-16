# Audyt wizytówki Google – 15 minut na leada

Cel: klient w jednym obrazku widzi, **na którym jest miejscu, co mają trzy firmy przed nim i trzy rzeczy do poprawy**. Nie robimy 20-stronicowego raportu – to ma być powód do drugiej rozmowy, nie praca za darmo.

Wynik: jedna strona (szablon `audyt-szablon.html` → PDF) + SMS/mail z linkiem lub PDF. Wysyłkę robi Daniel.

---

## Krok 1. Frazy (1 min)

Z formularza i rozmowy weź 2 frazy „usługa + miasto”, tak jak wpisuje klient:
- główna: np. **„remont łazienki Radom”**
- druga: np. **„wykończenia wnętrz Radom”** albo **„firma remontowa Radom”**

Nie dawaj nazwy firmy – sprawdzamy, czy klient go znajdzie, nie znając go.

## Krok 2. Pozycja w Mapach (3 min)

1. Chrome → **okno incognito** (bez historii i logowania).
2. google.pl → wpisz frazę → zakładka **Mapy** (albo sam „pakiet map” nad wynikami).
3. Policz, na którym miejscu jest firma klienta: 1, 2, 3 = TOP 3 · 4–10 · „poza 10” · „brak wizytówki”.
4. **Zrzut ekranu** pierwszej trójki (do PDF).
5. To samo dla drugiej frazy.

Uwaga: wynik zależy od miejsca, z którego szukasz. Z Warszawy Google pokazuje firmy pod „Radom” w miarę uczciwie, gdy miasto jest w frazie – ale w PDF napisz „sprawdzone [data], wyszukiwanie: «remont łazienki Radom»”. Nie obiecuj, że z każdego miejsca jest tak samo.

## Krok 3. Porównanie z TOP 3 (6 min)

Kliknij każdą z trzech pierwszych firm i firmę klienta. Wpisz do tabeli:

| | Klient | #1 | #2 | #3 |
|---|---|---|---|---|
| Nazwa | | | | |
| Liczba opinii | | | | |
| Średnia ocena | | | | |
| Ostatnia opinia (ile temu) | | | | |
| Odpowiada na opinie? (tak/nie) | | | | |
| Zdjęcia (ok. ile, czy z realizacji) | | | | |
| Kategoria główna | | | | |
| Kategorie dodatkowe (ile) | | | | |
| Posty / aktualności (ostatni) | | | | |
| Strona www (jest / nie / słaba) | | | | |
| Godziny, telefon, obszar działania | | | | |
| Nazwa zawiera usługę/miasto?* | | | | |

\* Jeśli konkurencja ma w nazwie „Remonty Radom” a firma tak się nie nazywa, to jest to spam w nazwie – nie radzimy tego klientowi, ale warto wiedzieć, dlaczego ktoś jest wyżej.

Strona www – 1 minuta: czy otwiera się na telefonie, czy jest numer do kliknięcia, czy jest podstrona z usługą i miastem, czy jest cennik orientacyjny. Plus: wpisz „**[nazwa firmy] opinie**” – co widzi klient, który sprawdza firmę przed telefonem.

## Krok 4. Trzy rzeczy do poprawy (3 min)

Wybierz **trzy** największe różnice z tabeli. Każda: co jest → co zrobić → po co. Najczęstsze (od najmocniejszych):

1. **Opinie**: „Masz 6 opinii, pierwsza trójka ma 45–120. Ostatnia 8 miesięcy temu.” → SMS z linkiem po każdym zleceniu + kod QR. → Google i klienci wybierają firmy z dużą liczbą świeżych opinii.
2. **Kategoria główna**: „Masz «Wykonawca budowlany», a klient szuka łazienki.” → kategoria główna „Firma remontowa” / „Usługi remontowe łazienek” + dodatkowe. → Kategoria to najmocniejszy sygnał dla Map.
3. **Zdjęcia**: „5 zdjęć, w tym logo.” → 20–30 zdjęć z realizacji, przed/po, co tydzień nowe. → Wizytówki ze zdjęciami dostają więcej tras i telefonów.
4. **Strona**: „Brak strony / strona nie pokazuje łazienek w Radomiu.” → podstrona „Remont łazienki Radom – ile kosztuje” z cennikiem orientacyjnym i zdjęciami. → Klienci wpisują „ile kosztuje remont łazienki” (1 600/mies.).
5. **Posty i aktywność**: „Ostatni post 2 lata temu.” → 4 posty miesięcznie z realizacji. → Aktywna wizytówka = żywa firma.
6. **Odpowiedzi na opinie**: „Na 0 z 12 opinii odpowiedziałeś.” → odpowiadamy na każdą w 48 h.
7. **Usługi i opis**: brak listy usług, opis bez miasta → uzupełniamy usługi z cenami „od”.

Na dole PDF jedno zdanie z oferty: **„Mogę to zrobić za pana: Wizytówka + strona 549 zł netto/mies., 0 zł na start, umowa miesięczna, 30 dni gwarancji zwrotu.”** I termin telefonu.

## Krok 5. PDF i wysyłka (2 min)

1. Skopiuj `audyt-szablon.html` do `_firma/klienci/<slug>/audyt-wizytowki.html`, podmień pola `{{…}}`, wklej zrzut TOP 3 jako `top3.png` obok.
2. PDF: `python -X utf8 _firma/narzedzia/audyt_render.py pdf _firma/klienci/<slug>/audyt-wizytowki.html "<Nazwa firmy>"`
   (plik ląduje w `Documents\Claude\ODNOVA-audyty-PDF\`; skrypt dopisuje do nazwy „audyt Google i social media” – zmień nazwę pliku na „<Firma> – audyt wizytówki Google.pdf”).
3. Szkic maila/SMS przygotowuje Claude, **wysyła Daniel** z kontakt@. Treść SMS:
   > Dzień dobry, tu Daniel z ODNOVA°studio. Audyt Pana wizytówki: [link/PDF w mailu]. W skrócie: jest Pan na [X] miejscu na „[fraza]”, pierwsza trójka ma po [N] opinii. Zadzwonię [dzień, godz.], żeby omówić 3 poprawki.
4. Apka → Leady: etap „audyt wysłany”, termin telefonu.

**Folder klienta tworzymy dopiero, gdy jest lead** – nie w repo publicznym (`_firma/` nie jest publikowane).

---

## Co można zautomatyzować (bez wydawania pieniędzy)

### A. Claude + przeglądarka (darmowe, polecane)
Polecenie w Claude Code: „Zrób audyt wizytówki: firma **[nazwa]**, frazy **[1]**, **[2]**”. Claude:
1. w Chrome (Claude in Chrome) wpisuje frazy w Google Maps, czyta pierwszą trójkę i pozycję firmy, robi zrzut,
2. otwiera 4 wizytówki i wypełnia tabelę (opinie, średnia, kategorie, zdjęcia, ostatni post, strona),
3. dobiera 3 poprawki wg listy z kroku 4, wypełnia szablon, robi PDF i szkic maila.
Daniel tylko sprawdza i wysyła. Ryzyko: Google może pokazać CAPTCHA – wtedy Claude się zatrzymuje (CAPTCHA rozwiązuje człowiek) i robimy ręcznie.
Pomysł na później: skill `audyt-wizytowki-kzg` z tą procedurą.

### B. Ubersuggest MCP – siatka pozycji (dodatek, nie podstawa)
- `location_suggest` (miasto) → `local_seo_find_business` (znajduje wizytówkę po nazwie; nie zużywa kredytów) → `local_seo_scan` (siatka 3×3, 5×5… punktów wokół firmy, pozycja w Mapach z każdego punktu) → `local_seo_scan_competitors` (kto ile razy w TOP 3 – gotowe porównanie z konkurencją, za darmo po skanie).
- Daje „mapę z kropkami”, która robi wrażenie w PDF i w raporcie miesięcznym.
- **Ograniczenia konta (sprawdzone 16.12.2026, plan darmowy):** 3 raporty dziennie, 1 projekt (0 założonych), skan kosztuje miesięczne kredyty (3×3 = 3 kredyty + 1 raport dzienny). `find_business` odmawia, gdy kredytów jest mniej niż 3. Czyli realnie: najwyżej kilka skanów w miesiącu – zostaw je dla **gorących leadów** (po rozmowie, przed ofertą) i dla raportu klientów płacących.
- Skan uruchamiać tylko po „tak” Daniela (zużywa limit). Wymaga jednego projektu w Ubersuggest – założyć raz, np. „ODNOVA – audyty”.

### C. Co zostaje ręczne
Ocena zdjęć (czy z realizacji, czy stockowe), dobór 3 poprawek pod konkretną firmę i jedno zdanie „co bym zrobił najpierw”. To jest wartość audytu – nie automatyzujemy.
