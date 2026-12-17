# zapisuje szkic maila do /home/jarvis/odnova-makiety/szkice/wlodarczyk-investment.json
import json
akapity = [
    "Dzień dobry,",
    "dziękuję za zgłoszenie przez formularz na odnovastudio.com. Zgodnie z prośbą przygotowałem propozycje nowej strony dla wlodarczyk-investment.pl. Zamiast trzech szybkich szkiców zrobiłem dwie dopracowane wersje, które naprawdę się od siebie różnią. To nie są szablony, tylko klikalne strony zbudowane na Państwa ofertach, usługach, zespole i logo z kluczem. Najlepiej otworzyć je na komputerze i na telefonie.",
    ("W1 „Klucz”", "ciemna, elegancka wersja w złocie z Państwa logo. Przy przewijaniu klucz wjeżdża w drzwi, przekręca się, a drzwi otwierają się na mieszkanie z Żwakowa. Hasło „Od marzeń do kluczy” pokazane, a nie tylko napisane:", "W1", True),
    ("W2 „Rzut”", "jasna wersja, która opowiada o tym, jak przygotowują Państwo ofertę. Rzut mieszkania podnosi się w model 3D, tak jak przy skanie LiDAR, i wypełnia światłem, a potem przechodzi przez home staging, zdjęcia, drona i wykończenia:", "W2", False),
    ("Obie wersje w jednym miejscu, z kodami QR do otwarcia na telefonie:", None, "PREZENTACJA", False),
    "W obu wersjach oferty mają numer, metraż i cenę od razu na widoku, każdy agent ma swój numer do kliknięcia, a bezpłatna wycena jest pod ręką z każdego miejsca strony. Strony są napisane pod lepsze pozycjonowanie w Google, żeby przyciągały więcej klientów z Tychów, Katowic i okolic: teksty odpowiadają na to, czego ludzie szukają (sprzedaż mieszkania w Tychach, biuro nieruchomości Tychy, rynek pierwotny bez prowizji, home staging), a Google od razu widzi usługi, adres biura i godziny otwarcia.",
    "Jeśli któraś wersja spodoba się Państwu bardziej, dopracuję ją według Państwa uwag w ramach tej samej, bezpłatnej propozycji; mogę też dorobić trzecią wersję w innym kierunku. Wykonanie i uruchomienie strony kosztuje zwykle 1800–2500 zł netto, zależnie od zakresu. Płatność to zaliczka po akceptacji wybranej wersji, a reszta po uruchomieniu strony.",
    "Wersje są dostępne online od dziś, 17 grudnia. Następny krok: wystarczy krótka odpowiedź, która wersja jest bliższa, a w ciągu kilku dni przygotuję ją do akceptacji.",
]
tekst, html = [], []
for a in akapity:
    if isinstance(a, str):
        tekst.append(a); html.append(f"<p>{a}</p>"); continue
    nazwa, opis, znacznik, grafika = a
    if opis:
        tekst.append(f"{nazwa} – {opis}\n{{{{{znacznik}}}}}")
        h = f"<p><b>{nazwa}</b> – {opis}<br><a href=\"{{{{{znacznik}}}}}\">{{{{{znacznik}}}}}</a></p>"
    else:
        tekst.append(f"{nazwa}\n{{{{{znacznik}}}}}")
        h = f"<p>{nazwa}<br><a href=\"{{{{{znacznik}}}}}\">{{{{{znacznik}}}}}</a></p>"
    if grafika:
        h += "{{GRAFIKA}}"
    html.append(h)
d = {
    "temat": "Propozycje nowej strony dla Włodarczyk Investment",
    "tekst": "\n\n".join(tekst),
    "html": "".join(html),
    "wizka": {"tytul": "Podgląd nowej|strony Włodarczyk Investment", "pod": "Na komputerze i na telefonie.|Włodarczyk Investment · Tychy",
              "tlo": "#0c0e12", "tekst": "#ece8df", "akcent": "#caa35a", "font_head": "Marcellus", "font_body": "Hanken Grotesk",
              "logo": "/home/jarvis/odnova-makiety/ODNOVAstudio/p/wlodarczyk-investment-w1/img/logo.png"},
    "etap_klienta": "Przygotowano 2 warianty nowej strony (W1 „Klucz”, W2 „Rzut”) z prezentacją i kodami QR.",
}
json.dump(d, open('/home/jarvis/odnova-makiety/szkice/wlodarczyk-investment.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(d["tekst"])
