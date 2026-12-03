#!/usr/bin/env python3
"""Silnik doboru wysyłki ODNOVA (zimne maile).

Co kilka dni: bierze wyniki grup (branża × region × szablon), liczy, które grupy
naprawdę dają odpowiedzi, i dzieli dzienny limit maili między grupy.

Metoda: Thompson sampling na rozkładzie Beta z „ostrożnym” startem
(grupa bez danych zaczyna od średniej całej kampanii, liczonej jak ~PRIOR_N maili),
więc 1 odpowiedź na 10 maili nie robi z grupy hitu.

Bezpieczniki:
  - EKSPLORACJA: min. 20% wysyłki idzie na testy (grupy z małą liczbą danych),
  - MAX_ZMIANA: udział grupy zmienia się najwyżej o ±20% (względnie) na cykl,
  - STOP: grupa z odbiciami > 5% albo spamem > 0,3% dostaje 0 i trafia do raportu.

Wejście: CSV z kolumnami
  grupa, wyslane, odpowiedzi, pozytywne, klienci, odbicia, spam
  (`grupa` np. "biuro rachunkowe|mazowieckie|dlugi"); wartości za ostatnie ~60 dni.
Opcjonalnie: poprzedni plan (JSON) do ograniczenia skoku zmian.

Wyjście: plan.json (ile maili dziennie na grupę) + raport.md (po polsku, krótko).
Bez danych osobowych: silnik widzi tylko liczby na grupę.
"""
import argparse
import csv
import json
import random
from datetime import date

PRIOR_N = 60          # ile „maili” wart jest start ze średniej kampanii
WAGA_POZYTYWNE = 3.0  # pozytywna odpowiedź (prośba o makietę) liczy się jak 3 zwykłe
WAGA_KLIENT = 10.0
EKSPLORACJA = 0.20
MALO_DANYCH = 150     # poniżej tylu maili grupa jest „testowa”
MAX_ZMIANA = 0.20
MAX_ODBICIA = 0.05
MAX_SPAM = 0.003
LOSOWANIA = 4000
PUNKTY_TOP = (0.5, 0.3, 0.2)  # w każdym losowaniu punkty dostają 3 najlepsze grupy


def wczytaj(sciezka):
    grupy = []
    with open(sciezka, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            g = {k: (r[k] if k == "grupa" else float(r.get(k) or 0)) for k in
                 ("grupa", "wyslane", "odpowiedzi", "pozytywne", "klienci", "odbicia", "spam")}
            grupy.append(g)
    return grupy


def sukcesy(g):
    """Ważona liczba „dobrych” wyników (ograniczona do liczby maili)."""
    zwykle = max(g["odpowiedzi"] - g["pozytywne"], 0)
    s = zwykle + WAGA_POZYTYWNE * g["pozytywne"] + WAGA_KLIENT * g["klienci"]
    return min(s, g["wyslane"])


def zablokowana(g):
    w = g["wyslane"] or 1
    if g["odbicia"] / w > MAX_ODBICIA:
        return "odbicia %.1f%%" % (100 * g["odbicia"] / w)
    if g["spam"] / w > MAX_SPAM:
        return "spam %.2f%%" % (100 * g["spam"] / w)
    return None


def udzialy_thompson(grupy, rng):
    wys = sum(g["wyslane"] for g in grupy) or 1
    srednia = sum(sukcesy(g) for g in grupy) / wys
    a0, b0 = max(srednia * PRIOR_N, 0.5), max((1 - srednia) * PRIOR_N, 0.5)
    wygrane = {g["grupa"]: 0 for g in grupy}
    for _ in range(LOSOWANIA):
        ranking = sorted(grupy, key=lambda g: rng.betavariate(
            a0 + sukcesy(g), b0 + g["wyslane"] - sukcesy(g)), reverse=True)
        for g, waga in zip(ranking, PUNKTY_TOP):
            wygrane[g["grupa"]] += waga
    return {k: v / LOSOWANIA for k, v in wygrane.items()}, srednia


def plan(grupy, limit, poprzedni=None, seed=None):
    rng = random.Random(seed)
    stop = {g["grupa"]: zablokowana(g) for g in grupy}
    aktywne = [g for g in grupy if not stop[g["grupa"]]]
    if not aktywne:
        return {}, stop, 0.0
    exploit, srednia = udzialy_thompson(aktywne, rng)

    testowe = [g for g in aktywne if g["wyslane"] < MALO_DANYCH] or aktywne
    udzial = {g["grupa"]: (1 - EKSPLORACJA) * exploit[g["grupa"]] for g in aktywne}
    for g in testowe:
        udzial[g["grupa"]] += EKSPLORACJA / len(testowe)

    if poprzedni:
        suma_pop = sum(poprzedni.values()) or 1
        for k in udzial:
            if k in poprzedni:
                p = poprzedni[k] / suma_pop
                udzial[k] = min(max(udzial[k], p * (1 - MAX_ZMIANA)), p * (1 + MAX_ZMIANA)) if p else udzial[k]
        s = sum(udzial.values()) or 1
        udzial = {k: v / s for k, v in udzial.items()}

    # zaokrąglenie do całych maili, suma = limit
    surowe = {k: v * limit for k, v in udzial.items()}
    maile = {k: int(v) for k, v in surowe.items()}
    reszta = limit - sum(maile.values())
    for k in sorted(surowe, key=lambda k: surowe[k] - maile[k], reverse=True)[:reszta]:
        maile[k] += 1
    return {k: v for k, v in maile.items() if v > 0}, stop, srednia


def raport(grupy, maile, stop, srednia, limit):
    po = {g["grupa"]: g for g in grupy}
    w = ["# Plan wysyłki ODNOVA – %s" % date.today().isoformat(), "",
         "Limit: **%d maili/dzień**. Średni wynik kampanii: **%.1f%%** (ważone odpowiedzi)." % (limit, 100 * srednia), "",
         "| grupa | maili/dzień | wysłane | odpowiedzi | pozytywne | % odp. |", "|---|---:|---:|---:|---:|---:|"]
    for k, n in sorted(maile.items(), key=lambda x: -x[1]):
        g = po[k]
        w.append("| %s | %d | %d | %d | %d | %.1f%% |" % (
            k, n, g["wyslane"], g["odpowiedzi"], g["pozytywne"], 100 * g["odpowiedzi"] / (g["wyslane"] or 1)))
    zatrz = [(k, v) for k, v in stop.items() if v]
    if zatrz:
        w += ["", "**Wstrzymane:** " + "; ".join("%s (%s)" % kv for kv in zatrz)]
    return "\n".join(w) + "\n"


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("grupy_csv")
    ap.add_argument("--limit", type=int, default=80)
    ap.add_argument("--poprzedni", help="poprzedni plan.json")
    ap.add_argument("--wyjscie", default=".")
    ap.add_argument("--seed", type=int)
    a = ap.parse_args()
    grupy = wczytaj(a.grupy_csv)
    pop = json.load(open(a.poprzedni, encoding="utf-8"))["maile"] if a.poprzedni else None
    maile, stop, srednia = plan(grupy, a.limit, pop, a.seed)
    with open("%s/plan.json" % a.wyjscie, "w", encoding="utf-8") as f:
        json.dump({"data": date.today().isoformat(), "limit": a.limit, "maile": maile,
                   "wstrzymane": {k: v for k, v in stop.items() if v}}, f, ensure_ascii=False, indent=1)
    with open("%s/raport.md" % a.wyjscie, "w", encoding="utf-8") as f:
        f.write(raport(grupy, maile, stop, srednia, a.limit))
    print(raport(grupy, maile, stop, srednia, a.limit))


if __name__ == "__main__":
    main()
