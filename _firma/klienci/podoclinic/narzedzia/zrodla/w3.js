// Brzeg jeziora: mokry piasek, ślady stóp i fala, która je zmywa. Czysty WebGL, bez bibliotek.
(function(){
var cv=document.getElementById('brzeg'),gl=cv.getContext('webgl',{alpha:false,antialias:false});if(!gl)return;
var spokoj=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=innerWidth<=820;
var vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var fs=['precision highp float;uniform vec2 S;uniform float t,U,O;uniform vec4 P[7];uniform float B[7];',
'float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}',
'float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}',
'float el(vec2 p,vec2 c,vec2 r,float a){p-=c;float s=sin(a),k=cos(a);p=vec2(p.x*k+p.y*s,-p.x*s+p.y*k)/r;return length(p);}',
// odcisk: x w bok, y od pięty (-.5) do palców (.5)
'float sm(float a,float b){float k=.42,h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}',
'float odc(vec2 p){float d=el(p,vec2(-.005,-.345),vec2(.130,.150),0.);d=sm(d,el(p,vec2(.070,-.12),vec2(.092,.24),.08)+.10);d=sm(d,el(p,vec2(-.060,.150),vec2(.150,.120),-.22));d=sm(d,el(p,vec2(.075,.120),vec2(.140,.125),.3));',
' float q=smoothstep(1.06,.62,d);d=el(p,vec2(-.130,.372),vec2(.076,.096),0.);d=min(d,el(p,vec2(-.018,.392),vec2(.045,.060),0.));d=min(d,el(p,vec2(.070,.365),vec2(.041,.054),.1));d=min(d,el(p,vec2(.144,.318),vec2(.037,.048),.2));d=min(d,el(p,vec2(.206,.255),vec2(.034,.043),.3));',
' return max(q,smoothstep(1.1,.5,d)*.86);}',
'float linia(float x,float u){return U+.030*sin(x*1.7+u*.21)+.020*sin(x*4.3-u*.33)+.05*(fb(vec2(x*2.2,u*.16))-.5);}',
'float wys(vec2 p){vec2 w=mat2(.8,.6,-.6,.8)*p;float h=(ns(p*5.)-.5)*.020+(ns(w*13.+3.)-.5)*.006+(ns(p*41.+ns(w*30.))-.5)*.0011+(ns(w*230.)-.5)*.00042;for(int i=0;i<7;i++){if(B[i]<.01)continue;vec2 d=p-P[i].xy;if(dot(d,d)>.034)continue;float s=sin(P[i].z),c=cos(P[i].z);d=vec2(d.x*c+d.y*s,-d.x*s+d.y*c);d.x*=P[i].w;d/=O;float o=odc(d);float br=smoothstep(.0,.35,o)*(1.-smoothstep(.35,.8,o));h+=B[i]*(br*.0045-o*.0165*(1.+.12*ns(p*40.)));}return h;}',
'void main(){vec2 p=gl_FragCoord.xy/S.y;float pe=1.+(.5-p.y)*.0;vec2 q=vec2((p.x-.5*S.x/S.y)*pe,p.y);',
' float L=linia(q.x,t);float d=q.y-L;', // d>0 woda
' float e=1.1/S.y+.0008;float h=wys(q);vec3 N=normalize(vec3(h-wys(q+vec2(e,0.)),h-wys(q+vec2(0.,e)),e*.62));vec3 G=normalize(vec3(-.62,.50,.60));',
' float mo=smoothstep(-.24,-.015,d+(fb(q*5.)-.5)*.05);vec3 suchy=mix(vec3(.84,.765,.655),vec3(.905,.845,.75),fb(q*3.+4.)),mokry=mix(vec3(.55,.475,.385),vec3(.62,.545,.45),fb(q*4.));vec3 k=mix(suchy,mokry,mo);',
' k*=1.+(h1(floor(gl_FragCoord.xy*.7))-.5)*.10;float df=dot(N,G);k*=.40+.86*max(0.,df)+.06;float sp=pow(max(0.,dot(reflect(-G,N),normalize(vec3(.0,.30,1.)))),18.);k+=sp*mo*vec3(.75,.88,.90)*.32;',
' if(d>-.02){float gl0=max(d,0.);vec2 r=vec2(fb(q*6.+vec2(t*.22,-t*.12)),fb(q*6.+vec2(5.-t*.18,t*.15)))-.5;float ca=ns(q*17.+r*5.+t*.35),cb=ns(q*17.-r*5.-t*.30+9.);float ka=pow(1.-abs(ca-cb),9.);',
'  vec3 pl=vec3(.40,.66,.62),gb=vec3(.050,.300,.320);vec3 wo=mix(k*vec3(.70,.93,.90)*1.05,pl*.80,smoothstep(.0,.13,gl0)*.72);wo=mix(wo,gb,smoothstep(.07,.40,gl0));wo+=ka*vec3(.55,.75,.70)*.30*(1.-smoothstep(.05,.42,gl0));',
'  wo+=vec3(.6,.85,.85)*pow(max(0.,fb(q*vec2(5.,13.)+r*2.+vec2(0.,t*.12))-.46),2.)*1.1*smoothstep(.12,.5,gl0);',
'  float pi=fb(q*13.+r*2.2+vec2(t*.10,t*.05));float kr=smoothstep(-.006,.004,d);k=mix(k,wo,kr);',
'  float f1=smoothstep(.036+.03*pi,.0,abs(d-.010))*smoothstep(.22,.52,pi+.22);float b2=abs(d-.105-.03*sin(q.x*3.+t*.4));float f2=smoothstep(.045,.0,b2)*smoothstep(.42,.62,pi)*ka*1.1;float f3=smoothstep(.06,.0,abs(d-.23-.03*sin(q.x*2.-t*.3)))*smoothstep(.45,.65,pi)*ka*.8;',
'  float sit=smoothstep(.34,.60,fb(q*34.+r*5.));float fo=clamp(f1*(.60+.40*sit)+f2+f3,0.,1.);k=mix(k,vec3(.96,.985,.975)*(.90+.10*ns(q*90.)),fo*.94);}',
' else {float cs=smoothstep(-.050,-.02,d);k*=1.-.16*cs;}',
' float g=smoothstep(.50,1.,p.y);k=mix(k,vec3(.040,.235,.250),g*.45);gl_FragColor=vec4(pow(k,vec3(.96)),1.);}'].join('\n');
function sh(ty,s){var x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var la=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
var u={S:gl.getUniformLocation(pr,'S'),t:gl.getUniformLocation(pr,'t'),U:gl.getUniformLocation(pr,'U'),O:gl.getUniformLocation(pr,'O'),P:gl.getUniformLocation(pr,'P'),B:gl.getUniformLocation(pr,'B')};
var sk=mob?1:.8,as,wid=true,rid=0,t0=0,T=17,P=new Float32Array(28),B=new Float32Array(7),spadki=0,ost=0;
function roz(){var d=Math.min(devicePixelRatio||1,1.5)*sk;cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;gl.viewport(0,0,cv.width,cv.height);as=cv.width/cv.height;
 var n=7,st=mob?.128:.205;for(var i=0;i<n;i++){var x=(i-(n-1)/2)*st+(mob?0:.16),w=i%2?1:-1;P[i*4]=x;P[i*4+1]=(mob?.115:.125)+w*(mob?.036:.044)+.018*Math.sin(i*1.3);P[i*4+2]=-1.38+.08*Math.sin(i*2.1);P[i*4+3]=-w}}
function gl2(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function rys(t){var c=t%T,f=gl2((c-9)/2.6)*(1-gl2((c-12)/4.4)),lin=(mob?.265:.285)+.012*Math.sin(t*.55)-f*(mob?.27:.29);
 for(var i=0;i<7;i++){var on=gl2((c-.5-i*.95)/.35);var zm=1-gl2((c-10.3)/1.5);B[i]=on*zm}gl.uniform2f(u.S,cv.width,cv.height);gl.uniform1f(u.t,t);gl.uniform1f(u.U,lin);gl.uniform1f(u.O,mob?.165:.225);gl.uniform4fv(u.P,P);gl.uniform1fv(u.B,B);gl.drawArrays(gl.TRIANGLES,0,3)}
function kl(now){rid=0;if(!t0)t0=now-5200;if(ost&&now-ost>34&&now-ost<400){if(++spadki===40&&sk>.45){sk*=.72;spadki=0;roz()}}else spadki=Math.max(0,spadki-1);ost=now;rys((now-t0)/1000);if(wid)rid=requestAnimationFrame(kl)}
roz();var z,lw=innerWidth;addEventListener('resize',function(){if(mob&&innerWidth===lw)return;lw=innerWidth;clearTimeout(z);z=setTimeout(function(){roz();if(spokoj)rys(8.4)},120)});
if(spokoj)rys(8.4);else{rid=requestAnimationFrame(kl);new IntersectionObserver(function(e){wid=e[0].isIntersecting;ost=0;if(wid&&!rid)rid=requestAnimationFrame(kl)}).observe(cv)}
})();
