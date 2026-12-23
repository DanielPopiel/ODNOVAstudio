# Zamienia ryciny stóp (SVG ze stopy8.py) na gotowe obrazki img/w8/ryc-<zabieg>.webp. Uruchomić po zmianie stopy8.py, potem buduj.py.
import io,json,re,sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
sys.path.insert(0,str(Path(__file__).parent))
from stopy8 import rycina,RYS
G=Path('p/podoclinic/img').resolve();WY=Path(__file__).parent/'wymiary.json';w=json.loads(WY.read_text(encoding='utf8'));T=G/'_ryc.html'
bez=lambda h:re.sub(r'<circle class="(?:cel|ob)"[^>]*/>|<path class="lk"[^>]*/>','',h)
T.write_text('<meta charset="utf-8"><style>*{margin:0}body{background:none}.ryc{display:block;width:320px;height:268px}svg{display:block}.tl{fill:#d3ccab}</style>'+''.join(f'<div id="r{i}">{bez(rycina(s,""))}</div>' for i,s in enumerate(RYS)),encoding='utf8')
with sync_playwright() as p:
    g=p.chromium.launch().new_page(viewport=dict(width=340,height=700),device_scale_factor=2.25);g.goto(T.as_uri());g.wait_for_timeout(1200)
    for i,s in enumerate(RYS):
        a=Image.open(io.BytesIO(g.locator(f'#r{i} .ryc').screenshot(omit_background=True)));f=G/f'w8/ryc-{s}.webp';a.save(f,quality=74,alpha_quality=70,method=6);w[f'w8/ryc-{s}.webp']=a.size;print(f.stat().st_size,s,a.size)
T.unlink();WY.write_text(json.dumps(w,ensure_ascii=False,indent=1),encoding='utf8',newline='\n')
