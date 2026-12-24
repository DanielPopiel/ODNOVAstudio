#!/usr/bin/env python3
"""python3 karuzele2.py <zestaw|all> <folder wyjściowy>  -> <folder>/kar-<zestaw>/01.jpg… (1080x1350). Treść: obiekt K w karuzele2.html."""
import sys,os
from pathlib import Path
from playwright.sync_api import sync_playwright
D=Path(__file__).resolve().parent;z,out=sys.argv[1],Path(sys.argv[2])
with sync_playwright() as pw:
    b=pw.chromium.launch();p=b.new_page(viewport={'width':1080,'height':1350});p.goto(f'file://{D}/karuzele2.html');ile=p.evaluate('ILE')
    for k in (ile if z=='all' else z.split(',')):
        d=out/f'kar-{k}';d.mkdir(parents=True,exist_ok=True)
        for i in range(ile[k]):
            p.goto('about:blank');p.goto(f'file://{D}/karuzele2.html#{k}/{i}',wait_until='networkidle');p.evaluate('document.fonts.ready')
            o=p.evaluate("(()=>{const s=document.querySelector('.s');const m=Math.max(...[...s.querySelectorAll('*')].filter(e=>!e.closest('.st')).map(e=>e.getBoundingClientRect().bottom));const w=Math.max(...[...s.querySelectorAll('h1,h2,p,td,li,.dym,.pr,.cena,.zle,.dob')].map(e=>e.scrollWidth-e.clientWidth));return [Math.round(m),w]})()")
            if o[0]>1262 or o[1]>2: print('ZA DUŻO',k,i+1,o)
            p.screenshot(path=str(d/f'{i+1:02d}.jpg'),type='jpeg',quality=92)
    b.close()
