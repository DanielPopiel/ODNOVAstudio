// Szklana lupa: powiększa to, co jest pod nią (zdjęcie i napisy hero). Czysty WebGL, bez bibliotek.
(function(){
var hero=document.getElementById('hero'),cv=document.getElementById('lupa'),im=hero.querySelector('.foto'),gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});if(!gl)return;
var spokoj=matchMedia('(prefers-reduced-motion:reduce)').matches;
var vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var fs=['precision highp float;uniform sampler2D t;uniform vec2 S,C,T;uniform float R;',
'vec3 tx(vec2 p){return texture2D(t,p/S).rgb;}',
'void main(){vec2 p=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y);vec2 v=(p-C)/R;',
' float z=dot(v,T);v*=1.+z*.42;v+=T*dot(v,v)*.08;float d=length(v);vec2 n=d>0.?v/d:vec2(0.);',
' float px=1.6/R;vec4 o=vec4(0.);',
' vec2 sv=(p-C)/R-vec2(.10,.17)-T*.12;float sd=length(sv);o=vec4(.16,.03,.09,1.)*.36*(1.-smoothstep(.80,1.28,sd));',
' float g=1.-smoothstep(.88-px,.88+px,d);',
' if(d<.9){float k=mix(.52,.60,d*d)+.55*pow(d/.88,9.);vec2 q=v*R;float ab=.010+.030*pow(d,5.);',
'  vec3 c=vec3(tx(C+q*(k-ab)).r,tx(C+q*k).g,tx(C+q*(k+ab)).b);',
'  c*=1.-.26*smoothstep(.70,.88,d);c+=.05;',
'  vec2 h=v-vec2(-.36,-.48);h=mat2(.80,.60,-.60,.80)*h;float gl1=1.-smoothstep(.0,1.,length(h/vec2(.34,.12)));c+=gl1*.42;',
'  float ed=smoothstep(.74,.86,d)*max(0.,dot(n,normalize(vec2(.55,.83))));c+=ed*.34;',
'  o=mix(o,vec4(c,1.),g);}',
' float r=(d-.94)/.075;if(abs(r)<1.1){float nz=sqrt(max(0.,1.-r*r));vec3 N=normalize(vec3(n*r+T*.5,nz+.05));vec3 L=normalize(vec3(-.45,-.70,.62));',
'  float df=max(0.,dot(N,L)),sp=pow(max(0.,dot(reflect(-L,N),vec3(0.,0.,1.))),26.);vec3 m=mix(vec3(.50,.42,.47),vec3(.99,.975,.98),.28+.78*df)+sp*.7;',
'  m+=vec3(.55,.20,.34)*.16*pow(1.-nz,2.);float a=1.-smoothstep(1.-.10,1.,abs(r));o=mix(o,vec4(m,1.),a);}',
' gl_FragColor=o;}'].join('\n');
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
var u={};['S','C','T','R','t'].forEach(function(k){u[k]=gl.getUniformLocation(pr,k)});
var tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]].forEach(function(x){gl.texParameteri(gl.TEXTURE_2D,x[0],x[1])});
var W,H,D,R,mob,dom,got=false;
// kopia hero (tło, zdjęcie, tekst) jako tekstura, żeby lupa naprawdę powiększała
function kopia(){
 var r=hero.getBoundingClientRect();W=r.width;H=r.height;mob=innerWidth<=820;D=Math.min(devicePixelRatio||1,mob?2:1.5);cv.width=W*D;cv.height=H*D;gl.viewport(0,0,cv.width,cv.height);
 var q=Math.min(2,4096/Math.max(W,H)),k=document.createElement('canvas');k.width=W*q;k.height=H*q;var c=k.getContext('2d');c.scale(q,q);c.fillStyle='#fbf9fb';c.fillRect(0,0,W,H);
 var f=im.getBoundingClientRect(),fw=f.width,fh=f.height,o=document.createElement('canvas');o.width=fw*q;o.height=fh*q;var x=o.getContext('2d');x.scale(q,q);
 var s=Math.max(fw/im.naturalWidth,fh/im.naturalHeight),op=getComputedStyle(im).objectPosition.split(' ').map(parseFloat);x.drawImage(im,(fw-im.naturalWidth*s)*op[0]/100,(fh-im.naturalHeight*s)*op[1]/100,im.naturalWidth*s,im.naturalHeight*s);
 x.globalCompositeOperation='destination-in';var g=mob?x.createLinearGradient(0,0,0,fh):x.createLinearGradient(0,0,fw,0);if(mob){g.addColorStop(0,'#000');g.addColorStop(.66,'#000');g.addColorStop(1,'#0000')}else{g.addColorStop(0,'#0000');g.addColorStop(.46,'#000')}x.fillStyle=g;x.fillRect(0,0,fw,fh);c.drawImage(o,f.left-r.left,f.top-r.top,fw,fh);
 var bt=hero.querySelector('.btn'),br=bt.getBoundingClientRect();c.fillStyle=getComputedStyle(bt).backgroundColor;c.beginPath();c.roundRect(br.left-r.left,br.top-r.top,br.width,br.height,br.height/2);c.fill();
 var tw=document.createTreeWalker(hero.querySelector('.hero-t'),NodeFilter.SHOW_TEXT),n;while(n=tw.nextNode()){var st=getComputedStyle(n.parentElement);c.font=st.fontWeight+' '+st.fontSize+' '+st.fontFamily;c.fillStyle=st.color;if('letterSpacing'in c)c.letterSpacing=st.letterSpacing==='normal'?'0px':st.letterSpacing;
  var re=/\S+/g,m;while(m=re.exec(n.data)){var ra=document.createRange();ra.setStart(n,m.index);ra.setEnd(n,m.index+m[0].length);var z=ra.getBoundingClientRect(),mm=c.measureText(m[0]);c.fillText(m[0],z.left-r.left,z.top-r.top+(z.height-(mm.fontBoundingBoxAscent+mm.fontBoundingBoxDescent))/2+mm.fontBoundingBoxAscent)}}
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,k);
 R=mob?Math.min(W*.21,100):Math.min(W*.115,H*.215);
 // punkty, nad którymi lupa się zatrzymuje: stopa na zdjęciu i koniec nagłówka
 var ix=(fw-im.naturalWidth*s)*op[0]/100+f.left-r.left,iy=(fh-im.naturalHeight*s)*op[1]/100+f.top-r.top,hh=hero.querySelectorAll('h1 span')[2].getBoundingClientRect();
 dom=[[Math.min(W-R*1.12,ix+im.naturalWidth*s*.835),iy+im.naturalHeight*s*.70],[hh.left-r.left+hh.width*.80,hh.top-r.top+hh.height*.5]];
 if(!got){got=true;px=dom[0][0];py=dom[0][1]}
}
var px=0,py=0,vx=0,vy=0,tx=0,ty=0,mx=null,my,mt=0,raz=false,wid=true,rid=0,t0=performance.now();
if(matchMedia('(hover:hover)').matches)hero.addEventListener('pointermove',function(e){if(e.target.closest('.cta')){mx=null;raz=true;return}var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;mt=performance.now()});
function kl(now){rid=0;var t=(now-t0)/1000,cx,cy;
 if(mx!==null&&now-mt<3500){cx=mx;cy=my}else{if(t>=13)raz=true;var f=raz?0:t/13,e=f<.42?0:f<.54?(f-.42)/.12:f<.86?1:1-(f-.86)/.14;e=e*e*(3-2*e);cx=dom[0][0]+(dom[1][0]-dom[0][0])*e+Math.sin(t*.7)*R*.20;cy=dom[0][1]+(dom[1][1]-dom[0][1])*e+Math.cos(t*.9)*R*.12-Math.sin(e*Math.PI)*R*.8}
 var ox=px,oy=py;px+=(cx-px)*.085;py+=(cy-py)*.085;tx+=((px-ox)/R*3.2-tx)*.12;ty+=((py-oy)/R*3.2-ty)*.12;rys(t);if(wid&&!spokoj)rid=requestAnimationFrame(kl)}
function rys(t){var a=Math.max(-.8,Math.min(.8,tx+Math.sin(t*.8)*.13)),b=Math.max(-.8,Math.min(.8,ty+Math.cos(t*.6)*.11));gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(u.S,W*D,H*D);gl.uniform2f(u.C,px*D,py*D);gl.uniform2f(u.T,a,b);gl.uniform1f(u.R,R*D);gl.drawArrays(gl.TRIANGLES,0,3)}
function start(){kopia();if(spokoj)rys(0);else if(!rid)rid=requestAnimationFrame(kl);
 new IntersectionObserver(function(e){wid=e[0].isIntersecting;if(wid&&!rid&&!spokoj)rid=requestAnimationFrame(kl)}).observe(hero);
 var z,lw=innerWidth;addEventListener('resize',function(){if(innerWidth===lw&&mob)return;lw=innerWidth;clearTimeout(z);z=setTimeout(function(){kopia();if(spokoj)rys(0)},150)})}
Promise.all([im.decode?im.decode().catch(function(){}):0,document.fonts.ready]).then(start);
})();
