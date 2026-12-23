"""Czy każdy tekst i każda cena z obecnej strony są w każdej wersji? Plus SEO i linki. Z katalogu repo ODNOVAStudio."""
import re,html,os,json,unicodedata
from pathlib import Path
S=Path(os.path.expanduser('~/Documents/GitHub/podoclinic'))
def tekst(s,akapity=False):
    s=s[s.find('<body'):];s=re.sub(r'<(script|style).*?</\1>','',s,flags=re.S);s=re.sub(r'</?(p|div|section|li|br|tr|td|ul|h\d|a|button|nav|span|strong|dt|dd|b)\b[^>]*>','\n',s);s=re.sub(r'<[^>]+>','',s);return html.unescape(s)
def n(s):
    s=unicodedata.normalize('NFD',s.lower().replace('ł','l'));return re.sub(r'[^a-z0-9%+]','',s)
ZNANE={'dotyczacapielegnacjidomowej'}
br=[]
for f in ['index','page2','page3','page5','page6']:
    for l in re.sub(r'\s*\n\s*','\n',tekst((S/f'{f}.html').read_text(encoding='utf8'))).split('\n'):
        for z in re.split(r'(?<=[.!?])\s+|\s\|\s',l):
            if len(n(z))>3: br.append((f,z.strip()))
br=list(dict.fromkeys(br));print('fragmentów na obecnej stronie:',len(br))
for v in ['w1','w2','w3','w4','w5','w6','w7','w8']:
    P=Path(f'p/podoclinic-{v}');pl=sorted(P.rglob('index.html'));cal=n(' '.join(tekst(p.read_text(encoding='utf8')) for p in pl))
    print('\n==',v,len(pl),'stron; brakuje:');[print('  ',f,'|',z) for f,z in br if n(z) not in cal]
    dom=tekst((P/'index.html').read_text(encoding='utf8'))
    tt=set();ds=set()
    for p in pl:
        s=p.read_text(encoding='utf8');t=re.findall(r'<title>(.*?)</title>',s);d=re.findall(r'name="description" content="(.*?)"',s)
        h=len(re.findall(r'<h1',s));bezalt=len([i for i in re.findall(r'<img[^>]*>',s) if 'alt=""' in i or 'alt=' not in i])
        assert len(t)==1 and len(d)==1 and h==1,(p,t,h)
        tt.add(t[0]);ds.add(d[0])
        if len(html.unescape(t[0]))>65 or len(html.unescape(d[0]))>165: print('  długie:',p.parent.name,len(t[0]),len(d[0]))
        for j in re.findall(r'ld\+json">(.*?)</script>',s): json.loads(j)
        for u in re.findall(r'(?:href|src|data-lb)="([^"#]+)[^"]*"',s):
            if re.match(r'(https?:|tel:|mailto:|data:)',u): continue
            c=(p.parent/u); c=c/'index.html' if c.is_dir() else c
            if not c.exists(): print('  martwy link',p,u)
        ids=set(re.findall(r'id="([^"]+)"',s));[print('  zła kotwica',p,k) for k in re.findall(r'href="#([^"]+)"',s) if k not in ids]
    print('  unikalne tytuły/opisy:',len(tt),len(ds),'| ceny na głównej:',len(re.findall(r'\d+ zł',dom)))
