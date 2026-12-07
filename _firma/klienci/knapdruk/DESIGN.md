# DESIGN.md: knapdruk

> Szkic wygenerowany skryptem `design_z_makiety.py`. Uzupełnij sekcje z `_SZABLON.md`.

## knapdruk

- Kroje: Rubik, Hanken Grotesk
- Najczęstsze kolory: #1E1D1E #FFFFFF #13A0DA #E3267E #F6D21E #58565A #DD3E45 #2E9B57
- Zmienne CSS:
  - `--paper: #F3F2EE`
  - `--paper2: #E9E7E1`
  - `--sheet: #FFFFFF`
  - `--ink: #1E1D1E`
  - `--ink2: #58565A`
  - `--line: #D5D2CB`
  - `--night: #1C1B1D`
  - `--night2: #262528`
  - `--on: #F1EFEA`
  - `--on2: #ABA8AE`
  - `--nline: #3A383D`
  - `--red: #DD3E45`
  - `--red-d: #B3262E`
  - `--c: #13A0DA`
- Kolejność sekcji: hero → oferta → jak → papier → dowoz → kontakt


## Decyzje (7.12.2026, runda 1 – jedna wersja „Arkusz”)
- Hero bez zdjęć i wideo: SVG arkusza drukarskiego drukowany płyta po płycie C→M→Y→K (mix-blend multiply = prawdziwe nadruki). Klient nie ma żadnych zdjęć na stronie – przy wdrożeniu sesja w drukarni.
- Logo zwektoryzowane z logo.jpg (źródła i skrypty: Documents\Claude\ODNOVA-knapdruk, szablon.html + narzedzia/buduj.py). Poprosić o wektor.
- Po audycie UX: kanciaste przyciski (4 px) zamiast pigułek, „Papier” jako jasna sekcja paper2 (ciemne tylko Oferta i Kontakt), drugi pasek kontrolny przed kontaktem, ikony produktów w rastrze CMYK, kalendarz w arkuszu jako siatka 7 kolumn, usunięte zdania bez pokrycia w starej stronie.
- Numer 602 643 504 pochodzi ze stopki maila klienta (na stronie go nie ma) – zostaje.
- Detektor impeccable: zostały tylko „cramped-padding” na sekcjach pełnej szerokości i mapie – fałszywe alarmy.

## Runda 2 – animacje (7.12)
- Hero: SVG arkusza → (scroll, sticky) zdjęcie tego samego arkusza → odjazd kamery do maszyny offsetowej (klatki WebP na canvasie, p/knapdruk/klatki/{l,s}). Canvas dopasowany w JS do arkusza SVG (arkusz w kadrze filmu: x 4,9–93%, y 4,6%).
- Sekcje: H2 z niespasowanym CMYK (keyframes `reg`), ikony oferty wycierane clip-path, pasek kontrolny segmentami, trasy na mapie przez maskę z pathLength=1, pulsujący punkt Agatówki. Reduced motion wyłącza wszystko.
- Maszyna jest z AI – przy wdrożeniu film z prawdziwej drukarni.

## Runda 3 – 2D (8.12)
- Film zdjęty na prośbę Daniela („coś w 2D”). Hero: przewijanie zmienia prace na arkuszu, potem cięcie na gotowe druki (grupy .pz ul/wz1–4/kal/et w każdej płycie, .sh-only gaśnie).
- Pas słów pod hero, ikony rysowane kreską, kroki po kolei, mapa jako arkusz próbny (raster 15°, okręgi 10/20 km, płynące trasy).

## Runda 5 (8.12) — kursor
- Kursor „kropka z logo”: czerwona kropka + opóźniony pierścień; na linkach rośnie, na przyciskach i telefonach wypełnia się. Tylko mysz (hover+pointer:fine), nad polami formularza zwykły kursor tekstowy. Odrzucony: nóż introligatorski (wariant 5).
