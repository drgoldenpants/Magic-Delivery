// ---------- the game: do_washing. She glides over the fence to the washing on the line and pegs a postcard between the cloths; the wind of her broom takes the white sheet off its pegs, it sails over her and settles on the cat ----------
// (a ghost with two ears), she hops over the line, the sheet slides off the cat and stays on the line. Then comes the start of the film.
// n: picture of the branch; c(n): the film's clock (scene picture 7500+c); h(n): the film picture of her pose, dress and hair, it waits before the crouch until she is done.
// All places are where she is DRAWN (EYEBACK, 69g): what she touches stands in the world. R right along the line, N across it (away from the start), y up; measured from the gap in the washing above which she stops.
{const ID='do_washing',B=165,A0=7500,LA=134,END=252,g5=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*t*(t*(t*6-15)+10);},hump=(a,b,c,d,x)=>g5(a,b,x)*(1-g5(c,d,x)),n_=V.norm,add=V.add,sub=V.sub,mul=V.mul,mad=V.mad;
 const G=globalThis.GAMEWASH=globalThis.GAMEWASH||{},T=G.T={N:LA+END-205+1,LA,HOVER:46,TAKE:20,PEG:55,OFF:61,LIFT:58,LAND:78,POP:111,HANG:117};
 // ---- the clocks
 const table=(N,rate,a)=>{const q=[a];for(let i=0;i<N*8;i++)q.push(q[i]+rate((i+.5)/8)/8);return q;},read=(q,n)=>{const i=clamp(n*8,0,q.length-1.001),k=i|0;return mix(q[k],q[k+1],i-k);};
 const shape=n=>g5(0,16,n)*(1-g5(LA-22,LA,n));let LOW=0;{const s=table(LA,shape,0).at(-1);LOW=1-(LA-(205-B))/s;}const CT=table(T.N+4,n=>1-(1-LOW)*shape(n),B),c=n=>n<=0?B+n:read(CT,n);
 const H1=104,H2=LA+12,h1=183,rH=.03,h=G.h=n=>{const v=c(n);if(n<=30)return v;if(n>=H2)return v;const s=30,vs=c(30);if(n<H1){const t=(n-s)/(H1-s),L=H1-s,r0=LOW*1;return herm(vs,r0*L,h1,rH*L,t);}const L=H2-H1;return herm(h1,rH*L,c(H2),L,(n-H1)/L);},
  herm=(p,v,q,w,t)=>{const a=t*t,b=a*t;return p*(2*b-3*a+1)+v*(b-2*a+t)+q*(3*a-2*b)+w*(b-a);};
 G.c=c;
 const on=()=>{const n=GAME.at(ID);return n!=null&&n<T.N-1;},cur=()=>GAME.at(ID);
 // ---- the line (38f_farm.js), its cloths, the frame everything is measured in
 const LA0=[2.4,1.85,-9.4],LB0=[5.,1.85,-7.6],line=u=>{const p=V.mix(LA0,LB0,u);p[1]-=.09*sin(u*PI);return p;},R=n_(sub(LB0,LA0)),N_=[R[2],0,-R[0]],UP=[0,1,0],YAW=Math.atan2(N_[0],-N_[2]),GAP=.71,CARD=.575,O0=(()=>{const p=line(GAP);return[p[0],0,p[2]];})(),
  at=(x,y,z)=>mad(mad([O0[0],y,O0[2]],R,x),N_,z),rel=p=>{const d=sub(p,O0);return[V.dot(d,R),p[1],V.dot(d,N_)];};
 Object.assign(G,{line,rel});
 // ---- her way while it is her own: x along the line, height, z across it
 const WAY=[[40,0,1.75,-.15],[88,0,1.75,-.15],[94,.01,1.75,-.25],[106,.06,2.42,-.08],[114,.12,2.52,.50],[122,.15,2.45,1.03],[LA,.18,2.36,2.05],[LA+8,.20,2.33,2.85]];
 const own=n=>{const k=spline(WAY,clamp(n,40,LA+8)),b=1-g5(LA-12,LA,n);return at(k[0]+.012*sin(n*.071+1)*b,k[1]+(.012*sin(n*.093)+.006*sin(n*.171+1))*b,k[2]+.010*sin(n*.06)*b);};
 const turn=(yaw,pit,roll)=>M.mul(M.ry(-yaw),M.mul(M.rx(pit),M.rz(roll))),NOSE=[[0,.24],[34,.20],[46,.10],[86,.10],[94,.16],[104,.30],[114,.14],[122,.10],[LA,.20],[400,.20]];
 const ownRot=n=>turn(YAW+.05*hump(24,44,60,76,n)*-1,spline(NOSE,n)[0]+.10*hump(4,16,20,40,n)*-1,-.16*hump(4,18,22,42,n)+.03*sin(n*.08)*hump(30,50,LA-20,LA-4,n)+.05*hump(94,104,108,120,n));
 // ---- the film's own
 let film=0;const S=SCENES.T,F0=G.film||={cam:TAKEOFF.cam,her:TAKEOFF.her,pos:TAKEOFF.pos,item:S.item,frame:S.frame};
 const asFilm=fn=>{const k=film;film=1;try{return fn();}finally{film=k;}};
 // fn as it is at the film's picture x: with the step of the eye that belongs to x (EYEBACK, SWING), not to the picture that is being drawn
 const atPic=(x,fn)=>{const s=SWING,v=EYEBACK.v;return EYEBACK.then(v==null?0:TEMPO.at(x)-TEMPO.at(v),()=>{SWING=EYEBACK.swing(swingOf('T',A0+x),'T');try{return asFilm(fn);}finally{SWING=s;}});},bare=fn=>{const k=[SWING,CAMX,CAMO];SWING=CAMX=CAMO=null;try{return fn();}finally{[SWING,CAMX,CAMO]=k;}};
 const fcam=x=>memo('k'+x+'|'+(EYEBACK.v==null),()=>atPic(x,()=>F0.cam(A0+x))),MS=new Map(),memo=(k,fn)=>{if(MS.has(k))return MS.get(k);if(MS.size>600)MS.clear();const r=fn();MS.set(k,r);return r;};
 const Q=m=>quat([...Array.from(m).slice(0,12),0,0,0,1]),P3=m=>[m[12],m[13],m[14]];
 // where the film draws her at its picture x
 const fher=x=>memo('h'+x+'|'+(EYEBACK.v==null),()=>atPic(x,()=>{const k=F0.cam(A0+x),it=F0.item.call(S,A0+x,k,k,0);return EYEBACK.put(it.m,k);}));
 // from the start on: the way of the film and what is still between the two, which goes softly to nothing
 const rest=(a,va,n)=>{const L=T.N-3-LA,t=clamp((n-LA)/L),h1_=t-6*t**3+8*t**4-3*t**5,k=1-g5(0,1,t);return add(mul(a,k),mul(va,L*h1_));};
 const LT={},later=(mine,theirs,key)=>{const o=LT[key]||={},e=.5;if(!o.a){o.a=sub(mine(LA),theirs(LA));o.v=mul(sub(sub(mine(LA+e),mine(LA-e)),sub(theirs(LA+e),theirs(LA))),1/(2*e));}return n=>add(theirs(n),rest(o.a,o.v,n));};
 const D=G.D=n=>{if(n<=0||n>=T.N-3)return fher(c(n));const f=fher(c(n));let p,q;if(n<LA){const w=g5(0,T.HOVER,n);p=V.mix(P3(f),own(n),w);p=mad(p,UP,.22*sin(PI*w)**2);q=slerp(Q(f),Q(ownRot(n)),g5(0,T.HOVER-8,n));}
  else{p=later(own,m=>P3(fher(c(m))),'oh')(n);q=slerp(Q(ownRot(n)),Q(f),g5(LA-2,T.N-5,n));}return unquat(q,p);};
 // ---- the eye
 const EO=[[40,-.24,.74,-1.95],[54,-.32,.72,-1.72],[62,-.30,.76,-1.80],[74,-.18,.86,-2.20],[84,-.10,.88,-2.26],[98,.10,.86,-2.30],[116,.34,.76,-2.40],[LA,.46,.62,-2.50],[LA+8,.46,.62,-2.55]],EA=[[40,-.10,.20,.30],[54,-.17,.22,.30],[62,-.15,.22,.30],[74,-.06,.24,.20],[84,-.04,.20,.20],[98,-.02,.22,.30],[116,0,.26,.5],[LA,0,.34,1.2],[LA+8,0,.34,1.2]];
 const eyeP=n=>{const a=[0,0,0];let s=0;for(let i=-3;i<=3;i++){const w=4-abs(i),p=own(n+i);for(let k=0;k<3;k++)a[k]+=w*p[k];s+=w;}const o=mul(a,1/s),e=spline(EO,n),g=spline(EA,n);return{p:mad(mad(mad(o,R,e[0]+.02*sin(n*.05)),UP,e[1]+.012*sin(n*.067+1)),N_,e[2]),t:mad(mad(mad(o,R,g[0]),UP,g[1]),N_,g[2]),};};
 const look=d=>{const y=Math.atan2(d[0],-d[2]),p=Math.asin(clamp(d[1],-1,1));return M.mul(M.ry(-y),M.rx(p));},eyeR=n=>{const e=eyeP(n);return look(n_(sub(e.t,e.p)));};
 const eye=G.eye=n=>{if(n<=0||n>=T.N-3)return asFilm(()=>F0.cam(A0+c(n)));const f=fcam(c(n));let p,q,F;if(n<LA){const w=g5(0,T.HOVER,n);p=mad(V.mix(f.pos,eyeP(n).p,w),UP,.26*sin(PI*w)**2);q=slerp(Q(f.w),Q(eyeR(n)),g5(0,T.HOVER,n));F=mix(f.F,1.60,g5(0,T.HOVER,n));}
  else{p=later(m=>eyeP(m).p,m=>fcam(c(m)).pos,'oe')(n);const w=g5(LA-1,T.N-5,n);q=slerp(Q(eyeR(n)),Q(f.w),w);F=mix(1.60,f.F,w);}return bare(()=>mkCam(unquat(q,[0,0,0]),p,F,.05,60000));};
 // her place as the film reckons it: drawn, it comes to stand at D
 const unput=(m,k)=>{const q=EYEBACK.at(EYEBACK.v);if(!q)return m;const X=k.step||SWING&&SWING.step;let r=M.mul(camTurn([q[1],q[2],0]),M.mul(M.invRigid(k.w),m)).slice();for(let e=12;e<15;e++)r[e]/=1+q[0];if(X)r=M.mul(M.invRigid(X),r);return M.mul(k.w,r);},edge=n=>n<=0||n>=T.N-3,
  off=x=>memo('o'+x+'|'+(EYEBACK.v==null),()=>atPic(x,()=>{const k=F0.cam(A0+x);return M.mul(M.invRigid(F0.item.call(S,A0+x,k,k,0).m),F0.her(A0+x));}));/* light and dust take her a little beside where the film draws her */
 let NOW=null;const nof=f=>NOW.n+(f-NOW.f);
 const act=()=>NOW&&!film;
 TAKEOFF.cam=function(f){return act()?eye(nof(f)):F0.cam(f);};TAKEOFF.her=function(f){if(!act())return F0.her(f);const n=nof(f);return edge(n)?asFilm(()=>F0.her(A0+c(n))):M.mul(unput(D(n),eye(n)),off(c(n)));};TAKEOFF.pos=function(f){return act()?P3(TAKEOFF.her(f)):F0.pos(f);};
 S.frame=function(f,t){if(!on())return F0.frame.call(this,f,t);if(!G.warm){G.warm=1;asFilm(()=>{for(const x of[7590,7690,7701,7760]){const k=F0.cam(x);F0.item.call(this,x,k,k,t);}});}NOW={n:cur(),f};G.NOW=NOW;try{return F0.frame.call(this,f,t);}finally{NOW=null;}};
 // ---- she
 S.item=function(f,k,pk,t){if(!act())return F0.item.call(this,f,k,pk,t);const n=NOW.n,it=asFilm(()=>F0.item.call(this,A0+h(n),k,pk,t));if(!edge(n)){it.m=unput(D(n),k);it.pm=unput(D(n-.5),pk);}
  it.P=body(it.P,n,D(n));it.P0=body(it.P0,n-.5,D(n-.5));it.wash=n;return it;};
 // the way of the left hand (where thumb and finger meet, in her space): from the stick to the pocket before her, out with the card, to the line, back. fingers a, palm b
 const PK=[-.10,.20,.02],RD=[-.29,.36,-.10],CP=mad(mad(line(CARD),UP,.004),N_,-.014);
 const EASE=[18,20,12,2,24,25,14,0,30,29,15,-1,36,33,17,-2,6,8,6,8,3],PINCH=[40,40,15,2,50,46,18,0,56,52,20,-1,60,54,22,-2,14,10,9,15,15];
 const body=(P,n,m)=>{const o={...P},w=g5(8,20,n)*(1-g5(T.OFF+3,T.OFF+20,n));if(o.hpitch==null)o.hpitch=o.lean*.62;const r=hump(34,T.PEG-3,T.OFF,T.OFF+16,n),sh=hump(80,86,97,108,n),jump=hump(88,94,96,108,n);
  o.lean+=.42*r+.10*jump;o.hpitch+=-.10*r-.04*jump+.10*sh;o.twist=(o.twist||0)-.05*r;o.side=(o.side||0)-.05*r;o.hyaw=(o.hyaw||0)*(1-r)-.30*r-.10*sh;o.hroll=(o.hroll||0)-.05*r;
  if(w>0){const J=RIGDATA,O=RIG.pose({...o,handL:null,handR:null}),mh=O[BONE.haL],q=J.haL,iv=M.invRigid(m),tgt=M.pt(iv,CP),u=g5(T.TAKE+2,T.TAKE+12,n),v=g5(T.PEG-15,T.PEG,n),a=n_([-.18,.30,-.92]),b=n_([.92,.22,.10]);
   let goal=V.mix(V.mix(PK,RD,u),tgt,v);goal=mad(goal,[0,1,0],.05*sin(PI*v));{const d=g5(T.OFF,T.OFF+6,n);goal=add(goal,[-.02*d,.05*d,.07*d]);}
   const k=clamp(g5(9,T.TAKE,n)-g5(T.OFF-1,T.OFF+4,n)),fx={k:EASE.map((e,i)=>mix(e,PINCH[i],k))};let p=goal;const wr=M.pt(mh,J.wrL);
   for(let i=0;i<4;i++){const h_={p,a,b,w:1,fx},g=GAMEFLOWERS.grip({...o,handL:h_,liftL:1,poleL:[-.75,-.45,.45]});p=add(p,sub(goal,g.p));}
   const e=sin(PI*w);o.handL={p:mad(mad(V.mix(wr,p,w),[1,0,0],-.05*e),[0,1,0],.01*e),a:n_(V.mix(M.dir(mh,q.slice(0,3)),a,w)),b:n_(V.mix(M.dir(mh,q.slice(4,7)),b,w)),w,fx};o.liftL=1;o.poleL=n_(V.mix(o.poleL||[-.45,-.2,.75],[-.75,-.45,.45],w));}
  return o;};
 // ---- the washing: the film's cloths, in the wind of her broom. A cloth is a sheet of 6 x 6 pieces as in the film; tm: its own time, lift as in cloth() there
 const LIST=[[.05,.22,1.05,[244,240,230]],[.25,.36,.68,[214,70,58]],[.41,.55,.88,[84,132,190]],[.60,.67,.58,[246,200,80]],[.72,.93,1.0,[232,226,214]]],SHEET=4;
 const ringAt=(p,f)=>{const d=Math.hypot(p[0],p[2]);let s=0;for(const[r,k]of TAKEOFF.ring(f)){const x=(d-r)/(.6+r*.08);s+=k*Math.exp(-x*x)*(x<0?1:.8);if(d<r)s+=k*.3*Math.exp(-(r-d)*.12);}return s;},breeze=(p,f)=>clamp(.06+.18*sstep(7600,7690,f)+ringAt(p,f)*.75,0,1.25);
 const blow=(i,n)=>{const m=i===2||i===3?1:i===SHEET?.8:.55;return m*(.20*hump(26,42,48,66,n)+.42*hump(T.LIFT-6,T.LIFT+3,T.LIFT+6,T.LIFT+26,n)+.62*hump(100,110,114,130,n))+.05*g5(20,44,n)*sin(n*.17+i);};
 const hang=(i,n)=>{const[u0,u1,len]=LIST[i],f=A0+min(c(n),204),t=(A0+B+n)/30,wv=u=>{const p=V.mix(LA0,LB0,u);p[1]+=-.09*sin(u*PI)+sin(t*7+u*6)*.015*breeze(LA0,f);return p;},a=wv(u0),b=wv(u1),d=Math.hypot(a[0],a[2]),out=[a[0]/d,0,a[2]/d],l=clamp(breeze(a,f)*1.05+blow(i,n),0,1.02),ph=i*2;
  return(u,w)=>{const an=l*1.45+sin(t*9+ph+w*5+u*2.3)*(.05+.32*l)*w;return add(add(V.mix(a,b,u),[0,-cos(an)*len*w,0]),mul(out,sin(an)*len*w+sin(t*6+ph+u*7)*.02*w));};};
 // ---- the white sheet once it is off its pegs: a net of points with threads that do not stretch; the wind carries it on a way of its own to above the cat, there it is let go and falls on what it finds
 const NX=19,NY=27,S0=T.LIFT-10,WIDE=.21*V.len(sub(LB0,LA0)),LONG=1.0;
 // what it can lie on, in her space: [x, y, z, radius]
 const catHead=n=>{return .34*hump(83,86,90,93,n)*sin((n-83)*1.0)+.30*hump(96,99,103,106,n)*sin((n-96)*1.05);};
 const BALLS=n=>{const y=catHead(n),up=.035*hump(T.POP-6,T.POP,T.POP+8,T.POP+22,n),o=[];const cx=-.004,cz=.735,hy=.312+up,put=(x,yy,z,r)=>{const co=cos(y),s=sin(y);o.push([cx+co*x+s*z,hy+yy,cz-s*x+co*z,r]);};
  put(0,0,0,.082);put(0,-.012,-.055,.055);for(const s of[-1,1]){put(s*.042,.070,.004,.026);put(s*.050,.098,.006,.020);}o.push([cx,.19+up*.5,.755,.078],[cx,.115,.79,.088],[-.03,.10,.87,.07],[-.09,.10,.90,.075],[-.13,.13,.90,.08],[-.155,.18,.885,.078],[-.165,.225,.87,.065]);
  for(let z=.60;z<1.75;z+=.12)o.push([0,-.035-.0*z,z,.075+.055*sstep(.7,1.5,z)]);o.push([0,.33,.40,.165],[0,.50,.34,.165],[-.03,.72,.10,.175],[0,.12,.40,.16]);return o;};
 const FLY=[[S0,.41,0,0,0],[T.LIFT,.41,0,0,0],[T.LIFT+6,.34,2.34,.26,.16],[T.LIFT+11,.16,2.86,-.30,.10],[T.LIFT+15,.03,2.80,-.92,.02],[T.LAND-1,0,2.40,-1.10,0],[T.LAND+8,0,2.2,-1.10,0]];   // middle: x, height, z; tilt of the sheet
 let CL=null;const sim=()=>{if(CL)return CL;const E=[],n0=NX*NY,X=new Float64Array(3*n0),Y=new Float64Array(3*n0),id=(i,j)=>j*NX+i,dx=WIDE/(NX-1),dy=LONG/(NY-1),C_=[],BEND=.15;CL={X:E};
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const L=(a,b,r,s)=>{if(a<NX&&b<NY&&a>=0)C_.push([id(i,j),id(a,b),r,s,s===BEND]);};L(i+1,j,dx,1);L(i,j+1,dy,1);L(i+1,j+1,Math.hypot(dx,dy),.35);L(i-1,j+1,Math.hypot(dx,dy),.35);L(i+2,j,2*dx,BEND);L(i,j+2,2*dy,BEND);}
  const put=(h_,A)=>{for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const p=h_(i/(NX-1),j/(NY-1)),k=3*id(i,j);A[k]=p[0];A[k+1]=p[1];A[k+2]=p[2];}};
  put(hang(SHEET,S0),X);put(hang(SHEET,S0-1/12),Y);E.push(Float32Array.from(X));const SUB=12,G_=9.8/900/SUB/SUB;
  for(let s=1;s<=(T.N-S0)*SUB;s++){const n=S0+s/SUB,m=D(n),mp=D(n-1/SUB),iv=M.invRigid(m),mv=M.mul(mp,iv),go=M.mul(m,M.invRigid(mp)),carry=g5(T.LIFT+1,T.LIFT+7,n)*(1-g5(T.LAND-5,T.LAND+1,n)),free=g5(T.LIFT-1,T.LIFT+2,n),k=spline(FLY,n),mid=at(k[0],k[1],k[2]),hg=hang(SHEET,n),slide=g5(T.POP-3,T.POP+5,n),on_=g5(T.HANG-5,T.HANG+10,n),bl=BALLS(n);
   // the pegs: the left one goes first
   const pin=i=>{const t=i/(NX-1);return n<T.LIFT+3*t;};
   for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const q=3*id(i,j),u=i/(NX-1),w=j/(NY-1),drag=mix(.004,.09,carry);let ax=0,ay=-G_*mix(1,.62,g5(T.LAND-8,T.LAND,n)*(1-g5(T.LAND+6,T.LAND+12,n))),az=0;
     const vx=X[q]-Y[q],vy=X[q+1]-Y[q+1],vz=X[q+2]-Y[q+2];Y[q]=X[q];Y[q+1]=X[q+1];Y[q+2]=X[q+2];
     // where the wind wants it: hanging as in the film, then level and rippling on its way over her
     const h_=n<T.LIFT+8?hg(u,w):null,ri=.035*sin(w*7-n*.62+u*2)+.05*sin(PI*u)*sin(PI*w);let tg=h_;if(carry>0){const L=w-.5,a=(u-.5)*WIDE,q_=PI/2*g5(T.LIFT+4,T.LIFT+16,n),e=mad(mad(mad(mid,R,a*cos(q_)-L*LONG*sin(q_)),N_,a*sin(q_)+L*LONG*cos(q_)),UP,L*LONG*sin(k[3])+ri);tg=h_?V.mix(h_,e,g5(T.LIFT,T.LIFT+7,n)):e;}
     const pull=max(mix(.02,0,free),.03*carry);X[q]+=vx*(1-drag)+ax;X[q+1]+=vy*(1-drag)+ay*(1-carry);X[q+2]+=vz*(1-drag)+az;
     if(tg&&pull>0)for(let e=0;e<3;e++)X[q+e]+=(tg[e]-X[q+e])*pull*3;
     // the wind of the ride draws it back off the cat
     if(slide>0&&on_<1){const d=slide*(1-on_)*G_*.9;X[q]-=N_[0]*d;X[q+2]-=N_[2]*d;X[q+1]+=.45*d*(1-w);}
     // and it comes to rest over the line
     if(on_>0){const y=(u-.5)*WIDE,sd=Math.sign(y)*min(1,abs(y)/.03),p=add(at(.30-(w-.5)*LONG*.97,line(.805)[1]-abs(y)+.012,0),mul(N_,sd*(.012+.03*abs(y)+.02*sin(w*13+n*.2)*abs(y))));for(let e=0;e<3;e++)X[q+e]+=(p[e]-X[q+e])*.014*on_;}}
   for(let it=0;it<10;it++){for(const[a,b,r,st,bd]of C_){const p=3*a,q=3*b,x=X[q]-X[p],y=X[q+1]-X[p+1],z=X[q+2]-X[p+2],l=Math.hypot(x,y,z)||1e-6;if(bd&&l>=r)continue;const e=(l-r)/l*.5*st;X[p]+=x*e;X[p+1]+=y*e;X[p+2]+=z*e;X[q]-=x*e;X[q+1]-=y*e;X[q+2]-=z*e;}
    for(let i=0;i<NX;i++)if(pin(i)){const p=hg(i/(NX-1),0),q=3*i;X[q]=p[0];X[q+1]=p[1];X[q+2]=p[2];}
    if(n>T.LIFT+4&&on_<1&&it%3===0||it===9)for(let v=0;v<n0;v++){const q=3*v;let p=M.pt(iv,[X[q],X[q+1],X[q+2]]),hit=0;for(const b of bl){const d=[p[0]-b[0],p[1]-b[1],p[2]-b[2]],r=b[3]+.014,l=Math.hypot(...d);if(l<r){const e=(r-l)/(l||1e-6);p=mad(p,d,e);hit=1;}}
      if(hit){const w=M.pt(m,p);if(it===9){/* it grips the fur: what lies on the cat stays where it lies */const k_=M.pt(go,[Y[q],Y[q+1],Y[q+2]]),gr=.80*(1-slide)*g5(T.LAND-6,T.LAND+4,n);for(let e=0;e<3;e++)w[e]=mix(w[e],k_[e],gr);const o=M.pt(mv,w),fr=mix(.25,.9,1-slide);for(let e=0;e<3;e++)Y[q+e]=mix(Y[q+e],o[e],fr);}X[q]=w[0];X[q+1]=w[1];X[q+2]=w[2];}}
   }
   if(s%(SUB/2)===0)E.push(Float32Array.from(X));}
  return CL;};G.sim=sim;Object.defineProperty(G,'reset',{configurable:true,value:()=>{CL=null;MS.clear();}});
 // corners [place, normal, colour, kind] of a net, both sides alike
 const V13=(o,p,q,nn,col,k)=>o.push(p[0],p[1],p[2],nn[0],nn[1],nn[2],col[0]/255,col[1]/255,col[2]/255,k,q[0],q[1],q[2]);
 const net=(o,P,Q,nx,ny,col0)=>{const at_=(A,i,j)=>{const k=3*(clamp(j,0,ny-1)*nx+clamp(i,0,nx-1));return[A[k],A[k+1],A[k+2]];},nr=(i,j)=>n_(V.cross(sub(at_(P,i,j+1),at_(P,i,j-1)),sub(at_(P,i+1,j),at_(P,i-1,j))));
  let side=0;for(let j=2;j<ny;j+=5)for(let i=2;i<nx;i+=5)side+=nr(i,j)[1];side=side<0?-1:1;/* the upper side of the sheet, the same all over */
  const shade=(i,j)=>{const p=at_(P,i,j),l=[0,0,0];let c=0;for(const[a,b]of[[4,0],[-4,0],[0,4],[0,-4]]){if(i+a<0||i+a>=nx||j+b<0||j+b>=ny)continue;const q=at_(P,i+a,j+b);for(let e=0;e<3;e++)l[e]+=q[e]-p[e];c++;}const nn=nr(i,j),h_=c===4?V.dot(l,nn)*side/.075:0;return clamp(1-.34*h_,.62,1.06);},SH=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)SH.push(shade(i,j));for(let e=0;e<2;e++){const C=SH.slice();for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const q=j*nx+i;SH[q]=(2*C[q]+C[q-1]+C[q+1]+C[q-nx]+C[q+nx])/6;}}
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++)for(const[a,b]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const hem=(j===0||j===ny-2||i===0||i===nx-2?.90:1)*mix(1,SH[(j+b)*nx+i+a],fold),col=col0;V13(o,at_(P,i+a,j+b),at_(Q,i+a,j+b),nr(i+a,j+b),mul(col,hem),2);}};let fold=0;
 // the sheet at picture n as a net
 const sheetAt=n=>{if(n<S0){const h_=hang(SHEET,n),A=new Float32Array(3*NX*NY);for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)A.set(h_(i/(NX-1),j/(NY-1)),3*(j*NX+i));return A;}const E=sim().X,x=clamp((n-S0)*2,0,E.length-1.001),k=x|0,t=x-k,A=new Float32Array(E[k].length);for(let i=0;i<A.length;i++)A[i]=mix(E[k][i],E[k+1][i],t);const w=.5*g5(T.LIFT,T.LIFT+6,n);for(let s=0;s<2;s++){const C=A.slice();for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const ii=i>0&&i<NX-1,jj=j>0&&j<NY-1;for(let e=0;e<3;e++){const q=3*(j*NX+i)+e;let v=0,c_=0;if(ii){v+=C[q-3]+C[q+3];c_+=2;}if(jj&&(ii||i===0||i===NX-1)){v+=C[q-3*NX]+C[q+3*NX];c_+=2;}if(c_)A[q]=mix(C[q],v/c_,w);}}}return A;};G.sheetAt=sheetAt;
 // the same net twice as fine, round between its points, with two small tents where the ears of the cat hold it up
 const FX=2*NX-1,FY=2*NY-1,EARS=[[-.062,.205],[.062,.205]];const fine=n=>{const A=sheetAt(n),o=new Float32Array(3*FX*FY),g=(i,j,e)=>A[3*(clamp(j,0,NY-1)*NX+clamp(i,0,NX-1))+e],cr=(a,b,c_,d)=>(9*(b+c_)-a-d)/16;
  for(let y=0;y<FY;y++)for(let x=0;x<FX;x++){const i=x>>1,j=y>>1;for(let e=0;e<3;e++){const row=k=>x&1?cr(i>0?g(i-1,k,e):2*g(0,k,e)-g(1,k,e),g(i,k,e),g(i+1,k,e),i+2<NX?g(i+2,k,e):2*g(i+1,k,e)-g(i,k,e)):g(i,k,e);o[3*(y*FX+x)+e]=y&1?cr(j>0?row(j-1):2*row(0)-row(1),row(j),row(j+1),j+2<NY?row(j+2):2*row(j+1)-row(j)):row(j);}}
  const k=g5(T.LAND-1,T.LAND+7,n)*(1-g5(T.POP-1,T.POP+5,n));if(k>0){const m=D(n),iv=M.invRigid(m),a=catHead(n),co=cos(a),si=sin(a);for(let v=0;v<FX*FY;v++){const p=M.pt(iv,[o[3*v],o[3*v+1],o[3*v+2]]),X_=p[0]+.004,Z_=p[2]-.735;let top=-9;for(const[ex,h_]of EARS){const cx=co*ex+si*.012,cz=-si*ex+co*.012,d=Math.hypot(X_-cx,(Z_-cz)*.75);top=max(top,.312+h_*1.0+.012-Math.sqrt(d*d+.00010)*1.75);}
    if(top>p[1]&&p[1]>.24){p[1]=mix(p[1],top,k*g5(.24,.36,p[1]));const w=M.pt(m,p);o[3*v]=w[0];o[3*v+1]=w[1];o[3*v+2]=w[2];}}}return o;};G.fine=fine;
 // ---- the picture of the farm: its five cloths are taken out and hung anew; the white one goes over to her layer before it can touch her
 const FG=30,out=(a)=>{const n=NOW.n,o=[];const near=i=>a[i]>1.7&&a[i]<6.4&&a[i+2]>-11.2&&a[i+2]<-6.6&&a[i+1]>.2;const b=Float32Array.from(a);
  for(let i=0;i<b.length;i+=39){const cl=near(i)&&Math.round(b[i+9])===2,pg=n>T.LIFT&&near(i)&&abs(b[i+6]*255-190)<1&&abs(b[i+7]*255-150)<1&&V.dot(sub([b[i],b[i+1],b[i+2]],line(.70)),R)>0;if(cl||pg)for(let k=0;k<3;k++)for(const e of[0,1,2,10,11,12])b[i+13*k+e]=-50;}
  for(let i=0;i<5;i++){if(i===SHEET&&n>=FG)continue;const p=hang(i,n),q=hang(i,n-.45),col=LIST[i][3],W=6,s=g5(0,30,n),P=(h_,x,y)=>h_(x/W,y/W);
   for(let x=0;x<W;x++)for(let y=0;y<W;y++){const c4=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]],pp=c4.map(e=>P(p,...e)),qq=c4.map(e=>P(q,...e));for(const t of[[0,1,2],[0,2,3]]){const nn=n_(V.cross(sub(pp[t[1]],pp[t[0]]),sub(pp[t[2]],pp[t[0]])));
     for(const e of t){let nv=nn;if(s>0){const[a_,b_]=c4[e],d=.02,sm=n_(V.cross(sub(p(a_/W+d,b_/W),p(a_/W-d,b_/W)),sub(p(a_/W,b_/W+d),p(a_/W,b_/W-d))));nv=n_(V.mix(nn,V.dot(sm,nn)<0?mul(sm,-1):sm,s));}V13(o,pp[e],qq[e],nv,col,2);}}}}
  const r=new Float32Array(b.length+o.length);r.set(b);r.set(o,b.length);return r;};
 const hook=()=>{if(G.hook)return;G.hook=1;const d=FARM.dyn,set=d.set;d.set=function(a){return set.call(this,GAMEWASH.live()?GAMEWASH.out(a):a);};const dr=FARM.draw;FARM.draw=function(f,U){GAMEWASH.U=U;hook2();return dr.call(this,f,U);};};let hook2=()=>{};
 G.live=()=>!!act();G.out=out;{const b=FARM.build;if(!G.b0){G.b0=b;FARM.build=function(...a){GAMEWASH.hooks();return b.apply(this,a);};}}G.hooks=hook;
 // ---- the postcard: written side to the eye, a red stamp; a wooden peg on its upper edge. Hangs from p; x along its edge, d down, w its thickness side
 const CW=.30,CH=.205,box=(o,p,ax,s,col)=>{const c_=(a,b,e)=>mad(mad(mad(p,ax[0],a*s[0]),ax[1],b*s[1]),ax[2],e*s[2]);for(let k=0;k<3;k++)for(const g of[-1,1]){const u=(k+1)%3,v=(k+2)%3,q=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].map(([a,b])=>{const z=[0,0,0];z[k]=g;z[u]=a;z[v]=b;return c_(...z);});for(const e of q)V13(o,e,e,mul(ax[k],g),col,0);}};
 const card=(o,p,x,d,bend)=>{const w=n_(V.cross(x,d)),pt=(a,b)=>mad(mad(mad(p,x,(a-.5)*CW),d,b*CH-.012),w,bend*(b*b)*CH-.010*sin(PI*a)),rect=(a0,b0,a1,b1,col,e)=>{const M_=4;for(let i=0;i<M_;i++)for(let j=0;j<M_;j++){const P=(u,v)=>mad(pt(mix(a0,a1,(i+u)/M_),mix(b0,b1,(j+v)/M_)),w,-e);for(const[u,v]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const q=P(u,v);V13(o,q,q,mul(w,-1),col,0);}}};
  rect(0,0,1,1,[250,244,226],0);rect(.02,.03,.98,.97,[255,250,236],.0008);rect(.49,.14,.505,.88,[150,130,120],.0016);rect(.70,.08,.95,.50,[255,246,236],.0016);rect(.72,.11,.93,.47,[206,36,44],.0024);
  // a heart on the stamp
  rect(.762,.19,.815,.28,[255,232,222],.0032);rect(.835,.19,.888,.28,[255,232,222],.0032);rect(.775,.27,.875,.33,[255,232,222],.0032);rect(.80,.32,.85,.385,[255,232,222],.0032);
  for(const[y,l]of[[.60,.38],[.76,.30]])rect(.56,y,.56+l,y+.05,[52,70,130],.0016);for(const[y,l]of[[.22,.34],[.40,.36],[.58,.30],[.76,.20]])rect(.07,y,.07+l,y+.045,[80,96,150],.0016);
  const c0=pt(.5,0);box(o,mad(mad(c0,w,-.004),d,.008),[x,d,w],[.0085,.030,.0075],[204,160,104]);box(o,mad(mad(c0,w,-.004),d,.004),[x,d,w],[.0100,.004,.0095],[120,122,126]);};
 // in her hand it hangs from thumb and finger, and from the peg on the line it swings
 const cardAt=(o,it,n)=>{if(n<T.TAKE||n>T.N-8)return;const k=g5(T.PEG-10,T.PEG,n);let p=CP;if(n<T.PEG){const h_=M.pt(D(n),GAMEFLOWERS.grip(it.P).p);p=V.mix(h_,CP,g5(T.PEG-4,T.PEG,n));}
  const a=n>T.OFF?(n-T.OFF):0,sw=(1-k)*(.10*sin(n*.23)+.16)+.20*Math.exp(-a/20)*sin(a*.33)*(a>0?1:0)+.07*g5(T.OFF,T.OFF+20,n)*sin(n*.12)+.9*blow(3,n)*g5(T.OFF,T.OFF+6,n),ya=(1-k)*.35*(1-g5(T.TAKE,T.PEG-6,n))+.05*sin(n*.09),
   x=n_(mad(mul(R,cos(ya)),N_,sin(ya))),nn=V.cross(x,UP),d=n_(mad(mul(UP,-cos(sw)),V.dot(nn,N_)>0?nn:mul(nn,-1),sin(sw)));card(o,p,x,d,.05+.05*sin(n*.2));};
 // two pegs that jump off
 const pegs=(o,n)=>{for(let s=0;s<2;s++){const t=n-T.LIFT-3*s;if(t<0||t>40)continue;const p0=line(s?.93:.72),v=[s?.012:-.010,.055,.006+.006*s],p=add(add(p0,mul(R,v[0]*t)),add(mul(UP,v[1]*t-.0055*t*t),mul(N_,v[2]*t)));if(p[1]<.05)continue;const a=t*.5*(s?1:-1),x=n_(mad(mul(R,cos(a)),UP,sin(a))),y=V.cross(N_,x);box(o,p,[x,y,N_],[.016,.04,.016],[190,150,100]);}};
 // drawn with the farm's own paint in her layer
 const hair0=G.hair0||=drawHair,draw0=G.draw0||=drawRider;let she=null;drawRider=function(...a){const k=she;she=NOW&&a[0].wash!=null&&!(typeof NORIDER!=='undefined'&&NORIDER)?a:null;try{return draw0(...a);}finally{she=k;}};
 drawHair=function(...a){hair0(...a);if(!she)return;const[it,cam]=she,n=it.wash,o=[];fold=g5(T.LIFT,T.LAND,n);if(n>=FG)net(o,fine(n),fine(n-.45),FX,FY,LIST[SHEET][3]);cardAt(o,it,n);pegs(o,n);if(!o.length)return;
  const b=G.buf||=FARM.buffer([3,3,3,1,3]);b.set(new Float32Array(o));gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);FARM.p.use({...G.U,uVP:cam.vp,uSway:0,uMagic:0});b.draw();};
 // ---- the cat: it looks up as the sheet comes, under it it turns its head this way and that, comes out with a stretch and shakes itself
 G.cat=(mv,f,it)=>{if(!it||it.wash==null)return mv;const n=it.wash+(f-it.f),k=hump(T.LIFT+2,T.LIFT+9,134,144,n);if(k<=0)return mv;const up=hump(T.LIFT+2,T.LIFT+10,T.LAND-5,T.LAND,n),un=hump(T.LAND-3,T.LAND+2,T.POP-1,T.POP+4,n),ou=hump(T.POP-6,T.POP,T.POP+8,T.POP+22,n),sk=hump(T.POP+5,T.POP+7,T.POP+13,T.POP+17,n);
  return{...mv,hy:mix(mv.hy,-catHead(n)+.42*sk*sin((n-T.POP)*1.35),k),hp:mix(mv.hp,.45*up-.05*un+.20*ou,k),hr:mix(mv.hr||0,.22*sk*cos((n-T.POP)*1.35),k),eR:mix(mv.eR,-.12*(1-un)+.45*sk,k),eL:mix(mv.eL,-.12*(1-un)+.45*sk,k),bl:mix(mv.bl,sk,k),ex:mv.ex*(1-k),ey:mv.ey*(1-k),sq:mix(mv.sq||0,.13*ou-.02*un,k),tx:mix(mv.tx||0,0,k),tz:mix(mv.tz||0,.1,k),lx:mix(mv.lx,0,k),lz:mix(mv.lz,0,k),cr:mix(mv.cr||0,0,k)};};
 if(!G.catOn){G.catOn=1;CATACT.push((mv,f,it)=>GAMEWASH.cat(mv,f,it));}
 // ---- the light round her edges from what is bright behind her: here the clouds swing by close behind the thin bow and would turn it pink
 {const L=LIGHTS.T,r=L.rim;Object.defineProperty(L,'rim',{configurable:true,enumerable:true,get(){const n=cur();return n==null?r:r*(1-hump(1,13,LA,T.N-5,n));}});}
 // the glow of the take-off hangs under the bristles of the film's way (a fixed step in the world): it goes with the broom as she turns
 {const mk=TLIGHT.make,by=(o,n)=>sub(M.dir(D(n),o),M.dir(fher(c(n)),o));TLIGHT.make=function(){mk.call(this);for(const[p,o]of[[this.p,[0,-.02,.55]],[this.g,[0,-.03,.62]]]){const u=p.use;p.use=function(q){if(act()){q={...q,uHer:add(q.uHer,by(o,NOW.n))};if(q.uHer0)q.uHer0=add(q.uHer0,by(o,NOW.n-.45));}return u.call(this,q);};}};}
 GAME.add(ID,{B,N:T.N,join:END+1,v:n=>n>=LA?205+n-LA:c(n)});}
