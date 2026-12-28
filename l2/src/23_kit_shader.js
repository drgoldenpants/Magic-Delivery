// ---------- the kit, part 3: its materials in the core's slots (l2/notes/KIT.md) ----------
// Light as in level 1 (and on her): a white wall square to the sun gives back sunC * .318; lamps as the core counts them.
// L2.MATERIAL says what a place of a surface is, L2.LIT lights it. Relief, rivets and grain fade out where they become smaller than a pixel (fd), their mean colour stays: nothing shimmers in motion.
Object.assign(L2.M,KIT.M,{water:24,paint:25,leaf:26,front:27});
{const e=Object.entries(L2.M).sort((a,b)=>a[1]-b[1]);L2.MAT.length=0;L2.MAT.push(...e.map(q=>q[0]));}
// one number for the whole run each: how wet the open air makes things, how much soot, how many lamps and windows burn
KIT.wet=n=>{const h=L2.clock(n);return .9*(1-sstep(5.2,6.9,h));};
KIT.soot=n=>.45;
KIT.lit=n=>1-sstep(6.1,7.6,L2.clock(n));
L2.MATERIAL=`uniform float uWet,uSoot,uLit;
float px;vec2 sl;float cav,por;
float fd(float s){return 1.-smoothstep(.28,.95,px/s);}
vec3 warm(float t){return vec3(1.,.13+.62*t*t,.012+.50*t*t*t);} // glowing heat: t 0 dark red .. 1 nearly white
// plates with seams and rows of rivets; returns a number for each plate
float plates(vec2 uv,vec2 P,float sd,float rv){vec2 q=uv/P;q.x+=.5*mod(floor(q.y),2.);vec2 c=floor(q),f=(q-c)*P,d=min(f,P-f),sg=vec2(f.x<P.x-f.x?1.:-1.,f.y<P.y-f.y?1.:-1.);float R=clamp(min(P.x,P.y)*.016,.008,.045),h=h12(ivec2(c)+ivec2(int(sd*17.),7));
 vec2 g=smoothstep(vec2(R*.9),vec2(0.),d);float k=fd(R*1.4);cav*=1.-.62*max(g.x,g.y)*k;sl-=sg*g*vec2(1.-step(d.y,d.x),step(d.y,d.x))*.55*k;
 if(rv>0.){float a=fd(R*1.7);if(a>0.){vec2 pt=P/max(vec2(2.),floor(P/(R*6.5)+.5)),e=mod(f,pt)-pt*.5,r1=vec2(e.x,(d.y-R*2.6)*sg.y),r2=vec2((d.x-R*2.6)*sg.x,e.y),r=dot(r1,r1)<dot(r2,r2)?r1:r2;float l=length(r)/R;if(l<1.)sl+=r/R*1.25*a*smoothstep(1.02,.9,l);cav*=1.-.45*a*smoothstep(1.7,1.,l)*step(1.,l);}}
 sl+=(vec2(h,fract(h*7.3))-.5)*.045;return h;}
// marks of lathe and brush: they run along uv.x (round a wheel or shaft, along a plate). What is too fine to be seen from here goes into the roughness instead
void marks(vec2 uv,float sd,float k,inout Surf s){float a=fd(.010),b=fd(.05),c=fd(.35);float f1=a>0.?n2(vec2(uv.x*1.3+sd*9.,uv.y*240.))-.5:0.,f2=b>0.?n2(vec2(uv.x*.7+sd*5.,uv.y*46.))-.5:0.,f3=n2(vec2(uv.x*.22+sd*3.,uv.y*7.5+sd*11.))-.5;sl.y+=(f1*.16*a+f2*.10*b)*k;s.rough+=k*(f3*.20*c+f2*.09*b+.035*(1.-a));s.alb*=1.+k*(f2*.16*b+f3*.14*c);}
void metal(inout Surf s,vec3 f,float r0,float dirt,vec3 dc,float big,float med,float fine){float t=smoothstep(.30,.72,big*.62+med*.38+dirt*.35-vAe.y*.34),q=smoothstep(.35,.75,big*.5+med*.5+.12)*(1.-t);f*=mix(vec3(1.),vec3(.93,.80,.66),q*.55);s.alb=mix(f,dc,t*.8);s.metal=1.-t*.55;s.rough=mix(r0,.62,t)+.10*(fine-.5)+.05*q;por=.1;}
void material(int m,vec3 lp,vec3 wp,vec2 uv,float sd,float dist,inout Surf s){
 if(m==25)m=15;px=0.;sl=vec2(0.);cav=1.;por=.6;s.rough=.7;s.mir=0.;float ed=vAe.y,fr=uI.w+vK.w;vec3 N=s.n,Vw=normalize(uEye-wp),tint=uTint*(1.+vK.y);bool own=uTint.r+uTint.g+uTint.b>2.99;
 vec2 dx=dFdx(uv),dy=dFdy(uv);float ma=max(length(dx),length(dy)),mi=abs(dx.x*dy.y-dx.y*dy.x)/max(ma,1e-9);px=mix(ma,mi,.35);vec3 p1=dFdx(wp),p2=dFdy(wp);float ps=min(length(p1),length(p2))*1.3;
 vec3 o=lp+sd*vec3(31.,17.,53.);float fA=1.-smoothstep(.25,.9,ps*2.2),fB=1.-smoothstep(.25,.9,ps*14.),fC=1.-smoothstep(.25,.9,ps*90.);
 float big=n3(o*.9)*.62+n3(o*2.3)*.38,med=fB>0.?mix(.5,n3(o*7.)*.6+n3(o*17.)*.4,fB):.5,fine=fC>0.?mix(.5,n3(o*95.),fC):.5;
 float str=mix(.5,n2(vec2((o.x+o.z)*5.,o.y*.55)),fB)*smoothstep(.75,.2,abs(N.y)); // what the rain has washed down
 if(m==0){metal(s,vec3(.83,.56,.20),.26,.0,vec3(.20,.115,.040),big,med,fine);marks(uv,sd,1.,s);if(vPl.x>0.)s.alb*=.86+.24*plates(uv,vPl,sd,1.);}
 else if(m==17){metal(s,vec3(1.,.68,.26),.20,-.35,vec3(.42,.24,.08),big,med,fine);marks(uv,sd,.6,s);if(vPl.x>0.)s.alb*=.9+.2*plates(uv,vPl,sd,0.);}
 else if(m==1){metal(s,vec3(.80,.37,.22),.30,.05,vec3(.19,.085,.055),big,med,fine);marks(uv,sd,.8,s);{float z=n3(o*1.6+7.);s.alb*=mix(vec3(1.05,.84,.92),vec3(1.,1.12,.92),smoothstep(.3,.7,z));}if(vPl.x>0.)s.alb*=.82+.34*plates(uv,vPl,sd,1.);float g=smoothstep(.60,.80,str*.55+big*.35+(1.-vAe.x)*.5-ed*.3);s.alb=mix(s.alb,vec3(.10,.24,.19),g*.75);s.metal*=1.-g*.8;s.rough=mix(s.rough,.75,g);}
 else if(m==2){float h=vPl.x>0.?plates(uv,vPl,sd,0.):.5;s.alb=mix(vec3(.115,.245,.215),vec3(.20,.36,.31),med)*(.72+.5*big)*(.9+.2*h);float w=smoothstep(.62,.88,ed*.6+med*.5);s.alb=mix(s.alb,vec3(.30,.14,.085),max(w,.75*smoothstep(.62,.82,str*.6+(1.-big)*.4)));s.metal=w*.6;s.rough=.66+.12*(fine-.5);por=.35;}
 else if(m==3||m==15){vec3 b=m==3?vec3(.020,.024,.031)*(own?vec3(1.):tint*30.):tint;float h=vPl.x>0.?plates(uv,vPl,sd,1.):.5;s.alb=b*(.85+.3*h)*(.8+.4*med);s.rough=m==3?.44+.16*med:.24+.12*med;s.coat=m==15?.6:.25;
  float ru=smoothstep(.58,.80,big*.40+med*.42+(1.-cav)*.5+(1.-vAe.x)*.3+str*.12-(m==15?.13:.02)),w=smoothstep(.72,.95,ed*.62+med*.52)*(1.-ru);s.alb=mix(s.alb,mix(vec3(.13,.045,.018),vec3(.23,.095,.036),fine),ru*(m==15?.55:.75));s.rough=mix(s.rough,.88,ru);s.alb=mix(s.alb,vec3(.36,.35,.34),w*.8);s.metal=w*.85;s.rough=mix(s.rough,.34,w);s.coat*=1.-max(ru,w);por=.2;marks(uv,sd,.45,s);}
 else if(m==4){metal(s,vec3(.47,.48,.50),.28,.03,vec3(.14,.105,.080),big,med,fine);marks(uv,sd,1.,s);if(vPl.x>0.)s.alb*=.86+.24*plates(uv,vPl,sd,1.);}
 else if(m==5){s.alb=mix(vec3(.105,.036,.016),vec3(.27,.105,.038),med)*(.65+.7*big);if(vPl.x>0.)s.alb*=.8+.4*plates(uv,vPl,sd,1.);s.rough=.86;s.metal=.12;sl+=(vec2(med,fine)-.5)*.3*fB;por=.7;}
 else if(m==6){vec2 b=vec2(.235,.078),q=uv/b;float r=floor(q.y);q.x+=.5*mod(r,2.)+.06*h12(ivec2(int(r),5));vec2 c=floor(q),f=(q-c)*b,d=min(f,b-f),sg=vec2(f.x<b.x-f.x?1.:-1.,f.y<b.y-f.y?1.:-1.);float k=fd(.055),e=min(d.x,d.y),j=smoothstep(.0085,.0035,e),h=mix(.5,h12(ivec2(c)+ivec2(int(sd*13.),3)),k),h2=mix(.5,h12(ivec2(c.yx)+11),k);
  vec3 B=mix(vec3(.185,.058,.034),vec3(.335,.125,.070),h);B=mix(B,vec3(.070,.036,.034),smoothstep(.80,.92,h2)*.8);B*=(.72+.55*med)*(.72+.5*big);float jm=mix(.17,j,k);cav*=mix(1.,.62,j*k);s.alb=mix(B,vec3(.165,.140,.118)*(.7+.5*med),jm);
  sl-=sg*smoothstep(.014,.004,d)*.75*k*vec2(step(d.x,d.y+.004),step(d.y,d.x+.004));sl+=(vec2(h,h2)-.5)*.10*k+(vec2(fine,med)-.5)*.30*fd(.02);s.rough=.90;por=.85;}
 else if(m==7){vec2 b=vec2(.27,.19);float r=floor(uv.y/b.y),u=uv.x/b.x+.5*mod(r,2.)+.10*h12(ivec2(int(r),int(sd)+9)),k=fd(.13);vec2 c=vec2(floor(u),r),f=vec2(fract(u),fract(uv.y/b.y))*b;float h=h12(ivec2(c)+ivec2(int(sd*7.),1)),h2=h12(ivec2(c.yx)+23),lo=f.y-.012*(h2-.5);h=mix(.5,h,k);h2=mix(.5,h2,k);
  s.alb=mix(vec3(.034,.042,.058),vec3(.088,.092,.118),h)*(.75+.5*med);s.alb=mix(s.alb,vec3(.105,.080,.085),smoothstep(.84,.95,h2)*.7);s.alb=mix(s.alb,vec3(.050,.062,.026),.75*smoothstep(.60,.80,big*.7+med*.45-.12*h)*fB);
  float gap=min(f.x,b.x-f.x),up=smoothstep(b.y-.030,b.y-.002,f.y);cav*=1.-k*(.55*smoothstep(.007,.001,gap)+.62*up);sl+=k*vec2((h-.5)*.16,.085+(h2-.5)*.17);sl.y-=k*.9*smoothstep(.012,.002,lo);s.rough=.52+.2*(fine-.5);por=.55;}
 else if(m==8){vec2 b=vec2(.145,.115);float r=floor(uv.y/b.y);vec2 q=vec2(uv.x/b.x+.5*mod(r,2.)+.2*h12(ivec2(int(r),3)),uv.y/b.y),c=floor(q),f=(q-c-.5)*2.;float k=fd(.075),h=mix(.5,h12(ivec2(c)+5),k),l=pow(pow(abs(f.x),4.)+pow(abs(f.y),4.),.25),j=smoothstep(.80,.97,l);s.alb=mix(vec3(.065,.062,.066),vec3(.170,.155,.145),h)*(.7+.6*med);s.alb=mix(s.alb,vec3(.028,.024,.020),mix(.22,j,k));cav*=mix(.86,1.-.6*j,k);sl+=k*f*pow(l,2.)*.85+(h-.5)*.12*k;s.rough=.62;por=.6;s.alb*=mix(vec3(1.75,1.62,1.42),vec3(1.),uLit);/* dry and dusty by day */}
 else if(m==9){float w=vPl.x>0.?vPl.x:vPl.y>0.?.14:0.,h=.5,k=1.;if(w>0.){float q=uv.x/w,c=floor(q),f=(q-c)*w,d=min(f,w-f);k=fd(w*.12);h=mix(.5,h12(ivec2(int(c),int(sd*9.))),fd(w*.6));cav*=1.-.7*k*smoothstep(.007,.0015,d);sl.x-=k*(f<w*.5?1.:-1.)*smoothstep(.011,.002,d)*.6;}
  float g=mix(.5,n2(vec2(uv.x*85.+4.*n2(uv*vec2(5.,.9)+sd),uv.y*2.6+h*40.+sd*3.)),fd(.014)),g2=mix(.5,n2(vec2(uv.x*19.+h*9.,uv.y*.8+sd)),fd(.05));vec3 a=own?vec3(.215,.115,.058):tint;s.alb=a*(.52+.62*g2+.40*(g-.5))*(.82+.36*h);sl.x+=(g-.5)*.22;s.rough=.72-.18*g2;por=.6;if(fr>0.){s.coat=fr*.8;s.rough=mix(s.rough,.34,fr);s.alb*=1.-.25*fr;}}
 else if(m==12){float k=fd(.02);vec2 q=uv;if(vPl.x>0.){float h=plates(uv,vPl,sd,0.);s.alb=vec3(1.)*(.95+.1*h);}else s.alb=vec3(1.);vec3 a=own?vec3(.66,.585,.455):tint;if(uTint2.w>0.&&fract(uv.x*uTint2.w)>.5)a=uTint2.rgb;s.alb*=a*(.80+.25*big+.14*med);sl+=(vec2(n2(q*vec2(1.6,.7)+sd),n2(q*vec2(1.2,1.9)+sd+9.))-.5)*.34+(sin(uv*620.)*.10)*fd(.012);cav*=.88+.12*mix(1.,.5+.5*sin(uv.x*620.)*sin(uv.y*620.),fd(.012));s.rough=.92;s.thin=.5;por=.4;}
 else if(m==13){float h=.5;if(vPl.x>0.)h=plates(uv,vPl,sd,0.);vec3 a=own?vec3(.40,.355,.285):tint;s.alb=a*(.72+.28*big+.22*med)*(.88+.24*h);float pi=smoothstep(.70,.86,mix(.5,n3(o*42.),1.-smoothstep(.25,.9,ps*42.)));s.alb*=1.-.22*pi;cav*=1.-.12*pi;sl+=(vec2(med,fine)-.5)*.24*fB;s.rough=.86;por=.7;}
 else if(m==16){vec3 a=own?vec3(.40,.335,.245)*(1.+vK.y):tint;float cr=mix(0.,smoothstep(.90,.985,ridge2(uv*1.7+sd,3)*1.18),fd(.03));s.alb=a*(.80+.22*big+.14*med);s.alb*=1.-.35*cr;cav*=1.-.3*cr;sl+=(vec2(med,fine)-.5)*.14*fB;s.rough=.90;por=.7;}
 else if(m==23){s.alb=mix(vec3(.26,.095,.048),vec3(.40,.170,.088),fract(sd*.37+.3))*(.62+.45*med+.30*big);s.rough=.80;por=.8;sl+=(vec2(med,fine)-.5)*.2*fB;}
 else if(m==22){s.alb=vec3(.012,.012,.014)*(.8+.5*med);s.rough=.60;}
 else if(m==18){float k=fd(.02),w=fract(uv.y*21.+uv.x*30.),t=abs(w-.5)*2.;s.alb=vec3(.31,.215,.115)*(.75+.35*med)*mix(.85,1.-.42*t*t,k);sl+=k*vec2(.55,.45)*(w-.5)*1.6;s.rough=.92;}
 else if(m==14){float t=clamp(fr>0.?fr:.7,0.,1.),c=smoothstep(.42,.62,mix(.5,fbm3(o*3.1,4),fA)+.30*(t-.6));s.emit=warm(t*c+.18*t)*(.10+7.5*t*t*(.08+.92*c));s.alb=vec3(.045,.035,.032)*(1.-.5*c);s.rough=.85;}
 else if(m==19){s.emit=vec3(1.,.60,.235)*20.*uLit;s.alb=vec3(.6);s.rough=.4;}
 else if(m==20){vec2 q=(uv-vec2(.5,.45))*vec2(1.,1.25);float r=dot(q,q);s.emit=vec3(1.,.56,.20)*uLit*(.55+3.6*exp(-r*22.)+1.2*exp(-r*5.));s.alb=mix(vec3(.10,.12,.13),vec3(.22,.15,.08),uLit);s.rough=.12;s.coat=1.;}
 else if(m==10||m==11||m==21){s.rough=.05;por=0.;s.coat=1.;s.alb=vec3(.012,.016,.018);vec2 P=max(vPl,vec2(.3)),c=floor(uv/.42);sl+=(h22(ivec2(c)+int(sd*5.))-.5)*.035+(vec2(n2(uv*2.6+sd),n2(uv*2.6+sd+7.))-.5)*.030*fd(.3);}
 else if(m==24){s.alb=vec3(.010,.024,.026);s.rough=.07;s.mir=1.;por=0.;vec2 q=wp.xz,g=vec2(0.);for(int i=0;i<4;i++){float k=1.1*pow(1.9,float(i)),a=float(i)*2.4+.6;vec2 e=vec2(cos(a),sin(a));g+=e*cos(dot(q,e)*k+uT*sqrt(9.8*k)*.6+sin(dot(q,e.yx)*k*.37)*1.7)*.016*smoothstep(.35,.08,dist*k*.007);}s.n=normalize(vec3(g.x,1.,g.y));}
 else if(m==26){s.alb=(own?vec3(.075,.150,.035):tint)*(.6+.8*med);s.rough=.6;s.thin=.6;por=.3;}
 else if(m==27){ // the front of a house far away, its windows painted: uv.x along it, uv.y down from the eaves; vPl.x: width of a bay, vPl.y: wall + 4 * side + 16 * kind of house + 256 * storeys. The same windows are lit as on the near form (31b_city.js)
  int q=int(vPl.y+.5),wk=q&3,sd_=(q>>2)&3,hv=(q>>4)&15,F=q>>8;s.alb=wk==0?vec3(.232,.092,.056)*(.72+.55*med)*(.72+.5*big):wk==1?vec3(.40,.335,.245)*(.80+.22*big+.14*med):vec3(.40,.355,.285)*(.72+.28*big+.22*med);s.rough=.9;por=.75;
  float i=floor(uv.x/vPl.x),f=floor((uv.y-.45)/3.),x=abs(uv.x-(i+.5)*vPl.x),y=abs(uv.y-(f+.5)*3.+.025),e=max(px,.03),a=clamp((.52-x)/e+.5,0.,1.)*clamp((.825-y)/e+.5,0.,1.);a=mix(a*min(1.,1.04/e)*min(1.,1.65/e),1.716/(vPl.x*3.),smoothstep(1.,2.6,px));a*=step(0.,f)*step(f,float(F)-.5);
  int ii=int(i),fi=int(f);float lit=((ii*7+fi*13+sd_*29+hv*17)*(ii+3*fi+5))%23<7?1.:0.;lit=mix(lit,.3,smoothstep(1.2,3.,px));float bar=.86;s.alb=mix(s.alb,vec3(.41,.36,.29),clamp((.30-uv.y)/e+.5,0.,1.));
  s.emit=vec3(.70,.35,.105)*bar*a*lit*uLit;s.alb=mix(s.alb,mix(vec3(.016,.020,.024),vec3(.10,.08,.05),lit*uLit),a);s.rough=mix(s.rough,.16,a);por*=1.-a;}
 if(m==6||m==7||m==8||m==23||m==27)s.alb*=tint;
 vec3 r1=cross(p2,N),r2=cross(N,p1),T=r1*dx.x+r2*dy.x,Bt=r1*dx.y+r2*dy.y;float im=max(dot(T,T),dot(Bt,Bt));im=im>1e-24?inversesqrt(im):0.;T*=im;Bt*=im;
 if(m==11&&vPl.x<=0.){s.emit=vec3(1.,.55,.20)*2.3*uLit;s.alb=vec3(.10,.08,.05);}
 else if(m==11||(m==10&&uLit>0.)){ // a room behind the pane: back wall, side walls, curtains, a lamp
  vec2 P=max(vPl,vec2(.3));vec3 v=-vec3(dot(Vw,T),dot(Vw,Bt),dot(Vw,N));float h=fract(sin(sd*91.7+3.1)*437.5),h2=fract(h*17.3),h3=fract(h*53.9),D=1.3+1.6*h2;vec2 lo=vec2(-.5-.6*h,-.7),hi=P+vec2(.5+.6*h2,.6);v.z=min(v.z,-.02);vec2 tw=(mix(lo,hi,step(0.,v.xy))-uv)/(v.xy+sign(v.xy)*1e-4+1e-6);float tb=D/-v.z,t=min(tb,min(tw.x,tw.y));vec3 q=vec3(uv,0.)+v*t,L=vec3(P.x*(.2+.6*h3),P.y*(.55+.3*h2),-D*.55);
  vec3 wc=mix(vec3(.62,.34,.16),h3>.55?vec3(.34,.42,.30):vec3(.66,.26,.17),.55*h2),rc=wc*(t==tb?.9+.25*step(.5,fract(q.x*3.1))*step(q.y,P.y*.9):t==tw.y?(v.y<0.?.35:.95):.72);float dl=dot(q-L,q-L);rc*=.22+1.25/(.55+dl);if(t==tb){float sh=step(q.y,.55+.5*h2)*step(h3*P.x*.5,q.x)*step(q.x,h3*P.x*.5+.8);rc*=1.-.72*sh;}
  vec3 ld=normalize(L-vec3(uv,0.));float gl=pow(max(dot(ld,v),0.),900.)*6.+pow(max(dot(ld,v),0.),60.)*.55;rc+=vec3(1.,.66,.30)*gl;
  float cx=min(uv.x,P.x-uv.x)/P.x,cu=smoothstep(.02,-.02,cx-(.10+.16*h2)-.03*sin(uv.y*3.+sd))*step(.25,h),fo=.62+.38*sin(uv.x*46.+2.*sin(uv.y*1.7+sd));rc=mix(rc,vec3(.72,.42,.22)*fo*.55,cu*.88);rc=mix(mix(vec3(.40,.215,.095),vec3(.46,.30,.15),h),rc,fd(.55));s.emit=rc*(m==11?uLit:0.)*(1.55+.5*h)*vec3(1.,.80,.52);}
 // soot in the corners, washed streaks, rain (none under a roof)
 bool lamp=m==14||m==19||m==20;float sky=uWet>0.?smoothstep(.3,.95,l2room(wp).a):0.,so=uSoot*(lamp||m==21||m==15||m==24||m==26?0.:m==10||m==11?.25:m==23?mix(.12,.6,uLit):1.),s1=so*clamp((1.-vAe.x)*1.1+(1.-cav)*.35+.42*smoothstep(.35,.85,str*.6+big*.5)*step(abs(N.y),.9),0.,.85);s.alb=mix(s.alb,vec3(.017,.016,.017),s1*.72);s.emit*=1.-s1*.5;s.rough=mix(s.rough,.85,s1*.5*(1.-s.coat));
 float wt=clamp(uWet*sky+uI.z,0.,1.),up=smoothstep(-.05,.75,N.y),we=lamp||m==24?0.:wt*mix(.30,1.,up)*smoothstep(.12,.42,med*.5+big*.3+.45*up);s.alb*=1.-.48*we*por;float pud=m==8||m==13&&N.y>.9?wt*smoothstep(.46,.60,big*.62+.35*(1.-cav)+.1*med):0.;s.rough=mix(s.rough,.17,we*.85);s.rough=mix(s.rough,.035,pud);sl*=1.-.93*pud;s.alb*=1.-.45*pud;s.coat=max(s.coat,max(we*.55,pud));
 s.rough=clamp(s.rough+min(.35,length(fwidth(N))*.35),.035,1.);s.ao*=vAe.x*cav;if(m==24)return;N=normalize(N-T*sl.x-Bt*sl.y);if(dot(N,Vw)<.02)N=normalize(N+Vw*(.02-dot(N,Vw)));s.n=N;}`;
L2.LIT=`uniform sampler2D uLG,uLD;uniform vec3 uLO; // lamps: a net of places round the eye, each with its list | the lamps | corner of the net and width of a mesh
bool l2lamp(vec3 p,int i,out vec4 a,out vec4 c){ivec2 g=ivec2(floor((p.xz-uLO.xy)/uLO.z));if(any(lessThan(g,ivec2(0)))||any(greaterThanEqual(g,ivec2(64))))return false;float id=texelFetch(uLG,ivec2(g.x*6+(i>>2),g.y),0)[i&3];if(id<0.)return false;a=texelFetch(uLD,ivec2(int(id),0),0);c=texelFetch(uLD,ivec2(int(id),1),0);return true;}
vec3 l2lamps(vec3 p,vec3 n){vec3 r=vec3(0.);vec4 a,c;for(int i=0;i<24;i++){if(!l2lamp(p,i,a,c))break;vec3 d=a.xyz-p;float q=dot(d,d),w=clamp(1.-q/(a.w*a.w),0.,1.);if(w<=0.)continue;r+=c.rgb*w*w/(q+c.w)*clamp(dot(n,d)/sqrt(q)*.75+.25,0.,1.);}return r;}
float l2ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.1416*d*d+1e-6);}
// what a surface mirrors: the sky, and low down the dark edge of the town (not high up in the air)
vec3 l2env(vec3 d,float r,vec3 p){vec3 c=pano(d,r*5.5);float t=1.-smoothstep(140.,300.,p.y);if(t>0.){float az=atan(d.x,-d.z),b=.05+.24*r,h=.05+.10*n2(vec2(az*9.+20.,3.))+.05*step(.62,n2(vec2(az*31.+90.,9.)))*(1.-r);c=mix(c,mix(uGnd,uHor,.22),t*.85*(1.-smoothstep(h-b,h+b,d.y))*smoothstep(-1.2,-.1,d.y));}return c;}
vec3 l2lit(Surf s,vec3 p,vec3 v){vec3 n=s.n,F0=mix(vec3(.04),s.alb,s.metal),df=s.alb*(1.-s.metal);float al=max(s.rough*s.rough,.004),nv=clamp(dot(n,v),.02,1.),nl=dot(n,uSun),sh=nl>0.||s.thin>0.?(s.thin>0.?l2sun(p+uSun*.15,uSun):l2sun(p,n)):0.;nl=clamp(nl,-1.,1.);vec4 R=l2room(p);vec3 r=reflect(-v,n),am=l2amb(n)*R.a+R.rgb;
 vec4 ab=s.rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a4=min(ab.x*ab.x,exp2(-9.28*nv))*ab.x+ab.y;vec2 AB=vec2(-1.04,1.04)*a4+ab.zw;float so=clamp(pow(nv+s.ao,s.rough*s.rough*8.+1.)-1.+s.ao,0.,1.);
 vec3 c=df*am*s.ao+(l2env(r,s.rough,p)*R.a+R.rgb*(.6+.5*r.y))*(F0*AB.x+AB.y)*so;if(s.coat>0.)c+=(l2env(r,.06,p)*R.a+R.rgb*(.6+.5*r.y))*(.04+.75*pow(1.-nv,5.))*s.coat*so*.7;
 vec3 h=normalize(v+uSun),F=F0+(1.-F0)*pow(1.-max(dot(h,v),0.),5.);float d=max(nl,0.);c+=uSunC*sh*(df*.318*(d+s.thin*max(-nl,0.)*.9)+F*min(l2ggx(max(dot(n,h),0.),al)*.25/max(.10,mix(nv,1.,.35)),24.)*d*mix(1.,s.ao,.5));
 if(s.mir>0.)c=mix(c,df*am*s.ao+(F0+(1.-F0)*pow(1.-nv,5.))*l2mirror(p,n,s.rough)+uSunC*sh*max(nl,0.)*F*min(l2ggx(max(dot(n,h),0.),max(al,.03))*.25/max(.08,nv),24.),s.mir);
 vec4 a,k;for(int i=0;i<24;i++){if(!l2lamp(p,i,a,k))break;vec3 e=a.xyz-p;float q=dot(e,e),w=clamp(1.-q/(a.w*a.w),0.,1.);if(w<=0.)continue;e/=sqrt(q);float l=dot(n,e),b=al+.03/sqrt(q+.02);vec3 g=normalize(e+v),f=F0+(1.-F0)*pow(1.-max(dot(v,g),0.),5.);c+=k.rgb*w*w/(q+k.w)*(df*(clamp(l*.92+.08,0.,1.)+s.thin*max(-l,0.)*.6)*mix(s.ao,1.,.3)+f*(1.+s.coat)*min(l2ggx(max(dot(n,g),0.),b)*.25,14.)*clamp(l*3.,0.,1.)*max(l,.15)*mix(1.,s.ao,.6));}
 return c+s.emit;}
`;
// the lamps of this picture into a net of 64 x 64 meshes round the eye: every place knows the lamps that reach it, up to 24; 512 in all
{let G,D_;const cs=8,N=64;
KIT.lampNet=(L,eye)=>{const ox=(floor(eye[0]/cs)-N/2)*cs,oz=(floor(eye[2]/cs)-N/2)*cs,g=new Float32Array(N*6*N*4).fill(-1),d=new Float32Array(512*2*4),cl=[];
 // far lamps go dim before they drop out, so none jumps on or off
 L=L.map(q=>({q,d:V.len(V.sub(q.p,eye))})).sort((a,b)=>a.d-b.d);const end=L.length>512?L[512].d:1e9;L.slice(0,512).forEach(({q,d:e},i)=>{const r=q.r||12,f=min(1,(end-e)/(end*.12));d.set([...q.p,r],i*4);d.set([q.col[0]*f,q.col[1]*f,q.col[2]*f,q.soft||.12],(512+i)*4);const w=max(...q.col)*f*r;const c=(v,o)=>floor((v-o)/cs);
  for(let z=max(0,c(q.p[2]-r,oz));z<=min(N-1,c(q.p[2]+r,oz));z++)for(let x=max(0,c(q.p[0]-r,ox));x<=min(N-1,c(q.p[0]+r,ox));x++){const dx=max(0,abs(q.p[0]-ox-(x+.5)*cs)-cs/2),dz=max(0,abs(q.p[2]-oz-(z+.5)*cs)-cs/2),k=z*N+x;if(dx*dx+dz*dz<=r*r)(cl[k]||=[]).push([w,i]);}});
 // more than 24 at one place: the weakest stay out, the same ones in every picture
 cl.forEach((l,k)=>{if(l.length>24){l.sort((a,b)=>b[0]-a[0]);l.length=24;}const x=k%N,z=(k-x)/N;l.forEach((q,j)=>g[(z*N*6+x*6+(j>>2))*4+(j&3)]=q[1]);});KIT.lampLoad=[L.length,cl.reduce((a,l)=>max(a,l.length),0)];
 if(!G){const t=(w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,w,h);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);return t;};gl.activeTexture(gl.TEXTURE0);G=t(N*6,N);D_=t(512,2);}
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,G);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,N*6,N,gl.RGBA,gl.FLOAT,g);gl.bindTexture(gl.TEXTURE_2D,D_);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,512,2,gl.RGBA,gl.FLOAT,d);return{uLG:G,uLD:D_,uLO:[ox,oz,cs]};};}
L2.kitU=(n,cam,D)=>({...KIT.lampNet(D.lamp,cam.pos),uWet:KIT.wet(n),uSoot:KIT.soot(n),uLit:KIT.lit(n)});
KIT.gpu=g=>L2.mesh(g);
// many equal ones that stand still: [{m, seed, tint (share lighter or darker), free}...] or matrices
KIT.instances=(L,o)=>L2.set(L.map(q=>q.length===16?{m:q}:{m:q.m,k:q.k||[q.seed||0,q.tint||0,0,q.free||q.glow||0]}),o);
// the lamps of a kit mesh at m, lit by the hour: call it in frame. o: col, r, k factor, glow size (0 none)
KIT.lamps=(c,mesh,m,n=c.n,o={})=>{const l=KIT.lit(n)*(o.k??1);if(l<=.003)return;const q=o.col||[16,9,3.5];for(const p of mesh.lamps){const w=m?M.pt(m,p):p;c.lamp({p:w,col:V.mul(q,l),r:o.r||13});if(o.glow!==0)c.glow({p:w,r:o.glow||.8,col:V.mul(q,l*.03)});}};
