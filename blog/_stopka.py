"""Jedna stopka dla całej polskiej wersji odnovastudio.com.

Generator (blog/_build.py) wstawia ją na podstronach i blogu, a w plikach pisanych ręcznie
(index.html, klienci-z-google/) podmienia fragment między <!-- STOPKA:start --> i <!-- STOPKA:end -->.
Zmiana linków = edycja GRUPY i `python blog/_build.py`. Wygląd: /stopka.css (po zmianie podbić WERSJA).
Wersja angielska (en/index.html) ma tę samą budowę, ale jest pisana ręcznie.
"""
import datetime as dt
import re

WERSJA = 1
CSS = f'<link rel="stylesheet" href="/stopka.css?v={WERSJA}">'
MAIL = "kontakt@odnovastudio.com"
WA = "https://wa.me/48503511148?text=Dzie%C5%84%20dobry%2C%20chcia%C5%82bym%20darmow%C4%85%20makiet%C4%99%20strony%20dla%3A%20"
FB = "https://www.facebook.com/profile.php?id=61596927902555"

GRUPY = [
    ("Oferta", [
        ("/#oferta", "Nowa strona"), ("/#oferta", "Wizytówka Google"), ("/klienci-z-google/", "Klienci z Google"),
        ("/#oferta", "Marketing"), ("/automatyzacje/", "Automatyzacje dla firm"), ("/opinie-google/", "Opinie Google"),
        ("/automatyzacje/#wizyty", "Przypomnienia o wizytach"), ("/automatyzacje/#recepcja", "Recepcja AI")]),
    ("Strony dla branż", [
        ("/tworzenie-stron-internetowych/", "Tworzenie stron dla firm"), ("/strona-internetowa-dla-kancelarii/", "Kancelarie"),
        ("/strona-internetowa-dla-firmy-budowlanej/", "Firmy budowlane"),
        ("/strona-internetowa-dla-gabinetu-stomatologicznego/", "Gabinety stomatologiczne"),
        ("/strona-internetowa-dla-biura-rachunkowego/", "Biura rachunkowe"), ("/strona-internetowa-dla-hotelu/", "Hotele i pensjonaty"),
        ("/strona-internetowa-dla-silowni/", "Siłownie")]),
    ("Miasta", [
        ("/strony-internetowe-warszawa/", "Strony internetowe Warszawa"), ("/tworzenie-stron-internetowych-poznan/", "Strony internetowe Poznań"),
        ("/tworzenie-stron-internetowych-wroclaw/", "Strony internetowe Wrocław"), ("/tworzenie-stron-internetowych-krakow/", "Strony internetowe Kraków"),
        ("/tworzenie-stron-internetowych-lodz/", "Strony internetowe Łódź"), ("/tworzenie-stron-internetowych-katowice/", "Strony internetowe Katowice"),
        ("/tworzenie-stron-internetowych-bydgoszcz/", "Strony internetowe Bydgoszcz i Toruń")]),
    ("Narzędzia i wiedza", [
        ("/kalkulator-strony-internetowej/", "Kalkulator ceny strony"), ("/darmowy-audyt-strony/", "Darmowy audyt strony"), ("/blog/", "Blog z poradnikami")]),
]
REALIZACJE = ("Realizacje", [
    ("https://www.odnovastudio.com/p/olimpia-fitness-w3/", "Olimpia Fitness Club"), ("https://www.fundacjadrzewiecki.pl", "Fundacja Drzewieckiego"),
    ("https://dreamsolution.pl", "Dream Solution"), ("https://www.dzwigsuwalki.pl", "Dźwigi Popiel"), ("https://dobrostanstudio.com", "dobrostanSTUDIO*")])

NOWE_OKNO = ' target="_blank" rel="noopener"'
# Na telefonie grupy są zwinięte, na komputerze zawsze otwarte. Bez JavaScriptu wszystkie zostają otwarte.
SKRYPT = ("<script>(function(){var m=matchMedia('(max-width:760px)'),g=document.querySelectorAll('.ft-g');"
          "function f(){g.forEach(function(d){d.open=!m.matches})}f();m.addEventListener('change',f)})()</script>")


def grupa(tytul, linki, home=False):
    li = "".join(
        f'<li><a href="{h[1:] if home and h.startswith("/#") else h}"{NOWE_OKNO if h.startswith("http") else ""}>{t}</a></li>' for h, t in linki)
    return f'<details class="ft-g" open><summary>{tytul}</summary><ul>{li}</ul></details>'


def srodek(home=False):
    """Kontakt, grupy linków i pasek na dole (bez nagłówka stopki)."""
    grupy = GRUPY + ([REALIZACJE] if home else [])
    return f"""<div class="ft{' ft-d' if home else ''}">
<p class="ft-c"><a class="ft-m" href="mailto:{MAIL}">{MAIL}</a><a href="{WA}"{NOWE_OKNO}>WhatsApp: +48 503 511 148</a><a href="{FB}"{NOWE_OKNO}>Facebook</a></p>
<p class="ft-i">Warszawa · cała Polska zdalnie{' · Odpowiadam w 24 h' if home else ''}</p>
<nav class="ft-n" aria-label="Stopka">
{chr(10).join(grupa(t, l, home) for t, l in grupy)}
</nav>
<div class="ft-b"><p>© {dt.date.today().year} ODNOVA°studio · Daniel Popiel · <span>NIP 844-234-93-01</span></p><p><a href="/polityka-prywatnosci.html">Polityka prywatności</a></p></div>
</div>
{SKRYPT}"""


def stopka():
    return f"""<footer><div class="wrap">
<p class="big">Pokaż mi swoją stronę. <span class="hl">Resztę zobaczysz za&nbsp;3&nbsp;dni.</span></p>
{srodek()}
</div></footer>"""


def inject(path, home=False):
    s = path.read_text(encoding="utf-8")
    new, n = re.subn(r"<!-- STOPKA:start -->.*?<!-- STOPKA:end -->",
                     lambda m: "<!-- STOPKA:start -->\n" + (srodek(True) if home else stopka()) + "\n<!-- STOPKA:end -->", s, flags=re.S)
    new, k = re.subn(r'<link rel="stylesheet" href="/stopka\.css\?v=\d+">', CSS, new)
    if n != 1 or k != 1:
        raise SystemExit(f"{path}: brak znaczników STOPKA albo linku do stopka.css (znaleziono {n}/{k})")
    if new != s:
        path.write_text(new, encoding="utf-8")
