"""Pętla tam i z powrotem z łagodnym hamowaniem na obu końcach. python -X utf8 petla.py film.mp4 -> p/dzwig-suwalki-w5/hero.mp4, hero-m.mp4, hero-start.jpg
Środek leci klatka w klatkę; tylko 0,75 s na każdym końcu jest dogęszczone (minterpolate), żeby zwalnianie nie szarpało."""
import sys,os,subprocess as sp,glob,shutil,tempfile,math
from concurrent.futures import ThreadPoolExecutor as TP
src=os.path.abspath(sys.argv[1]);O=os.path.abspath(sys.argv[2]) if len(sys.argv)>2 else os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../../p/dzwig-suwalki-w5')
F=24;T=1.5;K=8;D=tempfile.mkdtemp();ff=lambda *a:sp.run(['ffmpeg','-v','error','-y',*map(str,a)],check=True)
os.makedirs(D+'/a');os.makedirs(D+'/s')
ff('-i',src,'-an','-r',F,'-qscale:v',2,D+'/a/%04d.jpg');N=len(glob.glob(D+'/a/*.jpg'))
# szarpnięcie w filmie z Gemini między klatkami 184 i 185 (liczone od 1): dokładamy jedną klatkę pośrednią
SK=184
if N==240:
    ff('-framerate',F,'-start_number',SK-3,'-i',D+'/a/%04d.jpg','-vf',f'trim=end_frame=9,minterpolate=fps={2*F}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1','-qscale:v',2,D+'/m%02d.jpg')
    for i in range(N,SK,-1):os.rename(f'{D}/a/{i:04d}.jpg',f'{D}/a/{i+1:04d}.jpg')
    shutil.copy(D+'/m08.jpg',f'{D}/a/{SK+1:04d}.jpg');N+=1
R=int(T*F/2)                                   # klatek źródła na jednym zwolnieniu
def geste(n,start):
    os.makedirs(f'{D}/{n}');ff('-framerate',F,'-start_number',start,'-i',D+'/a/%04d.jpg','-frames:v',(R+3)*K,'-vf',f'trim=end_frame={R+4},minterpolate=fps={F*K}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1','-qscale:v',2,f'{D}/{n}/%04d.jpg')
with TP(2) as p:list(p.map(lambda a:geste(*a),(('p',1),('k',N-R-3))))
def kl(x):                                     # x = pozycja w klatkach źródła (0..N-1)
    x=min(max(x,0),N-1)
    for n,st in(('p',0),('k',N-R-4)):
        if (n=='p' and x<R) or (n=='k' and x>N-1-R):
            L=len(glob.glob(f'{D}/{n}/*.jpg'));i=round((x-st)*K)
            if i<L:return f'{D}/{n}/{i+1:04d}.jpg'
    return f'{D}/a/{round(x)+1:04d}.jpg'
m=2*R;poz=[i*i/(2*m) for i in range(m)];sr=N-1-2*R
poz+=[R+i for i in range(sr)];poz+=[N-1-(m-i)**2/(2*m) for i in range(m)]+[N-1]
tam=poz+poz[-2:0:-1]
for i,x in enumerate(tam):shutil.copy(kl(x),f'{D}/s/{i:04d}.jpg')
W=('-framerate',F,'-i',D+'/s/%04d.jpg','-an','-c:v','libx264','-preset','slow','-pix_fmt','yuv420p','-g',48,'-movflags','+faststart')
with TP(2) as p:list(p.map(lambda a:ff(*W,*a),((('-vf','scale=1920:-2:flags=lanczos','-crf',29,O+'/hero.mp4')),(('-vf','scale=854:-2:flags=lanczos','-crf',28,O+'/hero-m.mp4')))))
ff('-i',D+'/s/0000.jpg','-vf','scale=1600:-2:flags=lanczos','-q:v',4,O+'/hero-start.jpg')
print(N,'klatek źródła ->',len(tam),'w pętli =',round(len(tam)/F,1),'s;',{f:round(os.path.getsize(f'{O}/{f}')/1e6,2) for f in('hero.mp4','hero-m.mp4','hero-start.jpg')});shutil.rmtree(D)
