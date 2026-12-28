// ---------- level 2, S7, the glass garden 4: how leaves, petals, bark, moss and the coloured glass of the butterflies look, and how they are drawn ----------
const PALMS_=(()=>{const o={};
 const VS=`#version 300 es
precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aT;layout(location=3)in vec2 aC;layout(location=4)in vec4 iA;layout(location=5)in vec4 iB;layout(location=6)in vec4 iC;layout(location=7)in vec4 iK;
uniform mat4 uVP,uPVP,uM,uPM;uniform float uT;out vec3 vW,vN,vL;out vec4 vC,vQ;out vec2 vU;flat out float vKd;flat out vec4 vI;out vec2 vA;
// the warm air of the house moves the leaves a little: slow, each plant for itself
vec3 sway(vec3 w,float t){float p=iK.x*41.+w.x*.35+w.z*.3;return vec3(sin(t*.9+p)+.5*sin(t*2.1+p*1.7+aP.y*2.),.45*sin(t*1.3+p*1.3+aP.x*3.),cos(t*.8+p*1.1)+.5*sin(t*1.9+p+aP.z*2.))*aT.w*aT.w*iK.w;}
void main(){vec4 p=vec4(aP,1.);vec3 l=vec3(dot(iA,p),dot(iB,p),dot(iC,p)),n=vec3(dot(iA.xyz,aN),dot(iB.xyz,aN),dot(iC.xyz,aN));vec3 a=(uM*vec4(l+sway(l,uT),1.)).xyz,b=(uPM*vec4(l+sway(l,uT-1./60.),1.)).xyz;vW=a;vL=aP;vN=mat3(uM)*n;vU=aT.xy;vKd=aT.z;vA=aC;vI=iK;gl_Position=vC=uVP*vec4(a,1.);vQ=uPVP*vec4(b,1.);}`;
 const FS=()=>L2.glsl()+`in vec3 vW,vN,vL;in vec4 vC,vQ;in vec2 vU;flat in float vKd;flat in vec4 vI;in vec2 vA;uniform float uClipY;layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;
vec3 petal(float c){return c<.1?vec3(.80,.78,.70):c<.3?vec3(.78,.20,.17):c<.5?vec3(.80,.47,.07):c<.76?mix(vec3(.03,.42,.36),vec3(.10,.62,.52),(c-.5)*4.):vec3(.42,.17,.52);}
vec3 glas(float c){return c<.2?vec3(.005,.42,.40):c<.4?vec3(.95,.30,.012):c<.6?vec3(.80,.018,.02):c<.8?vec3(.012,.05,.55):vec3(.95,.60,.12);}
void main(){if(vW.y<uClipY)discard;int k=int(vKd+.5);float d=length(vW-uEye),u=vU.x,v=vU.y,sd=vI.x,c=vA.y,near=smoothstep(26.,6.,d);vec3 V=normalize(uEye-vW),N=normalize(vN);if(!gl_FrontFacing)N=-N;Surf s=l2surf();s.ao=vA.x;float big=n3(vW*.9),fine=n3(vW*17.);
 if(k==0){s.alb=mix(vec3(.050,.125,.018),vec3(.150,.245,.045),clamp(c*.7+.35*v*v+.25*(big-.5),0.,1.));s.rough=.55;s.thin=.85;}
 else if(k==1){float r=.5+.5*cos(v*22.);s.alb=mix(vec3(.030,.090,.020),vec3(.090,.170,.035),clamp(c*.8+.3*(big-.5),0.,1.))*(.86+.18*r*near);s.alb=mix(s.alb,vec3(.20,.17,.06),smoothstep(.86,1.,u)*.6);s.rough=.40;s.thin=.55;}
 else if(k==2){float m=smoothstep(.10,.02,abs(v)),w=abs(fract(u*17.-abs(v)*1.5)-.5)*2.,ve=smoothstep(.80,.98,w);s.alb=mix(vec3(.034,.110,.020),vec3(.115,.225,.035),clamp(c*.85+.4*(big-.5),0.,1.))*(1.-.16*w*near);s.alb=mix(s.alb,vec3(.20,.30,.09),max(m,ve*.35*near)*.7);s.rough=.33+.12*fine;s.thin=.8;s.coat=.25;
  vec3 a=dFdx(vW),b=dFdy(vW);float h=(w*.004-m*.006)*near;vec3 pr=cross(b,N),qr=cross(N,a);float det=dot(a,pr);vec3 g=sign(det)*(dFdx(h)*pr+dFdy(h)*qr)/max(abs(det),1e-9);N=normalize(N-g/max(1.,length(g)*2.5));}
 else if(k==3){float f=n2(vec2(u*9.,v*22.)),r=n2(vec2(u*38.,v*5.));s.alb=mix(vec3(.045,.026,.014),vec3(.17,.115,.065),f*.6+.4*r)*(.7+.5*big);float mo=smoothstep(.50,.70,big+.25*(fine-.5));s.alb=mix(s.alb,vec3(.055,.10,.022),mo*.7*step(c,.55));s.rough=.9;s.ao*=.6+.4*r;}
 else if(k==4){vec3 q=petal(c);s.alb=q*(.75+.35*u)*(1.-.18*smoothstep(.6,1.,abs(v)));s.alb=mix(s.alb,q*q*.8,(1.-u)*.4);s.rough=.5;s.thin=.8;}
 else if(k==5){float a=v*3.14159,q=abs(fract(a*14./3.14159)-.5)*2.,e=smoothstep(.86,.99,q)*smoothstep(1.,.2,u)+smoothstep(.93,1.,abs(fract(u*6.+.13*sin(a*28.))-.5)*2.)*.4;s.alb=mix(vec3(.055,.150,.028),vec3(.120,.215,.045),clamp(big+.35*(fine-.5)+(sd-.5)*.5,0.,1.));s.alb*=1.-.28*e*near;s.alb=mix(s.alb,vec3(.23,.075,.05),smoothstep(.965,1.,u)*(gl_FrontFacing?.75:1.));s.rough=.55;s.coat=.12;s.thin=.2;}
 else if(k==7){float w=n3(vL*vec3(9.,1.,26.)),q=n3(vL*41.);vec3 g=glas(c)*(.55+.7*w);s.alb=g*.35;s.rough=.5;s.coat=.0;s.ao=.5;N=normalize(N+(vec3(w,q,n3(vL*37.+9.))-.5)*.10);float e=min(min(u,1.-u),1.-abs(v))*2.;s.emit=g*(l2amb(-N)*.26+l2amb(vec3(0.,1.,0.))*.16+uSunC*(.012+l2sun(vW,uSun))*(.03+.09*abs(dot(N,uSun))+.08*pow(max(dot(-V,uSun),0.),6.)))*(.72+.28*smoothstep(0.,.35,e));}
 else{float a=fbm3(vW*.8,4),b=n3(vW*31.);s.alb=mix(mix(vec3(.030,.020,.012),vec3(.045,.075,.016),smoothstep(.40,.56,a+.12*b)),vec3(.085,.135,.028),smoothstep(.52,.74,a+.2*(b-.5)));s.rough=.95;s.ao*=.65+.35*b;}
 if(k<7)s.alb*=1.+(vI.y-.5)*.5;s.alb=mix(s.alb,s.alb.grb*vec3(1.35,.95,.7),(vI.z)*.35*step(vKd,2.5));
 if(dot(N,V)<.03)N=normalize(N+V*(.03-dot(N,V)));s.n=N;s.rough=min(1.,s.rough+min(.3,length(fwidth(N))*.3));
 oC=vec4(l2air(l2lit(s,vW,V),vW),1.);vec2 m=vC.w<.02||vQ.w<.02?vec2(0.):clamp((vC.xy/vC.w-vQ.xy/vQ.w)*.5,-1.,1.);oV=vec4(m,d,1.);}`;
 let P=null;const prog=()=>P||={main:new Prog('s7veg',FS(),VS),dep:new Prog('s7vegd','void main(){}',VS)};
 const rows=m=>[m[0],m[4],m[8],m[12],m[1],m[5],m[9],m[13],m[2],m[6],m[10],m[14]];
 // a kind of plant with all its places: list of {m, k:[seed, light, gold, sway]}, kept in stretches of 40 m along the house
 o.bed=(g,list,{shade=1}={})=>{const Q=new Map();for(const q of list){const k=floor(-q.m[14]/40);if(!Q.has(k))Q.set(k,[]);Q.get(k).push(q);}let r0=0;for(let i=0;i<g.v.length;i+=12)r0=max(r0,Math.hypot(g.v[i],g.v[i+1],g.v[i+2]));
  return[...Q.values()].map(L=>{const a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];let s=0;for(const q of L){for(let i=0;i<3;i++){a[i]=min(a[i],q.m[12+i]);b[i]=max(b[i],q.m[12+i]);}s=max(s,Math.hypot(q.m[0],q.m[1],q.m[2]));}return{mesh:new Mesh(g.v,[3,3,4,2],g.i,L.flatMap(q=>[...rows(q.m),...(q.k||[0,.5,0,.05])]),[4,4,4,4]),p:V.mix(a,b,.5),r:V.len(V.sub(b,a))/2+r0*s,shade};});};
 const free=()=>{gl.bindVertexArray(null);gl.disable(gl.CULL_FACE);};
 o.draw=(c,b,B,Bp=B)=>c.own({p:M.pt(B,b.p),r:b.r,mirror:1,draw(pass,U,vp){if(pass==='shadow'&&!b.shade)return;const p=prog();gl.disable(gl.CULL_FACE);if(pass==='shadow')p.dep.use({uVP:vp,uPVP:vp,uM:B,uPM:B,uT:c.t});else p.main.use({...U,uM:B,uPM:Bp,uT:c.t,uClipY:pass==='mirror'?(U.uClipY??-1e9):-1e9});b.mesh.draw();free();}});
 return o;})();
