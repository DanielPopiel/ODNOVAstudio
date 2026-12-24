# Rysuje plan Zielonej Gory (OSM) w kolorach strony. python -I -X utf8 mapa.py osm.json out.svg
import json,sys,math
S,N,W,E=51.9095,51.9675,15.4800,15.5790
d=json.load(open(sys.argv[1],encoding='utf-8'))
K=math.cos(math.radians((S+N)/2)); VW=1000; sc=VW/((E-W)*K); VH=round((N-S)*sc)
P=lambda g:((g['lon']-W)*K*sc,(N-g['lat'])*sc)
def rdp(p,e):
    if len(p)<3: return p
    (x1,y1),(x2,y2)=p[0],p[-1]; L=math.hypot(x2-x1,y2-y1); m=0;k=0
    for i in range(1,len(p)-1):
        x,y=p[i]; t=abs((x2-x1)*(y1-y)-(x1-x)*(y2-y1))/L if L else math.hypot(x-x1,y-y1)
        if t>m: m,k=t,i
    return rdp(p[:k+1],e)[:-1]+rdp(p[k:],e) if m>e else [p[0],p[-1]]
def inside(p): return any(-20<x<VW+20 and -20<y<VH+20 for x,y in p)
def path(p,close=False):
    q=[(round(x),round(y)) for x,y in p]; r=[q[0]]
    for a in q[1:]:
        if a!=r[-1]: r.append(a)
    if len(r)<2: return ''
    o=f'M{r[0][0]} {r[0][1]}l'+' '.join(f'{b[0]-a[0]} {b[1]-a[1]}' for a,b in zip(r,r[1:])).replace(' -','-')
    return o+('z' if close else '')
def join(ways):
    # laczy odcinki o wspolnych koncach, zeby plik byl mniejszy
    ways=[w for w in ways if len(w)>1]; ends={}
    out=[]
    used=[False]*len(ways)
    for i,w in enumerate(ways): 
        for k in (w[0],w[-1]): ends.setdefault((round(k[0],1),round(k[1],1)),[]).append(i)
    for i,w in enumerate(ways):
        if used[i]: continue
        used[i]=True; cur=list(w)
        for side in (1,0):
            while True:
                e=cur[-1] if side else cur[0]; c=[j for j in ends[(round(e[0],1),round(e[1],1))] if not used[j]]
                if not c: break
                j=c[0]; used[j]=True; v=ways[j]
                near=lambda a,b:abs(a[0]-b[0])<.06 and abs(a[1]-b[1])<.06
                if side: cur+= v[1:] if near(v[0],e) else v[::-1][1:]
                else: cur= (v[:-1] if near(v[-1],e) else v[::-1][:-1])+cur
        out.append(cur)
    return out
G={k:[] for k in('las','park','res','ter','sec','pri','mot','rail')}
for e in d['elements']:
    t=e.get('tags',{}); h=t.get('highway')
    if e['type']=='relation':
        for m in e.get('members',[]):
            if m.get('role')=='outer' and m.get('geometry'):
                G['las'].append([P(g) for g in m['geometry'] if g])
        continue
    p=[P(g) for g in e.get('geometry',[]) if g]
    if not p or not inside(p): continue
    if t.get('railway'): G['rail'].append(p)
    elif h in('residential','unclassified'): G['res'].append(p)
    elif h=='tertiary': G['ter'].append(p)
    elif h and h.startswith('secondary'): G['sec'].append(p)
    elif h and h.startswith(('primary','trunk')): G['pri'].append(p)
    elif h and h.startswith('motorway'): G['mot'].append(p)
    elif t.get('leisure')=='park': G['park'].append(p)
    else: G['las'].append(p)
def area(p): return abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p,p[1:]+p[:1])))/2
def lines(k,e): return ''.join(path(rdp(p,e)) for p in join(G[k]) if inside(p))
def polys(k,mn): return ''.join(path(rdp(p,1.4),True) for p in join(G[k]) if area(p)>mn and inside(p) and len(p)>3)
L=lambda k,c,w,e=.9,x='':f'<path d="{lines(k,e)}" stroke="{c}" stroke-width="{w}"{x}/>'
svg=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VW} {VH}" width="{VW}" height="{VH}"><rect width="{VW}" height="{VH}" fill="#0F333C"/>'
 f'<path d="{polys("las",260)}" fill="#15454B"/><path d="{polys("park",160)}" fill="#1A5154"/>'
 '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'
 +L('res','#21505A',1.6,1.1)+L('rail','#5B8088',1.4,1,' stroke-dasharray="7 5"')+L('ter','#2F636D',3)+L('sec','#3F7680',4.2)+L('pri','#4F8791',5)+L('mot','#6CA3A8',6.5)+'</g></svg>')
open(sys.argv[2],'w',encoding='utf-8').write(svg); print(VW,VH,len(svg)//1024,'kB')
PT={'Batorego 81a':(51.9597667,15.4979966),'Focus Mall':(51.93582,15.5066435),'Kozuchowska 8':(51.9262729,15.508486),'Kaszubskie 3':(51.9373727,15.5599506),'Racula Shell':(51.9208674,15.555419),'Lwowska 2':(51.9368524,15.5166986),
 'S3':(51.9475,15.5487),'Centrum':(51.9395,15.5045)}
for k,(la,lo) in PT.items():
    x,y=P({'lat':la,'lon':lo}); print(k,f'left:{x/VW*100:.1f}%;top:{y/VH*100:.1f}%')
