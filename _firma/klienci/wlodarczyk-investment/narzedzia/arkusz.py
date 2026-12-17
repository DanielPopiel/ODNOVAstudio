# python arkusz.py w2 — składa kadry hero w jeden podgląd
import sys
from PIL import Image
v = sys.argv[1]
d = '/home/jarvis/odnova-makiety/ODNOVAstudio/_firma/klienci/wlodarczyk-investment/zrzuty/'
ims = [Image.open(d + f'{v}-hero-{i}.png').resize((720, 450)) for i in range(5)]
c = Image.new('RGB', (1440, 1350), 'white')
for i, im in enumerate(ims):
    c.paste(im, ((i % 2) * 720, (i // 2) * 450))
m = Image.open(d + f'{v}-m-hero-b.png'); m = m.resize((int(m.width * 450 / m.height), 450))
c.paste(m, (760, 900))
c.save(d + f'{v}-hero-sheet.jpg')
