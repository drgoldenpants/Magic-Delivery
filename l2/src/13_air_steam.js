// ---------- level 2, the air: steam and smoke ----------
// A puff is a card that knows how light falls through it from six sides (right, left, top, bottom, front, back). Eight heaps of heads are worked out once in the page as real bodies; so sun, sky, lamps and fire light every puff from where they stand, for the cost of one card.
//   L2AIR.puff(c, {p, r, v, rot, seed, dens, age, col, sun, amb, hot})   one puff into the list c (an array): place, radius (m), speed (m/s, for the smear), age 0..1 (it frays from its rim inwards), colour of the smoke itself (1,1,1 = steam),
//                 sun: share of the sun and moon that reaches it, amb: share of the sky (in a hall: small), hot: own glow [r,g,b]
//   L2AIR.plume(c, n, {...})   a whole plume at picture n, see below: chimney, valve, engine, whistle, the wake of a moving thing
//   L2AIR.steam(n, h, cam, pcam, env, c, {lamps})   draws the list, sorted, soft where it touches things. After L2AIR.air
{const A=L2AIR,NV=8,NG=80;
 A.WINDS=[1.7,0,.7];   // the wind over the roofs, m/s
 A.puff=(c,q)=>{c.push(q);return q;};
 // p, dir: places or functions of the picture (a moving thing leaves its steam behind where it was); v: speed at the mouth, tau: how soon the air stops it (s); r0, r1: radius at the mouth and at the end; life (s), rate (puffs a second), rise: how fast it climbs by its heat (m/s),
 // wind: share of the wind it takes, turb: how far it wanders (m), on(n): 0..1 how much comes out, col, dens, sun, amb, hot, seed
 A.plume=(c,n,o)=>{const t=n/30,L=o.life||4,ra=o.rate||6,tau=o.tau??.5,v=o.v??3,r0=o.r0??.3,r1=o.r1??2,sd=(o.seed||1)*7919,W=o.windv||A.WINDS,wk=o.wind??1,rise=o.rise??1,tb=o.turb??r1*.6,f=x=>typeof x==='function';
  for(let i=Math.ceil((t-L)*ra);i<=Math.floor(t*ra);i++){const h=k=>hash3(i,sd,k),b=(i-.8*h(1))/ra,a=t-b,u=a/L;if(u<=0||u>=1)continue;const S=o.on?o.on(b*30):1;if(S<=.02)continue;
   const p=f(o.p)?o.p(b*30):o.p,d=V.norm(f(o.dir)?o.dir(b*30):o.dir||[0,1,0]),sp=o.spread??.14,dd=V.norm([d[0]+(h(2)-.5)*2*sp,d[1]+(h(3)-.5)*2*sp,d[2]+(h(4)-.5)*2*sp]),e=exp(-a/tau),go=v*S*tau*(1-e)*(.8+.4*h(5)),w=a-1.1*(1-exp(-a/1.1)),g=Math.pow(u,.62),r=mix(r0,r1*(.75+.5*h(6)),g)*mix(.55,1,sstep(0,.10,u)),up=rise*(a-.7*(1-exp(-a/.7)))*(1-.35*u);
   const q=x=>tb*u*(noise1(i*3.7+sd%97+x*17+a*.55)+.5*noise1(i*1.9+x*31+a*1.3)),P=[p[0]+dd[0]*go+W[0]*wk*w+q(1),p[1]+dd[1]*go+W[1]*wk*w+up+q(2)*.5,p[2]+dd[2]*go+W[2]*wk*w+q(3)],k=1-exp(-a/1.1);
   c.push({u:1,p:P,r,v:[dd[0]*v*S*e+W[0]*wk*k,dd[1]*v*S*e+W[1]*wk*k+rise*(1-exp(-a/.7)),dd[2]*v*S*e+W[2]*wk*k],rot:h(7)*TAU+(h(8)-.5)*.7*a,seed:i*13+sd,dens:(o.dens??1)*S*sstep(0,.05,u)*Math.pow(1-u,1.15)*mix(1,.62,g),age:u,col:o.col,sun:f(o.sun)?o.sun(P):o.sun,amb:o.amb,hot:o.hot&&V.mul(o.hot,exp(-a*(o.cool||3)))});}return c;};
 // ---- the eight heaps: density in a block, light from six sides by adding up along the axes, then looked at from the front
 A.bake=()=>{if(A.bk)return A.bk;const N=NG,N2=N*N,NN=N2*N,T=128,w=T*4,hh=T*2,d1=new Uint8Array(w*hh*4),d2=new Uint8Array(w*hh*4),rho=new Float32Array(NN),Lg=Array.from({length:6},()=>new Float32Array(NN));
  // a coarse block of noise that repeats, instead of asking for it cell by cell
  const M_=32,nb=new Float32Array(M_**3),R0=rng(77);for(let i=0;i<nb.length;i++)nb[i]=R0();const ns=(x,y,z)=>{const i=floor(x),j=floor(y),k=floor(z);let a=x-i,b=y-j,c=z-k;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);const g=(p,q,r)=>nb[((k+r)&31)*1024+((j+q)&31)*32+((i+p)&31)];return mix(mix(mix(g(0,0,0),g(1,0,0),a),mix(g(0,1,0),g(1,1,0),a),b),mix(mix(g(0,0,1),g(1,0,1),a),mix(g(0,1,1),g(1,1,1),a),b),c);};
  for(let v=0;v<NV;v++){const R=rng(300+v*31),B=[[0,0,0,.40]];for(let i=0;i<7;i++){const y=1-2*(i+.5)/7,a=i*2.39996+R(),r=sqrt(1-y*y),e=.30+.10*R();B.push([cos(a)*r*e,y*e,sin(a)*r*e,.24+.09*R()]);}for(let i=0;i<30;i++){const y=1-2*(i+.5)/30,a=i*2.39996+R()*1.2,r=sqrt(1-y*y),e=.50+.10*R();B.push([cos(a)*r*e,y*e,sin(a)*r*e,.10+.11*R()]);}
   for(let k=0,o=0;k<N;k++)for(let j=0;j<N;j++)for(let i=0;i<N;i++,o++){const x=(i+.5)/N*2-1,y=(j+.5)/N*2-1,z=(k+.5)/N*2-1,l=Math.hypot(x,y,z);if(l>.96){rho[o]=0;continue;}let s=-9;for(const b of B){const q=b[3]-Math.hypot(x-b[0],y-b[1],z-b[2]);if(q>s)s=q;}if(s<-.12){rho[o]=0;continue;}
    s+=.13*(ns(x*4+v*5,y*4,z*4)-.5)+.09*(ns(x*9,y*9+v*7,z*9)-.5)+.05*(ns(x*19,y*19,z*19+v)-.5);rho[o]=clamp((s+.015)/.14)*(1-sstep(.80,.95,l));}
   const K=17/N;const run=(L,at,dir)=>{for(let a=0;a<N;a++)for(let b=0;b<N;b++){let s=0;for(let c=0;c<N;c++){const o=at(a,b,dir>0?c:N-1-c);s+=rho[o]*K;const q=s-rho[o]*K*.5;L[o]=.55*exp(-q*1.15)+.30*exp(-q*.38)+.15*exp(-q*.10);}}};
   run(Lg[0],(a,b,c)=>a*N2+b*N+c,-1);run(Lg[1],(a,b,c)=>a*N2+b*N+c,1);run(Lg[2],(a,b,c)=>a*N2+c*N+b,-1);run(Lg[3],(a,b,c)=>a*N2+c*N+b,1);run(Lg[4],(a,b,c)=>c*N2+a*N+b,-1);run(Lg[5],(a,b,c)=>c*N2+a*N+b,1);
   const P=new Float32Array(N2*8);for(let j=0;j<N;j++)for(let i=0;i<N;i++){let T_=1,od=0;const s=[0,0,0,0,0,0];for(let k=N-1;k>=0;k--){const o=k*N2+j*N+i,a=1-exp(-rho[o]*K*1.25);if(a>0){for(let q=0;q<6;q++)s[q]+=T_*a*Lg[q][o];T_*=1-a;od+=rho[o]/N;}}const g=1-T_,o=(j*N+i)*8;for(let q=0;q<6;q++)P[o+q]=g>1e-4?s[q]/g:0;P[o+6]=min(1,od*1.55);P[o+7]=g;}
   // where nothing is the light of the neighbours goes on, or the rims would be dark
   for(let it=0;it<10;it++)for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const o=(j*N+i)*8;if(P[o+7]>.02)continue;let w=0;const s=[0,0,0,0,0,0];for(const e of[-8,8,-8*N,8*N]){const q=o+e;if(P[q]>0){w++;for(let c=0;c<6;c++)s[c]+=P[q+c];}}if(w)for(let c=0;c<6;c++)P[o+c]=s[c]/w;}
   const x0=(v&3)*T,y0=(v>>2)*T;for(let j=0;j<T;j++)for(let i=0;i<T;i++){const x=clamp((i+.5)/T*N-.5,0,N-1.001),y=clamp((j+.5)/T*N-.5,0,N-1.001),a=floor(x),b=floor(y),u=x-a,t=y-b,g=c=>{const p=(b*N+a)*8+c;return mix(mix(P[p],P[p+8],u),mix(P[p+8*N],P[p+8*N+8],u),t);},o=((y0+j)*w+x0+i)*4;for(let c=0;c<4;c++)d1[o+c]=clamp(g(c))*255+.5;d2[o]=clamp(g(4))*255+.5;d2[o+1]=clamp(g(5))*255+.5;d2[o+2]=clamp(g(6))*255+.5;d2[o+3]=255;}}
  const mk=d=>{const g=gl,t=tex2D(w,hh,g.RGBA8);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.pixelStorei(g.UNPACK_ALIGNMENT,4);g.texSubImage2D(g.TEXTURE_2D,0,0,0,w,hh,g.RGBA,g.UNSIGNED_BYTE,d);return t;};return A.bk=[mk(d1),mk(d2)];};
 const VS=`#version 300 es
precision highp float;layout(location=0)in vec2 aQ;layout(location=1)in vec4 iP;layout(location=2)in vec4 iK;layout(location=3)in vec4 iV;layout(location=4)in vec4 iC;layout(location=5)in vec4 iH;
uniform mat4 uVP,uPVP,uCamM;uniform vec3 uEye,uKey,uKeyC,uSky,uHor,uGnd;uniform vec4 uLp[16];uniform vec3 uLc[16];uniform int uLn;uniform float uHz,uHh;
uniform highp sampler2DShadow uSm;uniform mat4 uSM[3];uniform float uShOn;out float vSh;
float sunAt(vec3 p){for(int c=0;c<3;c++){vec3 q=(uSM[c]*vec4(p,1.)).xyz*.5+.5;vec2 e=abs(q.xy-.5);if(max(e.x,e.y)<.47&&q.z<1.)return textureLod(uSm,vec3((vec2(float(c&1),float(c>>1))+q.xy)*.5,q.z),0.);}return 1.;}
out vec2 q;out vec3 tq;flat out vec4 k;flat out vec3 c0,c1,c2,c3,c4,c5,vHot,vCol;flat out vec4 vv;flat out vec3 kd;flat out float vR,vMi;flat out vec3 vKey;
vec3 amb(vec3 d){return d.y>0.?mix(uHor,uSky,d.y):mix(uHor,uGnd,-d.y);}
void main(){vec3 F=normalize(uEye-iP.xyz),X=normalize(cross(uCamM[1].xyz,F)),Y=cross(F,X);float c=cos(iK.x),s=sin(iK.x);vec3 A=X*c+Y*s,B=Y*c-X*s;vec3 w=iP.xyz+(A*aQ.x+B*aQ.y)*iP.w;q=aQ;tq=w;k=iK;vR=iP.w;
 vec3 n=vec3(0.);float am=iC.w*.46;c0=amb(A)*am;c1=amb(-A)*am;c2=amb(B)*am;c3=amb(-B)*am;c4=amb(F)*am;c5=amb(-F)*am;kd=vec3(dot(uKey,A),dot(uKey,B),dot(uKey,F));
 vSh=1.;if(uShOn>.5){float s=0.;vec3 b=iP.xyz+(A*aQ.x+B*aQ.y)*iP.w*.45;for(int i=0;i<6;i++){float g=float(i)*2.4;s+=sunAt(b+(A*cos(g)+B*sin(g)+F*(float(i)*.3-.75))*iP.w*.40);}vSh=s/6.;}
 vKey=uKeyC*iV.w*.60;vec3 L;
 for(int i=0;i<uLn;i++){vec3 l=uLp[i].xyz-iP.xyz;float d2=dot(l,l),d=sqrt(d2)+1e-4;l/=d;float a=clamp(1.-d2/(uLp[i].w*uLp[i].w),0.,1.);a=a*a*.95/(d2+.4+iP.w*iP.w*.35);if(a<=0.)continue;vec3 e=vec3(dot(l,A),dot(l,B),dot(l,F)),g=e*e;L=uLc[i]*a;L/=1.+.22*max(L.r,max(L.g,L.b));c0+=L*(g.x*step(0.,e.x)+.10);c1+=L*(g.x*step(e.x,0.)+.10);c2+=L*(g.y*step(0.,e.y)+.10);c3+=L*(g.y*step(e.y,0.)+.10);c4+=L*(g.z*step(0.,e.z)+.10);c5+=L*(g.z*step(e.z,0.)+.10);}
 vHot=iH.rgb;vMi=iH.a;vCol=iC.rgb;vec4 C=uVP*vec4(iP.xyz,1.),D=uPVP*vec4(iP.xyz-iV.xyz/60.,1.);float dist=length(uEye-iP.xyz);vv=vec4(D.w<.05||C.w<.05?vec2(0.):clamp((C.xy/C.w-D.xy/D.w)*.5,-1.,1.),dist,0.);
 float y0=uEye.y,y1=iP.y,dy=y1-y0,m=abs(dy)<1.?exp(-y0/uHh):uHh*(exp(-y0/uHh)-exp(-y1/uHh))/dy;vv.w=exp(-uHz*m*dist);gl_Position=uVP*vec4(w,1.);}`;
 const FS=G_AIRSKY+`precision highp sampler3D;in vec2 q;in vec3 tq;flat in vec4 k;flat in vec3 c0,c1,c2,c3,c4,c5,vHot,vCol;flat in vec4 vv;flat in vec3 kd;flat in float vR,vMi;flat in vec3 vKey;in float vSh;uniform vec3 uMiC;uniform sampler2D uT1,uT2,uZ,uCld;uniform sampler3D uBil;uniform vec3 uEye;uniform vec2 uRes;uniform float uPx;layout(location=0)out vec4 o;layout(location=1)out vec4 v;
void main(){float r2=dot(q,q);if(r2>.95)discard;float sd=fract(k.y*.61803),id=floor(fract(k.y*.7548)*8.),fl=fract(k.y*.5698)<.5?-1.:1.;vec2 e=vec2(q.x*fl,q.y),t=(clamp(e*.5+.5,.01,.99)+vec2(mod(id,4.),floor(id/4.)))/vec2(4.,2.);vec4 a=textureLod(uT1,t,0.),b=textureLod(uT2,t,0.);
 // fine heads and folds, in the axes of the puff, so they turn and grow with it
 float ld=max(0.,log2(uPx*vv.z/vR*128.*.36)),dp=b.z;vec3 h=vec3(q*.36+sd*7.,sd*3.+k.w*.35);vec4 n1=textureLod(uBil,h,ld),n2=textureLod(uBil,h.yzx*2.7+.4,ld+1.4);float n=(n1.r-.5)*1.15+(n2.r-.5)*.42,er=mix(.10,.60,k.w);
 float od=max(0.,dp*(1.+n*1.5)-er*(.26-n*.55))*(1.-smoothstep(.70,.95,r2)),A=1.-exp(-od*k.z*mix(4.2,2.6,k.w));if(A<.003)discard;
 float z=texelFetch(uZ,ivec2(gl_FragCoord.xy),0).z,D=length(tq-uEye);if(z>0.)A*=smoothstep(-.15,.75,(z-D)/vR+.25*(b.z-.5));A*=smoothstep(.25,1.3,D/max(vR*.55,.5));{vec4 q=texture(uCld,gl_FragCoord.xy*.5/vec2(textureSize(uCld,0)));A*=1.-q.x*smoothstep(q.y*.94,q.y*1.05,D);}if(A<.003)discard;
 float ex=fl<0.?1.:0.;vec3 L=c0*mix(a.x,a.y,ex)+c1*mix(a.y,a.x,ex)+c2*a.z+c3*a.w+c4*b.x+c5*b.y;
 {vec3 p2=kd*kd;L+=vKey*vSh*(p2.x*(kd.x>0.?mix(a.x,a.y,ex):mix(a.y,a.x,ex))+p2.y*(kd.y>0.?a.z:a.w)+p2.z*(kd.z>0.?b.x:b.y*(1.+1.4*pow(-kd.z,8.))));}
 float sl=dot((vec3(n1.g,n1.b,n1.a)-.5)*vec3(-1.),vec3(kd.xy,kd.z))*2.2;L*=clamp(1.+n*.55+sl*.8,.45,1.6)*.62;
 vec3 c=L*vCol+vHot*(.4+b.z);vec3 d=normalize(tq-uEye);if(vv.w<.985){vec3 H=airClear(normalize(vec3(d.x,max(d.y,.03),d.z)))+airGlow(normalize(vec3(d.x,max(d.y,0.),d.z)))*.7;c=mix(H,c,vv.w);}
 c=mix(uMiC,c,vMi);o=vec4(c*A,A);v=vec4(vv.xy,vv.z,1.)*A;}`;
 A.steam=(n,h,cam,pcam,env,c,o={})=>{if(!c.length)return 0;const g=gl,q=typeof h==='number'?A.day(h):h,f=[-cam.w[8],-cam.w[9],-cam.w[10]],L=[];if(!A.dz)A.depth(env);
  for(const e of c){const d=V.sub(e.p,cam.pos),z=V.dot(d,f);if(z<-e.r||e.dens<.004)continue;const x=cam.F/ASP*V.dot(d,[cam.w[0],cam.w[1],cam.w[2]]),y=cam.F*V.dot(d,[cam.w[4],cam.w[5],cam.w[6]]),m=e.r*cam.F*1.3;if(z>e.r*2&&(abs(x)>z+m||abs(y)>z+m||e.r/z*cam.F*H<1.2))continue;L.push([V.dot(d,d),e]);}
  L.sort((a,b)=>b[0]-a[0]);if(!L.length)return 0;const B=A.sb&&A.sb.length>=L.length*20?A.sb:A.sb=new Float32Array(max(512,L.length*2)*20);
  L.forEach(([,e],i)=>B.set([...e.p,e.r,e.rot||0,((e.seed||0)%9973+9973)%9973,e.dens,clamp(e.age||0),...(e.v||[0,0,0]),(e.sun??1)*exp(-max(0,q.mist.top-e.p[1])*q.mist.k*2.2),...(e.col||[1,1,1]),e.amb??1,...(e.hot||[0,0,0]),A.veil(e.p,cam.pos,q)],i*20));
  if(!A.sv){A.sv=g.createVertexArray();g.bindVertexArray(A.sv);const a=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,a);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);A.si=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,A.si);for(let i=0;i<5;i++){g.enableVertexAttribArray(i+1);g.vertexAttribPointer(i+1,4,g.FLOAT,false,80,i*16);g.vertexAttribDivisor(i+1,1);}g.bindVertexArray(null);}
  g.bindBuffer(g.ARRAY_BUFFER,A.si);g.bufferData(g.ARRAY_BUFFER,B.subarray(0,L.length*20),g.DYNAMIC_DRAW);const t=A.bake();A.ps||=new Prog('l2steam',FS,VS);
  g.bindFramebuffer(g.FRAMEBUFFER,env.ms?env.mfb:env.fb);g.viewport(0,0,W,H);g.disable(g.DEPTH_TEST);g.depthMask(false);g.disable(g.CULL_FACE);blendPre();
  A.ps.use({...A.uSky(q),...A.lampU(n,cam,o.lamps),uVP:cam.vp,uPVP:pcam.vp,uCamM:cam.w,uEye:cam.pos,uKey:q.key,uKeyC:q.keyC,uSky:q.sky,uHor:q.hor,uGnd:q.gnd,uHz:q.haze,uHh:A.HAZEH,uMiC:[0,1,2].map(i=>q.keyC[i]*.015+q.sky[i]*.075+q.hor[i]*.085+q.gnd[i]*.08),uT1:t[0],uT2:t[1],uZ:A.dz.tex[0],uCld:o.U&&o.U.uCld||POST.black,uBil:LIVESKY.bulges(),...(o.U?{uSm:o.U.uSm,uSM:o.U.uSM,uShOn:o.U.uShOn}:{uShOn:0}),uRes:[W,H],uPx:2/(cam.F*H)});
  g.bindVertexArray(A.sv);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,L.length);g.bindVertexArray(null);g.disable(g.BLEND);g.depthMask(true);g.enable(g.DEPTH_TEST);return L.length;};
}
