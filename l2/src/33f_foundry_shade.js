// S3: the one shader for everything solid and for the glowing metal. Places and light in hall metres; the material is the number per vertex (FM, 33a).
const VS_F3=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aU;layout(location=3)in vec2 aM;layout(location=4)in vec4 aI;
invariant gl_Position;uniform mat4 uVP,uPVP,uMo,uPMo;out vec3 vP,vN;out vec4 vU,vC,vPC;flat out float vM;out float vQ;
void main(){vec4 p=uMo*vec4(aP,1.),q=uPMo*vec4(aP,1.);vec3 s=vec3(aI.w,1.,1.);p.xyz=p.xyz*s+aI.xyz;q.xyz=q.xyz*s+aI.xyz;vP=p.xyz;vN=normalize(mat3(uMo)*aN)*s;vU=aU;vM=aM.x;vQ=aM.y;vC=uVP*vec4(p.xyz,1.);vPC=uPVP*vec4(q.xyz,1.);gl_Position=vC;}`;
const FS_F3=G_F3+`in vec3 vP,vN;in vec4 vU,vC,vPC;flat in float vM;in float vQ;uniform sampler3D uNoise;uniform vec3 uEye;uniform float uT;uniform vec4 uL[8];uniform vec3 uLC[8];layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;
vec4 nz(vec3 p){return texture(uNoise,p);}
float n1(vec3 p){return texture(uNoise,p).b;}
float hh(vec2 p){p=fract(p*vec2(.1031,.1030)+.013);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.1416*d*d);}
// flowing metal: u along, v across -1..1, w half width, sp speed. A dull skin that tears open into bright cracks, rafts of crust that drift with it, crust at the banks that hardly moves
vec3 melt(vec2 u,float v,float w,float sp,float heat){float t=uT*sp;vec2 c=vec2(u.x,v*w*.5),f=vec2(c.x-t,c.y);float wa=n1(vec3(f*.045,.2+uT*.01))-.5,wb=n1(vec3(f.yx*.06+.3,uT*.012))-.5;vec2 k=f*.115+vec2(wb*.16,wa*.22);
 vec4 A=nz(vec3(k.x*.62,k.y,.13+uT*.008)),B=nz(vec3(k*2.3+.31,.4-uT*.010)),C=nz(vec3(k*5.7+.17,.7));
 float cell=A.r*.62+B.r*.38,open_=smoothstep(.60,.36,cell+.10*(C.b-.5)),fold=1.-smoothstep(.015,.075,abs(A.b*.6+B.b*.4-.5+.10*(C.g-.5)));
 float av=abs(v+.30*wa),core=1.-smoothstep(.12,.78,av);float h=heat*(.44+.30*open_*core+.14*core)+.17*fold*(.25+.75*open_)*(.4+.6*core)-.10*C.r*(1.-open_);
 // rafts of crust, long the way it flows, thicker towards the banks
 float raft=smoothstep(.50,.555,n1(vec3(f*vec2(.022,.085),.9))*.66+.34*B.b+.15*smoothstep(.25,.85,av));h=mix(h,.15+.10*C.b+.40*fold,raft*.95);
 float e=abs(v)+.42*(n1(vec3(c.x*.10-t*.012,sign(v)*.3+.4,.7))-.5),cr=smoothstep(.56,.74,e);vec4 K=nz(vec3((c.x-t*.05)*.20,c.y*.20,.11));h=mix(h,.08+.42*(1.-smoothstep(.015,.085,abs(K.r-.50+.1*(C.b-.5)))),cr);return hot(h)*.8;}
// rivets along the edges of a panel p of size S: height field -> bend of the normal (x,y), shade
vec3 rivets(vec2 p,vec2 S,float gap,float r,float px){vec3 o=vec3(0.,0.,1.);float k=smoothstep(r*1.6,r*.45,px);if(k<=0.||min(S.x,S.y)<.16)return o;vec2 e=min(p,S-p);float d0=min(gap*.36,min(S.x,S.y)*.22);
 for(int i=0;i<2;i++){float L=i==0?S.x:S.y,a=i==0?p.x:p.y,b=i==0?e.y:e.x;if(L<gap*1.6||(i==0?S.y:S.x)<.2)continue;float m=max(1.,floor((L-2.*d0)/gap+.5)),g=(L-2.*d0)/m,q=(clamp(floor((a-d0)/g+.5),0.,m))*g+d0;vec2 c=vec2(a-q,b-d0);float l=length(c)/r;if(l<1.){float s=(i==0?(p.y>S.y*.5?-1.:1.):(p.x>S.x*.5?-1.:1.));vec2 n=c/r;n=i==0?vec2(n.x,n.y*s):vec2(n.y*s,n.x);o.xy=n*k*1.1;o.z=1.;}else o.z=min(o.z,1.-.55*k*smoothstep(1.7,1.,l));}return o;}
uniform vec2 uJet;uniform float uK;
// very bright light is held back a little, or the edges of glowing things would show steps; uK: the picture's exposure is taken out, the hall was tuned at 1
vec4 fin(vec3 c){float k=max(c.r,max(c.g,c.b));return vec4(c*uK/(1.+max(k-3.,0.)*.16),1.);}
void main(){int m=int(vM+.5);vec3 e0=uEye-vP;float d=length(e0);vec3 v=e0/d,n=normalize(vN);if(dot(n,v)<0.)n=-n;vec3 g=n;vec2 p=vU.xy,S=vU.zw;float px=max(length(fwidth(vP)),1e-4)*.7;
 vec2 V2=vPC.w<.05?vec2(0.):clamp((vC.xy/vC.w-vPC.xy/vPC.w)*.5,-1.,1.);oV=vec4(V2,d,1.);
 // tangent of the panel's first direction
 vec3 dx=dFdx(vP),dy=dFdy(vP);vec2 ux=dFdx(p),uy=dFdy(p);float D2=ux.x*uy.y-uy.x*ux.y;vec3 T=normalize(abs(D2)>1e-12?(dx*uy.y-dy*ux.y)/D2:vec3(1.,0.,0.)+1e-4),B=normalize(cross(g,T));{vec3 b0=abs(D2)>1e-12?(dy*ux.x-dx*uy.x)/D2:B;if(dot(B,b0)<0.)B=-B;}
 vec4 N1=nz(vP*.11),N2=nz(vP*.47+.3),N3=nz(vP*1.9+.7);float q=vQ;vec3 em=vec3(0.),al;float ro=.6,me=0.,ao=1.,wet=0.;
 float ed=min(min(p.x,S.x-p.x),min(p.y,S.y-p.y)),wear=smoothstep(.028,.004,ed+.035*(N3.b-.5)+.02*(N2.b-.5))*smoothstep(.05,.012,px);
 float streak=nz(vec3(vP.x*.55+vP.z*.55,vP.y*.06,vP.z*.4)).b;
 if(m==15||m==19||m==20){if(m==15){em=melt(p,p.y,S.y>1.5?4.2:.9,1.6,q);}else if(m==19){if(S.x>999.){float rg=.35*(nz(vec3(p.x*.2,p.y*.2,uT)).b-.5);if(p.x+rg<uJet.x||p.x+rg>uJet.y)discard;float t=uT*7.;vec4 A=nz(vec3((p.x-t)*.10,p.y*.11,.2)),C=nz(vec3((p.x-t*.93)*.23,p.y*.3,.6));em=hot(q*(.86+.14*smoothstep(.35,.7,A.b))-.18*smoothstep(.62,.8,C.r));em*=.75+.5*pow(max(dot(g,v),0.),.7);}else{vec4 A=nz(vec3(p*.12,.3+uT*.03)),C=nz(vec3(p*.31+uT*.02,.1));em=hot(q-.18*smoothstep(.5,.75,A.r)-.12*smoothstep(.45,.6,C.b));}}
  else{vec4 A=nz(vec3((vP.xy+vP.yx)*.5,vP.z*.16+uT*.55).zxy*vec3(1.,.9,.9));float sc=smoothstep(.56,.72,A.b*.6+A.r*.4);em=hot(q-.30*sc-.10*(1.-abs(g.y)));}
  oC=fin(em);return;}
 if(m==8){vec4 A=nz(vP*vec3(.9,.9,.9)+q);float sc=smoothstep(.42,.70,A.b*.55+N3.r*.45),h=q*(1.-.42*sc)-.16*pow(1.-abs(dot(g,v)),2.)-.08*(1.-smoothstep(0.,.1,ed))*step(S.x,30.);em=hot(max(h,0.))*step(.02,h)*.8;al=vec3(.055,.05,.05)+.04*N2.b;ro=.85;n=normalize(n+(N3.xyz-.5)*.35);}
 else if(m==4){ // panes: old glass in small lights, sooty, some broken or boarded
  vec2 c=vec2(S.x<9.?.957:1.,1.06),id=floor(p/c);float r=hh(id+floor(vP.xz*.09)*7.),r2=hh(id*1.7+3.+floor(vP.zy*.11));float soot=smoothstep(.75,.15,N1.b)*.5+.35*smoothstep(.5,.8,N2.b)+.25*(1.-smoothstep(0.,.25,min(min(fract(p.x/c.x),1.-fract(p.x/c.x))*c.x,min(fract(p.y/c.y),1.-fract(p.y/c.y))*c.y)));
  float sky=smoothstep(0.,24.,vP.y);vec3 b=mix(vec3(.13,.23,.46),vec3(.10,.25,.66),sky)*(1.15+.5*(r-.5));b*=1.-.75*clamp(soot,0.,1.);b*=.8+.4*nz(vec3(p*.05,.4)).b;if(r2>.955)b=vec3(.20,.42,.95)*1.5;if(r2<.04){oC=vec4(vec3(.012,.012,.013),1.);return;}
  em=b*1.15;al=vec3(.02);ro=.16+.3*soot;n=normalize(n+vec3(N2.b-.5,N2.r-.5,N3.b-.5)*.05);}
 else if(m==17){em=vec3(9.,4.4,1.25)*(.6+.4*pow(max(dot(g,v),0.),.5));al=vec3(.2);}
 else if(m==3||m==14){float st=m==14?1.:0.;vec2 z=m==14?vec2(1.1,.55):vec2(.27,.09);vec2 b=p/z;b.x+=.5*mod(floor(b.y),2.);vec2 id=floor(b),f=fract(b);float r=hh(id),r3=hh(id+91.),k=smoothstep(z.y*1.1,z.y*.22,px);vec2 e=min(f,1.-f)*z;float jo=smoothstep(.004,.016+st*.01,min(e.x,e.y));
  al=st>.5?mix(vec3(.17,.16,.15),vec3(.27,.25,.22),r):mix(vec3(.16,.070,.045),vec3(.30,.135,.085),r);if(st<.5&&r3>.90)al*=.45;if(st<.5)al=mix(al,vec3(.22,.115,.08),1.-k*.8);al=mix(al,vec3(.20,.18,.16),(1.-jo)*k*.8);al*=.72+.56*N2.b;
  float so=smoothstep(.35,.75,streak*.7+N1.b*.5-.012*vP.y);al*=mix(1.,.38,so);n=normalize(n+k*(T*((1.-smoothstep(0.,.02,e.x))*sign(f.x-.5))+B*((1.-smoothstep(0.,.02,e.y))*sign(f.y-.5)))*.6+(N3.xyz-.5)*.30*k);ro=.86;ao=mix(1.,.6+.4*jo,k);}
 else if(m==5){vec4 a=nz(vP*.23+.1),b=nz(vP*.9),c=nz(vP*3.7);float h=a.b*.15+b.b*.40+c.b*.45;al=mix(vec3(.10,.075,.055),vec3(.24,.18,.13),smoothstep(.3,.7,h));al*=.85+.3*N1.b;float foot=smoothstep(.06,.02,abs(fract(vP.x*.9+.4*N1.b)-.5))*.5;al*=1.-.35*foot;float peb=smoothstep(.70,.80,c.r)*smoothstep(.06,.015,px);al=mix(al,vec3(.06,.055,.055),peb);n=normalize(n+(a.xyz-.5)*.35+(b.xyz-.5)*.75+(c.xyz-.5)*.6*smoothstep(.08,.02,px));ro=.95;ao=.55+.6*smoothstep(.25,.6,h);}
 else if(m==6){vec2 w=vP.xz;vec2 b=w/1.5,id=floor(b),f=fract(b);float r=hh(id);vec2 e=min(f,1.-f)*1.5;float jo=smoothstep(.004,.018,min(e.x,e.y));vec2 dd=mat2(.7071,.7071,-.7071,.7071)*w/.055;vec2 di=floor(dd),df=fract(dd)-.5;float al2=mod(di.x+di.y,2.)<.5?1.:0.;vec2 s=al2>.5?df:df.yx;float bar=smoothstep(.5,.3,length(s*vec2(1.05,2.6)))*smoothstep(.04,.012,px);
  al=mix(vec3(.060,.058,.062),vec3(.11,.095,.085),N2.b)*(.75+.5*r);float du=smoothstep(.45,.75,N1.b*.6+N2.b*.4);al=mix(al,vec3(.17,.135,.105),du*.55);ro=mix(.34,.78,du)+.15*(N3.b-.5);me=.55*(1.-du);wet=smoothstep(.60,.70,nz(vec3(w*.06,.8)).b*.7+N2.b*.3);ro=mix(ro,.12,wet);al*=1.-.5*wet;n=normalize(n+(bar*vec3(df.x,0.,df.y)*1.2+(N3.xyz-.5)*.12)*(1.-.8*wet)+vec3((r-.5)*.03,0.,(hh(id+5.)-.5)*.03));ao=.6+.4*jo;}
 else if(m==11){al=mix(vec3(.20,.12,.08),vec3(.34,.22,.14),N2.b);ro=.9;n=normalize(n+(N3.xyz-.5)*.5);float h=.34*q*(.6+.8*N2.r)-.10*smoothstep(.4,.7,N3.b);em=hot(max(h,0.))*.8*step(.5,q);}
 else if(m==12){al=vec3(.045,.043,.045)*(.7+.6*N3.b);ro=.55;me=.6;}
 else if(m==10){float c=p.x*TAU_/.16,k=smoothstep(.10,.025,px);n=normalize(n+T*cos(c)*.55*k);al=mix(vec3(.10,.105,.12),vec3(.15,.095,.07),smoothstep(.5,.7,streak*.6+N1.b*.5));al*=.7+.5*N2.b;ro=.9;me=.1;}
 else{ // iron in its coats, steel, brass, copper
  vec3 base;float dirt=smoothstep(.35,.72,streak*.45+N1.b*.35+N2.b*.25);
  if(m==1){base=vec3(.050,.054,.062);ro=.46;me=.35;}else if(m==2){base=mix(vec3(.17,.075,.040),vec3(.085,.052,.042),N2.b*1.2);ro=.86;me=.1;}else if(m==16){base=mix(vec3(.034,.062,.072),vec3(.044,.078,.086),q);ro=.36;me=.1;}
  else if(m==7){base=vec3(.56,.55,.53);ro=.24;me=1.;}else if(m==9){base=vec3(.80,.54,.21);ro=.27;me=1.;}else if(m==18){base=mix(vec3(.78,.36,.22),vec3(.20,.36,.30),smoothstep(.55,.72,N1.b*.5+N2.b*.5)*.8);ro=.34;me=mix(1.,.2,smoothstep(.55,.72,N1.b*.5+N2.b*.5));}else if(m==21){base=vec3(.74,.66,.50);ro=.22;me=0.;em=vec3(.40,.27,.12);}else base=vec3(.1);
  vec3 rust=mix(vec3(.20,.085,.040),vec3(.10,.055,.040),N3.b);float ru=(m==1?.75:m==16?.45:.18)*smoothstep(.52,.70,N2.b*.55+streak*.5+.12*(N3.b-.5));if(m==21)ru=0.;base=mix(base,rust,ru);ro=mix(ro,.88,ru);me*=1.-ru;
  float w=wear*(m==1||m==16?1.:.4);base=mix(base,vec3(.46,.42,.38),w*.8);me=mix(me,1.,w*.8);ro=mix(ro,.30,w*.8);
  float du=clamp(g.y,0.,1.)*.6+.30*dirt;al=mix(base,vec3(.075,.062,.052),du*(m==7||m==9?.35:.62));ro=mix(ro,.9,du*.5);me*=1.-.6*du;
  vec3 rv=m==7||m==9?vec3(0.,0.,1.):rivets(p,S,S.x>9.||S.y>9.?.30:.24,S.x>3.||S.y>3.?.034:.024,px);n=normalize(n+T*rv.x+B*rv.y+(N3.xyz-.5)*(m==7||m==9?.04:.10)*smoothstep(.05,.01,px));ao=rv.z;}
 // ---- light: everything from the grid, near darkness from a short cone, moving fires by hand ----
 Lt L=lt(vP+g*1.05);float oc=1.;{vec4 a=cone(vP+g*.5,g,1.1,.55,3.2);oc=mix(1.-.78*a.a,1.,.15);}
 vec3 E=irr(L,n)*mix(oc,1.,.25)*ao,R=reflect(-v,n);float nv=max(dot(n,v),.03);vec3 F0=mix(vec3(.04),al,me),df=al*(1.-me);float fr=pow(1.-nv,5.);vec3 F=F0+(max(vec3(1.-ro),F0)-F0)*fr;
 vec4 rc=cone(vP+g*1.1,R,max(ro*1.1,.10),.4+ro,70.);vec3 sp=mix(irr(L,R),rc.rgb,smoothstep(.95,.35,ro)*min(rc.a*1.02,1.));
 vec3 col=df*E+sp*F*mix(oc,1.,.4)*ao;
 for(int i=0;i<8;i++){if(uLC[i].r<=0.)continue;vec3 l=uL[i].xyz-vP;float l2=dot(l,l),r=uL[i].w;l/=sqrt(l2);float at=1./(l2+r*r),nl=clamp((dot(n,l)+.25)/1.25,0.,1.);vec3 h=normalize(l+v);float a=clamp(ro*ro+r/(2.*sqrt(l2)),.02,1.);col+=uLC[i]*at*(df*nl+F0*ggx(max(dot(n,h),0.),a)*.25*nl/max(.15,nv))*oc;}
 col+=em;oC=fin(col);}`.replaceAll('TAU_','6.2832');
