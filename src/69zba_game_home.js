// ---------- the game: the way home. `home`: out of the full swirl (picture 0 is the last one of every portal) she comes back into the world high over the farm in the morning, dives to the lane and is caught there exactly as the flight begins (V 0) ----------
// Her way, the eye and the other end of the singularity are those of the landing at night (NIGHTFALL 27z, HOLEX 39hb/68h): picture n of home is picture ZA+n of that leg. Farm, light, sky and clouds are the opening's own (SCENES.T), some seconds before it begins.
// HER, EYE, POSE: from where to where her place, the eye and what she and her clothes do go over into the opening (pictures of the leg); from N on the film itself runs.
const GAMEHOME=(()=>{const N=190,ZA=8946,HER=[9082,9130],EYE=[9058,9116],POSE=[9070,9106],T0=7500;
 const at=()=>GAME.at('home'),nOf=f=>f-T0+N,z=f=>ZA+nOf(f),k_=f=>glide5(...HER,z(f)),e_=f=>glide5(...EYE,z(f)),p_=f=>glide5(...POSE,z(f));
 GAME.add('home',{B:0,N,v:()=>0});
 const P3=m=>[m[12],m[13],m[14]],rot=(a,b,k,p)=>{const c=i=>V.norm(V.mix([a[i],a[i+1],a[i+2]],[b[i],b[i+1],b[i+2]],k)),Z=c(8),y0=c(4),Y=V.norm(V.mad(y0,Z,-V.dot(y0,Z)));return M.basis(V.cross(Y,Z),Y,Z,p);};
 const bl=(a,b,k)=>k<=0?a:k>=1?b:rot(a,b,k,V.mix(P3(a),P3(b),k));
 const bare=fn=>{const q=[CAMX,CAMO,SWING];CAMX=CAMO=SWING=null;try{return fn();}finally{[CAMX,CAMO,SWING]=q;}};
 let real=0;   // the scene asks where she is; her clothes and her pose go on asking the opening
 const O={cam:TAKEOFF.cam,her:TAKEOFF.her,pos:TAKEOFF.pos},on=f=>at()!=null&&f<T0,act=f=>NIGHTFALL.act(z(f)),flown=f=>NIGHTFALL.her(act(f));
 const her=f=>bl(flown(f),O.her(f),k_(f));
 // the eye keeps its place beside her: what goes over is where it stands seen from her, and how it is turned
 TAKEOFF.cam=f=>{if(!on(f))return O.cam(f);const k=e_(f),a=bare(()=>NIGHTFALL.cam(z(f)));if(k<=0)return a;const b=O.cam(f);/* with the step back and the tilt of the opening's eye (SWING, 69g): they come with the rest, not all at once */if(k>=1)return b;const h=P3(her(f)),w=rot(a.w,b.w,k,V.add(h,V.mix(V.sub(a.pos,P3(flown(f))),V.sub(b.pos,P3(O.her(f))),k)));return bare(()=>mkCam([...w.slice(0,12),0,0,0,1],P3(w),mix(a.F,b.F,k),.05,60000));};
 TAKEOFF.her=f=>on(f)?her(f):O.her(f);TAKEOFF.pos=f=>real&&on(f)?P3(her(f)):O.pos(f);
 // ---- her pose and her clothes while she flies are those of the way down at night, before she sits up
 const num=v=>typeof v==='number',mixN=(a,b,k)=>num(a)&&num(b)?mix(a,b,k):Array.isArray(a)&&Array.isArray(b)?a.map((v,i)=>mix(v,b[i],k)):b;
 const pose=(f,T)=>{const k=p_(f);if(k>=1)return T;const s=NIGHTFALL.pose(min(act(f),9112)),o={...T};s.gripL=[0,-.010,.118];s.gripR=[0,-.010,.062];for(const q in T)if(T[q]!=null&&s[q]!=null&&q!=='handL'&&q!=='handR')o[q]=mixN(s[q],T[q],k);return o;};
 const cloth=(c,w)=>{const half=(fn,o)=>{const a=Float32Array.from(o),r=fn(o)||o;for(let i=0;i<a.length;i++)r[i]=mix(r[i],a[i],w);return r;};return{...c,dress(x,R,W){half(x=>c.dress(x,R,W),x);},hair(G,R){half(G=>c.hair(G,R),G);},bow:(o,B)=>half(o=>c.bow(o,B),o)};};
 {const S=SCENES.T,fr=S.frame,it_=S.item;
  S.frame=function(f,t,...r){if(at()==null||f!==T0||!JOURNEY)return fr.call(this,f,t,...r);const k=at()-N,j=JNOW;JNOW=k;real=1;try{return fr.call(this,T0+k,t+k/FPS,...r);}finally{JNOW=j;real=0;}};
  S.item=function(f,cam,pc,t){if(!on(f))return it_.call(this,f,cam,pc,t);real=0;const m=[flown(f),flown(f-.5)],h=TAKEOFF.her;TAKEOFF.her=O.her;let it;try{it=it_.call(this,f,cam,pc,t);}finally{TAKEOFF.her=h;}
   it.m=bl(m[0],it.m,k_(f));it.pm=bl(m[1],it.pm,k_(f-.5));it.P=pose(f,it.P);it.P0=pose(f-.5,it.P0);const w=1-p_(f);if(w>0){it.mix={b:640+(z(f)-9000)*.30,t:w};it.clothx=cloth(it.clothx,w);}return it;};}
 // ---- the cat rides on the straw, jumps off to the left as the broom is caught, lands running, runs on ahead of her, turns round before her and comes back up the path as the film finds it
 const CAT=(()=>{const LE=9089,LA=9101,E=ZA+N,G=.0085,ID=M.id(),gy=(x,z)=>TAKEOFF.ground(x,z),g5=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*t*(t*(t*6-15)+10);},PH=[.56,.46,0,.10],PAW=[[-.042,.125],[.042,.125],[-.048,-.105],[.048,-.105]],VR=.15,RATE=VR/1.24;
  // the last way is the first piece of the gallop of 27e: its curve, and how far along it runs at picture x
  const bz=u=>{const e=1-u,q=[[-.95,-5.4],[-2.52,.01],[-1.13,1.09],[-.60,.90]];return[0,1].map(i=>e*e*e*q[0][i]+3*e*e*u*q[1][i]+3*e*u*u*q[2][i]+u*u*u*q[3][i]);};
  const AR=(()=>{const a=[0];let p=bz(0);for(let i=1;i<=200;i++){const q=bz(i/200);a.push(a[i-1]+Math.hypot(q[0]-p[0],q[1]-p[1]));p=q;}return a;})(),D0=AR[200]-5.1,along=d=>{if(d<=0){const a=bz(0),b=bz(.005),l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l];}let i=1;while(AR[i]<d)i++;return bz((i-1+(d-AR[i-1])/(AR[i]-AR[i-1]))/200);};
  const EN=E-D0/VR,phase=x=>(D0+3)/1.24+(x-E)*RATE;   // EN: here it comes onto that curve
  let WAY=null;const way=()=>WAY||=(()=>{const a=along(0),b=along(.1),v=[(b[0]-a[0])*10*VR,0,(b[1]-a[1])*10*VR];return[[LA-6,[-1.12,0,.85],[.01,0,-.41]],[LA,[-1.04,0,-1.50],[.04,0,-.38]],[LA+10,[-.16,0,-4.55],[.07,0,-.23]],[(LA+10+EN)/2+.6,[-.36,0,-5.85],[-.15,0,-.02]],[EN,[a[0],0,a[1]],v]];})();
  const S=x=>{if(x>=EN){const q=along(D0+(x-E)*VR);return[q[0],q[1]];}const W=way();if(x<W[0][0])return[W[0][1][0]+W[0][2][0]*(x-W[0][0]),W[0][1][2]+W[0][2][2]*(x-W[0][0])];const q=CATL.way(W,x);return[q[0],q[2]];};
  const dir=x=>{const a=S(x-1),b=S(x+1),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l,l/2];};
  const duty=x=>min(.32,.36/(dir(x)[2]/RATE)),foot=(i,n)=>{const x=E+(n+PH[i]-phase(E))/RATE,h=x+.5*duty(x)/RATE,p=S(h),[u,w]=dir(h),X=p[0]-w*PAW[i][0]+u*PAW[i][1],Z=p[1]+u*PAW[i][0]+w*PAW[i][1];return[X,gy(X,Z),Z];};
  const run=x=>{const p=S(x),[u,w]=dir(x),ph=phase(x),yaw=Math.atan2(u,-w),gather=cos(TAU*(ph-.02)),y=gy(p[0],p[1])+.155+.028*sin(TAU*(ph-.28));
   const paws=[0,1,2,3].map(i=>{const s=ph-PH[i],n=floor(s),k0=s-n,D=duty(x);if(k0<D)return foot(i,n);const k=(k0-D)/(1-D),q=V.mix(foot(i,n),foot(i,n+1),k*k*(3-2*k));q[1]+=(i<2?.085:.07)*sin(PI*min(1,k*1.08));return q;});
   return TAKECAT.make({c:[p[0],y,p[1]],yaw,pit:.13*sin(TAU*(ph+.22)),len:1-.17*gather,arch:.052*max(0,gather)-.012,paws,head:[0,-.16,0],reach:.012,neck:-.012,ears:.55,tail:(tb,a,H)=>[tb,a(H,.02*sin(TAU*ph),.035,-.15),a(H,.04*sin(TAU*ph-1.2),.06+.035*sin(TAU*(ph-.3)),-.25),a(H,.05*sin(TAU*ph-2.3),.10+.06*sin(TAU*(ph-.45)),-.31)]});};
  // ---- in the air: thrown from the straw, over the side of the broom, down to where the run begins
  const F=x=>x-E+T0,air=x=>{const a=M.pt(her(F(LE)),[-.02,.205,.735]),q=S(LA),b=[q[0],gy(q[0],q[1])+.150,q[1]],n=LA-LE,t=x-LE,v=V.mul(V.add(V.sub(b,a),[0,.5*G*n*n,0]),1/n),c=t<0?M.pt(her(F(x)),[-.02,.205,.735]):V.mad(a,v,t);if(t>0)c[1]-=.5*G*t*t;const u=clamp(t/n,0,1),y1=Math.atan2(dir(LA)[0],-dir(LA)[1]),yaw=mix(-.35*g5(-6,1,t),y1,g5(.35,1,u)),pit=mix(mix(.10,.42,g5(-3,3,t)),-.42,g5(.25,.95,u)),st=sin(PI*clamp(u*1.05,0,1));
   const o=TAKECAT.make({c,yaw,pit,len:.94+.18*st,arch:.02-.03*st,head:[0,-pit*.6-.15,0],neck:-.004,ears:.35,gz:[0,-.3],tail:(tb,A,H)=>[tb,A(H,.03*sin(x*.5),.04,-.13),A(H,.05*sin(x*.5-.9),.08,-.21),A(H,.07*sin(x*.5-1.8),.12,-.27)]});
   const L=(p,r,u_,f)=>V.mad(V.mad(V.mad(p,o.r,r),o.u,u_),o.f,f),fr=g5(.25,.85,u);
   o.paws=[0,1,2,3].map(i=>{const g=i%2?1:-1;return i<2?L(o.S,.034*g,-.075-.055*fr,.100+.02*fr):L(o.H,.036*g,-.085-.035*fr,mix(-.120,.045,g5(.30,.95,u)));});o.hocks=[2,3].map(i=>V.mad(V.mad(V.mix(o.paws[i],o.H,.26),o.f,-.030),o.u,.012));return o;};
  const W=p=>CATL.whole(p);
  const pose=(h,cat,it,O_,f)=>{const x=ZA+h,i=M.invRigid(it.m),R=()=>{const r=CATL.ride(cat,it,O_,f,1160+h);r.cl={w:1,s:r.fig};return r;};if(x<=LE-7)return R();
   let p;if(x<LA+3){p=CATL.into(W(air(x)),i);if(x>LA-3)p=CATL.blend(p,CATL.into(W(run(x)),i),g5(LA-3,LA+3,x));if(x<LE+4){const r=R();p=CATL.blend(r,p,g5(LE-7,LE+4,x));p.cl={w:1-g5(LE-6,LE+2,x),s:r.fig};}return p;}
   const m=g5(E-12,E-5,x);if(m<1)p=W(run(x));if(m>0){const q=W(TAKECAT.poseAt(F(x),ID,ID));p=m<1?CATL.blend(p,q,m):q;}
   return CATL.into({...p,arch:p.arch*mix(1,2.4,g5(LA+3,E-12,x)),air:null},i);};
  const own=CATL.at;CATL.at=function(n,cat,it,O_,f){const h=at();return h==null?own.call(this,n,cat,it,O_,f):pose(h+n-CATNOW,cat,it,O_,f);};
  return{S,run,air,pose,EN,dir,LE,LA};})();
 {const a=ALP.air;ALP.air=function(f,...r){const o=a.call(this,f,...r);if(on(f))HOLEX.draw(z(f),TAKEOFF.cam(f),POST.env);return o;};}
 {const d=drawRider;drawRider=function(...a){const n=at();if(n==null||a[0].kind!=='rider2'||JX&&JX.peek)return d(...a);const g=ZA+n;return g<HOLEX.FIRST?undefined:g<HOLEX.WHOLE?SPELLBEND.out(d,a,g):d(...a);};}
 {const d=drawFlight;drawFlight=function(m,o={}){const n=at();if(n==null||n>=20)return d(m,o);const R=GAMEHOME.rt||=new RT(OW,OH);if(R.w!==OW||R.h!==OH)R.alloc(OW,OH);d(m,{...o,target:R.fb});GAMEPORTAL.out(n,R.tex[0],o.target);};}
 return{N,ZA,at,z,her,flown,k:k_,CAT};})();
