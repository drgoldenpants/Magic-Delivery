// ---------- the game: do_liner. She pulls up along the great liner, turns over its upper deck and tosses a parcel on to the roof before the funnel; the horn answers with white steam, streamers fly from the rails; she waves, turns back and flies on over the bow into the film ----------
// x: branch picture, also between two. The film's clocks run slower meanwhile: C(x) pictures of the scene (sea, ships; scene picture = 6948 + C), v(x) pictures of the flight (storm, evening light, clouds); at the end both are at END, at full pace.
// Places "on the ship": x forward, y up from the water, z to starboard, units of 2 m (38n_d_liner.js); they go with the ship.
// Everything grows from nothing after x = 0 and is gone at N - 3: from there on the film's own pictures.
const GAMELINER=(()=>{const F0=6948,g5=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*t*(t*(t*6-15)+10);},hump=(a,b,c,d,x)=>g5(a,b,x)*(1-g5(c,d,x)),key=(K,x)=>spline(K,x);
 const S={B:2123,N:270,END:138,F0,g5,hump,key,
  T:{grab:46,out:56,back:63,let:70,land:100,horn:[104,136],paper:105,wave:[113,138]},
  // where the parcel comes to lie (on the roof before the funnel), half its height above the roof
  SPOT:[-23.4,28.95,-7.2],
  // the eye on the ship: place | heading against the ship, up, roll, lens
  EYE:[[0,-38,8.6,-25.9],[14,-19.5,12.4,-30.0],[28,-10.0,19.8,-36.0],[42,-6.6,27.6,-37.0],[56,-6.3,32.2,-32.4],[70,-8.2,33.6,-26.0],[90,-12.2,33.5,-20.6],[108,-14.7,34.1,-17.6],[118,-15.8,34.8,-15.8],[130,-16.6,35.7,-13.4],[142,-16.0,36.6,-10.8],[154,-12.0,37.1,-9],[166,-2.6,37.3,-8.6],[178,13,37.2,-10],[190,34,36.9,-13],[202,58,36.5,-17],[214,82.5,36.2,-21],[226,107,36,-24],[238,130,35.6,-26],[250,152,35,-27],[262,172.5,34.5,-27.5],[280,203,34,-28]],
 LOOK:[[0,-3,-3.2,0],[10,0,-.5,-1],[24,20,3,-5],[40,51,-2,-7],[56,82,-7.5,-6],[70,106,-9.5,-3],[86,121,-9,0],[102,126,-7.5,0],[116,126,-5.5,0],[130,116,-5,3],[142,97,-5.5,6],[154,75,-6.5,7],[166,52,-7,6],[178,30,-6.5,5],[190,11,-5,3],[202,-1,-3,1],[214,-6,0,0],[230,-6,4,0],[250,-4,9,1],[280,-4,9,1]],
  // she before the eye: right, up, away | turned to the right, nose up, bank to the right (degrees, level axes)
  HER:[[0,-1.1,-.56,-4.35,3,8,0],[14,-1.0,-.50,-4.0,6,22,8],[28,-.78,-.42,-3.4,16,24,30],[42,-.64,-.42,-3.0,16,12,27],[56,-.64,-.45,-2.8,12,4,21],[70,-.64,-.46,-2.65,7,4,9],[90,-.60,-.42,-2.65,-4,5,1],[110,-.58,-.42,-2.7,-4,6,0],[124,-.55,-.43,-2.75,-8,6,-9],[142,-.50,-.44,-2.8,-15,5,-26],[166,-.50,-.44,-2.9,-15,2,-28],[190,-.58,-.40,-3.1,-8,2,-14],[208,-.66,-.30,-3.3,0,4,0],[280,-.72,-.12,-3.6,2,8,0]]};
 const soft=(K,s,a=0)=>{const M_=new Map();return x=>{let v=M_.get(x);if(v)return v;let n=0;const w0=s*Math.min(1,Math.max(.15,(x-a)/18));for(let i=-8;i<=8;i++){const w=exp(-i*i/12.5),q=key(K,x+i*w0/2.5);n+=w;v=v?v.map((o,k)=>o+w*q[k]):q.map(o=>o*w);}v=v.map(o=>o/n);if(M_.size>3e3)M_.clear();M_.set(x,v);return v;};};
 // how far it is given back to the film at the end
 const back=x=>1-g5(S.N-54,S.N-4,x);S.back=back;
 // a clock: full pace at first, slower by and by, full pace again at the end, END pictures in all
 const clock=(a,b,c,d)=>{const N=S.N-1,m=4,slow=x=>g5(a,b,x)*(1-g5(c,d,x)),I=[0],n=N*m;for(let i=0;i<n;i++)I.push(I[i]+slow((i+.5)/m)/m);const q=(N-S.END)/I[n];return x=>x<=0?x:x>=d?S.END-(N-x):x-q*(i=>{const k=Math.min(floor(i),n-1);return mix(I[k],I[k+1],i-k);})(x*m);};
 S.C=clock(6,34,232,262);S.V=clock(2,24,122,176);
 // picture of the scene <-> picture of the branch: round the picture being drawn they go at the same pace, so that motion blur stays that of the real way
 S.f=x=>{const k=GAME.at('do_liner')??x;return F0+S.C(k)+(abs(x-k)<4?x-k:S.C(x)-S.C(k));};S.n=f=>{const k=GAME.at('do_liner'),d=f-F0-S.C(k);if(abs(d)<4)return k+d;let lo=-400,hi=S.N+400;for(let i=0;i<40;i++){const m=(lo+hi)/2;if(F0+S.C(m)<f)lo=m;else hi=m;}return lo;};
 let eyeS,lookS,herS;S.fresh=()=>{eyeS=soft(S.EYE,5);lookS=soft(S.LOOK,5);herS=soft(S.HER,4);};S.fresh();
 // ---- the ship
 const ship=x=>SHIPS.place(SHIPS.TABLE[0],S.f(x)),H0=()=>SHIPS.TABLE[0][3];
 const toW=(x,q)=>{const P=ship(x);return[P.p[0]+P.d[0]*q[0]+P.r[0]*q[2],q[1],P.p[2]+P.d[2]*q[0]+P.r[2]*q[2]];},toS=(x,w)=>{const P=ship(x),a=w[0]-P.p[0],c=w[2]-P.p[2];return[a*P.d[0]+c*P.d[2],w[1],a*P.r[0]+c*P.r[2]];};
 const mat=x=>{const P=ship(x);return new Float32Array([P.d[0],0,P.d[2],0,0,1,0,0,P.r[0],0,P.r[2],0,P.p[0],0,P.p[2],1]);};
 // only while the picture itself is drawn: tables that are worked out from the way on the side see the film's own way
 S.on=()=>GAME.at('do_liner')<S.N-3&&GAME.at('do_liner')!=null&&!(JX&&JX.peek)&&!Object.prototype.hasOwnProperty.call(gl,'drawArrays');
 // ---- the eye: the way of the film goes over into the one given here
 const eye0=COASTP.eye;S.eye=f=>{const x=S.n(f),o=eye0(f);if(x<=0)return o;const w=g5(0,26,x)*back(x),e=eyeS(x),l=lookS(x),p=V.add(toW(x,e),[0,.10*sin(x*.071)*g5(50,80,x),0]),h=H0();
  return{p:V.mix(o.p,p,w),h:mix(o.h-h,l[0],w)+h,v:mix(o.v,l[1],w),r:mix(o.r,l[2],w),F:mix(o.F,1,w)};};
 COASTP.eye=f=>S.on()?S.eye(f):eye0(f);
 // ---- she. Level axes: turned with the eye, but neither its pitch nor its roll
 const her0=BOATS.her,calm=(x,k,s)=>sin(x*k+s)*g5(40,75,x);S.her=f=>{const x=S.n(f),m=her0.call(BOATS,f);if(x<=0)return m;const w=g5(0,24,x)*back(x),n=S.eye(f),q=herS(x),r=M.mul(M.invRigid(M.mul(M.rx(rad(n.v)),M.rz(rad(n.r)))),M.mul(M.ry(-rad(q[3]+1.4*calm(x,.083,1))),M.mul(M.rx(rad(q[4]+1.2*calm(x,.11,4))),M.rz(-rad(q[5]+1.6*calm(x,.067,2))))));
  const p=M.dir(M.rz(-rad(n.r)),[q[0]+.02*calm(x,.061,3),q[1]+.022*calm(x,.105,0),q[2]]),a=quat(m),b=quat(r);return unquat(slerp(a,b,w),V.mix([m[12],m[13],m[14]],p,w));};
 BOATS.her=function(f){return S.on()?S.her(f):her0.call(this,f);};

 // ================= how she sits, and her right hand =================
 const T=S.T;
 // picture | to the side, leaning forward, right shoulder ahead, head to the right, up
 S.SIT=[[30,0,1.0,.02,.08,.62],[46,.0,.66,.10,.10,.10],[56,.02,.60,.02,.18,.14],[63,.05,.58,-.30,.24,.18],[70,-.01,.70,.30,.16,.24],[78,-.02,.66,.24,.10,.16],[92,0,.60,.05,.10,.10],[104,0,.58,.0,.20,.18],[118,-.02,.56,-.02,.22,.26],[140,-.02,.58,.0,.20,.22],[160,0,.74,.02,.05,.34]];
 const sitW=x=>g5(18,46,x)*(1-g5(158,206,x));
 // the grip of the right hand from her shoulder | which way the fingers go | the string lies in the hand along this | elbow
 S.GRIP=[[T.grab-1,-.03,-.20,-.29, 0,-.8,-.6],[T.grab+1,-.03,-.20,-.29, 0,-.8,-.6],[T.out,.20,-.15,-.27, .05,-.9,-.4],[T.back,.24,-.27,.20, .1,-1,.1],[T.let-3,.21,-.24,-.20, .05,-.9,-.5],[T.let,.14,.12,-.37, .0,.1,-1],[T.let+5,.05,.31,-.28, -.1,.7,-.7],[T.let+13,.14,.10,-.33, 0,-.1,-1],[T.let+24,.02,-.18,-.33, 0,-.8,-.6]];
 const handAt=(P,x)=>{const lo=T.grab-13,hi=T.let+27;if(x<=lo||x>=hi&&x<=T.wave[0])return null;const J=RIGDATA,O=RIG.pose({...P,handL:null,handR:null}),sh=M.pt(O[1],V.add(J.shR,[0,P.shrug||0,0]));
  if(x<hi){const w=g5(lo,T.grab,x)*(1-g5(T.let+13,hi,x)),k=key(S.GRIP,x),h=HAND.round('R',V.add(sh,k.slice(0,3)),[0,.05,-1].map((v,i)=>v+[0,.6,.3][i]*g5(T.let-4,T.let+2,x)),k.slice(3,6));const fist=x<T.let||x>T.let+16?1:0;return{h:{...h,fist},w,bow:[.05,.10,0],pole:V.norm([.75,-.35+.3*g5(T.let-5,T.let,x),.45]),g:V.add(sh,k.slice(0,3))};}
  const[a,b]=T.wave,w=hump(a,a+14,b-6,b+12,x),s=sin((x-a-12)*TAU/11)*hump(a+8,a+16,b-10,b+2,x),l=sin((x-a-13.4)*TAU/11)*hump(a+8,a+16,b-10,b+2,x);
  return{h:{p:V.add(sh,[.17+.045*s,.33-.012*s*s,-.06]),a:V.norm([.10+.42*l,1,-.12]),b:V.norm([-.15,-.05,-1]),fist:0,soft:.3},w,bow:[.10,.0,-.02],pole:V.norm([.8,-.55,.15])};};
 S.act=(P,x)=>{if(x<=18)return P;const w=sitW(x),k=key(S.SIT,x),o={...P},hp=P.hpitch??P.lean*.62,br=.008*sin(x*.19);o.side=mix(P.side||0,k[0],w);o.lean=mix(P.lean,k[1]+br,w);o.twist=mix(P.twist||0,k[2],w);o.hyaw=mix(P.hyaw||0,k[3]+.03*sin(x*.07),w);o.hpitch=mix(hp,k[4]-br,w);
  o.gripL=V.mix(P.gripL||[0,-.01,-.2],[0,-.01,.01],w);o.gripR=V.mix(P.gripR||[0,-.01,-.285],[0,-.01,-.065],w);const h=handAt(o,x);if(h&&h.w>.002){const q=HAND.lift(o,'R',h.h,h.w,h.bow);if(q){if(h.h.soft&&!q.fist)q.soft=h.h.soft;o.handR=q;o.poleR=V.norm(V.mix(P.poleR||[.75,-.1,.55],h.pole,h.w));}}return o;};
 {const own=RIDEFEEL.apply;RIDEFEEL.apply=function(it,...a){const f=it.feel;own.call(this,it,...a);if(f||!it.feel||!S.on()||!(it.air>=F0))return;const x=S.n(it.air),P0=it.P0||it.P;it.P=S.act(it.P,x);it.P0=S.act(P0,x-.5);if(it.P.handR&&!it.P0.handR)it.P0.handR={...it.P.handR,w:.003};if(it.P0.handR&&!it.P.handR)it.P0.handR=null;};}

 // ================= the parcel =================
 // her space -> before the eye, as the world camera (lens 1) has it; the picture of her has a longer lens, so depths differ by k
 const camOf=x=>{const c=S.eye(S.f(x));return M.mul(M.tr(...c.p),M.mul(M.ry(-rad(c.h)),M.mul(M.rx(rad(c.v)),M.rz(rad(c.r)))));};
 const HANG=.155;// middle of the parcel under the hand
 S.swing=x=>{/* how far it hangs behind the hand, radians */return key([[T.grab,0],[T.out,-.25],[T.back-2,.45],[T.back+2,.75],[T.let-3,.55],[T.let,-.55]],x)[0];};
 const inHand=(P,x)=>{const h=P.handR;if(!h)return null;const g=HAND.where('R',h,HAND.PALM);return M.mul(M.tr(...g),M.mul(M.rx(-S.swing(x)),M.tr(0,-HANG,0)));};
 const pure=x=>{const f=S.f(x),m=S.her(f);let P=S.act(BOATS.body(f),x);return{m,h:inHand(P,x)};};
 // its place and turn in the picture of her at x; K: what her drawn place differs from the reckoned one
 S.parcel=(x,it,pre)=>{const cam=pre?it.pcam:it.cam,m=pre?it.pm||it.m:it.m,P=pre?it.P0:it.P;if(x<T.grab||!cam)return null;if(x<=T.let){const h=inHand(P,x);return h&&M.mul(m,h);}
  const k=cam.F/S.eye(S.f(x)).F,C=camOf(x),f=S.f(x),L=S.Lt||=(()=>{const q=pure(T.let),c=camOf(T.let),r=M.mul(q.m,q.h),p=[r[12],r[13],r[14]/k];return{p,s:toS(T.let,M.pt(c,p)),r:quat(M.mul(M.invRigid(M.mul(M.ry(0),mat(T.let))),M.mul([...c.slice(0,12),0,0,0,1],[...r.slice(0,12),0,0,0,1])))};})();
  const R=M.mul(M.invRigid(cam.w),m),Q=S.her(f),D=M.mul(R,M.invRigid(Q)),pl=pure(T.let),r=M.mul(pl.m,pl.h),d=M.pt(D,[r[12],r[13],r[14]]),s0=toS(T.let,M.pt(camOf(T.let),[d[0],d[1],d[2]/k]));
  const u=(x-T.let)/(T.land-T.let);let p,roll,yaw=0;if(u<1){p=V.mix(s0,S.SPOT,u);p[1]+=4*2.9*u*(1-u);roll=u;}else{const z=x-T.land,b=z<9?.55*4*(z/9)*(1-z/9):z<14?.14*4*((z-9)/5)*(1-(z-9)/5):0;p=V.add(S.SPOT,[-.75*(1-exp(-z/6)),b,.65*(1-exp(-z/6))]);roll=1;yaw=.25*(1-exp(-z/6));}
  const v=M.pt(M.invRigid(C),toW(x,p)),A=[...M.invRigid([...C.slice(0,12),0,0,0,1])],B=(()=>{const q=mat(x);return[q[0],q[1],q[2],0,q[4],q[5],q[6],0,q[8],q[9],q[10],0,0,0,0,1];})();
  const t0=M.mul(M.invRigid([...B]),M.mul([...C.slice(0,12),0,0,0,1],[...r.slice(0,12),0,0,0,1])),end=M.ry(-.9-yaw),q=roll>=1?end:M.mul(M.mul(end,unquat(slerp([0,0,0,1],quat(M.mul(M.invRigid(end),t0)),1-g5(0,1,roll)),[0,0,0])),M.rx(-TAU*roll));
  const o=M.mul(M.mul(A,B),q);o[12]=v[0];o[13]=v[1];o[14]=v[2]*k;/* so far off it would be a speck on a small screen: it grows a little on its way */const g=1+1.0*g5(0,1,u);for(let i=0;i<12;i++)o[i]*=g;return M.mul(cam.w,o);};
 let pm=null;const mesh=()=>{if(pm)return pm;const v=[],ix=[],W=.165,H=.105,D=.125,PA=[150,100,56],RE=[200,24,30];let n=0;const quad=(a,b,c,d,col,nn)=>{const N_=nn||V.norm(V.cross(V.sub(b,a),V.sub(d,a)));for(const p of[a,b,c,d])v.push(...p,...N_,...col.map(q=>q/255));ix.push(n,n+1,n+2,n,n+2,n+3);n+=4;};
  const box=(w,h,d,c,o=[0,0,0])=>{const e=[w,h,d];for(let i=0;i<3;i++)for(const s of[1,-1]){const j=(i+1)%3,k=(i+2)%3,p=(a,b)=>{const q=[0,0,0];q[i]=s*e[i];q[j]=a*e[j];q[k]=b*e[k];return V.add(q,o);},N_=[0,0,0];N_[i]=s;s>0?quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),c,N_):quad(p(-1,-1),p(-1,1),p(1,1),p(1,-1),c,N_);}};
  const b=.008;box(W,H-b,D-b,PA);box(W-b,H,D-b,PA);box(W-b,H-b,D,PA);
  for(const s of[1,-1])for(const t of[1,-1])quad([s*(W+.001),t*(H-.012),-(D-.012)],[s*(W+.001),t*.012,0],[s*(W+.001),t*.012,.004],[s*(W+.001),t*(H-.012),D-.012],[164,116,70],[s,0,0]);
  const st=.013;box(st,H+.006,D+.006,RE);box(W+.006,H+.006,st,RE);
  const strip=(P,w,ax)=>{for(let i=0;i+1<P.length;i++){const a=P[i],c=P[i+1],o=V.mul(ax,w),nn=V.norm(V.cross(ax,V.sub(c,a)));quad(V.sub(a,o),V.sub(c,o),V.add(c,o),V.add(a,o),RE,nn);}};
  for(const s of[1,-1]){strip(Array.from({length:11},(_,i)=>{const t=i/10*TAU;return[s*(.052-.052*cos(t))*1.05,H+.012+.030*sin(t)*(1-.2*cos(t))+.018*(1-cos(t))*.5,.018*s*sin(t/2)];}),.013,[0,.25,.97]);strip(Array.from({length:7},(_,i)=>{const t=i/6;return[s*.03*t+s*.05*t*t,H+.014+.012*sin(t*5),.03+.13*t];}),.011,[1,0,.1]);}
  strip(Array.from({length:9},(_,i)=>{const t=i/8*PI;return[0,H+.046*sin(t),.055*cos(t)];}),.006,[1,0,0]);
  return pm=new Mesh(new Float32Array(v),[3,3,3],ix);};
 let pp=null;S.drawParcel=(it,cam,pcam,L)=>{const x=S.n(it.air),a=S.parcel(x,it,0);if(!a)return;const b=S.parcel(x-.5,it,1)||a,g=gl;pp||=new Prog('gparcel',FS_GPARCEL,VS_GPARCEL);g.disable(g.CULL_FACE);g.enable(g.DEPTH_TEST);const s=1.0;pp.use({uVPo:cam.vp,uPVPo:pcam.vp,uM:a,uPM:b,uEyeO:cam.pos,...L,uSunC:V.mul(L.uSunC,.5)});mesh().draw();};
 // the sun stands behind the eye here, full on her back: she keeps the depth of colour of the film
 S.LIT={uSunC:.32};{const own=drawRider;drawRider=function(it,cam,pcam,L,t,velK){const l=it.lit;if(S.on()&&it.kind==='rider2'&&it.air>F0){const x=S.n(it.air),k=g5(8,62,x)*(1-g5(150,215,x)),o={...riderLight(it,L)};for(const n in S.LIT)o[n]=V.mul(o[n],mix(1,S.LIT[n],k));it.lit=o;}try{own(it,cam,pcam,L,t,velK);}finally{it.lit=l;}if(S.on()&&it.kind==='rider2'&&it.air>F0&&!(typeof NORIDER!=='undefined'&&NORIDER)){S.drawParcel(it,cam,pcam,L);S.front(it,cam,pcam);}};}

 // ================= steam, streamers, confetti =================
 // the wind over the ship, units a picture (12 m/s): from ahead of her as she looks over the deck, so what flies up from the rails comes past her
 S.WIND=[.05,.0,-.17];
 const cols=[[222,40,44],[250,190,40],[30,150,190],[244,240,228],[236,110,150],[70,170,90],[120,84,180],[246,130,40]].map(c=>D(...c));
 let rib=null,conf=null,pr=null,pc=null,ps=null,puff=null;
 const launch=()=>{const R=rng(4711),L=[],line=(n,a,b,z,y,v)=>{for(let i=0;i<n;i++){const x=mix(a,b,(i+.15+.7*R())/n);L.push([x,y,z,v]);}};line(34,-46,4,-11.7,27,-1);line(26,-57,-19,-9.2,29.3,-1);line(22,-49,-27,-6.6,32.1,-1);line(16,-24,4,11.7,27,1);line(18,-57,-19,9.2,29.3,1);
  const I=[];L.forEach(([x,y,z,s],i)=>{const t0=T.paper+22*R()*(.4+.6*R())+(z>0?4:0),vy=1.25+.65*R(),vz=s*(.35+.55*R())*(z>0?.5:1),vx=(R()-.5)*.8;I.push(x,y,z,t0,vx,vy,vz,9+9*R(),i%8,R(),R(),.8+.5*R());});return I;};
 const wind=x=>({uT_:x,uW_:S.WIND,uShip:mat(x),uShipP:mat(x-.5)});
 S.paper=(U,x,near)=>{if(x<T.paper)return;const g=gl;if(!rib){const n=72,v=[],ix=[];for(let i=0;i<=n;i++)v.push(i/n,-1,i/n,1);for(let i=0;i<n;i++)ix.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);rib=new Mesh(new Float32Array(v),[2],ix,launch(),[4,4,4]);
   const R=rng(99),c=[];for(let i=0;i<2600;i++){const s=R()<.72?-1:1,h=R();const[z,y,a,b]=h<.5?[11.7,27,-46,4]:h<.8?[9.2,29.3,-57,-19]:[6.6,32.1,-49,-27];c.push(mix(a,b,R()),y,s*z,T.paper+26*R()*R()+3,(R()-.5)*1.1,.9+1.3*R(),s*(.2+.9*R())*(s>0?.5:1),R(),Math.floor(R()*8),R(),R(),R());}conf=new Mesh(new Float32Array([-1,-1,1,-1,1,1,-1,1]),[2],[0,1,2,0,2,3],c,[4,4,4]);
   pr=new Prog('gstream',FS_GPAPER,VS_GSTREAM);pc=new Prog('gconf',FS_GPAPER,VS_GCONF);}
  g.disable(g.CULL_FACE);g.enable(g.DEPTH_TEST);g.depthFunc(g.LESS);g.depthMask(true);const q={...U,...wind(x),uCols:new Float32Array(cols.flat()),uSunS:S.sunS||=(()=>{const P=ship(0);return[SUN_D[0]*P.d[0]+SUN_D[2]*P.d[2],SUN_D[1],SUN_D[0]*P.r[0]+SUN_D[2]*P.r[2]];})(),uNear:near};pr.use(q);rib.draw();pc.use(q);conf.draw();};
 // the horn: puffs out of the front of the funnel's top; they slow down, swell, and the wind takes them
 S.PIPE=[-36.6,42.6,0];
 S.steam=(U,x,cam)=>{const[a,b]=T.horn;if(x<a)return;const n=64,g=gl,R=rng(5),P=[],e=toS(x,cam.pos);for(let i=0;i<n;i++){const r=[R(),R(),R(),R()],te=a+(b-a)*(i/n),t=x-te;if(t<=0)continue;const k=.085,m=(1-exp(-k*t))/k,W=S.WIND,v=[.30+.35*(r[0]-.5),1.05+.25*r[1],-.35+.45*(r[2]-.5)],p=[0,1,2].map(j=>S.PIPE[j]+W[j]*t+(v[j]-W[j])*m+(j===1?.02*t:0)),rad_=.45+2.9*(1-exp(-t/13))+.022*t;P.push([...p,rad_,r[3],(1-g5(22,64,t))*g5(0,2.5,t),t,te]);}
  if(!P.length)return;P.sort((p,q)=>V.len(V.sub(q.slice(0,3),e))-V.len(V.sub(p.slice(0,3),e)));const D_=new Float32Array(P.flat());ps||=new Prog('gsteam',FS_GSTEAM,VS_GSTEAM);
  if(!puff){const v=g.createVertexArray(),q=g.createBuffer(),d=g.createBuffer();g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,q);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindBuffer(g.ARRAY_BUFFER,d);for(const l of[1,2]){g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,32,(l-1)*16);g.vertexAttribDivisor(l,1);}puff={v,d};}
  g.bindVertexArray(puff.v);g.bindBuffer(g.ARRAY_BUFFER,puff.d);g.bufferData(g.ARRAY_BUFFER,D_,g.DYNAMIC_DRAW);g.disable(g.CULL_FACE);g.enable(g.DEPTH_TEST);g.depthMask(false);g.enable(g.BLEND);blendPre();ps.use({...U,...wind(x),uBil:LIVESKY.bulges(),uSunD:SUN_D});g.bindVertexArray(puff.v);g.drawArraysInstanced(g.TRIANGLES,0,6,P.length);g.bindVertexArray(null);g.disable(g.BLEND);g.depthMask(true);};
 let last=null;
 {const own=SHIPS.draw;SHIPS.draw=function(f,U,fog,girl){own.call(this,f,U,fog,girl);last=null;if(!S.on()||f<=F0)return;const x=S.n(f),c=S.eye(f),g=gl;last={U:{...U,...fog},x};g.enable(g.DEPTH_TEST);g.depthFunc(g.LESS);S.paper(last.U,x,0);S.steam(last.U,x,{pos:c.p});};}
 // what flies between her and the eye is drawn again in front of her, in her own layer
 const HERD=2.0;S.front=(it,cam,pcam)=>{if(!last||last.x<T.paper)return;gl.clear(gl.DEPTH_BUFFER_BIT);S.paper(last.U,last.x,HERD);};
 return S;})();
const VS_GPARCEL=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;uniform mat4 uM,uPM,uVPo,uPVPo;out vec3 vP,vN,vC,vL;out vec4 vS,vV;void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vL=aP;vN=mat3(uM)*aN;vC=aC;vS=uVPo*w;vV=uPVPo*(uPM*vec4(aP,1.));gl_Position=vS;}`;
const FS_GPARCEL=G_NOISE+`in vec3 vP,vN,vC,vL;in vec4 vS,vV;uniform vec3 uEyeO,uSky,uHor,uGnd,uSun,uSunC,uL2,uL2C;layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;
void main(){vec3 v=normalize(uEyeO-vP),N=normalize(vN);if(dot(N,v)<0.)N=-N;vec3 a=pow(vC,vec3(2.2));float red=step(.45,vC.r-vC.g);a*=.88+.2*n3(vL*38.)+.08*n3(vL*vec3(9.,160.,9.));vec3 c=a*mix(mix(uHor,uSky,clamp(N.y,0.,1.)),uGnd,clamp(-N.y,0.,1.)*.35);
 c+=a*.318*uSunC*max(dot(N,uSun)*.92+.08,0.)+a*.318*uL2C*max(dot(N,uL2),0.);vec3 h=normalize(uSun+v);c+=uSunC*.02*pow(max(dot(N,h),0.),24.)*(1.+3.*red);oC=vec4(min(c,vec3(6.)),1.);oV=vec4((vS.xy/vS.w-vV.xy/vV.w)*.5,length(uEyeO-vP),0.);}`;
const G_GAIR=`uniform float uT_,uNear;uniform vec3 uW_,uEye,uPEye;uniform mat4 uVP,uPVP,uShip,uShipP,uCamM;uniform vec3 uCols[8];
vec3 way(vec3 p,vec3 v,float t,float k,float s){t=max(t,0.);vec3 w=uW_+vec3(0.,-.045*s,0.);return p+w*t+(v-w)*(1.-exp(-k*t))/k;}
`;
const VS_GSTREAM=`#version 300 es
precision highp float;layout(location=0)in vec2 aQ;layout(location=1)in vec4 aA;layout(location=2)in vec4 aB;layout(location=3)in vec4 aC;`+G_GAIR+`out vec3 vN,vC,vP;out vec4 vS,vV;out float vF;
vec3 at(float s,float T,out vec3 ax){float t=T-aA.w-s*aB.w,k=.085;vec3 p=way(aA.xyz,aB.xyz,t,k,1.),q=way(aA.xyz,aB.xyz,t+1.5,k,1.);ax=normalize(q-p+vec3(1e-4,2e-4,0.));float g=smoothstep(2.,26.,t);
 p+=g*(vec3(.9,.5,.7)*sin(vec3(1.7,2.3,1.9)*(s*3.1+aC.y*6.)+T*vec3(.09,.12,.10)+aC.z*20.));vec3 u=normalize(cross(ax,vec3(.31,.2,.93))),w=cross(ax,u);float h=s*(26.+16.*aC.z)+aC.y*6.3+T*.05,r=(.10+.24*g)*smoothstep(0.,3.,t)*aC.w;return p+r*(u*cos(h)+w*sin(h));}
void main(){vec3 ax,a2,a3;float s=aQ.x;vec3 p=at(s,uT_,ax),q=at(s+.004,uT_,a2),o=at(s,uT_-.5,a3);float w=.10*aC.w*smoothstep(-.2,.6,uT_-aA.w-s*aB.w)*smoothstep(1.2,6.,distance((uShip*vec4(p,1.)).xyz,uEye));vec3 tn=normalize(q-p+1e-5),sd=normalize(ax*.8+cross(tn,vec3(.2,.9,.3))*.35);vN=mat3(uShip)*normalize(cross(tn,sd));vec4 W=uShip*vec4(p+sd*w*aQ.y,1.);vP=W.xyz;vC=uCols[int(aC.x+.5)];vF=1.;vS=uVP*W;vV=uPVP*(uShipP*vec4(o+sd*w*aQ.y,1.));gl_Position=vS;}`;
const VS_GCONF=`#version 300 es
precision highp float;layout(location=0)in vec2 aQ;layout(location=1)in vec4 aA;layout(location=2)in vec4 aB;layout(location=3)in vec4 aC;`+G_GAIR+`out vec3 vN,vC,vP;out vec4 vS,vV;out float vF;
mat3 rot(vec3 a,float t){float c=cos(t),s=sin(t);return mat3(c+a.x*a.x*(1.-c),a.x*a.y*(1.-c)+a.z*s,a.x*a.z*(1.-c)-a.y*s,a.x*a.y*(1.-c)-a.z*s,c+a.y*a.y*(1.-c),a.y*a.z*(1.-c)+a.x*s,a.x*a.z*(1.-c)+a.y*s,a.y*a.z*(1.-c)-a.x*s,c+a.z*a.z*(1.-c));}
vec3 at(float T,out mat3 R){float t=T-aA.w,k=.10+.05*aB.w;vec3 p=way(aA.xyz,aB.xyz,t,k,.7+aC.y);p+=smoothstep(2.,20.,t)*.35*sin(vec3(.21,.17,.24)*T+aC.yzw*40.);R=rot(normalize(aC.yzw-.5+1e-3),T*(.25+.45*aB.w)+aC.z*9.);return p;}
void main(){mat3 R,Q;vec3 p=at(uT_,R),o=at(uT_-.5,Q);float w=(.055+.05*aC.w)*step(0.,uT_-aA.w)*smoothstep(1.2,6.,distance((uShip*vec4(p,1.)).xyz,uEye));/* nothing right before the eye */vec3 e=vec3(aQ.x*w,aQ.y*w*.62,0.);vN=mat3(uShip)*R[2];vec4 W=uShip*vec4(p+R*e,1.);vP=W.xyz;vC=uCols[int(aC.x+.5)];vF=1.;vS=uVP*W;vV=uPVP*(uShipP*vec4(o+Q*e,1.));gl_Position=vS;}`;
const FS_GPAPER=`in vec3 vN,vC,vP;in vec4 vS,vV;in float vF;uniform vec3 uEye,uSun,uSunD;uniform mat4 uCamM;uniform float uNear;layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;
void main(){vec3 e=vP-uEye;float z=dot(e,-uCamM[2].xyz);if(uNear>0.&&z>uNear)discard;if(z<.5)discard;vec3 N=normalize(vN),V=-normalize(e);if(dot(N,V)<0.)N=-N;const vec3 L=vec3(-.21,.74,-.64);float d=dot(N,L);vec3 c=vC*(vec3(.50,.56,.66)*(.75+.25*N.y)+vec3(.95,.86,.70)*(max(d,0.)+.55*max(-d,0.)));
 oC=vec4(c,1.);oV=vec4((vS.xy/vS.w-vV.xy/vV.w)*.5,length(e),uNear>0.?0.:1.);}`;
const VS_GSTEAM=`#version 300 es
precision highp float;layout(location=0)in vec2 aQ;layout(location=1)in vec4 aA;layout(location=2)in vec4 aB;uniform mat4 uVP,uCamM,uShip;uniform vec3 uEye;out vec2 vQ;out vec3 vC,vX,vY,vZ;flat out vec4 vA;flat out vec4 vB;
void main(){vec3 c=(uShip*vec4(aA.xyz,1.)).xyz;vZ=normalize(uEye-c);vX=normalize(cross(vec3(0.,1.,0.),vZ));vY=cross(vZ,vX);vQ=aQ*1.25;vC=c;vA=aA;vB=aB;gl_Position=uVP*vec4(c+(vX*vQ.x+vY*vQ.y)*aA.w,1.);}`;
const FS_GSTEAM=G_D+`in vec2 vQ;in vec3 vC,vX,vY,vZ;flat in vec4 vA,vB;uniform highp sampler3D uBil;uniform vec3 uSunD,uEye;uniform float uT_;layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;
void main(){float r=length(vQ);float z=sqrt(max(0.,1.-min(r,1.)*min(r,1.)));vec3 N=vX*vQ.x+vY*vQ.y+vZ*z,q=N*vA.w;float s=vB.x*17.;vec4 a=textureLod(uBil,q/(2.2+vA.w*.55)+vec3(s,s*1.7-vB.z*.006,s*.6),1.),b=textureLod(uBil,q.zxy/(1.3+vA.w*.34)+vec3(s*2.1,vB.z*.010,s),1.);
 float d=1.-r+.60*(a.r-.5)+.16*(b.r-.5),al=smoothstep(.02,.34+.30*smoothstep(8.,50.,vB.z),d-.10)*vB.y;if(al<.004)discard;vec3 n=normalize(N-.95*(a.gba-.5)-.26*(b.gba-.5).yzx);float l=dot(n,uSunD)*.5+.5,h=.5+.5*n.y;
 vec3 c=mix(D(158.,176.,204.),D(255.,252.,246.),smoothstep(.10,.80,l*.75+h*.25+.35*(a.r-.5)))*1.02;al*=.80;oC=vec4(c*al,al);oV=vec4(0.);}`;
// The table of the clear blue has two ends that meet in the south, where the film never looks: here they are led into each other
{const own=LIVESKY.uni;let P=null;LIVESKY.uni=function(id,c,n){const r=own.call(this,id,c,n),k=GAME.at('do_liner');if(!(k>0&&k<GAMELINER.N-3)||id!=='D'||!r.uLvP||r.uLvP===POST.black||Object.prototype.hasOwnProperty.call(gl,'drawArrays'))return r;const g=gl,[a,b]=r.uLvB,N=91;
  if(!P||P.src!==r.uLvP){const fb=g.getParameter(g.FRAMEBUFFER_BINDING),f=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,r.uLvP);const h=14;g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,r.uLvP,0);const d=new Float32Array(6*h*4);g.readPixels(0,0,6,h,g.RGBA,g.FLOAT,d);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.deleteFramebuffer(f);P={src:r.uLvP,d,h,t:tex2D(N,h,g.RGBA16F),k:-1};}
  if(P.k!==k){P.k=k;const h=P.h,o=new Float32Array(N*h*4),w=GAMELINER.g5(2,34,k)*GAMELINER.back(k),at=(az,y,c)=>{const q=clamp((az-a)/(b-a))*5,i=floor(q),f=q-i,v=j=>P.d[(y*6+clamp(i+j,0,5))*4+c];return((1-f)**3*v(-1)+(3*f*f*f-6*f*f+4)*v(0)+(-3*f*f*f+3*f*f+3*f+1)*v(1)+f*f*f*v(2))/6;};
   for(let y=0;y<h;y++)for(let i=0;i<N;i++){const az=-180+360*i/(N-1),m=w*.5*GAMELINER.g5(100,180,abs(az));for(let c=0;c<3;c++)o[(y*N+i)*4+c]=mix(at(az,y,c),at(-az,y,c),m);o[(y*N+i)*4+3]=1;}g.bindTexture(g.TEXTURE_2D,P.t);g.texSubImage2D(g.TEXTURE_2D,0,0,0,N,h,g.RGBA,g.FLOAT,o);}
  return{...r,uLvP:P.t,uLvB:[-180,180,r.uLvB[2],r.uLvB[3]]};};}
// the tower of the slides without the arm across it, which stood there as a great white cross (first in sight about picture 24)
{const own=FLEET.kit,at=new Map();let V_=null;FLEET.kit=function(kind,...a){const K=own.call(this,kind,...a);if(kind!=='white'||!K||!(GAME.at('do_liner')>0&&GAME.at('do_liner')<GAMELINER.N-12))return K;
  if(!V_){const geo=SHIPKIT.geo;SHIPKIT.geo=function(){const G=geo.call(this),box=G.box,bar=G.bar;G.box=(...q)=>q[0]===-15.6&&q[1]===-13.2?0:box(...q);G.bar=(p,q,...e)=>bar(p,p[0]===-14.4&&q[0]===-14.4&&q[1]-p[1]===10?[q[0],q[1]-2.2,q[2]]:q,...e);return G;};try{V_=this.KINDS.white();}finally{SHIPKIT.geo=geo;}}
  let k=at.get(K);if(!k)at.set(K,k=Object.assign(Object.create(K),{b:V_.b,f:V_.f}));return k;};}
GAME.add('do_liner',{B:GAMELINER.B,N:GAMELINER.N,v:n=>GAMELINER.B+GAMELINER.V(n)});
{const own=journeyAt;journeyAt=function(n){const s=own(n),k=GAME.at('do_liner');if(k==null)return s;const d=GAMELINER.C(k)-GAMELINER.V(k);if(!(abs(d)>1e-9))return s;const f=s.f;return{...s,f:(j,m=n)=>f(j,m+d)};};}
