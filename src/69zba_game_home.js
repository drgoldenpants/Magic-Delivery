// ---------- the game: the way home. `home`: out of the full swirl (picture 0 is the last one of every portal) she comes back into the world high over the farm in the morning, dives to the lane and is caught there exactly as the flight begins (V 0) ----------
// Her way, the eye and the other end of the singularity are those of the landing at night (NIGHTFALL 27z, HOLEX 39hb/68h): picture n of home is picture ZA+n of that leg. Farm, light, sky and clouds are the opening's own (SCENES.T), some seconds before it begins.
// From DOWN on her way goes over into the hovering of the opening; from N on the film itself runs.
const GAMEHOME=(()=>{const N=184,ZA=8936,DOWN=[130,168],T0=7500;
 const at=()=>GAME.at('home'),nOf=f=>f-T0+N,z=f=>ZA+nOf(f),k_=f=>glide5(DOWN[0],DOWN[1],nOf(f));
 GAME.add('home',{B:0,N,v:()=>0});
 const bl=(a,b,k)=>{if(k<=0)return a;if(k>=1)return b;const c=i=>V.norm(V.mix([a[i],a[i+1],a[i+2]],[b[i],b[i+1],b[i+2]],k)),Z=c(8),y0=c(4),Y=V.norm(V.mad(y0,Z,-V.dot(y0,Z)));return M.basis(V.cross(Y,Z),Y,Z,V.mix([a[12],a[13],a[14]],[b[12],b[13],b[14]],k));};
 const bare=fn=>{const q=[CAMX,CAMO,SWING];CAMX=CAMO=SWING=null;try{return fn();}finally{[CAMX,CAMO,SWING]=q;}};
 const O={cam:TAKEOFF.cam,her:TAKEOFF.her,pos:TAKEOFF.pos},on=f=>at()!=null&&f<T0,flown=f=>NIGHTFALL.body(NIGHTFALL.act(z(f)));
 const her=f=>bl(flown(f),O.her(f),k_(f));
 TAKEOFF.cam=f=>{if(!on(f))return O.cam(f);const k=k_(f),[a,b]=bare(()=>[NIGHTFALL.cam(z(f)),O.cam(f)]),w=bl(a.w,b.w,k);return mkCam([...w.slice(0,12),0,0,0,1],[w[12],w[13],w[14]],mix(a.F,b.F,k),.05,60000);};
 TAKEOFF.her=f=>on(f)?her(f):O.her(f);TAKEOFF.pos=f=>{if(!on(f))return O.pos(f);const m=her(f);return[m[12],m[13],m[14]];};
 {const S=SCENES.T,fr=S.frame,it_=S.item;
  S.frame=function(f,t,...r){if(at()==null||f!==T0||!JOURNEY)return fr.call(this,f,t,...r);const k=at()-N,j=JNOW;JNOW=k;try{return fr.call(this,T0+k,t+k/FPS,...r);}finally{JNOW=j;}};
  S.item=function(f,cam,pc,t){if(!on(f))return it_.call(this,f,cam,pc,t);const m=[O.her(f),O.her(f-.5)],h=TAKEOFF.her;TAKEOFF.her=O.her;let it;try{it=it_.call(this,f,cam,pc,t);}finally{TAKEOFF.her=h;}
   const k=k_(f);it.m=bl(flown(f),it.m,k);it.pm=bl(flown(f-.5),it.pm,k_(f-.5));return it;};}
 {const a=ALP.air;ALP.air=function(f,...r){const o=a.call(this,f,...r);if(on(f))HOLEX.draw(z(f),TAKEOFF.cam(f),POST.env);return o;};}
 {const d=drawRider;drawRider=function(...a){const n=at();if(n==null||a[0].kind!=='rider2'||JX&&JX.peek)return d(...a);const g=ZA+n;return g<HOLEX.FIRST?undefined:g<HOLEX.WHOLE?SPELLBEND.out(d,a,g):d(...a);};}
 {const d=drawFlight;drawFlight=function(m,o={}){const n=at();if(n==null||n>=20)return d(m,o);const R=GAMEHOME.rt||=new RT(OW,OH);if(R.w!==OW||R.h!==OH)R.alloc(OW,OH);d(m,{...o,target:R.fb});GAMEPORTAL.out(n,R.tex[0],o.target);};}
 return{N,ZA,at,z,her,flown,k:k_};})();
