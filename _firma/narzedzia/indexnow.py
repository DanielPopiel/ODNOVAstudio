"""Zgłasza adresy do IndexNow (Bing, Yandex, Seznam...). Użycie: python _firma/narzedzia/indexnow.py <url> [url...]
Bez argumentów: wszystkie adresy z sitemap.xml."""
import json, re, sys, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
KEY = next(p.stem for p in ROOT.glob("*.txt") if re.fullmatch(r"[0-9a-f]{32}", p.stem))
HOST = "www.odnovastudio.com"
urls = sys.argv[1:] or re.findall(r"<loc>([^<]+)</loc>", (ROOT / "sitemap.xml").read_text(encoding="utf-8"))
body = json.dumps({"host": HOST, "key": KEY, "keyLocation": f"https://{HOST}/{KEY}.txt", "urlList": urls}).encode()
req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, headers={"Content-Type": "application/json; charset=utf-8"})
with urllib.request.urlopen(req) as r:
    print(r.status, len(urls), "adresów")
