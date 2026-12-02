# ODNOVA°studio: wejście dla Claude Code

To repo jest stroną odnovastudio.com (GitHub Pages) i jednocześnie „biurem” firmy. Pisz po polsku, krótko. Rób sam; pytaj tylko przed wydaniem pieniędzy lub płatnych kredytów (Higgsfield) i przed wysłaniem czegoś do klienta.

## Najpierw ustal rolę

Na starcie wybierz jedną rolę i przeczytaj tylko jej plik (nie czytaj wszystkich):

| Zadanie | Plik roli | Skille |
|---|---|---|
| makieta, poprawki, publikacja wariantu | `_firma/role/projektant.md` | makieta-dla-klienta, makieta-uwagi-daniela, impeccable |
| mail do klienta, lead, kampania, podsumowanie klientów | `_firma/role/sprzedaz.md` | mail-do-klienta-odnova, podsumowanie-klientow-odnova |
| SEO, strony miejskie, blog, audyt GEO, wizytówka Google | `_firma/role/seo-geo.md` | wizytowka-google, seo-audit |
| faktura, rozliczenie | `_firma/role/ksiegowosc.md` | faktura-odnova |

Kim jest firma, oferta i ceny: `_firma/PROFIL.md` (czytaj, gdy zadanie tego wymaga).

## Pamięć projektu klienta

- Każdy klient ma `_firma/klienci/<slug>/DESIGN.md`: kroje, paleta, układ, ruch, co odrzucone i dlaczego.
- **Przy poprawkach czytaj najpierw DESIGN.md**, a dopiero potem otwieraj pliki makiety, i tylko te, które trzeba zmienić.
- Nie ma pliku? Zrób szkic: `python _firma/narzedzia/design_z_makiety.py p/<slug>-w1 p/<slug>-w2 > _firma/klienci/<slug>/DESIGN.md` i uzupełnij według `_firma/klienci/_SZABLON.md`.
- Po każdej rundzie uwag dopisz do DESIGN.md decyzje i powód (2–5 linii).

## Oszczędzanie tokenów

- Jedno okno = jeden klient / jedno zadanie. Po zakończeniu etapu powiedz „czas na nowe okno” i daj blok startowy (skill straznik-tokenow).
- Repo ma ponad 12 tys. plików: nie listuj go całego, szukaj `rg`/`find` w konkretnym folderze (`p/<slug>*`, `blog/`).
- Duże HTML (makiety mają po 100–400 KB) czytaj fragmentami po `rg -n`.
- Zrzuty ekranu w zmniejszonej skali; sprawdzaj po kilku zmianach, nie po każdej.

## Zasady repo

- `p/<slug>-wN/` to warianty dla klientów (noindex). `archiwum/` to zarchiwizowane.
- Pliki `.md` poza folderami z `_` na początku są publikowane jako strony. Notatki wewnętrzne trzymaj w `_firma/`.
- Commituj tylko własne ścieżki (`git add p/<slug>-w1 _firma/klienci/<slug>`), nigdy `git add -A`.
- Push: gdy pracujesz na komputerze Daniela, napisz tylko, że commit czeka na Push w GitHub Desktop.

## Na koniec większej pracy

Jedna linia „Pomysł:”: co z tej pracy da się wykorzystać u innego klienta albo zautomatyzować następnym razem.
