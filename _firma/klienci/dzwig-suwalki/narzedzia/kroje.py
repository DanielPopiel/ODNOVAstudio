"""Pobiera kroje z Google Fonts (latin + latin-ext) i zapisuje lokalnie. python kroje.py <wyjscie>"""
import sys,re,urllib.request as u
O=sys.argv[1];UA={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36'}
g=lambda x:u.urlopen(u.Request(x,headers=UA),timeout=30).read()
for w,q in {'w1':'family=Special+Gothic+Expanded+One&family=Special+Gothic:wght@400..700','w2':'family=Wix+Madefor+Display:wght@400..800&family=Wix+Madefor+Text:wght@400..800','w3':'family=Barlow+Condensed:wght@800&family=Radio+Canada:wght@400..700','w4':'family=Pathway+Extreme:wdth,wght@75..100,400..800'}.items():
    css=g('https://fonts.googleapis.com/css2?'+q+'&display=swap').decode();out=''
    for sub,b in re.findall(r'/\* ([\w-]+) \*/\s*(@font-face \{.*?\})',css,re.S):
        if sub not in('latin','latin-ext'):continue
        n=re.search(r"family: '([^']+)'",b)[1].replace(' ','')+'-'+sub+'.woff2';l=re.search(r'url\(([^)]+)\)',b)[1]
        d=g(l);open(f'{O}/{n}','wb').write(d);print(n,len(d)//1024,'KB');out+=re.sub(r'\s+',' ',b.replace(l,'../dzwig-suwalki/font/'+n))+'\n'
    open(f'{O}/{w}.css','w').write(out)
