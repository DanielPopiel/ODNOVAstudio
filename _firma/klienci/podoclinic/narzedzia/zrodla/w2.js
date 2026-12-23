// Mapa stopy: tysiące pinów 3D układa się w odcisk stopy. Czysty WebGL2, bez bibliotek.
(function(){
var cv=document.getElementById('piny'),sc=document.getElementById('mapa'),gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl){document.documentElement.classList.add('bez3d');return}
var spokoj=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=innerWidth<=820;
// kształt podeszwy: x -1..1, y 0 (pięta) .. 1 (palce); strefy: 1 palce, 2 śródstopie, 3 pięta
var P=[[.02,.105,.40,.115,0,1,3],[.17,.27,.31,.20,.06,.56,2],[.17,.46,.37,.20,.05,.56,2],[-.27,.672,.35,.112,-.22,.98,2],[.12,.668,.38,.108,.12,.88,2],[.43,.600,.27,.115,.30,.80,2],
[-.42,.888,.225,.082,-.06,1,1],[-.085,.905,.132,.052,.03,.82,1],[.165,.876,.120,.047,.12,.76,1],[.385,.832,.112,.043,.24,.70,1],[.575,.772,.108,.040,.38,.66,1]];
var A=2.55; // długość stopy względem połowy szerokości
function stopa(x,y){var h=0,z=0,s=0;for(var i=0;i<P.length;i++){var p=P[i],dx=x-p[0],dy=(y-p[1])*A,c=Math.cos(p[4]),n=Math.sin(p[4]),a=(dx*c+dy*n)/p[2],b=(-dx*n+dy*c)/(p[3]*A),d=a*a+b*b;if(d<1.15){var v=p[5]*Math.pow(Math.max(0,1-d/1.15),.42);if(v>s){s=v;z=p[6]}h=Math.max(h,v)+Math.min(h,v)*.10}}return[Math.min(h,1.12),z]}
var K=mob?.052:.040,X=mob?1.42:2.9,Y0=-.34,Y1=mob?1.32:1.36,ins=[],row=0;
for(var y=Y0*A;y<Y1*A;y+=K*.866,row++)for(var x=-X;x<X;x+=K){var xx=x+(row%2?K/2:0),q=stopa(xx,y/A);ins.push(xx,y-A*.5,q[0],q[1])}
var N=ins.length/4,seg=mob?6:8,ge,sk=1,wolno=0,ost=0;
function v(r,y,a,ny){ge.push(Math.cos(a)*r,y,Math.sin(a)*r,ny)}
function geo(){ge=[];for(var i=0;i<seg;i++){var a=i/seg*6.28318,b=(i+1)/seg*6.28318,pr=[[1,-1.2,0],[1,0,.15],[.72,.52,.62],[0,.78,1]];for(var j=0;j<3;j++){var u=pr[j],w=pr[j+1];v(u[0],u[1],a,u[2]);v(w[0],w[1],a,w[2]);v(u[0],u[1],b,u[2]);v(u[0],u[1],b,u[2]);v(w[0],w[1],a,w[2]);v(w[0],w[1],b,w[2])}}}geo();
var vs='#version 300 es\nprecision highp float;layout(location=0)in vec4 g;layout(location=1)in vec4 s;uniform mat4 M;uniform float r,t,W,Z,zi,sk;uniform vec2 m;uniform float ms;out vec3 n;out vec3 c;out vec3 w;out float hh;'+
'float ea(float x){x=clamp(x,0.,1.);return 1.-pow(1.-x,3.);}'+
'void main(){float d=length(s.xy-vec2(0.,-1.15));float k=ea((W-d)*1.6);float ov=sin(clamp((W-d)*2.1,0.,3.14159));'+
'float h=s.z*k*.40+ov*.07*step(.01,W);h+=.016*sin(s.x*3.1+t*.9)*sin(s.y*2.3-t*.7);float md=length(s.xy-m);h-=ms*.24*exp(-md*md*16.)*(s.z>.02?1.:-.55);'+
'float me=(s.w<.5)?0.:(abs(s.w-Z)<.5?1.:0.);float on=Z<.5?1.:mix(.25,1.,me);h+=zi*me*.10;'+
'vec3 p=vec3(s.x+g.x*r,h+g.y*r,-(s.y)+g.z*r);if(g.y<-1.)p.y=-.16;'+
'float a=atan(g.z,g.x);n=normalize(vec3(g.x*(1.-g.w),g.w+.001,g.z*(1.-g.w)));w=p;hh=h;'+
'vec3 me0=vec3(.30,.36,.37),t1=vec3(.77,.66,.585),t2=vec3(1.,.70,.42),t3=vec3(1.,.40,.24);float q=s.z*k;vec3 cc=mix(me0,t1,smoothstep(.02,.35,q));cc=mix(cc,t2,smoothstep(.55,.86,q)*.9);cc=mix(cc,t3,smoothstep(.84,1.04,q));'+
'c=mix(me0*.75,cc,s.w<.5?1.:mix(1.,on,min(1.,zi*1.2)));if(s.w<.5)c=me0*mix(1.,.62,zi);gl_Position=M*vec4(p,1.);}';
var fs='#version 300 es\nprecision highp float;in vec3 n,c,w;in float hh;uniform vec3 E;out vec4 o;void main(){vec3 N=normalize(n),L=normalize(vec3(-.55,.78,.42)),V=normalize(E-w),H=normalize(L+V);float df=max(0.,dot(N,L)),sp=pow(max(0.,dot(N,H)),38.),ri=pow(1.-max(0.,dot(N,V)),3.);'+
'float ao=smoothstep(-.16,.10,w.y-hh+.12);vec3 k=c*(.20+.92*df)*mix(.28,1.,ao)+vec3(1.,.93,.86)*sp*.50+vec3(.30,.52,.56)*ri*.30*ao;float f=smoothstep(1.25,2.55,length(w.xz*vec2(1.12,.92)));k=mix(pow(k,vec3(.94)),vec3(.063,.094,.106),f);o=vec4(k,1.);}';
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x}
var pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);gl.useProgram(pg);var U={};['M','r','t','W','Z','zi','m','ms','E'].forEach(function(k){U[k]=gl.getUniformLocation(pg,k)});
function bf(l,d,dv){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(l,dv)}bf(0,ge,0);bf(1,ins,1);
gl.enable(gl.DEPTH_TEST);gl.clearColor(.063,.094,.106,1);
function mul(a,b){var o=new Float32Array(16);for(var i=0;i<4;i++)for(var j=0;j<4;j++)for(var k=0;k<4;k++)o[j*4+i]+=a[k*4+i]*b[j*4+k];return o}
function nor(v){var l=Math.hypot(v[0],v[1],v[2]);return[v[0]/l,v[1]/l,v[2]/l]}function cr(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}function dt(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
// ujęcia kamery: [obrót, wzniesienie, odległość, cel x, cel z]; z ujemne = palce
var KAM=[[-.40,.86,4.35,.02,.10],[-.34,.92,3.4,.02,-.86],[.34,.88,3.7,.05,-.18],[-.30,.80,3.5,0,.92]],kam=KAM[0].slice(),strefa=0,moc=0,kro=[].slice.call(document.querySelectorAll('.krok')),ID={paznokcie:1,srodstopie:2,pieta:3};
var W,H,wid=true,rid=0,t0=0,mx=9,my=9,ms=0,mc=0,V,Mx,E,Q,sx,sy;
function roz(){var d=Math.min(devicePixelRatio||1,mob?1.75:1.5)*sk;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;gl.viewport(0,0,cv.width,cv.height)}
function cel(){var s=scrollY+innerHeight*.5,b=0,f=0;for(var i=0;i<kro.length;i++){var r=kro[i].getBoundingClientRect(),m=r.top+scrollY+Math.min(r.height,innerHeight)*.5;if(s>=m)b=i;}if(b<kro.length-1){var g=function(i){var r=kro[i].getBoundingClientRect();return r.top+scrollY+Math.min(r.height,innerHeight)*.5};f=(s-g(b))/(g(b+1)-g(b));f=Math.max(0,Math.min(1,(f-.25)/.5));f=f*f*(3-2*f)}return[b,f]}
// słabszy sprzęt: po ok. 40 wolnych klatkach mniejsza rozdzielczość i prostsze piny
function kl(now){rid=0;if(!t0)t0=now;if(ost&&now-ost>34&&now-ost<400){if(++wolno===40&&sk>.5){sk*=.75;wolno=0;if(seg>4){seg=4;geo();bf(0,ge,0)}roz()}}else wolno=Math.max(0,wolno-1);ost=now;var t=(now-t0)/1000,c=cel(),a=KAM[c[0]],b=KAM[Math.min(3,c[0]+1)];for(var i=0;i<5;i++){var g=a[i]+(b[i]-a[i])*c[1];kam[i]+=(g-kam[i])*(spokoj?1:.09)}
 var ns=c[1]>.5?Math.min(3,c[0]+1):c[0];if(spokoj){strefa=ns;moc=ns?1:0}else if(ns!==strefa){if(moc<.06)strefa=ns;moc+=(0-moc)*.2}else moc+=((strefa?1:0)-moc)*.08;
 mc+=(ms-mc)*.10;rys(spokoj?0:t,spokoj?9:t*1.15);if(wid&&!spokoj)rid=requestAnimationFrame(kl)}
function rys(t,fala){var az=kam[0]+Math.sin(t*.22)*.10,el=kam[1],r=kam[2]*(mob?1.42:1),T=[kam[3],.05,kam[4]];E=[T[0]+Math.sin(az)*Math.cos(el)*r,T[1]+Math.sin(el)*r,T[2]+Math.cos(az)*Math.cos(el)*r];
 var z=nor([E[0]-T[0],E[1]-T[1],E[2]-T[2]]),x=nor(cr([0,1,0],z)),y=cr(z,x);V=[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dt(x,E),-dt(y,E),-dt(z,E),1];
 var f=1/Math.tan(.40),as=W/H,n=.1,fa=30;Q=[f/as,0,0,0,0,f,0,0,mob?0:-.40,mob?-.48:0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0];Mx=mul(Q,V);sx=x;sy=[x,y,z,f,as];
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(U.M,false,Mx);gl.uniform1f(U.r,K*.44);gl.uniform1f(U.t,t);gl.uniform1f(U.W,fala);gl.uniform1f(U.Z,strefa);gl.uniform1f(U.zi,moc);gl.uniform2f(U.m,mx,my);gl.uniform1f(U.ms,mc);gl.uniform3fv(U.E,E);gl.drawArraysInstanced(gl.TRIANGLES,0,ge.length/4,N)}
if(matchMedia('(hover:hover)').matches){sc.addEventListener('pointermove',function(e){if(!sy)return;var r=cv.getBoundingClientRect(),X=(e.clientX-r.left)/W*2-1-(mob?0:.40),Yy=1-(e.clientY-r.top)/H*2,q=sy,d=[0,1,2].map(function(i){return q[0][i]*X*q[4]/q[3]+q[1][i]*Yy/q[3]-q[2][i]}),k=-(E[1]-.22)/d[1];if(k>0){mx=E[0]+d[0]*k;my=-(E[2]+d[2]*k);ms=1}});sc.addEventListener('pointerleave',function(){ms=0})}
roz();addEventListener('resize',function(){roz();if(spokoj)kl(1)});if(spokoj){kl(1);addEventListener('scroll',function(){requestAnimationFrame(kl)},{passive:true})}else rid=requestAnimationFrame(kl);
new IntersectionObserver(function(e){wid=e[0].isIntersecting;ost=0;if(wid&&!rid&&!spokoj)rid=requestAnimationFrame(kl)}).observe(sc);
})();
