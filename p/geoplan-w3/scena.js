/* Scena Geoplan: prawdziwy teren (ortofotomapa, NMT i skaning GUGiK) -> mapa -> tyczenie -> dom.
   Czysty WebGL2. Postep 0..1 z przewijania; ruch wygladzony sprezyna, drobny dryf kamery i wiatr z zegara. */
(function(){
'use strict';
var root=document.getElementById('scena'); if(!root) return;
var stage=root.closest('.hero'), cv=root.querySelector('canvas'), base=root.getAttribute('data-src')||'img/scena/';
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var test=/[?&]kadr=/.test(location.search);
var gotowe=false,lost=false;function bez(){gotowe=true;document.documentElement.classList.remove('js3d');(caps||[]).forEach(function(c){c.e.style.cssText='';c.e.inert=false;});}
if(still&&!test){bez();return;}
var gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance'});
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
'const vec3 BRAND=vec3(.91,.22,.09);const vec3 MIST=vec3(.922,.941,.929);\n'+
'float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n'+
'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}\n'+
'float rd(vec2 q){return distance(q,uSt)+(vn(q*.05)-.5)*26.+(vn(q*.33)-.5)*4.;}\n'+
'float mapM(float d){return (1.-smoothstep(uFront-5.,uFront+5.,d))*smoothstep(uBack-5.,uBack+5.,d);}\n'+
'float edge(float d){float a=(d-uFront)/.55,b=(d-uBack)/.55;return max(exp(-a*a),exp(-b*b));}\n'+
'float hits(vec2 q,float d){float t=max(1.-abs(d-uFront-1.)/9.,1.-abs(d-uBack-1.)/9.);if(t<=0.)return 0.;vec2 g=q*1.6,i=floor(g);vec2 o=vec2(hash(i),hash(i+7.7))*.6+.2;return step(1.-t*.55,hash(i+3.1))*(1.-smoothstep(.12,.2,length(fract(g)-o)));}\n'+
'float fade(vec2 q){return 1.-smoothstep(118.,190.,length(q)+(vn(q*.028)-.5)*46.);}\n'+
'vec3 air(vec3 c,vec3 w,float m){float d=distance(w,uEye);return mix(c,MIST,clamp((d-120.)/430.,0.,.62)*(1.-m));}\n'+
'float away(vec3 w){return smoothstep(-25.,15.,distance(w,uEye)-distance(vec3(uC0.x,3.,-uC0.y),uEye));}\n'+
'vec2 loc(vec2 q){q-=uC0;return vec2(dot(q,vec2(.461,-.887)),dot(q,vec2(.887,.461)));}\n'+
'float box(vec2 p,vec2 c,vec2 h){vec2 d=abs(p-c)-h;return length(max(d,0.))+min(max(d.x,d.y),0.);}\n';
var S={
 ground:[COM+'layout(location=0) in vec3 p;layout(location=1) in vec3 n;out vec3 w;out vec3 nn;void main(){w=vec3(p.x,p.z,-p.y);nn=n;gl_Position=uVP*vec4(w,1.);}',
 COM+'in vec3 w;in vec3 nn;uniform sampler2D uA,uB,uM;out vec4 o;void main(){vec2 q=vec2(w.x,-w.z);vec2 uv=vec2((q.x+200.)/400.,(200.-q.y)/400.);'+
 'vec3 ph=texture(uA,uv).rgb;vec2 u2=vec2((q.x+70.)/140.,(70.-q.y)/140.);vec3 dt=texture(uB,u2).rgb;float k=1.-smoothstep(54.,69.,max(abs(q.x),abs(q.y)));ph=mix(ph,dt,k);'+
 'vec2 l=loc(q);float pl=box(l,vec2(0.,.25),vec2(18.6,14.9));'+
 'if(uLawn>0.){float g=(1.-smoothstep(-.7,.1,pl))*smoothstep(0.,1.,uLawn*1.6-vn(q*.25)*.6);vec3 gr=mix(vec3(.33,.39,.21),vec3(.47,.52,.30),vn(q*1.7)*.6+vn(q*.35)*.4);ph=mix(ph,gr*(.8+.5*dot(ph,vec3(.33))),g*.86);'+
 'float dr=min(box(l,vec2(8.25,9.6),vec2(2.9,5.6)),box(l,vec2(-1.5,9.),vec2(.8,6.2)));dr=min(dr,box(l,vec2(-5.,-8.3),vec2(3.6,1.8)));ph=mix(ph,vec3(.70,.69,.65)*(.93+.12*vn(q*5.)),(1.-smoothstep(-.12,.12,dr))*smoothstep(.45,1.,uLawn));}'+
 'if(uSolid>0.){float s=0.;vec2 sd=vec2(.24,.97);for(int i=0;i<9;i++){float t=float(i)/8.;vec2 a=loc(q-sd*t*7.6);float r=max(0.,1.-t);s=max(s,1.-smoothstep(-.35,.35,box(a,vec2(-2.,-2.),vec2(7.,4.5*(1.-.75*t)))));if(t<.5)s=max(s,1.-smoothstep(-.35,.35,box(a,vec2(8.25,.75),vec2(3.25,3.25))));}ph*=1.-.52*s*uSolid;}'+
 'vec3 mk=texture(uM,uv).rgb;float rdv=smoothstep(.5-fwidth(mk.r),.5+fwidth(mk.r),mk.r),bl=smoothstep(.5-fwidth(mk.g),.5+fwidth(mk.g),mk.g);'+
 'float sh=dot(normalize(vec3(nn.x*7.,nn.y,nn.z*7.)),normalize(vec3(-.5,.8,-.4)));vec3 mp=vec3(.985,.988,.976)*(.90+.13*sh);mp=mix(mp,vec3(.80,.875,.775),mk.b*.62);mp=mix(mp,vec3(.905,.905,.885),rdv);mp=mix(mp,vec3(.80,.77,.72),bl);'+
 'vec2 gq=abs(fract(q/50.+.5)-.5)*50.;float fw=max(fwidth(q.x),fwidth(q.y));float cr=(1.-smoothstep(fw*.6,fw*1.5,min(gq.x,gq.y)))*(1.-smoothstep(2.2,2.2+fw,max(gq.x,gq.y)));mp=mix(mp,vec3(.25,.45,.36),cr*.9);mp=mix(mp,vec3(1.,.93,.90),(1.-smoothstep(-.2,.2,pl))*.75);'+
 'ph*=mix(1.,.80+.40*vn(q*7.)*.6+.40*vn(q*19.)*.4,1.-smoothstep(60.,170.,distance(w,uEye)));vec3 far=mix(air(ph,w,0.),MIST,smoothstep(105.,188.,length(q))*.72);float d=rd(q),m=mapM(d),e=edge(d);vec3 c=mix(far,mp,m);c=mix(c,BRAND,clamp(e*.95+hits(q,d)*.9,0.,1.)*step(-20.,uFront));float a=fade(q);o=vec4(c*a,a);}'],
 tree:[COM+'layout(location=0) in vec2 a;layout(location=1) in float h;layout(location=2) in float g;uniform sampler2D uA;uniform float uSz;out vec3 c;out float vv;out float sd;void main(){sd=hash(a*331.7)*6.28;vec2 q=vec2(a.x*400.-200.,a.y*400.-200.);float r=hash(a*917.3),r2=hash(a.yx*531.7);float H=h*38.25;'+
 'float d=rd(q)+(r-.5)*7.,m=mapM(d),e=edge(d);float f=fade(q);vec3 ph=textureLod(uA,vec2(a.x,1.-a.y),1.5).rgb;'+
 'float t=clamp(H/15.,0.,1.);ph=mix(ph,vec3(.36,.43,.25),.42);ph*=mix(.66,1.42,t)*(.74+.52*r2);'+
 'c=vec3(0.);vec3 w=vec3(q.x,g*6.5535+H*(1.-m),-q.y);float s=sin(uT*(.7+r*.5)+q.x*.09+q.y*.05+r*4.)*.16*t;w.x+=s;w.z+=s*.6;w.y+=e*r2*1.5;'+
 'float aw=away(w);c=mix(air(ph,w,m),BRAND,clamp(exp(-pow((d-uFront)/2.2,2.))+exp(-pow((d-uBack)/2.2,2.)),0.,1.)*.9);vec4 p=uVP*vec4(w,1.);vv=max(smoothstep(90.,180.,length(q))*.72,(1.-f)*aw);gl_Position=p;float sz=mix(.34,.68,smoothstep(45.,165.,length(q)))*(.85+.8*r)*uSz*(1.-m)*uPx/p.w;if(r2>mix(f,step(.015,f)*2.,aw)||m>.96||(uLawn>0.&&box(loc(q),vec2(0.,.25),vec2(18.8,15.1))<0.))sz=0.;gl_PointSize=clamp(sz,0.,26.);if(sz<=.3){gl_Position=vec4(2.,2.,2.,1.);}}',
 COM+'in vec3 c;in float vv;in float sd;out vec4 o;void main(){vec2 p=gl_PointCoord-.5;float r=length(p),a=atan(p.y,p.x);float n=.37+.075*sin(a*3.+sd)+.055*sin(a*7.-sd*2.7);if(r>n)discard;float g=vn((p+sd)*9.);o=vec4(mix(c*(1.08-.34*(p.y+.5)+(g-.5)*.62),MIST,vv),1.);}'],
 roof:[COM+'layout(location=0) in vec3 p;uniform sampler2D uHgt;out vec3 w;out float m;void main(){vec2 q=p.xy;m=mapM(rd(q));float g=texture(uHgt,vec2((q.x+201.)/402.,(201.-q.y)/402.)).r;w=vec3(q.x,mix(p.z,g,m),-q.y);gl_Position=uVP*vec4(w,1.);}',
 COM+'in vec3 w;in float m;uniform sampler2D uA,uM;out vec4 o;void main(){vec2 q=vec2(w.x,-w.z);vec2 uv=vec2((q.x+200.)/400.,(200.-q.y)/400.);if(m>.9||texture(uM,uv).g<.47)discard;float a=fade(q);float aw=away(w);if(a<.015||hash(floor(gl_FragCoord.xy))>mix(a*1.2,2.,aw))discard;'+
 'vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(n.y<0.)n=-n;float s=.86+.3*dot(n,normalize(vec3(-.24,.55,.9)));vec3 c=mix(MIST,air(texture(uA,uv).rgb*s*1.06,w,m),mix(1.,a,aw));c=mix(c,BRAND,edge(rd(q))*.8);o=vec4(c,1.);}'],
 wall:[COM+'layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in float g;out vec3 w;out vec3 nn;out float m;void main(){vec2 q=p.xy;m=mapM(rd(q));w=vec3(q.x,mix(p.z,g,m),-q.y);nn=vec3(n.x,0.,-n.y);gl_Position=uVP*vec4(w,1.);}',
 COM+'in vec3 w;in vec3 nn;in float m;out vec4 o;void main(){vec2 q=vec2(w.x,-w.z);if(m>.9)discard;float a=fade(q),aw=away(w);if(a<.015||hash(floor(gl_FragCoord.xy))>mix(a*1.2,2.,aw))discard;float s=.60+.46*max(0.,dot(nn,normalize(vec3(-.24,.2,.9))));vec3 c=mix(MIST,air(vec3(.90,.875,.83)*s,w,m),mix(1.,a,aw));c=mix(c,BRAND,edge(rd(q))*.8);o=vec4(c,1.);}'],
 line:[COM+'layout(location=0) in vec3 a;layout(location=1) in vec3 b;layout(location=2) in vec2 s;layout(location=3) in vec4 k;uniform vec2 uRes;uniform float uW;out vec2 q;out float ac,ss;out vec4 kk;void main(){int i=gl_VertexID;float t=float(i&1),y=float(i>>1)*2.-1.;vec4 A=uVP*vec4(a.x,a.z,-a.y,1.),B=uVP*vec4(b.x,b.z,-b.y,1.);'+
 'float wd=uW*max(k.w,.01);if(A.w<1.||B.w<1.){gl_Position=vec4(2.,2.,2.,1.);return;}vec2 pa=A.xy/A.w*uRes*.5,pb=B.xy/B.w*uRes*.5;vec2 d=pb-pa;float ln=length(d);d=ln>.001?d/ln:vec2(1,0);vec2 n=vec2(-d.y,d.x);vec4 P=mix(A,B,t);vec2 o=n*y*(wd*.5+1.)+d*(t*2.-1.)*wd*.3;P.xy+=o/uRes*2.*P.w;P.z-=.0006*P.w;gl_Position=P;ac=y*(wd*.5+1.);q=mix(a.xy,b.xy,t);ss=mix(s.x,s.y,t);kk=vec4(k.rgb,wd);}',
 COM+'in vec2 q;in float ac,ss;in vec4 kk;uniform float uMode,uProg,uAl;out vec4 o;void main(){float a=1.-smoothstep(kk.w*.5-.4,kk.w*.5+.6,abs(ac));a*=min(1.,kk.w);if(uMode<.5){a*=mapM(rd(q))*fade(q);}else{if(ss>uProg)discard;}a*=uAl;if(a<.01)discard;o=vec4(kk.rgb*a,a);}'],
 crown:[COM+'layout(location=0) in vec3 a;layout(location=1) in float g;out float al;void main(){float m=mapM(rd(a.xy)-4.);vec4 p=uVP*vec4(a.x,g+.25,-a.y,1.);p.z-=.0008*p.w;gl_Position=p;al=m*fade(a.xy);float s=clamp((1.6+a.z*.13)*uPx/p.w,5.,40.)*(.4+.6*m);gl_PointSize=al<.02?0.:s;if(al<.02)gl_Position=vec4(2.,2.,2.,1.);}',
 COM+'in float al;out vec4 o;void main(){vec2 p=gl_PointCoord-.5;float r=length(p),w=fwidth(r);float a=(1.-smoothstep(.0,w*1.2,abs(r-.42)-w*.35))+(1.-smoothstep(.06,.06+w,r));a=min(1.,a)*al*.8;if(a<.02)discard;o=vec4(vec3(.22,.42,.27)*a,a);}'],
 hpt:[COM+'layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 mr;uniform float uRise,uGone,uG0;out vec3 c;void main(){float r=mr.w;float hh=clamp((p.z-uG0)/7.,0.,1.);float t=clamp(uRise*1.75-hh*.45-r*.3,0.,1.);t=1.-pow(1.-t,3.);float g=clamp(uGone*1.5-hh*.4-r*.1,0.,1.);'+
 'vec3 w=vec3(p.x,mix(uG0+.1,p.z,t),-p.y);float sw=(1.-t)*t*4.;w.x+=sin(r*40.+t*3.)*sw*1.3;w.z+=cos(r*57.+t*2.6)*sw*1.3;vec4 P=uVP*vec4(w,1.);gl_Position=P;gl_PointSize=(t<=0.||g>=1.)?0.:clamp((.10+.09*fract(r*13.))*uPx/P.w,1.4,6.);if(t<=0.||g>=1.)gl_Position=vec4(2.,2.,2.,1.);float li=.72+.42*max(0.,dot(n,normalize(vec3(-.24,-.9,.55))));c=mix(BRAND,mix(BRAND*li,mr.rgb,.22),smoothstep(.5,1.,t));}',
 COM+'in vec3 c;out vec4 o;void main(){vec2 p=gl_PointCoord-.5;if(dot(p,p)>.25)discard;o=vec4(c,1.);}'],
 hms:[COM+'layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 mr;out vec3 w;out vec3 nn;out vec3 c;out float id;void main(){w=vec3(p.x,p.z,-p.y);nn=vec3(n.x,n.z,-n.y);c=mr.rgb;id=mr.w;gl_Position=uVP*vec4(w,1.);}',
 COM+'in vec3 w;in vec3 nn;in vec3 c;in float id;uniform float uGone,uG0;out vec4 o;void main(){float hh=clamp((w.y-uG0)/7.,0.,1.);vec3 f=floor(w*7.);float r=hash(f.xy+f.z*1.7);float g=clamp(uGone*1.6-hh*.45,0.,1.);if(r>=g)discard;vec3 n=normalize(nn);float s=.62+.5*max(0.,dot(n,normalize(vec3(-.24,.55,.9))));vec3 k=c;vec2 l=loc(vec2(w.x,-w.z));'+
 'if(id>.5&&id<1.5){k*=.92+.16*step(.07,fract(l.x/.55));}if(id>1.5&&id<2.5){vec3 v=normalize(w-uEye);float fr=pow(1.-abs(dot(v,n)),2.);k=mix(k,vec3(.70,.80,.84),.18+.5*fr+.12*vn(vec2(l.x+l.y,w.y)*.9));s=1.;}if(id>2.5&&id<3.5){k*=.86+.2*step(.12,fract((l.x+l.y)/.24));}o=vec4(air(k*s,w,0.),1.);}']
};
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
function treeVao(ab){var n=ab.byteLength/5,xy=new Uint16Array(ab,0,n*2),h=new Uint8Array(ab,n*4,n),g=new Uint16Array(n);for(var i=0;i<n;i++)g[i]=zt(xy[i*2]/65535*400-200,xy[i*2+1]/65535*400-200)*10000;
 return{n:n,v:vao([{l:0,n:2,t:gl.UNSIGNED_SHORT,norm:true,d:xy},{l:1,n:1,t:gl.UNSIGNED_BYTE,norm:true,d:h},{l:2,n:1,t:gl.UNSIGNED_SHORT,norm:true,d:g}])};}

function dom(){ /* bryla domu: parter z dachem dwuspadowym, garaz z plaskim dachem */
 var g0=0,i;FOOT.forEach(function(f){var q=L(f[0],f[1]);g0+=zt(q[0],q[1])/FOOT.length;});O.g0=g0;
 var W=[.93,.915,.88],R=[.25,.27,.29],G=[.10,.14,.17],B=[.56,.39,.25],K=[.72,.71,.68],T=[];
 function P(a,b,z){var q=L(a,b);return[q[0],q[1],g0+z];}
 function quad(p,c,id){var a=p[0],b=p[1],d=p[p.length-1],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(n[0],n[1],n[2]);n=n.map(function(x){return x/l;});
  for(var t=1;t<p.length-1;t++)T.push({p:[p[0],p[t],p[t+1]],n:n,c:c,id:id});}
 function wal(a0,b0,a1,b1,z0,z1,c,id){quad([P(a0,b0,z0),P(a1,b1,z0),P(a1,b1,z1),P(a0,b0,z1)],c,id||0);}
 var e=3.05,rg=6.7,bm=-2,ov=.55;
 wal(-9,2.5,-9,-6.5,-.4,e,W);wal(5,-6.5,5,2.5,-.4,e,W);wal(5,2.5,-9,2.5,-.4,e,W);wal(-9,-6.5,5,-6.5,-.4,e,W);
 quad([P(-9,2.5,e),P(-9,-6.5,e),P(-9,bm,rg-.12)],W,0);quad([P(5,-6.5,e),P(5,2.5,e),P(5,bm,rg-.12)],W,0);
 var sl=(rg-e)/4.5,ez=e-ov*sl;
 quad([P(-9-ov,2.5+ov,ez),P(-9-ov,bm,rg),P(5+ov,bm,rg),P(5+ov,2.5+ov,ez)].reverse(),R,1);quad([P(5+ov,-6.5-ov,ez),P(5+ov,bm,rg),P(-9-ov,bm,rg),P(-9-ov,-6.5-ov,ez)].reverse(),R,1);
 [[-9-ov,-1],[5+ov,1]].forEach(function(q){quad([P(q[0],2.5+ov,ez-.22),P(q[0],2.5+ov,ez),P(q[0],bm,rg),P(q[0],bm,rg-.22)],R,0);quad([P(q[0],-6.5-ov,ez-.22),P(q[0],-6.5-ov,ez),P(q[0],bm,rg),P(q[0],bm,rg-.22)],R,0);});
 wal(-9-ov,2.5+ov,5+ov,2.5+ov,ez-.24,ez,R);wal(5+ov,-6.5-ov,-9-ov,-6.5-ov,ez-.24,ez,R);
 var gz=3.25;wal(5,4,5,2.5,-.4,gz,B,3);wal(11.5,4,5,4,-.4,gz,B,3);wal(11.5,-2.5,11.5,4,-.4,gz,W);wal(5,-2.5,11.5,-2.5,-.4,gz,W);quad([P(4.9,-2.6,gz),P(11.6,-2.6,gz),P(11.6,4.1,gz),P(4.9,4.1,gz)],[.42,.43,.43],0);
 [[5,4,11.5,4,.1],[11.5,4,11.5,-2.5,.1],[11.5,-2.5,5,-2.5,-.1]].forEach(function(q){wal(q[2]+(q[2]>11?.1:0),q[3]+(q[3]>3?.1:-.1),q[0]+(q[0]>11?.1:0),q[1]+(q[1]>3?.1:-.1),gz-.1,gz+.3,R);});
 var s=.05; /* okna i drzwi */
 [[-7.8,-5.6],[-4.4,-2.4]].forEach(function(q){wal(q[1],2.5+s,q[0],2.5+s,.9,2.4,G,2);});wal(-.9,2.5+s,-2.1,2.5+s,0,2.3,B,3);wal(3.6,2.5+s,.6,2.5+s,.9,2.4,G,2);
 wal(10.9,4+s,5.8,4+s,.02,2.5,[.33,.35,.36],3);
 wal(-8,-6.5-s,-3.4,-6.5-s,.05,2.45,G,2);wal(-2.2,-6.5-s,-.4,-6.5-s,.9,2.4,G,2);wal(1,-6.5-s,3.4,-6.5-s,.9,2.4,G,2);
 wal(-9-s,-.6,-9-s,-3.4,.05,2.45,G,2);wal(-9-s,-1.1,-9-s,-2.9,3.4,4.9,G,2);wal(5+s,-5.6,5+s,-3.6,.9,2.4,G,2);
 var m=[],ar=[],sum=0;T.forEach(function(t){t.p.forEach(function(p){m.push(p[0],p[1],p[2],t.n[0],t.n[1],t.n[2],t.c[0],t.c[1],t.c[2],t.id);});var u=t.p[1].map(function(x,k){return x-t.p[0][k];}),v=t.p[2].map(function(x,k){return x-t.p[0][k];});sum+=Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])/2;ar.push(sum);});
 var rs=11;function rnd(){rs=(rs*16807)%2147483647;return rs/2147483647;}
 var N=phone?12000:24000,q=new Float32Array(N*10);for(i=0;i<N;i++){var x=rnd()*sum,k=0;while(ar[k]<x)k++;var t=T[k],a=rnd(),b=rnd();if(a+b>1){a=1-a;b=1-b;}for(var j=0;j<3;j++)q[i*10+j]=t.p[0][j]+(t.p[1][j]-t.p[0][j])*a+(t.p[2][j]-t.p[0][j])*b;q[i*10+3]=t.n[0];q[i*10+4]=t.n[1];q[i*10+5]=t.n[2];q[i*10+6]=t.c[0];q[i*10+7]=t.c[1];q[i*10+8]=t.c[2];q[i*10+9]=rnd();}
 function V10(d){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return{n:d.length/10,v:vao([{l:0,n:3,st:40,o:0,buf:b},{l:1,n:3,st:40,o:12,buf:b},{l:2,n:4,st:40,o:24,buf:b}])};}
 O.hm=V10(new Float32Array(m));O.hp=V10(q);}

function build(r){
 var ab=r[0],n=new DataView(ab).getUint32(0,true),hd=JSON.parse(new TextDecoder().decode(new Uint8Array(ab,4,n))),o0=4+n,i,j;
 function part(k,T){var b=hd.b[k];return new T(ab.slice(o0+b[0],o0+b[0]+b[1]));}
 var gr=part('teren',Uint16Array);hgt=new Float32Array(gr.length);for(i=0;i<gr.length;i++)hgt[i]=gr[i]/1000;
 var vt=new Float32Array(201*201*6),ix=new Uint32Array(200*200*6),c=0;
 for(j=0;j<201;j++)for(i=0;i<201;i++){var k=j*201+i,x=i*2-200,y=200-j*2,dx=(hgt[j*201+Math.min(200,i+1)]-hgt[j*201+Math.max(0,i-1)])/4,dz=(hgt[Math.min(200,j+1)*201+i]-hgt[Math.max(0,j-1)*201+i])/4,l=Math.hypot(dx,1,dz);vt.set([x,y,hgt[k],-dx/l,1/l,-dz/l],k*6);}
 for(j=0;j<200;j++)for(i=0;i<200;i++){var a=j*201+i;ix.set([a,a+201,a+1,a+1,a+201,a+202],c);c+=6;}
 var gb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,gb);gl.bufferData(gl.ARRAY_BUFFER,vt,gl.STATIC_DRAW);O.g={n:c,v:vao([{l:0,n:3,st:24,o:0,buf:gb},{l:1,n:3,st:24,o:12,buf:gb}],ix)};
 var cm=function(a){var f=new Float32Array(a.length);for(var i=0;i<a.length;i++)f[i]=a[i]/100;return f;};
 var ri=part('dachI',Uint16Array);O.r={n:ri.length,v:vao([{l:0,n:3,d:cm(part('dachV',Int16Array))}],ri)};
 var w=cm(part('sciany',Int16Array)),wv=[];for(i=0;i<w.length;i+=8){var ax=w[i],ay=w[i+1],az=w[i+2],bx=w[i+3],by=w[i+4],bz=w[i+5],ha=w[i+6],hb=w[i+7],nx=by-ay,ny=ax-bx,ln=Math.hypot(nx,ny)||1;nx/=ln;ny/=ln;
  [[ax,ay,az,az],[bx,by,bz,bz],[bx,by,hb,bz],[ax,ay,az,az],[bx,by,hb,bz],[ax,ay,ha,az]].forEach(function(q){wv.push(q[0],q[1],q[2],nx,ny,0,q[3]);});}
 wv=new Float32Array(wv);var wb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,wb);gl.bufferData(gl.ARRAY_BUFFER,wv,gl.STATIC_DRAW);O.w={n:wv.length/7,v:vao([{l:0,n:3,st:28,o:0,buf:wb},{l:1,n:3,st:28,o:12,buf:wb},{l:2,n:1,st:28,o:24,buf:wb}])};
 var z=hd.isoZ;O.iso=lineVao(segs(cm(part('iso',Int16Array)),hd.isoO,[.66,.42,.24],function(l){return Math.abs(z[l]-Math.round(z[l]))<.01?1.55:.75;},.12));
 O.dr=lineVao(segs(cm(part('drogi',Int16Array)),hd.drogiO,[.30,.33,.32],function(){return 1.1;},.14));
 O.bd=lineVao(segs(cm(part('domy',Int16Array)),hd.domyO,[.13,.16,.15],function(){return 1.5;},.16));
 /* przykladowe granice dzialek w srodku pola */
 var gran=[[L(-19,-15),L(-19,-46)],[L(19,-15),L(19,-44)],[L(-19,-15),L(19,-15)],[L(19,-15),L(52,-15)],[L(19,15.5),L(44,15.5)],[L(-19,-15),L(-36,-15)]],gp=[],go=[0];gran.forEach(function(g){for(var t=0;t<=12;t++){gp.push(g[0][0]+(g[1][0]-g[0][0])*t/12,g[0][1]+(g[1][1]-g[0][1])*t/12);}go.push(gp.length/2);});O.gr=lineVao(segs(gp,go,[.20,.24,.22],function(){return 1.2;},.18));
 var pp=[];for(i=0;i<=4;i++){var A=PLOT[i%4],B=PLOT[(i+1)%4];if(i<4)for(var t=0;t<14;t++)pp.push(A[0]+(B[0]-A[0])*t/14,A[1]+(B[1]-A[1])*t/14);else pp.push(A[0],A[1]);}O.pl=lineVao(segs(pp,[0,pp.length/2],[.91,.22,.09],function(){return 3;},.2));
 var os=hd.osie,ne=[],col=[],nn=[];[[1.1,[.05,.25,.85]],[-.2,[.50,.22,.05]],[-1.4,[.78,.66,0]],[2.2,[.90,.10,.10]],[-2.4,[.95,.50,.05]]].forEach(function(z,zi){os.forEach(function(l,li_){if((zi===4&&li_===3)||(li_>3))return;var o=[];for(var i=0;i<l.length;i+=2){var j=Math.min(l.length-4,Math.max(0,i-2)),dx=l[j+(i>1&&i<l.length-2?4:2)]-l[j],dy=l[j+(i>1&&i<l.length-2?4:2)+1]-l[j+1],q=Math.hypot(dx,dy)||1;o.push(l[i]-dy/q*z[0],l[i+1]+dx/q*z[0]);}ne.push([o,z[1]]);});});
 var nd=[];ne.forEach(function(q){var f=segs(q[0],[0,q[0].length/2],q[1],function(){return 1.25;},.15);for(var i=0;i<f.length;i++)nd.push(f[i]);});O.net=lineVao(new Float32Array(nd));
 var pd=[];[[[-3.2,2.5],[-3.2,17],[-3.2,24.6],[.05,.25,.85]],[[-1.4,2.5],[-1.4,17],[-1.4,23.2],[.50,.22,.05]],[[3.2,2.5],[3.2,10],[3.2,25.6],[.90,.10,.10]]].forEach(function(q){var a=[];for(var t=0;t<=10;t++){var z=q[2][1]+(q[0][1]-q[2][1])*t/10,y=L(q[0][0]+Math.sin(t*.31)*.25,z);a.push(y[0],y[1]);}var f=segs(a,[0,11],q[3],function(){return 2.2;},.22);for(var i=0;i<f.length;i++)pd.push(f[i]);});O.prz=lineVao(new Float32Array(pd));
 var ko=cm(part('korony',Int16Array)),kg=new Float32Array(ko.length/3);for(i=0;i<kg.length;i++)kg[i]=zt(ko[i*3],ko[i*3+1]);O.k={n:kg.length,v:vao([{l:0,n:3,d:ko},{l:1,n:1,d:kg}])};
 O.dyn=lineVao(new Float32Array(12*160),true);
 /* cele pomiaru: naroza domow i drzewa, do ktorych siega promien podczas zdejmowania mapy */
 O.ray=[];var bp=cm(part('domy',Int16Array));O.m=[];for(i=0;i<hd.domyO.length-1;i++){var sx=0,sy=0,nq=hd.domyO[i+1]-hd.domyO[i]-1,ar=0;for(j=hd.domyO[i];j<hd.domyO[i+1]-1;j++){sx+=bp[j*2]/nq;sy+=bp[j*2+1]/nq;ar+=(bp[j*2]*bp[j*2+3]-bp[j*2+2]*bp[j*2+1])/2;}if(Math.abs(ar)>75&&Math.hypot(sx,sy)<(phone?70:105))O.m.push([sx,sy]);}for(i=0;i<bp.length/2;i+=5){var bx2=bp[i*2],by2=bp[i*2+1];if(Math.hypot(bx2,by2)<120)O.ray.push([bx2,by2,zt(bx2,by2)+2.6]);}for(i=0;i<ko.length/3;i+=9){if(Math.hypot(ko[i*3],ko[i*3+1])<110)O.ray.push([ko[i*3],ko[i*3+1],zt(ko[i*3],ko[i*3+1])+ko[i*3+2]*.6]);}
 O.ray.forEach(function(q){q.push(Math.hypot(q[0]-ST[0],q[1]-ST[1]));});
 O.t=[treeVao(r[1])];
 tex(0,r[2]);tex(1,r[3]);tex(2,r[4]);tex(3,hgt,{f32:1});
 dom();
}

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
 [1,  11, -6,5, 116, 50, 15.5,.0,-.38]];
function key(T,p){var n=T.length,i=0;while(i<n-2&&p>T[i+1][0])i++;var a=T[i],b=T[i+1],h=b[0]-a[0],t=(p-a[0])/h,t2=t*t,t3=t2*t,o=[];for(var k=1;k<a.length;k++){var ma=i>0?(b[k]-T[i-1][k])/(b[0]-T[i-1][0]):0,mb=i<n-2?(T[i+2][k]-a[k])/(T[i+2][0]-a[0]):0;o.push((2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*h*ma+(-2*t3+3*t2)*b[k]+(t3-t2)*h*mb);}return o;}
function mul(a,b){var o=new Float32Array(16);for(var i=0;i<4;i++)for(var j=0;j<4;j++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s;}return o;}
var VP,eye,W=1,H=1,dpr=1,px=1,FOV=34*Math.PI/180;
function cam(p,t){var asp=W/H,q=key(asp<.85?KM:K,p),calm=still?0:1,yaw=(q[4]+Math.sin(t*.13)*1.1*calm)*Math.PI/180,pit=(q[5]+Math.sin(t*.19+1)*.35*calm)*Math.PI/180,d=q[3];if(asp>=.85&&asp<1.4)d*=1.4/asp*.9+.1;
 var f=[Math.sin(yaw)*Math.cos(pit),-Math.sin(pit),-Math.cos(yaw)*Math.cos(pit)],T=[q[0],q[2]+zt(q[0],q[1]),-q[1]];eye=[T[0]-f[0]*d,T[1]-f[1]*d,T[2]-f[2]*d];
 var s=[-f[2],0,f[0]],l=Math.hypot(s[0],s[2]);s=[s[0]/l,0,s[2]/l];var u=[s[1]*f[2]-s[2]*f[1],s[2]*f[0]-s[0]*f[2],s[0]*f[1]-s[1]*f[0]];
 var v=new Float32Array([s[0],u[0],-f[0],0,s[1],u[1],-f[1],0,s[2],u[2],-f[2],0,-(s[0]*eye[0]+s[1]*eye[1]+s[2]*eye[2]),-(u[0]*eye[0]+u[1]*eye[1]+u[2]*eye[2]),f[0]*eye[0]+f[1]*eye[1]+f[2]*eye[2],1]);
 var g=1/Math.tan(FOV/2),n=3,fr=1100,P=new Float32Array(16);P[0]=g/asp;P[5]=g;P[8]=-q[6];P[9]=-q[7];P[10]=-(fr+n)/(fr-n);P[11]=-1;P[14]=-2*fr*n/(fr-n);
 VP=mul(P,v);px=g*H*dpr/2;}
function pr(x,y,z){var X=x,Y=z,Z=-y,w=VP[3]*X+VP[7]*Y+VP[11]*Z+VP[15];return[(VP[0]*X+VP[4]*Y+VP[8]*Z+VP[12])/w*.5+.5,.5-(VP[1]*X+VP[5]*Y+VP[9]*Z+VP[13])/w*.5,w];}
function ss(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);}
function li(a,b,x){return Math.min(1,Math.max(0,(x-a)/(b-a)));}

/* ---------- rysowanie ---------- */
var front=0,back=0;
function use(n){var q=PR[n];gl.useProgram(q.p);var u=q.u;if(u.uVP)gl.uniformMatrix4fv(u.uVP,false,VP);if(u.uEye)gl.uniform3fv(u.uEye,eye);if(u.uFront)gl.uniform1f(u.uFront,front);if(u.uBack)gl.uniform1f(u.uBack,back);if(u.uT)gl.uniform1f(u.uT,O.time);if(u.uPx)gl.uniform1f(u.uPx,px);if(u.uSz)gl.uniform1f(u.uSz,O.t.length>1?1:1.3);if(u.uSt)gl.uniform2f(u.uSt,ST[0],ST[1]);if(u.uC0)gl.uniform2f(u.uC0,C0[0],C0[1]);if(u.uA)gl.uniform1i(u.uA,0);if(u.uB)gl.uniform1i(u.uB,1);if(u.uM)gl.uniform1i(u.uM,2);if(u.uHgt)gl.uniform1i(u.uHgt,3);if(u.uG0)gl.uniform1f(u.uG0,O.g0);if(u.uLawn)gl.uniform1f(u.uLawn,O.lawn);if(u.uSolid)gl.uniform1f(u.uSolid,O.solid);if(u.uRise)gl.uniform1f(u.uRise,O.rise);if(u.uGone)gl.uniform1f(u.uGone,O.solid);if(u.uRes)gl.uniform2f(u.uRes,W*dpr,H*dpr);return u;}
function lines(u,o,mode,pg,al,w){if(!o.n||al<=0)return;gl.uniform1f(u.uMode,mode);gl.uniform1f(u.uProg,pg);gl.uniform1f(u.uAl,al);gl.uniform1f(u.uW,dpr*(w||1));gl.bindVertexArray(o.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,o.n);}
var RND=[.31,.77,.05,.58,.92,.43,.18,.69];
function frame(p,t){
 O.time=t;front=-24+ss(.10,.47,p)*262;back=-40+ss(.83,.985,p)*300;O.rise=li(.715,.85,p);O.solid=ss(.80,.93,p);O.lawn=ss(.87,.99,p);
 cam(p,t);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 use('ground');gl.bindVertexArray(O.g.v);gl.drawElements(gl.TRIANGLES,O.g.n,gl.UNSIGNED_INT,0);
 var alive=front<215||back>-15;
 if(alive){use('roof');gl.bindVertexArray(O.r.v);gl.drawElements(gl.TRIANGLES,O.r.n,gl.UNSIGNED_SHORT,0);use('wall');gl.bindVertexArray(O.w.v);gl.drawArrays(gl.TRIANGLES,0,O.w.n);use('tree');O.t.forEach(function(q){gl.bindVertexArray(q.v);gl.drawArrays(gl.POINTS,0,q.n);});}
 if(O.solid>0){use('hms');gl.bindVertexArray(O.hm.v);gl.drawArrays(gl.TRIANGLES,0,O.hm.n);}
 if(O.rise>0&&O.solid<1){use('hpt');gl.bindVertexArray(O.hp.v);gl.drawArrays(gl.POINTS,0,O.hp.n);}
 gl.depthMask(false);
 if(front>-10&&back<235){use('crown');gl.bindVertexArray(O.k.v);gl.drawArrays(gl.POINTS,0,O.k.n);
  var u=use('line'),near=phone?.85:1;lines(u,O.iso,0,1,.85,near);lines(u,O.dr,0,1,.9,near);lines(u,O.gr,0,1,.9*ss(.3,.42,p),near);lines(u,O.net,0,1,.85*(1-.55*ss(.5,.62,p)),near);lines(u,O.bd,0,1,1,near);lines(u,O.prz,1,ss(.66,.78,p),1-ss(.84,.9,p),1);}
 u=use('line');lines(u,O.pl,1,ss(.38,.53,p),1-.72*ss(.9,.99,p),1);
 /* promienie, paliki, sznur */
 var d=[],zs=zt(ST[0],ST[1])+5.2,sx=ST[0],sy=ST[1];
 function add(ax,ay,az,bx,by,bz,c,w,al){d.push(ax,ay,az,bx,by,bz,0,1,c[0],c[1],c[2],w);}
 var red=[.91,.22,.09];
 if(front>0&&front<150)O.ray.forEach(function(q){var k=(front-q[3])/16;if(k>0&&k<1&&d.length<12*70){var s=Math.sin(k*Math.PI);add(sx,sy,zs,q[0],q[1],q[2],red,1.5*s);}});
 var idl=1-ss(.07,.12,p);if(idl>0)for(var h=0;h<2;h++){var f0=t*.42+h*.5,n0=Math.floor(f0),fr=f0-n0,Q=O.ray[(n0*17+h*29)%O.ray.length];if(Q[3]<95){var gr=1-Math.pow(1-Math.min(1,fr*4),3),al=Math.min(1,(1-fr)*1.6)*idl;add(sx,sy,zs,sx+(Q[0]-sx)*gr,sy+(Q[1]-sy)*gr,zs+(Q[2]-zs)*gr,red,1.35*al);}}
 var N=FOOT.length,out=1-ss(.86,.94,p);
 if(p>.52&&out>0)FOOT.forEach(function(f,i){var r=RND[i],a=li(.525+r*.05,.575+r*.05,p),q=L(f[0],f[1]),g=zt(q[0],q[1]);
  if(a>0){var e=1-Math.pow(1-a,3),fl=1-ss(.60+r*.03,.66+r*.03,p);if(fl>0)add(sx,sy,zs,sx+(q[0]-sx)*e,sy+(q[1]-sy)*e,zs+(g+1-zs)*e,red,1.3*fl);}
  var b=li(.565+r*.05,.60+r*.05,p);if(b>0){var dz=Math.pow(1-b,2)*9;add(q[0],q[1],g+dz-.1,q[0],q[1],g+dz+1.25,[.80,.62,.38],3.4*out);add(q[0],q[1],g+dz+1.25,q[0],q[1],g+dz+1.75,red,3.6*out);}});
 var sp=li(.625,.72,p)*N;if(sp>0&&out>0)for(var i=0;i<N;i++){var k=Math.min(1,Math.max(0,sp-i));if(k<=0)break;var A=L(FOOT[i][0],FOOT[i][1]),B=L(FOOT[(i+1)%N][0],FOOT[(i+1)%N][1]),za=zt(A[0],A[1])+1,zb=zt(B[0],B[1])+1;add(A[0],A[1],za,A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k,za+(zb-za)*k,red,2.2*out);}
 if(d.length){var m=Math.min(d.length/12,160);gl.bindBuffer(gl.ARRAY_BUFFER,O.dyn.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array(d.slice(0,m*12)));O.dyn.n=m;gl.uniform1f(u.uMode,1);lines(u,O.dyn,1,2,.95,1);}
 gl.depthMask(true);hud(p);
}

/* ---------- napisy przypiete do terenu ---------- */
var mk=root.querySelector('.stan'),lab=[],box=root.querySelector('.rzedne');
function labels(){var pts=[[-62,-24],[-40,22],[38,-34],[58,4],[-18,-78],[64,48],[-84,30],[20,-58],[-6,40],[96,-20]];if(phone)pts=[[-34,18],[32,-36],[-22,-66],[44,20],[-40,-22]];
 O.m.forEach(function(q){var e=document.createElement('i');e.textContent='m';box.appendChild(e);lab.push({e:e,x:q[0],y:q[1],z:zt(q[0],q[1])+.2,d:Math.hypot(q[0]-ST[0],q[1]-ST[1])});});
 pts=pts.filter(function(q){return O.m.every(function(m){return Math.hypot(m[0]-q[0]-6,m[1]-q[1])>13;});});
 pts.forEach(function(q){var e=document.createElement('span');e.textContent=(zt(q[0],q[1])+65).toFixed(2).replace('.',',');box.appendChild(e);lab.push({e:e,x:q[0],y:q[1],z:zt(q[0],q[1])+.2,d:Math.hypot(q[0]-ST[0],q[1]-ST[1])});});}
function hud(p){var q=pr(ST[0],ST[1],zt(ST[0],ST[1])),h=Math.min(phone?62:84,Math.max(phone?30:34,px/dpr*7/q[2])),o=1-ss(.70,.76,p);mk.style.transform='translate('+(q[0]*W).toFixed(1)+'px,'+(q[1]*H).toFixed(1)+'px) translate(-50%,-100%)';mk.style.height=h.toFixed(1)+'px';mk.style.opacity=o;
 lab.forEach(function(l){var s=pr(l.x,l.y,l.z),v=Math.min(li(l.d+6,l.d+22,front),1-ss(.56,.64,p),s[0]*W>W-50?0:1);l.e.style.opacity=v.toFixed(2);if(v>0)l.e.style.transform='translate('+(s[0]*W).toFixed(1)+'px,'+(s[1]*H).toFixed(1)+'px)';});}

/* ---------- petla ---------- */
var cap=phone?1.6:1.75,q0=1,cur=0,run=false,last=0,acc=0,cnt=0;
function size(){var r=root.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);dpr=Math.min(devicePixelRatio||1,cap)*q0;var w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}}
function target(){var r=stage.getBoundingClientRect(),k=r.height-root.offsetHeight;return Math.min(1,Math.max(0,-r.top/k));}
function loop(n){if(!run)return;requestAnimationFrame(loop);var dt=Math.min(.05,(n-last)/1000||.016);last=n;var tg=target();cur+=(tg-cur)*(1-Math.exp(-dt*5.2));if(Math.abs(tg-cur)<.00004)cur=tg;if(!lost)frame(cur,n/1000);cap_(cur);
 acc+=dt;cnt++;if(cnt===50){var a=acc/50;if(a>.027&&q0>.62){q0*=.82;size();if(a>.036&&O.t.length>1)O.t.pop();}acc=0;cnt=0;}}
var caps=[].slice.call(stage.querySelectorAll('[data-od]')).map(function(e){return{e:e,a:+e.dataset.od,b:+e.dataset.do,z:e.classList.contains('zaslona')};});
function cap_(p){caps.forEach(function(c){var i=c.a<=0?1:ss(c.a,c.a+.05,p),o=c.b>=1?0:ss(c.b-.05,c.b,p),v=i*(1-o);if(c.z){c.e.style.opacity=Math.max(.004,v).toFixed(3);return;}c.e.style.opacity=v.toFixed(3);c.e.style.transform='translate3d(0,'+((1-i)*26-o*26).toFixed(1)+'px,0)';if(!c.w){c.w=1;c.e.style.visibility='visible';}var n=v<.05;if(c.n!==n){c.n=n;c.e.inert=n;}});}
var seen=true;function gate(){var on=seen&&!document.hidden;if(on&&!run){run=true;last=performance.now();requestAnimationFrame(loop);}else if(!on)run=false;}
/* zanim scena sie wczyta, napisy i tak ida za przewijaniem (na plakacie) */
if(!test)(function przed(){if(gotowe)return;cap_(target());requestAnimationFrame(przed);})();
var sfx=phone?'-m':'';
Promise.all([bin('scena.bin'),bin('drzewa-a.bin'),img('teren'+sfx+'.webp'),img('srodek'+sfx+'.webp'),img('maska.webp')]).then(function(r){
 for(var k in S)PR[k]=prog(S[k]);
 size();build(r);labels();
 if(test){window.__kadr=function(p,t){size();cur=p;frame(p,t||0);cap_(p);gl.finish();};bin('drzewa-b.bin').then(function(b){if(!phone)O.t.push(treeVao(b));stage.classList.add('zyje');window.__kadr(+(location.search.match(/kadr=([\d.]+)/)||[0,0])[1]);window.__gotowe=1;});return;}
 frame(.32,0);frame(.6,0);frame(.82,0);gl.finish(); /* rozgrzewka: shadery i bufory zanim ktos przewinie */
 cur=target();frame(cur,performance.now()/1000);cap_(cur);gotowe=true;stage.classList.add('zyje');
 addEventListener('resize',size,{passive:true});document.addEventListener('visibilitychange',gate);
 new IntersectionObserver(function(e){seen=e[0].isIntersecting;gate();}).observe(root);gate();
 if(!phone)bin('drzewa-b.bin').then(function(b){O.t.push(treeVao(b));});
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();lost=true;stage.classList.remove('zyje');});
}).catch(function(e){if(window.console)console.warn('scena:',e&&e.message);window.__blad=String(e&&e.message);bez();});
})();
