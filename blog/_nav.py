"""Jedno źródło nagłówka i menu dla całej polskiej wersji strony.

Zmiana menu = zmiana ITEMS niżej i `python3 blog/_build.py`. Generator podmienia nagłówek na podstronach i blogu,
a w plikach pisanych ręcznie (index.html, klienci-z-google/, polityka-prywatnosci.html) fragment między
<!-- NAV:start --> i <!-- NAV:end -->. Style: /nav.css (podstrony) i inline w index.html. Skrypt: /nav.js.
"""
import re

# (klucz, etykieta, adres, w menu na komputerze)
ITEMS = [
    ("oferta", "Oferta", "/#oferta", True),
    ("realizacje", "Realizacje", "/#realizacje", True),
    ("auto", "Automatyzacje", "/automatyzacje/", True),
    ("audyt", "Audyt strony", "/darmowy-audyt-strony/", True),
    ("kalk", "Cennik", "/kalkulator-strony-internetowej/", True),
    ("blog", "Blog", "/blog/", True),
    ("omnie", "O mnie", "/#omnie", True),
]
WA = "https://wa.me/48503511148?text=Dzie%C5%84%20dobry%2C%20chcia%C5%82bym%20darmow%C4%85%20makiet%C4%99%20strony%20dla%3A%20"
ARROW = ('<svg{c} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" '
         'stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>')
LOGO = ('<svg width="26" height="28" viewBox="0 0 76 84" aria-hidden="true"><defs><linearGradient id="navLogoG" x1="0" y1="1" x2="1" y2="0">'
        '<stop offset="0" stop-color="#7c5cff"/><stop offset=".5" stop-color="#3f9fd8"/><stop offset="1" stop-color="#00e5b0"/></linearGradient></defs>'
        '<path d="M38 4 L72 23 L72 61 L38 80 L4 61 L4 23 Z" fill="none" stroke="#D9D9D2" stroke-width="6" stroke-linejoin="round"/>'
        '<path d="M38 4 L72 23 L72 61 L38 80" fill="none" stroke="url(#navLogoG)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
        '<circle cx="38" cy="42" r="7" fill="url(#navLogoG)"/></svg><span>ODNOVA<span class="sfx">°studio</span></span>')


def _flag(n):
    return (f'<svg class="flag" viewBox="0 0 60 30" width="18" height="12" aria-hidden="true"><clipPath id="ukc{n}"><path d="M0 0v30h60V0z"/></clipPath>'
            f'<clipPath id="ukt{n}"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><g clip-path="url(#ukc{n})"><path d="M0 0v30h60V0z" fill="#012169"/>'
            f'<path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#ukt{n})" stroke="#C8102E" stroke-width="4"/>'
            '<path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></g></svg>')


def header(current="", home=False, cta=("Zamów darmową makietę", "/#zamow")):
    """home=True: kotwice bez „/”, żeby na stronie głównej przewijały zamiast przeładowywać."""
    u = lambda h: h[1:] if home and h.startswith("/#") else h
    on = lambda k: ' aria-current="page"' if k == current else ""
    desk = "".join(f'<a href="{u(h)}"{on(k)}>{t}</a>' for k, t, h, d in ITEMS if d)
    mob = "".join(f'<a href="{u(h)}"{on(k)} style="--i:{i}"><span class="mn-n">{i + 1:02d}</span><span class="mn-t">{t}</span>{ARROW.format(c=chr(32) + "class=" + chr(34) + "mn-ar" + chr(34))}</a>'
                  for i, (k, t, h, d) in enumerate(ITEMS))
    return f"""<header class="top" id="top">
<div class="wrap">
<a class="logo" href="{'#top' if home else '/'}" aria-label="ODNOVA studio — strona główna">{LOGO}</a>
<nav class="nav" aria-label="Główne menu"><span class="npill" aria-hidden="true"></span>{desk}</nav>
<a class="lang" href="/en/" hreflang="en" lang="en" aria-label="English version">{_flag('a')}<span>EN</span></a>
<a class="btn btn-acc" href="{u(cta[1])}">{cta[0]}</a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="#0E0F14" stroke-width="1.8" stroke-linecap="round"/></svg></button>
</div>
<nav class="mobile-nav" id="mnav" aria-label="Menu mobilne">{mob}<div class="mn-foot" style="--i:{len(ITEMS)}"><a class="mn-cta" href="{u(cta[1])}"><span class="mn-dot" aria-hidden="true"></span>{cta[0]}{ARROW.format(c="")}</a><a class="mn-mail" href="mailto:kontakt@odnovastudio.com">kontakt@odnovastudio.com</a><a class="mn-mail" href="{WA}" target="_blank" rel="noopener">WhatsApp: +48 503 511 148</a><a class="mn-lang" href="/en/" hreflang="en" lang="en">{_flag('b')} English version →</a></div></nav>
</header>"""


def inject(path, **kw):
    s = path.read_text(encoding="utf-8")
    new, n = re.subn(r"<!-- NAV:start -->.*?<!-- NAV:end -->", lambda m: "<!-- NAV:start -->\n" + header(**kw) + "\n<!-- NAV:end -->", s, flags=re.S)
    if n != 1:
        raise SystemExit(f"{path}: brak znaczników NAV:start / NAV:end (znaleziono {n})")
    if new != s:
        path.write_text(new, encoding="utf-8")
