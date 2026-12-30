/* Scena Geoplan, wersja 2: prawdziwy teren spod Bydgoszczy (NMT, ortofotomapa, skaning GUGiK) -> mapa -> tyczenie -> dom.
   Czysty WebGL2. Drzewa z kart lisci, domy z czystych bryl, swiatlo i cienie wypalone w gruncie. Postep 0..1 z przewijania. */
(function(){
'use strict';
var root=document.getElementById('scena'); if(!root) return;
var stage=root.closest('.hero'), cv=root.querySelector('canvas'), base=root.getAttribute('data-src')||'img/scena/';
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var test=/[?&]kadr=/.test(location.search);
var gotowe=false,lost=false;function bez(){gotowe=true;document.documentElement.classList.remove('js3d');(caps||[]).forEach(function(c){c.e.style.cssText='';c.e.inert=false;});}
if(still&&!test){bez();return;}
var gl=cv.getContext('webgl2',{antialias:true,alpha:false,stencil:true,powerPreference:'high-performance'});
if(!gl){bez();return;}
var phone=Math.min(innerWidth,screen.width||innerWidth)<760;

/* ---------- geometria dzialki (metry, srodek sceny = 0,0; x wschod, y polnoc) ---------- */
var U=[.461,-.887],V=[.887,.461],C0=[11,-9],ST=[3.6,-23];
function L(a,b){return [C0[0]+a*U[0]+b*V[0],C0[1]+a*U[1]+b*V[1]];}
var PLOT=[L(-19,-15),L(-19,15.5),L(19,15.5),L(19,-15)];
var FOOT=[[-9,-6.5],[-9,2.5],[5,2.5],[5,4],[11.5,4],[11.5,-2.5],[5,-2.5],[5,-6.5]];

/* ---------- shadery ---------- */
var COM='#version 300 es\nprecision highp float;precision highp int;\n'+
'uniform mat4 uVP;uniform vec3 uEye;uniform float uFront,uBack,uT,uPx;uniform vec2 uSt,uC0;uniform float uLawn,uSolid;\n'+
'const vec3 BRAND=vec3(.91,.22,.09);const vec3 MIST=vec3(.922,.941,.929);const vec3 SUN=vec3(-.80,.565,-.205);const vec3 SC=vec3(2.55,2.18,1.70),SK=vec3(.60,.72,.86),GB=vec3(.30,.28,.20);\n'+
'float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n'+
'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}\n'+
'float rd(vec2 q){return distance(q,uSt)+(vn(q*.05)-.5)*26.+(vn(q*.33)-.5)*4.;}\n'+
'float mapM(float d){return (1.-smoothstep(uFront-5.,uFront+5.,d))*smoothstep(uBack-5.,uBack+5.,d);}\n'+
'float edge(float d){float a=(d-uFront)/.55,b=(d-uBack)/.55;return max(exp(-a*a),exp(-b*b));}\n'+
'float fade(vec2 q){return 1.-smoothstep(158.,196.,length(q)+(vn(q*.028)-.5)*10.);}\n'+
'vec3 lin(vec3 c){return pow(c,vec3(2.2));}\n'+
'vec3 tm(vec3 c){c*=.62;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}\n'+
'vec3 fog(vec3 c,vec3 w,float m){vec2 q=vec2(w.x,-w.z);float d=distance(w,uEye);float k=1.-exp(-pow(max(d-100.,0.)/235.,1.7));k=max(k*.93,1.-fade(q));return mix(c,MIST,k*(1.-m));}\n'+
'float away(vec3 w){return smoothstep(-25.,15.,distance(w,uEye)-distance(vec3(uC0.x,3.,-uC0.y),uEye));}\n'+
'vec2 loc(vec2 q){q-=uC0;return vec2(dot(q,vec2(.461,-.887)),dot(q,vec2(.887,.461)));}\n'+
'float box(vec2 p,vec2 c,vec2 h){vec2 d=abs(p-c)-h;return length(max(d,0.))+min(max(d.x,d.y),0.);}\n'+
'uniform mat4 uLM;uniform highp sampler2DShadow uS;\n'+
'float cien(vec3 w,float b){vec3 s=(uLM*vec4(w+SUN*b,1.)).xyz*.5+.5;float r=0.,k=1.4/2048.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)r+=textureLod(uS,vec3(s.xy+vec2(i,j)*k,s.z),0.);return r/9.;}\n';
var S={
 ground:[COM+'layout(location=0) in vec3 p;layout(location=1) in vec3 n;out vec3 w;out vec3 nn;void main(){w=vec3(p.x,p.z,-p.y);nn=n;gl_Position=uVP*vec4(w,1.);}',
 COM+'in vec3 w;in vec3 nn;uniform sampler2D uA,uB,uM;out vec4 o;void main(){vec2 q=vec2(w.x,-w.z);vec2 uv=vec2((q.x+200.)/400.,(200.-q.y)/400.);'+
 'vec3 ph=texture(uA,uv).rgb;vec2 u2=vec2((q.x+70.)/140.,(70.-q.y)/140.);vec3 dt=texture(uB,u2).rgb;float k=1.-smoothstep(58.,69.,max(abs(q.x),abs(q.y)));ph=mix(ph,dt,k);'+
 'vec3 mk=texture(uM,uv).rgb;float rdv=smoothstep(.5-fwidth(mk.r),.5+fwidth(mk.r),mk.r),bl=smoothstep(.5-fwidth(mk.g),.5+fwidth(mk.g),mk.g);'+
 'float nr=1.-smoothstep(45.,150.,distance(w,uEye));ph*=1.+nr*((vn(q*vec2(9.,7.))-.5)*.20+(vn(q*23.)-.5)*.22)*(1.-.6*rdv);'+
 'vec2 l=loc(q);float pl=box(l,vec2(0.,.25),vec2(18.6,14.9));'+
 'if(uLawn>0.){float g=(1.-smoothstep(-.14,.04,pl))*smoothstep(0.,1.,uLawn*1.6-vn(q*.25)*.6);float st=smoothstep(-.12,.12,sin(l.y*3.1416/1.1));vec3 gr=mix(vec3(.43,.56,.27),vec3(.47,.60,.30),st)*(.90+.12*vn(q*1.3)+.10*nr*vn(q*19.));ph=mix(ph,gr,g);'+
 'float dr=min(box(l,vec2(8.25,9.6),vec2(2.9,5.6)),box(l,vec2(-1.5,9.),vec2(.8,6.2)));dr=min(dr,box(l,vec2(-5.,-8.3),vec2(3.9,1.8)));vec2 t=abs(fract(l/.8)-.5);float fw=fwidth(l.x)+fwidth(l.y);float fu=smoothstep(.5-.03-fw,.5-.01,max(t.x,t.y))*(1.-smoothstep(.1,.35,fw));ph=mix(ph,vec3(.80,.78,.73)*(.97+.05*vn(q*3.))*(1.-.14*fu),(1.-smoothstep(-.04,.04,dr))*smoothstep(.45,1.,uLawn));}'+
 'if(uSolid>0.){float s=0.;vec2 sd=vec2(.969,-.248);float ao=0.;for(int i=0;i<14;i++){float t=float(i)/13.;vec2 a=loc(q-sd*t*10.4);float r=.12+.5*t;s=max(s,1.-smoothstep(-r,r,box(a,vec2(-2.,-2.),vec2(7.4,4.9*(1.-max(0.,t-.42)/.58)))));if(t<.5)s=max(s,1.-smoothstep(-r,r,box(a,vec2(8.25,.75),vec2(3.3,3.3))));}{float ro=smoothstep(.1,.8,uLawn);vec2 a=loc(q);for(int i=0;i<3;i++){vec4 T=i==0?vec4(-14.5,11.2,5.4,1.7):i==1?vec4(-15.6,-10.2,4.2,1.4):vec4(14.6,-11.,5.,1.6);vec2 dl=vec2(.667,.745),e=a-T.xy-dl*T.z*.92;float al=dot(e,dl),ac=dot(e,vec2(-dl.y,dl.x));s=max(s,ro*.9*(1.-smoothstep(.55,1.15,length(vec2(al/(T.z*.62),ac/T.w))+(vn(q*3.)-.5)*.5)));}s=max(s,ro*.85*(1.-smoothstep(-.3,.3,box(a,vec2(0.,-13.2),vec2(18.4,1.)))));s=max(s,ro*.85*(1.-smoothstep(-.3,.3,box(a,vec2(-17.3,.5),vec2(.9,14.3)))));}vec2 a=loc(q);float bd=min(box(a,vec2(-2.,-2.),vec2(7.,4.5)),box(a,vec2(8.25,.75),vec2(3.25,3.25)));ao=.34*exp(-max(bd,0.)/.9);ph*=mix(vec3(1.),vec3(.50,.55,.62),s*uSolid)*(1.-ao*uSolid);}'+
 'float sh=dot(normalize(vec3(nn.x*7.,nn.y,nn.z*7.)),normalize(vec3(-.5,.8,-.4)));vec3 mp=vec3(.985,.988,.976)*(.90+.13*sh);mp=mix(mp,vec3(.80,.875,.775),mk.b*.62);mp=mix(mp,vec3(.905,.905,.885),rdv);mp=mix(mp,vec3(.80,.77,.72),bl);'+
 'vec2 gq=abs(fract(q/50.+.5)-.5)*50.;float fw2=max(fwidth(q.x),fwidth(q.y));float cr=(1.-smoothstep(fw2*.6,fw2*1.5,min(gq.x,gq.y)))*(1.-smoothstep(2.2,2.2+fw2,max(gq.x,gq.y)));mp=mix(mp,vec3(.25,.45,.36),cr*.9);mp=mix(mp,vec3(1.,.93,.90),(1.-smoothstep(-.2,.2,pl))*.75);'+
 'float d=rd(q),m=mapM(d),e=edge(d);mp=mix(MIST,mp,fade(q));vec3 c=mix(fog(ph,w,0.),mp,m);c=mix(c,BRAND,clamp(e*.95,0.,1.)*step(-20.,uFront)*fade(q));o=vec4(c,1.);}'],
 /* karta lisci: x,y,h,grunt | rozmiar,obrot,rodzaj,cien wlasny | normalna | kolor */
 tree:[COM+'layout(location=0) in vec4 a;layout(location=1) in vec4 b;layout(location=2) in vec4 n;layout(location=3) in vec4 k;uniform vec3 uR,uU;uniform float uRos;uniform sampler2D uA,uB;out vec2 t;out vec3 al,li;out vec3 w;out float br,mm;out vec3 bk;void main(){bk=vec3(0.);int id=gl_VertexID;vec2 c=vec2(float(id&1),float(id>>1))*2.-1.;vec2 q=a.xy*.01;float H=a.z*.01;'+
 'float d=rd(q)+(k.a-.5)*7.;float m=mapM(d);float f=fade(q);w=vec3(q.x,a.w*.01+H*(1.-m),-q.y);float aw=away(w);float sz=b.x*255./60.*(1.-m)*mix(smoothstep(.0,.7,f),1.,aw);if(uRos>=0.){m=0.;w.y=a.w*.01+H*uRos;sz=b.x*255./60.*uRos;}'+
 'float kd=floor(b.z*255.+.5);float s=(sin(uT*(.7+k.a*.5)+q.x*.09+q.y*.05+k.a*4.)*.10+sin(uT*2.1+k.a*40.)*.03)*clamp(H/9.,0.,1.);w.x+=s;w.z+=s*.6;'+
 'vec3 N=normalize(vec3(n.x,n.z,-n.y));vec3 col=lin(k.rgb);vec2 o2;if(kd>2.5){vec2 u2=vec2((q.x+70.)/140.,(70.-q.y)/140.);col=lin(mix(textureLod(uA,vec2((q.x+200.)/400.,(200.-q.y)/400.),1.).rgb,textureLod(uB,u2,2.).rgb,1.-smoothstep(58.,69.,max(abs(q.x),abs(q.y)))))*(.80+.34*k.a);if(min(col.r,col.g)-col.b<.022)sz=0.;if(uLawn>0.&&box(loc(q),vec2(0.,.25),vec2(18.8,15.1))<0.)sz=0.;w+=(uR*c.x+vec3(0,1,0)*(c.y+.9)*.8)*sz;li=vec3(1.);o2=c;}'+
 'else{float A=b.y*6.2832,cs=cos(A),sn=sin(A);vec2 r=vec2(c.x*cs-c.y*sn,c.x*sn+c.y*cs);float sh=n.w;vec3 V=normalize(uEye-w);float nl=dot(N,SUN);float ao=b.w;li=SC*sh*(max(0.,nl*.75+.25)+.30*pow(max(0.,dot(-V,SUN)),3.))*mix(.55,1.,ao)+(SK*(.55+.45*N.y)+GB*(.5-.5*N.y))*ao;w+=(uR*r.x+uU*r.y)*sz;w+=normalize(uEye-w)*sz*.3;o2=c;bk=vec3(r,.42);bk.xy*=vec2(dot(uR,SUN),dot(uU,SUN))*sh;}'+
 'al=col;br=uRos>=0.?0.:clamp(exp(-pow((d-uFront)/2.2,2.))+exp(-pow((d-uBack)/2.2,2.)),0.,1.);mm=m;t=(o2*.5+.5)*.5+vec2(mod(kd,2.),floor(kd*.5))*.5;gl_Position=sz<=.02||m>.97?vec4(2.,2.,2.,1.):uVP*vec4(w,1.);}',
 COM+'in vec2 t;in vec3 al,li;in vec3 w;in float br,mm;in vec3 bk;uniform sampler2D uL;out vec4 o;void main(){vec4 x=texture(uL,t);vec2 ts=vec2(textureSize(uL,0));vec2 dx=dFdx(t)*ts.x,dy=dFdy(t)*ts.x;float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));float a=x.a*(1.+lod*.22);a=clamp((a-.5)/max(fwidth(a),.06)+.5,0.,1.);if(a<.04)discard;'+
 'vec3 c=t.y>.5&&t.x>.5?pow(al*(.55+.9*x.r),vec3(1./2.2)):tm(al*li*(.30+1.4*x.r)*(1.+bk.z*(bk.x+bk.y)));c=fog(c,w,mm);c=mix(c,BRAND,br*.9);o=vec4(c,a);}'],
 /* bryly: poz(x,y,z abs), grunt | normalna, material | u,v,dlugosc,ziarno | kolor */
 bryla:[COM+'layout(location=0) in vec4 p;layout(location=1) in vec4 n;layout(location=2) in vec4 u;layout(location=3) in vec3 k;uniform float uDom;out vec3 w;out vec3 N;out vec4 v;out vec3 c;flat out float id,sd;out float m;void main(){sd=u.w;vec2 q=p.xy;m=uDom>.5?0.:mapM(rd(q));w=vec3(q.x,mix(p.z,p.w,m),-q.y);N=vec3(n.x,n.z,-n.y);v=u;c=k;id=n.w;gl_Position=uVP*vec4(w,1.);}',
 COM+'in vec3 w;in vec3 N;in vec4 v;in vec3 c;flat in float id,sd;in float m;uniform float uDom,uCut,uG0;out vec4 o;'+
 'float pas(float x,float a,float b,float f){return smoothstep(a-f,a+f,x)*(1.-smoothstep(b-f,b+f,x));}void main(){vec2 q=vec2(w.x,-w.z);if(m>.95)discard;float cut=0.;if(uDom>.5){float h=w.y-uG0-uCut;if(h>0.)discard;cut=smoothstep(-.16,-.10,h)*(1.-smoothstep(6.9,7.2,uCut));}'+
 'vec3 n=normalize(N),V=normalize(uEye-w);vec3 k=lin(c);float szk=0.;float f=max(fwidth(v.x),fwidth(v.y))*.7+.001;'+
 'if(id<.5){k*=.95+.08*vn(vec2(v.x*1.3+sd*9.,v.y*1.3));k*=1.-.35*(1.-smoothstep(.0,.35,v.y));'+
  'if(uDom<.5){float W=v.z,N0=max(1.,floor((W-.8)/2.9)),cw=W/N0,ci=floor(clamp(v.x/cw,.001,N0-.001)),x=v.x-(ci+.5)*cw;float r=hash(vec2(ci*.37+sd*7.1+.13,sd*3.7+.21));float hw=r>.72?.95:.6,z0=r>.72?.12:.92;if(r>.14&&W>2.6){float fr=pas(x,-hw-.09,hw+.09,f)*pas(v.y,z0-.09,2.34,f),g=pas(x,-hw,hw,f)*pas(v.y,z0,2.25,f)*(1.-pas(x,-.03,.03,f)*(1.-smoothstep(.02,.12,f)));k=mix(k,vec3(.80),fr);szk=g;}}}'+
 'else if(id<1.5){float t=fract(v.y/.34),a=1.-smoothstep(.10,.30,f);k*=1.-a*.34*(1.-smoothstep(.06,.06+f/.34+.05,t));float u2=fract(v.x/.30+.5*mod(floor(v.y/.34),2.));k*=1.-a*.16*(1.-smoothstep(.04,.10+f/.3,u2));k*=.88+.22*vn(vec2(v.x*.5+sd*13.,v.y*.5));'+
  'if(uDom<.5&&sd>.60&&v.z>7.&&n.y>.3&&dot(n,vec3(0.,0.,1.))>-.35){vec2 a2=vec2(v.x-v.z*.5,v.y-1.1);float pv=pas(a2.x,-2.55,2.55,f)*pas(a2.y,0.,3.3,f);vec2 z=abs(fract(a2/vec2(1.02,1.65))-.5);float ra=smoothstep(.47-f,.49,max(z.x,z.y));k=mix(k,mix(vec3(.018,.026,.05),vec3(.16),ra*.6),pv);szk=max(szk,-pv*.5);}}'+
 'else if(id<2.5){szk=1.;vec2 e=min(v.xy,vec2(v.z,v.w)-v.xy);float r=1.-smoothstep(.05,.05+f,min(e.x,e.y));r=max(r,pas(v.x,v.z*.5-.03,v.z*.5+.03,f)*step(1.7,v.z));szk=1.-r;k=mix(k,vec3(.05,.055,.06),r);}'+
 'else if(id<3.5){float t=fract(v.x/.16);k*=1.-.30*(1.-smoothstep(.10,.16,t))*(1.-smoothstep(.05,.14,f));k*=.88+.2*vn(vec2(floor(v.x/.16)*3.1,v.y*.7));}'+
 'float nl=max(0.,dot(n,SUN));float s=uDom>.5?1.-.8*smoothstep(2.62,2.74,v.y)*step(8.,sd)*step(id,.5):cien(w,.30);float ao=id>.9&&id<1.1?1.:mix(.62,1.,smoothstep(0.,2.6,v.y));'+
 'vec3 L=SC*nl*s+(SK*(.62+.38*n.y)+GB*(.5-.5*n.y)*1.3)*ao;vec3 r=tm(k*L);'+
 'if(szk>.001){vec3 R=reflect(-V,n);float fr=.10+.75*pow(1.-max(0.,dot(V,n)),4.);vec3 sky=mix(vec3(.42,.50,.50),vec3(.80,.88,.92),smoothstep(-.1,.5,R.y+.12*vn(q*1.7+w.y)));vec3 g=mix(vec3(.13,.17,.19),sky,clamp(fr+.30,0.,1.));r=mix(r,g,szk);}'+
 'if(szk<-.001){vec3 R=reflect(-V,n);r=mix(r,vec3(.72,.80,.86),(.08+.6*pow(1.-max(0.,dot(V,n)),3.))*-szk*2.);}'+
 'r=fog(r,w,m);r=mix(r,BRAND,edge(rd(q))*.8*step(uDom,.5));r=mix(r,BRAND,cut);o=vec4(r,1.);}'],
 line:[COM+'layout(location=0) in vec3 a;layout(location=1) in vec3 b;layout(location=2) in vec2 s;layout(location=3) in vec4 k;uniform vec2 uRes;uniform float uW;out vec2 q;out float ac,ss;out vec4 kk;void main(){int i=gl_VertexID;float t=float(i&1),y=float(i>>1)*2.-1.;vec4 A=uVP*vec4(a.x,a.z,-a.y,1.),B=uVP*vec4(b.x,b.z,-b.y,1.);'+
 'float wd=uW*max(k.w,.01);if(A.w<1.||B.w<1.){gl_Position=vec4(2.,2.,2.,1.);return;}vec2 pa=A.xy/A.w*uRes*.5,pb=B.xy/B.w*uRes*.5;vec2 d=pb-pa;float ln=length(d);d=ln>.001?d/ln:vec2(1,0);vec2 n=vec2(-d.y,d.x);vec4 P=mix(A,B,t);vec2 o=n*y*(wd*.5+1.)+d*(t*2.-1.)*wd*.3;P.xy+=o/uRes*2.*P.w;P.z-=.0006*P.w;gl_Position=P;ac=y*(wd*.5+1.);q=mix(a.xy,b.xy,t);ss=mix(s.x,s.y,t);kk=vec4(k.rgb,wd);}',
 COM+'in vec2 q;in float ac,ss;in vec4 kk;uniform float uMode,uProg,uAl;out vec4 o;void main(){float a=1.-smoothstep(kk.w*.5-.4,kk.w*.5+.6,abs(ac));a*=min(1.,kk.w);if(uMode<.5){a*=mapM(rd(q))*fade(q);}else{if(ss>uProg)discard;}a*=uAl;if(a<.01)discard;o=vec4(kk.rgb*a,a);}'],
 crown:[COM+'layout(location=0) in vec3 a;layout(location=1) in float g;out float al;void main(){float m=mapM(rd(a.xy)-4.);vec4 p=uVP*vec4(a.x,g+.25,-a.y,1.);p.z-=.0008*p.w;gl_Position=p;al=m*fade(a.xy);float s=clamp((1.6+a.z*.13)*uPx/p.w,5.,40.)*(.4+.6*m);gl_PointSize=al<.02?0.:s;if(al<.02)gl_Position=vec4(2.,2.,2.,1.);}',
 COM+'in float al;out vec4 o;void main(){vec2 p=gl_PointCoord-.5;float r=length(p),w=fwidth(r);float a=(1.-smoothstep(.0,w*1.2,abs(r-.42)-w*.35))+(1.-smoothstep(.06,.06+w,r));a=min(1.,a)*al*.8;if(a<.02)discard;o=vec4(vec3(.22,.42,.27)*a,a);}']
};
/* tachimetr na statywie: g 0 = statyw, 1 = obraca sie w poziomie, 2 = luneta (takze w pionie). uKl>.5: cien rzucony na grunt */
S.tach=[COM+'layout(location=0) in vec4 p;layout(location=1) in vec3 n;layout(location=2) in vec4 k;uniform vec4 uP;uniform vec2 uKat;uniform float uKl;out vec3 w,N;out vec4 c;void main(){vec3 q=p.xyz,m=n;if(p.w>1.5){float s=sin(uKat.y),o=cos(uKat.y);q.z-=.80;q=vec3(q.x*o-q.z*s,q.y,q.x*s+q.z*o);q.z+=.80;m=vec3(m.x*o-m.z*s,m.y,m.x*s+m.z*o);}if(p.w>.5){float s=sin(uKat.x),o=cos(uKat.x);q=vec3(q.x*o-q.y*s,q.x*s+q.y*o,q.z);m=vec3(m.x*o-m.y*s,m.x*s+m.y*o,m.z);}'+
 'q=q*uP.w+uP.xyz;w=vec3(q.x,q.z,-q.y);if(uKl>.5){w-=SUN*((w.y-uP.z)/SUN.y);w.y=uP.z;}N=vec3(m.x,m.z,-m.y);c=k;gl_Position=uVP*vec4(w,1.);}',
 COM+'in vec3 w,N;in vec4 c;uniform float uKl,uAl;out vec4 o;void main(){float m=mapM(rd(vec2(w.x,-w.z)));if(uKl>.5){o=vec4(mix(vec3(1.),mix(vec3(.60,.65,.68),vec3(.88,.90,.90),m),uAl),1.);return;}'+
 'vec3 n=normalize(N),V=normalize(uEye-w),H=normalize(V+normalize(SUN));float nl=max(0.,dot(n,normalize(SUN)));vec3 L=SC*nl+(SK*(.62+.38*n.y)+GB*(.5-.5*n.y)*1.3);float gl=min(1.,c.a);vec3 r=tm(lin(c.rgb)*L+vec3(1.)*pow(max(0.,dot(n,H)),mix(18.,70.,gl))*gl*1.3);'+
 'if(c.a>1.5){vec3 R=reflect(-V,n);r=mix(vec3(.05,.12,.16),vec3(.62,.80,.90),smoothstep(-.3,.9,R.y))+pow(max(0.,dot(n,H)),40.);}o=vec4(min(r,1.)*uAl,uAl);}'];
/* te same wierzcholki, najprostsze wnetrze: do mapy cieni */
S.tcien=[S.tree[0],COM+'in vec2 t;in vec3 al,li;in vec3 w;in float br,mm;uniform sampler2D uL;out vec4 o;void main(){if(texture(uL,t).a<.5)discard;o=vec4(fract(gl_FragCoord.z*vec3(1.,255.,65025.))-fract(gl_FragCoord.z*vec3(255.,65025.,65025.))*vec3(1./255.,1./255.,0.),1.);}'];
S.bcien=[S.bryla[0],COM+'in vec3 w;in vec3 N;in vec4 v;in vec3 c;flat in float id,sd;in float m;out vec4 o;void main(){o=vec4(fract(gl_FragCoord.z*vec3(1.,255.,65025.))-fract(gl_FragCoord.z*vec3(255.,65025.,65025.))*vec3(1./255.,1./255.,0.),1.);}'];
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x;}
function prog(d){var p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,d[0]),b=sh(gl.FRAGMENT_SHADER,d[1]);gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){throw new Error((gl.getShaderInfoLog(a)||'')+(gl.getShaderInfoLog(b)||'')+gl.getProgramInfoLog(p));}
 var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var f=gl.getActiveUniform(p,i);u[f.name]=gl.getUniformLocation(p,f.name);}return{p:p,u:u};}
var PR={};
function vao(list,idx){var v=gl.createVertexArray();gl.bindVertexArray(v);list.forEach(function(a){var b=a.buf||gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);if(!a.buf)gl.bufferData(gl.ARRAY_BUFFER,a.d,a.dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);a.buf=b;gl.enableVertexAttribArray(a.l);gl.vertexAttribPointer(a.l,a.n,a.t||gl.FLOAT,!!a.norm,a.st||0,a.o||0);if(a.div)gl.vertexAttribDivisor(a.l,a.div);});
 if(idx){var e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);}gl.bindVertexArray(null);return v;}
function tex(unit,src,o){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
 if(o&&o.f32){gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,201,201,0,gl.RED,gl.FLOAT,src);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);}
 else{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);var x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,phone?4:8);}
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;}

/* ---------- dane ---------- */
var hgt,O={};
function zt(x,y){var fx=Math.min(199.999,Math.max(0,(x+200)/2)),fy=Math.min(199.999,Math.max(0,(200-y)/2)),i=fx|0,j=fy|0,a=fx-i,b=fy-j,k=j*201+i;return (hgt[k]*(1-a)+hgt[k+1]*a)*(1-b)+(hgt[k+201]*(1-a)+hgt[k+202]*a)*b;}
function bin(u){return fetch(base+u).then(function(r){if(!r.ok)throw new Error(u);return r.arrayBuffer();});}
function img(u){return new Promise(function(ok,no){var i=new Image();i.decoding='async';i.onload=function(){ok(i);};i.onerror=no;i.src=base+u;});}
/* odcinki: [ax,ay,az, bx,by,bz, s0,s1, r,g,b,w] */
function segs(pts,off,col,wf,lift){var o=[];for(var l=0;l<off.length-1;l++){var len=0,i,D=[0];for(i=off[l];i<off[l+1]-1;i++){len+=Math.hypot(pts[i*2+2]-pts[i*2],pts[i*2+3]-pts[i*2+1]);D.push(len);}var w=wf(l);for(i=off[l];i<off[l+1]-1;i++){var x=pts[i*2],y=pts[i*2+1],X=pts[i*2+2],Y=pts[i*2+3],k=i-off[l];o.push(x,y,zt(x,y)+lift,X,Y,zt(X,Y)+lift,D[k]/len,D[k+1]/len,col[0],col[1],col[2],w);}}return new Float32Array(o);}
function lineVao(d,dyn){var a={l:0,n:3,st:48,div:1,d:d,dyn:dyn},v;var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);
 v=vao([{l:0,n:3,st:48,o:0,div:1,buf:b},{l:1,n:3,st:48,o:12,div:1,buf:b},{l:2,n:2,st:48,o:24,div:1,buf:b},{l:3,n:4,st:48,o:32,div:1,buf:b}]);return{v:v,n:d.length/12,b:b};}
var rs=11;function rnd(){rs=(rs*16807)%2147483647;return rs/2147483647;}

/* atlas lisci rysowany przy starcie: R = jasnosc listka, A = ksztalt. Komorki: 0,1 lisciaste, 2 sosna, 3 trawa */
function liscie(){var N=512,C=256,mk=function(){var c=document.createElement('canvas');c.width=c.height=N;return c.getContext('2d',{willReadFrequently:true});},A=mk(),B=mk(),i,j;
 B.fillStyle='#777';B.fillRect(0,0,N,N);
 function para(f){f(A,'#fff');f(B,null);}
 function kom(ix,iy,fn){[A,B].forEach(function(g){g.save();g.beginPath();g.rect(ix*C+3,iy*C+3,C-6,C-6);g.clip();g.translate(ix*C+C/2,iy*C+C/2);});fn();A.restore();B.restore();}
 for(j=0;j<2;j++)kom(j,0,function(){var g_=[];for(i=0;i<13;i++){var a0=i*2.4+j,r0=i?34+rnd()*40:0;g_.push([Math.cos(a0)*r0,Math.sin(a0)*r0,15+rnd()*17]);}for(i=0;i<520;i++){var t=i/520,G=g_[rnd()*13|0],r=Math.pow(rnd(),.55)*G[2]*1.55,an=rnd()*6.283,x=G[0]+Math.cos(an)*r,y=G[1]+Math.sin(an)*r,ro=an+(rnd()-.5)*2.2,l=6+rnd()*5,b=l*(.40+rnd()*.2),lu=Math.round(58+118*t+rnd()*56-28+(y-G[1])*.5);
  para(function(g,k){g.save();g.translate(x,y);g.rotate(ro);g.fillStyle=k||'rgb('+lu+','+lu+','+lu+')';g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(0,-b*1.5,l,0);g.quadraticCurveTo(0,b*1.5,-l,0);g.fill();g.restore();});}});
 kom(0,1,function(){for(i=0;i<58;i++){var t=i/58,r=Math.pow(rnd(),.55)*88*(1.05-.25*t),an=rnd()*6.283,x=Math.cos(an)*r,y=Math.sin(an)*r,q=24+rnd()*14|0;for(j=0;j<q;j++){var a2=j/q*6.283+rnd()*.2,l=13+rnd()*13,lu=Math.round(60+110*t+rnd()*60-30);
  para(function(g,k){g.strokeStyle=k||'rgb('+lu+','+lu+','+lu+')';g.lineWidth=k?2.7:2.4;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a2)*l,y+Math.sin(a2)*l);g.stroke();});}}});
 kom(1,1,function(){for(i=0;i<120;i++){var x=(rnd()-.5)*120,h=60+rnd()*150,s=(rnd()-.5)*90+x*.35,lu=Math.round(90+rnd()*110);
  para(function(g,k){g.fillStyle=k||'rgb('+lu+','+lu+','+lu+')';g.beginPath();g.moveTo(x-4,-124);g.quadraticCurveTo(x+s*.25,-124+h*.6,x+s,-124+h);g.quadraticCurveTo(x+s*.25+4,-124+h*.55,x+4,-124);g.fill();});}});
 var a=A.getImageData(0,0,N,N),b=B.getImageData(0,0,N,N);for(i=0;i<a.data.length;i+=4){a.data[i+3]=a.data[i];a.data[i]=a.data[i+1]=a.data[i+2]=b.data[i];}return a;}

/* korony: skupiska kart lisci na powierzchni kilku kul; sosny jako pietra igiel */
function las(D,B,og){var out=[],pnie=[];
 function karta(x,y,h,s,kd,ao,nx,ny,nz,c,j){var l=Math.hypot(nx,ny,nz)||1,v=.93+rnd()*.14;out.push([x,y,h,s,kd,ao,nx/l,ny/l,nz/l,c[0]*v+(j||0),c[1]*v,c[2]*v]);}
 function bar(c,t,k){var l=(c[0]+c[1]+c[2])/3,L2=(t[0]+t[1]+t[2])/3,g=Math.min(1.25,Math.max(.8,l/.34)),jes=c[0]>c[1]*1.10?.62:k;return[0,1,2].map(function(i){return Math.min(1,(c[i]/l*L2*(1-jes)+t[i]*jes)*g*(1+(rnd()-.5)*.16));});}
 for(var i=0;i<D.length;i+=8){var x=D[i]/100,y=D[i+1]/100,h=D[i+2]/100,r=D[i+3]/100,ty=D[i+4],c=[D[i+5]/1000,D[i+6]/1000,D[i+7]/1000],q=L2(x,y);if(Math.hypot(x,y)>(h>7?148:164))continue;if(!og&&Math.abs(q[0])<21&&Math.abs(q[1]-.25)<17.5)continue;
  var dd=Math.hypot(x-8,y+6),lod=(dd<62?1:dd<105?.62:.36)*(phone?.55:1),k,n,a,b,m;
  if(ty===0){c=bar(c,[.44,.53,.25],.55);n=Math.round(Math.min(520,44+r*r*32)*lod);var K=[],nb=Math.round(4+r*1.5),cz=h*.60,ch=h*.40;for(k=0;k<nb;k++){a=k*2.4+rnd();b=k?.30+rnd()*.32:0;m=rnd()*1.5-.62;K.push([Math.cos(a)*b*r*1.15,Math.sin(a)*b*r*1.15,(k?m*.62:.35)*ch,(.44+rnd()*.20)*r,(.40+rnd()*.14)*ch]);}
   for(k=0;k<n;k++){var o=K[k%nb],z=rnd()*1.7-.7,ph=rnd()*6.283,sr=Math.sqrt(1-z*z),ex=.80+rnd()*.25,px_=o[0]+Math.cos(ph)*sr*o[3]*ex,py=o[1]+Math.sin(ph)*sr*o[3]*ex,pz=o[2]+z*o[4]*ex,R=Math.hypot(px_/r,py/r,pz/ch);
    karta(x+px_,y+py,Math.max(.5,cz+pz),(.21*r+.36)*(.8+rnd()*.45)/Math.sqrt(Math.sqrt(lod)),rnd()<.5?0:1,Math.min(1,Math.max(.12,(R-.35)*1.25))*(.55+.45*Math.min(1,Math.max(0,(pz/ch+1)*.75))),Math.cos(ph)*sr*.6+px_/r*.7,Math.sin(ph)*sr*.6+py/r*.7,z*.7+pz/ch*.6+.12,c);}
   if(h>4)pnie.push([x,y,h*.62,.05+h*.016,[.36,.31,.25]]);}
  else if(h<10.5){c=bar(c,[.27,.40,.23],.6);n=Math.round(Math.min(260,34+h*r*13)*lod);r=Math.max(r,h*.24);for(k=0;k<n;k++){var t=Math.pow(rnd(),1.25),rr=r*Math.pow(1-t,.8)*(.86+.22*Math.sin(t*h*5.2+i)),ph2=rnd()*6.283,e=.62+.42*rnd();
    karta(x+Math.cos(ph2)*rr*e,y+Math.sin(ph2)*rr*e,h*(.08+.90*t),(.20*r+.27)*(1.15-.6*t)*(.8+rnd()*.4)/Math.sqrt(Math.sqrt(lod)),2,Math.min(1,.25+e*.55+t*.25),Math.cos(ph2),Math.sin(ph2),.42+t*.6,c);}karta(x,y,h*.97,.26+r*.10,2,1,0,0,1,c);}
  else{c=bar(c,[.29,.41,.25],.6);n=Math.round(Math.min(150,46+r*r*8)*lod);r=Math.max(r,1.7);for(k=0;k<n;k++){var z2=rnd(),ph3=rnd()*6.283,pr_=Math.sin(Math.min(1,.18+z2*.95)*3.05),r3=r*pr_*(.55+.5*rnd());
    karta(x+Math.cos(ph3)*r3,y+Math.sin(ph3)*r3,h*(.56+.43*z2)+Math.sin(ph3*3+i)*.35,(.24*r+.34)*(.8+rnd()*.5)/Math.sqrt(Math.sqrt(lod)),2,Math.min(1,.22+.8*z2),Math.cos(ph3)*r3/r,Math.sin(ph3)*r3/r,.25+z2*.9,c);}
   if(dd<165)pnie.push([x,y,h*.8,.10+h*.007,[.52,.36,.25]]);}
 }
 for(i=0;i<B.length;i+=8){if(!og&&phone&&i%16)continue;x=B[i]/100;y=B[i+1]/100;h=B[i+2]/100;r=B[i+3]/100;q=L2(x,y);if(!og&&Math.abs(q[0])<20&&Math.abs(q[1]-.25)<16.5)continue;c=bar([B[i+5]/1000,B[i+6]/1000,B[i+7]/1000],[.36,.47,.24],.6);n=Math.hypot(x-8,y+6)<75?11:6;for(k=0;k<n;k++){a=rnd()*6.283;z=rnd();b=Math.sqrt(1-z*z*.8)*r*.8;karta(x+Math.cos(a)*b,y+Math.sin(a)*b,h*(.25+.62*z),(.34+.22*rnd())*(phone?1.35:1)*(n<8?1.25:1),rnd()<.5?0:1,.35+.65*z,Math.cos(a)*b,Math.sin(a)*b,.3+z,c);}}
 return{k:out,p:pnie};}
var OG=[[-14.5,11.2,5.4,1.9,0],[-15.6,-10.2,4.2,1.5,0],[14.6,-11,5.0,1.8,0]];
function ogrod(){var D=[],B=[],i,q;OG.forEach(function(o){q=L(o[0],o[1]);D.push(q[0]*100,q[1]*100,o[2]*100,o[3]*100,o[4],360,440,220);});
 function kz(a,b,h,r){q=L(a,b);B.push(q[0]*100,q[1]*100,h*100,r*100,2,300,400,190);}
 for(i=-18.2;i<18.4;i+=.62)kz(i,-14.2,1.25,.62);for(i=-13.6;i<15;i+=.62)kz(-18.2,i,1.25,.62);[[-8.9,-9.3],[-1.4,-9.2],[.2,-7.6],[4.6,-7.7],[7,-3.8],[9.6,-3.7],[-10.2,1.2],[-10.1,-4.7]].forEach(function(p,i){kz(p[0],p[1],.8+i%3*.2,.55);});
 return las(D,B,1).k;}
function trawa(out,mask){var n=phone?3500:15000,i=0,g=0;while(i<n&&g++<n*4){var a=rnd()*6.283,r=Math.sqrt(rnd())*(phone?70:88),x=6+Math.cos(a)*r,y=-14+Math.sin(a)*r,p=mask(x,y);if(p[0]>104||p[1]>70)continue;i++;out.push([x,y,0,.15+rnd()*.17,3,1,0,0,1,.5,.5,.5]);}}
function L2(x,y){x-=C0[0];y-=C0[1];return[x*U[0]+y*U[1],x*V[0]+y*V[1]];}
function karty(o){var n=o.length,ab=new ArrayBuffer(n*20),s=new Int16Array(ab),u=new Uint8Array(ab),b=new Int8Array(ab),i;for(i=0;i<n;i++){var q=o[i],k=i*20,j=i*10;s[j]=q[0]*100;s[j+1]=q[1]*100;s[j+2]=q[2]*100;s[j+3]=zt(q[0],q[1])*100;u[k+8]=Math.min(255,q[3]*60);u[k+9]=rnd()*255;u[k+10]=q[4];u[k+11]=q[5]*255;b[k+12]=q[6]*127;b[k+13]=q[7]*127;b[k+14]=q[8]*127;b[k+15]=127;for(var c=0;c<3;c++)u[k+16+c]=Math.max(0,Math.min(255,q[9+c]*255));u[k+19]=rnd()*255;}
 var B=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,B);gl.bufferData(gl.ARRAY_BUFFER,ab,gl.STATIC_DRAW);return{n:n,ab:ab,B:B,v:vao([{l:0,n:4,t:gl.SHORT,st:20,o:0,div:1,buf:B},{l:1,n:4,t:gl.UNSIGNED_BYTE,norm:true,st:20,o:8,div:1,buf:B},{l:2,n:4,t:gl.BYTE,norm:true,st:20,o:12,div:1,buf:B},{l:3,n:4,t:gl.UNSIGNED_BYTE,norm:true,st:20,o:16,div:1,buf:B}])};}

/* siatka bryl: wierzcholek = poz3+grunt, normalna+material, u,v,dlugosc,ziarno, kolor */
function Siatka(){this.d=[];}
Siatka.prototype.q=function(p,uv,len,sd,c,id,g){var a=p[0],b=p[1],d=p[p.length-1],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(n[0],n[1],n[2])||1;for(var t=1;t<p.length-1;t++)[0,t,t+1].forEach(function(i){this.d.push(p[i][0],p[i][1],p[i][2],g,n[0]/l,n[1]/l,n[2]/l,id,uv[i][0],uv[i][1],len,sd,c[0],c[1],c[2]);},this);};
Siatka.prototype.v=function(){var d=new Float32Array(this.d),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return{n:d.length/15,v:vao([{l:0,n:4,st:60,o:0,buf:b},{l:1,n:4,st:60,o:16,buf:b},{l:2,n:4,st:60,o:32,buf:b},{l:3,n:3,st:60,o:48,buf:b}])};};
/* prosta bryla domu w ukladzie wlasnym: P(a,b,z), a wzdluz kalenicy */
function bryla(M,P,A,B,e,r,typ,g,sd,W,R,F){
 function sc(a0,b0,a1,b1,z0,z1,c,id){var l=Math.hypot(a1-a0,b1-b0);M.q([P(a0,b0,z0),P(a1,b1,z0),P(a1,b1,z1),P(a0,b0,z1)],[[0,z0],[l,z0],[l,z1],[0,z1]],l,sd,c,id||0,g);}
 var o=.5,i;
 sc(-A,-B,A,-B,-.5,e,W);sc(A,B,-A,B,-.5,e,W);sc(A,-B,A,B,-.5,e,W);sc(-A,B,-A,-B,-.5,e,W);
 if(typ===0){var t=e+.32;M.q([P(-A-.12,-B-.12,t-.05),P(A+.12,-B-.12,t-.05),P(A+.12,B+.12,t-.05),P(-A-.12,B+.12,t-.05)],[[0,0],[0,0],[0,0],[0,0]],2,.1,[.50,.51,.51],5,g);[[-1,-1,1,-1],[1,1,-1,1],[1,-1,1,1],[-1,1,-1,-1]].forEach(function(q){sc(q[0]*(A+.13),q[1]*(B+.13),q[2]*(A+.13),q[3]*(B+.13),e-.06,t+.06,F,5);});return;}
 var s=(r-e)/B,z=e-o*s,A2=A+o,B2=B+o,k=typ===2?Math.max(.4,A-B*.92):A2,H=Math.hypot(B2,r-z);
 [[1],[-1]].forEach(function(q){var y=q[0];M.q([P(-A2*y,-B2*y,z),P(A2*y,-B2*y,z),P(k*y,0,r),P(-k*y,0,r)],[[0,0],[2*A2,0],[A2+k,H],[A2-k,H]],2*A2,sd,R,1,g);
  if(typ===2)M.q([P(A2*y,-B2*y,z),P(A2*y,B2*y,z),P(k*y,0,r)],[[0,0],[2*B2,0],[B2,H]],5,.1,R,1,g);
  else{M.q([P(A*y,-B*y,e),P(A*y,B*y,e),P(A*y,0,r-.1)],[[0,e],[2*B,e],[B,r]],1.5,sd,W,0,g);[-1,1].forEach(function(h){var a=[P(A2*y,B2*h,z-.2),P(A2*y,B2*h,z+.02),P(A2*y,0,r+.02),P(A2*y,0,r-.2)];if(h*y>0)a.reverse();M.q(a,[[0,3],[0,3],[0,3],[0,3]],1,.1,F,5,g);});}
  sc(-A2*y,-B2*y,A2*y,-B2*y,z-.2,z+.03,F,5);if(typ===2)sc(A2*y,-B2*y,A2*y,B2*y,z-.2,z+.03,F,5);});
 if(A>3){var ca=A*.35*(sd>.5?1:-1),cb=B*.28,c0_=e+(r-e)*.5;[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]].forEach(function(q){sc(ca+q[0]*.34,cb+q[1]*.34,ca+q[2]*.34,cb+q[3]*.34,c0_,r+.75,[.62,.50,.44],5);});M.q([P(ca-.4,cb-.4,r+.78),P(ca+.4,cb-.4,r+.78),P(ca+.4,cb+.4,r+.78),P(ca-.4,cb+.4,r+.78)],[[0,3],[0,3],[0,3],[0,3]],1,.1,[.35,.35,.35],5,g);}
}
function wies(D,pnie){var M=new Siatka(),RK=[[.66,.33,.23],[.43,.33,.29],[.30,.32,.35],[.60,.60,.59]],WK=[[.93,.91,.86],[.90,.86,.77],[.94,.93,.91],[.84,.82,.78],[.91,.88,.83]];
 for(var i=0;i<D.length;i+=12){var c=[D[i]/100,D[i+1]/100],e=[D[i+2]/1e4,D[i+3]/1e4],g=D[i+6]/100,h=D[i+11],sd=((h*37)%100)/100+.003;(function(c,e,g){bryla(M,function(a,b,z){return[c[0]+a*e[0]-b*e[1],c[1]+a*e[1]+b*e[0],g+z];},D[i+4]/100,D[i+5]/100,D[i+7]/100,D[i+8]/100,D[i+9],g,sd,WK[h%5],RK[D[i+10]],[.90,.89,.87]);})(c,e,g);}
 pnie.forEach(function(p){var g=zt(p[0],p[1]);for(var k=0;k<5;k++){var a=k*1.2566,b=a+1.2566,r=p[3],t=r*.45;M.q([[p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r,g-.2],[p[0]+Math.cos(b)*r,p[1]+Math.sin(b)*r,g-.2],[p[0]+Math.cos(b)*t,p[1]+Math.sin(b)*t,g+p[2]],[p[0]+Math.cos(a)*t,p[1]+Math.sin(a)*t,g+p[2]]],[[0,3],[0,3],[0,3],[0,3]],1,.1,p[4],5,g);}});
 return M.v();}

/* tachimetr na statywie, wysokosc = 1, luneta patrzy w +x, os obrotu lunety na z=.80 */
function tachimetr(){var d=[],SZ=[.90,.91,.89],CI=[.10,.155,.135],CZ=[.88,.16,.06],DR=[.86,.64,.34],ST_=[.55,.58,.58];
 function w(p,n,c,g,s){d.push(p[0],p[1],p[2],g,n[0],n[1],n[2],c[0],c[1],c[2],s);}
 function nrm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l];}
 function x(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
 /* walec, stozek albo listwa (n=4) miedzy punktami, z denkami */
 function wal(a,b,r0,r1,n,c,g,s,h){var u=nrm([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),e=nrm(x(u,h||(Math.abs(u[2])>.9?[1,0,0]:[0,0,1]))),f=x(u,e),i,pl=n<6,of=pl?.5:0;
  function k(j){var t=(j+of)/n*6.28319,C=Math.cos(t),D=Math.sin(t);return[e[0]*C+f[0]*D,e[1]*C+f[1]*D,e[2]*C+f[2]*D];}
  function q(o,r,m){return[o[0]+m[0]*r,o[1]+m[1]*r,o[2]+m[2]*r];}
  for(i=0;i<n;i++){var A=k(i),B=k(i+1),M=nrm([A[0]+B[0],A[1]+B[1],A[2]+B[2]]),NA=pl?M:A,NB=pl?M:B,a0=q(a,r0,A),a1=q(a,r0,B),b0=q(b,r1,A),b1=q(b,r1,B),v=[-u[0],-u[1],-u[2]];
   w(a0,NA,c,g,s);w(a1,NB,c,g,s);w(b1,NB,c,g,s);w(a0,NA,c,g,s);w(b1,NB,c,g,s);w(b0,NA,c,g,s);
   if(r0)w(a,v,c,g,s),w(a1,v,c,g,s),w(a0,v,c,g,s);if(r1)w(b,u,c,g,s),w(b0,u,c,g,s),w(b1,u,c,g,s);}}
 /* bryla o scietych krawedziach: srodek, polowy wymiarow, sciecie */
 function sk(o,h,f,c,g,s){var S=[-1,1],i,j,k;function P(a,b){return[o[0]+a[0]*(h[0]-(b===0?0:f)),o[1]+a[1]*(h[1]-(b===1?0:f)),o[2]+a[2]*(h[2]-(b===2?0:f))];}
  function t(p){var n=x([p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]],[p[2][0]-p[0][0],p[2][1]-p[0][1],p[2][2]-p[0][2]]),m=[0,1,2].map(function(z){return(p[0][z]+p[1][z]+p[2][z])/3-o[z];});n=nrm(n);if(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]<0)n=[-n[0],-n[1],-n[2]];for(var z=1;z<p.length-1;z++)w(p[0],n,c,g,s),w(p[z],n,c,g,s),w(p[z+1],n,c,g,s);}
  function V(ax,a,b,e){var r=[0,0,0];r[ax]=a;r[(ax+1)%3]=b;r[(ax+2)%3]=e;return r;}
  for(i=0;i<3;i++)S.forEach(function(a){t([P(V(i,a,-1,-1),i),P(V(i,a,1,-1),i),P(V(i,a,1,1),i),P(V(i,a,-1,1),i)]);S.forEach(function(b){t([P(V(i,a,b,-1),i),P(V(i,a,b,1),i),P(V(i,a,b,1),(i+1)%3),P(V(i,a,b,-1),(i+1)%3)]);});});
  S.forEach(function(a){S.forEach(function(b){S.forEach(function(e){var r=[a,b,e];t([P(r,0),P(r,1),P(r,2)]);});});});}
 var i,a,C,D;
 /* statyw */
 for(i=0;i<3;i++){a=1.72+i*2.0944;C=Math.cos(a);D=Math.sin(a);var T=[C*.075,D*.075,.555],F=[C*.33,D*.33,0],bo=[-D,C,0],m=function(t,o){return[T[0]+(F[0]-T[0])*t+bo[0]*o,T[1]+(F[1]-T[1])*t+bo[1]*o,T[2]+(F[2]-T[2])*t];};
  [-.031,.031].forEach(function(o){wal(m(0,o),m(.60,o*.8),.0165,.0165,4,DR,0,.15,bo);});
  wal(m(.40,0),m(.95,0),.0175,.0155,4,DR,0,.15,bo);wal(m(.53,0),m(.63,0),.044,.040,4,CZ,0,.12,bo);wal(m(-.03,0),m(.07,0),.045,.043,4,CI,0,.12,bo);wal(m(.93,0),m(1.02,0),.024,.004,10,CI,0,.5);}
 wal([0,0,.545],[0,0,.578],.098,.098,28,CZ,0,.5);
 /* spodarka ze srubami */
 wal([0,0,.578],[0,0,.592],.080,.080,24,CI,0,.4);for(i=0;i<3;i++){a=.7+i*2.0944;wal([Math.cos(a)*.062,Math.sin(a)*.062,.590],[Math.cos(a)*.062,Math.sin(a)*.062,.618],.024,.024,12,ST_,0,.8);}wal([0,0,.616],[0,0,.636],.082,.086,24,CI,0,.4);
 /* alidada: podstawa z klawiatura, dwa ramiona, uchwyt */
 sk([0,0,.662],[.082,.128,.030],.012,CI,1,.4);
 [-1,1].forEach(function(y){sk([0,y*.101,.785],[.066,.029,.118],.016,SZ,1,.5);sk([0,y*.131,.800],[.040,.006,.062],.004,CZ,1,.5);wal([0,y*.13,.80],[0,y*.150,.80],.022,.020,16,CI,1,.5);sk([0,y*.101,.925],[.026,.017,.030],.006,CI,1,.4);sk([y*.090,0,.690],[.012,.074,.040],.006,CI,1,.4);sk([y*.1025,0,.698],[.002,.052,.021],.001,[.55,.72,.70],1,2);});
 sk([0,0,.957],[.024,.120,.014],.008,CI,1,.5);
 /* luneta */
 wal([-.075,0,.80],[.055,0,.80],.044,.050,24,SZ,2,.6);wal([.055,0,.80],[.118,0,.80],.057,.060,28,CI,2,.6);wal([.1185,0,.80],[.1195,0,.80],.047,.047,24,SZ,2,2);wal([-.125,0,.80],[-.075,0,.80],.026,.036,18,CI,2,.5);wal([-.140,0,.80],[-.125,0,.80],.030,.030,18,CI,2,.5);sk([-.005,0,.862],[.040,.010,.010],.004,CI,2,.4);wal([.020,0,.80],[.032,0,.80],.0525,.0525,24,CZ,2,.5);
 var f=new Float32Array(d),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,f,gl.STATIC_DRAW);O.ta={n:f.length/11,v:vao([{l:0,n:4,st:44,o:0,buf:b},{l:1,n:3,st:44,o:16,buf:b},{l:2,n:4,st:44,o:28,buf:b}])};}

function dom(){ /* dom, ktory powstaje na dzialce: parter z dachem dwuspadowym i garaz */
 var g0=0;FOOT.forEach(function(f){var q=L(f[0],f[1]);g0+=zt(q[0],q[1])/FOOT.length;});O.g0=g0;
 var W=[.95,.94,.92],R=[.36,.375,.40],G=[.2,.2,.2],B=[.66,.46,.30],F=[.20,.21,.22],M=new Siatka(),e=3.05,r=6.7,E=[];
 function P0(a,b,z){var q=L(a,b);return[q[0],q[1],g0+z];}
 function PD(a,b,z){return P0(-2+a,-2+b,z);}
 function sc(a0,b0,a1,b1,z0,z1,c,id,sd){var l=Math.hypot(a1-a0,b1-b0),u=id===2?0:z0;M.q([P0(a0,b0,z0),P0(a1,b1,z0),P0(a1,b1,z1),P0(a0,b0,z1)],[[0,u],[l,u],[l,u+z1-z0],[0,u+z1-z0]],l,id===2?z1-z0:sd||.2,c,id||0,g0);}
 bryla(M,PD,7,4.5,e,r,1,g0,9,W,R,F);
 var z=3.25;sc(11.5,4,5,4,-.4,z,B,3);sc(5,4,5,2.5,-.4,z,B,3);sc(11.5,-2.5,11.5,4,-.4,z,W);sc(5,-2.5,11.5,-2.5,-.4,z,W);
 M.q([P0(4.9,4.1,z),P0(4.9,-2.6,z),P0(11.6,-2.6,z),P0(11.6,4.1,z)],[[0,3],[0,3],[0,3],[0,3]],1,.1,[.56,.57,.57],5,g0);
 [[11.6,4.1,4.9,4.1],[11.6,-2.6,11.6,4.1],[4.9,-2.6,11.6,-2.6]].forEach(function(q){sc(q[0],q[1],q[2],q[3],z-.12,z+.3,F,5);});
 var s=.045;function ok(a0,b0,a1,b1,z0,z1){sc(a0,b0,a1,b1,z0,z1,G,2);}
 ok(-5.6,2.5+s,-7.8,2.5+s,.9,2.4);ok(-2.4,2.5+s,-4.4,2.5+s,.9,2.4);sc(-.9,2.5+s,-2.1,2.5+s,0,2.3,B,3);ok(3.6,2.5+s,.6,2.5+s,.9,2.4);sc(10.9,4+s,5.8,4+s,.02,2.5,[.36,.38,.40],3);
 ok(-8,-6.5-s,-3.4,-6.5-s,.08,2.42);ok(-2.2,-6.5-s,-.4,-6.5-s,.9,2.42);ok(1,-6.5-s,3.6,-6.5-s,.9,2.42);
 ok(-9-s,-.6,-9-s,-3.4,.08,2.42);ok(-9-s,-1.1,-9-s,-2.9,3.4,4.9);ok(5+s,-5.6,5+s,-3.6,.9,2.42);ok(6.4,-2.5-s,10.1,-2.5-s,.9,2.3);
 sc(-3.3,-6.5-s,-2.35,-6.5-s,.0,2.7,B,3);
 O.hm=M.v();
 /* krawedzie bryly: rysuja sie przed scianami */
 function k(a,b,s0,s1,w){E.push(a[0],a[1],a[2],b[0],b[1],b[2],s0,s1,.91,.22,.09,w||1.7);}
 FOOT.forEach(function(f,i){var n=FOOT[(i+1)%8],t=i/8*.3;k(P0(f[0],f[1],0),P0(n[0],n[1],0),t,t+.04);k(P0(f[0],f[1],0),P0(f[0],f[1],i>2&&i<7?z:e),.3+i*.02,.5+i*.02);});
 var o=.5,s2=(r-e)/4.5,z2=e-o*s2;[[-9.5,3],[-9.5,-7],[5.5,3],[5.5,-7]].forEach(function(q,i){k(P0(q[0],q[1],z2),P0(q[0],-2,r),.62+i*.02,.86);});k(P0(-9.5,-2,r),P0(5.5,-2,r),.84,1);k(P0(-9.5,-7,z2),P0(5.5,-7,z2),.55,.75);k(P0(-9.5,3,z2),P0(5.5,3,z2),.55,.75);
 [[5,4,11.5,4],[11.5,4,11.5,-2.5],[11.5,-2.5,5,-2.5]].forEach(function(q,i){k(P0(q[0],q[1],z+.3),P0(q[2],q[3],z+.3),.5+i*.06,.62+i*.06);});
 O.he=lineVao(new Float32Array(E));}

function build(r){
 var ab=r[0],n=new DataView(ab).getUint32(0,true),hd=JSON.parse(new TextDecoder().decode(new Uint8Array(ab,4,n))),o0=4+n,i,j;
 function part(k,T){var b=hd.b[k];return new T(ab.slice(o0+b[0],o0+b[0]+b[1]));}
 var gr=part('teren',Uint16Array);hgt=new Float32Array(gr.length);for(i=0;i<gr.length;i++)hgt[i]=gr[i]/1000;
 var vt=new Float32Array(201*201*6),ix=new Uint32Array(200*200*6),c=0;
 for(j=0;j<201;j++)for(i=0;i<201;i++){var k=j*201+i,x=i*2-200,y=200-j*2,dx=(hgt[j*201+Math.min(200,i+1)]-hgt[j*201+Math.max(0,i-1)])/4,dz=(hgt[Math.min(200,j+1)*201+i]-hgt[Math.max(0,j-1)*201+i])/4,l=Math.hypot(dx,1,dz);vt.set([x,y,hgt[k],-dx/l,1/l,-dz/l],k*6);}
 for(j=0;j<200;j++)for(i=0;i<200;i++){var a=j*201+i;ix.set([a,a+201,a+1,a+1,a+201,a+202],c);c+=6;}
 var gb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,gb);gl.bufferData(gl.ARRAY_BUFFER,vt,gl.STATIC_DRAW);O.g={n:c,v:vao([{l:0,n:3,st:24,o:0,buf:gb},{l:1,n:3,st:24,o:12,buf:gb}],ix)};
 var cm=function(a){var f=new Float32Array(a.length);for(var i=0;i<a.length;i++)f[i]=a[i]/100;return f;};
 tex(0,r[1]);tex(1,r[2]);tex(2,r[3]);tex(4,liscie());
 var mc=document.createElement('canvas');mc.width=mc.height=512;var mg=mc.getContext('2d',{willReadFrequently:true});mg.drawImage(r[3],0,0,512,512);var md=mg.getImageData(0,0,512,512).data;
 var dz=part('drzewa',Int16Array),ls=las(dz,part('krzewy',Int16Array));O.dz=ls.k;O.t=[karty(ls.k)];var tr=[];trawa(tr,function(x,y){var i=((((200-y)/400*512)|0)*512+((x+200)/400*512|0))*4;return[md[i],md[i+1]];});O.tr=karty(tr);
 O.og=karty(ogrod());O.w=wies(part('bryly',Int16Array),ls.p);
 var z=hd.isoZ;O.iso=lineVao(segs(cm(part('iso',Int16Array)),hd.isoO,[.66,.42,.24],function(l){return Math.abs(z[l]-Math.round(z[l]))<.01?1.55:.75;},.12));
 O.dr=lineVao(segs(cm(part('drogi',Int16Array)),hd.drogiO,[.30,.33,.32],function(){return 1.1;},.14));
 O.bd=lineVao(segs(cm(part('domy',Int16Array)),hd.domyO,[.13,.16,.15],function(){return 1.5;},.16));
 /* przykladowe granice dzialek w srodku pola */
 var gran=[[L(-19,-15),L(-19,-46)],[L(19,-15),L(19,-44)],[L(-19,-15),L(19,-15)],[L(19,-15),L(52,-15)],[L(19,15.5),L(44,15.5)],[L(-19,-15),L(-36,-15)]],gp=[],go=[0];gran.forEach(function(g){for(var t=0;t<=12;t++){gp.push(g[0][0]+(g[1][0]-g[0][0])*t/12,g[0][1]+(g[1][1]-g[0][1])*t/12);}go.push(gp.length/2);});O.gr=lineVao(segs(gp,go,[.20,.24,.22],function(){return 1.2;},.18));
 var pp=[];for(i=0;i<=4;i++){var A=PLOT[i%4],B=PLOT[(i+1)%4];if(i<4)for(var t=0;t<14;t++)pp.push(A[0]+(B[0]-A[0])*t/14,A[1]+(B[1]-A[1])*t/14);else pp.push(A[0],A[1]);}O.pl=lineVao(segs(pp,[0,pp.length/2],[.91,.22,.09],function(){return 3;},.2));
 var os=hd.osie,ne=[],col=[],nn=[];[[1.1,[.05,.25,.85]],[-.2,[.50,.22,.05]],[-1.4,[.78,.66,0]],[2.2,[.90,.10,.10]],[-2.4,[.95,.50,.05]]].forEach(function(z,zi){os.forEach(function(l,li_){if((zi===4&&li_===3)||(li_>3))return;var o=[];for(var i=0;i<l.length;i+=2){var j=Math.min(l.length-4,Math.max(0,i-2)),dx=l[j+(i>1&&i<l.length-2?4:2)]-l[j],dy=l[j+(i>1&&i<l.length-2?4:2)+1]-l[j+1],q=Math.hypot(dx,dy)||1;o.push(l[i]-dy/q*z[0],l[i+1]+dx/q*z[0]);}ne.push([o,z[1]]);});});
 var nd=[];ne.forEach(function(q){var f=segs(q[0],[0,q[0].length/2],q[1],function(){return 1.25;},.15);for(var i=0;i<f.length;i++)nd.push(f[i]);});O.net=lineVao(new Float32Array(nd));
 var pd=[];[[[-3.2,2.5],[-3.2,17],[-3.2,24.6],[.05,.25,.85]],[[-1.4,2.5],[-1.4,17],[-1.4,23.2],[.50,.22,.05]],[[3.2,2.5],[3.2,10],[3.2,25.6],[.90,.10,.10]]].forEach(function(q){var a=[];for(var t=0;t<=10;t++){var z=q[2][1]+(q[0][1]-q[2][1])*t/10,y=L(q[0][0]+Math.sin(t*.31)*.25,z);a.push(y[0],y[1]);}var f=segs(a,[0,11],q[3],function(){return 2.2;},.22);for(var i=0;i<f.length;i++)pd.push(f[i]);});O.prz=lineVao(new Float32Array(pd));
 var kn=dz.length/8,ko=new Float32Array(kn*3),kg=new Float32Array(kn);for(i=0;i<kn;i++){ko[i*3]=dz[i*8]/100;ko[i*3+1]=dz[i*8+1]/100;ko[i*3+2]=Math.min(25,dz[i*8+2]/100);var lq=L2(ko[i*3],ko[i*3+1]);if(Math.abs(lq[0])<21&&Math.abs(lq[1])<17.5)ko[i*3]=999;kg[i]=zt(ko[i*3],ko[i*3+1]);}O.k={n:kn,v:vao([{l:0,n:3,d:ko},{l:1,n:1,d:kg}])};
 O.dyn=lineVao(new Float32Array(12*160),true);
 /* cele pomiaru: naroza domow i drzewa, do ktorych siega promien podczas zdejmowania mapy */
 O.ray=[];var bp=cm(part('domy',Int16Array));O.m=[];for(i=0;i<hd.domyO.length-1;i++){var sx=0,sy=0,nq=hd.domyO[i+1]-hd.domyO[i]-1,ar=0;for(j=hd.domyO[i];j<hd.domyO[i+1]-1;j++){sx+=bp[j*2]/nq;sy+=bp[j*2+1]/nq;ar+=(bp[j*2]*bp[j*2+3]-bp[j*2+2]*bp[j*2+1])/2;}if(Math.abs(ar)>75&&Math.hypot(sx,sy)<(phone?70:105))O.m.push([sx,sy]);}for(i=0;i<bp.length/2;i+=5){var bx2=bp[i*2],by2=bp[i*2+1];if(Math.hypot(bx2,by2)<120)O.ray.push([bx2,by2,zt(bx2,by2)+2.6]);}for(i=0;i<ko.length/3;i+=9){if(Math.hypot(ko[i*3],ko[i*3+1])<110)O.ray.push([ko[i*3],ko[i*3+1],zt(ko[i*3],ko[i*3+1])+ko[i*3+2]*.6]);}
 O.ray.forEach(function(q){q.push(Math.hypot(q[0]-ST[0],q[1]-ST[1]));});
 O.hgt=hgt;dom();tachimetr();cienie();
}
/* jedna mapa cieni dla calej okolicy, liczona raz */
function macierz(s,R){var f=s.map(function(x){return -x;}),u=Math.abs(s[1])>.98?[0,0,1]:[0,1,0],x=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]],l=Math.hypot(x[0],x[1],x[2]);x=x.map(function(v){return v/l;});var y=[x[1]*f[2]-x[2]*f[1],x[2]*f[0]-x[0]*f[2],x[0]*f[1]-x[1]*f[0]],k=1/R,z=1/260;O.lx=x;O.ly=y;return new Float32Array([x[0]*k,y[0]*k,f[0]*z,0,x[1]*k,y[1]*k,f[1]*z,0,x[2]*k,y[2]*k,f[2]*z,0,0,0,0,1]);}
var SN=[-.80,.565,-.205],LM;
function cienie(){var N=2048,t=gl.createTexture();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,N,N,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE]].forEach(function(p){gl.texParameteri(gl.TEXTURE_2D,p[0],p[1]);});
 var l=Math.hypot(SN[0],SN[1],SN[2]);LM=macierz(SN.map(function(v){return v/l;}),205);var f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);var cb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,cb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.RGBA8,N,N);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,cb);rzut(N,LM);
 /* cien kazdej karty lisci liczony raz, na procesorze: miekki i bez kosztu w trakcie ruchu */
 var px=new Uint8Array(N*N*4);gl.readPixels(0,0,N,N,gl.RGBA,gl.UNSIGNED_BYTE,px);var K=O.t[0],s=new Int16Array(K.ab),b=new Int8Array(K.ab),m=LM,by=1.25;for(var i=0;i<K.n;i++){var j=i*10,x=s[j]/100+SN[0]*by,y=(s[j+2]+s[j+3])/100+SN[1]*by,z=-s[j+1]/100+SN[2]*by,X=((m[0]*x+m[4]*y+m[8]*z)*.5+.5)*N|0,Y=((m[1]*x+m[5]*y+m[9]*z)*.5+.5)*N|0,Z=(m[2]*x+m[6]*y+m[10]*z)*.5+.5,h=0;for(var u=-2;u<3;u++)for(var v=-2;v<3;v++){var q=((Y+v*5)*N+X+u*5)*4,d=px[q+3]?px[q]/255+px[q+1]/65025+px[q+2]/16581375:1;if(!(d<Z-.0005))h++;}b[i*20+15]=h/25*127;}
 gl.bindBuffer(gl.ARRAY_BUFFER,K.B);gl.bufferData(gl.ARRAY_BUFFER,K.ab,gl.STATIC_DRAW);K.ab=null;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);gl.deleteRenderbuffer(cb);}
function rzut(N,m){gl.viewport(0,0,N,N);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);var a=VP,b=eye,c=RT,d=UP;VP=m;eye=[0,0,0];RT=O.lx;UP=O.ly;front=-60;back=-60;O.dm=0;O.time=0;O.lawn=0;O.solid=0;gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);use('bcien');gl.bindVertexArray(O.w.v);gl.drawArrays(gl.TRIANGLES,0,O.w.n);gl.disable(gl.CULL_FACE);use('tcien');gl.bindVertexArray(O.t[0].v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,O.t[0].n);VP=a;eye=b;RT=c;UP=d;gl.disable(gl.POLYGON_OFFSET_FILL);}

/* ---------- kamera ---------- */
var K=[ /* p, cel x,y,z, odleglosc, kurs, pochylenie, przesuniecie kadru x,y */
 [0,   8,  6,8, 166, 14, 14.5, .08,-.37],
 [.13, 7,  2,5, 172, 13, 21,  .12,-.36],
 [.36, 8, -4,2, 226,  8, 60,  .26,-.06],
 [.50,10, -8,2, 168, 12, 73,  .30,-.02],
 [.66,11,-10,2,  78, 28, 40,  .32,-.06],
 [.80,11, -9,3,  66, 38, 25,  .32,-.12],
 [1,  11, -6,5,  86, 50, 13.5,.24,-.31]];
var KM=[
 [0,   8,  8,8, 200, 14, 16.5,.0,-.40],
 [.13, 7,  4,5, 208, 13, 23,  .0,-.43],
 [.36, 8, -2,2, 256,  8, 61,  .0,-.28],
 [.50,10, -8,2, 200, 12, 74,  .0,-.28],
 [.66,11,-10,2, 108, 28, 43,  .0,-.28],
 [.80,11, -9,3,  94, 38, 29,  .0,-.30],
 [1,  10, -5,5, 108, 50, 16.5,.0,-.47]];
function key(T,p){var n=T.length,i=0;while(i<n-2&&p>T[i+1][0])i++;var a=T[i],b=T[i+1],h=b[0]-a[0],t=(p-a[0])/h,t2=t*t,t3=t2*t,o=[];for(var k=1;k<a.length;k++){var ma=i>0?(b[k]-T[i-1][k])/(b[0]-T[i-1][0]):0,mb=i<n-2?(T[i+2][k]-a[k])/(T[i+2][0]-a[0]):0;o.push((2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*h*ma+(-2*t3+3*t2)*b[k]+(t3-t2)*h*mb);}return o;}
function mul(a,b){var o=new Float32Array(16);for(var i=0;i<4;i++)for(var j=0;j<4;j++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s;}return o;}
var RT=[1,0,0],UP=[0,1,0],VP=new Float32Array(16),eye=[0,0,0],W=1,H=1,dpr=1,px=1,FOV=34*Math.PI/180;
function cam(p,t){var asp=W/H,q=key(asp<.85?KM:K,p),calm=still?0:1,yaw=(q[4]+Math.sin(t*.13)*1.1*calm)*Math.PI/180,pit=(q[5]+Math.sin(t*.19+1)*.35*calm)*Math.PI/180,d=q[3];if(asp>=.85&&asp<1.4)d*=1.4/asp*.9+.1;
 var f=[Math.sin(yaw)*Math.cos(pit),-Math.sin(pit),-Math.cos(yaw)*Math.cos(pit)],T=[q[0],q[2]+zt(q[0],q[1]),-q[1]];eye=[T[0]-f[0]*d,T[1]-f[1]*d,T[2]-f[2]*d];
 var s=[-f[2],0,f[0]],l=Math.hypot(s[0],s[2]);s=[s[0]/l,0,s[2]/l];var u=[s[1]*f[2]-s[2]*f[1],s[2]*f[0]-s[0]*f[2],s[0]*f[1]-s[1]*f[0]];
 RT=s;UP=u;var v=new Float32Array([s[0],u[0],-f[0],0,s[1],u[1],-f[1],0,s[2],u[2],-f[2],0,-(s[0]*eye[0]+s[1]*eye[1]+s[2]*eye[2]),-(u[0]*eye[0]+u[1]*eye[1]+u[2]*eye[2]),f[0]*eye[0]+f[1]*eye[1]+f[2]*eye[2],1]);
 var g=1/Math.tan(FOV/2),n=3,fr=1100,P=new Float32Array(16);P[0]=g/asp;P[5]=g;P[8]=-q[6];P[9]=-q[7];P[10]=-(fr+n)/(fr-n);P[11]=-1;P[14]=-2*fr*n/(fr-n);
 VP=mul(P,v);px=g*H*dpr/2;}
function pr(x,y,z){var X=x,Y=z,Z=-y,w=VP[3]*X+VP[7]*Y+VP[11]*Z+VP[15];return[(VP[0]*X+VP[4]*Y+VP[8]*Z+VP[12])/w*.5+.5,.5-(VP[1]*X+VP[5]*Y+VP[9]*Z+VP[13])/w*.5,w];}
function ss(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);}
function li(a,b,x){return Math.min(1,Math.max(0,(x-a)/(b-a)));}

/* ---------- rysowanie ---------- */
var front=0,back=0;
function use(n){var q=PR[n];gl.useProgram(q.p);var u=q.u;if(u.uVP)gl.uniformMatrix4fv(u.uVP,false,VP);if(u.uEye)gl.uniform3fv(u.uEye,eye);if(u.uFront)gl.uniform1f(u.uFront,front);if(u.uBack)gl.uniform1f(u.uBack,back);if(u.uT)gl.uniform1f(u.uT,O.time);if(u.uPx)gl.uniform1f(u.uPx,px);if(u.uR){gl.uniform3fv(u.uR,RT);gl.uniform3fv(u.uU,UP);}if(u.uRos)gl.uniform1f(u.uRos,O.ros===undefined?-1:O.ros);if(u.uLM)gl.uniformMatrix4fv(u.uLM,false,LM);if(u.uS)gl.uniform1i(u.uS,3);if(u.uL)gl.uniform1i(u.uL,4);if(u.uDom)gl.uniform1f(u.uDom,O.dm||0);if(u.uCut)gl.uniform1f(u.uCut,O.cut||0);if(u.uSt)gl.uniform2f(u.uSt,ST[0],ST[1]);if(u.uC0)gl.uniform2f(u.uC0,C0[0],C0[1]);if(u.uA)gl.uniform1i(u.uA,0);if(u.uB)gl.uniform1i(u.uB,1);if(u.uM)gl.uniform1i(u.uM,2);if(u.uG0)gl.uniform1f(u.uG0,O.g0);if(u.uLawn)gl.uniform1f(u.uLawn,O.lawn);if(u.uSolid)gl.uniform1f(u.uSolid,O.solid);if(u.uRes)gl.uniform2f(u.uRes,W*dpr,H*dpr);return u;}
function lines(u,o,mode,pg,al,w){if(!o.n||al<=0)return;gl.uniform1f(u.uMode,mode);gl.uniform1f(u.uProg,pg);gl.uniform1f(u.uAl,al);gl.uniform1f(u.uW,dpr*(w||1));gl.bindVertexArray(o.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,o.n);}
/* przyrzad: wielkosc na ekranie prawie stala (jak znak na mapie), glowica obraca sie do mierzonego punktu */
var TA={z:0,k:1,al:1,yaw:2.2,pit:0,cel:null,t:0};
function ustaw(p,t){var z=zt(ST[0],ST[1]),w=pr(ST[0],ST[1],z)[2],h=(phone?76:Math.min(124,Math.max(84,H*.132)))*(1+.22*ss(.14,.34,p));TA.z=z;TA.k=h*dpr/(px/w);TA.al=1-ss(.70,.76,p);TA.h=z+.80*TA.k;
 var c=null,i,n=O.ray.length;TA.idl=1-ss(.07,.12,p);
 if(TA.idl>0){var f=Math.max(0,t)*.36,k=Math.floor(f);while(O.ray[(k*17+29)%n][3]>95)k++;TA.fr=f-Math.floor(f);c=O.ray[(k*17+29)%n];TA.Q=c;}
 else if(front>0&&front<150){var bk=9;for(i=0;i<n;i++){var u=Math.abs((front-O.ray[i][3])/16-.5);if(u<bk){bk=u;c=O.ray[i];}}}
 else if(p>.52&&p<.76){i=Math.min(7,Math.max(0,Math.floor((p-.525)/.014)));var q=L(FOOT[i][0],FOOT[i][1]);c=[q[0],q[1],zt(q[0],q[1])+1];}
 if(c)TA.cel=c;var dt=t-TA.t;TA.t=t;if(TA.cel){var y=Math.atan2(TA.cel[1]-ST[1],TA.cel[0]-ST[0]),e=Math.atan2(TA.cel[2]-TA.h,Math.hypot(TA.cel[0]-ST[0],TA.cel[1]-ST[1])),s=dt>0&&dt<.3?1-Math.exp(-dt*7):1,dy=Math.atan2(Math.sin(y-TA.yaw),Math.cos(y-TA.yaw));TA.yaw+=dy*s;TA.pit+=(e-TA.pit)*s;}}
function przyrzad(kl){if(TA.al<=0)return;var u=use('tach');gl.uniform4f(u.uP,ST[0],ST[1],TA.z-.02*TA.k,TA.k);gl.uniform2f(u.uKat,TA.yaw,TA.pit);gl.uniform1f(u.uKl,kl);gl.uniform1f(u.uAl,TA.al);gl.bindVertexArray(O.ta.v);function r(){gl.drawArrays(gl.TRIANGLES,0,O.ta.n);}
 if(kl){gl.disable(gl.DEPTH_TEST);gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.enable(gl.BLEND);gl.blendFunc(gl.ZERO,gl.SRC_COLOR);r();gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.BLEND);gl.disable(gl.STENCIL_TEST);gl.enable(gl.DEPTH_TEST);return;}
 gl.enable(gl.BLEND);if(TA.al<1){gl.colorMask(false,false,false,false);r();gl.colorMask(true,true,true,true);gl.depthFunc(gl.LEQUAL);}r();gl.depthFunc(gl.LESS);}
var RND=[.31,.77,.05,.58,.92,.43,.18,.69];
function frame(p,t){
 O.time=t;front=-24+ss(.10,.47,p)*262;back=-40+ss(.83,.985,p)*300;O.rise=li(.715,.85,p);O.solid=ss(.80,.93,p);O.cut=-.3+7.8*ss(.785,.925,p);O.lawn=ss(.87,.99,p);
 cam(p,t);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(.922,.941,.929,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);ustaw(p,t);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.disable(gl.BLEND);use('ground');gl.bindVertexArray(O.g.v);gl.drawElements(gl.TRIANGLES,O.g.n,gl.UNSIGNED_INT,0);przyrzad(1);
 var alive=front<215||back>-15;gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);
 if(alive){O.dm=0;use('bryla');gl.bindVertexArray(O.w.v);gl.drawArrays(gl.TRIANGLES,0,O.w.n);}
 if(O.solid>0){O.dm=1;use('bryla');gl.disable(gl.CULL_FACE);gl.bindVertexArray(O.hm.v);gl.drawArrays(gl.TRIANGLES,0,O.hm.n);O.dm=0;}
 gl.disable(gl.CULL_FACE);
 if(alive){gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);use('tree');O.t.forEach(function(q){gl.bindVertexArray(q.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,q.n);});if(O.lawn>0){O.ros=ss(.05,.8,O.lawn);use('tree');gl.bindVertexArray(O.og.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,O.og.n);O.ros=undefined;use('tree');}if(!O.bezTrawy){gl.bindVertexArray(O.tr.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,O.tr.n);}gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);}
 gl.enable(gl.BLEND);gl.depthMask(false);
 if(front>-10&&back<235){use('crown');gl.bindVertexArray(O.k.v);gl.drawArrays(gl.POINTS,0,O.k.n);
  var u=use('line'),near=phone?.85:1;lines(u,O.iso,0,1,.85,near);lines(u,O.dr,0,1,.9,near);lines(u,O.gr,0,1,.9*ss(.3,.42,p),near);lines(u,O.net,0,1,.85*(1-.55*ss(.5,.62,p)),near);lines(u,O.bd,0,1,1,near);lines(u,O.prz,1,ss(.66,.78,p),1-ss(.84,.9,p),1);}
 u=use('line');lines(u,O.pl,1,ss(.38,.53,p),1-.72*ss(.9,.99,p),1);
 if(p>.70&&p<.97)lines(u,O.he,1,li(.70,.815,p)*1.02,1-ss(.86,.94,p),1);
 /* przyrzad, a z niego promienie, paliki, sznur */
 gl.depthMask(true);przyrzad(0);gl.depthMask(false);u=use('line');
 var d=[],zs=TA.h,sx=ST[0],sy=ST[1];
 function add(ax,ay,az,bx,by,bz,c,w,al){d.push(ax,ay,az,bx,by,bz,0,1,c[0],c[1],c[2],w);}
 var red=[.91,.22,.09];
 /* promien zaczyna sie przed obiektywem, nie w srodku obudowy */
 function pro(x,y,z,c,w){var X=x-sx,Y=y-sy,Z=z-zs,l=Math.hypot(X,Y,Z),r=.16*TA.k;if(l>r)add(sx+X/l*r,sy+Y/l*r,zs+Z/l*r,x,y,z,c,w);}
 if(front>0&&front<150)O.ray.forEach(function(q){var k=(front-q[3])/16;if(k>0&&k<1&&d.length<12*70){var s=Math.sin(k*Math.PI);pro(q[0],q[1],q[2],red,1.5*s);}});
 /* w spoczynku: jeden pomiar naraz, najpierw obrot, potem promien z obiektywu */
 if(TA.idl>0&&t>=0&&TA.Q){var Q=TA.Q,f1=(TA.fr-.26)/.74;if(f1>0){var gr=1-Math.pow(1-Math.min(1,f1*4),3),al=Math.min(1,(1-f1)*1.8)*TA.idl;pro(sx+(Q[0]-sx)*gr,sy+(Q[1]-sy)*gr,zs+(Q[2]-zs)*gr,red,1.5*al);}}
 var N=FOOT.length,out=1-ss(.86,.94,p);
 if(p>.52&&out>0)FOOT.forEach(function(f,i){var r=RND[i],a=li(.525+r*.05,.575+r*.05,p),q=L(f[0],f[1]),g=zt(q[0],q[1]);
  if(a>0){var e=1-Math.pow(1-a,3),fl=1-ss(.60+r*.03,.66+r*.03,p);if(fl>0)pro(sx+(q[0]-sx)*e,sy+(q[1]-sy)*e,zs+(g+1-zs)*e,red,1.3*fl);}
  var b=li(.565+r*.05,.60+r*.05,p);if(b>0){var dz=Math.pow(1-b,2)*9;add(q[0],q[1],g+dz-.1,q[0],q[1],g+dz+1.25,[.80,.62,.38],3.4*out);add(q[0],q[1],g+dz+1.25,q[0],q[1],g+dz+1.75,red,3.6*out);}});
 var sp=li(.625,.72,p)*N;if(sp>0&&out>0)for(var i=0;i<N;i++){var k=Math.min(1,Math.max(0,sp-i));if(k<=0)break;var A=L(FOOT[i][0],FOOT[i][1]),B=L(FOOT[(i+1)%N][0],FOOT[(i+1)%N][1]),za=zt(A[0],A[1])+1,zb=zt(B[0],B[1])+1,szn=1-ss(.735,.79,p);if(szn>0)add(A[0],A[1],za,A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k,za+(zb-za)*k,red,2.2*szn);}
 if(d.length){var m=Math.min(d.length/12,160);gl.bindBuffer(gl.ARRAY_BUFFER,O.dyn.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array(d.slice(0,m*12)));O.dyn.n=m;gl.uniform1f(u.uMode,1);lines(u,O.dyn,1,2,.95,1);}
 gl.depthMask(true);hud(p);
}

/* ---------- napisy przypiete do terenu ---------- */
var lab=[],box=root.querySelector('.rzedne');
function labels(){var pts=[[-62,-24],[-40,22],[38,-34],[58,4],[-18,-78],[64,48],[-84,30],[20,-58],[-6,40],[96,-20]];if(phone)pts=[[-34,18],[32,-36],[-22,-66],[44,20],[-40,-22]];
 O.m.forEach(function(q){var e=document.createElement('i');e.textContent='m';box.appendChild(e);lab.push({e:e,x:q[0],y:q[1],z:zt(q[0],q[1])+.2,d:Math.hypot(q[0]-ST[0],q[1]-ST[1])});});
 pts=pts.filter(function(q){return O.m.every(function(m){return Math.hypot(m[0]-q[0]-6,m[1]-q[1])>13;});});
 pts.forEach(function(q){var e=document.createElement('span');e.textContent=(zt(q[0],q[1])+65).toFixed(2).replace('.',',');box.appendChild(e);lab.push({e:e,x:q[0],y:q[1],z:zt(q[0],q[1])+.2,d:Math.hypot(q[0]-ST[0],q[1]-ST[1])});});}
function hud(p){
 lab.forEach(function(l){var s=pr(l.x,l.y,l.z),v=Math.min(li(l.d+6,l.d+22,front),1-ss(.56,.64,p),s[0]*W>W-50?0:1);l.e.style.opacity=v.toFixed(2);if(v>0)l.e.style.transform='translate('+(s[0]*W).toFixed(1)+'px,'+(s[1]*H).toFixed(1)+'px)';});}

/* ---------- petla ---------- */
var cap=phone?1.6:1.75,q0=1,cur=0,run=false,last=0,acc=0,cnt=0;
function size(){var r=root.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);dpr=Math.min(devicePixelRatio||1,cap)*q0;var w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}}
function target(){var r=stage.getBoundingClientRect(),k=r.height-root.offsetHeight;return Math.min(1,Math.max(0,-r.top/k));}
function loop(n){if(!run)return;requestAnimationFrame(loop);var dt=Math.min(.05,(n-last)/1000||.016);last=n;var tg=target();cur+=(tg-cur)*(1-Math.exp(-dt*5.2));if(Math.abs(tg-cur)<.00004)cur=tg;if(!lost)frame(cur,n/1000);cap_(cur);
 acc+=dt;cnt++;if(cnt===50){var a=acc/50;if(a>.027&&q0>.62){q0*=.82;size();if(a>.034)O.bezTrawy=1;}acc=0;cnt=0;}}
var caps=[].slice.call(stage.querySelectorAll('[data-od]')).map(function(e){return{e:e,a:+e.dataset.od,b:+e.dataset.do,z:e.classList.contains('zaslona')};});
function cap_(p){caps.forEach(function(c){var i=c.a<=0?1:ss(c.a,c.a+.05,p),o=c.b>=1?0:ss(c.b-.05,c.b,p),v=i*(1-o);if(c.z){c.e.style.opacity=Math.max(.004,v).toFixed(3);return;}c.e.style.opacity=v.toFixed(3);c.e.style.transform='translate3d(0,'+((1-i)*26-o*26).toFixed(1)+'px,0)';if(!c.w){c.w=1;c.e.style.visibility='visible';}var n=v<.05;if(c.n!==n){c.n=n;c.e.inert=n;}});}
var seen=true;function gate(){var on=seen&&!document.hidden;if(on&&!run){run=true;last=performance.now();requestAnimationFrame(loop);}else if(!on)run=false;}
/* zanim scena sie wczyta, napisy i tak ida za przewijaniem (na plakacie) */
if(!test)(function przed(){if(gotowe)return;cap_(target());requestAnimationFrame(przed);})();
var sfx=phone?'-m':'';
Promise.all([bin('scena.bin'),img('teren'+sfx+'.webp'),img('srodek'+sfx+'.webp'),img('maska.webp')]).then(function(r){
 for(var k in S)PR[k]=prog(S[k]);
 size();build(r);labels();
 if(test){window.__kadr=function(p,t){size();cur=p;frame(p,t||0);cap_(p);gl.finish();};window.__poz=function(){return pr(ST[0],ST[1],TA.h).slice(0,2);};window.__s={gl:gl,O:O,use:use,rzut:rzut,macierz:macierz,tex:tex,COM:COM,prog:prog,set:function(k,v){if(k==='LM')LM=v;}};stage.classList.add('zyje');window.__kadr(+(location.search.match(/kadr=([\d.]+)/)||[0,0])[1]);window.__gotowe=1;return;}
 frame(.32,0);frame(.6,0);frame(.82,0);frame(.96,0);gl.finish(); /* rozgrzewka: shadery i bufory zanim ktos przewinie */
 cur=target();frame(cur,performance.now()/1000);cap_(cur);gotowe=true;stage.classList.add('zyje');
 addEventListener('resize',size,{passive:true});document.addEventListener('visibilitychange',gate);
 new IntersectionObserver(function(e){seen=e[0].isIntersecting;gate();}).observe(root);gate();
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();lost=true;stage.classList.remove('zyje');});
}).catch(function(e){if(window.console)console.warn('scena:',e&&e.message);window.__blad=String(e&&e.message);bez();});
})();