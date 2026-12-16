# Uruchamiac z katalogu repo: python3 _firma/klienci/oknadrzwirolety/narzedzia/r4_w2_w3.py
# Runda 4: karuzela marek w W2 i W3, W2: hero miesci sie na niskich ekranach (laptop 1536x650).
BR=['Oknoplast','Wiśniowski','Porta','Anwis','Aluhaus','Polskone']*2
li=''.join(f'<li>{x}</li>' for x in BR)
MQ=f'<div class="mq-v"><div class="mq-t"><ul>{li}</ul><ul aria-hidden="true">{li}</ul></div></div>'
CSS='''
/* karuzela marek */
.mq-v{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.mq-t{display:flex;width:max-content;animation:mqm 34s linear infinite}
.brands:hover .mq-t{animation-play-state:paused}
.brands .mq-t ul{display:flex;flex-wrap:nowrap;align-items:baseline;gap:64px;list-style:none;margin:0;padding:0 64px 0 0}
@keyframes mqm{to{transform:translateX(-50%)}}
@media (max-width:760px){.brands .mq-t ul{gap:40px;padding-right:40px}}
@media (prefers-reduced-motion:reduce){.mq-t{animation:none;width:auto}.mq-t ul[aria-hidden]{display:none}.brands .mq-t ul{flex-wrap:wrap;gap:12px 36px}}
'''
def go(path,old,extra=''):
    s=open(path,encoding='utf-8').read()
    assert old in s,path
    s=s.replace(old,MQ,1)
    s=s.replace('</style>',CSS+extra+'</style>',1)
    open(path,'w',encoding='utf-8').write(s)
W2HERO='''
@media (max-width:760px){.sx text{font-size:30px}.sx .mk text{font-size:20px}.sx .mk circle{r:19}}
/* hero na niskich ekranach */
@media (min-width:761px) and (max-height:860px){
 .steps{display:none}
 .hero h1{font-size:clamp(2rem,min(3.6vw,6.6vh),3.4rem)}
 .hero .lead{margin:12px 0 18px}
}
@media (min-width:761px) and (max-height:700px){
 .hero .lead{font-size:1rem}
 .hfig figcaption{display:none}
}
'''
go('p/oknadrzwirolety-w2/index.html','<ul class="bl"><li>Oknoplast</li><li>Wiśniowski</li><li>Porta</li><li>Anwis</li><li>Aluhaus</li><li>Polskone</li></ul>',
   W2HERO+'.brands .mq-t li{white-space:nowrap;font:600 clamp(1.35rem,2.1vw,1.8rem)/1.25 var(--f-h);letter-spacing:-.015em;color:#fff}\n.brands .mq-t li:nth-child(even){font-family:var(--f-s);font-style:italic;font-weight:400;color:#cfd4d5}\n')
go('p/oknadrzwirolety-w3/index.html','<ul>\n   <li>Oknoplast</li><li>Wiśniowski</li><li>Porta</li><li>Anwis</li><li>Aluhaus</li><li>Polskone</li>\n  </ul>',
   '.brands .mq-v{grid-column:4/13;min-width:0}\n.brands .mq-t li:nth-child(even){font-family:var(--serif);font-style:italic;font-weight:400}\n@media (max-width:980px){.brands .mq-v{grid-column:1/-1}}\n')
print('ok')
