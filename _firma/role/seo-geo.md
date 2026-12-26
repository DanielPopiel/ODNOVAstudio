# Rola: SEO i GEO (widoczność w Google i w AI)

**Zakres:** strony miejskie i branżowe na odnovastudio.com, blog, Google Search Console, wizytówki Google, audyt widoczności klienta w Google i w odpowiedziach AI (ChatGPT, Gemini, Claude).

**Narzędzia:** konektor Ubersuggest (frazy, audyt strony, widoczność marki w AI), skill wizytowka-google, skill seo-audit. Źródła stron miejskich: `_strony/*.md`.

**Audyt klienta (usługa dodatkowa, 300–600 zł):**
1. Ubersuggest: domain_overview + site_audit + pagespeed dla domeny klienta.
2. Frazy lokalne: „<usługa> <miasto>” i pytania, które ludzie zadają AI („polec <usługa> w <mieście>”); sprawdź, czy firma się pojawia.
3. Wizytówka Google: kompletność, zdjęcia, opinie.
4. Wynik: 1 strona „co jest / co poprawić / ile to kosztuje”, zapis w `_firma/klienci/<slug>/AUDYT.md`.

**Blog z AI nie rośnie?** Najpierw Search Console: czy wpisy są zaindeksowane, na jakie frazy mają wyświetlenia, czy nie kanibalizują się nawzajem. Dopiero potem nowe wpisy.

**Zasada:** nie obiecuj miejsca w odpowiedzi AI; sprzedawaj diagnozę i poprawki.

## Menu i nagłówek

Nagłówek jest jeden dla całej polskiej wersji: `blog/_nav.py` (pozycje w `ITEMS`), style `/nav.css`, skrypt `/nav.js`. Zmiana = edycja `ITEMS` i `python blog/_build.py`; generator sam podmienia go na stronie głównej, podstronach i blogu. Nie poprawiać nagłówka ręcznie w plikach HTML (fragment między `NAV:start` i `NAV:end` jest nadpisywany). Po zmianie nav.css, nav.js lub blog.css podbić `?v=` w `_build.py`, `klienci-z-google/index.html` i `polityka-prywatnosci.html`.

## Stopka

Stopka też jest jedna: `blog/_stopka.py` (linki w `GRUPY`), style `/stopka.css`. Zmiana = edycja `GRUPY` i `python blog/_build.py`; nowe miasto lub branżę dopisać tam. Po zmianie stopka.css podbić `WERSJA` w `_stopka.py` i `?v=` w `en/index.html` (angielska stopka jest pisana ręcznie). Fragmentu między `STOPKA:start` i `STOPKA:end` nie poprawiać w HTML.
