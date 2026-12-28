// S3: smoke and heat in the hall (lit by the light grid), sparks that fall, bounce and go out, embers
const FS_F3FOG=G_F3+`in vec2 uv;uniform highp sampler2D uV;uniform sampler3D uNoise;uniform mat4 uCamM;uniform vec3 uEye;uniform float uF,uAsp,uT,uSeed;uniform vec4 uPf[16];uniform float uPd[16];out vec4 o;
void main(){ivec2 q=ivec2(gl_FragCoord.xy)*2;float D=texelFetch(uV,min(q,textureSize(uV,0)-1),0).z;if(D<=0.)D=1e4;vec3 r=normalize(vec3((uv*2.-1.)*vec2(uAsp,1.)/uF,-1.));vec3 d=mat3(uCamM)*r;
 // only the part of the way that lies in the hall
 vec3 iv=1./(d+vec3(1e-5)),A0=(vec3(-32.,-.5,-384.)-uEye)*iv,B0=(vec3(32.,36.,0.)-uEye)*iv,lo=min(A0,B0),hi=max(A0,B0);float ta=max(max(lo.x,lo.y),max(lo.z,0.)),tb=min(min(hi.x,hi.y),min(hi.z,D));if(tb<=ta){o=vec4(0.,0.,0.,1.);return;}

 float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),T=1.;vec3 S=vec3(0.);const int N=30;float t0=ta;for(int i=0;i<N;i++){float a=(float(i)+1.)/float(N),t1=ta+(tb-ta)*mix(a,a*a,.75),t=mix(t0,t1,.2+.6*j),dt=t1-t0;t0=t1;vec3 p=uEye+d*t;
  vec3 w=vec3(p.x*.021,p.y*.030-uT*.045,p.z*.021);vec4 a4=texture(uNoise,w+.2),b4=texture(uNoise,w*2.9+vec3(.1,-uT*.05,.4));float k=a4.b*.62+b4.b*.38,wis=smoothstep(.45,.66,k);
  float low=exp(-max(p.y,0.)/2.6),top=smoothstep(12.,27.,p.y);float den=.0022+wis*(.0085*low+.0240*top+.0060);
  float riv=exp(-pow((p.x)/6.,2.))*smoothstep(232.,210.,-p.z)*exp(-max(p.y-1.,0.)/3.5);den+=riv*.012*smoothstep(.42,.75,b4.r*.5+k*.5);
  {float ax=abs(p.x),ro=ax<18.?32.-.522*ax:21.-.364*(ax-18.);den*=smoothstep(ro-.1,ro-1.6,p.y);}/* no smoke above the roofs: steep over the middle, low over the sides */
  vec3 L=mean3(p);float e=exp(-den*dt);S+=T*(1.-e)*L*vec3(.95,.93,.92);T*=e;}
 // steam: balls of it on their way up, torn by noise
 for(int i=0;i<16;i++){vec4 b=uPf[i];if(b.w<=0.)continue;vec3 c=b.xyz-uEye;float tc=dot(c,d),h2=dot(c,c)-tc*tc,R2=b.w*b.w;if(h2>R2||tc<0.)continue;float hw=sqrt(R2-h2);for(int k=0;k<5;k++){float t=tc+hw*((float(k)+.5+(j-.5)*.8)/2.5-1.);if(t>D||t<.3)continue;vec3 p=uEye+d*t,g=(p-b.xyz)/b.w;float f=1.-dot(g,g);vec4 a4=texture(uNoise,(p-b.xyz)*.16+float(i)*.37+vec3(0.,uPd[i]*.0,0.)),b4=texture(uNoise,p*.42+float(i)*.21);float den=smoothstep(.38,1.25,f*1.0+(a4.r-.5)*1.7+(b4.b-.5)*.9)*uPd[i];float e=exp(-den*hw*.4);S+=T*(1.-e)*mean3(p+vec3(0.,.3,0.))*1.5;T*=e;}}
 o=vec4(S,T);}`;
// laid over the solid picture: smoke (rgb) and what is left of the light behind it (a); half size, but it keeps the edges of near things
const FS_F3MIX=`in vec2 uv;uniform highp sampler2D uV,uFg;uniform float uK;layout(location=0)out vec4 o;
float zz(ivec2 q){float z=texelFetch(uV,min(q,textureSize(uV,0)-1),0).z;return z<=0.?1e4:z;}
void main(){float z0=zz(ivec2(gl_FragCoord.xy));vec2 s=vec2(textureSize(uFg,0)),g=uv*s-.5,b=floor(g),f=g-b;vec4 S=vec4(0.);float W=0.;for(int i=0;i<4;i++){ivec2 e=ivec2(i&1,i>>1),k=clamp(ivec2(b)+e,ivec2(0),ivec2(s)-1);float a=(e.x==1?f.x:1.-f.x)*(e.y==1?f.y:1.-f.y)+.002;a/=.02+abs(zz(k*2)-z0)/max(z0,.5);S+=texelFetch(uFg,k,0)*a;W+=a;}S/=W;o=vec4(S.rgb*uK,S.a);}`;
const VS_F3SPARK=`#version 300 es
layout(location=0)in vec2 aQ;layout(location=1)in vec3 aA;layout(location=2)in vec3 aB;layout(location=3)in vec2 aH;uniform mat4 uVP,uPVP;uniform vec2 uRes;uniform float uF;out vec2 vQ;out float vH,vL,vD;
void main(){vec4 a=uVP*vec4(aA,1.),b=uPVP*vec4(aB,1.);vQ=aQ;vH=aH.x;if(a.w<.4||b.w<.4||aH.x<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}vec2 p=a.xy/a.w*uRes*.5,q=b.xy/b.w*uRes*.5,d=q-p;float l=length(d);d=l>1e-3?d/l:vec2(1.,0.);float r=aH.y*uF*uRes.y*.5/a.w,w=max(r*.8,.62*uRes.y/720.);/* never shorter than some widths: a streak, not a square */float l0=l;l=max(l,5.*w);{vec2 m=(p+q)*.5;p=m-d*l*.5;q=m+d*l*.5;}vL=min(1.,r*r/(w*w)*3.2)*min(1.,3.4*w/(l0+2.2*w));vD=a.w;vec2 o=mix(p,q,aQ.x*.5+.5)+d*aQ.x*w*1.6+vec2(-d.y,d.x)*aQ.y*w*1.6;gl_Position=vec4(o/uRes*2.,0.,1.);}`;
const FS_F3SPARK=`in vec2 vQ;in float vH,vL,vD;uniform highp sampler2D uV;uniform sampler2D uHer;uniform float uHd;uniform float uK;layout(location=0)out vec4 o;void main(){float hid=vD>uHd?1.-texelFetch(uHer,ivec2(gl_FragCoord.xy),0).a:1.;float z=texelFetch(uV,ivec2(gl_FragCoord.xy),0).z;if(z>0.&&z<vD-.15)discard;float x2=1.-vQ.x*vQ.x,yy=vQ.y/(.35+.65*x2),a=exp(-yy*yy*3.6)*x2*x2;/* thin at both ends */float t=vH;o=vec4(vec3(26.*pow(t,1.3),13.*pow(t,2.4),4.*pow(t,4.))*a*vL*uK*hid,0.);}`;
// way of a spark: thrown from p with v, falls, jumps up again three times, lies and goes out. a: age in seconds
F3.fall=(p,v,a,y0=.05)=>{let x=p[0],y=p[1],z=p[2],[u,w,k]=v,g=9.81;for(let i=0;i<4;i++){const T=(w+sqrt(max(0,w*w+2*g*max(y-y0,0))))/g;if(a<T||i===3){const t=min(a,T);return[x+u*t,max(y0,y+w*t-.5*g*t*t),z+k*t];}a-=T;x+=u*T;z+=k*T;y=y0;w=(g*T-w)*.34;u*=.55;k*=.55;}};
F3.sparks=n=>{const D=[],put=(a,b,h,r)=>D.push(...a,...b,h,r),sh=.5;
 const spray=(src,N,life,vel,y0,seed,r=.012,from=-1e9,to=1e9,goes=0)=>{for(let i=0;i<N;i++){const o=hash1(seed+i*1.37)*life,q=floor((n+o)/life),a=n+o-q*life,born=n-a;if(born<from||born>to)continue;const e=j=>hash1(seed*3.1+i*7.13+q*19.7+j*3.77),[p0,v]=vel(e,src),p=goes?[p0[0],p0[1],p0[2]-F3.ls(born)+F3.ls(0)]:p0,f=t=>F3.fall(p,v,max(t,0)/30,y0),h=(1-a/life);if(h<.03)continue;put(f(a),f(a-sh),.42+.62*Math.pow(h,.8)*(.8+.2*e(9)),r*(.6+.9*e(8)));}};
 const pt=F3.jet(1).p;const[,P1,P2]=F3.POUR;
 // foot of the jet: fountain
 spray([pt[0],2.15,pt[2]],520,46,(e,c)=>{const a=e(1)*TAU,u=1.2+4.6*e(2)*e(2);return[[c[0]+cos(a)*.25,c[1],c[2]+sin(a)*.25],[cos(a)*u,2.4+6.4*e(3),sin(a)*u]];},.05,11,.013,P1-4,P2,1);
 // sparks that leave the jet and the lip on the way down
 spray(null,160,40,(e)=>{const q=F3.jet(e(1)*.8),a=e(2)*TAU;return[q.p,[cos(a)*1.3*e(3),-1-6*e(1),sin(a)*1.3*e(3)]];},.05,23,.010,P1-4,P2,1);
 // blows of the hammers: a sheaf low over the anvil
 F3.HAM.forEach(([s,g],k)=>{const b=F3.beat(k,n),hit=n-b;if(b>58||hit>1890)return;for(let i=0;i<170;i++){const e=j=>hash1(k*31+i*5.71+floor(hit/64)*17.3+j*2.9),L=20+38*e(5);if(b>=L)continue;const a=e(1)*TAU,u=3+8*e(2),p=[g*F3.HX+cos(a)*.7,1.55,-s+sin(a)*.5],v=[cos(a)*u,.6+4.2*e(3)*e(3),sin(a)*u],f=t=>F3.fall(p,v,max(t,0)/30);put(f(b),f(b-sh),.40+.62*(1-b/L),.013*(.6+.9*e(8)));}});
 // the small trip hammers: a pinch of sparks with every stroke
 F3.TRIP.forEach(([x,s],k)=>{for(let j=0;j<2;j++){const b=((n-1256)%16+16)%16+16*j,q=floor((n-b)/16+.5);for(let i=0;i<26;i++){const e=h=>hash1(k*17+i*4.31+(q%997)*9.7+h*2.3),L=12+18*e(5);if(b>=L)continue;const a=e(1)*TAU,u=2+4*e(2),p=[x-1.95+cos(a)*.3,1.2,-s+sin(a)*.3],v=[cos(a)*u,.5+2.6*e(3),sin(a)*u],f=t=>F3.fall(p,v,max(t,0)/30);put(f(b),f(b-sh),.40+.55*(1-b/L),.010*(.6+.8*e(8)));}}});
 // rollers: a few scales fly off where the bar goes in
 for(let k=0;k<6;k++)spray([F3.MX,1.35,-(F3.MILL[0]+4+k*12)],46,34,(e,c)=>{const g=e(1)<.5?-1:1;return[[c[0]+g*.3,c[1],c[2]+.4],[g*(1+3*e(2)),1+3*e(3),1.5+3*e(4)]];},.05,51+k*9,.010);
 // embers that hang in the hot air and rise
 for(let i=0;i<620;i++){const e=j=>hash1(i*3.31+j*11.7),L=240+200*e(1),o=e(2)*L,a=(n+o)%L,q=floor((n+o)/L),h=j=>hash1(i*7.9+q*13.1+j*5.3),s=20+350*h(1),x0=(h(2)-.5)*20,f=t=>[x0+1.4*sin(t*.031+i)+.5*sin(t*.083+i*2.),.8+t*.045*(.7+h(3)),-s+1.3*sin(t*.027+i*1.7)+.4*sin(t*.071+i)],k=a/L;put(f(a),f(a-sh),(.30+.34*h(4))*sstep(0,.08,k)*(1-sstep(.5,1,k)),.007+.007*h(5));}
 return D;};
// steam: a puff out of each hammer's cylinder with every stroke, whistles and safety valves (F3.VENT); the sixteen strongest near the eye, each fades out before it is left out
F3.puffs=(n,eye)=>{const A=[],add=(x,y,s,a,L,r,d,k)=>{if(a<0||a>=L)return;const t=a/30,q=a/L,z=-s+.5*t,D=Math.hypot(x-eye[0],z-eye[2]),w=d*Math.pow(1-q,1.5)*sstep(0,3,a)*(1-sstep(70,110,D))*sstep(-6,2,eye[2]-z+4);if(w>.004)A.push([w/(1+D*.02),[x+.35*sin(k*3+a*.02),y+r*1.3*(1-exp(-t*1.1))+.7*t,z,r*(.2+.95*(1-exp(-t*.9)))+.35*t],w]);};
 F3.HAM.forEach(([s,g],k)=>{for(let j=0;j<2;j++)if(n-F3.beat(k,n)-j*F3.HT<=1890)add(g*(F3.HX+.3),9.8,s,F3.beat(k,n)+j*F3.HT,110,3.5,.85,k+j);});
 (F3.VENT||[]).forEach(([x,y,s,t0,T,r],k)=>{const a=((n-t0)%T+T)%T;for(let j=0;j<2;j++)add(x,y,s,a+j*T,90,2.6*r+.4,.7,k*1.7+j);});
 A.sort((a,b)=>b[0]-a[0]);const c=A[16]?A[16][0]:0,P=[],K=[];for(let i=0;i<16;i++){const q=A[i];P.push(...(q?q[1]:[0,0,0,0]));K.push(q?q[2]*(c?clamp((q[0]-c)/(c*.6+1e-6)):1):0);}return{uPf:P,uPd:K};};
