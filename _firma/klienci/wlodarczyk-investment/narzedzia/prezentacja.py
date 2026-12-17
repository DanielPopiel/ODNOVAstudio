# miniatury, og.jpg i kody QR do prezentacji
import os, segno
from PIL import Image
R = '/home/jarvis/odnova-makiety/ODNOVAstudio/'
Z = R + '_firma/klienci/wlodarczyk-investment/zrzuty/'
P = R + 'p/wlodarczyk-investment-prezentacja/img/'
os.makedirs(P, exist_ok=True)
for v, frame, dark in [('w1', 4, '#0c0e12'), ('w2', 4, '#1d2836')]:
    im = Image.open(Z + f'{v}-hero-{frame}.png').convert('RGB')
    im.resize((960, 600), Image.LANCZOS).save(P + f'{v}.webp', quality=82)
    w, h = im.size; t = int(w * 630 / 1200)
    im.crop((0, 0, w, t)).resize((1200, 630), Image.LANCZOS).save(R + f'p/wlodarczyk-investment-{v}/og.jpg', quality=84)
    url = f'https://www.odnovastudio.com/p/wlodarczyk-investment-{v}/'
    segno.make(url, error='h').save(P + f'qr-{v}.png', scale=10, border=2, dark=dark, light='#ffffff')
print('ok')
