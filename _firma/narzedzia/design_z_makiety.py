#!/usr/bin/env python3
"""Szkic DESIGN.md z gotowej makiety (kroje, kolory, zmienne CSS).

Użycie:
    python _firma/narzedzia/design_z_makiety.py p/mokabud-w1 [p/mokabud-w2 ...] > _firma/klienci/mokabud/DESIGN.md

Skrypt tylko zbiera fakty z plików. Sekcje „Dlaczego”, „Odrzucone” i
„Uwagi Daniela” uzupełnia Claude po rundzie poprawek.
"""
import re
import sys
from collections import Counter
from pathlib import Path

GENERIC = {"serif", "sans-serif", "monospace", "system-ui", "inherit", "cursive",
           "-apple-system", "segoe ui", "ui-sans-serif", "ui-serif", "ui-monospace"}


def read_sources(folder: Path) -> str:
    parts = []
    for p in sorted(folder.rglob("*")):
        if p.suffix.lower() in {".html", ".css"} and p.stat().st_size < 3_000_000:
            parts.append(p.read_text(encoding="utf-8", errors="ignore"))
    return "\n".join(parts)


def ok_font(name: str) -> bool:
    return bool(re.fullmatch(r"[A-Za-z][A-Za-z0-9 ]{1,38}", name)) and name.lower() not in GENERIC


def fonts(text: str) -> Counter:
    c = Counter()
    for m in re.finditer(r"font-family\s*:\s*([^;}\"]+)", text):
        first = m.group(1).split(",")[0].strip().strip("'\"")
        if ok_font(first):
            c[first] += 1
    for m in re.finditer(r"family=([^&\"')]+)", text):
        for fam in m.group(1).split("|"):
            name = fam.split(":")[0].replace("+", " ")
            if ok_font(name):
                c[name] += 1
    for m in re.finditer(r"--(?!wp)[\w-]*(?:font|family)(?![\w-]*size)[\w-]*\s*:\s*([^;}]+)", text):
        first = m.group(1).split(",")[0].strip().strip("'\"")
        if ok_font(first):
            c[first] += 1
    return c


def colors(text: str) -> Counter:
    c = Counter()
    for m in re.finditer(r"#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b", text):
        h = m.group(1).upper()
        if len(h) == 3:
            h = "".join(ch * 2 for ch in h)
        c["#" + h] += 1
    return c


def variables(text: str) -> dict:
    out = {}
    for m in re.finditer(r"(--[\w-]+)\s*:\s*([^;}{]{1,80});", text):
        name, val = m.group(1), m.group(2).strip()
        if name.startswith("--wp"):
            continue
        if name not in out and ("#" in val or "rgb" in val or "font" in name or "ease" in val):
            out[name] = val
    return out


def section(folder: Path) -> str:
    text = read_sources(folder)
    lines = [f"## {folder.name}", ""]
    f = [name for name, _ in fonts(text).most_common(4)]
    lines.append("- Kroje: " + (", ".join(f) if f else "nie znaleziono"))
    col = [h for h, _ in colors(text).most_common(8)]
    lines.append("- Najczęstsze kolory: " + (" ".join(col) if col else "nie znaleziono"))
    v = variables(text)
    if v:
        lines.append("- Zmienne CSS:")
        for k, val in list(v.items())[:14]:
            lines.append(f"  - `{k}: {val}`")
    sections = re.findall(r"<section[^>]*(?:id|class)=\"([^\"]+)\"", text)
    if sections:
        lines.append("- Kolejność sekcji: " + " → ".join(dict.fromkeys(s.split()[0] for s in sections)))
    lines.append("")
    return "\n".join(lines)


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    slug = Path(sys.argv[1]).name.split("-w")[0]
    print(f"# DESIGN.md: {slug}\n")
    print("> Szkic wygenerowany skryptem `design_z_makiety.py`. Uzupełnij sekcje z `_SZABLON.md`.\n")
    for arg in sys.argv[1:]:
        folder = Path(arg)
        if folder.is_dir():
            print(section(folder))


if __name__ == "__main__":
    main()
