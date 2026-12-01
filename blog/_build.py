#!/usr/bin/env python3
"""Generator bloga ODNOVA°studio.

Wpisy: blog/_posty/*.md (front matter YAML + Markdown).
Wynik: blog/<slug>/index.html, blog/index.html, blog/feed.xml, wpisy w /sitemap.xml.
Uruchom z katalogu głównego repo:  python3 blog/_build.py
Katalogi z "_" są ignorowane przez GitHub Pages (Jekyll), więc źródła nie wychodzą do sieci.
"""
import html, json, re, sys, datetime as dt
from pathlib import Path
import markdown, yaml

ROOT = Path(__file__).resolve().parent.parent
BLOG = ROOT / "blog"
SRC = BLOG / "_posty"
SITE = "https://www.odnovastudio.com"
AUTHOR = {"@type": "Person", "name": "Daniel Popiel", "url": SITE + "/#omnie"}
ORG = {"@type": "Organization", "name": "ODNOVAstudio", "url": SITE + "/",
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

LOGO = ('<svg width="26" height="28" viewBox="0 0 76 84" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="1" x2="1" y2="0">'
        '<stop offset="0" stop-color="#7c5cff"/><stop offset=".5" stop-color="#3f9fd8"/><stop offset="1" stop-color="#00e5b0"/></linearGradient></defs>'
        '<path d="M38 4 L72 23 L72 61 L38 80 L4 61 L4 23 Z" fill="none" stroke="#D9D9D2" stroke-width="6" stroke-linejoin="round"/>'
        '<path d="M38 4 L72 23 L72 61 L38 80" fill="none" stroke="url(#lg)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
        '<circle cx="38" cy="42" r="7" fill="url(#lg)"/></svg><span>ODNOVA<span class="sfx">°studio</span></span>')


def pl_date(d):
    return f"{d.day} {MIESIACE[d.month-1]} {d.year}"


def esc(s):
    return html.escape(str(s), quote=True)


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
        meta["html"] = md.convert(m.group(2))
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


def head(title, desc, url, og_type="website", extra=""):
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
<link rel="stylesheet" href="/blog/blog.css">
{extra}
</head>
<body>
<a class="skip" href="#tresc">Przejdź do treści</a>
<header class="top"><div class="wrap">
<a class="logo" href="/" aria-label="ODNOVA studio — strona główna">{LOGO}</a>
<nav class="nav" aria-label="Menu"><a href="/#realizacje">Realizacje</a><a href="/#oferta">Oferta</a><a href="/blog/" aria-current="page">Blog</a></nav>
<a class="btn" href="/#zamow">Zamów darmową makietę</a>
</div></header>
"""


FOOT = f"""<footer><div class="wrap">
<p class="big">Pokaż mi swoją stronę. <span class="hl">Resztę zobaczysz za&nbsp;3&nbsp;dni.</span></p>
<p class="fl"><a href="mailto:kontakt@odnovastudio.com">kontakt@odnovastudio.com</a> · <a href="{WA}" target="_blank" rel="noopener">WhatsApp: +48 503 511 148</a> · <a href="/blog/">Blog</a> · <a href="/polityka-prywatnosci.html">Polityka prywatności</a></p>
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
{p['html']}
</article>
{faq_html}
{CTA}
{rel_html}
</div>
</main>
"""
    return head(f"{p.get('seo_title', p['title'])} | ODNOVA°studio", p["description"], url, "article", ld) + body + FOOT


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
    return head("Blog o stronach internetowych, SEO i marketingu dla firm | ODNOVA°studio",
                "Poradniki dla firm: ile kosztuje strona, jak wypozycjonować firmę w Google, wizytówka Google, marketing i automatyzacje. Konkretnie, z liczbami.",
                url, "website", ld) + body + FOOT


def render_feed(posts):
    items = "".join(f"""<item><title>{esc(p['title'])}</title><link>{SITE}/blog/{p['slug']}/</link><guid>{SITE}/blog/{p['slug']}/</guid>
<pubDate>{dt.datetime.combine(p['date'], dt.time(7, 30)).strftime('%a, %d %b %Y %H:%M:%S +0100')}</pubDate><description>{esc(p['description'])}</description></item>""" for p in posts)
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Blog ODNOVA°studio</title><link>{SITE}/blog/</link>
<description>Strony internetowe, Google i marketing dla firm</description><language>pl</language>{items}</channel></rss>
"""


def update_sitemap(posts):
    sm = ROOT / "sitemap.xml"
    xml = sm.read_text(encoding="utf-8")
    xml = re.sub(r"\s*<url><loc>[^<]*/blog/[^<]*</loc>.*?</url>", "", xml)
    newest = max((p["updated"] for p in posts), default=dt.date.today())
    entries = f"\n  <url><loc>{SITE}/blog/</loc><lastmod>{newest.isoformat()}</lastmod></url>"
    entries += "".join(f"\n  <url><loc>{SITE}/blog/{p['slug']}/</loc><lastmod>{p['updated'].isoformat()}</lastmod></url>" for p in posts)
    xml = xml.replace("\n</urlset>", entries + "\n</urlset>")
    sm.write_text(xml, encoding="utf-8")


def main():
    posts = load_posts()
    live = {p["slug"] for p in posts}
    for p in posts:
        out = BLOG / p["slug"] / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(render_post(p, posts), encoding="utf-8")
        print(f"✓ /blog/{p['slug']}/  ({p['words']} słów)")
    (BLOG / "index.html").write_text(render_index(posts), encoding="utf-8")
    (BLOG / "feed.xml").write_text(render_feed(posts), encoding="utf-8")
    update_sitemap(posts)
    stale = [d.name for d in BLOG.iterdir() if d.is_dir() and not d.name.startswith("_") and d.name not in live]
    if stale:
        print("UWAGA: foldery bez źródła (usunąć ręcznie):", ", ".join(stale))
    print(f"Gotowe: {len(posts)} wpisów, sitemap i RSS zaktualizowane.")


if __name__ == "__main__":
    main()
