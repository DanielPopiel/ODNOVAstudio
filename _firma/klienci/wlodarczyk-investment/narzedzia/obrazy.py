# uruchamiać z katalogu repo ODNOVAstudio
from PIL import Image, ImageEnhance
import os
src = '_firma/klienci/wlodarczyk-investment/pobrane/'
out = [f'p/wlodarczyk-investment-w{i}/img/' for i in (1, 2, 3)]
for o in out:
    os.makedirs(o, exist_ok=True)
L = Image.open(src + 'logo.png').convert('RGBA'); L = L.crop(L.getbbox())
S = Image.open(src + 'small-logo.png').convert('RGBA'); S = S.crop(S.getbbox())
L.thumbnail((900, 900)); S.thumbnail((400, 400))
print(L.size, S.size)
for nm, f in [('szymon', 'ag-szymon.png'), ('adam', 'ag-adam.jpg'), ('franek', 'ag-franek.jpg')]:
    im = Image.open(src + f).convert('RGB'); w, h = im.size
    ch = min(int(w * 5 / 4), h)
    im = im.crop((0, 0, w, ch)).resize((900, int(900 * ch / w)), Image.LANCZOS)
    im = ImageEnhance.Contrast(im).enhance(1.04)
    for o in out:
        im.save(o + f'{nm}.webp', quality=80)
for o in out:
    L.save(o + 'logo.png', optimize=True); S.save(o + 'znak.png', optimize=True)
