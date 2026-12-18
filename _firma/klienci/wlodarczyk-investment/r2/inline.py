# Pakuje wariant w jeden plik HTML (wszystko w data-URI, tylko duży komplet klatek). Uruchamiać z r2: python -I narzedzia/inline.py
import base64, re, os, json, mimetypes
MT={'.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.glb':'model/gltf-binary','.js':'text/javascript','.json':'application/json'}
def uri(path):
    return f'data:{MT[os.path.splitext(path)[1]]};base64,'+base64.b64encode(open(path,'rb').read()).decode()
NAZWY={'w3':'Wlodarczyk-Investment-W3-Klucz-PREZENTACJA.html','w2':'Wlodarczyk-Investment-W2-Rzut-PREZENTACJA.html','w1':'Wlodarczyk-Investment-W1-Adres-PREZENTACJA.html'}
os.makedirs('prezentacje',exist_ok=True)
for v in ['w1','w2','w3']:
    s=open(f'{v}/index.html',encoding='utf-8').read()
    if v=='w1':
        s=re.sub(r'(?<=["(])img/([\w.-]+\.(?:webp|jpg|png))(?=[")])',lambda m:uri(f'{v}/img/{m.group(1)}'),s)
        open('prezentacje/'+NAZWY[v],'w',encoding='utf-8').write(s); print(v, round(os.path.getsize('prezentacje/'+NAZWY[v])/1e6,1),'MB', re.findall(r'["(]img/[^")]+',s)[:3]); continue
    # moduły three.js przez importmap z data-URI
    gl=open(f'{v}/js/jsm/loaders/GLTFLoader.js',encoding='utf-8').read().replace("'../utils/BufferGeometryUtils.js'","'three/u/bgu'") if os.path.exists(f'{v}/js/jsm/loaders/GLTFLoader.js') else None
    def js(t): return 'data:text/javascript;base64,'+base64.b64encode(t.encode()).decode()
    imap={'three':uri(f'{v}/js/three.module.min.js'),'three/e/room':uri(f'{v}/js/jsm/environments/RoomEnvironment.js')}
    if gl: imap['three/l/gltf']=js(gl); imap['three/u/bgu']=uri(f'{v}/js/jsm/utils/BufferGeometryUtils.js')
    s=s.replace('<script type="importmap">{"imports":{"three":"./js/three.module.min.js"}}</script>','<script type="importmap">'+json.dumps({'imports':imap})+'</script>')
    s=s.replace("import('./js/jsm/loaders/GLTFLoader.js')","import('three/l/gltf')").replace("import('./js/jsm/environments/RoomEnvironment.js')","import('three/e/room')")
    # tempo, klatki (tylko duży komplet)
    s=s.replace("fetch('seq/tempo.json').then(r=>r.json())",'Promise.resolve('+open(f'{v}/seq/tempo.json').read().strip()+')')
    s=re.sub(r"small\?'seq/s/':'seq/b/'","'seq/b/'",s)
    s=s.replace('IW=small?900:1280, IH=small?506:720','IW=1280, IH=720')
    fr={f'seq/b/{f}':uri(f'{v}/seq/b/{f}') for f in sorted(os.listdir(f'{v}/seq/b'))}
    s=s.replace("im.src=dir+String(i+1).padStart(3,'0')+'.webp';","{const k=dir+String(i+1).padStart(3,'0')+'.webp';im.src=window.__F[k]||k;}")
    s=s.replace('<script type="importmap">','<script>window.__F='+json.dumps(fr)+'</script>\n<script type="importmap">',1)
    # GLB i obrazy
    s=s.replace("loadAsync('img/klucz.glb')","loadAsync('"+(uri(f'{v}/img/klucz.glb') if v=='w3' else '')+"')") if v=='w3' else s
    s=re.sub(r'(?<=["(])img/([\w.-]+\.(?:webp|jpg|png))(?=[")])',lambda m:uri(f'{v}/img/{m.group(1)}'),s)
    assert 'js/three' not in s and "'seq/s/'" not in s, v
    left=re.findall(r'["(](?:img|seq|js)/[^")]+',s); print(v,'pozostałe ścieżki:',left[:5])
    open('prezentacje/'+NAZWY[v],'w',encoding='utf-8').write(s); print(v, round(os.path.getsize('prezentacje/'+NAZWY[v])/1e6,1),'MB')
