"""Zdjęcia -> WebP w dwóch rozmiarach. python obrazy.py <assets/img> <wyjscie>"""
import sys,glob,os
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
I,O=sys.argv[1:3]
fs=glob.glob(I+'/galeria/galeria-*.jpg')+glob.glob(I+'/historia/*.jpg')+[I+'/hero.jpg',I+'/hero2.jpg',I+'/galeria/fleet-35t.jpg']
def f(p):
    n=os.path.basename(p)[:-4].replace('galeria-','g').replace('historia-','h');a=Image.open(p).convert('RGB')
    a.save(f'{O}/{n}.webp',quality=78,method=5)
    b=a.copy();b.thumbnail((760,900));b.save(f'{O}/{n}-s.webp',quality=72,method=5)
with ThreadPoolExecutor(4) as e:list(e.map(f,fs))
print(len(fs),sum(os.path.getsize(x) for x in glob.glob(O+'/*.webp'))//1024,'KB')
