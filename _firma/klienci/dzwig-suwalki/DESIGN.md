# DESIGN.md: Usługi Dźwigowe Andrzej Popiel (dzwig-suwalki)

## Klient
- Firma rodzinna (tata Daniela), Krzywólka 24A, Suwałki; dźwigi Liebherr 35 t i 70 t. Obecna strona: dzwigsuwalki.pl (repo `Documents/GitHub/dzwig-suwalki`, GitHub Pages) – makiety jej NIE ruszają.
- Prośba Daniela (23.12.2026): 3 propozycje, nowocześnie, 3D/animacja, lepsze SEO, reklama i wizytówka; opisy zachowane, wycena indywidualna bez wymyślonych cen.
- Status: W1–W3 ODRZUCONE przez Daniela (23.12), W4: Daniel „sam nie wiem, obecna strona bardziej mi się podoba”. Kierunek: W5 = obecna strona + poprawki 1–7, na żywo, czeka na ocenę.

## Warianty
| Wariant | Pomysł | Kroje | Hero / ruch |
|---|---|---|---|
| w1 „Wysięg” | dźwig 3D rozkłada się i podnosi wybrany ładunek | Special Gothic Expanded One + Special Gothic | three.js, przewijanie, obracanie przeciąganiem; telefon: gra sam |
| w2 „Na haku” | prawdziwe ładunki wycięte ze zdjęć wiszą i się bujają | Wix Madefor Display + Text | fizyka wahadła; słowa w nagłówku zmieniają ładunek |
| w3 „Plan podnoszenia” | klient ustawia ładunek, a strona rysuje dźwig i pisze zapytanie | Barlow Condensed 800 + Radio Canada | rysunek SVG z suwaków; SMS na telefonie, e-mail na komputerze |
| **w4 „Porządek”** | obecna strona, uporządkowana: czerń, żółty, jasne tło, jedna siatka | tylko Pathway Extreme (nagłówki zwężone 75%, tekst 100%) | nieprzyciemnione zdjęcie g13 pod tytułem; bez animacji |
| **w5 „Obecna, ulepszona”** | kopia dzwigsuwalki.pl, ten sam układ kafli, kolory i kroje | Oswald + Inter (zostają, bo Daniel lubi obecną stronę) | jaśniejsze zdjęcie g09 (silosy); na telefonie zdjęcie nad napisem |

## Paleta
- w4: czerń #14130f, żółty #fbc02d (oba z obecnej strony), jasne #f5f4f1; żółta sekcja tylko jedna (kontakt).
- w1: mgła #c3d8e1, grafit #17191a, żółty Liebherr. w2: błękit nieba #1c5da5, las, pomarańcz #ff6a1f. w3: ciemny grafit #14181b, żółty #ffc20a, czerwień kontaktu, biało-czerwone pasy.

## Odrzucone i dlaczego
- W1–W3 (runda 2, 23.12): „dziwne bajery, brak zachowanego stylu, brak schludności; obecna strona ma więcej stylu”, uwaga na powtarzające się kroje. Wniosek: ta strona ma być spokojna i spójna. Nie wracać do 3D, wahadła ani kalkulatora bez prośby.
- W W4 usunięte względem obecnej strony: emoji przy usługach, przyciemnione hero, kafle z liczbami, małe nadtytuły, trzy ciemne sekcje z rzędu. Zasady W4: jeden promień 6px, jeden styl przycisku, zdjęcia 4:3, sekcje ciemna/jasna na przemian, zdjęcia bez powtórek między sekcjami (poza całą galerią).
- Smooch Sans (w3): rozrywał literę „j”.
- g15: prawie to samo zdjęcie co g13. Poprawione błędne podpisy starej strony: g40 to silosy (nie „płyta pamiątkowa”), g07 to dźwigi w bazie, także g37 i g39.
- Analityka w makietach: celowo brak.

## Do potwierdzenia przez tatę
- Progi podpowiedzi w w3 są orientacyjne (moje): do 40 t·m i 24 m → 35 t; do 120 t·m i 36 m → 70 t. Sprawdzić z tabelą udźwigów.
- Godziny 24/7 (z wizytówki Google) i nowe podpisy zdjęć.

## Pliki
- `narzedzia/`: tresc.py (treści, wspólne dla trzech), buduj.py, baza.css + w1–w4.css, og.py, zrzuty.py. Budowa: `python -X utf8 buduj.py [1 2 3 4]`. Zasoby: `p/dzwig-suwalki/`.
- `all:unset` na przycisku kasuje `pointer-events` – w w2 słowa były przez to nieklikalne.
- Kontrola mobilna: porównywać innerWidth z 360, nie samo scrollWidth−innerWidth (emulacja telefonu powiększa innerWidth).

## Wdrożenie
Patrz PLAN-SEO.md, punkt 1.
- Testy równoległe: `python -m http.server` gubi połączenia (brak skryptów i zdjęć w teście to nie błąd strony); użyć serwera z request_queue_size=256.

## W5: co zmienione względem obecnej strony (narzedzia/ulepsz.py + w5.css)
1. Zdjęcie na górze: galeria-09, ciemno tylko pod napisem; napis wyrównany do logo (w oryginale kontener bez width:100% wisi na środku). 2. Emoji → ikony SVG na żółtym kwadracie (usługi, kontakt). 3. Kolejność: opinie, usługi, dźwigi, o firmie, realizacje, obszar, historia, FAQ, cennik, kontakt (jasne i ciemne na przemian). 4. Galeria: 12 zdjęć + „Pokaż wszystkie”, miniatury WebP. 5. Podpisy poprawione, powtórzone galeria-15 usunięte. 6. Pasek „Zadzwoń” z numerem zamiast małego przycisku z zadzwon.js. 7. Opinie pod zdjęciem.
- Drobiazgi: „35 t” małą literą, ciemny przycisk na żółtym cenniku.
- Wdrożenie W5: ten sam skrypt, ale bez noindex, z canonical, Cloudflare i zliczaniem kliknięć z zadzwon.js (pasek zamiast FAB), ścieżki /assets/, linki względne; style.css jest wspólny z podstronami, więc sprawdzić też podstrony. Potem Gołdap i „ile kosztuje wynajem dźwigu”.
- 23.12, film w hero (Daniel: „super wyszło, ale wybajerzone ujęcie z drona”): Gemini „Utwórz film” z kadru galeria-09, 10 s, gra raz i staje na ostatnim kadrze; komputer: film 84% szerokości przy prawej krawędzi i czerń pod napisem; telefon: film nad napisem (hero-m.mp4). Ograniczone animacje lub oszczędzanie danych = sam pierwszy kadr. Znane wady: napis WIEMANN się zmienia, zawiesia odczepiają się od silosu, okolica wymyślona przez AI (tata ma zobaczyć). Docelowo podmienić na prawdziwe nagranie z drona. Oryginał z Gemini: `film/proba1.mp4` (tylko lokalnie).
- 23.12, runda 2 filmu: Topaz 1080p w Higgsfield (5 kredytów, zostało 3,7) i pętla tam i z powrotem, 23 s, z łagodnym hamowaniem na końcach (Daniel: ma nie stawać). Budowa: `narzedzia/petla.py film/proba1-1080.mp4`, potem ulepsz.py. Poza ekranem film się zatrzymuje. Zastępuje „gra raz i staje” z punktu wyżej.
- **23.12: W5 WDROŻONA na dzwigsuwalki.pl** (zgoda Daniela). Od teraz: `ulepsz.py --na-zywo` buduje do repo dzwig-suwalki ze źródła `narzedzia/oryginal/` (strona sprzed zmian, commit 60d70a7), bez commita. Uwaga: ręczne zmiany w index.html, script.js lub style.css na żywej stronie zostaną nadpisane przy ponownej budowie, więc nanosić je w ulepsz.py/w5.css. Po zmianie CSS/JS podbić `V`. Zasady hero są ograniczone do `.hero`, bo podstrony (.subhero) mają ten sam arkusz. Cofnięcie: `git revert` commita wdrożenia. Podstrony dalej w starym układzie z małym „Zadzwoń”.
- **23.12: podstrony i poradnik** (`narzedzia/podstrony.py`, szablon = żywe dzwig-olecko). Kwot nie ma, czekamy na ceny „od” od taty. Do potwierdzenia z tatą: Gołdap ok. 55 km (zmierzone). Olecko: 38 km, decyzja Daniela 23.12, poprawione na żywo.
- **26.12, SEO:** „żuraw suwałki” (miejsce 5,0) → odpowiedź nad usługami i blok „Żuraw czy dźwig?” pod sprzętem (ulepsz.py pkt 9). Augustów (5,4 i 8,1) przepisany w podstrony.py: krótka odpowiedź, tabela 35/70 t, łodzie i domki, FAQ. Linki do Augustowa z łodzi, domków, pomocy drogowej i strony głównej. Zapytania „dźwigi osobowe/towarowe przeglądy/serwis” to WINDY: świadomie pominięte, nie obiecywać tej usługi. Źródło w oryginal/ miało 50 km do Olecka, poprawione na 38. Sprawdzić pozycje ok. 23.01.2027.
