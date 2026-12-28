// ---------- level 2, the air: what lies between the eye and the things. Haze of the distance, thin fog in the streets, the sea of mist under the harbour, single clouds near her way ----------
// L2AIR.air(n, h, cam, pcam, env, o): call it when all solid things and the sky stand in env (colour | velocity, distance as length(eye - point), 0 = sky), before steam, lights and glass. It lays itself over the picture.
//   o.lamps  [{p:[x,y,z], col:[r,g,b], r}] lamps that make the fog round them shine (the nearest 16 are taken; r: how far they reach)
//   L2AIR.room({c, h, ry})     halls: a box (centre, half sizes, turn) in which there is no fog and no haze from outside
//   L2AIR.cloud({p, r, seed, from, to, f, dens, veil})  (dens: number or function of n; veil(n) 0..1: she is inside it, an even white round the eye) a single cloud of about r metres beside her way; f(n) -> [x,y,z] if it moves by itself. Seen between the pictures from and to
// 1. half size: the ray through the mist, the street fog and the clouds, in steps that grow with the distance; the skin of the mist is looked for closely, so nothing crawls. 2. full size: the haze, worked out exactly, and the first over it, taken only from points of the same depth
{const A=L2AIR;A.rooms=[];A.heaps=[];A.room=o=>{A.rooms.push({ry:0,...o});return o;};
 A.HAZEH=620;   // height in which the haze gets thin (m)
 // the mist drifts from the harbour side, slowly; its crowns are SW metres high
 A.DRIFT=[1.9,.9];A.SW=24;
 A.cloud=o=>{const R=rng((o.seed||1)*977+13),r=o.r,b=[],m=9;for(let i=0;i<m;i++){const a=i*2.39996+R()*.7,e=i?Math.sqrt(i/m)*.92:0,q=i?mix(.50,.30,i/m)*(.8+.4*R()):.60;b.push([cos(a)*e*r*1.15,(i?(.16-.30*e)+R()*.18:.12)*r,sin(a)*e*r*.85,q*r]);}A.heaps.push({from:0,to:5400,dens:1,...o,b});return o;};
 const ROOM=`uniform vec4 uRa[4],uRb[4];uniform int uRn;
// how many metres of the ray up to t lie in halls
float inRooms(vec3 e,vec3 d,float t){float s=0.;for(int i=0;i<uRn;i++){float c=uRa[i].w,n=uRb[i].w;vec3 p=e-uRa[i].xyz,q=vec3(c*p.x-n*p.z,p.y,n*p.x+c*p.z),r=vec3(c*d.x-n*d.z,d.y,n*d.x+c*d.z);r+=vec3(lessThan(abs(r),vec3(1e-5)))*1e-5;vec3 a=(-uRb[i].xyz-q)/r,b=(uRb[i].xyz-q)/r,l=min(a,b),h=max(a,b);s+=max(0.,min(min(h.x,h.y),min(h.z,t))-max(max(l.x,l.y),max(l.z,0.)));}return s;}
float roomAt(vec3 w){float s=1.;for(int i=0;i<uRn;i++){float c=uRa[i].w,n=uRb[i].w;vec3 p=w-uRa[i].xyz,q=abs(vec3(c*p.x-n*p.z,p.y,n*p.x+c*p.z))-uRb[i].xyz;s*=smoothstep(-3.,1.,max(q.x,max(q.y,q.z)));}return s;}
`;
 const FS1=G_AIRSKY+ROOM+`in vec2 uv;precision highp sampler3D;uniform sampler3D uBil;uniform sampler2D uZ;uniform mat4 uW,uVP,uPVP;uniform vec2 uK,uLow,uMist;uniform vec3 uEye,uKey,uKeyC,uSky,uHor,uGnd;uniform vec4 uDr;uniform float uPx,uSw,uAng;uniform vec3 uMl,uMa;
uniform vec4 uVeil,uCs,uLp[16];uniform vec3 uCl,uCa;uniform vec3 uLc[16];uniform int uLn,uHn;uniform vec4 uHb[54],uHs[6];uniform vec3 uHo[6];
layout(location=0)out vec4 o;layout(location=1)out vec4 v;layout(location=2)out vec4 oc;
const mat3 R1=mat3(.80,.36,-.48,-.48,.877,0.,.36,.31,.877);
float lodOf(float px,float L){return max(0.,log2(px*128./L));}
// ---- the sea of mist: how deep p lies in it (m). Three sizes of swell, the large ones long and low, the small ones round like cloud heads
float deep(vec3 p,float px,out float fold){vec3 q=vec3(p.x-uDr.x,p.y*1.5,p.z-uDr.y);vec4 a=textureLod(uBil,vec3(q.x/1450.,uDr.z*.3+.13,q.z/1450.),lodOf(px,1450.)+1.);float s=uMist.y-p.y+uSw*2.6*(a.r-.5);fold=.5;if(abs(s)>uSw*2.6)return s;
 vec4 b=textureLod(uBil,R1*(q/430.)+vec3(0.,uDr.z*.7,.31),lodOf(px,430.)),c=textureLod(uBil,R1*(q.zxy/138.)+vec3(.4,uDr.z*1.7,0.),lodOf(px,138.));s+=uSw*(2.2*(b.r-.5)+.80*(c.r-.5));fold=.5+(b.r-.5)*1.1+(c.r-.5)*.8;
 if(abs(s)<uSw*.7){vec4 e=textureLod(uBil,R1*(q/41.)+vec3(.1,uDr.z*4.,.7),lodOf(px,41.));s+=uSw*.26*(e.r-.5);fold+=(e.r-.5)*.5;}return s;}
// ---- the single clouds: heaps of balls with heads on them
float heap(int k,vec3 p,float px,bool fine,out float fold){vec3 c=uHo[k];float r=uHs[k].x,s=-1e4;for(int i=0;i<9;i++){vec4 b=uHb[k*9+i];vec3 q=p-c-b.xyz;s=max(s,b.w-length(q));}
 s=min(s,(p.y-c.y+r*.20)*.8);fold=.5;if(s<-.34*r)return s;vec3 q=(p-c)/r+uHs[k].z;float w=smoothstep(-.20,.12,(p.y-c.y)/r),h=uHs[k].w;
 vec4 a=textureLod(uBil,q*.62+vec3(0.,-h,0.),lodOf(px,r/.62));s+=r*mix(.44,.54,uCs.x)*(a.r-.52)*mix(.45,1.,w);fold=.5+(a.r-.5)*1.3;if(fine){vec4 b=textureLod(uBil,R1*(q*1.9)+vec3(0.,-h*2.,.3),lodOf(px,r/1.9));s+=r*mix(.17,.085,uCs.x)*(b.r-.5)*mix(.5,1.,w);fold+=(b.r-.5)*mix(.9,.45,uCs.x);vec4 e=textureLod(uBil,R1*(q.zxy*6.1),lodOf(px,r/6.1));s+=r*mix(.045,.012,uCs.x)*(e.r-.5);fold+=(e.r-.5)*mix(.4,.10,uCs.x);}return s;}
float zH(ivec2 p){ivec2 m=textureSize(uZ,0)-1;vec4 q;for(int i=0;i<4;i++){float z=texelFetch(uZ,min(2*p+ivec2(i&1,i>>1),m),0).z;q[i]=z<=0.?2e4:z;}return((p.x+p.y)&1)==0?min(min(q.x,q.y),min(q.z,q.w)):max(max(q.x,q.y),max(q.z,q.w));}
float ph(float c){return .42+.38*pow(max(c,0.),4.)+1.1*pow(max(c,0.),22.);}
void main(){vec3 d=normalize(mat3(uW)*vec3((uv*2.-1.)*uK,-1.));float z=zH(ivec2(gl_FragCoord.xy));float mu=dot(d,uKey),P=ph(mu);vec3 S=vec3(0.);float al=0.,zs=0.;vec3 amb=(uSky+uGnd+2.*uHor)*.25,HZ=airClear(normalize(vec3(d.x,.03,d.z)))+airGlow(normalize(vec3(d.x,max(d.y,.0),d.z)))*.7;
 // ---- inside a cloud: an even white round the eye (uVeil: colour, share per metre), lighter and darker in soft drifts. For the movement it counts as far as 60 m, for what it hides (oc) as quite near
 float vl=0.;if(uVeil.w>0.){float l=min(z,260.),f=textureLod(uBil,(uEye+d*28.)/95.,1.).r,g=textureLod(uBil,R1*(uEye+d*17.)/61.,1.).r;al=1.-exp(-uVeil.w*l*max(.2,1.+1.5*(f-.5)));S=al*uVeil.rgb*(1.+.42*(f-.5)+.34*(g-.5)+.10*mu);zs=al*min(l,60.);vl=al*max(min(l,60.)-4.,0.);}
 // ---- single clouds, the nearest first (they come sorted)
 for(int k=0;k<uHn;k++){float r=uHs[k].x*1.75;vec3 q=uEye-uHo[k];float b=dot(q,d),c=dot(q,q)-r*r,e=b*b-c;if(e<=0.||al>.97)continue;e=sqrt(e);float t0=max(-b-e,0.),t1=min(-b+e,z);if(t1<=t0)continue;float t=t0,R=uHs[k].x,s0=-1.,la=t0,sg=uHs[k].y*9./R;
  for(int i=0;i<72;i++){if(t>t1||al>.98)break;vec3 p=uEye+d*t;float px=max(t*uPx,.02),fo,s=heap(k,p,px,true,fo);
   if(s<=0.){s0=s;la=t;t+=max(-s*.62,max(px*1.6,R*.012));continue;}
   if(s0<0.){float ta=la,tb=t,sa=s0,sb=s;for(int j=0;j<3;j++){float m=mix(ta,tb,clamp(sa/(sa-sb),.15,.85)),f2,sm=heap(k,uEye+d*m,px,true,f2);if(sm>0.){tb=m;sb=sm;fo=f2;}else{ta=m;sa=sm;}}t=tb;s=sb;p=uEye+d*t;}
   float st=max(R*.030,px*1.6),f1,w=clamp(s/(R*mix(.07,.14,uCs.x)),0.,1.),a=1.-exp(-sg*w*st),l1=heap(k,p+uKey*R*.10,px*2.,true,f1),l2=heap(k,p+uKey*R*.34,px*4.,false,f1),l3=heap(k,p+uKey*R*.8,px*8.,false,f1);
   float od=(max(l1,0.)*.9+max(l2,0.)*1.1+max(l3,0.)*.9)/R*mix(3.4,5.2,uCs.x),E=.62*exp(-od*2.2)+.28*exp(-od*.7)+.10*exp(-od*.2),cr=mix(mix(.55,.44,uCs.x),mix(1.12,1.04,uCs.x),smoothstep(.25,.75,fo)),up=clamp((p.y-uHo[k].y)/R*.8+.55,0.,1.);
   vec3 col=uCl*uKeyC*(.25+.45*pow(max(mu,0.),6.)*exp(-od*1.6))*E*cr*smoothstep(-.35,.25,(s-l1)/(R*.10)+.30)+uCa*mix(1.,mix(.62,.98,up),uCs.x)*mix(uGnd*.45+uHor*.16,uSky*.36+uHor*.14,up)*cr;
   float hz=exp(-uAng*t);col=mix(HZ,col,hz);S+=(1.-al)*a*col;zs+=(1.-al)*a*t;al+=(1.-al)*a;s0=s;la=t;t+=st;}}
 // kept for what is drawn after the air (glass, glows, steam): how much the single clouds hide, and how far away they are
 oc=vec4(al,al>1e-4?(zs-vl)/al:0.,0.,1.);
 // ---- the sea of mist
 if(uMist.x>.0005&&al<.98){float hi=uMist.y+uSw*2.0,t0=0.,t1=min(z,9000.);if(uEye.y>hi){if(d.y>-1e-4)t0=1e9;else t0=(hi-uEye.y)/d.y;}else if(d.y>1e-4)t1=min(t1,(hi-uEye.y)/d.y);float t=t0,s0=-1.,la=t0;
  if(t0<t1)for(int i=0;i<70;i++){if(t>t1||al>.985)break;vec3 p=uEye+d*t;float px=max(t*uPx,.03),fo,s=deep(p,px,fo),cv=smoothstep(-6.,9.,s);
   if(s<-6.){s0=s;la=t;t+=max((-s-5.)*.80/max(.40,abs(d.y)+.30),max(px*2.,1.5));continue;}
   if(s0<-6.&&t-la>4.){t=mix(la,t,clamp((-6.-s0)/(s-s0),.1,1.));p=uEye+d*t;s=deep(p,px,fo);cv=smoothstep(-6.,9.,s);}
   float st=max(2.6,max(px*2.4,t*.010)),kx=uMist.x*cv*roomAt(p),a=1.-exp(-kx*st),f1;
   if(a>.002){float od=0.;od+=max(deep(p+uKey*9.,px*2.,f1),0.)*.30;od+=max(deep(p+uKey*30.,px*4.,f1),0.)*.34;od+=max(deep(p+uKey*85.,px*8.,f1),0.)*.42;od+=max(deep(p+uKey*210.,px*16.,f1),0.)*.30;float E=.66*exp(-od*.15)+.34*exp(-od*.035),up=exp(-max(s,0.)*.020),cr=mix(.50,1.16,smoothstep(.20,.80,fo));
    vec3 col=uKeyC*uMl*E*(.21+.30*pow(max(mu,0.),5.)+.28*pow(max(mu,0.),24.))*cr+uMa*(uSky*.24*(.35+.65*up)+uHor*.10+uGnd*.10)*cr;col=mix(HZ,col,exp(-uAng*t));
    for(int j=0;j<uLn;j++){vec3 q=uLp[j].xyz-p;float r2=dot(q,q);col+=uLc[j]*.10/(1.+r2*.10)*exp(-sqrt(r2)*.03);}
    S+=(1.-al)*a*col;zs+=(1.-al)*a*t;al+=(1.-al)*a;}s0=s;la=t;t+=st;}}
 // ---- the thin fog in the streets: gets less upwards, lies in drifts; lamps shine in it
 if(uLow.x>1e-5&&al<.98){float hi=uLow.y*4.,t0=0.,t1=min(z,2600.);if(uEye.y>hi){if(d.y>-1e-4)t0=1e9;else t0=(hi-uEye.y)/d.y;}else if(d.y>1e-4)t1=min(t1,(hi-uEye.y)/d.y);
  if(t0<t1){float T=1.;vec3 L=vec3(0.);float za=0.,q=pow((t1-t0+8.)/8.,1./14.),a0=8.;for(int i=0;i<14;i++){float a1=a0*q,ta=t0+a0-8.,tb=t0+a1-8.,tm=.5*(ta+tb),dt=tb-ta;a0=a1;vec3 p=uEye+d*tm;float l=lodOf(max(dt*.5,tm*uPx),150.),n1=textureLod(uBil,vec3((p.x-uDr.x*.6)/150.,p.y/60.+uDr.z,(p.z-uDr.y*.6)/150.),l).r,n2=textureLod(uBil,R1*vec3((p.x-uDr.x)/47.,p.y/30.,(p.z-uDr.y)/47.),l+1.7).r;
    float k=uLow.x*exp(-max(p.y,0.)/uLow.y)*max(.08,1.+3.4*(n1-.5)+2.*(n2-.5))*roomAt(p),a=1.-exp(-k*dt);vec3 col=amb*1.05+uKeyC*(.05+.30*pow(max(mu,0.),6.));col=mix(HZ,col,exp(-uAng*tm));L+=T*a*col;za+=T*a*tm;T*=1.-a;}
   // light of the lamps in the fog, worked out along the whole ray
   for(int j=0;j<uLn;j++){vec3 q=uLp[j].xyz-uEye;float b=dot(q,d),h2=max(dot(q,q)-b*b,.05),h=sqrt(h2),I=(atan((min(z,b+uLp[j].w*3.)-b)/h)-atan(-b/h))/h;float k=uLow.x*exp(-max(uLp[j].y,0.)/uLow.y*.5);L+=uLc[j]*max(I,0.)*k*.42*exp(-max(b,0.)*uLow.x*.35)*smoothstep(uLp[j].w*1.6,0.,h);}
   S+=(1.-al)*L;zs+=(1.-al)*za;al+=(1.-al)*(1.-T);}}
 float zm=al>1e-4?zs/al:0.;vec3 wp=uEye+d*max(zm,1.);vec4 a=uVP*vec4(wp,1.),b=uPVP*vec4(wp,1.);o=vec4(S,al);v=vec4(b.w<.05?vec2(0.):clamp((a.xy/a.w-b.xy/b.w)*.5,-1.,1.),zm,1.)*al;}`;
 const FS2=G_AIRSKY+ROOM+`in vec2 uv;uniform sampler2D uZ,uA,uB,uCld;uniform mat4 uW;uniform vec2 uK;uniform vec3 uEye;uniform vec2 uMist,uLow;uniform float uHz,uHh;layout(location=0)out vec4 o;layout(location=1)out vec4 v;
float zH(ivec2 p){ivec2 m=textureSize(uZ,0)-1;vec4 q;for(int i=0;i<4;i++){float z=texelFetch(uZ,min(2*p+ivec2(i&1,i>>1),m),0).z;q[i]=z<=0.?2e4:z;}return((p.x+p.y)&1)==0?min(min(q.x,q.y),min(q.z,q.w)):max(max(q.x,q.y),max(q.z,q.w));}
void main(){vec3 d=normalize(mat3(uW)*vec3((uv*2.-1.)*uK,-1.));vec4 zw=texelFetch(uZ,ivec2(gl_FragCoord.xy),0);float z=zw.z,zz=z<=0.?2e4:z,sh=z<=0.?1.:clamp(zw.w,0.,1.);ivec2 n=textureSize(uA,0);vec2 q=uv*vec2(n)-.5,f=fract(q);ivec2 i=ivec2(floor(q));vec4 a=vec4(0.),b=vec4(0.),a2=vec4(0.),b2=vec4(0.);float w=0.,w2=0.;
 for(int k=0;k<4;k++){ivec2 e=ivec2(k&1,k>>1),p=clamp(i+e,ivec2(0),n-1);float zi=zH(p);float g0=(e.x==1?f.x:1.-f.x)*(e.y==1?f.y:1.-f.y),g=g0*exp(-14.*abs(log(zi/zz)))+1e-5,h=g0*exp(-3.*abs(log(zi/2e4)))+1e-5;vec4 A=texelFetch(uA,p,0),B=texelFetch(uB,p,0);a+=A*g;b+=B*g;w+=g;a2+=A*h;b2+=B*h;w2+=h;}a2/=w2;b2/=w2;a/=w;b/=w;if(z>0.&&w<.12){vec4 cl=textureLod(uCld,uv,0.);float hi=max(uEye.y,uEye.y+d.y*z),lo=min(uEye.y,uEye.y+d.y*z),dy=max(hi-lo,.01),t=uMist.y,un=lo>=t?0.:hi<=t?z:z*(t-lo)/dy,m=dy<.5?exp(-max(lo,0.)/uLow.y):uLow.y*(exp(-max(lo,0.)/uLow.y)-exp(-max(hi,0.)/uLow.y))/dy,k=(1.-exp(-(uMist.x*un+uLow.x*m*z))*(1.-cl.x*smoothstep(cl.y*.94,cl.y*1.05,z)))/max(a2.a,.05),g=1.-smoothstep(.02,.12,w);k=min(k,1.);a=mix(a,a2*k,g);b=mix(b,b2*k,g);}if(sh<.999){a=mix(a2,a,sh);b=mix(b2,b,sh);}
 float th=1.;vec3 H=vec3(0.);if(z>0.){float y0=uEye.y,y1=uEye.y+d.y*z,dy=y1-y0,m=abs(dy)<1.?exp(-y0/uHh):uHh*(exp(-y0/uHh)-exp(-y1/uHh))/dy,l=z-inRooms(uEye,d,z);th=mix(1.,exp(-uHz*m*max(l,0.)),sh);H=airClear(normalize(vec3(d.x,max(d.y,.03),d.z)))+airGlow(normalize(vec3(d.x,max(d.y,.0),d.z)))*.7;}
 o=vec4(H*(1.-th)*(1.-a.a)+a.rgb,1.-th*(1.-a.a));v=b;}`;
 // how much of a point p still comes through mist and street fog to the eye e, 0..1 (haze not counted): for steam and for the halos of lamps, which are drawn after the air
 A.veil=(p,e,q)=>{const d=V.sub(p,e),l=V.len(d)||1,a=max(e[1],p[1]),b=min(e[1],p[1]),dy=max(a-b,.01),under=t=>b>=t?0:a<=t?l:l*(t-b)/dy,H=q.low.top,m=dy<.5?exp(-max(b,0)/H):H*(exp(-max(b,0)/H)-exp(-max(a,0)/H))/dy;return exp(-(q.mist.k*under(q.mist.top)+q.low.k*m*l)*(A.rooms.length?1-A.inRoom(p):1));};
 A.inRoom=p=>{for(const r of A.rooms){const c=cos(r.ry),n=sin(r.ry),x=p[0]-r.c[0],z=p[2]-r.c[2];if(abs(c*x-n*z)<r.h[0]&&abs(n*x+c*z)<r.h[2]&&abs(p[1]-r.c[1])<r.h[1])return 1;}return 0;};
 A.roomU=()=>{const r=A.rooms.slice(0,4),a=new Float32Array(16),b=new Float32Array(16);r.forEach((q,i)=>{a.set([...q.c,cos(q.ry)],4*i);b.set([...q.h,sin(q.ry)],4*i);});return{uRa:a,uRb:b,uRn:r.length};};
 A.lampU=(n,cam,L)=>{const p=new Float32Array(64),c=new Float32Array(48),s=(L||[]).map(l=>({l,d:V.len(V.sub(l.p,cam.pos))})).filter(q=>q.d<900).sort((a,b)=>a.d-b.d),far=s.length>16?s[16].d:900;
  // the lamp that is the next to drop out has already gone dim, so none of them switches
  s.slice(0,16).forEach((q,i)=>{const k=sstep(far,far*.8,q.d);p.set([...q.l.p,q.l.r||20],4*i);c.set(V.mul(q.l.col,k),3*i);});return{uLp:p,uLc:c,uLn:min(16,s.length)};};
 // how soft the single clouds are: larger shapes, soft edges, more shade below; back to the first look before she dives into the second one (S6)
 A.soft=n=>1-sstep(3872,3955,n);
 // the white inside a cloud: its option veil(n), 0 = none, 1 = a seventh of what is 130 m away still comes through
 A.veilU=(n,q)=>{let k=0;for(const h of A.heaps)if(h.veil&&n>=h.from&&n<=h.to)k=max(k,h.veil(n));return[...[0,1,2].map(i=>q.keyC[i]*.20+q.sky[i]*.30+q.hor[i]*.16),-Math.log(1-.86*min(k,1))/130];};
 A.heapU=(n,cam)=>{const b=new Float32Array(216),s=new Float32Array(24),o=new Float32Array(18),f=V.mul([cam.w[8],cam.w[9],cam.w[10]],-1),L=A.heaps.filter(q=>n>=q.from&&n<=q.to).map(q=>{const p=q.f?q.f(n):q.p,e=V.sub(p,cam.pos);return{q,p,d:V.len(e),a:V.dot(e,f)};}).filter(q=>q.a>-q.q.r*1.8&&q.d<5200).sort((x,y)=>x.d-y.d).slice(0,6);
  L.forEach((e,k)=>{o.set(e.p,3*k);s.set([e.q.r,typeof e.q.dens==='function'?e.q.dens(n):e.q.dens,(e.q.seed||1)*.37%1,n*.0006],4*k);e.q.b.forEach((v,i)=>b.set(v,4*(k*9+i)));});return{uHb:b,uHs:s,uHo:o,uHn:L.length};};
 // the distance (and velocity) of the solid picture in a texture of its own, so that it can be read while the picture is written: also for the steam
 A.depth=env=>{const g=gl;if(!A.dz)A.dz=new RT(W,H,1,{nearest:true});else if(A.dz.w!==W||A.dz.h!==H)A.dz.alloc(W,H);A.cpy||=new Prog('l2copy',`in vec2 uv;uniform sampler2D uC;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy),n=textureSize(uC,0)-1;o=texelFetch(uC,p,0);
 // a point on the edge of a thing against the sky is half thing, half sky: its distance is a mean of both and too small. There the farthest neighbour counts
}`);A.dz.bind();g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.disable(g.CULL_FACE);fsq(A.cpy,{uC:env.tex[1]});return A.dz.tex[0];};
 A.air=(n,h,cam,pcam,env,o={})=>{const g=gl,q=typeof h==='number'?A.day(h):h,T=n/30,z=A.depth(env),w=W>>1,hh=H>>1;if(!A.hf)A.hf=new RT(w,hh,3);else if(A.hf.w!==w||A.hf.h!==hh)A.hf.alloc(w,hh);
  A.p1||=new Prog('l2mist',FS1);A.p2||=new Prog('l2haze',FS2);const U={...A.uSky(q),...A.roomU(),uW:cam.w,uK:[ASP/cam.F,1/cam.F],uEye:cam.pos,uZ:z};
  A.hf.bind();fsq(A.p1,{...U,...A.lampU(n,cam,o.lamps),...A.heapU(n,cam),uVeil:A.veilU(n,q),uCs:[A.soft(n),0,0,0],uCl:V.mix([1,1,1],[.90,.66,.60],q.mist.rose),uCa:V.mix([1,1,1],[.92,.72,.92],q.mist.rose),uVP:cam.vp,uPVP:pcam.vp,uBil:LIVESKY.bulges(),uLow:[q.low.k,q.low.top],uMist:[q.mist.k,q.mist.top],uKey:q.key,uKeyC:q.keyC,uSky:q.sky,uHor:q.hor,uGnd:q.gnd,uDr:[T*A.DRIFT[0],T*A.DRIFT[1],T*.0035,0],uPx:2/(cam.F*hh),uSw:A.SW*sstep(12,70,q.mist.top),uAng:q.haze*.75,uMl:V.mix([1,1,1],[1.02,.76,.62],q.mist.rose),uMa:V.mix([1,1,1],[1.02,.80,1.04],q.mist.rose)});
  g.bindFramebuffer(g.FRAMEBUFFER,env.ms?env.mfb:env.fb);g.viewport(0,0,W,H);g.depthMask(false);blendPre();fsq(A.p2,{...U,uA:A.hf.tex[0],uB:A.hf.tex[1],uCld:A.hf.tex[2],uHz:q.haze,uHh:A.HAZEH,uMist:[q.mist.k,q.mist.top],uLow:[q.low.k,q.low.top]});g.disable(g.BLEND);g.depthMask(true);if(o.U)o.U.uCld=A.hf.tex[2];};
}
