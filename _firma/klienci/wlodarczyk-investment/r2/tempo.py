# Tabela tempa przewijania (wolniej na spokojnych klatkach). Uruchamiać z r2: python -I narzedzia/tempo.py w1
import sys, json, numpy as np
from PIL import Image
v = sys.argv[1]
import glob
fs = sorted(glob.glob(f'{v}/seq/s/*.webp'))
a = [np.asarray(Image.open(f).convert('L').resize((160, 90)), float) for f in fs]
d = np.array([np.abs(a[i + 1] - a[i]).mean() for i in range(len(a) - 1)])
k = float(sys.argv[2]) if len(sys.argv) > 2 else 1.5
w = 1 / (1 + d / d.mean()) ** k
w = np.clip(w, w.max() * 0.12, None)
C = np.concatenate([[0.0], np.cumsum(w)]); C = C / C[-1]
json.dump([round(x, 4) for x in C], open(f'{v}/seq/tempo.json', 'w'))
print(v, len(C), 'klatek')
