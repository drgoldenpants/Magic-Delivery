// ---------- S4 the great engine: materials, light, sun beams ----------
// Everything in the engine's own frame (34a). Sun with a shadow map of the whole house; beams = the same shadow map asked along every ray, so each wheel, spoke and tooth cuts its own dark lane;
// metal mirrors the house: a ray from the point meets walls, windows and lamps of a simple box model (room()).
// Two lights: the sun itself, low and red-gold, from where the day has it (L2.light); and the same sun thrown down steeply by the sun catchers, brass mirrors on the roofs turned by clockwork (they swing into place while the sun rises).
const ENL={
 // sun and thrown sun at picture n in the engine's own frame. l: L2.light(n). The eye is used to the dark hall: colour and direction are the day's, the strength is the hall's own
 at(n,l){const W=ENG.W,d=M.dir(M.invRigid(W),l.sun),m=max(...l.sunC,1e-4),up=sstep(ENG.RISE,ENG.RISE+170,n),hue=V.mul(l.sunC,1/m),w=sstep(ENG.RISE+10,ENG.RISE+190,n),g=1-Math.pow(1-clamp((n-ENG.RISE-10)/200),3),a=(1-g)*.30+sin(n*.004)*.03;
  const t=[.80*cos(a)+.55*sin(a),.44+.20*(1-g),-.55*cos(a)+.80*sin(a)];
  return{uSun:V.norm([d[0],max(d[1],.012),d[2]]),uSunC:V.mul(V.mix(hue,[1,.50,.19],.5),13*up),uSun2:V.norm(t),uSunC2:V.mul([12,7.2,3.1],w),uHr:V.mul(l.hor,1.15),uSk:V.mul(l.sky,.85),uDay:mix(.72,1.05,up),uSunD:V.mul(l.sunC,1.4),
   // how strongly each is seen in the air: in the nave the level sun makes the star behind the great wheel; in the tower, where she looks towards it all the time, it must not drown the deep green
   uAirS:[mix(1.1,.30,sstep(2262,2325,n)),mix(.85,1.45,sstep(2262,2325,n))]};}};
const G_ENROOM=`
uniform sampler3D uNoise;uniform vec3 uSun,uSunC,uSun2,uSunC2,uHr,uSk;uniform float uT,uDay;
vec4 nz(vec3 p){return texture(uNoise,p);}
// sky as seen from inside: the colours of the hour, gold round the sun
vec3 skyC(vec3 d){float s=max(dot(d,uSun),0.),u=clamp(d.y,0.,1.);vec3 c=mix(uHr,uSk,smoothstep(-.02,.60,u));c*=mix(.62,1.15,smoothstep(-1.,1.,dot(normalize(d.xz+1e-4),normalize(uSun.xz))));return c+uSunC*(.10*pow(s,9.)+.40*pow(s,80.));}
float lan(vec2 p,float w,float a,float y0,float y1,float y2,float s){float x=abs(mod(p.x,w)-w*.5),t=clamp((p.y-y1)/(y2-y1),0.,1.),k=a*sqrt(max(0.,1.-t*t));return smoothstep(k+s,k-s,x)*smoothstep(y0-s,y0+s,p.y)*smoothstep(y2+s,y2-s,p.y);}
vec3 room(vec3 p,vec3 d,float r){vec3 lo,hi;bool nv=p.z>46.;if(nv){lo=vec3(-42.,0.,46.);hi=vec3(42.,70.,214.);}else{lo=vec3(-46.,0.,-46.);hi=vec3(46.,172.,46.);}
 vec3 q=(mix(lo,hi,step(0.,d))-p)/(d+sign(d)*1e-4);float t=max(0.,min(q.x,min(q.y,q.z)));vec3 h=p+d*t;float s=.6+r*13.,L=smoothstep(-20.,90.,h.y);vec3 c=mix(vec3(.030,.030,.024),vec3(.062,.082,.070),L);
 float hz=.3+.7*max(0.,dot(normalize(d.xz+1e-4),normalize(uSun.xz)));
 if(t==q.y){c=d.y>0.?vec3(.05,.075,.075)+(nv?.5*smoothstep(8.+s,8.-s,abs(h.x)):.35*smoothstep(26.,10.,length(h.xz)))*vec3(.6,.8,.8):vec3(.035,.028,.018)+vec3(.30,.15,.05)*smoothstep(.55,.9,nz(h*.021).b+.12);}
 else{float w;if(nv){if(t==q.x)w=lan(vec2(h.z-51.75,h.y),12.5,4.,30.,48.,56.,s);else w=0.;c+=t==q.z?(d.z<0.?vec3(.20,.19,.13)*L:vec3(.36,.18,.07)*smoothstep(30.+s,20.-s,abs(h.x))*smoothstep(62.,20.,h.y)):vec3(0.);}
  else{vec2 u=t==q.x?h.zy:h.xy;u.x+=46.;w=lan(u,23.,4.5,50.,72.,84.,s)+lan(u,23.,4.5,90.,114.,126.,s)+lan(u,23.,4.5,134.,152.,164.,s);if(t==q.z){if(d.z>0.)w*=.3;else w+=lan(u,23.,7.6,7.,27.,42.,s);}}
  c+=w*skyC(d)*mix(.8,.6,r);}
 // machines stand between: a broken, darker mirror image, clearer on smooth metal
 float k=nz(h*vec3(.016,.012,.016)+.2).b*.6+nz(h*.05+.7).b*.4;c*=mix(.25+1.5*smoothstep(.36,.66,k),1.,.25+.5*r);return c;}
vec3 amb(vec3 p,vec3 n){float hi=smoothstep(0.,120.,p.y),S=max(0.,dot(n,normalize(vec3(.70,.35,-.45))));vec3 c=mix(vec3(.045,.058,.052),vec3(.095,.125,.115),n.y*.5+.5)*mix(.8,1.25,hi);c*=uDay;c+=vec3(.26,.20,.115)*S*S*mix(.6,1.2,hi)*uSunC2.r/13.;c+=vec3(.075,.046,.020)*max(0.,-n.y)*(1.-hi*.5);return c;}
`;
const G_ENSH=`uniform sampler2DShadow uSh,uSh2;uniform mat4 uSM,uSM2;
float shA(sampler2DShadow t,mat4 m,vec3 p,float b){vec3 s=(m*vec4(p,1.)).xyz*.5+.5;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 0.;return texture(t,vec3(s.xy,s.z+b));}`;
const VS_EN=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aA;uniform mat4 uVP,uPVP,uM,uPM;uniform float uPz;/* a pixel, in metres, at 1 m */out vec3 vP,vN,vR,vRN;out vec4 vC,vQ;flat out float vM,vW;out vec3 vA;invariant gl_Position;
void main(){vec4 w=uM*vec4(aP,1.);vN=mat3(uM)*aN;vec3 gr=vec3(0.);if(aA.w>252.5&&aA.w<253.5){gr=normalize(vN)*max(0.,.4*uPz*(uVP*w).w-.004*exp2(floor(aA.x/32.)-1.));w.xyz+=gr;}vP=w.xyz;vR=aP;vRN=aN;vM=mod(aA.x,32.);float w_=floor(aA.x/32.);vA=aA.yzw/255.;vW=w_>0.?.008*exp2(w_-1.):0.;if(vA.z>.985&&vA.z<.995){vA.z=.1;vW+=100.;}if(vA.z>.99&&vW>0.){vW=-vW;vA.z=.2;}vC=uVP*w;vQ=uPVP*(uPM*vec4(aP,1.)+vec4(gr,0.));gl_Position=vC;if(vW<0.&&-vW<.5*uPz*vC.w)gl_Position=vec4(2.,2.,2.,1.);}`;
// bolts and rivets under about a pixel go away, not all at the same distance (they are long dull by then)
const G_ENTINY=`flat in float vW;uniform float uPz;void tiny(){if(vW<0.&&-vW<uPz*vC.w*(.75+.5*fract(vA.y*7.3)))discard;}`;
const FS_ENZ=`in vec3 vP,vN,vR,vRN;in vec4 vC,vQ;flat in float vM;in vec3 vA;out vec4 o;`+G_ENTINY+`void main(){tiny();o=vec4(normalize(vN),vC.w);}`;
const FS_ENS=`in vec4 vC;in vec3 vA;`+G_ENTINY+`void main(){tiny();}`;
const FS_EN=G_NOISE+G_ENROOM+G_ENSH+`
in vec3 vP,vN,vR,vRN;in vec4 vC,vQ;flat in float vM,vW;in vec3 vA;uniform float uPz;layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;
uniform vec3 uEye;uniform vec4 uLp[20];uniform vec3 uLc[20];uniform int uNL;uniform sampler2D uAO;uniform vec2 uRes;uniform vec3 uSunD;/* the sun outside: as strong as the day has it */
float D(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.1416*d*d);}
float soft(sampler2DShadow t,mat4 M,vec3 S,vec3 p,vec3 n){vec3 q=p+n*.10;float r=0.,a=6.283*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec3 x=normalize(cross(S,vec3(0.,1.,0.))),y=cross(x,S);for(int i=0;i<6;i++){float t_=a+float(i)*2.4,k=.13*sqrt((float(i)+.5)/6.);r+=shA(t,M,q+x*cos(t_)*k+y*sin(t_)*k,-.0004);}return r/6.;}
void main(){int m=int(vM+.5);vec3 N=normalize(vN),V=normalize(uEye-vP),r=vR+vA.y*17.;float dist=vC.w,ao=vA.x,wear=vA.z;
 bool out_=vP.y>192.||(vP.z>46.5?(vP.z>213.5||abs(vP.x)>42.6||vP.y>78.2):(vP.z<-46.6||abs(vP.x)>46.6));/* outside of the house the sky is over it */
 {vec3 f=cross(dFdx(vP),dFdy(vP));if(dot(f,V)<0.)f=-f;if(dot(N,f)<0.)N=-N;}/* walls from behind, insides of rims: the normal belongs to the side one sees */
 vec4 a=nz(r*.11),b=nz(r*.63+.3),c=nz(r*3.1+.6);float near=smoothstep(40.,8.,dist),grime=smoothstep(.40,.66,a.b*.55+b.b*.45);
 vec3 al=vec3(.5),F0=vec3(.04),em=vec3(0.);float ro=.5,mt=0.,bk=.15;
 if(m==0){F0=mix(vec3(.80,.55,.22),vec3(.88,.66,.31),b.b);ro=mix(.24,.44,grime);{float pt=smoothstep(.42,.62,a.b*.6+a.r*.4);F0=mix(F0,F0*vec3(.42,.40,.36),pt*(1.-wear)*.8);ro+=.14*pt*(1.-wear);}F0*=mix(1.,.50,grime*(1.-wear));F0*=mix(.35,1.,smoothstep(.45,.95,ao+wear*.3));mt=1.;}
 else if(m==1){F0=mix(vec3(.27,.18,.10),vec3(.40,.27,.145),b.b);ro=mix(.36,.55,grime);mt=1.;F0=mix(F0,vec3(.72,.52,.26),wear*.8);}
 else if(m==2){F0=mix(vec3(.105,.105,.10),vec3(.17,.165,.155),b.b);ro=mix(.42,.62,grime);mt=1.;F0=mix(F0,vec3(.42,.40,.37),wear*.7);F0=mix(F0,vec3(.20,.095,.045),.55*smoothstep(.56,.74,a.b+.25*(c.b-.5)));}
 else if(m==3){F0=vec3(.60,.60,.58)*mix(1.,.6,grime);ro=mix(.17,.38,grime);mt=1.;bk=.04;}
 else if(m==4){al=mix(vec3(.018,.046,.031),vec3(.030,.064,.043),b.b);al=mix(al,vec3(.10,.085,.06),.30*smoothstep(.60,.78,c.b+.3*(a.b-.5)));ro=mix(.20,.42,grime);F0=vec3(.055);bk=.05;}
 else if(m==5){F0=mix(vec3(.92,.085,.030),vec3(1.,.15,.050),b.b);ro=.24+.10*grime;mt=1.;bk=.04;em=vec3(.115,.012,.003)*(.35+.65*ao)*(.7+.6*b.b)*uDay;/* the one red wheel: it must be found in the haze */}
 else if(m==6||m==7){// brick / stone on whatever way the wall looks
  vec3 q=abs(vRN);vec2 u=q.x>q.z&&q.x>.5?vR.zy:q.y>.7?vR.xz:vR.xy;vec2 s=m==6?vec2(.52,.17):vec2(1.9,.95);if(m==6)s*=2.;float row=floor(u.y/s.y);u.x+=mod(row,2.)*s.x*.5;vec2 f=vec2(fract(u.x/s.x),fract(u.y/s.y));vec2 id=vec2(floor(u.x/s.x),row);float h=h12(ivec2(id)+77),lod=smoothstep(60.,20.,dist),jt=min(min(f.x,1.-f.x)*s.x,min(f.y,1.-f.y)*s.y);
  al=m==6?mix(vec3(.105,.050,.030),vec3(.205,.098,.056),mix(.5,h,.4+.6*lod)):mix(vec3(.20,.18,.145),vec3(.30,.275,.22),mix(.5,h,lod));al=mix(al,m==6?vec3(.13,.115,.095):al*.45,lod*(1.-smoothstep(.012,.035,jt)));al*=.62+.76*a.b;al*=mix(1.,.42,grime);al=mix(al,vec3(.035,.055,.034),.45*smoothstep(.55,.72,a.r));ro=.85;bk=.35;}
 else if(m==17){// glazed brick, deep green
  vec3 q=abs(vRN);vec2 u=q.x>q.z&&q.x>.5?vR.zy:vR.xy;vec2 s=vec2(1.15,.40);float row=floor(u.y/s.y);u.x+=mod(row,2.)*s.x*.5;vec2 f=vec2(fract(u.x/s.x),fract(u.y/s.y));float h=h12(ivec2(vec2(floor(u.x/s.x),row))+77),lod=smoothstep(70.,22.,dist),jt=min(min(f.x,1.-f.x)*s.x,min(f.y,1.-f.y)*s.y),k=lod*(1.-smoothstep(.012,.045,jt));
  al=mix(vec3(.020,.050,.034),vec3(.048,.092,.058),mix(.5,h,.3+.7*lod));al*=.6+.8*a.b;al=mix(al,vec3(.10,.085,.055),smoothstep(.985,.99,h)*lod);al=mix(al,vec3(.05,.05,.04),k);al*=mix(1.,.55,grime);ro=mix(mix(.17,.40,grime),.9,k);F0=vec3(.055)*(1.-k);bk=.12;N=normalize(N+(h-.5)*.05*lod*vec3(1.,.7,-.8));}
 else if(m==8){vec3 q=vR*vec3(6.,.5,6.);float g=nz(q*.3+vA.y).b;al=mix(vec3(.050,.020,.010),vec3(.17,.070,.030),g)*(.7+.5*b.b);ro=.32;F0=vec3(.05);bk=.08;}
 else if(m==9){em=vec3(9.,4.9,1.75)*(.65+.5*max(0.,dot(N,V)));al=vec3(.5);}
 else if(m==10){vec2 gq=vec2(vR.x+vR.z,vR.y)/vec2(.60,.80),gf=abs(fract(gq)-.5);float g=mix(.5,h12(ivec2(floor(gq))+9),.55*smoothstep(90.,30.,dist)),ld=smoothstep(.035,.012,.5-max(gf.x,gf.y))*smoothstep(55.,18.,dist);vec3 d=-V;float s=max(0.,dot(d,uSun));vec3 k=skyC(normalize(d+(g-.5)*.10));float dirt=smoothstep(.34,.68,b.b*.5+a.b*.5),h2=fract(g*7.3);vec3 tn=h2>.93?vec3(.35,.80,.50):h2>.86?vec3(1.10,.62,.22):mix(vec3(.62,.80,.70),vec3(1.,.90,.70),g);em=k*tn*(.55+.45*g)*mix(1.,.25,dirt)*.50;em+=(uSunC*.022*max(0.,dot(uSun,-N))+uSunC2*.016*max(0.,dot(uSun2,-N)))*tn*(.3+1.3*dirt);if(out_)em=vec3(.30,.17,.07)*(.5+.8*g)+skyC(reflect(d,N))*.10;em*=1.-.85*ld;al=vec3(.02);ro=.15;}
 else if(m==11){al=vec3(.010,.008,.006);ro=.18;F0=vec3(.05);}
 else if(m==12){F0=mix(vec3(.72,.33,.19),vec3(.85,.45,.28),b.b);ro=mix(.24,.45,grime);mt=1.;float g=smoothstep(.56,.72,a.b*.7+c.b*.3);F0=mix(F0,vec3(.10,.17,.13),g*.6);}
 else if(m==18){F0=mix(vec3(.95,.68,.27),vec3(1.,.80,.40),b.b);ro=.22+.08*grime;mt=1.;bk=.03;em=vec3(.155,.066,.012)*(.35+.65*ao)*(.35+.65*max(0.,dot(N,V)))*uDay;/* the pendulum, kept bright */}
 else if(m==13){F0=mix(vec3(.90,.62,.23),vec3(1.,.76,.36),b.b);ro=.20+.14*grime;mt=1.;bk=.04;}
 else if(m==14){F0=vec3(.12,.12,.115);mt=1.;vec2 f=fract((mat2(.707,.707,-.707,.707)*vR.xz)*vec2(4.,8.))-.5;float k=smoothstep(.30,.20,length(f*vec2(.8,1.7)));k*=smoothstep(30.,8.,dist);F0+=.18*k;ro=mix(.45,.30,k);al=vec3(.0);F0*=mix(1.,.5,grime);}
 else if(m==15){al=vec3(.78,.74,.62);ro=.15;F0=vec3(.05);bk=.0;}
 else if(m==16&&vN.y>.5){vec2 q=vR.xz/vec2(.30,.20);float w=floor(q.y);q.x+=.5*mod(w,2.);vec2 i_=floor(q),f_=abs(fract(q)-.5);float lod=smoothstep(60.,14.,dist),h=h12(ivec2(i_)+77),j=smoothstep(.36,.49,max(f_.x,f_.y));al=mix(vec3(.085,.080,.078),vec3(.155,.142,.132),mix(.5,h,.3+.7*lod))*(.65+.7*a.b);al*=mix(1.,.45,j*lod);float wet=smoothstep(.54,.68,a.r*.6+c.b*.4);ro=mix(.72,.16,wet);al*=1.-.45*wet;F0=vec3(.04);bk=.12*(1.-wet);}
 else if(m==19){// floor of the halls: large iron plates in two colours, brass let in along the lane and across it at every bay, a pale bed of setts under the rails; worn smooth, so that the lamps and the sun in the great wheel draw streaks on it
  vec2 u=vP.xz;float px=max(uPz*dist/max(.12,V.y),1e-3),ax=abs(u.x);bool nave=u.y>46.;vec2 s=vec2(ax<13.?3.25:3.6,3.125),g=u/s,id=floor(g),f=abs(fract(g)-.5);float h=h12(ivec2(id)+ivec2(400)),lod=smoothstep(s.x*.45,s.x*.12,px),ch=mod(id.x+id.y,2.);
  float jt=(.5-max(f.x,f.y))*s.y,jn=(1.-smoothstep(.03,.03+max(.05,px),jt))*min(1.,.08/px+.15);
  al=mix(vec3(.030,.040,.040),mix(vec3(.018,.026,.028),vec3(.060,.066,.060),ch),.25+.75*lod);al*=.7+.6*mix(.5,h,lod);al*=mix(1.,.35,jn);ro=mix(.20,.40,grime)+.10*(h-.5)*lod+.2*jn;F0=vec3(.10);
  float wb=max(.16,px*.5),br=nave?smoothstep(wb+px,wb,abs(ax-13.4))+.6*smoothstep(wb*.5+px,wb*.5,abs(ax-14.2))+smoothstep(wb+px,wb,abs(abs(fract((u.y-45.5)/12.5)-.5)*12.5-6.25+wb))*step(ax,13.4):smoothstep(wb+px,wb,abs(length(u)-30.))+smoothstep(wb+px,wb,abs(length(u)-22.));br=min(br,1.)*min(1.,.32/px);
  if(nave){float bd=smoothstep(1.55+px*.5,1.55-px*.5,abs(ax-10.));vec2 q=u/vec2(.62,.34);q.x+=.5*mod(floor(q.y),2.);float hs=mix(.5,h12(ivec2(floor(q))+900),smoothstep(.5,.12,px));vec3 st=mix(vec3(.085,.078,.066),vec3(.165,.150,.125),hs)*(.6+.8*a.b);st*=mix(1.,.5,smoothstep(.55,.35,abs(abs(ax-10.)-.75))*.6);al=mix(al,st,bd);ro=mix(ro,.55,bd);F0*=mix(1.,.5,bd);}
  al=mix(al,vec3(.02),br);F0=mix(F0,vec3(.80,.56,.24),br*.9);ro=mix(ro,.30,br);bk=0.;
  if(nave&&!out_){vec3 r_=reflect(-V,N);r_.y=max(r_.y,.05);r_=normalize(r_+vec3(b.b-.5,0.,c.b-.5)*.05);vec2 dr=normalize(r_.xz+1e-4),e;float fr=mix(.10,1.,pow(1.-max(.03,V.y),4.))*mix(1.,.30,min(1.,jn))*(1.3-ro),k=0.;
   for(int i=0;i<2;i++){float hh=(i==0?22.9:6.4)-vP.y,X=i==0?28.1:26.9,pz=i==0?12.5:25.,z0=i==0?64.25:67.25;vec2 q=u+r_.xz/r_.y*hh;e=vec2(abs(q.x)-X,(fract((q.y-z0)/pz+.5)-.5)*pz);if(q.y>206.||q.y<54.)continue;e.x*=sign(q.x);float al_=dot(e,dr),ac=dot(e,vec2(-dr.y,dr.x)),w=.45+hh*ro*.10,l=w*(1.6/max(.25,r_.y));k+=exp(-ac*ac/(w*w)-al_*al_/(l*l))*.45/(w);}
   em+=vec3(9.,4.9,1.75)*k*fr*1.5;
   // pools of light round the standing lamps
   vec2 p2=vec2(ax-26.9,(fract((u.y-67.25)/25.+.5)-.5)*25.);float d2=dot(p2,p2)+7.8;em+=al*vec3(7.5,3.9,1.35)*40./(d2*sqrt(d2))*2.8*1.4*step(54.,u.y);
   // the round of the great wheel with the sun behind it
   if(r_.z<0.){vec3 h_=vP+r_*((46.-vP.z)/r_.z);float d_=length(h_.xy-vec2(0.,44.));em+=fr*uSunC*.045*smoothstep(33.,18.,d_)*(.5+.5*smoothstep(.4,.6,a.b*.5+b.b*.5));}}}
 else{al=vec3(.06,.065,.07);ro=.6;}
 // nothing narrower than a pixel may shine: it would be hit in one picture and missed in the next
 float fk=1.;if(vW>50.)ro=max(ro,mix(.5,ro,smoothstep(.6,2.,(vW-100.)/(uPz*dist))));/* bars that were made thicker keep their colour */else if(vW!=0.){float k=fk=smoothstep(.5,2.2,abs(vW)*(.25+.75*abs(dot(N,V)))/(uPz*dist));ro=mix(max(ro,.62),ro,k);F0*=mix(.35,1.,k);}
 {vec3 a_=dFdx(vN),b_=dFdy(vN);float q=ro*ro;ro=sqrt(sqrt(q*q+min(.30,.5*(dot(a_,a_)+dot(b_,b_)))));}
 // cast skin: soft waves in the surface, finer near the eye
 float nv=max(.03,dot(N,V));bk*=smoothstep(.12,.75,nv);vec3 Ng=N;/* seen flat along the skin every wave would mirror another piece of window: speckles */
 if(bk>0.){float e=.05;vec3 q=r*1.3;vec3 g=vec3(nz(q+vec3(e,0,0)).b,nz(q+vec3(0,e,0)).b,nz(q+vec3(0,0,e)).b)-nz(q).b;vec3 q2=r*5.;vec3 g2=vec3(nz(q2+vec3(e,0,0)).a,nz(q2+vec3(0,e,0)).a,nz(q2+vec3(0,0,e)).a)-nz(q2).a;N=normalize(N-bk*(g*.9+g2*.30*near));}
 float sao=texture(uAO,gl_FragCoord.xy/uRes).r;ao*=sao;vec3 R=reflect(-V,N);{float k=dot(R,Ng);if(k<.02)R=normalize(R+Ng*(.02-k));}
 // light
 vec3 A=(out_?mix(uHr*.30,uSk*.55,N.y*.5+.5):amb(vP,N))*ao,L=vec3(0.),F=F0+(1.-F0)*pow(1.-nv,5.)*(1.-ro*.7)*fk;if(mt>.5)al=F0*.10;
 L+=al*A;L+=F*(out_?skyC(vec3(R.x,max(R.y,.01),R.z))*mix(.35,1.,smoothstep(-.25,.05,R.y)):room(vP,R,ro))*mix(ao,1.,.25*sao);
 for(int i=0;i<2;i++){vec3 S=i==0?uSun:uSun2,C=i==0?(out_?uSunD:uSunC):out_?vec3(0.):uSunC2;float nl=dot(N,S);if(nl<=0.||C.r<.01)continue;float s=i==0?soft(uSh,uSM,S,vP,N):soft(uSh2,uSM2,S,vP,N);if(s<=0.)continue;vec3 H=normalize(S+V);L+=s*nl*C*(al*.9+(F0+(1.-F0)*pow(1.-max(0.,dot(H,V)),5.))*min(D(max(0.,dot(N,H)),max(.09,ro*ro*1.4)),9.)*.30);}
 for(int i=0;i<uNL;i++){vec3 d=uLp[i].xyz-vP;float q=dot(d,d),w=uLp[i].w;if(q>w*w*9.)continue;float l=sqrt(q);d/=l;float at=1./(1.+q*.90/w)*smoothstep(w*3.,w,l),k=max(0.,dot(N,d)*.9+.1);vec3 H=normalize(d+V);L+=uLc[i]*at*ao*(al*k+F0*min(D(max(0.,dot(N,H)),max(.12,ro*ro*1.6)),7.)*.42*k);}
 L*=mix(.22,1.,fk);/* as bright as the share of the pixel it covers */ if(mt>.5)L/=1.+.7*smoothstep(20.,70.,dist)*max(0.,max(L.r,max(L.g,L.b))-1.);/* far metal does not burn out in single points */
 oC=vec4(max(L+em,0.),1.);oV=vec4(clamp((vC.xy/vC.w-vQ.xy/vQ.w)*.5,-1.,1.),length(uEye-vP),1.);}`;
// openness of a point from the depth picture: two reaches, small corners and big ones
const FS_ENAO=`in vec2 uv;uniform sampler2D uZ;uniform vec2 uK,uRes;out vec4 o;vec3 at(vec2 u){float z=texture(uZ,u).w;return vec3((u*2.-1.)*uK*z,-z);}uniform mat4 uView;
void main(){vec4 g=texture(uZ,uv);if(g.w<=0.){o=vec4(1.);return;}vec3 p=at(uv),n=normalize(mat3(uView)*g.xyz);float a=6.283*fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584)))),s=0.;
 for(int k=0;k<2;k++){float R=k==0?.9:5.5,h=0.;for(int i=0;i<10;i++){float t=a+float(i)*2.39996,q=sqrt((float(i)+.6)/10.)*R/g.w;q=min(q,.16);vec2 u=uv+vec2(cos(t),sin(t))*q/uK*.5;vec3 d=at(u)-p;float l=length(d)+1e-4;h+=max(0.,dot(n,d)/l-.12)*smoothstep(R*1.6,R*.5,l);}s+=h*.1*(k==0?1.1:1.5);}
 o=vec4(clamp(1.-s,.06,1.));}`;
const FS_ENAOB=`in vec2 uv;uniform sampler2D uC,uZ;uniform vec2 uPx;out vec4 o;void main(){float z=texture(uZ,uv).w,s=0.,w=0.;for(int j=-2;j<2;j++)for(int i=-2;i<2;i++){vec2 u=uv+(vec2(i,j)+.5)*uPx;float q=texture(uZ,u).w,k=exp(-abs(q-z)/(.02*z+.05))+1e-4;s+=k*texture(uC,u).r;w+=k;}o=vec4(s/w);}`;
// beams and haze along every ray: light that reaches the eye (rgb), what is left of the picture behind (a)
const FS_ENB=G_ENROOM+G_ENSH+`in vec2 uv;uniform sampler2D uZ;uniform mat4 uCamM;uniform vec2 uK;uniform vec3 uEye;uniform vec4 uLp[20];uniform vec3 uLc[20];uniform int uNL;uniform vec2 uAirS;uniform highp sampler2D uD;out vec4 o;
void main(){vec2 q=uv*2.-1.;vec3 dv=vec3(q*uK,-1.),d=mat3(uCamM)*dv;float z=texture(uZ,uv).w;if(z<=0.)z=400.;float l=length(d);d/=l;float end=min(z*l,330.),zs=texelFetch(uD,ivec2(uv*vec2(textureSize(uD,0))),0).z;if(zs>0.)end=min(end,zs);/* what others have put before the house hides it */
 ivec2 g=ivec2(gl_FragCoord.xy)%4;float j=(float((g.x*5+g.y*10+(g.x/2)*3+(g.y/2)*7)%16)+.5)/16.;float mu=dot(d,uSun),ph=.060+.26*pow(max(0.,.5+.5*mu),5.)+.20*pow(max(0.,mu),18.),m2=dot(d,uSun2),p2=.060+.26*pow(max(0.,.5+.5*m2),5.);
 float T=1.,t0=.4;vec3 L=vec3(0.);const float N=52.;for(float i=0.;i<N;i++){float a=(i+j)/N,t=.4+(end-.4)*a*(.35+.65*a),dt=(end-.4)/N*(.35+1.3*a);vec3 p=uEye+d*t;/* outside of the house there is no haze of ours */if(p.y<0.||p.y>195.||(p.z>46.?abs(p.x)>42.||p.z>214.||p.y>77.:max(abs(p.x),-p.z)>48.))continue;float w=nz(p*vec3(.012,.017,.012)+vec3(uT*.0016,-uT*.0022,0.)).b*.7+nz(p*.047+vec3(0.,-uT*.006,uT*.003)).b*.3;
  float dn=.0024*(.22+1.9*smoothstep(.36,.66,w)),lo=smoothstep(26.,0.,p.y);dn+=.0045*lo*smoothstep(.35,.7,w);/* slack away from the light: the step just before a wall is not lit */float s=shA(uSh,uSM,p,.0040),s2=shA(uSh2,uSM2,p,.0040);
  vec3 S=(uSunC*s*ph*uAirS.x+uSunC2*s2*p2*uAirS.y)*smoothstep(0.,14.,t)/* else the whole picture jumps when the eye goes into a beam */+uDay*mix(vec3(.020,.036,.028),vec3(.034,.064,.054),smoothstep(0.,130.,p.y))*1.15;float k=dn*dt*(p.z<-30.?smoothstep(-47.,-30.,p.z):1.);L+=T*k*S*4.2;T*=exp(-k*1.15);}
 // glow round the gas lamps, in closed form
 for(int i=0;i<uNL;i++){vec3 e=uLp[i].xyz-uEye;float b=dot(e,d),h=max(.02,sqrt(max(0.,dot(e,e)-b*b))),A=(atan((end-b)/h)+atan(b/h))/h;L+=uLc[i]*A*.00042*smoothstep(22.,0.,h);}
 o=vec4(L,T);}`;
const FS_ENBB=`in vec2 uv;uniform sampler2D uC,uZ;uniform vec2 uPx;out vec4 o;void main(){float z=texture(uZ,uv).w;vec4 s=vec4(0.);float w=0.;for(int j=-2;j<2;j++)for(int i=-2;i<2;i++){vec2 u=uv+(vec2(i,j)+.5)*uPx;float q=texture(uZ,u).w,k=exp(-abs(q-z)/(.06*z+.3))+1e-4;s+=k*texture(uC,u);w+=k;}o=s/w;}`;
const FS_ENBC=`in vec2 uv;uniform sampler2D uC;layout(location=0)out vec4 o;layout(location=1)out vec4 v;void main(){o=texture(uC,uv);v=vec4(0.);}`;
// dust: specks that hang in the air round the eye and shine where the sun reaches them. Each has its place for good (the box of 34 m repeats), drifts slowly, and fades towards the border of the box
const VS_ENF=`#version 300 es
precision highp float;precision highp sampler2DShadow;
layout(location=0)in vec2 aQ;layout(location=1)in vec4 aI;uniform mat4 uVP,uPVP,uCamM;uniform float uPxm,uT;uniform vec3 uEye,uSun,uSunC,uSun2,uSunC2;out vec2 q;out vec4 vC;flat out vec2 vV;`+G_ENSH+`
void main(){float L=34.;vec3 h=aI.xyz*L+vec3(sin(uT*.21+aI.w*40.)*.5+uT*.10,sin(uT*.17+aI.w*90.)*.4-uT*.05,cos(uT*.19+aI.w*60.)*.5),e=uEye,p=e+(fract((h-e)/L)-.5)*L;vec4 c=uVP*vec4(p,1.),b=uPVP*vec4(p,1.);vec3 d=p-e;float l=length(d),s=shA(uSh,uSM,p,.0010),s2=shA(uSh2,uSM2,p,.0010),r0=.006+.012*aI.w*aI.w,r=max(r0,c.w*uPxm),mu=max(0.,dot(d/l,uSun)),m2=max(0.,dot(d/l,uSun2));vV=c.w>.1?(c.xy/c.w-b.xy/b.w)*.5:vec2(0.);
q=aQ;vC=vec4((uSunC*s*(.10+1.1*pow(mu,3.))+uSunC2*s2*(.10+1.1*pow(m2,3.)))*(r0*r0)/(r*r)*smoothstep(L*.5,L*.3,l)*smoothstep(.6,2.2,l)*smoothstep(-55.,-47.,p.z)*smoothstep(222.,214.,p.z)/* not outside, where it would look like snow */,1.);gl_Position=s+s2<=0.||c.w<.3?vec4(2.,2.,2.,1.):uVP*vec4(p+(uCamM[0].xyz*aQ.x+uCamM[1].xyz*aQ.y)*r,1.);}`;
const FS_ENF=`in vec2 q;in vec4 vC;layout(location=0)out vec4 o;layout(location=1)out vec4 v;void main(){float r=dot(q,q);if(r>1.)discard;o=vec4(vC.rgb*(1.-r)*(1.-r),0.);v=vec4(0.);}`;
