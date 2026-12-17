# Arkusz zrzutów: python -I narzedzia/arkusz.py w1 d 4 640
import sys, glob
from PIL import Image, ImageDraw
v, tag, cols, tw = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
fs = sorted(glob.glob(f'zrzuty/{v}-{tag}-*.png'))
ims = [Image.open(f).convert('RGB') for f in fs]
th = int(ims[0].height * tw / ims[0].width)
rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (cols * tw + (cols + 1) * 10, rows * (th + 30) + 10), (30, 30, 30))
d = ImageDraw.Draw(S)
for i, (f, im) in enumerate(zip(fs, ims)):
    x, y = 10 + (i % cols) * (tw + 10), 10 + (i // cols) * (th + 30)
    S.paste(im.resize((tw, th), Image.LANCZOS), (x, y + 20)); d.text((x, y + 4), f.split('-')[-1][:-4] + '%', fill=(230, 230, 230))
S.save(f'zrzuty/arkusz-{v}-{tag}.jpg', quality=86); print(S.size)
