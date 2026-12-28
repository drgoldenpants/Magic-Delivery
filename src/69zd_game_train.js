// ---------- the game: do_train. She hangs a small mail bag on a hook beside the window of the cab; the whistle answers, and the chimney blows one great ring of steam ----------
// The world is that of the train (36_train.js), held on past the picture where the film leaves it. x = branch picture (film picture - B), also half ones. Everything is worked out in the axes of the train
// (metres, x right of the rails, y from the rail top, z backwards, 0 = back wall of the cab); where the bridge begins to bend (36: iCurve), carry() lays train, girl, eye and steam along the bend together.
const GAMETRAIN=(()=>{
 const ID='do_train',B=624,FI=B+1706,g5=glide5,hump=(a,b,c,d,x)=>g5(a,b,x)*(1-g5(c,d,x)),ev=t=>1-exp(-t),D2=180/PI,T={
  HOOK:54,LET:58,           // the strap goes over the hook, the fingers open
  W1:[74,79],W2:[85,106],   // the whistle: short, long
  RING:92,                  // the ring leaves the chimney
  OWN:92,THRU:131,END:200,JOIN:788,N:204};  // from OWN on she flies over the land, at THRU through the ring, from END on every picture is the film's (V 784)
 const G={T,x:()=>GAME.at(ID)},on=()=>G.x()!=null&&!G.off;
 G.w=()=>{const x=G.x();return x==null||G.off||x>T.THRU+24?null:clock(x);};   // the clock of train, bag and steam, while they are to be seen
 const X=f=>f-FI;           // picture of shot I -> branch picture
 // ---- the clock of the film: runs on evenly, more slowly while she comes down out of the ring (train and steam are behind her then), and is the film's again at END. c = film picture - B, x = branch picture
 let CK=null;const ck=()=>CK||=(()=>{const h=.125,n=T.END/h,w=[],lack=B+T.END-(T.JOIN-(T.N-T.END));let s=0;for(let i=0;i<n;i++){const x=(i+.5)*h,q=g5(T.THRU-6,T.THRU+16,x)*(1-g5(T.END-22,T.END,x));w.push(q);s+=q*h;}const o=[0];for(let i=0;i<n;i++)o.push(o[i]+h*(1-lack/s*w[i]));o[n]=T.END-lack;return{h,o,lack};})();
 const clock=x=>{const q=ck();if(x<=0)return x;if(x>=T.END)return x-q.lack;const i=min(floor(x/q.h),q.o.length-2);return mix(q.o[i],q.o[i+1],x/q.h-i);};
 const pic=c=>{const q=ck();if(c<=0)return c;if(c>=T.END-q.lack)return c+q.lack;let a=0,b=q.o.length-1;while(b-a>1){const m=(a+b)>>1;if(q.o[m]<=c)a=m;else b=m;}return(a+(c-q.o[a])/(q.o[b]-q.o[a]))*q.h;};
 const rate=x=>clock(x+.5)-clock(x-.5);G.clock=clock;G.pic=pic;
 // ---- the hook: an iron arm on the wall between window and corner, folded against the wall at first
 const HINGE=[1.385,3.68,-1.36],ARM=.33,HK=[HINGE[0]+ARM,HINGE[1]-.005,HINGE[2]+.03];
 // ---- the bend of the bridge
 const carry=x=>{const z0=-9,q=max(0,iShift(FI+x)-z0-90),k=2.7e-4;if(q<=0)return M.id();const h=2*k*q;return M.mul(M.tr(-k*q*q,0,z0),M.mul(M.ry(Math.atan(h)),M.tr(0,0,-z0)));};
 // ---- her way and the way of the eye: smooth curves that begin with place and speed of the film
 const rot=(y,p,r)=>M.mul(M.ry(-rad(y)),M.mul(M.rx(rad(p)),M.rz(-rad(r))));
 let C=null;const ways=()=>{if(C)return C;const A=TRAINPASS.at(),c=TRAINPASS.curve,tr=(fn,k)=>x=>{const p=fn(B+x);return k===2?p[2]+iShift(FI+x):p[k];},
  W=(fn,K,m1=0)=>{const v=fn(0),m=(fn(.5)-fn(-.5));const q=c([[0,v],...K],m,m1);return x=>x<=0?fn(x):q(x);},H=k=>tr(TRAINPASS.her,k),E=k=>tr(TRAINPASS.eye,k),a=k=>x=>A[k](B+x);
  return C={film:{h:[H(0),H(1),H(2)],e:[E(0),E(1),E(2)]},
   h:[W(H(0),[[18,3.75],[40,2.42],[54,2.27],[74,2.32],[94,2.75],[116,2.75],[150,2.42],[186,2.40]]),W(H(1),[[20,4.30],[42,3.42],[54,3.33],[74,3.38],[94,4.15],[116,5.52],[150,6.85],[186,7.1]],.05),W(H(2),[[20,1.95],[40,-.80],[54,-1.22],[74,-1.42],[94,-3.4],[118,-9.0],[150,-15.6],[186,-20.5]],-.14)],
   e:[W(E(0),[[20,4.05],[40,2.92],[54,2.66],[74,2.68],[94,2.80],[116,2.75],[150,2.44],[186,2.41]]),W(E(1),[[20,5.25],[42,4.56],[54,4.46],[74,4.48],[94,5.05],[116,6.2],[150,7.50],[186,7.8]],.05),W(E(2),[[20,4.50],[40,1.86],[54,1.42],[74,1.27],[94,-.55],[118,-6.05],[150,-12.75],[186,-17.6]],-.14)],
   yaw:W(a('yaw'),[[20,-3],[40,-3],[54,0],[70,2],[95,1],[120,-1],[150,-1]]),pit:W(a('pit'),[[24,-3],[50,1],[70,2],[95,11],[120,11],[150,7]]),rol:W(a('rol'),[[18,-9],[38,-3],[54,-7],[70,-1],[92,5],[116,0],[150,0]]),
   cy:W(a('cy'),[[22,-10],[42,-14],[60,-14],[74,-13],[92,-7],[112,-2],[150,0]]),cp:W(a('cp'),[[24,-14.5],[50,-15],[72,-14.5],[92,-8],[112,-4],[130,-4],[150,-6]]),cr:W(a('cr'),[[30,-1],[60,-1],[90,1],[150,0]])};};
 const at=(L,x)=>L.map(q=>q(x));
 G.her=x=>{const c=ways(),m=rot(c.yaw(x),c.pit(x),c.rol(x)),p=at(c.h,x),s=g5(36,52,x)*(1-g5(100,124,x));p[1]+=.012*s*sin(x*.23);p[0]+=.008*s*sin(x*.17+1);m[12]=p[0];m[13]=p[1];m[14]=p[2];return m;};
 const eye0=x=>{const c=ways();return{r:rot(c.cy(x),c.cp(x),c.cr(x)),p:at(c.e,x)};};
 // ---- from OWN on in the axes of the land (z of the train - its way): through the ring, to the right over the side of the bridge, down to the treetops and into the line of the film
 const land=(x,m)=>{const q=M.mul(carry(x),m);q[14]-=iShift(FI+x);return q;},aim=w=>[Math.atan2(-w[8],w[10])*D2,Math.asin(clamp(-w[9],-1,1))*D2,-Math.atan2(w[1],w[5])*D2];
 const V0=8200-(701-B),film={cam:null,her:null,see:x=>{const f=V0+clock(x),c=film.cam(f).w,m=film.her(f);return{c,m,h:M.mul(c,m)};}};   // the film's own eye and girl at branch picture x
 const quint=(p,v,a,q,w,b,x0,x1)=>x=>{const n=x1-x0,u=(x-x0)/n;return[0,1,2].map(k=>{const d=q[k]-p[k],A=v[k]*n,E=w[k]*n,e=a[k]*n*n,g=b[k]*n*n;return p[k]+u*(A+u*(e/2+u*((10*d-6*A-4*E-1.5*e+.5*g)+u*((-15*d+8*A+7*E+1.5*e-g)+u*(6*d-3*A-3*E-.5*e+.5*g)))));});};
 let DN=null;const down=()=>{if(DN)return DN;const o=T.OWN,t=T.THRU,e=T.END,c=TRAINPASS.curve,h0=x=>land(x,G.her(x)),e0=x=>{const q=eye0(x);return land(x,[...q.r.slice(0,12),...q.p,1]);},P=m=>[m[12],m[13],m[14]],ddx=(f,x)=>{const a=f(x-1),b=f(x),d=f(x+1);return[b,V.mul(V.sub(d,a),.5),V.sub(V.add(a,d),V.mul(b,2))];};
  const Q=P(land(t,M.tr(...V.add(ringC((t-T.RING)/30),[.05,-.45,0])))),v=[.27,.02,-1.13],a=[.014,-.013,.002],A=ddx(x=>P(h0(x)),o),E=ddx(x=>P(film.see(x).h),e),w1=quint(...A,Q,v,a,o,t),w2=quint(Q,v,a,...E,t,e),way=x=>x<t?w1(x):w2(x);
  const hd=x=>{const d=V.sub(way(x+.5),way(x-.5));return[Math.atan2(d[0],-d[2])*D2,Math.asin(d[1]/V.len(d))*D2];};
  const s0=x=>{const m=M.mul(M.invRigid(e0(x)),h0(x)),z=-m[14];return[...aim(h0(x)),...aim(e0(x)),m[12]/z,m[13]/z,Math.log(z)];},s1=x=>{const q=film.see(x),z=-q.m[14];return[...aim(q.h),...aim(q.c),q.m[12]/z,q.m[13]/z,Math.log(z)];},a0=s0(o),b0=s0(o-1),a1=s1(e),b1=s1(e+1),L=(i,K)=>c([[o,a0[i]],...K,[e,a1[i]]],a0[i]-b0[i],b1[i]-a1[i]);
  const H=[106,118,131].map(x=>[x,...hd(x),...hd(x+4)]);
  return DN={way,hd,a:[L(0,[...H.map(q=>[q[0],q[3]]),[145,44],[160,72],[176,74]]),L(1,[[110,9],[124,5],[138,-8],[156,-16],[176,-9]]),L(2,[[108,3],[122,14],[138,24],[153,27],[168,14],[184,-5]]),
   L(3,[...H.map(q=>[q[0],q[1]]),[146,36],[162,62],[178,69]]),L(4,[[108,-2],[120,-1],[134,-8],[152,-17],[176,-17]]),L(5,[[112,1],[130,5],[148,8],[164,4],[178,-1]]),
   L(6,[[118,0],[134,-.01],[152,-.03],[172,-.05]]),L(7,[[112,-.13],[134,-.14],[156,-.10],[176,-.06]]),L(8,[[112,Math.log(2.95)],[134,Math.log(3.0)],[160,Math.log(3.35)]])]};};
 // her and the eye in the land at branch picture x
 const spot=x=>{if(x<=T.OWN){const q=eye0(x),c=land(x,[...q.r.slice(0,12),...q.p,1]),h=land(x,G.her(x));return{c,h,m:M.mul(M.invRigid(c),h)};}if(x>=T.END){const q=film.see(x);return{c:q.c,h:q.h,m:q.m};}
  const d=down(),q=d.a.map(f=>f(x)),z=exp(q[8]),h=rot(q[0],q[1],q[2]),R=rot(q[3],q[4],q[5]),p=d.way(x),e=V.sub(p,M.dir(R,[q[6]*z,q[7]*z,-z]));h[12]=p[0];h[13]=p[1];h[14]=p[2];const c=[...R.slice(0,12),...e,1];return{c,h,m:M.mul(M.invRigid(c),h)};};
 G.spot=spot;G.down=down;
 const camAt=(x,z,near)=>{const c=spot(x).c,k=[SWING,CAMX,CAMO];SWING=CAMX=CAMO=null;try{return mkCam([...c.slice(0,12),0,0,0,1],[c[12],c[13],c[14]+z],IF,near,4200);}finally{[SWING,CAMX,CAMO]=k;}};
 {const S=SCENES.I,own=S.cam;S.cam=function(f){return on()?camAt(X(f),iShift(f),.15):own.call(this,f);};}
 {const S=SCENES.V,cam=S.cam,her=S.her,shut=S.shut,item=S.item;film.cam=f=>cam.call(S,f);film.her=f=>her.call(S,f);
  S.cam=function(f){const x=on()?pic(f-V0):1e9;if(x>=T.END)return cam.call(this,f);const c=camAt(x,0,.12);c.r=c;return c;};
  S.her=function(f){const x=on()?pic(f-V0):1e9;return x>=T.END?her.call(this,f):spot(x).m;};
  S.shut=function(f){return on()?shut.call(this,f)*rate(pic(f-V0)):shut.call(this,f);};
  // she: the act's body goes over into that of the film between THRU and END; cloth and hair run on evenly into the film's
  S.item=function(f,cc,pc,t){const it=item.call(this,f,cc,pc,t);if(!on())return it;const x=pic(f-V0);if(x>=T.END)return it;const a=riderItem(FI+x,cc,pc,t),w=g5(T.THRU-4,T.END-8,x);
   a.P=w>0?posesBetween(a.P,it.P,w):a.P;a.P0=w>0?posesBetween(a.P0,it.P0,w):a.P0;a.look=between(a.look,it.look,w);a.broom=between(a.broom,it.broom,w);a.m=it.m;a.pm=it.pm;a.t=t;a.feel=1;a.u=it.u;return a;};}
 {const own=TRAINPASS.I;TRAINPASS.I=f=>on()&&f>=FI-1?true:own(f);}
 // ---- the clock of her body: it runs on for a moment and comes to rest; cloth and hair flutter on, there and back within the ride
 const still=f=>{const x=X(f);return x<=0?f:FI+16*(1-exp(-x/16));};
 const cloth=f=>{const x=X(f);if(x<=24)return f;const u=(x-24)*.8;return FI+24+22*sin(min(u/22*.8,PI/2))+(u/22*.8>PI/2?-9*(1-cos((u-22/.8*PI/2)*.14)):0);};
 G.cloth=cloth;
 // from 58 on the calm pictures of the recording, as in the film's world V: the later ones belong to a body that turns away, and her hip came out of the skirt. They run back a little, turn, and run on into the film's
 let RN=null;const calm=x=>{const q=RN||=(()=>{const o=[SCENES.V.run(V0+clock(T.END))];for(let i=0;i<150*4;i++)o.push(o[i]-(-.65+1.65*g5(112,150,T.END-(i+.5)/4))/4);return o;})(),i=clamp((T.END-x)*4,0,599),k=min(i|0,598);return mix(q[k],q[k+1],i-k);};
 const wear=(it,x)=>{const q=g5(58,76,x);if(q>=1){it.f=calm(x);it.f0=calm(x-.5);}else if(q>0)it.mix={b:calm(x),t:q};return it;};G.calm=calm;
 // the hip under the skirt a little slimmer still than the film makes it (27p_slim_hips.js): nothing of it comes through the cloth
 {const own=SLIMHIP.skin;SLIMHIP.skin=function(O,it){const o=own.call(this,O,it);if(!it||it.gt==null||!on())return o;const x=it.gt,k=1-.34*g5(50,64,x)*(1-g5(168,190,x));if(k<1){const q=o.slice();q[0]=M.mul(o[0],M.sc(k,k,k));return q;}return o;};}
 // ---- her left hand: [picture, wrist (space of her body), fingers point, palm looks]. W: how far it is off the stick
 const L0=[-.16,.10,-.36],hookIn=x=>M.pt(M.invRigid(G.her(x)),HK);
 const n=V.norm,PATH=[[0,[-.05,.10,-.24]],[14,[-.13,.13,-.28]],[24,[-.30,.19,-.29]],[36,[-.43,.33,-.24]],[47,[-.44,.47,-.20]]];
 const wayL=x=>{const h=hookIn(x),up=.105*(1-g5(50,T.HOOK,x))*g5(40,49,x),grip=V.add(h,[.075,.035+up,.055]);let p=TRAINPASS.curve(PATH.map(([a,q])=>[a,q[0]]),0,0),P=[0,1,2].map(k=>TRAINPASS.curve(PATH.map(([a,q])=>[a,q[k]]),0,0)(min(x,47)));P=V.mix(P,grip,g5(38,50,x));
  if(x>T.LET){const a=g5(T.LET,T.LET+12,x);P=V.add(P,[.10*a,.07*a,.10*a]);}return P;};
 const armL=x=>{const w=g5(0,14,x)*(1-g5(70,90,x));if(w<=0)return null;const o=g5(16,38,x),r=g5(T.LET,T.LET+8,x);return{p:wayL(x),a:n(V.mix([-.10,-.75,-.60],V.mix([-.86,-.34,-.30],[-.92,.05,-.30],r),o)),b:n(V.mix([.75,-.2,.1],[.05,-.92,.20],o)),w,open:r};};
 // from the stick to the hand off it (27c: hand)
 const lift=(P,s,h)=>{const J=RIGDATA,m=RIG.pose({...P,handL:null,handR:null})[BONE['ha'+s]],q=J['ha'+s],w=h.w,k=sin(PI*w);let e=V.mix(M.pt(m,J['wr'+s]),h.p,w);e=[e[0]-.03*k,e[1]+.02*k,e[2]];return{p:e,a:n(V.mix(M.dir(m,q.slice(0,3)),h.a,w)),b:n(V.mix(M.dir(m,q.slice(4,7)),h.b,w)),w};};
 const FIST=[70,72,34,0,72,74,36,0,74,76,38,0,76,74,38,0,30,18,14,18,12],EASE=[16,18,10,1,22,22,12,0,28,26,14,0,34,30,16,-1,6,10,6,8,4];
 const body=(P,x)=>{const c=g5(6,46,x)*(1-g5(70,96,x)),look=g5(78,96,x)*(1-g5(124,146,x)),hp=P.hpitch,o={...P};
  o.lean=P.lean-.20*c;o.twist=P.twist+.42*c;o.side=(P.side||0)-.20*c;
  o.hpitch=hp-.10*c-.05*look;o.hyaw=(P.hyaw||0)-.62*g5(14,40,x)*(1-g5(66,86,x))-.10*look;o.hroll=(P.hroll||0)+.05*c;
  const h=armL(x);if(h){const q=lift(o,'L',h),k=h.open*(1-g5(76,88,x));o.liftL=1;o.handL=q;o.poleL=V.mix(o.poleL||[-.45,-.2,.75],[-.35,-.85,.45],h.w);if(k>.001)q.fx={k:FIST.map((v,i)=>mix(v,EASE[i],k))};else q.fist=1;}return o;};
 // ---- the rider
 {const own=riderPose;riderPose=function(f){if(!on()||f<FI-1||f>FI+400)return own(f);const x=X(f),q=own(still(f)),b=buffet(f),r=spot(x).m,w=-g5(4,40,x);
   return{...q,p:V.mad([r[12],r[13],r[14]],b.p,w),ypr:V.mad([Math.atan2(r[8],r[10]),Math.asin(clamp(-r[9],-1,1)),Math.atan2(r[1],r[5])],b.r,w)};};}
 {const own=riderItem;riderItem=function(f,cam,pcam,t,extra){const it=own(f,cam,pcam,t,extra);if(!on()||f<FI-1)return it;const a=still(f),x=X(f);
   it.P=body(riderParams(a,riderPose(f)),x);it.P0=body(riderParams(still(f-.5),riderPose(f-.5)),x-.5);it.look=RLOOK.I(a);it.broom=broomShape(riderPose(f),RBROOM.I(a,riderPose(f)));it.f=cloth(f);it.f0=cloth(f-.5);wear(it,x);it.air=min(f,2406);it.gt=x;G.it=it;return it;};}
 {const own=RIDEFEEL.join;RIDEFEEL.join=(m,q)=>{q=own(m,q);if(!q||!on())return q;const w=1-g5(2,34,m-B);return{...q,turn:q.turn*w,ahead:q.ahead*w,gas:q.gas*w};};}
 // the cat looks at the bag, and then up to the ring
 CATACT.push((mv,g,it)=>{if(!it||it.gt==null||G.off)return mv;const x=it.gt+g-it.f,a=g5(26,42,x)*(1-g5(66,80,x)),b=g5(84,100,x)*(1-g5(T.THRU-2,T.THRU+20,x)),o={...mv};if(a>0){o.hy=mix(mv.hy,-1.0,a);o.hp=mix(mv.hp,.10,a);}if(b>0){o.hy=mix(o.hy,.05,b);o.hp=mix(o.hp,.42,b);}return o;});
 // ---- the bag: where the strap hangs (train), and how it swings: a pendulum that is dragged along by hand, hook and wind
 const gripAt=x=>{const it=M.mul(G.her(x),M.id()),h=armL(x),P=wayL(x);return M.pt(it,V.add(P,[-.075,-.035,-.055]));};
 const pivot=x=>x>=T.HOOK?HK:V.mix(gripAt(x),HK,g5(T.HOOK-6,T.HOOK,x));
 const SW={},swing=x=>{const k=Math.round(x*2)/2;if(SW[k])return SW[k];const w=.36,d=.045;let a=0,b=0;for(let i=0;i<70;i++){const u=k-i;if(u<1)break;const c=V.add(V.sub(pivot(u+1),V.mul(pivot(u),2)),pivot(u-1)),e=exp(-d*i*w*2)*sin(w*i)/w;a-=c[0]*e;b-=c[2]*e;}
  const q=g5(16,30,x)/.30;return SW[k]=[clamp(a*q,-.8,.8),clamp(b*q,-.8,.8)];};
 G.swing=swing;
 // it starts at her chest, wholly behind her back, and comes down into the hand on the way out
 const S0=1.22,bagM=x=>{const s=S0*g5(0,7,x),[a,b]=swing(x),air=.20*g5(18,40,x)+.035*sin(x*.41)+.02*sin(x*.93+1),p=V.add(pivot(x),[.05*(1-g5(5,20,x)),.27*(1-g5(5,21,x)),0]),tw=-.30+.12*sin(x*.13)*g5(20,40,x);
  return M.mul(M.tr(...p),M.mul(M.rx(-(b+air)),M.mul(M.rz(a),M.mul(M.ry(tw),M.sc(s,s,s)))));};
 G.bagM=bagM;
 const hookM=x=>{const o=g5(8,30,x),a=PI/2*(1-o);return M.mul(M.tr(HINGE[0]-.09*(1-g5(0,9,x)),HINGE[1],HINGE[2]),M.ry(-a));};
 // ---- small solid things from distances (as in 27c)
 const part=(list,lo,hi,res,k=.004)=>{const f=p=>{let d=1e9;for(const[,s,q]of list)d=smin(d,s(p),q??k);return d;},m=surfaceNets(f,lo,hi,res),v=[];for(let i=0;i<m.pos.length;i+=3){const p=[m.pos[i],m.pos[i+1],m.pos[i+2]],q=[m.nrm[i],m.nrm[i+1],m.nrm[i+2]];let b=1e9,mt=0;for(const[c,s]of list){const d=s(p);if(d<b){b=d;mt=c;}}let ao=0;for(const e of[.01,.03,.06])ao+=max(0,e-f(V.mad(p,q,e)))/e;v.push(...p,...q,mt,clamp(1-ao*.26,.25,1));}return new Mesh(new Float32Array(v),[3,3,2],m.idx);};
 let MS=null;const meshes=()=>{if(MS)return MS;const R=(c,b,r)=>p=>rbox(p,c,b,r),E=(c,r)=>p=>ell(p,c,r),K=(a,b,r,s)=>p=>cap(p,a,b,r,s??r),st=[[-.088,-.150],[-.080,-.100],[-.045,-.038],[-.012,-.004],[.012,-.004],[.045,-.038],[.080,-.100],[.088,-.150]];
  const bag=part([[0,R([0,-.255,0],[.125,.098,.044],.030)],[1,R([0,-.205,.012],[.133,.055,.044],.022),.002],[1,R([0,-.250,.050],[.131,.045,.007],.006),.006],
   [2,R([0,-.246,.0600],[.062,.040,.0045],.003),.0005],[3,E([0,-.243,.0645],[.0135,.0135,.005]),.0005],[4,R([-.088,-.262,.060],[.012,.048,.004],.003),.001],[4,R([.088,-.262,.060],[.012,.048,.004],.003),.001],[5,R([-.088,-.290,.064],[.015,.012,.005],.003),.0005],[5,R([.088,-.290,.064],[.015,.012,.005],.003),.0005],
   ...st.slice(1).map((q,i)=>[4,K([st[i][0],st[i][1],0],[q[0],q[1],0],.0085),.003])],[-.16,-.375,-.07],[.16,.02,.09],112);
  const hook=part([[6,R([-.004,0,0],[.012,.085,.045],.006)],[6,K([0,0,0],[ARM,0,0],.0125)],[6,K([.01,-.075,0],[ARM*.62,-.002,0],.0085)],[7,K([ARM,-.002,0],[ARM,-.020,.030],.0115)],[7,K([ARM,-.020,.030],[ARM,-.012,.058],.0105)],[7,K([ARM,-.012,.058],[ARM,.040,.070],.010)],[7,E([ARM,.044,.071],[.015,.015,.015])]],[-.03,-.11,-.07],[ARM+.04,.11,.10],96);
  return MS={bag,hook};};
 const VS=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aA;uniform mat4 uM,uPM,uVP,uPVP;out vec3 vP,vN,vR;out vec2 vA;out vec4 vC,vV;void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vN=mat3(uM)*aN;vR=aP;vA=aA;vC=uVP*w;vV=uPVP*(uPM*vec4(aP,1.));gl_Position=vC;}`;
 const FS=G_NOISE+`in vec3 vP,vN,vR;in vec2 vA;in vec4 vC,vV;uniform vec3 uCol[8],uSun,uEye;uniform float uGl[8];layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);if(!gl_FrontFacing)N=-N;int m=int(vA.x+.5);float g=n3(vR*46.)*.55+n3(vR*130.)*.45,gl=uGl[m];vec3 a=uCol[m]*(.74+.52*g);
 if(m<2){a*=.86+.28*smoothstep(.35,.7,n3(vR*17.+4.));}if(m==2){vec2 q=vec2(vR.x,vR.y+.246);float l=abs(q.y-.034+abs(q.x)*.62);a*=1.-.55*smoothstep(.0030,.0008,l)*step(abs(q.x),.056);}
 float nl=max(dot(N,uSun),0.),up=N.y*.5+.5,nv=clamp(dot(N,V),0.,1.);vec3 H=normalize(uSun+V),amb=mix(vec3(.30,.27,.25),vec3(.62,.72,.86),up)*vA.y;vec3 c=a*(amb*1.05+vec3(1.55,1.42,1.22)*nl*.85*vA.y);c+=vec3(1.5,1.4,1.25)*pow(max(dot(N,H),0.),mix(10.,70.,gl))*nl*gl*.6+amb*gl*.45*pow(1.-nv,3.);
 oC=vec4(c,1.);oV=vec4((vC.xy/vC.w-vV.xy/vV.w)*.5,length(uEye-vP),1.);}`;
 let P=null;const COL=[D(150,92,50),D(172,108,58),D(244,232,206),D(196,40,32),D(98,58,32),D(214,172,92),D(62,58,62),D(206,164,92)].flat(),GL=[.25,.3,.1,.5,.2,.9,.5,.9];
 const put=(mesh,m,pm,o)=>{(P||=new Prog('gtrain',FS,VS)).use({...o,uCol:COL,uGl:GL,uM:m,uPM:pm});mesh.draw();};
 const WH=[.42,4.17,-6.10];   // the brass whistle that stands on the boiler of the film
 // which layer the bag is in: with her while she holds it, in the world once it hangs still
 const mine=x=>x<T.LET+10;
 const world=(x,o)=>{const Q=meshes(),K=carry(x),k=carry(x-.5),g=gl;g.disable(g.CULL_FACE);if(x>0)put(Q.hook,M.mul(K,hookM(x)),M.mul(k,hookM(x-.5)),o);if(!mine(x))put(Q.bag,M.mul(K,bagM(x)),M.mul(k,bagM(x-.5)),o);};
 {const own=LINEEND.draw;LINEEND.draw=function(base){own.call(this,base);const x=G.w();if(x==null||!base)return;world(x,{uVP:base.uVP,uPVP:base.uPVP,uEye:base.uEye,uSun:ISUN});};}
 {const own=drawObjects;drawObjects=function(items,cam,pcam,...r){own(items,cam,pcam,...r);const x=G.x();if(x==null||G.off||JX&&JX.peek||items.length!==1||items[0].gt==null||x<=1||!mine(x))return;put(meshes().bag,M.mul(carry(x),bagM(x)),M.mul(carry(x-.5),bagM(x-.5)),{uVP:cam.vp,uPVP:pcam.vp,uEye:cam.pos,uSun:ISUN});};}
 // ---- the train lies along the bend with everything on it
 const hang=()=>{const S=SCENES.I;const a=S.tn;S.tn={use(v){const x=G.w();if(x!=null&&v.uVP){const K=carry(x),k=carry(x-.5);v={...v,uVP:M.mul(v.uVP,K),uPVP:M.mul(v.uPVP,k),uEye:M.pt(M.invRigid(K),v.uEye)};}a.use(v);return this;},set(k,v){a.set(k,v);}};
  const b=S.br;S.br={use(v){const x=G.w();if(x!=null)v={...v,uTM:M.mul(v.uTM,M.invRigid(carry(x)))};b.use(v);return this;},set(k,v){b.set(k,v);}};};
 {const own=iSparks;iSparks=function(f,cc,s){const x=G.w();if(iSpk&&!iSpk.gt){iSpk.gt=1;const u=iSpk.p.use;iSpk.p.use=function(v){const y=(GAME.at(ID)==null?1:1-g5(56,84,GAME.at(ID)));return u.call(this,{...v,uK:v.uK*y});};}own(f,x!=null?{...cc,vp:M.mul(cc.vp,carry(x)),pos:M.pt(M.invRigid(carry(x)),cc.pos)}:cc,s);};}
 // ---- steam: the whistle, the ring, and the chimney that holds its breath for it
 const Rg=t=>.30+2.35*ev(t/.62)+.22*t,rg=t=>.17+.30*ev(t/.5)+.05*t,ringC=t=>[2.35*ev(t/.75)+1.5*g5(.25,1.4,t),4.95+2.45*ev(t/.42)+.10*t,-17.75-2.4*ev(t/.8)-.25*t],tilt=t=>g5(.12,1.25,t);
 // frame of the ring: it leaves lying, stands up and turns to her
 const ringM=t=>{const k=tilt(t),nn=n(V.mix([0,1,0],[-.23,-.04,.97],k)),c=ringC(t),u=n(V.cross([0,1,.001],nn[1]>.999?[0,0,1]:nn)),w=V.cross(nn,u);return{c,u:n(V.cross(w,nn)),w,n:nn};};
 G.ring=x=>{const t=(x-T.RING)/30;return t<=0?null:{...ringM(t),R:Rg(t),r:rg(t)};};
 const puffs=f=>{const x=X(f),P=[],ph=iPh(f),add=(pos,t,R,a,wt,b)=>{const p=pos(t);P.push({p,pp:pos(t-.5/30),R,a,wt,b,L:ISUN,d0:V.sub(p,pos(t-ph[0].o/30)),d1:V.sub(p,pos(t-ph[1].o/30))});};
  const h=(e,k,i)=>hash1(e*1.91+k*37.7+i*5.3+211);
  // the whistle: a thin hissing jet that opens upwards
  for(let e=max(T.W1[0],floor(x)-34);e<=x&&e<=T.W2[1];e++){const v=e<=T.W1[1]?hump(T.W1[0]-1,T.W1[0]+1,T.W1[1]-1,T.W1[1]+1,e):hump(T.W2[0]-1,T.W2[0]+2,T.W2[1]-6,T.W2[1]+1,e);if(v<=0)continue;for(let k=0;k<8;k++){const t0=(x-e-h(e,k,0))/30;if(t0<=0||t0>1.05)continue;const an=h(e,k,1)*TAU,q=sqrt(h(e,k,2)),s=t=>.07+.72*max(t,0)**.75,pos=t=>{const u=max(t,0);return[WH[0]+.7*u+cos(an)*q*s(u)*.7,WH[1]+.58+2.7*ev(u/.20)+.7*u+q*.3*s(u)*sin(an*3),WH[2]+7*max(0,u-.2*ev(u/.2))+sin(an)*q*s(u)*.7];};
   add(pos,t0,s(t0)*mix(.7,1.05,h(e,k,3))+.10,.98*v*sstep(0,.03,t0)*exp(-((t0/.62)**2))*(1-sstep(.8,1.05,t0)),2.2,1.25);}}
  // the ring: rolls round its own middle line
  const t=(x-T.RING)/30;if(t>0){const N=54,a=sstep(0,.10,t)*(G.ringA?G.ringA(x):1);for(let k=0;k<N;k++)for(let j=0;j<2;j++){const q=(k+j*.5+.35*h(k,j,1))/N*TAU,ro=h(k,j,2)*TAU,e=j?.55+.35*h(k,j,3):.12,pos=u=>{const v=max(u,0),m=ringM(v),R=Rg(v)*(1+.030*sin(q*3+v*1.3)+.018*sin(q*5-v)),r=rg(v),z=ro+5.2*v,c=V.add(V.mul(m.u,cos(q)),V.mul(m.w,sin(q)));return V.add(V.mad(m.c,c,R+cos(z)*r*e),V.mul(m.n,sin(z)*r*e+.05*sin(q*2+v*1.7)));};
   add(pos,t,rg(t)*(j?mix(.62,.92,h(k,j,4)):1.02),a*(j?.92:1),.75,1.22);}}
  return P;};
 {const own=STEAMW.parcels;STEAMW.parcels=f=>{const L=own(f);if(!on()||f<FI||G.w()==null)return L;const x=X(f),K=carry(x),k=carry(x-.5),mv=q=>({...q,p:M.pt(K,q.p),pp:M.pt(k,q.pp)});
   for(const q of L)if(q.p[1]>4.2){const u=max(0,(q.p[2]+17.75)/IV),e=x-30*(u+.17*ev(u/.2));q.a*=1-.94*g5(T.RING-15,T.RING-5,e)*(1-g5(T.RING+26,T.RING+60,e));}
   return[...L,...puffs(f)].map(mv);};}
 // single streaks of air right before the dark wall of the cab look like scratches on the picture
 {const own=AIRJ.I;AIRJ.I=f=>{const r=own(f),x=G.x();return x==null||G.off||x>=T.END?r:{...r,streak:r.streak*(1-g5(4,34,x))};};}
 // ---- once, before the first picture: the film works out its own ways, so that none of them is made from ours
 // while she turns down into the valley light tops and dark gaps of the trees race past on both sides: a longer exposure (that of a whole picture) runs them together, so that nothing flickers there (tools/look/flash.py)
 {const own=G.comp0||=composite;composite=function(a,b,o){const n=GAME.at(ID);return own(a,b,n==null||!o?o:{...o,k:(o.k??1)*(1+2.4*g5(104,120,n)*(1-g5(160,186,n)))});};}
 const draw=(v,opt)=>{if(!G.ready){const k=GAME.now;GAME.now=null;try{journeyScene('I');journeyScene('V');for(let i=0;i<5;i++)journeyFlight(i);for(let n=B;n<=T.JOIN;n+=20)RIDEFEEL.at(n);TRAINPASS.at();SCENES.V.item(V0+100,film.cam(V0+100),film.cam(V0+99.5),0);hang();}finally{GAME.now=k;}G.ready=1;}drawFlight(v,opt);};
 GAME.add(ID,{B,N:T.N,join:T.JOIN,v:n=>B+clock(n),draw});return G;})();
