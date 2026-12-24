#!/usr/bin/env python3
"""Rolki ODNOVA z animacji HTML (bez płatnych kredytów). 1080x1920, 30 kl./s, dźwięk w pliku.
  python3 render.py <id> [--klatki 0.1,3,8]  -> podgląd klatek (arkusz) zamiast filmu
  python3 render.py <id> --out ../../../../ig/RRRR-MM/reel-<id>.mp4
Scenariusze: rolki/<id>.js. Dźwięki: H.sfx(czas, nazwa, głośność) + muzyka/<nazwa>.m4a (Pixabay, z naszych rolek FB)."""
import sys,subprocess,argparse,os,tempfile,json
import numpy as np
from pathlib import Path
from playwright.sync_api import sync_playwright
D=Path(__file__).resolve().parent;FPS=30;SR=44100
def sfx(n,rng):
    t=lambda d:np.arange(int(SR*d))/SR
    def env(x,a=.004,k=18): return np.minimum(1,x/a)*np.exp(-x*k)
    if n=='pop': x=t(.14);f=420+520*np.exp(-x*40);return np.sin(2*np.pi*np.cumsum(f)/SR)*env(x,.003,30)*.7
    if n=='pop2': x=t(.14);f=620+420*np.exp(-x*40);return np.sin(2*np.pi*np.cumsum(f)/SR)*env(x,.003,30)*.7
    if n=='click': x=t(.05);return (rng.standard_normal(len(x))*np.exp(-x*220)*.5+np.sin(2*np.pi*1900*x)*np.exp(-x*160)*.5)*.8
    if n=='type': x=t(.04);return (rng.standard_normal(len(x))*np.exp(-x*260)*.6+np.sin(2*np.pi*(1200+rng.random()*500)*x)*np.exp(-x*230)*.3)*.7
    if n=='tick': x=t(.06);return np.sin(2*np.pi*1100*x)*np.exp(-x*90)*.6
    if n=='ding': x=t(1.1);return (np.sin(2*np.pi*1318*x)+.6*np.sin(2*np.pi*1976*x)+.25*np.sin(2*np.pi*2637*x))*env(x,.003,4.5)*.35
    if n=='sukces':
        o=np.zeros(int(SR*1.0))
        for i,f in enumerate((784,988,1318)):
            x=t(.7);y=np.sin(2*np.pi*f*x)*env(x,.003,6)*.35;p=int(SR*.09*i);o[p:p+len(y)]+=y
        return o
    if n=='blad': x=t(.38);return np.sign(np.sin(2*np.pi*(150-60*x)*x))*env(x,.004,7)*.28
    if n=='whoosh':
        x=t(.6);w=rng.standard_normal(len(x));f=np.fft.rfft(w);fr=np.fft.rfftfreq(len(x),1/SR);f*=np.exp(-((fr-900)/900)**2);w=np.fft.irfft(f,len(x));w/=np.abs(w).max();return w*np.sin(np.pi*x/.6)**2*.6
    if n=='swish':
        x=t(.28);w=rng.standard_normal(len(x));f=np.fft.rfft(w);fr=np.fft.rfftfreq(len(x),1/SR);f*=np.exp(-((fr-2600)/1500)**2);w=np.fft.irfft(f,len(x));w/=np.abs(w).max();return w*np.sin(np.pi*x/.28)**2*.4
    if n=='thud': x=t(.4);f=55+90*np.exp(-x*28);return np.sin(2*np.pi*np.cumsum(f)/SR)*env(x,.003,11)*.95
    if n=='klang':
        x=t(.5);return sum(np.sin(2*np.pi*f*x)*np.exp(-x*k) for f,k in ((523,9),(1187,13),(1733,17),(2411,22)))*.16
    if n=='wibr': x=t(.5);return np.sign(np.sin(2*np.pi*165*x))*(np.sin(2*np.pi*9*x)>-.2)*.12*np.minimum(1,(.5-x)*20)
    if n=='migawka': x=t(.16);y=rng.standard_normal(len(x))*np.exp(-((x-.01)/.012)**2);y+=rng.standard_normal(len(x))*np.exp(-((x-.1)/.018)**2)*.7;return y*.4
    if n=='riser': x=t(1.2);f=220+900*(x/1.2)**2;return np.sin(2*np.pi*np.cumsum(f)/SR)*(x/1.2)**2*.25
    if n=='modem': # własna synteza: wybieranie tonowe + szum nośnej
        dt={'0':(941,1336),'2':(697,1336),'1':(697,1209)};o=[]
        for c in '0202122':
            x=t(.095);a,b=dt[c];o+= [(np.sin(2*np.pi*a*x)+np.sin(2*np.pi*b*x))*.22,np.zeros(int(SR*.045))]
        x=t(.45);o.append(np.sin(2*np.pi*2100*x)*.25);x=t(.35);o.append((np.sin(2*np.pi*1200*x)+np.sin(2*np.pi*2400*x))*.16)
        x=t(.5);o.append(np.sign(np.sin(2*np.pi*(980+(np.floor(x*40)%2)*200)*x))*.12)
        x=t(1.3);w=rng.standard_normal(len(x));f=np.fft.rfft(w);fr=np.fft.rfftfreq(len(x),1/SR);f*=((fr>500)&(fr<3300));w=np.fft.irfft(f,len(x));o.append(w/np.abs(w).max()*.32*np.minimum(1,(1.3-x)*6)*(1-.35*(np.sin(2*np.pi*7*x)>0)))
        return np.concatenate(o)
    raise SystemExit('nieznany dźwięk '+n)
def audio(cues,czas,muz,glos,out):
    rng=np.random.default_rng(3);N=int(SR*czas);m=np.zeros(N)
    if muz!='brak':
        raw=subprocess.run(['ffmpeg','-loglevel','error','-i',str(D/f'muzyka/{muz}.m4a'),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
        a=np.frombuffer(raw,np.float32).astype(float);a=a[:int(SR*20)]
        a=a/np.sqrt((a**2).mean())*.075*glos
        while len(a)<N: # miękka pętla
            k=int(SR*.4);f=np.linspace(0,1,k);a=np.concatenate([a[:-k],a[-k:]*(1-f)+a[:k]*f,a[k:]])
        m=a[:N].copy();m[-int(SR*.5):]*=np.linspace(1,0,int(SR*.5))
    for t,s,v in cues:
        y=sfx(s,rng)*v*.55;p=int(SR*t)
        if p<N: y=y[:N-p];m[p:p+len(y)]+=y
    m=np.tanh(m*1.15);pk=np.abs(m).max();m=m/pk*.89 if pk>.89 else m
    import wave
    with wave.open(out,'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes())
def main():
    p=argparse.ArgumentParser();p.add_argument('id');p.add_argument('--klatki');p.add_argument('--out');p.add_argument('--okladka',type=float);a=p.parse_args()
    out=a.out or f'{a.id}.mp4'
    with sync_playwright() as pw:
        b=pw.chromium.launch(args=['--allow-file-access-from-files']);pg=b.new_page(viewport={'width':1080,'height':1920})
        pg.on('console',lambda m:print('konsola:',m.text));pg.on('pageerror',lambda e:print('BŁĄD:',e))
        pg.goto(f'file://{D}/studio.html?r={a.id}');pg.wait_for_function('window.GOTOWE===1',timeout=60000);pg.wait_for_timeout(300)
        czas=pg.evaluate('CZAS')
        if a.klatki:
            from PIL import Image;import io
            ts=[float(x) for x in a.klatki.split(',')];W=360;im=Image.new('RGB',(W*len(ts),640))
            for i,t in enumerate(ts):
                pg.evaluate('t=>seek(t)',t);x=Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=90)));im.paste(x.resize((W,640)),(i*W,0))
            im.save(out if out.endswith('.jpg') else a.id+'.jpg',quality=85);print('czas',czas);return
        cues=pg.evaluate('CUES');wav=tempfile.mktemp('.wav');audio(cues,czas,pg.evaluate('MUZYKA'),pg.evaluate('GLOS'),wav)
        tmp=out[:-4]+'.tmp.mp4'
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-i',wav,'-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','44100','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',tmp],stdin=subprocess.PIPE)
        cdp=pg.context.new_cdp_session(pg);import base64
        for i in range(int(round(czas*FPS))):
            pg.evaluate('t=>seek(t)',i/FPS)
            ff.stdin.write(base64.b64decode(cdp.send('Page.captureScreenshot',{'format':'jpeg','quality':92})['data']))
        ff.stdin.close();assert ff.wait()==0;os.replace(tmp,out)
        if a.okladka is not None:
            pg.evaluate('''t=>{seek(t);const c=getComputedStyle(R).backgroundColor;document.body.style.background=c;document.documentElement.style.background=c;R.style.transform='translateY(130px)';R.style.overflow='visible'}''',a.okladka);pg.screenshot(path=out[:-4]+'.jpg',type='jpeg',quality=90)
        b.close();os.remove(wav);print('OK',out,czas,'s')
main()
