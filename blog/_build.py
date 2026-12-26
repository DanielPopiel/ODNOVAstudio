#!/usr/bin/env python3
"""Generator bloga ODNOVA°studio.

Wpisy: blog/_posty/*.md (front matter YAML + Markdown).
Wynik: blog/<slug>/index.html, blog/index.html, blog/feed.xml, wpisy w /sitemap.xml.
Uruchom z katalogu głównego repo:  python3 blog/_build.py
Na końcu zmienione strony idą do IndexNow (wyłączenie: --bez-indexnow).
Katalogi z "_" są ignorowane przez GitHub Pages (Jekyll), więc źródła nie wychodzą do sieci.
"""
import html, json, re, sys, datetime as dt
from pathlib import Path
import markdown, yaml
import _nav

ROOT = Path(__file__).resolve().parent.parent
BLOG = ROOT / "blog"
SRC = BLOG / "_posty"
SITE = "https://www.odnovastudio.com"
AUTHOR = {"@type": "Person", "name": "Daniel Popiel", "url": SITE + "/#omnie"}
ORG = {"@type": "Organization", "name": "ODNOVA Studio", "url": SITE + "/",
       "logo": SITE + "/apple-touch-icon.png", "email": "kontakt@odnovastudio.com"}
MIESIACE = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca",
            "sierpnia", "września", "października", "listopada", "grudnia"]
CLUSTERS = {
    "strony": "Strony internetowe",
    "google": "Google i pozycjonowanie",
    "marketing": "Marketing",
    "automatyzacje": "Automatyzacje i AI",
}
WA = "https://wa.me/48503511148?text=Dzie%C5%84%20dobry%2C%20chcia%C5%82bym%20darmow%C4%85%20makiet%C4%99%20strony%20dla%3A%20"


def pl_date(d):
    return f"{d.day} {MIESIACE[d.month-1]} {d.year}"


def esc(s):
    return html.escape(str(s), quote=True)


STRZALKA = '<svg class="ar" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'


def panel_linkow(h):
    """Lista, w której każdy punkt to sam link do naszej podstrony, dostaje wygląd panelu ze strzałkami (.lnks w blog.css)."""
    li = r'<li>\s*<a href="(/[^"]*)">((?:(?!</a>).)*)</a>\s*</li>\s*'
    return re.sub(r"<ul>\s*((?:" + li + r")+)</ul>", lambda m: '<ul class="lnks">' + re.sub(
        li, lambda x: f'<li><a href="{x[1]}"><span>{x[2]}</span>{STRZALKA}</a></li>', m[1]) + "</ul>", h, flags=re.S)


def load_posts():
    posts = []
    for f in sorted(SRC.glob("*.md")):
        raw = f.read_text(encoding="utf-8")
        m = re.match(r"^---\n(.*?)\n---\n(.*)$", raw, re.S)
        if not m:
            sys.exit(f"Brak front matter: {f}")
        meta = yaml.safe_load(m.group(1))
        if meta.get("draft"):
            continue
        for k in ("title", "slug", "description", "date", "cluster"):
            if k not in meta:
                sys.exit(f"{f.name}: brak pola {k}")
        if len(meta["description"]) > 160:
            print(f"UWAGA {f.name}: description ma {len(meta['description'])} znaków (>160)")
        meta["date"] = meta["date"] if isinstance(meta["date"], dt.date) else dt.date.fromisoformat(str(meta["date"]))
        meta["updated"] = meta.get("updated") or meta["date"]
        if not isinstance(meta["updated"], dt.date):
            meta["updated"] = dt.date.fromisoformat(str(meta["updated"]))
        md = markdown.Markdown(extensions=["tables", "toc", "attr_list", "sane_lists"],
                               extension_configs={"toc": {"toc_depth": "2", "slugify": slugify}})
        meta["html"] = panel_linkow(md.convert(m.group(2)))
        meta["toc"] = [(t["id"], t["name"]) for t in md.toc_tokens]
        words = len(re.findall(r"\w+", re.sub("<[^>]+>", " ", meta["html"])))
        meta["words"] = words
        meta["minutes"] = max(1, round(words / 200))
        posts.append(meta)
    posts.sort(key=lambda p: p["date"], reverse=True)
    return posts


def slugify(value, sep="-"):
    tr = str.maketrans("ąćęłńóśźżĄĆĘŁŃÓŚŹŻ", "acelnoszzACELNOSZZ")
    value = value.translate(tr).lower()
    return re.sub(r"[^a-z0-9]+", sep, value).strip(sep)


def head(title, desc, url, og_type="website", extra="", current="blog"):
    return f"""<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="{og_type}">
<meta property="og:site_name" content="ODNOVA°studio">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{SITE}/nowa/og-odnova-2026.png">
<meta property="og:locale" content="pl_PL">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F7F7F4">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="alternate" type="application/rss+xml" title="Blog ODNOVA°studio" href="{SITE}/blog/feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/blog/blog.css?v=7">
<link rel="stylesheet" href="/nav.css?v=1">
<script src="/odnova.js" defer></script>
<script src="/nav.js?v=1" defer></script>
<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{{"token": "413acd6c7a474e03884ec30fd05763a9"}}'></script>
{extra}
</head>
<body>
<a class="skip" href="#tresc">Przejdź do treści</a>
{_nav.header(current)}
"""


FOOT = f"""<footer><div class="wrap">
<p class="big">Pokaż mi swoją stronę. <span class="hl">Resztę zobaczysz za&nbsp;3&nbsp;dni.</span></p>
<p class="fl"><a href="mailto:kontakt@odnovastudio.com">kontakt@odnovastudio.com</a> · <a href="{WA}" target="_blank" rel="noopener">WhatsApp: +48 503 511 148</a> · <a href="https://www.facebook.com/profile.php?id=61596927902555" target="_blank" rel="noopener">Facebook</a> · <a href="/blog/">Blog</a> · <a href="/polityka-prywatnosci.html">Polityka prywatności</a></p>
<p class="fl fx">Automatyzacje: <a href="/automatyzacje/">automatyzacje dla firm</a> · <a href="/opinie-google/">opinie Google</a> · <a href="/automatyzacje/#wizyty">przypomnienia o wizytach</a> · <a href="/automatyzacje/#recepcja">recepcja AI</a></p>
<p class="fl fx">Strony dla branż: <a href="/strona-internetowa-dla-kancelarii/">kancelarie</a> · <a href="/strona-internetowa-dla-firmy-budowlanej/">firmy budowlane</a> · <a href="/strona-internetowa-dla-gabinetu-stomatologicznego/">gabinety stomatologiczne</a> · <a href="/strona-internetowa-dla-biura-rachunkowego/">biura rachunkowe</a> · <a href="/strona-internetowa-dla-hotelu/">hotele i pensjonaty</a> · <a href="/strona-internetowa-dla-silowni/">siłownie</a> · <a href="/strony-internetowe-warszawa/">Warszawa</a> · <a href="/tworzenie-stron-internetowych-poznan/">Poznań</a> · <a href="/tworzenie-stron-internetowych-wroclaw/">Wrocław</a> · <a href="/tworzenie-stron-internetowych-krakow/">Kraków</a> · <a href="/tworzenie-stron-internetowych-lodz/">Łódź</a> · <a href="/tworzenie-stron-internetowych-katowice/">Katowice</a> · <a href="/kalkulator-strony-internetowej/">kalkulator ceny</a> · <a href="/darmowy-audyt-strony/">darmowy audyt strony</a></p>
<p class="fb">© {dt.date.today().year} ODNOVA°studio · Daniel Popiel · NIP 844-234-93-01</p>
</div></footer>
</body></html>
"""

CTA = f"""<aside class="cta">
<p class="k">Darmowa makieta</p>
<p class="t">Zobacz swoją nową stronę, zanim zapłacisz.</p>
<p>Podeślij adres obecnej strony (albo nazwę firmy, jeśli strony nie masz). W 2–3 dni dostaniesz trzy klikalne warianty — na telefon i komputer. Płacisz tylko za ten, który zaakceptujesz.</p>
<p class="b"><a class="btn" href="/#zamow">Zamów darmową makietę</a> <a class="ghost" href="{WA}" target="_blank" rel="noopener">Napisz na WhatsAppie</a></p>
</aside>"""


# Akcja we wpisie zamiast samego linku. Wybór: pole `akcja:` w front matter wpisu (makieta / audyt / automat) albo wg klastra.
AKCJA_KLASTRA = {"strony": "makieta", "google": "audyt", "marketing": "audyt", "automatyzacje": "automat"}
_POLE = '<input class="domain" name="url" type="text" inputmode="url" autocomplete="url" aria-label="Adres Twojej strony" placeholder="twojafirma.pl" required>'
AKCJE = {
    "makieta": ("Zobacz swoją nową stronę, zanim zapłacisz",
                "Podaj adres obecnej strony. W 2–3 dni dostaniesz trzy klikalne warianty na telefon i komputer. Płacisz tylko za ten, który zaakceptujesz.",
                f'''<form class="act" action="/" method="get"><input type="hidden" name="co" value="strona">{_POLE}<button class="btn" type="submit">Zamów 3 makiety</button></form>'''),
    "audyt": ("Sprawdź, czy Google i klienci dobrze widzą Twoją stronę",
              "Wpisz adres. W około 30 sekund zobaczysz wynik: szybkość, telefon i Google, razem z listą rzeczy do poprawy.",
              f'''<form class="act" action="/darmowy-audyt-strony/" method="get"><input type="hidden" name="start" value="1">{_POLE}<button class="btn" type="submit">Sprawdź stronę</button></form>'''),
    "automat": ("Zobacz, co da się zautomatyzować w Twojej firmie",
                "Wpisz adres strony i odpowiedz na trzy pytania. Dostaniesz kolejność i ceny, od razu na ekranie.",
                f'''<form class="act" action="/automatyzacje/" method="get">{_POLE}<button class="btn" type="submit">Zrób analizę</button></form>'''),
}


def akcja(p):
    k = p.get("akcja") or AKCJA_KLASTRA.get(p["cluster"], "makieta")
    if k not in AKCJE:
        raise SystemExit(f"BŁĄD wpis {p['slug']}: akcja „{k}” nie istnieje (makieta / audyt / automat)")
    return k


def akcja_w_tresci(p):
    """Wstawia akcję przed trzecim H2, czyli po pierwszych konkretach, a nie na samym starcie."""
    t, d, f = AKCJE[akcja(p)]
    box = f'<aside class="inl"><p class="t">{t}</p><p>{d}</p>{f}</aside>\n'
    m = list(re.finditer(r"<h2", p["html"]))
    return p["html"] if len(m) < 4 else p["html"][:m[2].start()] + box + p["html"][m[2].start():]


def cta_akcja(k):
    t, d, f = AKCJE[k]
    inne = "" if k == "makieta" else '<a class="ghost" href="/#zamow">Zamów 3 darmowe makiety</a> '
    return (f'<aside class="cta"><p class="t">{t}</p><p>{d}</p>{f}'
            f'<p class="b">{inne}<a class="ghost" href="{WA}" target="_blank" rel="noopener">Napisz na WhatsAppie</a></p></aside>')


def render_post(p, posts):
    url = f"{SITE}/blog/{p['slug']}/"
    faq = p.get("faq") or []
    graph = [
        {"@type": "BlogPosting", "headline": p["title"], "description": p["description"],
         "datePublished": p["date"].isoformat(), "dateModified": p["updated"].isoformat(),
         "author": AUTHOR, "publisher": ORG, "mainEntityOfPage": url, "inLanguage": "pl-PL",
         "image": SITE + "/nowa/og-odnova-2026.png", "wordCount": p["words"],
         "keywords": ", ".join(p.get("keywords", []))},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "ODNOVA°studio", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": SITE + "/blog/"},
            {"@type": "ListItem", "position": 3, "name": p["title"], "item": url}]},
    ]
    if faq:
        graph.append({"@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q["q"], "acceptedAnswer": {"@type": "Answer", "text": q["a"]}} for q in faq]})
    ld = '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False) + "</script>"

    toc = "".join(f'<li><a href="#{i}">{esc(n)}</a></li>' for i, n in p["toc"])
    faq_html = ""
    if faq:
        faq_html = '<section class="faq"><h2 id="faq">Najczęstsze pytania</h2>' + "".join(
            f"<details><summary>{esc(q['q'])}</summary><p>{esc(q['a'])}</p></details>" for q in faq) + "</section>"
    related = [x for x in posts if x["slug"] != p["slug"] and x["cluster"] == p["cluster"]][:3] or \
              [x for x in posts if x["slug"] != p["slug"]][:3]
    rel_html = ""
    if related:
        rel_html = '<section class="rel"><h2>Czytaj dalej</h2><div class="grid">' + "".join(card(x) for x in related) + "</div></section>"
    upd = f' · zaktualizowano {pl_date(p["updated"])}' if p["updated"] != p["date"] else ""
    body = f"""<main id="tresc" class="post">
<div class="wrap narrow">
<nav class="crumbs" aria-label="Ścieżka"><a href="/">ODNOVA°studio</a> / <a href="/blog/">Blog</a> / <span>{esc(CLUSTERS.get(p['cluster'], p['cluster']))}</span></nav>
<h1>{esc(p['title'])}</h1>
<p class="lead">{esc(p.get('lead', p['description']))}</p>
<p class="meta">Daniel Popiel · <time datetime="{p['date'].isoformat()}">{pl_date(p['date'])}</time>{upd} · {p['minutes']} min czytania</p>
{'<nav class="toc" aria-label="Spis treści"><p>W tym wpisie</p><ol>' + toc + '</ol></nav>' if len(p['toc']) > 2 else ''}
<article class="prose">
{akcja_w_tresci(p)}
</article>
{faq_html}
{cta_akcja(akcja(p))}
{rel_html}
</div>
</main>
"""
    return head(f"{p.get('seo_title', p['title'])} | ODNOVA Studio", p["description"], url, "article", ld) + body + FOOT


def card(p):
    return (f'<a class="card" href="/blog/{p["slug"]}/"><span class="cl">{esc(CLUSTERS.get(p["cluster"], p["cluster"]))}</span>'
            f'<span class="ct">{esc(p["title"])}</span><span class="cd">{esc(p["description"])}</span>'
            f'<span class="cm">{pl_date(p["date"])} · {p["minutes"]} min</span></a>')


def render_index(posts):
    url = SITE + "/blog/"
    ld = '<script type="application/ld+json">' + json.dumps({
        "@context": "https://schema.org", "@type": "Blog", "name": "Blog ODNOVA°studio", "url": url,
        "publisher": ORG, "inLanguage": "pl-PL",
        "blogPost": [{"@type": "BlogPosting", "headline": p["title"], "url": f"{SITE}/blog/{p['slug']}/",
                      "datePublished": p["date"].isoformat()} for p in posts]}, ensure_ascii=False) + "</script>"
    groups = ""
    for key, name in CLUSTERS.items():
        items = [p for p in posts if p["cluster"] == key]
        if items:
            groups += f'<section class="grp"><h2>{esc(name)}</h2><div class="grid">' + "".join(card(p) for p in items) + "</div></section>"
    body = f"""<main id="tresc" class="bidx"><div class="wrap">
<p class="k">Blog</p>
<h1>Strony, Google i marketing — <em>bez lania wody.</em></h1>
<p class="lead">Konkretne odpowiedzi dla właścicieli firm: ile co kosztuje, co naprawdę działa w Google i jak zdobywać klientów z internetu. Piszę z praktyki — z projektów, które robię dla firm w całej Polsce.</p>
{groups}
{CTA}
</div></main>
"""
    return head("Blog o stronach internetowych, SEO i marketingu dla firm | ODNOVA Studio",
                "Poradniki dla firm: ile kosztuje strona, jak wypozycjonować firmę w Google, wizytówka Google, marketing i automatyzacje. Konkretnie, z liczbami.",
                url, "website", ld) + body + FOOT


def render_feed(posts):
    items = "".join(f"""<item><title>{esc(p['title'])}</title><link>{SITE}/blog/{p['slug']}/</link><guid>{SITE}/blog/{p['slug']}/</guid>
<pubDate>{dt.datetime.combine(p['date'], dt.time(7, 30)).strftime('%a, %d %b %Y %H:%M:%S +0100')}</pubDate><description>{esc(p['description'])}</description></item>""" for p in posts)
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Blog ODNOVA°studio</title><link>{SITE}/blog/</link>
<description>Strony internetowe, Google i marketing dla firm</description><language>pl</language>{items}</channel></rss>
"""


def update_sitemap(posts, extra=()):
    sm = ROOT / "sitemap.xml"
    xml = sm.read_text(encoding="utf-8")
    xml = re.sub(r"\s*<url><loc>[^<]*/blog/[^<]*</loc>.*?</url>", "", xml)
    for slug in extra:
        xml = re.sub(r"\s*<url><loc>[^<]*/" + re.escape(slug) + r"/</loc>.*?</url>", "", xml)
    newest = max((p["updated"] for p in posts), default=dt.date.today())
    entries = f"\n  <url><loc>{SITE}/blog/</loc><lastmod>{newest.isoformat()}</lastmod></url>"
    entries += "".join(f"\n  <url><loc>{SITE}/blog/{p['slug']}/</loc><lastmod>{p['updated'].isoformat()}</lastmod></url>" for p in posts)
    entries += "".join(f"\n  <url><loc>{SITE}/{slug}/</loc><lastmod>{dt.date.today().isoformat()}</lastmod></url>" for slug in extra)
    xml = xml.replace("\n</urlset>", entries + "\n</urlset>")
    sm.write_text(xml, encoding="utf-8")


# ───────────────────────── Podstrony usług (strony dla branż) i kalkulator ─────────────────────────
USLUGI = ROOT / "_strony"
FIRMA_ID = SITE + "/#firma"
PROVIDER = {"@type": "ProfessionalService", "@id": FIRMA_ID, "name": "ODNOVA Studio", "url": SITE + "/", "sameAs": ["https://www.facebook.com/profile.php?id=61596927902555"]}
KALK_SLUG = "kalkulator-strony-internetowej"
AUDYT_SLUG = "darmowy-audyt-strony"
QUIZ_SLUG = "ile-lat-ma-twoja-strona"
QUIZ_LIVE = False  # True po „ok” Daniela: indeksowanie + sitemap


def thumb(src):
    """Miniatura .webp 800 px dla obrazów z repo (tworzona raz, przy budowaniu)."""
    if not src.startswith("/"):
        return src
    from PIL import Image
    path = ROOT / src.lstrip("/")
    out = ROOT / "nowa" / "img" / "th" / (path.stem + ".webp")
    if path.exists() and not out.exists():
        out.parent.mkdir(parents=True, exist_ok=True)
        im = Image.open(path).convert("RGB")
        if im.width > 800:
            im = im.resize((800, round(im.height * 800 / im.width)))
        im.save(out, "WEBP", quality=78, method=6)
    return "/nowa/img/th/" + out.name if out.exists() else src


def load_uslugi():
    pages = []
    for f in sorted(USLUGI.glob("*.md")):
        m = re.match(r"^---\n(.*?)\n---\n(.*)$", f.read_text(encoding="utf-8"), re.S)
        meta = yaml.safe_load(m.group(1))
        meta["html"] = panel_linkow(markdown.Markdown(extensions=["tables", "toc", "attr_list", "sane_lists"],
                                         extension_configs={"toc": {"toc_depth": "2", "slugify": slugify}}).convert(m.group(2)))
        for k in ("seo_title", "description"):
            lim = 60 if k == "seo_title" else 160
            if len(meta[k]) > lim:
                print(f"UWAGA {f.name}: {k} ma {len(meta[k])} znaków (>{lim})")
        pages.append(meta)
    pages.sort(key=lambda p: p.get("order", 99))
    return pages


def faq_block(faq):
    if not faq:
        return "", None
    html_ = '<section class="faq"><h2 id="faq">Najczęstsze pytania</h2>' + "".join(
        f"<details><summary>{esc(q['q'])}</summary><p>{esc(q['a'])}</p></details>" for q in faq) + "</section>"
    ld = {"@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q["q"], "acceptedAnswer": {"@type": "Answer", "text": q["a"]}} for q in faq]}
    return html_, ld


PRICE_BOX = """<section class="pricebox" aria-labelledby="cena">
<h2 id="cena">Ile kosztuje {co}</h2>
<div class="pgrid">
<div><p class="pk">Wizytówka</p><p class="pv">od 1&nbsp;500 zł <small>netto</small></p><p>do 4 podstron, teksty dopasowane do klienta i Google</p></div>
<div><p class="pk">Rozbudowana strona</p><p class="pv">od 2&nbsp;900 zł <small>netto</small></p><p>podstrony usług, realizacje, formularze, teksty pod klienta</p></div>
<div><p class="pk">Wizytówka Google</p><p class="pv">w cenie</p><p>osobno 349 zł netto</p></div>
<div><p class="pk">Klienci z Google</p><p class="pv">od 249 zł <small>/ mies.</small></p><p>bez umowy na rok</p></div>
</div>
<p class="pcalc"><a class="btn" href="/kalkulator-strony-internetowej/">Policz cenę w kalkulatorze</a> <span>Zawsze: 3 darmowe warianty makiety, płacisz za zaakceptowany.</span></p>
</section>"""


def svc_form(branza, label="Przygotuj 3 warianty"):
    return f"""<form class="svc-form" data-odnova="branza" data-branza="{esc(branza)}">
<label>Adres Twojej strony albo nazwa firmy<input class="domain" type="text" inputmode="url" autocomplete="url" placeholder="twojafirma.pl" required></label>
<div class="row2"><label>E-mail<input type="email" name="email" autocomplete="email" required></label><button class="btn" type="submit">{label}</button></div>
<p class="note">Nie spodoba się żaden — nic nie płacisz.</p>
</form>"""


def render_usluga(p, pages, posts):
    url = f"{SITE}/{p['slug']}/"
    faq_html, faq_ld = faq_block(p.get("faq"))
    offers = [
        {"@type": "Offer", "name": "Strona-wizytówka (do 4 podstron)", "price": "1500", "priceCurrency": "PLN",
         "priceSpecification": {"@type": "PriceSpecification", "minPrice": 1500, "priceCurrency": "PLN", "valueAddedTaxIncluded": False}},
        {"@type": "Offer", "name": "Rozbudowana strona firmowa", "price": "2900", "priceCurrency": "PLN",
         "priceSpecification": {"@type": "PriceSpecification", "minPrice": 2900, "priceCurrency": "PLN", "valueAddedTaxIncluded": False}},
    ]
    graph = [
        {"@type": "Service", "@id": url + "#usluga", "name": p["title"], "serviceType": "Projektowanie stron internetowych",
         "description": p["description"], "url": url, "provider": PROVIDER, "inLanguage": "pl-PL",
         "areaServed": ({"@type": "City", "name": p.get("city", "Warszawa")} if p.get("local") else {"@type": "Country", "name": "Polska"}),
         "offers": offers},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "ODNOVA°studio", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Oferta", "item": SITE + "/#oferta"},
            {"@type": "ListItem", "position": 3, "name": p["short"], "item": url}]},
    ]
    if faq_ld:
        graph.append(faq_ld)
    ld = '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False) + "</script>"
    ex = p.get("examples") or []
    shot = ex[0] if ex else None
    ex_html = "".join(
        f'<a class="ex" href="{esc(e["href"])}"' + (' target="_blank" rel="noopener"' if e["href"].startswith("http") else "") +
        f'><span class="exi"><img src="{thumb(e["img"])}" alt="{esc(e["t"])}" loading="lazy" width="800" height="500"></span>'
        f'<span class="ext">{esc(e["t"])}{" ↗" if e["href"].startswith("http") else ""}</span><span class="exd">{esc(e["d"])}</span></a>' for e in ex)
    others = [x for x in pages if x["slug"] != p["slug"]]
    oth_html = "".join(f'<a href="/{x["slug"]}/">{esc(x["short"])}</a>' for x in others)
    rel_posts = "".join(card(x) for x in posts[:3])
    co = "strona" + ((" " + p.get("city_loc", "w Warszawie")) if p.get("local") else " dla: " + p["short"].lower())
    hero_img = (f'<figure class="svc-shot"><span class="bar"><i></i><i></i><i></i></span>'
                f'<img src="{thumb(shot["img"])}" alt="{esc(shot["t"])}" width="800" height="500" fetchpriority="high"></figure>') if shot else ""
    body = f"""<main id="tresc" class="svc">
<div class="wrap">
<nav class="crumbs" aria-label="Ścieżka"><a href="/">ODNOVA°studio</a> / <a href="/#oferta">Oferta</a> / <span>{esc(p['short'])}</span></nav>
<section class="svc-hero">
<div class="svc-txt">
<h1>{p['h1']}</h1>
<p class="lead">{esc(p['lead'])}</p>
{svc_form(p['wa'])}
<ul class="facts"><li><b>od 1&nbsp;500&nbsp;zł</b> netto</li><li><b>2–3 dni</b> do pierwszych makiet</li><li><b>0&nbsp;zł</b> zaliczki</li></ul>
</div>
{hero_img}
</section>
<section class="svc-ex" aria-labelledby="przyklady">
<h2 id="przyklady">Przykłady</h2>
<p class="exn">{esc(p.get('examples_note', ''))}</p>
<div class="exgrid">{ex_html}</div>
</section>
<div class="narrow">
<article class="prose">
{p['html']}
</article>
{PRICE_BOX.format(co=esc(co))}
{faq_html}
{CTA.replace('/#zamow', '#tresc').replace('Napisz na WhatsAppie', 'Napisz na WhatsAppie').replace(WA, WA + quote_wa(p['wa']))}
<section class="rel"><h2>Inne branże</h2><p class="oth">{oth_html}</p></section>
{('<section class="rel"><h2>Z bloga</h2><div class="grid">' + rel_posts + '</div></section>') if rel_posts else ''}
</div>
</div>
</main>
"""
    ttl = p["seo_title"] + " | ODNOVA Studio"
    return head(ttl if len(ttl) <= 62 else p["seo_title"], p["description"], url, "website", ld, current="") + body + FOOT


def quote_wa(s):
    from urllib.parse import quote
    return quote(s)


def render_kalkulator(posts):
    url = f"{SITE}/{KALK_SLUG}/"
    faq = [
        {"q": "Ile kosztuje strona internetowa dla firmy?", "a": "W ODNOVA°studio strona-wizytówka (do 4 podstron) kosztuje od 1 500 zł netto, a rozbudowana strona firmowa od 2 900 zł netto. Kalkulator pokazuje orientacyjne widełki dla Twojego zakresu; dokładną cenę podaję przed akceptacją."},
        {"q": "Czy cena z kalkulatora jest wiążąca?", "a": "Nie — to wycena orientacyjna. Dokładną cenę podaję po obejrzeniu obecnej strony, razem z trzema darmowymi wariantami makiety. Płacisz tylko za zaakceptowany projekt."},
        {"q": "Co jest zawsze w cenie strony?", "a": "Indywidualny projekt w trzech wariantach, wersja mobilna, SSL, optymalizacja szybkości, podstawowe SEO, formularz kontaktowy, mapa i wizytówka Google. Kod strony i domena są Twoje."},
        {"q": "Ile kosztuje utrzymanie strony po starcie?", "a": "Domena i hosting to zwykle kilkaset złotych rocznie. Opieka techniczna i pozycjonowanie lokalne (od 249 zł miesięcznie) są opcjonalne i bez umowy na rok."},
        {"q": "Ile kosztują automatyzacje do strony?", "a": "Każda automatyzacja to jednorazowe wdrożenie (od 290 zł netto) i niewielki abonament (od 49 zł netto miesięcznie), bez umowy na rok. Przy dwóch lub więcej abonament jest tańszy o 15%. Można je zamówić także do obecnej strony."},
    ]
    faq_html, faq_ld = faq_block(faq)
    graph = [
        {"@type": "WebPage", "@id": url, "name": "Kalkulator ceny strony internetowej", "url": url, "inLanguage": "pl-PL",
         "description": "Kalkulator ceny strony internetowej dla firmy: wizytówka, strona firmowa, dodatki. Orientacyjne widełki netto i brutto.",
         "publisher": {"@id": FIRMA_ID}, "about": {"@type": "Service", "name": "Projektowanie stron internetowych", "provider": PROVIDER}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "ODNOVA°studio", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Kalkulator ceny strony", "item": url}]},
        faq_ld,
    ]
    ld = '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False) + "</script>"
    body = (USLUGI / "kalkulator.html").read_text(encoding="utf-8").replace("__FAQ__", faq_html + CTA)
    return head("Kalkulator ceny strony internetowej | ODNOVA Studio",
                "Policz, ile będzie kosztować Twoja strona internetowa: wizytówka, strona firmowa, teksty, rezerwacje, języki. Widełki netto i brutto od ręki.",
                url, "website", ld, current="kalk") + body + FOOT


def render_audyt():
    url = f"{SITE}/{AUDYT_SLUG}/"
    faq = [
        {"q": "Czy audyt strony jest naprawdę darmowy?", "a": "Tak. Wynik i najważniejsze problemy widzisz od razu, bez zakładania konta. E-mail podajesz tylko, jeśli chcesz pełną listę poprawek i kopię raportu."},
        {"q": "Skąd biorą się wyniki?", "a": "Szybkość, wersję mobilną i SEO mierzy Google PageSpeed Insights — to samo narzędzie, którym Google ocenia strony. Wynik wizytówki Google liczę z Twoich odpowiedzi."},
        {"q": "Dlaczego wynik różni się przy kolejnym pomiarze?", "a": "Pomiar symuluje telefon na sieci komórkowej, więc zależy od chwilowego obciążenia serwera strony. Różnice o kilka punktów są normalne; duże problemy wychodzą za każdym razem."},
        {"q": "Czy da się poprawić obecną stronę zamiast robić nową?", "a": "Często tak — zdjęcia, kompresję, tytuły i opisy da się poprawić na obecnej stronie. Przy niskim wyniku i wielu problemach nowa strona zwykle wychodzi taniej niż łatanie. W raporcie piszę, co ma sens w Twoim przypadku."},
        {"q": "Co dostanę na e-mail?", "a": "Pełną listę problemów w kolejności, w jakiej warto je poprawiać, i — jeśli zaznaczysz — trzy darmowe warianty nowej strony w 2–3 dni. Bez newslettera."},
    ]
    faq_html, faq_ld = faq_block(faq)
    graph = [
        {"@type": "WebApplication", "@id": url + "#app", "name": "Darmowy audyt strony internetowej", "url": url, "inLanguage": "pl-PL",
         "applicationCategory": "BusinessApplication", "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "PLN"},
         "description": "Darmowy audyt strony firmy: szybkość na telefonie, wersja mobilna, SEO i wizytówka Google. Wynik w 60 sekund.",
         "publisher": {"@id": FIRMA_ID}, "provider": PROVIDER},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "ODNOVA°studio", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Darmowy audyt strony", "item": url}]},
        faq_ld,
    ]
    ld = ('<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False) + "</script>"
          '\n<link rel="preconnect" href="https://www.googleapis.com">\n<script src="/audyt.js?v=5" defer></script>')
    body = (USLUGI / "audyt.html").read_text(encoding="utf-8").replace("__FAQ__", faq_html + CTA)
    return head("Darmowy audyt strony internetowej w 60 sekund | ODNOVA Studio",
                "Sprawdź za darmo swoją stronę: szybkość na telefonie, wersja mobilna, SEO i wizytówka Google. Wynik od razu, plan poprawek na e-mail.",
                url, "website", ld, current="audyt") + body + FOOT


# ───────────────────────── Automatyzacje: /automatyzacje/ i /opinie-google/ ─────────────────────────
# Ceny klocków: _strony/automatyzacje.html, _strony/opinie-google.html, kalkulator (C.auto) i index.html (kafelek 05).
AUTO_FORM_JS = r"""<script>
(function(){
var f=document.getElementById('autoForm');if(!f)return;
f.addEventListener('submit',function(e){
  e.preventDefault();
  var b=f.branza,m=f.email,btn=f.querySelector('button'),note=f.querySelector('.note');
  if(!b.value.trim()){b.focus();b.reportValidity&&b.reportValidity();return}
  if(!m.value||!m.checkValidity()){m.focus();m.reportValidity&&m.reportValidity();return}
  var cele=[].map.call(f.querySelectorAll('input[name=cel]:checked'),function(i){return i.value});
  var msg='Branża / strona: '+b.value.trim()+'\nCo usprawnić: '+(cele.join(', ')||'nie zaznaczono')+'\nStrona formularza: '+location.pathname;
  var bt=btn.textContent;btn.disabled=true;btn.textContent='Wysyłam…';
  var ok=function(){f.classList.add('sent');btn.textContent='Wysłane ✓';note.textContent='Dziękuję! Odpiszę na '+m.value+' w ciągu 24 h.'};
  var fail=function(){btn.disabled=false;btn.textContent=bt;var mail='mailto:kontakt@odnovastudio.com?subject='+encodeURIComponent('Automatyzacje: '+b.value.trim())+'&body='+encodeURIComponent(msg);note.innerHTML='Nie udało się wysłać. <a href="'+mail+'">Napisz bezpośrednio</a> albo spróbuj ponownie.'};
  if(!window.ODNOVA){fail();return}
  ODNOVA.send({formularz:f.getAttribute('data-zrodlo'),subject:'Automatyzacje: '+b.value.trim()+(cele.length?' · '+cele.join(', '):''),from_name:'ODNOVA°studio: formularz automatyzacji',replyto:m.value,email:m.value,message:msg}).then(ok).catch(fail);
});
})();
</script>"""

AUTO_FAQ = [
    {"q": "Czy to legalne zbieranie opinii?", "a": "Tak. Proszę o opinie prawdziwych klientów i ich nie filtruję. Niska ocena trafia do Ciebie, żebyś mógł zareagować, ale klient zawsze może ją wystawić."},
    {"q": "Czy muszę zmieniać program do rezerwacji albo fakturowania?", "a": "Nie. Podłączam się do tego, czego już używasz, np. Booksy, ZnanyLekarz, Google Kalendarz albo program do faktur."},
    {"q": "Co, jeśli zrezygnuję?", "a": "Abonament wypowiadasz z miesiąca na miesiąc. Wyłączam automatyzację na koniec miesiąca, a dane oddaję Ci w Excelu."},
    {"q": "A RODO?", "a": "Dane klientów są przetwarzane na serwerach w UE, a ze mną podpisujesz umowę powierzenia przetwarzania danych."},
    {"q": "Czy muszę mieć nową stronę?", "a": "Nie. Każdą automatyzację można zamówić osobno, do obecnej strony albo nawet bez strony."},
]
OPINIE_FAQ = [
    {"q": "Ile kosztują opinie Google?", "a": "Opinii nie da się legalnie kupić. Płacisz za system, który prosi Twoich klientów o opinię: wdrożenie od 490 zł netto i abonament od 99 zł netto miesięcznie, bez rocznej umowy."},
    {"q": "Czy kupowanie opinii Google jest legalne?", "a": "Nie. Publikowanie fałszywych opinii wprowadza konsumentów w błąd. UOKiK karze za to firmy, a kara może sięgnąć 10% rocznego obrotu. Google usuwa takie opinie."},
    {"q": "Ile opinii mogę zebrać?", "a": "To zależy od liczby klientów i branży. Prośba wysyłana do każdego klienta po wizycie zwykle daje wyraźnie więcej opinii niż proszenie ustne przy kasie."},
    {"q": "Czy mogę zablokować negatywne opinie?", "a": "Nie i nie powinieneś próbować. Każdy klient dostaje ten sam link. Alert o niskiej ocenie pozwala szybko odpowiedzieć i wyjaśnić sprawę z klientem."},
    {"q": "Czy muszę mieć wizytówkę Google?", "a": "Tak, opinie trafiają do Profilu Firmy w Google. Jeśli go nie masz, zakładam go za 349 zł netto (w cenie każdej nowej strony)."},
]

def _offer(name, price, monthly=False, desc=None):
    spec = {"@type": "UnitPriceSpecification" if monthly else "PriceSpecification", "minPrice": price, "priceCurrency": "PLN", "valueAddedTaxIncluded": False}
    if monthly:
        spec["unitText"] = "miesiąc"
    o = {"@type": "Offer", "name": name, "price": str(price), "priceCurrency": "PLN", "priceSpecification": spec}
    if desc:
        o["description"] = desc
    return o

AUTO_PAGES = [
    {"slug": "automatyzacje", "src": "automatyzacje.html", "short": "Automatyzacje",
     "title": "Automatyzacja procesów w małej firmie | ODNOVA Studio",
     "desc": "Automatyzacje dla małych firm: opinie Google, zapytania w jednym miejscu, przypomnienia o wizytach, rezerwacje i asystent AI. Bez rocznej umowy.",
     "service": "Automatyzacja procesów biznesowych", "faq": AUTO_FAQ,
     "offers": [_offer("Opinie Google na autopilocie — wdrożenie", 490), _offer("Opinie Google na autopilocie — abonament", 99, True),
                _offer("Prosty CRM: żaden klient nie ucieka — wdrożenie", 690), _offer("Prosty CRM — abonament", 49, True),
                _offer("Przypomnienia SMS o wizytach — wdrożenie", 390), _offer("Przypomnienia SMS o wizytach — abonament", 79, True),
                _offer("Rezerwacje na stronie", 290), _offer("Asystent AI na stronie — wdrożenie", 590), _offer("Asystent AI na stronie — abonament", 59, True),
                _offer("Recepcja AI przez telefon (pilotaż) — wdrożenie", 1990), _offer("Recepcja AI przez telefon — abonament", 690, True)]},
    {"slug": "opinie-google", "src": "opinie-google.html", "short": "Opinie Google",
     "title": "Jak zdobyć opinie Google? Cena i legalny sposób",
     "desc": "Więcej opinii Google od prawdziwych klientów: automatyczne prośby SMS po wizycie, stojak QR/NFC, alert o niskiej ocenie. Od 99 zł/mies., bez umowy.",
     "service": "Pozyskiwanie opinii Google", "faq": OPINIE_FAQ, "parent": "automatyzacje",
     "offers": [_offer("Opinie Google na autopilocie — wdrożenie", 490), _offer("Opinie Google na autopilocie — abonament", 99, True, "do 200 SMS miesięcznie"),
                _offer("Stojak z kodem QR i NFC", 149)]},
]


def render_auto(p):
    url = f"{SITE}/{p['slug']}/"
    faq_html, faq_ld = faq_block(p["faq"])
    crumbs = [{"@type": "ListItem", "position": 1, "name": "ODNOVA°studio", "item": SITE + "/"}]
    if p.get("parent"):
        crumbs.append({"@type": "ListItem", "position": 2, "name": "Automatyzacje", "item": f"{SITE}/{p['parent']}/"})
    else:
        crumbs.append({"@type": "ListItem", "position": 2, "name": "Oferta", "item": SITE + "/#oferta"})
    crumbs.append({"@type": "ListItem", "position": 3, "name": p["short"], "item": url})
    graph = [
        {"@type": "Service", "@id": url + "#usluga", "name": p["short"], "serviceType": p["service"], "description": p["desc"], "url": url,
         "provider": PROVIDER, "inLanguage": "pl-PL", "areaServed": {"@type": "Country", "name": "Polska"}, "offers": p["offers"]},
        {"@type": "BreadcrumbList", "itemListElement": crumbs},
        faq_ld,
    ]
    ld = '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False) + "</script>"
    body = (USLUGI / p["src"]).read_text(encoding="utf-8").replace("__FAQ__", faq_html).replace("__FORMJS__", AUTO_FORM_JS)
    return head(p["title"], p["desc"], url, "website", ld, current="auto" if p["slug"] == "automatyzacje" else "") + body + FOOT


def check_miasto(p, html):
    """Strony miejskie: wymagaj city/city_loc i nie dopuść, by została inna nazwa miasta (np. Warszawa z szablonu)."""
    if not p.get("local") or p["slug"] == "strony-internetowe-warszawa":
        return
    brak = [k for k in ("city", "city_loc") if not p.get(k)]
    if brak:
        raise SystemExit(f"BŁĄD /{p['slug']}/: strona miejska bez pól {', '.join(brak)} we front matter")
    zle = [w for w in ("w Warszawie", '"name": "Warszawa"') if w in html]
    if zle:
        raise SystemExit(f"BŁĄD /{p['slug']}/: na stronie miasta {p['city']} zostało: {', '.join(zle)}")


def snapshot():
    """Treść wszystkich wygenerowanych stron, żeby po budowie wiedzieć, co się zmieniło."""
    files = list(ROOT.glob("*/index.html")) + list(BLOG.glob("*/index.html")) + [BLOG / "index.html"]
    return {f: f.read_bytes() for f in files if f.exists()}


def zglos_indexnow(before):
    """Zgłasza do IndexNow (Bing, Copilot, Yandex) tylko strony zmienione w tej budowie.
    Wyłączenie: python blog/_build.py --bez-indexnow"""
    if "--bez-indexnow" in sys.argv:
        return
    changed = [f for f, data in snapshot().items() if before.get(f) != data]
    urls = sorted(SITE + "/" + f.parent.relative_to(ROOT).as_posix() + "/" for f in changed)
    if not urls:
        print("IndexNow: brak zmienionych stron.")
        return
    import subprocess
    try:
        r = subprocess.run([sys.executable, "-X", "utf8", str(ROOT / "_firma" / "narzedzia" / "indexnow.py"), *urls],
                           capture_output=True, encoding="utf-8", errors="replace", timeout=60)
        if r.returncode == 0:
            print(f"IndexNow: zgłoszono {len(urls)} stron ({(r.stdout or '').strip()}).")
        else:
            print("UWAGA IndexNow nie zadziałał (strona zbudowana normalnie):", (r.stderr or r.stdout or "").strip()[-200:])
    except Exception as e:
        print("UWAGA IndexNow nie zadziałał (strona zbudowana normalnie):", e)


def render_quiz():
    url = f"{SITE}/{QUIZ_SLUG}/"
    ld = '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": [
        {"@type": "WebPage", "@id": url, "name": "Ile lat ma Twoja strona?", "url": url, "inLanguage": "pl-PL", "publisher": {"@id": FIRMA_ID}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "ODNOVA°studio", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Ile lat ma Twoja strona?", "item": url}]}]}, ensure_ascii=False) + "</script>"
    h = head("Ile lat ma Twoja strona? Quiz dla firm | ODNOVA Studio",
             "Osiem pytań i minuta: sprawdź, z którego roku jest strona Twojej firmy naprawdę i co poprawić najpierw. Bez e-maila.",
             url, "website", ld, current="")
    if not QUIZ_LIVE:
        h = h.replace('content="index, follow, max-image-preview:large"', 'content="noindex, nofollow"')
    return h + (USLUGI / "quiz.html").read_text(encoding="utf-8") + FOOT


def main():
    before = snapshot()
    _nav.inject(ROOT / "index.html", home=True)
    _nav.inject(ROOT / "klienci-z-google" / "index.html", current="oferta")
    _nav.inject(ROOT / "polityka-prywatnosci.html")
    posts = load_posts()
    live = {p["slug"] for p in posts}
    for p in posts:
        out = BLOG / p["slug"] / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(render_post(p, posts), encoding="utf-8")
        print(f"✓ /blog/{p['slug']}/  ({p['words']} słów)")
    (BLOG / "index.html").write_text(render_index(posts), encoding="utf-8")
    (BLOG / "feed.xml").write_text(render_feed(posts), encoding="utf-8")
    uslugi = load_uslugi()
    for p in uslugi:
        out = ROOT / p["slug"] / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        html = render_usluga(p, uslugi, posts)
        check_miasto(p, html)
        out.write_text(html, encoding="utf-8")
        print(f"✓ /{p['slug']}/  (usługa)")
    out = ROOT / KALK_SLUG / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(render_kalkulator(posts), encoding="utf-8")
    print(f"✓ /{KALK_SLUG}/  (kalkulator)")
    out = ROOT / AUDYT_SLUG / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(render_audyt(), encoding="utf-8")
    print(f"✓ /{AUDYT_SLUG}/  (audyt)")
    out = ROOT / QUIZ_SLUG / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(render_quiz(), encoding="utf-8")
    print(f"✓ /{QUIZ_SLUG}/  (quiz)")
    for p in AUTO_PAGES:
        out = ROOT / p["slug"] / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(render_auto(p), encoding="utf-8")
        print(f"✓ /{p['slug']}/  (automatyzacje)")
    update_sitemap(posts, [p["slug"] for p in uslugi] + [KALK_SLUG, AUDYT_SLUG] + ([QUIZ_SLUG] if QUIZ_LIVE else []) + [p["slug"] for p in AUTO_PAGES])
    stale = [d.name for d in BLOG.iterdir() if d.is_dir() and not d.name.startswith("_") and d.name not in live]
    if stale:
        print("UWAGA: foldery bez źródła (usunąć ręcznie):", ", ".join(stale))
    print(f"Gotowe: {len(posts)} wpisów, sitemap i RSS zaktualizowane.")
    zglos_indexnow(before)


if __name__ == "__main__":
    main()
