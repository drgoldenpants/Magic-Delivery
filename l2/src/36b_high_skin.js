// ---------- S6, the high air: the skin of the copper whale (its shape and movement: 36a_high_whale.js) ----------
// One program for the whole whale. Everything on it lies in the axes at rest, so nothing swims over the plates when it bends.
// Uniforms: those of G_CAM; uM, uPM (where it is now and half a picture ago); uSw, uFl, uFr, uLid and uSwP, uFlP, uFrP, uLidP (pose now and then);
//  light: uSun, uSunC, uSky (zenith), uHor (horizon), uGnd (what shines up from below), uFog (colour of the haze), uFogK (its strength per metre); uLamp 0..1: how strongly its lamps burn; uWet 0..1; uShd: share of the sun that reaches it
const WHALESKIN=(()=>{
 const VS=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aU;layout(location=3)in float aC;
uniform mat4 uVP,uM,uPM;uniform vec4 uSwP,uFlP,uFrP;uniform float uLidP;
${WHALE.G_SWIM}
out vec3 vL,vN,vW,vS,vB,vX,vY;out vec4 vU;out float vC;
void main(){vec3 n=aN,m=aN,x=vec3(0.,0.,1.);float g=aU.w;vec3 p=place(uSw,uFl,uFr,uLid,aP,aU,n),q=place(uSwP,uFlP,uFrP,uLidP,aP,aU,m);vec3 t=vec3(.3,.2,1.);if(g<.5||g>3.5&&g<5.5){t=vec3(0.,0.,1.);bent(uSw,aP,t);}else if(g<5.5){t=vec3(0.,0.,1.);vec3 r=aP;if(g<1.5)r=fin(uFr,aP,t,1.);else if(g<2.5)r=fin(uFr,aP,t,-1.);else r=fluke(uFl,aP,t);bent(uSw,r,t);}
 vec4 w=uM*vec4(p,1.);vL=aP;vN=mat3(uM)*n;vB=p;vX=mat3(uM)*t;vW=w.xyz;vS=(uPM*vec4(q,1.)).xyz-w.xyz;vU=aU;vC=aC;gl_Position=uVP*w;}`;
 const FS=G_NOISE+G_CAM+`
in vec3 vL,vN,vW,vS,vB,vX;in vec4 vU;in float vC;layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;
uniform mat4 uM;uniform vec3 uSun,uSunC,uSky,uHor,uGnd,uFog;uniform float uFogK,uLamp,uWet,uShd;uniform float uPlN[42];uniform vec4 uFr;
const float RING=${WHALE.RING.toFixed(3)};
float cov(float d,float p){return clamp(.5-d/max(p,1e-5),0.,1.);}                      // inside a shape, as wide as a point
float ln(float d,float w,float p){return cov(abs(d)-w,p)*min(1.,2.*w/max(p,1e-5));}     // a line; finer than a point it gets fainter, not broken
float h11(float x){return h12(ivec2(int(x),71));}
// what the metal mirrors: the sky, white clouds low in it, bright mist and cloud below, the sun; k: how rough
vec3 mir(vec3 d,float k){float u=d.y;vec3 c=mix(uHor,uSky,smoothstep(-.02,.75,u));c=mix(c,uGnd,smoothstep(.10+.3*k,-.16-.3*k,u));
 vec2 q=vec2(atan(d.x,-d.z)*2.6,u*6.);float n=fbm2(q*1.35+vec2(3.,1.),k<.25?4:2),m=smoothstep(.44-.10*k,.60+.2*k,n)*smoothstep(-.35,-.02,u)*smoothstep(.62,.15,u);c=mix(c,mix(uGnd*.92,uSunC*.30+uHor*.45,.5+.5*clamp(dot(d,uSun)+.3,0.,1.)),m*.80);
 float s=max(dot(d,uSun),0.);return c+uSunC*(.10*pow(s,8.)+.22*pow(s,40.)*(1.-k));}
// a rivet: height falls to 0 at r. xyz: slope along both axes and how much of it is head
vec3 riv(vec2 p,vec2 st,float r,float px){vec2 q=(fract(p/st)-.5)*st;float l=length(q)/r,f=smoothstep(.75,.25,px*.6/r);if(l>1.)return vec3(0.,0.,0.);return vec3(q/r*2.2*f*sqrt(l+.02),f);}
void main(){int kd=int(vU.z+.5);vec3 L=vL,n=normalize(vN),T=normalize(vX-n*dot(vX,n)+1e-4),B=cross(n,T),vw=normalize(uEye-vW);float D=length(uEye-vW),side=sign(vU.x+1e-6);bool fr=gl_FrontFacing;
 float px=length(fwidth(L)),nv0=max(dot(n,vw),0.);
 vec3 al=vec3(.5),em=vec3(0.),F0;float mt=1.,ro=.3,ao=1.,cav=vC,clr=0.;vec2 bp=vec2(0.);   // bp: slope of the surface along T (backwards) and B (across)
 const vec3 CU=vec3(.93,.46,.25),CUD=vec3(.36,.150,.085),VERD=vec3(.13,.36,.31),VERL=vec3(.30,.56,.47),BR=vec3(.86,.62,.27),BRD=vec3(.34,.21,.085);
 if(kd==0||kd==1||kd==2||kd==3||kd==7){
  // ---- copper plates, laid like slates: each ring over the one behind it
  float pz,pw,u,w,G,id,ed,el,own;vec2 c;   // u: along the lap (m from the front seam), ed: distance to the rear edge, el: to the long seam
  float flow,back=0.;
  if(kd==0){G=vU.y;w=abs(vU.x);float zz=L.z+31.5,r=floor(zz/RING);pz=max(fwidth(L.z),1e-4);pw=max(length(vec2(dFdx(w),dFdy(w))),1e-4);if(pw>.6*G)pw=px;
   int i=int(clamp(r,0.,41.));float N=uPlN[i],f=w/G*N+(mod(r,2.)<.5?0.:.5),k=floor(f);u=zz-r*RING;ed=RING-u;float pwz=G/N;el=(fract(f)-.5);el=(.5-abs(el))*pwz*(fract(f)>.5?1.:-1.);id=k+r*37.+(side>0.?0.:911.);c=vec2(L.z,vU.x);
   back=smoothstep(.62,.16,w/G);flow=w;
  }else if(kd==7){u=abs(vU.y);ed=u*.9+.001;el=.5;pz=pw=px;id=7.;c=vU.xy*2.;flow=u;G=1.;w=u;
   {float a=abs(fract(vU.x*7.)-.5)/7.;al=CU;el=(.5-abs(fract(vU.x*7.)-.5))/7.*2.;id=floor(vU.x*7.)+500.;}
  }else{// fins: ribs from the hinge outwards, plates between them, the back third of loose leaves like feathers
   float R=kd==1?.95:kd==2?.80:.70;float s=vU.x,ch=vU.y;pz=max(fwidth(ch),1e-4);pw=max(fwidth(s),1e-4);float r=floor(ch/R),off=mod(r,2.)*.5,W=kd==1?1.25:1.05,f=s/W+off;u=ch-r*R;ed=R-u;el=(.5-abs(fract(f)-.5))*W*(fract(f)>.5?1.:-1.);id=floor(f)+r*37.+200.*float(kd)+(L.x>0.?0.:77.)+(n.y>0.?0.:31.);c=vec2(ch,s*(L.x<0.&&kd==2?-1.:1.));flow=ch;G=1.;w=.5;back=smoothstep(-.4,.5,n.y);}
  float ael=abs(el),h0=h11(id),h1=h11(id+.37e3),h2=h11(id*1.7+91.),wob=.012*(n2(c*2.3)-.5);
  // the plate itself: hammered, a little bulged, each set a little differently
  vec2 g1=(n2d(c*1.7+h0*9.).yz)*.030,g2=(n2d(c*5.1+h1*7.).yz)*.020*smoothstep(.30,.05,px);bp+=(g1+g2)*(kd==7?.3:1.)*.9;bp+=(vec2(h0,h1)-.5)*vec2(.050,.060);bp.x+=.05;
  bp+=vec2(-smoothstep(.22,.0,ed)*.10,0.);
  // tone: new red plates, brown ones, nearly black ones; darker on the back, polished along the edges by hail and wind
  float g=fbm2(c*vec2(.55,.9)+h0*3.,4),gs=fbm2(c*vec2(1.1,7.)+3.,3);
  al=mix(CU,CUD,clamp(.10+.62*h0*h0+.55*back*(.45+.55*g)+.35*(gs-.42),0.,.95));al=mix(al,vec3(.95,.55,.36),.45*step(.86,h1)*(1.-back*.6));al*=.88+.24*h2;
  if(kd==0){float belly=smoothstep(.56,.74,w/G);al=mix(al,mix(vec3(.93,.60,.36),vec3(.70,.40,.22),h0),belly*.65);}
  ro=.20+.16*h2+.22*g*(.4+.6*back);
  // seams: the lap throws a dark line behind the edge, the edge itself shines; a double row of rivets before it
  float lap=ln(u-.008,.012,pz),lip=ln(ed-.012,.010,pz),lng=ln(ael-wob*.3,.007,pw);
  float soot=exp(-u*9.)*.42*smoothstep(.8,.02,pz);
  vec3 r1=vec3(0.);{float st=.125;float e=ed-.060;if(abs(e)<.04)r1=riv(vec2(e+.0625,c.y),vec2(st),.030,px);e=ed-.155;if(abs(e)<.04)r1=riv(vec2(e+.0625,c.y+.0625),vec2(st),.030,px);if(abs(ael-.055)<.035){vec3 r2=riv(vec2(c.x,(el>0.?1.:-1.)*(ael-.055)+.0625),vec2(st),.025,px);if(r2.z>0.)r1=r2;}}
  if(kd==0){float q=(L.z+31.5-4.5)/9.,z0=(floor(q+.5))*9.-27.,e=L.z-z0,b=cov(abs(e)-.19,pz)*step(-24.,L.z);if(b>0.){float e2=abs(e);al=mix(al,mix(vec3(.46,.27,.12),vec3(.20,.105,.06),g),b*.92);ro=mix(ro,.30+.2*g,b);lap*=1.-b;lng*=1.-b;lip*=1.-b;soot*=1.-b;bp=mix(bp,(g1+g2)*.8+vec2(sign(e)*.35*smoothstep(.15,.19,e2),0.),b);if(b>.5)r1=riv(vec2(e2-.115+.08,c.y),vec2(.16,.16),.038,px);}lng=max(lng,.9*ln(abs(e)-.195,.010,pz)*step(-24.,L.z));}
  if(kd==1||kd==2){// ribs: round bars under the skin that push it up, with a strip riveted over them
   float s=vU.x,q=s/(kd==1?2.5:2.1),e=(fract(q+.5)-.5)*(kd==1?2.5:2.1),k=smoothstep(.34,.0,abs(e));bp.y+=-sign(e)*k*(1.-k)*1.1*sign(c.y*s);float b=cov(abs(e)-.085,pw);al=mix(al,mix(BR,BRD,.35+.4*g),b*.9);lap*=1.-b;lng*=1.-b;ro=mix(ro,.24,b);lng=max(lng,.8*ln(abs(e)-.088,.007,pw));if(b>.5)r1=riv(vec2(c.x,e+.0),vec2(.16,.17),.026,px);
   float tl=vU.y,T_=vL.z;}
  bp+=r1.xy*.9;al*=1.+.35*r1.z;
  // verdigris: where water stands - behind the laps, along the long seams, round the rivets - and runs down from there, more in the folds
  float wet=fbm2(c*vec2(.35,.45)+11.,4),run=fbm2(kd==0?vec2(L.z*3.4+.5*L.y,w*.42):c*vec2(.6,3.1),4),sk=(exp(-u*(3.+7.*h11(id+.6e3)))*.95+exp(-ael*(7.+14.*h11(id+.9e3)))*.50)*(.55+.9*n2(c*vec2(.8,1.3)+40.))+exp(-ed*20.)*.25;
  float zone=fbm2(c*vec2(.085,.11)+31.,3);float vg=smoothstep(.70,1.12,sk*(.30+.95*wet)+.80*run*(.35+.75*wet)+.55*(1.-cav)+.22*(h2-.5)+.10*back+1.5*(zone-.47));vg*=(kd==7?.35:1.)*(kd==0?mix(1.,.55,smoothstep(.62,.80,w/G)):.85);float fine=n2(c*31.)*.6+n2(c*87.)*.4;vg=clamp(vg*(.72+.6*fine),0.,1.);vg*=1.-.75*lip;
  vec3 vc=mix(VERD,VERL,clamp(.25+.9*(fine-.35)+.5*(wet-.4),0.,1.));al=mix(al,vc,vg*.88);mt=1.-.93*vg;ro=mix(ro,.78,vg);
  al*=1.-.80*lap*(1.-.2*vg);al*=1.-soot*(1.-.5*vg);al*=1.-.62*lng;al=mix(al,vec3(1.,.66,.44),lip*.55*(1.-.4*vg));ro=mix(ro,.16,lip*.7);bp.x+=-lip*.5+lap*.5;ao*=1.-.55*lap;
  if(kd==0){// the mouth: a brass lip with bolts above, a dark gap
   ao*=mix(.30,1.,smoothstep(0.,1.,cav));al*=mix(.55,1.,cav);
   float z=clamp(L.z,-30.,-13.6);
   {float my;{float t;${(()=>{const P=[];for(let i=0;i<=12;i++){const z=-30+i*16.4/12;P.push(WHALE.MOUTH(z));}return `float P[13]=float[13](${P.map(x=>x.toFixed(4)).join(',')});t=(z+30.)/16.4*12.;int i=int(clamp(floor(t),0.,11.));float f=t-float(i);my=mix(P[i],P[i+1],f);if(i>0&&i<11){float a=P[i]-P[i-1],b=P[i+1]-P[i],c0=P[i+2]-P[i+1];float m0=(a+b)*.5,m1=(b+c0)*.5,f2=f*f,f3=f2*f;my=(2.*f3-3.*f2+1.)*P[i]+(f3-2.*f2+f)*m0+(3.*f2-2.*f3)*P[i+1]+(f3-f2)*m1;}`;})()}}
    float d=L.y-my,on=smoothstep(-13.3,-14.2,L.z),py=max(fwidth(L.y),1e-4),gap=cov(abs(d+.02)-.055*on,py)*on;float br=cov(abs(d-.22)-.15,py)*on,b2=cov(abs(d+.24)-.13,py)*on;br=max(br,b2);
    al=mix(al,mix(BR,BRD,.30+.45*g),br);mt=mix(mt,1.,br);ro=mix(ro,.22+.15*g,br);if(br>.5){float e=d>0.?d-.22:d+.24;bp=vec2(0.,0.)+(g1+g2)*.6;vec3 r=riv(vec2(L.z,e+.14),vec2(.28,.28),.042,px);bp+=r.xy*vec2(1.,-side)*.9;al*=1.+.3*r.z;}
    al*=1.-.65*(ln(abs(d-.22)-.15,.010,py)+ln(abs(d+.24)-.13,.010,py))*on;al=mix(al,vec3(.012),gap);mt*=1.-gap;ao*=1.-.7*gap;
    // stains below the mouth, the port holes and the eye
    float st=on*smoothstep(-.35,-.5,d)*exp((d+.4)*.55)*smoothstep(.45,.75,n2(vec2(L.z*5.,d*.35)));al=mix(al,vc*.8,st*.55);mt*=1.-.5*st;}
   {float z0=(L.z+6.2)/1.90,i=clamp(floor(z0+.5),0.,8.),e=L.z+6.2-i*1.90,m=w-G*(1.12+.018*i)/3.1416;float s=smoothstep(.34,.05,abs(e+.05*m))*smoothstep(.25,.55,m)*exp(-max(m,0.)*.75)*smoothstep(.25,.7,n2(vec2(e*17.+i*7.,m*.8)));al=mix(al,vc,s*.70);mt*=1.-.65*s;ro=mix(ro,.7,s*.6);ao*=1.-.40*smoothstep(.75,.45,length(vec2(e,m)));}
   {vec2 e=vec2(L.z-(${WHALE.EYE.z.toFixed(2)}),L.y-(${WHALE.EY.p[1].toFixed(3)}));float r=length(e);ao*=1.-.50*smoothstep(2.3,1.45,r);float s=smoothstep(1.35,.4,abs(e.x-.15*e.y))*smoothstep(-1.4,-1.9,e.y)*exp((e.y+1.6)*.45)*smoothstep(.40,.72,n2(vec2(e.x*4.6,e.y*.4)));al=mix(al,vc,s*.65);mt*=1.-.6*s;}
  // soot and lime behind the blow hole
   {float s=smoothstep(1.4,.1,abs(vU.x)-.05*(L.z+17.))*smoothstep(-17.2,-16.2,L.z)*exp(-max(L.z+16.,0.)*.16)*smoothstep(.30,.62,fbm2(vec2(vU.x*5.,L.z*.7),3));al=mix(al,vec3(.58,.60,.56),s*.42);mt*=1.-.6*s;ro=mix(ro,.7,s);}
  }
 }else if(kd==5){// brass: turned rings, worn bright on the edges, brown in the corners
  float g=fbm2(L.zy*1.9+L.x,4),f=n2(L.zy*23.+L.x*17.);al=mix(BR,BRD,clamp(.10+.95*smoothstep(.40,.72,g)+.25*(f-.5),0.,1.));ro=.17+.22*g;float v=smoothstep(.60,.78,fbm2(L.zy*3.1+L.x*2.+9.,4))*(1.-smoothstep(.1,.7,n.y)*.0);al=mix(al,VERL*.8,v*.55);mt=1.-.55*v;ro=mix(ro,.7,v*.6);bp+=n2d(L.zy*7.+L.x).yz*.02;ao=vC;
 }else if(kd==6){al=vec3(.62,.63,.65);ro=.14;mt=1.;al*=1.-.4*smoothstep(.5,.8,n2(vec2(vU.x*9.,L.z*30.)));
 }else if(kd==9){al=vec3(.42,.32,.20)*(.75+.5*step(.5,fract(vU.y*9.+vU.x*8.)));mt=0.;ro=.85;
 }else if(kd==10){// the iris behind the glass: blades of brass round a glowing opening
  vec2 q=vec2(vU.x,vU.y);float r=mix(.98,.30,clamp((.02-vU.y)/.12,0.,1.)),a=vU.x/max(r,.05);float R=length(vec2(0.,r));float s=a+r*2.4,e=abs(fract(s*9./6.28318)-.5)*2.;al=mix(BRD*.8,BR,smoothstep(.0,.8,e))*(.35+.65*smoothstep(.98,.6,r));ro=.26;al*=1.-.7*smoothstep(.10,.0,e);ao=.35+.4*smoothstep(1.,.5,r);em=vec3(1.,.52,.16)*(.05+1.15*smoothstep(.62,.30,r)*uLamp);
 }else if(kd==4){clr=1.;al=vec3(.02);mt=0.;ro=.03;
  // the lamp behind the bulging glass: seen through it a pupil of light with rays of brass, and dark round it
  vec3 t=normalize(${`vec3(side*0.+sign(L.x)*${WHALE.EY.t[0].toFixed(4)},${WHALE.EY.t[1].toFixed(4)},${WHALE.EY.t[2].toFixed(4)})`}),N0=normalize(vec3(sign(L.x)*${WHALE.EY.n[0].toFixed(4)},${WHALE.EY.n[1].toFixed(4)},${WHALE.EY.n[2].toFixed(4)})),b=cross(N0,t);vec3 C=vec3(sign(L.x)*${WHALE.EY.p[0].toFixed(4)},${WHALE.EY.p[1].toFixed(4)},${WHALE.EY.p[2].toFixed(4)});
  // eye ray in the axes of the body at rest: the frame T, B, n belongs to the bent one, the glass is small enough for one turn
  vec3 vv=vec3(dot(vw,T),dot(vw,B),dot(vw,n));vec3 nl=normalize(L-C-N0*(-.55)),tl=normalize(t-nl*dot(t,nl)),bl=cross(nl,tl);vec3 V_=-(tl*vv.x+bl*vv.y+nl*vv.z);vec3 rf=refract(V_,nl,.72);if(dot(rf,rf)<.1)rf=V_;vec3 p=L-C;float k=(dot(p,N0)+.02)/max(-dot(rf,N0),.12);p+=rf*k;vec2 q=vec2(dot(p,t),dot(p,b));float r=length(q),a=atan(q.y,q.x);
  float bl9=abs(fract((a+r*1.7)*11./6.28318)-.5)*2.;vec3 ir=mix(BRD*.35,BR*.85,smoothstep(.05,.95,bl9))*(.35+.65*smoothstep(1.,.4,r));ir*=1.-.8*smoothstep(.12,.0,bl9);ir*=(uHor*.10+uSunC*.018);
  float o=.36;ir+=vec3(1.,.42,.10)*uLamp*.34*exp(-max(r-o,0.)*7.);vec3 core=vec3(1.,.52,.15)*uLamp*(.95+1.9*exp(-r*r*26.));core*=1.-.35*smoothstep(.02,.0,abs(abs(q.x)-.12)-.008)*step(r,o);em=mix(core,ir,smoothstep(o-.02,o+.02,r))*smoothstep(1.06,.90,r);
 }else if(kd==8){clr=1.;al=vec3(.03,.026,.02);mt=0.;ro=.05;em=vec3(1.,.50,.15)*uLamp*.22*(.2+1.1*nv0*nv0);em*=.75+.5*n2(vU.xy*9.+L.z);
 }
 if(kd==10&&!fr||kd==9)n*=fr?1.:-1.;
 // ---- light
 float fade=smoothstep(.55,.06,px);vec3 N=normalize(n-(T*bp.x+B*bp.y)*fade);if(dot(N,vw)<.02)N=normalize(N+vw*(.02-dot(N,vw)));
 // roughness takes over what the picture can no longer show of the bumps, so nothing glitters from afar
 vec3 dn=fwidth(N);ro=clamp(sqrt(ro*ro+min(dot(dn,dn)*.30,.20)+(1.-fade)*.02),.05,1.);ro=mix(ro,ro*.55,uWet*(1.-mt*.3));
 vec3 S=uSun;float sun=uShd;
 // the body and its own fins stand in the sun's way: in its own axes, simply
 {vec3 s=normalize(transpose(mat3(uM))*S),P=vB;if(kd==0||kd>3){for(int i=0;i<2;i++){float g=i==0?1.:-1.;vec3 a=vec3(g*5.35,-3.25,-9.2),d=normalize(vec3(g*cos(uFr.x),sin(uFr.x),.35)),nn=normalize(cross(d,vec3(0.,0.,1.)));float q=dot(a+d*7.-P,nn)/dot(s,nn);if(q>.3){vec3 h=P+s*q-a;float u=dot(h,d),v=h.z-u*.35;float r=.25+q*.02;sun*=1.-.95*smoothstep(-r,r,u-.8)*smoothstep(r,-r,u-14.2)*smoothstep(-r,r,v+1.5)*smoothstep(r,-r,v-1.9+u*.09);}}}
  if(kd==1||kd==2||kd==6||kd==5&&vU.w>.5&&vU.w<2.5){vec3 q=P/vec3(6.4,6.8,30.),d=s/vec3(6.4,6.8,30.);float b=dot(q,d),c=dot(q,q)-1.,e=dot(d,d),h=b*b-e*c;sun*=1.-smoothstep(-.02*e,.06*e,h)*step(b,0.);}}
 float nl=max(dot(N,S),0.)*sun*smoothstep(-.05,.10,dot(n,S)),nv=max(dot(N,vw),.02),up=N.y*.5+.5;
 vec3 amb=mix(mix(uGnd,uHor,smoothstep(0.,.55,up)),uSky,smoothstep(.45,1.,up)*.8);
 vec3 c=al*(1.-mt)*(uSunC*nl*.32+amb*.80*ao);
 F0=mix(vec3(.04),al,mt);vec3 F=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);
 vec3 R=reflect(-vw,N);vec3 rf=mir(R,ro);float so=mix(1.,smoothstep(-.35,.15,dot(R,n)),.8);c+=rf*F*ao*so*(clr>.5?.9:1.);
 // two lobes: a sharp one from the polish, a wide one from the hammered skin; copper is never a mirror
 vec3 H=normalize(S+vw);float nh=max(dot(N,H),0.),a=max(ro*ro,.012),d1=nh*nh*(a*a-1.)+1.,g1=a*a/(3.1416*d1*d1),a2=min(a*3.2+.10,1.),d2=nh*nh*(a2*a2-1.)+1.,g2=a2*a2/(3.1416*d2*d2);float vis=.25/max(mix(nl,1.,a)*mix(nv,1.,a),.05);
 c+=uSunC*F*nl*vis*(min(g1,40.)*.55+g2*.75)*1.0;
 c+=em;
 float fg=1.-exp(-D*uFogK);c=mix(c,uFog,fg);
 float mx=max(c.r,max(c.g,c.b));c*=min(1.,14./max(mx,1e-3));
 oC=vec4(c,1.);oV=vec4(velOf(vW,vS),D,1.);}`;
 let S=null;const init=()=>S||(S={mesh:WHALE.build(),p:new Prog('whale',FS,VS)});
 // u: everything of the camera and the light; m, pm: place now and half a picture ago; P, Q: pose now and then
 return{VS,FS,init,draw(u,m,pm,P,Q){const s=init();s.p.use({...u,uM:m,uPM:pm,uSw:P.sw,uFl:P.fl,uFr:P.fr,uLid:P.lid,uSwP:Q.sw,uFlP:Q.fl,uFrP:Q.fr,uLidP:Q.lid,uPlN:WHALE.PLN,uLamp:u.uLamp??1,uWet:u.uWet??0,uShd:u.uShd??1});s.mesh.draw();}};})();
