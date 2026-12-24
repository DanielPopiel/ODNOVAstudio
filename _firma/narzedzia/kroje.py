#!/usr/bin/env python3
"""Blokada powtarzania krojów w makietach. Uruchamiać z katalogu repo.

  python _firma/narzedzia/kroje.py p/<slug>-w1 p/<slug>-w2   sprawdza nowe makiety (kod 1 = nie publikować)
  python _firma/narzedzia/kroje.py --spis                    odświeża tabelę w _firma/KROJE.md

Krój przechodzi tylko wtedy, gdy nie używa go żaden inny klient i nie ma go na czarnej liście w KROJE.md.
Wymaga pełnych plików p/*/ (przy rzadkim klonie: git sparse-checkout set --no-cone '/p/*/index.html' '/p/**/*.css' '/_firma/').
"""
import collections, glob, os, re, sys

MD = '_firma/KROJE.md'

def kroje(folder):
    k = set()
    for f in glob.glob(f'{folder}/**/*.html', recursive=True) + glob.glob(f'{folder}/**/*.css', recursive=True):
        t = re.sub(r'base64,[A-Za-z0-9+/=]+', '', open(f, encoding='utf8', errors='ignore').read())
        k |= {x.replace('+', ' ').replace('%20', ' ').strip() for x in re.findall(r'family=([A-Za-z0-9+%]+)', t)}
        k |= {x.strip() for x in re.findall(r'@font-face\s*{[^}]*?font-family:\s*["\']?([^;"\'}]+)', t)}
    return k

def klient(slug):
    slug = slug.replace('\\', '/')  # Windows podaje ścieżki z \
    return re.sub(r'-(w\d+.*|audyt.*|prezentacja.*|nowe|hero-.*|strona|r\d+|ig)$', '', os.path.basename(slug.rstrip('/')))

def spis():
    s = collections.defaultdict(set)
    for d in glob.glob('p/*/'):
        for k in kroje(d.rstrip('/')):
            s[k].add(klient(d))
    return s

def czarna():
    t = open(MD, encoding='utf8').read()
    return {x.strip().lower() for x in re.search(r'<!--CZARNA-->(.*?)<!--/CZARNA-->', t, re.S)[1].replace('\n', ',').split(',') if x.strip()}

if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')  # konsola Windows nie zna polskich liter
    s = spis()
    if '--spis' in sys.argv:
        t = open(MD, encoding='utf8').read()
        w = sorted(s.items(), key=lambda x: (-len(x[1]), x[0]))
        tab = '| Krój | Klientów |\n|---|---|\n' + '\n'.join(f'| {k} | {len(v)} |' for k, v in w)
        t = re.sub(r'<!--SPIS-->.*?<!--/SPIS-->', lambda _: f'<!--SPIS-->\n{tab}\n<!--/SPIS-->', t, flags=re.S)
        open(MD, 'w', encoding='utf8').write(t); print(len(s), 'krojów w spisie'); sys.exit()
    zle, cz = 0, czarna()
    if not sys.argv[1:]: sys.exit(__doc__)
    for d in sys.argv[1:]:
        kk = kroje(d)
        if not kk: print(f'BŁĄD {d}: nie znalazłem krojów (zły folder?)'); zle = 1
        for k in sorted(kk):
            inni = s.get(k, set()) - {klient(d)}
            if k.lower() in cz: print(f'ZAKAZ {d}: {k} jest na czarnej liście'); zle = 1
            elif inni: print(f'POWTÓRKA {d}: {k} ma już {len(inni)} klient(ów): {", ".join(sorted(inni)[:5])}'); zle = 1
            else: print(f'ok    {d}: {k}')
    sys.exit(zle)
