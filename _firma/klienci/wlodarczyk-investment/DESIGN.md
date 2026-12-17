# DESIGN.md: Włodarczyk Investment (wlodarczyk-investment)

## Klient
- Biuro nieruchomości, ul. Żwakowska 20, 43-100 Tychy; Pn–Pt 9–18; tel. biura 533 601 898. Obecna strona: wlodarczyk-investment.pl (ciemna, złoto #caa35a, oferty i agenci z Firestore, zdjęcia z Unsplash, nie własne).
- Hasło: „Od marzeń do kluczy”. Ton: spokojny, „bez presji, bez chaosu”. 10 usług: sprzedaż, zakup, najem, rynek pierwotny, skup, home staging, fotografia, LiDAR/spacer 3D, dron, wykończenia.
- Oferty (Firestore, 12.2026): WI-2026-0001 Tychy Żwaków 49,55 m² 445 950 zł; WI-2026-0004 Katowice Wełnowiec 51,30 m² 523 260 zł; WI-2026-0002 ROD Tychy 203 m² 78 900 zł. Agenci: Szymon Włodarczyk (właściciel), Adam Ronkiewicz, Franciszek Hejczyk.
- Wątek: formularz „3 warianty” (Gmail 1a283726833dd17c), 2026-12-17. Status: makieta.

## Warianty
| Wariant | Pomysł (1 zdanie) | Kroje | Hero / ruch | Status |
|---|---|---|---|---|
| w1 „Klucz” | Marka+: ciemny grafit i złoto z logo | Marcellus + Hanken Grotesk | klucz z logo wjeżdża w drzwi, przekręca się, drzwi otwierają się na ofertę z Żwakowa (scroll; telefon: gra sam po wjeździe w widok) | makieta |
| w2 „Rzut” | 180°: jasny papier z siatką, granat, mosiądz; opowieść o produkcji oferty | Newsreader (prosty + kursywa) + IBM Plex Sans | rzut 49,55 m² podnosi się w model 3D (CSS 3D), skan-linia jak LiDAR, światło „home staging” | makieta |
| w3 | nie zbudowany (limit czasu, 2 dopracowane zamiast 3) | – | pomysł na zapas: fasada bloku nocą, okna zapalają się przy przewijaniu | – |

## Paleta
- W1: tło #0c0e12, tekst #ece8df, złoto #caa35a / #e6c886, jasna sekcja #f3efe6, kontakt gradient #d9b56f→#caa35a.
- W2: tło #f3f1eb, granat #1d2836 / #18222f, mosiądz #85601f (kontrast na jasnym) i #c79a50 (na granacie).

## Układ
- W1: hero → oferty (wiersze ogłoszeń) → usługi (lista + blok „Produkcja oferty”) → droga do kluczy (4 etapy) → agenci (właściciel duży + 2) → kontakt na złocie.
- W2: hero → produkcja oferty (duże wiersze, granat) → oferty (arkusz 7/5) → transakcje (akordeon) → agenci (pasek z małymi portretami) → wycena.

## Odrzucone i dlaczego
- Brak zdjęć nieruchomości klienta (strona ma Unsplash, oferty bez zdjęć) → hero rysowane kodem, fotografia = portrety agentów.
- Instagram klienta zablokowany bez logowania; zdjęcia z Map nie pobrane.

## Uwagi Daniela i klienta (najnowsze na górze)
- 2026-12-17: pierwsza wersja, kontrola makiety_kontrola.py: 0 problemów.

## Pliki
- `_firma/klienci/wlodarczyk-investment/pobrane/` (logo, portrety, dane ofert), `narzedzia/obrazy.py`, `zrzuty.py`, `arkusz.py`, `prezentacja.py`.
