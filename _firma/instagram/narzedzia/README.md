# Narzędzia Instagram ODNOVA (bez płatnych kredytów)

Uruchamiaj z tego folderu (`cd _firma/instagram/narzedzia`), wymaga Playwright (Chromium) i ffmpeg.

- **Rolka metamorfozy:** `node rec.js <nazwa> '<url dema>' <scenariusz.js>` → `<nazwa>.mp4` (1080×1920, ok. 20 s; przytnij `ffmpeg -t 20 -c copy`).
  Scenariusz: `module.exports=require('./s_gen')('hook 1. ekranu','napis przy przewijaniu','hasło planszy końcowej');`
  Dema z przyciskiem „Zobacz metamorfozę”: `Demo Autoserwis.dc.html`, `Demo Budmax.dc.html`, `Demo Pensjonat.dc.html` (fikcyjne marki).
  Dla zwykłej strony (bez przycisku) napisz własny scenariusz bez `getByText('Zobacz metamorfozę')`.
- **Karuzela:** dopisz zestaw do obiektu `K` w `karuzela.html` (slajdy: c = ''|light|vio, k = nadtytuł, h1/h2, t, tbl, ul, src, end), dodaj go w `shot.js` i uruchom `node shot.js` → `kar-<zestaw>/01.jpg…` (1080×1350).
- Sprawdź klatki/slajdy wzrokiem przed wrzuceniem. CTA zawsze „AUDYT”. Bez nazw leadów, liczby tylko ze źródłem.
- Gotowe pliki kopiuj do `ig/RRRR-MM/` (publiczne, potrzebne Windsorowi jako URL) i dopisz pozycję w `../KOLEJKA.md`.
