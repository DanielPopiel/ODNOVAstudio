# FB ODNOVAstudio – ciekawostki i rolki (Windsor.ai)

Konto: `facebook_organic`, strona 1522960887556560. Posty z linkiem robi osobny automat (7:30) – ten plik ich nie dotyczy.

## Ciekawostki ze zdjęciem – wtorek 12:30 (11:30 UTC zimą, 10:30 UTC latem)
- Teksty: `Documents\Claude\ODNOVA FB\ciekawostki\teksty-postow.md` (#02 poprawiony 14.12: „darmowy projekt”, nie „3 projekty”).
- Grafiki publicznie: `https://www.odnovastudio.com/media/fb/ciekawostki/<plik>.png` (repo: `media/fb/ciekawostki/`).
- Akcja: `create_photo_post` z `image_url`, `caption`, `scheduled_publish_time`. Facebook przyjmuje 10 min – 29 dni naprzód.
- Każdy post najpierw do „ok” Daniela. #01–#05 zaplanowane 14.12 po „tak” (sprawdzisz: `list_scheduled_posts`).

| # | Plik | Data | Status |
|---|---|---|---|
| 01 | 01_lorem_ipsum.png | 2026-12-15 | zaplanowany 14.12 |
| 02 | 02_50ms.png | 2026-12-22 | zaplanowany 14.12 |
| 03 | 03_pierwsza_strona.png | 2026-12-29 | zaplanowany 14.12 |
| 04 | 04_przycisk_300mln.png | 2027-01-05 | zaplanowany 14.12 |
| 05 | 05_404.png | 2027-01-12 | zaplanowany 14.12 |
| 06 | 06_hamburger.png | 2027-01-19 | czeka na „ok” (planować po 21.12 – limit 29 dni) |

Po 06 bank jest pusty – trzeba dopisać nowe ciekawostki i grafiki w tym samym stylu (1080x1350).

## Rolki – raz w tygodniu
- Generator: `python -X utf8 _firma/narzedzia/rolka_scroll.py <strona> <wyjście.mp4> --hak "Linia|kursywa" [--muzyka house_soft] [--sek 19] [--ukryj "selektor"]`
  (Playwright, widok telefonu 1080x1920, czas strony zatrzymany i przesuwany co klatkę → płynne animacje; hak, plansza końcowa ODNOVA, muzyka Pixabay).
- Pokazujemy tylko realizacje (opłaceni klienci) albo makiety bez nazw firm (`--ukryj` na logo i nazwy).
- Facebook nie planuje rolek przez API: `create_reel` publikuje od razu, więc wysyłka musi ruszyć o godzinie publikacji.
- 14.12: rolka zaakceptowana; plansza końcowa: wariant B „Portfolio” (`_firma/narzedzia/rolka_plansza.html?v=b`, Daniel wybrał). Gotowa: `Documents\Claude\ODNOVA FB\rolki\proba-02.mp4` (Meble Świerkosz r11, 25 s).
- 14.12 ok. 23:50: rolka #1 OPUBLIKOWANA na FB (Reel, post 1522960887556560_122111470179564263; plik media/fb/rolki/2026-12-14-realizacja-stolarnia.mp4). Następna: czeka na ustalenie dnia/godziny automatu.

## Rolki 2× w tygodniu (od 15.12): pn i czw 18:00

| Data | Rolka | Plik | Status |
|---|---|---|---|
| czw 17.12 | Dream Solution (logistyka) | ODNOVA FB/rolki/r02-logistyka.mp4 | czeka na „ok” |
| pn 21.12 | Fundacja Drzewieckiego | ODNOVA FB/rolki/r04-fundacja.mp4 | czeka na „ok” |
| pn 28.12 | Dźwig Suwałki | ODNOVA FB/rolki/r03-dzwig.mp4 | czeka na „ok” (galeria na stronie naprawiona 15.12) |
| czw 24.12 | – (Wigilia, przerwa) | | |

Publikacja: SERWER, timer `jarvis-odnova-fb-rolki` (pn i czw 18:00), skrypt `jarvis/narzedzia/odnova_fb_rolki.py`, kolejka `jarvis/projekty/odnova-fb/rolki.json` – publikuje tylko pozycje z `"ok": true`; błąd → push w apce. Pliki: odnovastudio.com/media/fb/rolki/<data>-<nazwa>.mp4. Token z `pages_manage_posts` na serwerze od 15.12 (nie wygasa; aplikacja JARVIS Captain ma przypadek użycia „Manage everything on your Page”). Sprawdzenie: `python narzedzia/odnova_fb_rolki.py --sprawdz` na serwerze.
Generator 15.12: hak sam zmniejsza krój, gdy tekst nie mieści się w karcie; zdjęcia lazy ładowane przed nagraniem.
Po 28.12 materiał z realizacji się kończy → nowe projekty albo makiety z podmienioną nazwą firmy.

