// ---------- level 2, the air: the sky. Clear dome, stars, the live clouds of level 1 (LIVESKY, src/29_live_sky.js) in the light of the hour ----------
// L2AIR.sky(n, h, cam, pcam) draws it into the bound target (colour; velocity, distance 0 = far) wherever nothing solid stands: depth test LEQUAL at the far end, so call it after the solid things (cheaper) or before them.
// The clouds are bodies in the air at 1.1 km, she sees them from her own place, so they shift as she flies. Everything is a function of n and h.
const G_AIRSKY=G_D+`uniform vec3 uAz0,uAz1,uAz2,uAz3,uAsun,uAsunC;uniform vec4 uAglow;
vec3 airClear(vec3 d){float e=degrees(asin(clamp(d.y,0.,1.))),l=max(length(d.xz),1e-4),c=dot(d.xz,uAsun.xz)/(l*max(length(uAsun.xz),1e-4)),w=pow(.5+.5*clamp(c,-1.,1.),2.2);vec3 v=mix(mix(mix(uAz2,uAz3,w),uAz1,1.-exp(-e/9.)),uAz0,smoothstep(8.,78.,e));return D(v.r,v.g,v.b);}
// the light round the sun (no disc with an edge): narrow and wide
vec3 airGlow(vec3 d){float s=acos(clamp(dot(d,uAsun),-1.,1.));return uAsunC*(uAglow.x*exp(-s*s/(uAglow.y*uAglow.y))*.20+uAglow.z*exp(-s/uAglow.w)*.16);}
`;
L2AIR.uSky=q=>({uAz0:q.dome.zen,uAz1:q.dome.mid,uAz2:q.dome.far,uAz3:q.dome.near,uAsun:q.sun,uAsunC:q.sunC.map((v,i)=>v+[.10,.055,.045][i]*q.light),uAglow:q.glow});
{const A=L2AIR;
 const FS=G_NOISE+G_AIRSKY+`in vec2 uv;uniform mat4 uW,uVP,uPVP;uniform vec2 uK;uniform sampler2D uCl;uniform vec4 uClK;uniform mat4 uClM;uniform float uSt,uDisc,uSeed;layout(location=0)out vec4 o;layout(location=1)out vec4 v;
void main(){vec3 d=normalize(mat3(uW)*vec3((uv*2.-1.)*uK,-1.));vec3 c=airClear(d);
 // the band of the milky way, very faint
 if(uSt>0.&&d.y>0.){vec3 q=d*mat3(.62,.55,-.56,-.71,.70,-.09,.34,.45,.82);float b=exp(-q.y*q.y/.045);if(b>.02){float f=fbm3(d*5.+3.,4),g=fbm3(d*13.+9.,3);c+=uSt*smoothstep(.0,.35,d.y)*b*(.35+1.5*max(f-.38,0.)*2.)*(1.-.75*smoothstep(.50,.62,g)*exp(-q.y*q.y/.008))*vec3(.0085,.0095,.0135);}}
 vec3 gl=airGlow(d);float s=acos(clamp(dot(d,uAsun),-1.,1.));
 vec4 k=vec4(0.);vec3 r=mat3(uClM)*d;if(r.z<-.05)k=textureLod(uCl,r.xy/-r.z*uClK.xy*.5+.5,0.);
 c+=gl*(1.-.8*k.a);c+=uDisc*uAsunC*smoothstep(.0145,.0095,s)*(1.-k.a);c=c*(1.-k.a)+k.rgb;
 vec4 a=uVP*vec4(d,0.),b=uPVP*vec4(d,0.);o=vec4(c,1.);v=vec4(b.w<.02?vec2(0.):(a.xy/a.w-b.xy/b.w)*.5,0.,0.);}`;
 // ---- stars: points of light with a place in the sky, a few bright, many faint. They stand still among each other and go out one after the other, the faint first; none of them glitters
 const VS=`#version 300 es
layout(location=0)in vec4 aS;layout(location=1)in vec3 aC;uniform mat4 uVP,uPVP,uClM;uniform float uSt,uPx;uniform sampler2D uCl;uniform vec4 uClK;out vec3 vC;out vec2 vV;
void main(){vec4 a=uVP*vec4(aS.xyz,0.),b=uPVP*vec4(aS.xyz,0.);float m=aS.w,k=smoothstep(1.-uSt-.12,1.-uSt+.25,m)*smoothstep(.02,.22,aS.y);vec3 r=mat3(uClM)*aS.xyz;if(r.z<-.05){float c=textureLod(uCl,r.xy/-r.z*uClK.xy*.5+.5,0.).a;k*=pow(1.-c,3.);}
 float s=mix(1.5,3.0,m*m)*uPx;vV=b.w<.02?vec2(0.):(a.xy/a.w-b.xy/b.w)*.5;vC=aC*k*mix(.10,1.5,pow(m,3.2))/(s*s)*6.*uPx*uPx;gl_PointSize=max(s*1.7,2.);gl_Position=k<=.001?vec4(2.,2.,2.,1.):vec4(a.xy,a.w*.9999999,a.w);}`,
 FSS=`in vec3 vC;in vec2 vV;layout(location=0)out vec4 o;layout(location=1)out vec4 v;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;o=vec4(vC*exp(-r*3.2),0.);v=vec4(0.);}`;
 A.starMesh=()=>{if(A.sm_)return A.sm_;const R=rng(1204),d=[];for(let i=0;i<2600;i++){const y=R(),a=R()*TAU,r=sqrt(1-y*y),m=1-Math.pow(R(),.30)*1,t=R(),c=t<.2?[1,.82,.64]:t<.6?[1,.97,.92]:[.78,.87,1];d.push(cos(a)*r,y,sin(a)*r,clamp(m*1.35),...c);}return A.sm_=new Mesh(d,[4,3]);};
 // ---- the clouds
 // the march of level 1 with two things opened: her own height in the air (uEh, km) and the colour of the feather clouds
 A.FSC=()=>LIVESKY.FS.replace(/B=1\.10,/,'').replace('float haze(float t)','uniform float uEh;uniform vec3 uFe;\n#define B (1.10-uEh)\nfloat haze(float t)').replace('D(244.,248.,251.)','D(uFe.r,uFe.g,uFe.b)');
 A.AT=1262;A.RATE=.16;A.PLACE=[3.1,17.4];   // which hour of level 1's weather, its pace, and where over the plan the city lies (km): settled by looking
 A.WIND=[.055,.022];   // km a second: a brisk fair wind, from the left
 A.clouds=(n,q,cam)=>{const g=gl,sc=.75,w=Math.round(W*sc),h=Math.round(H*sc),MG=1.08,R=A.cr||={rt:null,key:null},key=n+'|'+cam.F+'|'+w+'|'+cam.w.map(v=>v.toFixed(4)).join();if(R.key===key)return R.u;
  const fb=g.getParameter(g.FRAMEBUFFER_BINDING),vp=g.getParameter(g.VIEWPORT),on=[g.DEPTH_TEST,g.BLEND,g.CULL_FACE].map(k=>[k,g.isEnabled(k)]),dm=g.getParameter(g.DEPTH_WRITEMASK);
  // the light in the cloud goes the way of the key light; from very low it would have to go through half the sky, so it is lifted there
  const el=q.light>.02?max(q.el,13):A.MOON[1],sn=A.dir(q.light>.02?q.az:A.MOON[0],el),n1=A.AT+n*A.RATE,vol=LIVESKY.volume(n1,'L2',sn),Q=LIVESKY.bodies(n1),bil=LIVESKY.bulges(),T=n/30;
  A.cp||=new Prog('l2clouds',A.FSC());if(!R.rt)R.rt=new RT(w,h);else if(R.rt.w!==w||R.rt.h!==h)R.rt.alloc(w,h);R.rt.bind();for(const[k]of on)g.disable(k);g.depthMask(false);
  const rot=[...cam.w.slice(0,12),0,0,0,1];fsq(A.cp,{uVol:vol,uBil:bil,uFree:Q.free,uTop:Q.top,uMt:0,uW:rot,uK:[ASP/cam.F*MG,MG/cam.F],uSn:sn,uLit:q.cloud.lit,uMid:q.cloud.mid,uLow:q.cloud.low,uPh:sstep(6.6,8.2,q.h),uAir:q.dome.far,uFe:q.cloud.fea,uEh:cam.pos[1]*.001,
   uOf:[T*A.WIND[0]-A.PLACE[0]-cam.pos[0]*.001,T*A.WIND[1]-A.PLACE[1]-cam.pos[2]*.001],uUp:T*.012,uHi:LIVESKY.feathers(),uHk:[sin(rad(118)),-cos(rad(118)),T*.05/34,q.cloud.feaK],uPx:2*MG/(cam.F*h),uRn:[0,1,99],uSt:[0,0,0],uSm:M.ry(0),uDk:0,uGr:0});
  g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(...vp);for(const[k,v]of on)if(v)g.enable(k);g.depthMask(dm);R.key=key;
  return R.u={uCl:R.rt.tex[0],uClK:[cam.F/ASP/MG,cam.F/MG,1,0],uClM:M.invRigid(rot)};};
 A.sky=(n,h,cam,pcam)=>{const g=gl,q=typeof h==='number'?A.day(h):h,c=A.clouds(n,q,cam),st=q.stars;A.sp||=new Prog('l2sky',FS,VS_FSQ.replace('p,0.,1.)','p,1.,1.)'));
  g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.depthMask(false);g.disable(g.BLEND);g.disable(g.CULL_FACE);
  fsq(A.sp,{...c,...A.uSky(q),uW:cam.w,uVP:cam.vp,uPVP:pcam.vp,uK:[ASP/cam.F,1/cam.F],uSt:st,uDisc:14*sstep(-.4,1.2,q.el)});
  if(st>.01){A.ss||=new Prog('l2stars',FSS,VS);blendAdd();A.ss.use({...c,uVP:cam.vp,uPVP:pcam.vp,uSt:st,uPx:H/720});A.starMesh().draw(g.POINTS);g.disable(g.BLEND);}
  g.depthMask(true);g.depthFunc(g.LESS);};
}
