# DESIGN.md: Usługi Dźwigowe Andrzej Popiel (dzwig-suwalki)

## Klient
- Firma rodzinna (tata Daniela), Krzywólka 24A, Suwałki; dźwigi Liebherr 35 t i 70 t. Obecna strona: dzwigsuwalki.pl (repo `Documents/GitHub/dzwig-suwalki`, GitHub Pages) – makiety jej NIE ruszają.
- Prośba Daniela (23.12.2026): 3 propozycje, nowocześnie, 3D/animacja, lepsze SEO, reklama i wizytówka; opisy zachowane, wycena indywidualna bez wymyślonych cen.
- Status: makiety na żywo, czeka na wybór Daniela i taty.

## Warianty
| Wariant | Pomysł | Kroje | Hero / ruch |
|---|---|---|---|
| w1 „Wysięg” | dźwig 3D rozkłada się i podnosi wybrany ładunek | Special Gothic Expanded One + Special Gothic | three.js, przewijanie, obracanie przeciąganiem; telefon: gra sam |
| w2 „Na haku” | prawdziwe ładunki wycięte ze zdjęć wiszą i się bujają | Wix Madefor Display + Text | fizyka wahadła; słowa w nagłówku zmieniają ładunek |
| w3 „Plan podnoszenia” | klient ustawia ładunek, a strona rysuje dźwig i pisze zapytanie | Barlow Condensed 800 + Radio Canada | rysunek SVG z suwaków; SMS na telefonie, e-mail na komputerze |

## Paleta
- w1: mgła #c3d8e1, grafit #17191a, żółty Liebherr. w2: błękit nieba #1c5da5, las, pomarańcz #ff6a1f. w3: ciemny grafit #14181b, żółty #ffc20a, czerwień kontaktu, biało-czerwone pasy.

## Odrzucone i dlaczego
- Smooch Sans (w3): rozrywał literę „j”.
- g15: prawie to samo zdjęcie co g13. Poprawione błędne podpisy starej strony: g40 to silosy (nie „płyta pamiątkowa”), g07 to dźwigi w bazie, także g37 i g39.
- Analityka w makietach: celowo brak.

## Do potwierdzenia przez tatę
- Progi podpowiedzi w w3 są orientacyjne (moje): do 40 t·m i 24 m → 35 t; do 120 t·m i 36 m → 70 t. Sprawdzić z tabelą udźwigów.
- Godziny 24/7 (z wizytówki Google) i nowe podpisy zdjęć.

## Pliki
- `narzedzia/`: tresc.py (treści, wspólne dla trzech), buduj.py, baza.css + w1–w3.css, og.py, zrzuty.py. Budowa: `python -X utf8 buduj.py [1 2 3]`. Zasoby: `p/dzwig-suwalki/`.
- `all:unset` na przycisku kasuje `pointer-events` – w w2 słowa były przez to nieklikalne.
- Kontrola mobilna: porównywać innerWidth z 360, nie samo scrollWidth−innerWidth (emulacja telefonu powiększa innerWidth).

## Wdrożenie
Patrz PLAN-SEO.md, punkt 1.
