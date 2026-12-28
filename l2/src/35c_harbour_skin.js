// ---------- level 2, S5: the linen of the airships ----------
// The light of the low sun falls through both skins. It enters on the far side, where rings and long bars throw their shadows, and glows in the near skin, whose own bars stand dark before it.
// uL length, uR thickness/2, uK long bars, uRing metres between rings, uCA/uCB colours of the stripes, uStripe bars per stripe (0: plain), uWet dew, uCloth how much light the cloth lets through
const G_HSKIN=`uniform float uL,uR,uK,uRing,uStripe,uThru,uSeedS,uSoot;uniform vec3 uCA,uCB,uBand;uniform mat4 uM,uPM;
float hprof(float s){s=clamp(s,0.,1.);return s<.4?sqrt(max(0.,1.-pow((.4-s)/.4,2.15))):pow(max(0.,1.-pow((s-.4)/.6,2.)),.92);}
`;
const VS_HSKIN=`#version 300 es
precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec2 aS;uniform mat4 uVP,uM,uPM;out vec3 vL,vW,vQ;out vec2 vS;
void main(){vL=aP;vS=aS;vec4 w=uM*vec4(aP,1.);vW=w.xyz;vQ=(uPM*vec4(aP,1.)).xyz;gl_Position=uVP*w;}`;
const fsHSkin=air=>G_NOISE+G_CAM+G_HSKIN+air+`in vec3 vL,vW,vQ;in vec2 vS;layout(location=0)out vec4 o;layout(location=1)out vec4 ov;
// dark of the frame at height z along the ship and bar number g: w half width in metres, b blur in metres
float line(float d,float w,float b){return smoothstep(w+b,max(w-b,0.)*.6,d)*min(1.,w/(w+b*.55));}
float frame(float z,float g,float r,float w,float b){float m=6.28318*r/uK,q=abs(fract(g+.5)-.5)*m,k=mod(floor(g+.5),4.)<.5?1.7:1.;float x=z/uRing,ri=floor(x+.5),y=abs(x-ri)*uRing,j=mod(ri,3.)<.5?2.1:1.;
 return 1.-(1.-.80*line(q,w*k,b))*(1.-.85*line(y,w*j,b));}
vec3 dye(float g,float s,float z){vec3 c=uCA;if(uStripe>0.){float e=g/uStripe,f=fract(e),aa=fwidth(e)*.8+.002;float t=smoothstep(.5-aa,.5+aa,f)*(1.-smoothstep(1.-aa,1.,f))+smoothstep(aa,0.,f)*.5;c=mix(uCA,uCB,t);}
 float aa=fwidth(s)*1.2+.0004,b=smoothstep(.100-aa,.100+aa,s)*(1.-smoothstep(.112-aa,.112+aa,s))+smoothstep(.800-aa,.800+aa,s)*(1.-smoothstep(.815-aa,.815+aa,s));return mix(c,uBand,sat(b));}
void main(){vec3 p=vL;float r=length(p.xy),s=vS.x,z=p.z,g=vS.y;vec3 er=vec3(p.xy/max(r,1e-3),0.),et=vec3(er.y,-er.x,0.);
 float e=.004,dr=(hprof(s+e)-hprof(s-e))*uR/(2.*e*uL),f=fract(g);vec3 n=normalize(er-vec3(0.,0.,dr)+et*.15*(1.-2.*f));
 // the cloth is laced to every ring: soft puckers beside the seams, long shallow waves between them
 float x=z/uRing,ry=abs(fract(x+.5)-.5)*uRing,sl=6.28318*r/uK,sg=min(f,1.-f)*sl;vec3 wq=vec3(g*sl*.9,z*.55,uSeedS);
 float dist=length(vW-uEye),near=smoothstep(170.,25.,dist);float pk=(n3(vec3(g*sl*5.,floor(x+.5)*7.,1.))-.5)*exp(-ry*2.2)+(n3(wq)-.5)*.5+(n3(wq*3.1)-.5)*.22;
 float h=.055*pk*(.35+.65*near);vec3 a=dFdx(vL),b=dFdy(vL),pr=cross(b,n),qr=cross(n,a);float det=dot(a,pr);vec3 gr=sign(det)*(dFdx(h)*pr+dFdy(h)*qr)/max(abs(det),1e-9);n=normalize(n-gr/max(1.,length(gr)*2.5));
 vec3 N=normalize(mat3(uM)*n),vd=normalize(uEye-vW);
 vec3 l=normalize(transpose(mat3(uM))*uSun);float nl=dot(n,l),nl0=dot(normalize(er-vec3(0.,0.,dr)),l);
 // panels of cloth: each a little different, darker towards seams, soot along the back, streaks that ran down
 float pid=h12(ivec2(floor(g),floor(x*2.)));vec3 dy=dye(g,s,z);float grain=n2(vec2(g*sl,z)*34.)*.5+n2(vec2(g*sl*2.,z*9.))*.5,cloud=fbm3(p*.11+uSeedS,4);
 float streak=n2(vec2(z*2.2,1.))*n2(vec2(z*.6,4.+r*.02))*smoothstep(.75,-.4,er.y);
 vec3 al=dy*.86*(.90+.14*pid)*(1.-.20*near*(grain-.5))*(1.06-.30*cloud)*(1.-.30*streak);{vec2 pc=vec2(g*1.0,x*1.0);ivec2 ci=ivec2(floor(pc));float hp=h12(ci+71);if(hp>.955){vec2 q=(fract(pc)-.5)*vec2(sl,uRing)/vec2(1.,1.);float d=max(abs(q.x)-.42*sl*.5,abs(q.y)-.9);al*=mix(1.,mix(1.12,.82,h12(ci+5)),smoothstep(.03,0.,d));al*=1.-.45*line(abs(d),.03,.02+dist*.0005);}}
 al*=1.-uSoot*smoothstep(.1,1.,er.y)*(.4+.6*cloud);
 float seam=max(line(sg,.045,.02+dist*.0006),line(ry,.05,.02+dist*.0006)),lace=near*line(abs(ry-.17),.03,.02)*step(.5,fract(g*sl*3.2));al*=1.-.38*seam-.30*lace;
 // light from outside
 float sh=sunShadow(vW,N);vec3 up=skyLight(N),c=al*(uSunC*max(nl,0.)*sh+up);
 // light through the cloth. Where the ray of the sun came in: straight back towards it through the round body
 float t=2.*max(0.,-(p.x*l.x+p.y*l.y))/max(dot(l.xy,l.xy),.05);t=min(t,uR*7.);vec3 q=p+l*t;float qr2=length(q.xy),qs=(q.z/uL)+.4,qg=(atan(q.x,q.y)/6.28318+1.)*uK;qg=mod(qg,uK);
 float inside=smoothstep(-.02,.03,qs)*smoothstep(1.02,.93,qs),blur=.16+.030*t;float far=frame(q.z,qg,uR*hprof(qs),.20,blur),mine=frame(z,g,r,.15,.03+dist*.0008);
 vec3 dq=dye(floor(qg)+.5,.5,q.z);float ent=smoothstep(.02,.65,-nl0);
 // gas cells: big soft bags between the strong rings, their folds
 float cell=q.z/(uRing*3.),cf=abs(fract(cell+.5)-.5)*2.,bag=mix(.66,1.,smoothstep(.0,.35,cf))*(.86+.28*n3(vec3(q.z*.35,qg*.6,3.)));
 vec3 thr=dy*(.35+.65*dy)*vec3(1.05,.80,.58);vec3 beam=uSunC*thr*mix(vec3(1.),dq/max(max(dq.r,dq.g),dq.b),.45)*ent*(1.-.90*far)*bag*inside*sunShadow(q+0.*N,l);
 // what wanders about inside gives every place a little
 float am=.16*smoothstep(-.7,.5,-nl0)+.05;vec3 glow=uSunC*thr*am;
 c+=uThru*(beam*1.15+glow)*(1.-.90*mine)*(1.-.62*line(abs(f-.5)*sl,.06,.03+dist*.0008))*(1.-.5*seam-.25*lace)*(.80+.30*pid)*(1.16-.42*cloud)*(1.-.35*streak)*(.90+.20*grain*near)*(1.+.9*clamp(pk,-.3,.3)*near);c+=al*uSunC*.012*(1.-mine);
 // a thin rim where the skin turns away before the sun, and dew
 float fr=pow(1.-max(dot(N,vd),0.),4.),fs=pow(max(dot(-vd,uSun),0.),6.);c+=uSunC*thr*fr*fs*.55+up*fr*.35;
 c=airTo(c,vW);o=vec4(c,1.);vec4 A=uVP*vec4(vW,1.),B=uPVP*vec4(vQ,1.);ov=vec4(clamp((A.xy/A.w-B.xy/B.w)*.5,-1.,1.),dist,1.);}`;
