# Korekta barw zdjęć z gabinetu pod paletę strony (tylko kolor, bez zmiany treści zdjęcia).
# w8: chłodne, fioletowawe ściany -> ciepły krem; róż i błękit przygaszone; skóra bez zmian. w7: spokojne, przygaszone (dawny filtr CSS wypalony w pliku).
import numpy as np
from PIL import Image
def _lab(a):
    a=a/255.;l=np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4)
    x=l@np.array([[.4124,.2126,.0193],[.3576,.7152,.1192],[.1805,.0722,.9505]]);x=x/np.array([.95047,1,1.08883])
    f=np.where(x>.008856,np.cbrt(x),7.787*x+16/116);return np.stack([116*f[...,1]-16,500*(f[...,0]-f[...,1]),200*(f[...,1]-f[...,2])],-1)
def _rgb(q):
    y=(q[...,0]+16)/116;f=np.stack([y+q[...,1]/500,y,y-q[...,2]/200],-1);x=np.where(f**3>.008856,f**3,(f-16/116)/7.787)*np.array([.95047,1,1.08883])
    l=np.clip(x@np.array([[3.2406,-.9689,.0557],[-1.5372,1.8758,-.2040],[-.4986,.0415,1.0570]]),0,1);return np.clip(np.where(l<=.0031308,l*12.92,1.055*l**(1/2.4)-.055)*255,0,255)
def w8(im):
    q=_lab(np.asarray(im.convert('RGB'),float));L,a,b=q[...,0],q[...,1].copy(),q[...,2].copy();c=np.hypot(a,b);h=np.degrees(np.arctan2(b,a))
    s=lambda x,p,k:np.clip((x-p)/(k-p),0,1)
    neu=1-s(c,11,24);jas=s(L,12,60)                   # neutralne: ściany, meble, pościel; czernie zostają czarne
    a+=neu*(-a*.8-1.6*jas);b+=neu*np.clip(13.5-b,0,24)*.86*jas
    roz=s(c,6,15)*np.clip(1.35-np.abs(h+18)/42,0,1)   # różowe rękawiczki i kwiaty (skóra ma odcień > 35)
    a*=1-.72*roz;b+=roz*(11-b)*.7
    nie=s(c,6,16)*np.clip(1.2-np.abs(((h-255)%360+180)%360-180)/60,0,1)  # błękity (dżinsy)
    a*=1-.5*nie;b*=1-.72*nie
    a*=.93;b=b*.95+1.6*jas;L=L*.98+.8
    return Image.fromarray(_rgb(np.stack([L,a,b],-1)).round().astype('uint8'))
def w7(im,s=.62,k=.97):
    a=np.asarray(im.convert('RGB'),float);M=np.array([[.213+.787*s,.715-.715*s,.072-.072*s],[.213-.213*s,.715+.285*s,.072-.072*s],[.213-.213*s,.715-.715*s,.072+.928*s]])
    return Image.fromarray(np.clip((np.clip(a@M.T,0,255)-127.5)*k+127.5,0,255).round().astype('uint8'))
