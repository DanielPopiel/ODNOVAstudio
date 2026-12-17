# Buduje w3/index.html z szablonu: python -I narzedzia/buduj_w3.py (z katalogu r2)
import re
t=open('narzedzia/w3_szablon.html',encoding='utf-8').read()
svg=open('narzedzia/_bigplan.svg',encoding='utf-8').read()
svg=svg.replace('class="bigplan"','class="plan"').replace('stroke="#C23A2B"','class="acc"')
svg=svg.replace('<g class="dm">','<g class="dm" stroke-width="1" opacity=".75">').replace('<g class="nn"','<g class="nn" stroke-width="1.2"')
open('w3/index.html','w',encoding='utf-8').write(t.replace('{{BIGPLAN}}',svg))
print('ok',len(t))
