// ---------- the kit, part 3: the one material shader and how shapes are drawn (l2/notes/kit.md) ----------
// Relief, rivets and grain fade out where they become smaller than a pixel (fd), so nothing shimmers in motion; their mean colour stays.
KIT.glsl={
 // sunlight reaching p (0..1). The core may put its own text here before the first picture; same name and uniforms of its own
 shadow:`uniform mat4 uSM;uniform highp sampler2DShadow uShadow;uniform float uShOn,uShB;
float kitShadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec4 q=uSM*vec4(p+n*uShB,1.);vec3 s=q.xyz*.5+.5;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 1.;float r=0.;vec2 px=1./vec2(textureSize(uShadow,0));
 float a=6.283*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));const vec2 k[8]=vec2[](vec2(-.33,-.94),vec2(.94,-.33),vec2(-.56,.21),vec2(.21,.56),vec2(.55,-.55),vec2(-.85,.6),vec2(.3,.1),vec2(-.1,-.35));
 for(int i=0;i<8;i++)r+=texture(uShadow,vec3(s.xy+m*k[i]*px*1.7,s.z-.0008));return r*.125;}`,
 // colour c of a thing at p seen through the air. The air helper may put a better one here
 air:`uniform vec3 uFogC;uniform vec2 uFog; // thickness per metre, and per metre of height how fast it thins out
vec3 kitAir(vec3 c,vec3 p,vec3 e){vec3 d=p-e;float l=length(d),h=uFog.y*d.y,a=uFog.x*exp(-uFog.y*max(e.y,0.))*(abs(h)>1e-3?(1.-exp(-h))/h:1.)*l,t=exp(-max(a,0.)),s=pow(max(dot(d/l,uSun),0.),6.);return c*t+(uFogC+uSunC*.10*s*max(uSun.y+.15,0.))*(1.-t);}`,
 // what a smooth surface mirrors in direction d: sky, a glow at the rim of the sky, the dark town below. r: how rough
 sky:`vec3 kitSky(vec3 d,float r){float u=d.y,az=atan(d.x,-d.z),b=.05+.22*r,sl=.03+.09*n2(vec2(az*9.,3.))+.05*step(.6,n2(vec2(az*31.,9.)))*(1.-r);vec3 s=mix(uHor,uSky,smoothstep(0.,.75,sqrt(max(u,0.)))),g=mix(uGnd,uHor*.30,.35);
 s+=uSunC*(pow(max(dot(d,uSun),0.),mix(500.,10.,sqrt(r)))*mix(1.6,.10,sqrt(r)))*smoothstep(-.12,.02,uSun.y);return mix(g,s,smoothstep(sl-b,sl+b,u));}`};
KIT.VS=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aU;layout(location=3)in vec4 aK;
layout(location=4)in vec4 iA;layout(location=5)in vec4 iB;layout(location=6)in vec4 iC;layout(location=7)in vec4 iD; // three rows of the place, then seed, shade of the tint, glow, turn about z
uniform mat4 uVP,uPVP,uM,uPM;uniform vec2 uTurn;
out vec3 vP,vN,vO;out vec2 vUv,vAe;flat out vec4 vF,vI;out vec4 vC,vPC;
vec3 tz(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z);}
void main(){vec3 s2=vec3(dot(vec3(iA.x,iB.x,iC.x),vec3(iA.x,iB.x,iC.x)),dot(vec3(iA.y,iB.y,iC.y),vec3(iA.y,iB.y,iC.y)),dot(vec3(iA.z,iB.z,iC.z),vec3(iA.z,iB.z,iC.z)));
 vec4 l=vec4(tz(aP,uTurn.x*iD.w),1.),lp=vec4(tz(aP,uTurn.y*iD.w),1.);vec3 n=tz(aN,uTurn.x*iD.w)/s2;
 vec4 w=uM*vec4(dot(iA,l),dot(iB,l),dot(iC,l),1.),q=uPM*vec4(dot(iA,lp),dot(iB,lp),dot(iC,lp),1.);
 vP=w.xyz;vN=mat3(uM)*vec3(dot(iA.xyz,n),dot(iB.xyz,n),dot(iC.xyz,n));vO=aP*sqrt(s2);vUv=aU.xy;vAe=aK.yz;vF=vec4(aK.x,aK.w+iD.x,aU.zw);vI=iD;vC=uVP*w;vPC=uPVP*q;gl_Position=vC;}`;
KIT.FS=()=>G_NOISE+`
in vec3 vP,vN,vO;in vec2 vUv,vAe;flat in vec4 vF,vI;in vec4 vC,vPC;
uniform vec3 uEye,uSun,uSunC,uSky,uHor,uGnd,uTint,uTint2;uniform float uWet,uSoot,uLit,uWin,uStripe,uVelK,uPane,uHeat;uniform vec2 uTurn;
uniform sampler2D uLG,uLD;uniform vec3 uLO; // lamps: a net of places, each with its list | the lamps | corner of the net and width of a mesh
layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;
`+KIT.glsl.shadow+KIT.glsl.sky+KIT.glsl.air+`
vec3 alb=vec3(.5),emi=vec3(0.);float rough=.7,met=0.,cav=1.,por=.6,thin=0.,coat=0.,px;vec2 sl=vec2(0.);
float fd(float s){return 1.-smoothstep(.28,.95,px/s);}
vec3 warm(float t){return vec3(1.,.13+.62*t*t,.012+.50*t*t*t);} // glowing heat: t 0 dark red .. 1 nearly white
// plates with seams and rows of rivets; returns a number for each plate
float plates(vec2 uv,vec2 P,float sd,float rv){vec2 q=uv/P;q.x+=.5*mod(floor(q.y),2.);vec2 c=floor(q),f=(q-c)*P,d=min(f,P-f),sg=vec2(f.x<P.x-f.x?1.:-1.,f.y<P.y-f.y?1.:-1.);float R=clamp(min(P.x,P.y)*.016,.008,.045),h=h12(ivec2(c)+ivec2(int(sd*17.),7));
 vec2 g=smoothstep(vec2(R*.9),vec2(0.),d);float k=fd(R*1.4);cav*=1.-.62*max(g.x,g.y)*k;sl-=sg*g*vec2(1.-step(d.y,d.x),step(d.y,d.x))*.55*k;
 if(rv>0.){float a=fd(R*1.7);if(a>0.){vec2 pt=P/max(vec2(2.),floor(P/(R*6.5)+.5)),e=mod(f,pt)-pt*.5,r1=vec2(e.x,(d.y-R*2.6)*sg.y),r2=vec2((d.x-R*2.6)*sg.x,e.y),r=dot(r1,r1)<dot(r2,r2)?r1:r2;float l=length(r)/R;if(l<1.)sl+=r/R*1.25*a*smoothstep(1.02,.9,l);cav*=1.-.45*a*smoothstep(1.7,1.,l)*step(1.,l);}}
 sl+=(vec2(h,fract(h*7.3))-.5)*.045;return h;}
void metal(vec3 f,float r0,float dirt,vec3 dc,float big,float med,float fine){float e=vAe.y,t=smoothstep(.30,.72,big*.62+med*.38+dirt*.35-e*.34);alb=mix(f,dc,t*.8);met=1.-t*.55;rough=mix(r0,.62,t)+.10*(fine-.5);por=.1;}
void main(){int m=int(vF.x+.5);float sd=vF.y,ed=vAe.y;vec3 N=normalize(vN),E=uEye-vP;float dist=length(E);vec3 Vw=E/dist;if(!gl_FrontFacing&&(m==12||m==21))N=-N;
 vec2 uv=vUv,dx=dFdx(uv),dy=dFdy(uv);float ma=max(length(dx),length(dy)),mi=abs(dx.x*dy.y-dx.y*dy.x)/max(ma,1e-9);px=mix(ma,mi,.35);float ps=dist*length(dFdx(Vw)+dFdy(Vw));
 vec3 o=vO+sd*vec3(3.1,1.7,5.3);float fA=1.-smoothstep(.25,.9,ps*2.2),fB=1.-smoothstep(.25,.9,ps*14.),fC=1.-smoothstep(.25,.9,ps*90.);
 float big=n3(o*.9)*.62+n3(o*2.3)*.38,med=mix(.5,n3(o*7.)*.6+n3(o*17.)*.4,fB),fine=fC>0.?mix(.5,n3(o*95.),fC):.5;
 float str=mix(.5,n2(vec2((o.x+o.z)*5.,o.y*.55)),fB)*smoothstep(.75,.2,abs(N.y)); // what the rain has washed down
 vec3 tint=uTint*(1.+vI.y);
 if(m==0){metal(vec3(.83,.56,.20),.26,.0,vec3(.20,.115,.040),big,med,fine);if(vF.z>0.)alb*=.86+.24*plates(uv,vF.zw,sd,1.);}
 else if(m==17){metal(vec3(1.,.68,.26),.20,-.35,vec3(.42,.24,.08),big,med,fine);if(vF.z>0.)alb*=.9+.2*plates(uv,vF.zw,sd,0.);}
 else if(m==1){metal(vec3(.80,.37,.22),.30,.05,vec3(.19,.085,.055),big,med,fine);if(vF.z>0.)alb*=.82+.34*plates(uv,vF.zw,sd,1.);float g=smoothstep(.60,.80,str*.55+big*.35+(1.-vAe.x)*.5-ed*.3);alb=mix(alb,vec3(.10,.24,.19),g*.75);met*=1.-g*.8;rough=mix(rough,.75,g);}
 else if(m==2){float h=vF.z>0.?plates(uv,vF.zw,sd,0.):.5;alb=mix(vec3(.115,.30,.245),vec3(.20,.42,.34),med)*(.72+.5*big)*(.9+.2*h);float w=smoothstep(.62,.88,ed*.6+med*.5);alb=mix(alb,vec3(.30,.14,.085),max(w,.75*smoothstep(.62,.82,str*.6+(1.-big)*.4)));met=w*.6;rough=.66+.12*(fine-.5);por=.35;}
 else if(m==3||m==15){vec3 b=m==3?vec3(.020,.024,.031)*(uTint.r+uTint.g+uTint.b>2.99?vec3(1.):tint*30.):tint;float h=vF.z>0.?plates(uv,vF.zw,sd,1.):.5;alb=b*(.85+.3*h)*(.8+.4*med);rough=m==3?.44+.16*med:.24+.12*med;coat=m==15?.6:.25;
  float ru=smoothstep(.58,.80,big*.40+med*.42+(1.-cav)*.5+(1.-vAe.x)*.3+str*.12-(m==15?.13:.02)),w=smoothstep(.72,.95,ed*.62+med*.52)*(1.-ru);alb=mix(alb,mix(vec3(.13,.045,.018),vec3(.23,.095,.036),fine),ru*(m==15?.55:.75));rough=mix(rough,.88,ru);alb=mix(alb,vec3(.36,.35,.34),w*.8);met=w*.85;rough=mix(rough,.34,w);coat*=1.-max(ru,w);por=.2;}
 else if(m==4){metal(vec3(.47,.48,.50),.28,.03,vec3(.14,.105,.080),big,med,fine);if(vF.z>0.)alb*=.86+.24*plates(uv,vF.zw,sd,1.);}
 else if(m==5){alb=mix(vec3(.105,.036,.016),vec3(.27,.105,.038),med)*(.65+.7*big);if(vF.z>0.)alb*=.8+.4*plates(uv,vF.zw,sd,1.);rough=.86;met=.12;sl+=(vec2(med,fine)-.5)*.3*fB;por=.7;}
 else if(m==6){vec2 b=vec2(.235,.078),q=uv/b;float r=floor(q.y);q.x+=.5*mod(r,2.)+.06*h12(ivec2(int(r),5));vec2 c=floor(q),f=(q-c)*b,d=min(f,b-f),s=vec2(f.x<b.x-f.x?1.:-1.,f.y<b.y-f.y?1.:-1.);float k=fd(.055),e=min(d.x,d.y),j=smoothstep(.0085,.0035,e),h=mix(.5,h12(ivec2(c)+ivec2(int(sd*13.),3)),k),h2=mix(.5,h12(ivec2(c.yx)+11),k);
  vec3 B=mix(vec3(.185,.058,.034),vec3(.335,.125,.070),h);B=mix(B,vec3(.070,.036,.034),smoothstep(.80,.92,h2)*.8);B*=(.72+.55*med)*(.72+.5*big);float jm=mix(.17,j,k);cav*=mix(1.,.62,j*k);alb=mix(B,vec3(.165,.140,.118)*(.7+.5*med),jm);
  sl-=s*smoothstep(.014,.004,d)*.75*k*vec2(step(d.x,d.y+.004),step(d.y,d.x+.004));sl+=(vec2(h,h2)-.5)*.10*k+(vec2(fine,med)-.5)*.30*fd(.02);rough=.90;por=.85;}
 else if(m==7){vec2 b=vec2(.27,.19);float r=floor(uv.y/b.y),u=uv.x/b.x+.5*mod(r,2.)+.10*h12(ivec2(int(r),int(sd)+9)),k=fd(.13);vec2 c=vec2(floor(u),r),f=vec2(fract(u),fract(uv.y/b.y))*b;float h=h12(ivec2(c)+ivec2(int(sd*7.),1)),h2=h12(ivec2(c.yx)+23),lo=f.y-.012*(h2-.5);h=mix(.5,h,k);h2=mix(.5,h2,k);
  alb=mix(vec3(.034,.042,.058),vec3(.088,.092,.118),h)*(.75+.5*med);alb=mix(alb,vec3(.105,.080,.085),smoothstep(.84,.95,h2)*.7);alb=mix(alb,vec3(.050,.062,.026),.75*smoothstep(.60,.80,big*.7+med*.45-.12*h)*fB);
  float gap=min(f.x,b.x-f.x),up=smoothstep(b.y-.030,b.y-.002,f.y);cav*=1.-k*(.55*smoothstep(.007,.001,gap)+.62*up);sl+=k*vec2((h-.5)*.16,.085+(h2-.5)*.17);sl.y-=k*.9*smoothstep(.012,.002,lo);rough=.52+.2*(fine-.5);por=.55;}
 else if(m==8){vec2 b=vec2(.145,.115);float r=floor(uv.y/b.y);vec2 q=vec2(uv.x/b.x+.5*mod(r,2.)+.2*h12(ivec2(int(r),3)),uv.y/b.y),c=floor(q),f=(q-c-.5)*2.;float k=fd(.075),h=mix(.5,h12(ivec2(c)+5),k),l=pow(pow(abs(f.x),4.)+pow(abs(f.y),4.),.25),j=smoothstep(.80,.97,l);alb=mix(vec3(.065,.062,.066),vec3(.170,.155,.145),h)*(.7+.6*med);alb=mix(alb,vec3(.028,.024,.020),mix(.22,j,k));cav*=mix(.86,1.-.6*j,k);sl+=k*f*pow(l,2.)*.85+(h-.5)*.12*k;rough=.62;por=.6;}
 else if(m==9){float w=vF.z>0.?vF.z:vF.w>0.?.14:0.,h=.5,k=1.;if(w>0.){float q=uv.x/w,c=floor(q),f=(q-c)*w,d=min(f,w-f);k=fd(w*.12);h=mix(.5,h12(ivec2(int(c),int(sd*9.))),fd(w*.6));cav*=1.-.7*k*smoothstep(.007,.0015,d);sl.x-=k*(f<w*.5?1.:-1.)*smoothstep(.011,.002,d)*.6;}
  float g=mix(.5,n2(vec2(uv.x*85.+4.*n2(uv*vec2(5.,.9)+sd),uv.y*2.6+h*40.+sd*3.)),fd(.014)),g2=mix(.5,n2(vec2(uv.x*19.+h*9.,uv.y*.8+sd)),fd(.05));vec3 a=tint.r+tint.g+tint.b>2.99?vec3(.215,.115,.058):tint;alb=a*(.52+.62*g2+.40*(g-.5))*(.82+.36*h);sl.x+=(g-.5)*.22;rough=.72-.18*g2;por=.6;}
 else if(m==12){float k=fd(.02);vec2 q=uv;if(vF.z>0.){float h=plates(uv,vF.zw,sd,0.);alb=vec3(1.)*(.95+.1*h);}else alb=vec3(1.);vec3 a=tint.r+tint.g+tint.b>2.99?vec3(.66,.585,.455):tint;if(uStripe>0.&&fract(uv.x*uStripe)>.5)a=uTint2;alb*=a*(.80+.25*big+.14*med);sl+=(vec2(n2(q*vec2(1.6,.7)+sd),n2(q*vec2(1.2,1.9)+sd+9.))-.5)*.34+(sin(uv*620.)*.10)*fd(.012);cav*=.88+.12*mix(1.,.5+.5*sin(uv.x*620.)*sin(uv.y*620.),fd(.012));rough=.92;thin=.5;por=.4;}
 else if(m==13){float h=.5;if(vF.z>0.)h=plates(uv,vF.zw,sd,0.);vec3 a=tint.r+tint.g+tint.b>2.99?vec3(.40,.355,.285):tint;alb=a*(.72+.28*big+.22*med)*(.88+.24*h);float pi=smoothstep(.70,.86,mix(.5,n3(o*42.),1.-smoothstep(.25,.9,ps*42.)));alb*=1.-.35*pi;cav*=1.-.3*pi;sl+=(vec2(med,fine)-.5)*.24*fB;rough=.86;por=.7;}
 else if(m==16){vec3 a=tint.r+tint.g+tint.b>2.99?vec3(.60,.535,.42):tint;float cr=mix(0.,smoothstep(.90,.985,ridge2(uv*1.7+sd,3)*1.18),fd(.03));alb=a*(.80+.22*big+.14*med);alb*=1.-.35*cr;cav*=1.-.3*cr;sl+=(vec2(med,fine)-.5)*.14*fB;rough=.90;por=.7;}
 else if(m==23){alb=mix(vec3(.26,.095,.048),vec3(.40,.170,.088),fract(sd*.37+.3))*(.62+.45*med+.30*big);rough=.80;por=.8;sl+=(vec2(med,fine)-.5)*.2*fB;}
 else if(m==22){alb=vec3(.012,.012,.014)*(.8+.5*med);rough=.60;}
 else if(m==18){float k=fd(.02),s=fract(uv.y*21.+uv.x*30.),t=abs(s-.5)*2.;alb=vec3(.31,.215,.115)*(.75+.35*med)*mix(.85,1.-.42*t*t,k);sl+=k*vec2(.55,.45)*(s-.5)*1.6;rough=.92;}
 else if(m==14){float t=clamp(uHeat+vI.z,0.,1.),c=smoothstep(.42,.62,mix(.5,fbm3(o*3.1,4),fA)+.30*(t-.6));emi=warm(t*c+.18*t)*(.10+7.5*t*t*(.08+.92*c));alb=vec3(.045,.035,.032)*(1.-.5*c);rough=.85;}
 else if(m==19){float f=1.+vI.z;emi=vec3(1.,.60,.235)*20.*uLit*f;alb=vec3(.6);rough=.4;}
 else if(m==20){vec2 q=(uv-vec2(.5,.45))*vec2(1.,1.25);float r=dot(q,q);emi=vec3(1.,.56,.20)*uLit*(1.+vI.z)*(.55+3.6*exp(-r*22.)+1.2*exp(-r*5.));alb=mix(vec3(.10,.12,.13),vec3(.22,.15,.08),uLit);rough=.12;coat=1.;}
 else if(m==10||m==11||m==21){rough=.05;por=0.;coat=1.;alb=vec3(.012,.016,.018);vec2 P=max(vF.zw,vec2(.3)),c=floor(uv/.42);sl+=(h22(ivec2(c)+int(sd*5.))-.5)*.035+(vec2(n2(uv*2.6+sd),n2(uv*2.6+sd+7.))-.5)*.030*fd(.3);}
 vec3 p1=dFdx(vP),p2=dFdy(vP),r1=cross(p2,N),r2=cross(N,p1),T=r1*dx.x+r2*dy.x,Bt=r1*dx.y+r2*dy.y;float im=max(dot(T,T),dot(Bt,Bt));im=im>1e-24?inversesqrt(im):0.;T*=im;Bt*=im;
 if(m==11||(m==10&&uWin>0.)){ // a room behind the pane: back wall, side walls, curtains, a lamp
  vec2 P=max(vF.zw,vec2(.3));vec3 v=-vec3(dot(Vw,T),dot(Vw,Bt),dot(Vw,N));float h=fract(sin(sd*91.7+3.1)*437.5),h2=fract(h*17.3),h3=fract(h*53.9),D=1.3+1.6*h2;vec2 lo=vec2(-.5-.6*h,-.7),hi=P+vec2(.5+.6*h2,.6);v.z=min(v.z,-.02);vec2 tw=(mix(lo,hi,step(0.,v.xy))-uv)/(v.xy+sign(v.xy)*1e-4+1e-6);float tb=D/-v.z,t=min(tb,min(tw.x,tw.y));vec3 q=vec3(uv,0.)+v*t,L=vec3(P.x*(.2+.6*h3),P.y*(.55+.3*h2),-D*.55);
  vec3 wc=mix(vec3(.62,.34,.16),h3>.55?vec3(.34,.42,.30):vec3(.66,.26,.17),.55*h2),rc=wc*(t==tb?.9+.25*step(.5,fract(q.x*3.1))*step(q.y,P.y*.9):t==tw.y?(v.y<0.?.35:.95):.72);float dl=dot(q-L,q-L);rc*=.22+1.25/(.55+dl);if(t==tb){float sh=step(q.y,.55+.5*h2)*step(h3*P.x*.5,q.x)*step(q.x,h3*P.x*.5+.8);rc*=1.-.72*sh;}
  vec3 ld=normalize(L-vec3(uv,0.));float gl=pow(max(dot(ld,v),0.),900.)*6.+pow(max(dot(ld,v),0.),60.)*.55;rc+=vec3(1.,.66,.30)*gl;
  float cx=min(uv.x,P.x-uv.x)/P.x,cu=smoothstep(.02,-.02,cx-(.10+.16*h2)-.03*sin(uv.y*3.+sd))*step(.25,h),fo=.62+.38*sin(uv.x*46.+2.*sin(uv.y*1.7+sd));rc=mix(rc,vec3(.72,.42,.22)*fo*.55,cu*.88);emi=rc*(m==11?uWin:0.)*(1.55+.5*h)*vec3(1.,.80,.52);}
 // soot in the corners, washed streaks, rain
 float so=uSoot*(m==14||m==19||m==20||m==21||m==15?0.:m==10||m==11?.25:1.);float s1=so*clamp((1.-vAe.x)*1.1+(1.-cav)*.35+.42*smoothstep(.35,.85,str*.6+big*.5)*step(abs(N.y),.9),0.,.85);alb=mix(alb,vec3(.017,.016,.017),s1*.72);emi*=1.-s1*.5;rough=mix(rough,.85,s1*.5*(1.-coat));
 float up=smoothstep(-.05,.75,N.y),we=uWet*mix(.30,1.,up)*smoothstep(.12,.42,med*.5+big*.3+.45*up)*(m==14||m==19||m==20?0.:1.);alb*=1.-.48*we*por;float pud=m==8||m==13&&N.y>.9?uWet*smoothstep(.46,.60,big*.62+.35*(1.-cav)+.1*med):0.;rough=mix(rough,.17,we*.85);rough=mix(rough,.035,pud);sl*=1.-.93*pud;alb*=1.-.45*pud;coat=max(coat,max(we*.55,pud));
 rough=clamp(rough+min(.35,length(fwidth(N))*.35),.035,1.);
 N=normalize(N-T*sl.x-Bt*sl.y);if(dot(N,Vw)<.02)N=normalize(N+Vw*(.02-dot(N,Vw)));
 float ao=vAe.x*cav,nv=clamp(dot(N,Vw),.02,1.);vec3 F0=mix(vec3(.04),alb,met),da=alb*(1.-met),R=reflect(-Vw,N);
 float hu=N.y*.5+.5;vec3 am=mix(mix(uGnd,uHor,smoothstep(0.,.5,hu)),uSky,smoothstep(.45,1.,hu));
 vec4 ab=rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a4=min(ab.x*ab.x,exp2(-9.28*nv))*ab.x+ab.y;vec2 AB=vec2(-1.04,1.04)*a4+ab.zw;float so2=clamp(pow(nv+ao,rough*rough*8.+1.)-1.+ao,0.,1.);
 vec3 col=da*am*ao+kitSky(R,rough)*(F0*AB.x+AB.y)*so2;if(coat>0.)col+=kitSky(R,.06)*(.04+.75*pow(1.-nv,5.))*coat*so2*(m==21||m==10||m==11?1.:.55);
 float al=max(rough*rough,.004);
 {float nl=dot(N,uSun),sh=nl>0.||thin>0.?kitShadow(vP,normalize(vN)):0.,d=clamp(nl,0.,1.);vec3 H=normalize(uSun+Vw);float nh=max(dot(N,H),0.),vh=max(dot(Vw,H),0.),q=nh*nh*(al*al-1.)+1.;vec3 F=F0+(1.-F0)*pow(1.-vh,5.);col+=uSunC*sh*(da*.318*(d+thin*max(-nl,0.)*.9)+F*min(al*al/(3.1416*q*q+1e-6),220.)*d*.25/max(.12,mix(nv,1.,.3))*mix(1.,cav,.5));}
 // lamps near by
 ivec2 g=ivec2(floor((vP.xz-uLO.xy)/uLO.z));if(all(greaterThanEqual(g,ivec2(0)))&&all(lessThan(g,ivec2(64))))for(int i=0;i<12;i++){float id=texelFetch(uLG,ivec2(g.x*3+i/4,g.y),0)[i&3];if(id<0.)break;vec4 a=texelFetch(uLD,ivec2(int(id),0),0);vec3 c=texelFetch(uLD,ivec2(int(id),1),0).rgb,d=a.xyz-vP;float q=dot(d,d),w=1.-min(1.,q*q/(a.w*a.w*a.w*a.w));if(w<=0.)continue;d*=inversesqrt(q);float nl=dot(N,d),l=clamp(nl*.92+.08,0.,1.);vec3 H=normalize(d+Vw);float nh=max(dot(N,H),0.),s2=al+.03/sqrt(q+.02),k=nh*nh*(s2*s2-1.)+1.;vec3 F=F0+(1.-F0)*pow(1.-max(dot(Vw,H),0.),5.);
  col+=c*w*w/(q+.12)*(da*.318*(l+thin*max(-nl,0.)*.6)*mix(ao,1.,.3)+F*(1.+coat)*min(s2*s2/(3.1416*k*k+1e-6),60.)*clamp(nl*3.,0.,1.)*.25*max(l,.15)*cav);}
 col+=emi;float A=1.;if(uPane>0.){A=clamp(.06+.9*pow(1.-nv,4.)+dot(col,vec3(.3)),0.,1.);}
 col=kitAir(max(col,0.),vP,uEye);if(!(dot(col,col)<1e8))col=vec3(0.);oC=vec4(col*A,A);oV=vec4((vC.xy/vC.w-vPC.xy/vPC.w)*.5*uVelK,dist,0.);}`;
Object.assign(KIT,(()=>{
 let P,PD,F=null,LG,LD;const none=()=>{for(const[i,v]of[[4,[1,0,0,0]],[5,[0,1,0,0]],[6,[0,0,1,0]],[7,[0,0,0,0]]])gl.vertexAttrib4f(i,...v);};
 const prog=()=>P||=new Prog('kit',KIT.FS(),KIT.VS),dprog=()=>PD||=new Prog('kitd','void main(){}',KIT.VS);
 // a shape made ready for drawing. Keeps middle, radius, lamps and smoke of the shape
 function gpu(geo){const k={n:geo.i.length,...geo.bounds(),lamps:geo.lamps,smoke:geo.smoke,data:new WeakMap()};k.vb=gl.createBuffer();gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,k.vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(geo.v),gl.STATIC_DRAW);k.vao=gl.createVertexArray();gl.bindVertexArray(k.vao);[[3,0],[3,3],[4,6],[4,10]].forEach(([s,o],l)=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,56,o*4);});
  k.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,k.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(geo.i),gl.STATIC_DRAW);
  k.vi=gl.createVertexArray();gl.bindVertexArray(k.vi);gl.bindBuffer(gl.ARRAY_BUFFER,k.vb);[[3,0],[3,3],[4,6],[4,10]].forEach(([s,o],l)=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,56,o*4);});k.nb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,k.nb);for(let l=4;l<8;l++){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,64,(l-4)*16);gl.vertexAttribDivisor(l,1);}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,k.ib);gl.bindVertexArray(null);return k;}
 // many of one: L=[{m,seed,tint,glow,turn}...] -> numbers for inst()
 const instances=L=>{const o=new Float32Array(L.length*16);L.forEach((q,i)=>{const m=q.m||q;o.set([m[0],m[4],m[8],m[12],m[1],m[5],m[9],m[13],m[2],m[6],m[10],m[14],q.seed||0,q.tint||0,q.glow||0,q.turn||0],i*16);});return o;};
 const planes=vp=>[[1,0],[-1,0],[0,1],[0,-1]].map(([x,y])=>{const p=[0,1,2,3].map(c=>vp[c*4+3]+(x*vp[c*4]+y*vp[c*4+1])),l=Math.hypot(p[0],p[1],p[2]);return p.map(v=>v/l);}).concat([[0,1,2,3].map(c=>vp[c*4+3])].map(p=>{const l=Math.hypot(p[0],p[1],p[2])||1;return p.map(v=>v/l);})),sees=(pl,c,r)=>pl.every(p=>p[0]*c[0]+p[1]*c[1]+p[2]*c[2]+p[3]>-r);
 const scaleOf=m=>max(Math.hypot(m[0],m[1],m[2]),Math.hypot(m[4],m[5],m[6]),Math.hypot(m[8],m[9],m[10]));
 // the lamps of this picture into a net of 64 x 64 meshes round the eye: every place knows its lamps, up to 12
 function lampNet(L,eye){const cs=8,N=64,ox=(floor(eye[0]/cs)-N/2)*cs,oz=(floor(eye[2]/cs)-N/2)*cs,g=new Float32Array(N*3*N*4).fill(-1),d=new Float32Array(256*2*4),cnt=new Uint8Array(N*N);
  L=L.map(q=>({...q,d:V.len(V.sub(q.p,eye))})).sort((a,b)=>a.d-b.d).slice(0,256);L.forEach((q,i)=>{const r=q.r||12;d.set([...q.p,r],i*4);d.set([...q.col,0],(256+i)*4);const c=(v,o)=>floor((v-o)/cs);for(let z=max(0,c(q.p[2]-r,oz));z<=min(N-1,c(q.p[2]+r,oz));z++)for(let x=max(0,c(q.p[0]-r,ox));x<=min(N-1,c(q.p[0]+r,ox));x++){const dx=max(0,abs(q.p[0]-ox-(x+.5)*cs)-cs/2),dz=max(0,abs(q.p[2]-oz-(z+.5)*cs)-cs/2);if(dx*dx+dz*dz>r*r)continue;const k=z*N+x;if(cnt[k]<12){g[(z*N*3+x*3+(cnt[k]>>2))*4+(cnt[k]&3)]=i;cnt[k]++;}}});
  if(!LG){LG=tex2D(N*3,N,gl.RGBA32F,{nearest:true});LD=tex2D(256,2,gl.RGBA32F,{nearest:true});}gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,LG);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,N*3,N,gl.RGBA,gl.FLOAT,g);gl.bindTexture(gl.TEXTURE_2D,LD);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,256,2,gl.RGBA,gl.FLOAT,d);return{uLG:LG,uLD:LD,uLO:[ox,oz,cs]};}
 // before the things of a picture: cam and pcam (vp, pos), L light {sun,sunC,sky,hor,gnd,fog,fogH,fogC}, lamps [{p,col,r}], more uniforms (wet, soot, lit, win, velK, uSM, uShadow, uShOn)
 function begin(o){const L=o.L,c=o.cam,p=o.pcam||c;F={vp:c.vp,pl:planes(c.vp),eye:c.pos,u:{uVP:c.vp,uPVP:p.vp,uEye:c.pos,uSun:L.sun,uSunC:L.sunC,uSky:L.sky,uHor:L.hor,uGnd:L.gnd,uFog:[L.fog||0,L.fogH||0],uFogC:L.fogC||[0,0,0],uWet:o.wet??0,uSoot:o.soot??.5,uLit:o.lit??1,uWin:o.win??o.lit??1,uVelK:o.velK??1,uSM:o.uSM,uShadow:o.uShadow,uShOn:o.uSM?1:0,uShB:o.shB??.05,...lampNet(o.lamps||[],c.pos),...o.u}};}
 const own=(u={})=>({uTint:u.tint||[1,1,1],uTint2:u.tint2||[.5,.06,.05],uStripe:u.stripe||0,uTurn:[u.turn||0,u.pturn??u.turn??0],uHeat:u.heat??.7,uPane:u.pane||0,...(u.wet!=null?{uWet:u.wet}:{uWet:F.u.uWet}),...(u.soot!=null?{uSoot:u.soot}:{uSoot:F.u.uSoot}),...(u.lit!=null?{uLit:u.lit,uWin:u.lit}:{uLit:F.u.uLit,uWin:F.u.uWin}),...u.u});
 // one thing: m place now, pm half a picture before
 function draw(k,m=M.id(),pm=m,u){const c=M.pt(m,k.c);if(!sees(F.pl,c,k.r*scaleOf(m)))return 0;prog().use({...F.u,uM:m,uPM:pm,...own(u)});none();gl.bindVertexArray(k.vao);gl.drawElements(gl.TRIANGLES,k.n,gl.UNSIGNED_INT,0);return 1;}
 // many: data from instances(); only those in sight are drawn. u.m u.pm place of all together; u.lod [from,to) metres from the eye
 function pick(k,data,pl,eye,u={}){const g=u.m||M.id(),out=[],lo=u.lod?u.lod[0]:-1,hi=u.lod?u.lod[1]:1e9,gs=scaleOf(g);for(let i=0;i<data.length;i+=16){const a=data,s=max(Math.hypot(a[i],a[i+4],a[i+8]),Math.hypot(a[i+1],a[i+5],a[i+9]),Math.hypot(a[i+2],a[i+6],a[i+10]))*gs,q=k.c,p=M.pt(g,[a[i]*q[0]+a[i+1]*q[1]+a[i+2]*q[2]+a[i+3],a[i+4]*q[0]+a[i+5]*q[1]+a[i+6]*q[2]+a[i+7],a[i+8]*q[0]+a[i+9]*q[1]+a[i+10]*q[2]+a[i+11]]);if(u.lod){const d=V.len(V.sub(p,eye));if(d<lo||d>=hi)continue;}if(sees(pl,p,k.r*s))out.push(i);}
  if(!out.length)return 0;const n=new Float32Array(out.length*16);out.forEach((i,j)=>n.set(data.subarray(i,i+16),j*16));gl.bindBuffer(gl.ARRAY_BUFFER,k.nb);gl.bufferData(gl.ARRAY_BUFFER,n,gl.DYNAMIC_DRAW);return out.length;}
 function inst(k,data,u={}){const n=pick(k,data,F.pl,F.eye,u);if(!n)return 0;prog().use({...F.u,uM:u.m||M.id(),uPM:u.pm||u.m||M.id(),...own(u)});gl.bindVertexArray(k.vi);gl.drawElementsInstanced(gl.TRIANGLES,k.n,gl.UNSIGNED_INT,0,n);return n;}
 // only the depth, for the shadow of the sun: vp of the light; data as in inst, or null for one thing
 function depth(vp,k,m=M.id(),data=null,u={}){const pl=planes(vp);if(!data&&!sees(pl.slice(0,4),M.pt(m,k.c),k.r*scaleOf(m)))return;const q={uVP:vp,uPVP:vp,uM:m,uPM:m,uTurn:[u.turn||0,u.turn||0]};if(data){const n=pick(k,data,pl.slice(0,4),F?F.eye:[0,0,0],{...u,m});if(!n)return;dprog().use(q);gl.bindVertexArray(k.vi);gl.drawElementsInstanced(gl.TRIANGLES,k.n,gl.UNSIGNED_INT,0,n);}else{dprog().use(q);none();gl.bindVertexArray(k.vao);gl.drawElements(gl.TRIANGLES,k.n,gl.UNSIGNED_INT,0);}}
 // clear panes, after everything solid: colour only, speed and depth of what is behind stay
 function pane(k,m,u){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.NONE]);draw(k,m,m,{...u,pane:1});gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);gl.depthMask(true);gl.disable(gl.BLEND);}
 return{gpu,instances,begin,draw,inst,depth,pane,lampNet,program:prog};
})());
