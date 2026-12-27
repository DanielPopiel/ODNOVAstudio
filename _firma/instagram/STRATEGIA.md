# Instagram @odnova.s.t.u.d.i.o — strategia i pierwsza paczka (18.12.2026)

## Analiza konta (18.12.2026, dane z Windsor, ostatnie 30 dni)
- 99 obserwujących, 118 obserwowanych, 14 postów. Bio: „Strony i Instagram dla lokalnych firm · Darmowy projekt strony albo audyt IG w 2–3 dni · Napisz „AUDYT” w DM”, link odnovastudio.com. Bio jest OK, nie ruszamy.
- Wszystkie 14 postów wrzucone 7.12 jednego dnia (10 rano w 15 minut, 4 około 23:00), potem 11 dni ciszy. Zasięg postów 3–36 kont, prawie zero polubień, zero zapisów i udostępnień. Zasięg konta: 54 osoby 7.12, potem 0–6 dziennie.
- Wnioski: (1) nie wrzucamy kilku postów naraz, 1 dziennie maks., stała pora ok. 18:30; (2) ciekawostki przeniesione z FB (404, lorem ipsum) nie działają, zostaje tylko najlepsza (404: 36 kont); (3) najlepiej poszedł reel z realizacją (dobrostan: 16 kont), więc filarem są metamorfozy; (4) jedno CTA: „AUDYT”, zgodne z bio.

## Cel
Marka „strony, które robią wow, i AI, które robi robotę”. Mierzymy wiadomościami „AUDYT” w DM i wejściami z bio, nie lajkami.

## Filary treści (rotacja)
1. **Metamorfozy stron (Reels, 2×/tydz.)**: nagranie telefonu: stara strona → klik → nowa, przewijanie z efektem. Źródło: dema `Demo *.dc.html` (fikcyjne marki) i wdrożone realizacje. Nigdy makiety leadów z nazwą.
2. **AI i automatyzacje (karuzela, 1×/tydz.)**: co AI zrobi za małą firmę, praktycznie, z ceną od 99 zł/mies.
3. **Newsy AI tygodnia (karuzela, piątek)**: 3–4 newsy z grudnia/tygodnia, tylko sprawdzone, ze źródłem na slajdzie.
4. **Wiedza z bloga (karuzela)**: każdy wpis z bloga → 5–8 slajdów z jedną liczbą lub tabelą (np. prowizja Booking).
5. **Zaangażowanie**: „który wariant wybierasz: 1, 2 czy 3?” (3 warianty tej samej strony), pytania w ostatnim slajdzie.

## Rytm
Pn: Reel metamorfoza · Śr: karuzela z bloga · Pt: newsy AI · Nd (opcjonalnie): Reel lub stories z ankietą.
Godzina: ok. 18:20–18:30. Windsor nie planuje postów IG z wyprzedzeniem, więc publikuje zaplanowane zadanie „ODNOVA – Instagram publikacja” z pliku KOLEJKA.md.

## Zasady
- Hook w 1. sekundzie / 1. slajdzie, tekst na ekranie (większość ogląda bez dźwięku).
- Reels bez muzyki z API; przy ręcznej publikacji dodaj modny dźwięk w aplikacji (zwykle pomaga w zasięgach).
- CTA zawsze to samo: napisz „AUDYT” w wiadomości (jak w bio).
- Bez emoji-ozdobników, bez wspominania, że Daniel jest pilotem, bez nazw leadów, liczby tylko ze źródłem.
- Narzędzia: Playwright (nagrania ekranu, slajdy z HTML), ffmpeg. Zero płatnych kredytów.

## Pierwsza paczka (gotowa, czeka na publikację)
| # | Format | Temat | Podpis (skrót, pełne w KOLEJKA.md) |
|---|---|---|---|
| 1 | Reel 19 s | Warsztat: metamorfoza strony, rozkładany silnik | „Strona warsztatu z 2009 vs 2026. Który byś kliknął?” |
| 2 | Karuzela 8 | 5 rzeczy, które AI zrobi za Twoją firmę | „Napisz numer w komentarzu” |
| 3 | Reel 20 s | Pensjonat: metamorfoza, rezerwacja bez Bookinga | „Ile oddajesz Bookingowi?” |
| 4 | Karuzela 6 | 4 newsy AI tygodnia (Salesforce, Orange, Polcom, AI Act) | „Zapisz na później” |
| 5 | Karuzela 5 | Ile naprawdę oddajesz Bookingowi | „Pełne wyliczenie w bio” |
| 6 | Reel 20 s | Firma budowlana: metamorfoza | „Twoja firma też może tak wyglądać” |

## Podpisy
Pełne podpisy, pliki i daty: `KOLEJKA.md`.

## Do zrobienia przez Daniela
- Zrobione 18.12: konto podłączone w Windsor.
- Opcjonalnie: przy ręcznym otwarciu rolki dodać dźwięk z biblioteki IG.

## Zmiana kierunku (24.12.2026, na danych)
Dane z Windsor, 26.11–24.12:
- FB: rolki 224–673 wyświetlenia, grafiki z ciekawostkami 3–29, posty z linkiem 0–15. Udostępnień: zero.
- FB, średni czas oglądania rolki: 1,3–3,4 s. „Przewiń ze mną” 1,3–1,8 s z ok. 23 s. Najwięcej wyświetleń: rozkładany silnik (673).
- IG: zasięg 1–36 kont na post, większość widzów odpada na początku. Rolki z grudnia (ig/2026-12) i reel-dzwig nie mają ścieżki dźwiękowej.
- Dla porównania Captain Said No: jedno pytanie i jedna odpowiedź, 8–20 s oglądania.
Wniosek: samo przewijanie strony nie zatrzymuje. Pierwsza klatka musi już coś pokazywać (ruch + hak), film ma mieć puentę i powód, żeby go komuś wysłać.

Zasady nowych rolek:
1. 9–19 s, hak na ekranie od klatki 0, ruch w pierwszej sekundzie, dźwięk w pliku.
2. Temat z życia właściciela firmy (szwagier, poprawki, cookies, klient o 23:14), nie „patrz, jaka ładna strona”.
3. Jedna prośba na końcu: wyślij / oznacz / napisz w komentarzu. „AUDYT” tylko w podpisie albo w bio, nie w każdej rolce.
4. Żadnych zdjęć ze stocka. `img/3_pizze.jpg` i `img/pizza-cut*.jpg` pochodzą z iStock ze znakiem wodnym: nie używać. Zdjęcia realistyczne z AI: w kolejce `ai: tak`.
5. Serie do powielania: „Od zera, w 15 sekund” (nowa branża = 8 linii w `rolki/budowa-*.js`; bierz branże z komentarzy), czat (`szwagier`), wybór 1-2-3 (`hydraulik`), prawda/mit (`mity`), wehikuł czasu (`pizzeria`).
Ocena po 3 tygodniach: porównaj średni czas oglądania i udostępnienia z liczbami wyżej. Serię, która wypada poniżej starej średniej, kończymy.

## Dziennik wyników

**20.12.2026 (tydzień 14–20.12):** 99 obserwujących (bez zmian od 18.12). Rolka warsztat (19.12): 3 konta zasięgu, 7 wyświetleń, 0 zapisów i udostępnień; karuzela z newsami AI wyszła dziś 20.12, wyników jeszcze brak. Za mało danych na wnioski o formatach: jedyny sygnał to nadal bardzo niski zasięg rolek bez dźwięku, więc warto, by Daniel przy rolce 23.12 dodał w aplikacji modny dźwięk, a w kolejnym tygodniu sprawdzamy, czy karuzele (zapisy) dają więcej niż rolki.

**27.12.2026 (tydzień 21–27.12):** 110 obserwujących (+11 od 20.12), ale żaden post nie przyniósł obserwacji (media_follows 0 lub brak), więc przyrost idzie z profilu, nie z treści. Pięć postów z 19–25.12: zasięg 1–3 konta, 5–7 wyświetleń, zero zapisów i udostępnień; karuzele (1–2 konta) nie wypadają lepiej niż rolki bez dźwięku (2–3), więc format nie jest dziś problemem, tylko to, że Instagram nie pokazuje postów nawet obserwującym. Od 30.12 wchodzą nowe rolki z dźwiękiem i hakiem od klatki 0 (szwagier, modem): to pierwszy test kierunku z 24.12; w następną niedzielę porównać ich zasięg i wyświetlenia z wynikiem 2–3 kont starych rolek.
