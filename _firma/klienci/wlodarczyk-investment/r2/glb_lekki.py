# Odchudza GLB z Meshy: tekstury -> JPEG o zadanym boku. Uruchamiać z katalogu r2:
#   python -I narzedzia/glb_lekki.py zrodla/klucz.glb w1/img/klucz.glb 1024
import sys, json, struct, io
from PIL import Image
src, dst, side = sys.argv[1], sys.argv[2], int(sys.argv[3])
d = open(src, 'rb').read()
jl = struct.unpack('<I', d[12:16])[0]
j = json.loads(d[20:20 + jl])
bo = 20 + jl
bl = struct.unpack('<I', d[bo:bo + 4])[0]
binb = d[bo + 8:bo + 8 + bl]
views = j['bufferViews']
chunks = []
for i, v in enumerate(views):
    chunks.append(binb[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']])
for im in j['images']:
    bv = im['bufferView']
    img = Image.open(io.BytesIO(chunks[bv])).convert('RGB')
    print(im.get('name'), img.size)
    img = img.resize((side, side), Image.LANCZOS)
    out = io.BytesIO(); img.save(out, 'JPEG', quality=88 if im.get('name') == 'normal' else 82, optimize=True)
    chunks[bv] = out.getvalue(); im['mimeType'] = 'image/jpeg'
nb = b''
for i, v in enumerate(views):
    while len(nb) % 4: nb += b'\0'
    v['byteOffset'] = len(nb); v['byteLength'] = len(chunks[i]); nb += chunks[i]
while len(nb) % 4: nb += b'\0'
j['buffers'][0]['byteLength'] = len(nb)
js = json.dumps(j, separators=(',', ':')).encode()
while len(js) % 4: js += b' '
total = 12 + 8 + len(js) + 8 + len(nb)
o = struct.pack('<III', 0x46546C67, 2, total) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(nb), 0x004E4942) + nb
open(dst, 'wb').write(o); print(dst, len(o) // 1024, 'kB')
