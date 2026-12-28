// ---------- level 2, one picture: the world into POST.env (colour | movement xy, distance z), then she with level 1's own code, then level 1's blur, glow and grade ----------
// Texts that a helper may put in the place of these (set them when the file is read, before the first picture): L2.SKY, L2.FOG, L2.MATERIAL, L2.STEAM
// l2sky(d): colour of the sky in the direction d (also what metal and water reflect)
L2.SKY=`vec3 l2sky(vec3 d){float y=d.y,m=max(dot(d,uSun),0.);vec3 c=y>0.?mix(uHor,uSky,pow(smoothstep(0.,.75,y),.62)):mix(uHor,uGnd,smoothstep(0.,.30,-y));c+=uSunC*(pow(m,6.)*.025+pow(m,60.)*.10)*smoothstep(-.12,.05,y);return c;}`;
// l2fog(c,p): the air between the eye and the place p
L2.FOG=`vec3 l2fog(vec3 c,vec3 p){vec3 v=p-uEye;float l=length(v);vec3 d=v/max(l,1e-3);float h=v.y*.010,k=exp(-max(uEye.y,0.)*.010)*(abs(h)>1e-3?(1.-exp(-h))/h:1.),a=1.-exp(-uFog*l*clamp(k,.02,3.));float m=max(dot(d,uSun),0.);return mix(c,uFogC+uSunC*pow(m,8.)*.05,a);}`;
// material(id, place in the thing, place in the world, uv in metres, seed, distance, surface): fills in the surface
L2.MATERIAL=`const vec3 MC[16]=vec3[16](vec3(.80,.56,.22),vec3(.78,.36,.20),vec3(.22,.46,.38),vec3(.10,.10,.11),vec3(.46,.48,.51),vec3(.28,.10,.065),vec3(.075,.085,.105),vec3(.16,.15,.145),vec3(.20,.11,.055),vec3(.9,.55,.2),vec3(.72,.66,.54),vec3(.50,.46,.39),vec3(.2,.05,.02),vec3(.02,.05,.055),vec3(.30,.05,.04),vec3(.09,.17,.04));
void material(int id,vec3 lp,vec3 wp,vec2 uv,float seed,float dist,inout Surf s){s.alb=MC[id&15]*(.72+.56*seed);bool m=id<2||id==4;s.metal=m?1.:id==3?.6:0.;s.rough=m?.34:id==13?.06:.85;if(id==9)s.emit=vec3(3.2,1.7,.55);if(id==12)s.emit=vec3(9.,2.6,.35);if(id==13){s.mir=1.;vec2 q=wp.xz;vec2 g=vec2(0.);for(int i=0;i<4;i++){float k=1.1*pow(1.9,float(i)),a=float(i)*2.4+.6;vec2 e=vec2(cos(a),sin(a));g+=e*cos(dot(q,e)*k+uT*sqrt(9.8*k)*.6+sin(dot(q,e.yx)*k*.37)*1.7)*.016*smoothstep(.35,.08,dist*k*.007);}s.n=normalize(vec3(g.x,1.,g.y));}
 if(id==5){vec2 q=uv/vec2(.24,.075);q.x+=.5*mod(floor(q.y),2.);vec2 e=abs(fract(q)-.5);float g=smoothstep(.40,.48,max(e.x*1.02,e.y))*smoothstep(60.,14.,dist);s.alb=mix(s.alb*(.7+.6*h12(ivec2(floor(q)))),vec3(.20,.18,.16),g);}s.alb*=uTint;}`;
L2.STEAM=`vec4 l2steam(vec2 q,vec3 wp,vec4 C,vec4 S){float r=dot(q,q);if(r>1.)return vec4(0.);float z=sqrt(1.-r);vec3 k=wp*.35/max(S.w,.3)+vec3(S.x*17.,-S.y*.35,S.x*5.);float n=texture(uNoise,k*.21).r*.62+texture(uNoise,k*.55).r*.38,a=smoothstep(.30,.95,z*(.55+1.05*n))*C.a;
 vec3 N=normalize(uCamM[0].xyz*q.x+uCamM[1].xyz*q.y+uCamM[2].xyz*z);vec4 R=l2room(wp);return vec4(C.rgb*((uSunC*(.22+.30*max(dot(N,uSun),0.))+l2amb(N)*1.1)*R.a+R.rgb+l2lamps(wp,N)),1.)*a;}`;
// the air helper's day, sky and mist (l2/src/1*_air*.js), when they are there: one light for sky, haze and city
const L2A=typeof L2AIR!=='undefined'&&L2AIR.light?L2AIR:null;
if(L2A){L2.light=n=>{const h=L2.clock(n),q=L2A.light(h);return{...q,hour:h,exp:q.exp*L2.eye(n)};};
 // what metal, glass and water see of the sky: the same clear sky, its glow, and below the horizon the light from the ground
 L2.SKY=G_AIRSKY+`vec3 l2sky(vec3 d){vec3 u=normalize(vec3(d.x,max(d.y,.004),d.z)),c=airClear(u)+airGlow(u);return d.y>=0.?c:mix(c,uGnd*1.2+uHor*.12,smoothstep(0.,.22,-d.y));}`;}
{const G=L2.glsl=()=>G_NOISE+G_CAM+G_PANO+`
struct Surf{vec3 alb;float rough,metal,ao;vec3 n,emit;float mir,thin,coat;};   // mir: 1 = calm water or a wet floor that shows the mirrored picture (L2.mirror). thin: 1 = light shines through (linen). coat: 1 = wet or varnished
Surf l2surf(){return Surf(vec3(.5),.8,0.,1.,vec3(0.,1.,0.),vec3(0.),0.,0.,0.);}
uniform sampler2D uMir;uniform float uMirOn,uMirY,uAirOn;
uniform highp sampler3D uNoise;uniform highp sampler2DShadow uSm;uniform mat4 uSM[3];uniform vec3 uTx;uniform float uShOn;
uniform vec3 uSun,uSunC,uSky,uHor,uGnd,uFogC;uniform float uFog;uniform vec4 uLp[12];uniform vec4 uLc[12];uniform int uLn;uniform vec4 uRa[6],uRb[6],uRc[6],uRd[6];uniform int uRn;
vec3 l2amb(vec3 d){return d.y>0.?mix(uHor,uSky,smoothstep(0.,.62,d.y)):mix(uHor,uGnd,smoothstep(0.,.45,-d.y));}
// rooms: light of their own (rgb), share of the sky (a)
float l2in(int i,vec3 p){vec3 d=p-uRa[i].xyz;d.xz=vec2(uRd[i].x*d.x-uRd[i].y*d.z,uRd[i].y*d.x+uRd[i].x*d.z);vec3 h=vec3(uRa[i].w*.5),q=1.-smoothstep(uRb[i].xyz-h,uRb[i].xyz+h,abs(d));return q.x*q.y*q.z;}
vec4 l2room(vec3 p){vec4 r=vec4(0.,0.,0.,1.);for(int i=0;i<uRn;i++){float w=l2in(i,p);r.a*=mix(1.,uRb[i].w,w);r.rgb+=uRc[i].rgb*w;}return r;}
// how much of the sun reaches a place: three maps, 22 m, 120 m and 700 m wide round the way ahead of the eye
float l2tap(int c,vec3 q){vec2 o=vec2(float(c&1),float(c>>1))*.5;float t=.5/2048.,s=0.;for(int i=0;i<8;i++){float a=float(i)*2.39996+.7,r=sqrt((float(i)+.5)/8.)*2.1;s+=texture(uSm,vec3(o+clamp(q.xy+vec2(cos(a),sin(a))*r/2048.,2./2048.,1.-2./2048.)*.5,q.z));}return s/8.;}
float l2sun(vec3 p,vec3 n){if(uShOn<.5)return 1.;float nl=clamp(dot(n,uSun),0.,1.);for(int c=0;c<3;c++){vec3 q=(uSM[c]*vec4(p+n*uTx[c]*(1.2+2.2*(1.-nl)),1.)).xyz*.5+.5;vec2 e=abs(q.xy-.5);float m=max(e.x,e.y);if(m<.48&&q.z<1.){float a=l2tap(c,q),k=smoothstep(.42,.48,m);if(k>0.){if(c<2){vec3 g=(uSM[c+1]*vec4(p+n*uTx[c+1]*2.,1.)).xyz*.5+.5;a=mix(a,l2tap(c+1,g),k);}else a=mix(a,1.,k);}return a;}}return 1.;}
`+L2.FOG+`
// for solid things: with L2AIR the air lies over the whole picture afterwards
vec3 l2air(vec3 c,vec3 p){return uAirOn>.5?c:l2fog(c,p);}
// what a level surface at the height of L2.mirror shows: the mirrored picture, pushed aside by the slope of the waves; towards the eye far more than sideways, so lights are drawn out into streaks
vec3 l2mirror(vec3 p,vec3 n,float rough){vec3 v=normalize(p-uEye),r=reflect(v,n);r.y=abs(r.y);vec3 s=pano(r,rough*5.);if(uMirOn<.5||abs(p.y-uMirY)>.3)return s;vec4 c=uVP*vec4(p,1.);vec2 e=c.xy/c.w,f=normalize(v.xz),q=vec2(-f.y,f.x);float g=max(-v.y,.03);e+=vec2(dot(n.xz,q)*2.*g/uAsp,dot(n.xz,f)*2.)*uF;vec2 u=e*.5+.5,m=abs(e);float k=smoothstep(1.,.88,max(m.x,m.y));return k<=0.?s:mix(s,textureLod(uMir,clamp(u,.002,.998),rough*7.).rgb,k);}
`+L2.LIT+``;
const VS=`#version 300 es
precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aT;layout(location=3)in vec4 aM;layout(location=4)in vec4 iA;layout(location=5)in vec4 iB;layout(location=6)in vec4 iC;layout(location=7)in vec4 iK;layout(location=8)in vec4 iD;layout(location=9)in vec4 iE;layout(location=10)in vec4 iF;
uniform mat4 uVP,uPVP;uniform float uStill;out vec3 vL,vW,vN;out vec2 vT,vAe;flat out vec2 vM,vPl;flat out vec4 vK;out vec4 vC,vQ;
void main(){vec4 p=vec4(aP,1.);vec3 w=vec3(dot(iA,p),dot(iB,p),dot(iC,p)),b=uStill>.5?w:vec3(dot(iD,p),dot(iE,p),dot(iF,p));vL=aP;vW=w;vN=vec3(dot(iA.xyz,aN),dot(iB.xyz,aN),dot(iC.xyz,aN));vT=aT.xy;vPl=aT.zw;vM=aM.xw;vAe=aM.yz;vK=iK;gl_Position=vC=uVP*vec4(w,1.);vQ=uPVP*vec4(b,1.);}`;
const VEL=`vec4 l2out(vec3 w,float a){vec2 v=vC.w<.02||vQ.w<.02?vec2(0.):clamp((vC.xy/vC.w-vQ.xy/vQ.w)*.5,-1.,1.);return vec4(v,length(uEye-w),a);}`;
// vPl: size of the plates or blocks in metres (0: none). vAe: shade 0..1 (1 = open), wear of the edge 0..1. uTint2: second colour, stripes per metre
// uI: what the stretch hands over for its own drawing: x glow of the thing, y seed added, z wet, w free
const FS=clip=>G()+(clip?'#define CLIP\n':'')+`in vec3 vL,vW,vN;in vec2 vT,vAe;flat in vec2 vM,vPl;flat in vec4 vK;in vec4 vC,vQ;uniform vec4 uI,uTint2;uniform float uClipY;uniform vec3 uTint;uniform float uGlass;layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;
`+VEL+L2.MATERIAL+`
void main(){
#ifdef CLIP
 if(vW.y<uClipY)discard;
#endif
 Surf s=l2surf();s.n=normalize(gl_FrontFacing?vN:-vN);vec3 v=normalize(uEye-vW);float d=length(uEye-vW);material(int(vM.x+.5),vL,vW,vT,fract(vM.y+vK.x+uI.y),d,s);s.emit*=uI.x;
 if(uGlass>.5){float f=.04+.96*pow(1.-max(dot(s.n,v),0.),5.);vec4 R=l2room(vW);vec3 c=pano(reflect(-v,s.n),1.)*f*mix(R.a,1.,.3)+l2lit(s,vW,v)*.12*s.alb;float a=clamp(f+.10,0.,1.);oC=vec4(l2fog(c/a,vW)*a,a);oV=vec4(0.);return;}
 oC=vec4(l2air(l2lit(s,vW,v),vW),1.);oV=l2out(vW,1.);}`;
const VSG=`#version 300 es
precision highp float;layout(location=0)in vec4 iP;layout(location=1)in vec4 iC;layout(location=2)in vec4 iS;uniform mat4 uVP,uCamM;uniform vec3 uEye;out vec2 q;out vec3 vW;flat out vec4 vC,vS;
void main(){q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec3 x=uCamM[0].xyz,y=uCamM[1].xyz,p=iP.xyz;if(uStreak()){}vW=p+(x*q.x+y*q.y)*iP.w;vC=iC;vS=iS;gl_Position=uVP*vec4(vW,1.);}`.replace('if(uStreak()){}','');
// a light that stands in the air: round (place, radius) or a spark with a tail (from place to place minus its way)
const VSP=`#version 300 es
precision highp float;layout(location=0)in vec4 iP;layout(location=1)in vec4 iC;layout(location=2)in vec4 iS;uniform mat4 uVP,uCamM;uniform vec3 uEye;out vec2 q;out vec3 vW;flat out vec4 vC,vS;
void main(){q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec3 d=normalize(iP.xyz-uEye),t=iS.xyz-d*dot(iS.xyz,d);float l=length(t);vec3 a=l>1e-4?t/l:uCamM[0].xyz,b=normalize(cross(a,d));vW=iP.xyz-iS.xyz*.5+a*q.x*(iP.w+l*.5)+b*q.y*iP.w;vC=iC;vS=vec4(l*.5/iP.w,iS.w,0.,0.);gl_Position=uVP*vec4(vW,1.);}`;
let R=null;const DYN=new Map();
const init=()=>{if(R)return R;R={};
 R.main=new Prog('w2main',FS(),VS);R.dep=new Prog('l2dep','void main(){}',VS);
 R.sky=new Prog('w2sky',G()+L2.SKY+`in vec2 uv;layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;void main(){vec3 d=camRay(uv);oC=vec4(l2sky(d),1.);oV=vec4(velDir(d),0.,0.);}`);
 R.pano=new Prog('l2pano',G()+L2.SKY+`in vec2 uv;out vec4 o;void main(){float a=(uv.x*2.-1.)*3.14159265,e=(uv.y-.5)*3.14159265;o=vec4(l2sky(vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e))),1.);}`);
 R.glow=new Prog('l2glow',G()+`in vec2 q;in vec3 vW;flat in vec4 vC,vS;layout(location=0)out vec4 oC;void main(){vec2 p=vec2(max(abs(q.x)*(1.+vS.x)-vS.x,0.),q.y);float r=dot(p,p);if(r>1.)discard;float k=vS.y>.5?1.-smoothstep(.2,1.,r):exp(-5.5*r)*(1.-r)+.9*exp(-60.*r);vec3 f=l2fog(vec3(0.),vW),g=l2fog(vec3(1.),vW)-f;oC=vec4(vC.rgb*k*g,0.);}`,VSP);
 R.steam=new Prog('w2steam',G()+L2.STEAM+`uniform sampler2D uD;in vec2 q;in vec3 vW;flat in vec4 vC,vS;layout(location=0)out vec4 oC;void main(){vec4 c=l2steam(q,vW,vC,vS);float e=length(vW-uEye),dd=texelFetch(uD,ivec2(gl_FragCoord.xy),0).z;/* no hard edge where it meets a wall, nor in front of the eye */c*=(dd>0.?smoothstep(0.,.5*vS.w+.05,dd-e):1.)*smoothstep(.15,.6*vS.w+.5,e);if(c.a<.003)discard;oC=vec4(l2fog(c.rgb/c.a,vW)*c.a,c.a);}`,VSG);
 // dark corners and beams of the sun, at half the size: x light of the sun in the air, y how open the place is, z distance
 R.half=new Prog('l2half',G()+`in vec2 uv;uniform sampler2D uD;uniform float uDust;layout(location=0)out vec4 o;
float dz(vec2 p){float d=textureLod(uD,p,0.).z;return d<=0.?9e3:d;}vec3 at(vec2 p){return uEye+camRay(p)*dz(p);}
void main(){ivec2 I=ivec2(gl_FragCoord.xy)&3;float dn=(float(((I.x^I.y)&1)*8+(I.y&1)*4+(((I.x^I.y)>>1)&1)*2+((I.y>>1)&1))+.5)/16.;float d=dz(uv);vec2 px=1./vec2(textureSize(uD,0));vec3 p=at(uv);float ao=1.;
 if(d<700.){vec3 a=at(uv+vec2(px.x,0.))-p,b=p-at(uv-vec2(px.x,0.)),e=at(uv+vec2(0.,px.y))-p,f=p-at(uv-vec2(0.,px.y));vec3 n=normalize(cross(dot(a,a)<dot(b,b)?a:b,dot(e,e)<dot(f,f)?e:f));
  float r=clamp(d*.075,.35,5.),s=0.;for(int i=0;i<14;i++){float t=(float(i)+dn)/14.,g=float(i)*2.39996+dn*6.2832;vec2 q=uv+vec2(cos(g),sin(g)*uAsp)*sqrt(t)*r/d*uF*.5/uAsp;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)continue;vec3 v=at(q)-p;float l=length(v);s+=max(dot(v,n)/max(l,1e-3)-.10,0.)*smoothstep(r*1.6,r*.4,l);}
  ao=mix(clamp(1.-s*2.6/14.,.12,1.),1.,smoothstep(350.,700.,d));}
 float s=0.;if(uShOn>.5){vec3 v=camRay(uv);float L=min(d,170.),st=L/24.;for(int i=0;i<24;i++){float t=(float(i)+dn)/24.;t=t*t;vec3 q=uEye+v*L*t;float w=2.*sqrt(t)*st,k=uDust;for(int j=0;j<uRn;j++)k=mix(k,uRd[j].z,l2in(j,q));float lit=1.;for(int c=0;c<3;c++){vec3 e=(uSM[c]*vec4(q,1.)).xyz*.5+.5;vec2 m=abs(e.xy-.5);if(max(m.x,m.y)<.48&&e.z<1.){lit=texture(uSm,vec3(vec2(float(c&1),float(c>>1))*.5+e.xy*.5,e.z));break;}}s+=lit*k*w;}
  float m=max(dot(v,uSun),0.);s*=.009*(.55+1.1*m*m+3.*pow(m,12.));}
 o=vec4(s,ao,min(d,9e3),1.);}`);
 // at an edge the four samples of a point are averaged, and the sky counts as distance 0: the solid part's own distance is worked out again (w = share of solid things), or the haze would leave bright points along every edge
 R.fix=new Prog('w2fix',`in vec2 uv;uniform sampler2D uD;out vec4 o;void main(){vec4 d=texelFetch(uD,ivec2(gl_FragCoord.xy),0);if(d.w>0.&&d.w<.999){d.z=d.w<.5?0.:d.z/d.w;d.w=1.;}o=d;}`);
 R.over=new Prog('l2over',G_NOISE+`in vec2 uv;uniform sampler2D uA,uC,uD;uniform vec3 uSunC;uniform float uK;out vec4 o;void main(){float d=textureLod(uD,uv,0.).z;if(d<=0.)d=9e3;vec2 S=vec2(textureSize(uA,0)),g=uv*S-.5;ivec2 b=ivec2(floor(g))-1;vec2 f=fract(g);vec2 s=vec2(0.);float w=0.;for(int y=0;y<5;y++)for(int x=0;x<5;x++){vec3 a=texelFetch(uA,clamp(b+ivec2(x,y),ivec2(0),ivec2(S)-1),0).xyz;float k=(x==0?1.-f.x:x==4?f.x:1.)*(y==0?1.-f.y:y==4?f.y:1.)*(exp(-abs(a.z-d)/(d*.02+.05)*2.)+1e-4);s+=a.xy*k;w+=k;}s/=w;vec3 c=textureLod(uC,uv,0.).rgb;float l=max(c.r,max(c.g,c.b));o=vec4(uSunC*s.x,mix(1.,mix(s.y,1.,smoothstep(.9,3.,l)),uK));}`);
 R.pan=new RT(128,64,1,{mips:true});
 const s=4096,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,s,s);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);R.sm={t,f};
 const q=()=>{const b=gl.createBuffer(),v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,i*16);gl.vertexAttribDivisor(i,1);}gl.bindVertexArray(null);return{b,v};};R.qg=q();R.qs=q();return R;};
// ---- meshes and sets of equal things ----
const ball=(v,st,n)=>{const a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(let i=0;i<n;i++)for(let k=0;k<3;k++){a[k]=min(a[k],v[i*st+k]);b[k]=max(b[k],v[i*st+k]);}const c=V.mul(V.add(a,b),.5);let r=0;for(let i=0;i<n;i++)r=max(r,Math.hypot(v[i*st]-c[0],v[i*st+1]-c[1],v[i*st+2]-c[2]));return{c,r};};
const rows=m=>[m[0],m[4],m[8],m[12],m[1],m[5],m[9],m[13],m[2],m[6],m[10],m[14]],big=m=>max(Math.hypot(m[0],m[1],m[2]),Math.hypot(m[4],m[5],m[6]),Math.hypot(m[8],m[9],m[10]));
const pointers=()=>{gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,56,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,56,12);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.FLOAT,false,56,24);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,4,gl.FLOAT,false,56,40);};
// a point on the card has 14 numbers: place 3, normal 3, u v plateU plateV, material shade edge seed. L2.geo() has 10 of them, a KIT shape (st 14) all
const wide=g=>{if(g.st===14)return new Float32Array(g.v);const a=g.v,n=a.length/10,v=new Float32Array(n*14);for(let i=0;i<n;i++){const k=i*10,o=i*14;for(let j=0;j<8;j++)v[o+j]=a[k+j];v[o+10]=a[k+8];v[o+11]=1;v[o+13]=a[k+9];}return v;};
L2.mesh=g=>{const v=wide(g),b=gl.createBuffer(),e=gl.createBuffer(),a=gl.createVertexArray();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);pointers();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(g.i),gl.STATIC_DRAW);gl.bindVertexArray(null);return{b,e,a,n:g.i.length,lamps:g.lamps||[],smoke:g.smoke||[],...ball(v,14,v.length/14)};};
const instPointers=(st,off)=>{for(let i=0;i<(st>64?7:4);i++){gl.enableVertexAttribArray(4+i);gl.vertexAttribPointer(4+i,4,gl.FLOAT,false,st,off+i*16);gl.vertexAttribDivisor(4+i,1);}};
// equal things that stand still: list of {m: mat4, k: [seed, free, free, free]}; kept in cells (metres), so that what is out of sight is left out
L2.set=(list,{cell=48}={})=>{const Q=new Map();for(const q of list){const m=q.m,k=[12,13,14].map(i=>floor(m[i]/cell)).join();let c=Q.get(k);if(!c)Q.set(k,c=[]);c.push(q);}
 return{still:1,cells:[...Q.values()].map(c=>{const d=new Float32Array(c.length*16),P=[];c.forEach((q,i)=>{d.set(rows(q.m),i*16);d.set(q.k||[0,0,0,0],i*16+12);P.push(q.m[12],q.m[13],q.m[14]);});const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return{b,n:c.length,...ball(P,3,c.length),s:max(...c.map(q=>big(q.m))),v:new Map()};})};};
const vaoOf=(mesh,cell)=>{let v=cell.v.get(mesh);if(!v){v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,mesh.b);pointers();gl.bindBuffer(gl.ARRAY_BUFFER,cell.b);instPointers(64,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.e);gl.bindVertexArray(null);cell.v.set(mesh,v);}return v;};
const dynOf=mesh=>{let d=DYN.get(mesh);if(!d){d={b:gl.createBuffer(),v:gl.createVertexArray()};gl.bindVertexArray(d.v);gl.bindBuffer(gl.ARRAY_BUFFER,mesh.b);pointers();gl.bindBuffer(gl.ARRAY_BUFFER,d.b);instPointers(112,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.e);gl.bindVertexArray(null);DYN.set(mesh,d);}return d;};
// is a ball in sight of a matrix (also a flat one)
const sees=(m,c,r)=>{for(let k=0;k<3;k++)for(const s of[1,-1]){if(k===2&&s<0)continue;const a=m[3]+s*m[k],b=m[7]+s*m[4+k],e=m[11]+s*m[8+k],d=m[15]+s*m[12+k],l=Math.hypot(a,b,e);if(l>1e-9&&a*c[0]+b*c[1]+e*c[2]+d<-r*l)return false;}return true;};
// ---- one picture ----
const ID=M.id();
const fail=(s,e)=>{s.dead=1;const t=(s.id||'?')+': '+(e.stack||e).toString().slice(0,900);L2.errors.push(t);console.error('L2 '+t);};L2.errors=(typeof window!=='undefined'&&window.L2ERR)||[];
const collect=(n,cam,pc,D_L)=>{const D={solid:[],glass:[],glow:[],steam:[],lamp:[],air:[]},day=L2A?L2A.day(D_L.hour):null;
 for(const s of L2.list){if(n<s.from||n>=s.to||s.dead||L2.ONLY&&!s.always&&!L2.ONLY.some(k=>String(s.id).startsWith(k)))continue;
  // a mistake in one stretch must not take the others with it: it is noted (l2/draw.mjs prints it and ends with an error), and the stretch is left out
  try{if(!s.ready){s.kit=s.init?s.init(typeof KIT==='undefined'?null:KIT):null;s.ready=1;}
  const put=(to,mesh,m,pm,u={})=>{const b={c:M.pt(m,mesh.c),r:mesh.r*big(m)};to.push({mesh,m,pm:pm||m,u,b});};
  const c={n,t:n/FPS,cam,pc,eye:cam.pos,her:L2.her(n),light:D_L,day,kit:s.kit,
   // a thing that draws itself with its own shaders, see the note
   own:o=>D.solid.push({own:o,id:s,u:{},b:{c:o.p,r:o.r}}),plume:o=>L2A&&L2A.plume(D.steam,n,o),
   solid:(mesh,m=ID,pm,u)=>put(D.solid,mesh,m,pm,u),glass:(mesh,m=ID,u)=>put(D.glass,mesh,m,null,u),
   // data: a set from L2.set, or for things that move a list of {m, pm, k}
   inst(mesh,data,u={}){if(!data.still){if(data.length)D.solid.push({mesh,list:data,u});return;}for(const c of data.cells)D.solid.push({mesh,cell:c,u,b:{c:c.c,r:c.r+(mesh.r+V.len(mesh.c))*c.s}});},
   glow:q=>D.glow.push(q),steam:q=>D.steam.push(q),lamp:q=>D.lamp.push(q)};
  if(s.draw)D.air.push([s,c]),D.solid.push({own:{draw:(pass,U,vp)=>s.draw(n,c,pass,U,vp)},id:s,u:{},b:{c:cam.pos,r:1e9}});
  if(s.frame)s.frame.call(s,n,c);}catch(e){fail(s,e);}}
 return D;};
const sticks=(m,pm,k)=>{const a=rows(m),b=rows(pm);for(let i=0;i<3;i++){gl.vertexAttrib4f(4+i,...a.slice(i*4,i*4+4));gl.vertexAttrib4f(8+i,...b.slice(i*4,i*4+4));}gl.vertexAttrib4f(7,...(k||[0,0,0,0]));};
const drawList=(L,prog,vp,pass,U)=>{const main=pass!=='shadow';for(const q of L){if(q.b&&!sees(vp,q.b.c,q.b.r))continue;if(!main&&q.u.shade===0||pass==='mirror'&&q.u.mirror===0)continue;
  if(q.own){if(pass==='mirror'&&!q.own.mirror)continue;try{q.own.draw(pass,U,vp);}catch(e){fail(q.id,e);}prog.use(U||{});/* its textures too: the thing has bound others */gl.disable(gl.BLEND);gl.depthMask(true);gl.enable(gl.DEPTH_TEST);if(pass==='shadow'){gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.4,2.5);}continue;}const e=q.mesh;let N=0,still=1;
  if(q.cell){gl.bindVertexArray(vaoOf(e,q.cell));N=q.cell.n;}
  else if(q.list){const d=dynOf(e),l=q.list;if(q.up!==1){const f=new Float32Array(l.length*28);l.forEach((x,i)=>{f.set(rows(x.m),i*28);f.set(x.k||[0,0,0,0],i*28+12);f.set(rows(x.pm||x.m),i*28+16);});gl.bindBuffer(gl.ARRAY_BUFFER,d.b);gl.bufferData(gl.ARRAY_BUFFER,f,gl.DYNAMIC_DRAW);}gl.bindVertexArray(d.v);N=l.length;still=0;}
  else{gl.bindVertexArray(e.a);sticks(q.m,q.pm,q.u.k);still=0;}
  prog.set('uStill',still);if(main){prog.set('uI',[q.u.glow??1,q.u.seed||0,q.u.wet||0,q.u.free||0]);prog.set('uTint',q.u.tint||[1,1,1]);prog.set('uTint2',[...(q.u.tint2||[.5,.06,.05]),q.u.stripe||0]);}
  if(q.u.two)gl.disable(gl.CULL_FACE);else gl.enable(gl.CULL_FACE);if(N)gl.drawElementsInstanced(gl.TRIANGLES,e.n,gl.UNSIGNED_INT,0,N);else gl.drawElements(gl.TRIANGLES,e.n,gl.UNSIGNED_INT,0);}
 gl.disable(gl.CULL_FACE);};
// the shadow of the sun: three maps side by side in one, each held on the grid of its own points, so that edges do not crawl
const SPAN=[11,60,350];
const shadows=(D,L,cam,it)=>{const on=max(...L.sunC)>.004,z=L.sun,x=V.norm(V.cross([0,1,0],z)),y=V.cross(z,x),f=V.mul([cam.w[8],cam.w[9],cam.w[10]],-1),mats=[],s=2048;gl.bindFramebuffer(gl.FRAMEBUFFER,R.sm.f);gl.viewport(0,0,4096,4096);gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS);gl.disable(gl.BLEND);gl.clear(gl.DEPTH_BUFFER_BIT);
 SPAN.forEach((r,c)=>{let p=V.mad(cam.pos,f,r*(c?.82:.72));const g=2*r/s,a=Math.round(V.dot(p,x)/g)*g,b=Math.round(V.dot(p,y)/g)*g,d=V.dot(p,z);p=V.add(V.add(V.mul(x,a),V.mul(y,b)),V.mul(z,d));const h=r*2+420,m=M.mul(M.ortho(r,r,.1,h*2),M.invRigid(M.basis(x,y,z,V.mad(p,z,h))));mats.push(m);
  if(!on)return;gl.viewport((c&1)*s,(c>>1)*s,s,s);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.4,2.5);R.dep.use({uVP:m,uPVP:m});drawList(D.solid,R.dep,m,'shadow',{uVP:m,uPVP:m});if(it&&c<2)it.cast?it.cast(m):riderDepth(it,M.mul(m,it.m));gl.disable(gl.POLYGON_OFFSET_FILL);});
 gl.bindVertexArray(null);return{uSm:R.sm.t,uSM:new Float32Array(mats.flat()),uTx:SPAN.map(r=>2*r/s),uShOn:on?1:0};};
const quads=(q,data)=>{gl.bindBuffer(gl.ARRAY_BUFFER,q.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);gl.bindVertexArray(q.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,data.length/12);gl.bindVertexArray(null);};
const camOf=n=>{const w=L2.way(n);return mkCam([...w.rot.slice(0,12),0,0,0,1],w.eye,w.F,.3,9e4);};L2.cam=camOf;
L2.mirrors=[];L2.mirror=q=>{L2.mirrors.push({from:0,to:L2.N,y:0,...q});return q;};
const glows=(L,veil)=>L.flatMap(q=>[...q.p,q.r,...(veil?V.mul(q.col,veil(q.p)):q.col),1,...(q.way||[0,0,0]),q.hard?1:0]);
// ---- she ---- STAND-IN: the calm ride of level 1 above the clouds, there and back. The helper of her pose puts L2.girl in its place: gives the item that drawRider takes, m and pm are set from L2.her afterwards
L2.girl=(n,cam,pc)=>{const a=5075,b=5285,u=n/(b-a)/1.6,f=mix(a,b,.5-.5*cos(PI*u));return SCENES.S.item(f,cam,pc,n/FPS);};
const gc=c=>({...c,vp:M.mul(M.persp(c.F,ASP,.05,2e4),c.view)});   // her own lens: the same, but as near as .05 m
const herM=n=>{const h=L2.her(n),m=[...h.rot];m[12]=h.p[0];m[13]=h.p[1];m[14]=h.p[2];return m;};L2.herM=herM;
L2.draw=(n,opt={})=>{init();const keep=[JX,CAMX,CAMO,SWING,JOURNEY,JLIGHT.k,JLIGHT.F,AIR];JX=CAMX=CAMO=SWING=AIR=null;JOURNEY=1;JLIGHT.k=null;
 try{const P=POST,cam=camOf(n),pc=camOf(n-.5),L=L2.light(n),t=n/FPS,it=opt.girl===false||L2.ONLY&&L2.NOGIRL?null:L2.girl(n,gc(cam),gc(pc));if(it){it.m=herM(n);it.pm=herM(n-.5);it.cw=cam.w;it.lit=null;riderUpdate(it);}
  const D=collect(n,cam,pc,L);D.solid.forEach(q=>q.up=0);
  // the nearest twelve lamps, measured by what arrives a little ahead of the eye
  const f=V.mad(cam.pos,[cam.w[8],cam.w[9],cam.w[10]],-7),lum=q=>max(...q.col)/(V.dot(V.sub(q.p,f),V.sub(q.p,f))+20),lamps=D.lamp.sort((a,b)=>lum(b)-lum(a)),LP=lamps.slice(0,12),lp=new Float32Array(48),lc=new Float32Array(48);LP.forEach((q,i)=>{lp.set([...q.p,q.r||12],i*4);lc.set([...q.col,q.soft||.15],i*4);});
  const rm=L2.rooms.map(r=>[V.len(V.sub(V.mul(V.add(r.a,r.b),.5),cam.pos)),r]).filter(q=>q[0]<2000).sort((a,b)=>a[0]-b[0]).slice(0,6).map(q=>q[1]),ra=new Float32Array(24),rb=new Float32Array(24),rc=new Float32Array(24),rd=new Float32Array(24);rm.forEach((r,i)=>{ra.set([...V.mul(V.add(r.a,r.b),.5),r.soft],i*4);rb.set([...V.mul(V.sub(r.b,r.a),.5),r.sky],i*4);rd.set([cos(r.yaw),sin(r.yaw),r.dust,0],i*4);rc.set(typeof r.amb==='function'?r.amb(n):r.amb,i*4);});
  const S=shadows(D,L,cam,it),U={...camU(cam,pc,t),uSun:L.sun,uSunC:L.sunC,uSky:L.sky,uHor:L.hor,uGnd:L.gnd,uFogC:L.fogC,uFog:L.fog,uLp:lp,uLc:lc,uLn:LP.length,uRa:ra,uRb:rb,uRc:rc,uRd:rd,uRn:rm.length,uDust:spline(L2.AIRSUN,L.hour)[0],uNoise:NOISE3,...S,uPanoR:[PI,-PI/2,PI/2],uAirOn:L2A?1:0,uMirOn:0,uMirY:0,uMir:P.black,...(L2A?L2A.uSky(L2A.day(L.hour)):{}),...(L2.kitU?L2.kitU(n,cam,D):{}),...(L2.uniforms?L2.uniforms(n,cam):{})};
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);R.pan.bind();fsq(R.pano,{...U,uPano:P.black});gl.bindTexture(gl.TEXTURE_2D,R.pan.tex[0]);gl.generateMipmap(gl.TEXTURE_2D);U.uPano=R.pan.tex[0];
  // the mirrored picture for calm water: half size, everything above the water once more with the eye turned over at its height
  const mi=L2.mirrors.find(q=>n>=q.from&&n<q.to);if(mi){const y=mi.y||0,Sm=[1,0,0,0,0,-1,0,0,0,0,1,0,0,2*y,0,1],flip=c=>{const w=M.mul(Sm,c.w),v=M.mul(c.view,Sm);return{...c,w,w0:w,pos:M.pt(Sm,c.pos),view:v,vp:M.mul(c.vp,Sm)};},mc=flip(cam),mp=flip(pc),X=R.mir||=new RT(W>>1,H>>1,2,{depth:true,mips:true});if(X.w!==W>>1||X.h!==H>>1)X.alloc(W>>1,H>>1);const V_={...U,...camU(mc,mp,t),uAirOn:0,uClipY:y+.01};R.mprog||=new Prog('w2mirror',FS(1),VS);
   X.bind([0,0,0,0]);gl.disable(gl.DEPTH_TEST);fsq(R.sky,V_);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.frontFace(gl.CW);R.mprog.use({...V_,uGlass:0});drawList(D.solid,R.mprog,mc.vp,'mirror',V_);gl.frontFace(gl.CCW);gl.bindVertexArray(null);
   if(D.glow.length){gl.depthMask(false);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.NONE]);blendAdd();R.glow.use(V_);quads(R.qg,glows(D.glow.filter(q=>q.p[1]>y&&sees(mc.vp,q.p,q.r+(q.way?V.len(q.way):0)))));gl.disable(gl.BLEND);gl.depthMask(true);gl.drawBuffers(X.at);}
   gl.bindTexture(gl.TEXTURE_2D,X.tex[0]);gl.generateMipmap(gl.TEXTURE_2D);U.uMir=X.tex[0];U.uMirOn=1;U.uMirY=y;}
  const T=R.rt||=new RT(W,H,2,{depth:true,ms:4});if(T.w!==W||T.h!==H)T.alloc(W,H);T.bind([0,0,0,0]);if(!L2A)fsq(R.sky,U);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);R.main.use({...U,uGlass:0});drawList(D.solid,R.main,cam.vp,'main',U);gl.bindVertexArray(null);if(L2A)L2A.sky(n,L.hour,cam,pc);
  gl.bindVertexArray(null);T.resolve();const h=R.hf||=new RT(W>>1,H>>1,1,{});if(h.w!==W>>1||h.h!==H>>1)h.alloc(W>>1,H>>1);const Z=R.z||=new RT(W,H,1,{nearest:true});if(Z.w!==W||Z.h!==H)Z.alloc(W,H);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);Z.bind();fsq(R.fix,{uD:T.tex[1]});const zt=Z.tex[0],TZ={ms:4,mfb:T.mfb,fb:T.fb,tex:[T.tex[0],zt],w:W,h:H};h.bind();fsq(R.half,{...U,uD:zt});
  const g={bloom:.085,th:1.05,vig:.22,con:.03,sat:1.02,sharp:.25,exp:L.exp,...(L2.grade?L2.grade(n):{})};
  gl.bindFramebuffer(gl.FRAMEBUFFER,T.mfb||T.fb);gl.viewport(0,0,W,H);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.NONE]);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.ONE,gl.SRC_ALPHA,gl.ZERO,gl.ONE);fsq(R.over,{uA:h.tex[0],uC:T.tex[0],uD:zt,uSunC:L.sunC,uK:g.ao??L2.AO??.85});gl.enable(gl.DEPTH_TEST);U.uD=zt;
  // over it, without a depth of their own: glass, steam, light in the air
  if(L2A){L2A.air(n,L.hour,cam,pc,TZ,{lamps:D.lamp});for(const[s,c]of D.air){/* pass 'air': smoke and light of a stretch's own over the finished solid picture. Only colour is bound, U.uD: colour | speed and distance */gl.bindFramebuffer(gl.FRAMEBUFFER,T.mfb);gl.viewport(0,0,W,H);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.NONE]);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.SRC_ALPHA);try{s.draw(n,c,'air',U,cam.vp);}catch(e){fail(s,e);}gl.bindFramebuffer(gl.FRAMEBUFFER,T.mfb);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.NONE]);}
  L2A.steam(n,L.hour,cam,pc,TZ,D.steam,{lamps:D.lamp});D.steam=[];}
  gl.bindFramebuffer(gl.FRAMEBUFFER,T.mfb);gl.viewport(0,0,W,H);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);const veil=L2A&&(q=>{const d=L2A.day(L.hour);return p=>L2A.veil(p,cam.pos,d);})();
  const one=[gl.COLOR_ATTACHMENT0,gl.NONE],far=q=>-V.dot(V.sub(q,cam.pos),V.sub(q,cam.pos));gl.depthMask(false);blendPre();gl.drawBuffers(one);
  if(D.glass.length){R.main.use({...U,uGlass:1});for(const q of D.glass)q.u={two:1,...q.u};drawList(D.glass.sort((a,b)=>far(a.b.c)-far(b.b.c)),R.main,cam.vp,'main',U);gl.enable(gl.BLEND);}
  // steam: {p, r, col=[1,1,1], dens=.5, seed, age}
  if(D.steam.length){R.steam.use(U);quads(R.qs,D.steam.filter(q=>sees(cam.vp,q.p,q.r)).sort((a,b)=>far(a.p)-far(b.p)).flatMap(q=>[...q.p,q.r,...(q.col||[1,1,1]),q.dens??.5,q.seed||0,q.age||0,0,q.r]));}
  // glow: {p, r, col, way: [x,y,z] it went during the picture (a spark), hard: 1 for a small solid light}
  if(D.glow.length){blendAdd();R.glow.use(U);quads(R.qg,glows(D.glow.filter(q=>sees(cam.vp,q.p,q.r+(q.way?V.len(q.way):0))),veil));}
  gl.disable(gl.BLEND);gl.depthMask(true);gl.drawBuffers(T.at);T.resolve();
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,T.fb);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,P.env.fb);for(const i of[0,1]){gl.readBuffer(gl.COLOR_ATTACHMENT0+i);gl.drawBuffers(P.env.at.map((a,j)=>j===i?a:gl.NONE));gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST);}gl.drawBuffers(P.env.at);
  P.fg.bind([0,0,0,0]);
  if(it){const c=M.pt(it.m,[0,.25,.2]),q=L2.roomAt(c,n),k=(v,s=1)=>V.add(V.mul(v,q.sky),V.mul(q.amb,s)),pt=new Float32Array(12),pc_=new Float32Array(9),nr=lamps.map(l=>[max(...l.col)/(V.dot(V.sub(l.p,c),V.sub(l.p,c))+.3),l]).sort((a,b)=>b[0]-a[0]).slice(0,3);nr.forEach(([,l],i)=>{const d=V.dot(V.sub(l.p,c),V.sub(l.p,c)),w=clamp(1-d/((l.r||12)**2));pt.set([...l.p,max(l.soft||.15,.15)],i*4);pc_.set(V.mul(l.col,w*w),i*3);});
   const sh=L2.sunOnHer?L2.sunOnHer(n):1,RL={...LIGHT0,uSun:L.sun,uSunC:V.mul(L.sunC,sh),uSky:V.add(k(L.sky),q.dir?q.dir([0,1,0]):[0,0,0]),uHor:V.add(k(L.hor),q.dir?q.dir([cam.w[8],0,cam.w[10]]):[0,0,0]),uGnd:V.add(k(L.gnd,.6),q.dir?q.dir([0,-1,0]):[0,0,0]),uL2:V.norm(M.dir(cam.w,[.45,.35,.82])),uL2C:V.mul(V.add(k(L.hor),k(L.sky)),.30),uL3:[0,-1,0],uL3C:[0,0,0],uPano:R.pan.tex[0],uPanoR:[PI,-PI/2,PI/2],uEnvI:.35*q.sky,uPt:pt,uPtC:pc_};
   RL.uSM=renderShadow([it],M.pt(it.m,[0,.25,.25]),1.25,RL);P.fg.bind([0,0,0,0]);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS);drawObjects([it],gc(cam),gc(pc),RL,t);AIR=null;}
  // pass 'over': after the blur of movement and over her; U.uHer: her picture, alpha = where she is
  const over=D.air.length&&(cur=>{U.uHer=P.fg.tex[0];cur.bind();gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);for(const[s,c]of D.air){blendPre();try{s.draw(n,c,'over',U,cam.vp);}catch(e){fail(s,e);}}gl.disable(gl.BLEND);gl.bindVertexArray(null);});
  const out=composite(P.env,P.fg,{dot:1,k:1,seed:7,n:32,fuzz:2.4,front:1,...(over?{post:over}:{})});JOURNEY=0;finishFrame(out,g,opt.seed??floor(n*7)%997,opt.target||null);
 }finally{[JX,CAMX,CAMO,SWING,JOURNEY,JLIGHT.k,JLIGHT.F,AIR]=keep;gl.bindVertexArray(null);}};
}
