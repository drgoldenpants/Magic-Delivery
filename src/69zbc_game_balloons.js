// ---------- the game: do_balloons. She does not let the bunch go: she slows down, swings over to the small tower with the red roof and ties the balloons to its mast, before the moon. One comes loose and rises; the cat stretches after it. Then up over the roofs, back into her way ----------
// n: picture of the branch. x: place in the row of the city (39dz_short_city.js), counted from W0. The clock x = c(n) runs slowly while she is at the mast, never back. What is asked for a little before or after the picture being drawn
// (blur, speed of the air) is n + the same difference: so everything moves as fast as it is seen to.
const GAMEBALLOONS=(()=>{
 const ID='do_balloons',B=3734,W0=4378,N=150,X1=62,D=180/PI,g5=glide5,ev=t=>1-exp(-t),T={AT:60,LET:74,FREE:76},
  MAST=[73.2,45.60,932.93],SIDE=V.norm([-.55,0,.83]),TIE=V.mad(MAST,SIDE,.075);   // the mast: a square rod of ten centimetres, the lamp on its top at 45.9
 const G={T,B,N,off:0},on=()=>GAME.at(ID)!=null&&!G.off,E_=N-1;
 // ---- the clock
 const tab=(()=>{const h=n=>g5(3,34,n)*(1-g5(98,E_-2,n)),S=8,H=[0];for(let i=1;i<=E_*S;i++)H.push(H[i-1]+h((i-.5)/S)/S);const m=(E_-X1)/H.at(-1);return{S,H,m};})();
 const clock=n=>{if(n<=0)return n;if(n>=E_)return X1+n-E_;const x=n*tab.S,i=floor(x);return n-tab.m*mix(tab.H[i],tab.H[min(i+1,tab.H.length-1)],x-i);};
 // picture of the branch for a place w of the row, or null: in the film
 const nOf=w=>{if(!on())return null;const n0=GAME.at(ID),d=w-W0-clock(n0);if(abs(d)>6.5)return null;const n=n0+d;return n<=1e-6||n>=E_-1e-6?null:n;};
 // ---- her way and the way of the eye: the smoothest rows of numbers near their keys (as 39is_calm_glide.js), the three first and three last pictures are the film's
 const fit=(K,own,k0)=>{const n=N,a=Array.from({length:n},()=>[0,0,0,0]),r=new Float64Array(n),c=[-1,3,-3,1],add=(i,j,v)=>{if(j<=i)a[i][i-j]+=v;};
  for(let i=0;i+3<n;i++)for(let p=0;p<4;p++)for(let q=0;q<=p;q++)add(i+p,i+q,c[p]*c[q]);for(const[i,v,s=1]of K){a[i][0]+=k0*s;r[i]+=k0*s*v;}for(const i of[0,1,2,n-3,n-2,n-1]){a[i][0]+=1e6;r[i]+=1e6*own(i);}
  for(let i=0;i<n;i++)for(let k=min(3,i);k>=0;k--){let s=a[i][k];const j=i-k;for(let m=1;m<=3-k&&j-m>=0;m++)s-=a[i][k+m]*a[j][m];a[i][k]=k?s/a[j][0]:Math.sqrt(s);}
  for(let i=0;i<n;i++){let s=r[i];for(let k=1;k<=3&&i-k>=0;k++)s-=a[i][k]*r[i-k];r[i]=s/a[i][0];}for(let i=n-1;i>=0;i--){let s=r[i];for(let k=1;k<=3&&i+k<n;k++)s-=a[i+k][k]*r[i+k];r[i]=s/a[i][0];}return r;};
 const read=GLIDE.read,turned=(y,p,r)=>M.mul(M.ry(-rad(y)),M.mul(M.rx(rad(p)),M.rz(-rad(r)))),angles=m=>[Math.atan2(-m[8],m[10])*D,Math.asin(clamp(-m[9],-1,1))*D,-Math.atan2(m[1],m[5])*D],pt=m=>[m[12],m[13],m[14]];
 const bare=fn=>{const q=[CAMX,CAMO,SWING];CAMX=CAMO=SWING=null;try{return fn();}finally{[CAMX,CAMO,SWING]=q;}};
 const GRIP=[.40,.50,-.10],HERE=[48,4,0],AT0=V.sub(TIE,M.dir(turned(...HERE),GRIP));   // where the hand is at the mast (space of her body), how she stands there, and so her place
 const F={mat:CITY.rider.wMat,view:CITY.rider.wView};let C=null;
 const ways=()=>C||=(()=>{const own={};for(const i of[0,1,2,N-3,N-2,N-1]){const w=W0+clock(i),m=F.mat(w),c=bare(()=>F.view(w)),a=angles(m),e=angles(c.w),o=V.sub(c.pos,pt(m));own[i]=[...pt(m),...a,...o,...e,Math.log(c.F)];}
  const[X,Y,Z]=AT0,P=(k,L)=>L.map(q=>[q[0],q[1]+k,q[2]]),K=[
   [P(X,[[30,-6.3],[46,-1.10],[54,-.18],[61,0,9],[70,0,9],[79,0,9],[88,-.10,3],[102,-.55],[116,-1.6]]),2e-3],
   [P(Y,[[30,-5.6],[46,-.85],[54,-.12],[61,0,9],[70,0,9],[79,0,9],[88,.06,3],[102,.85],[116,5.0]]),2e-3],
   [P(Z,[[30,13.6],[46,2.5],[54,.38],[61,0,9],[70,0,9],[79,0,9],[88,-.12,3],[102,-1.9],[116,-10.5]]),2e-3],
   [[[26,30],[46,45],[62,HERE[0],4],[78,HERE[0],4],[98,32],[114,12],[130,10]],1e-4],[[[24,15],[46,9],[62,HERE[1],4],[78,HERE[1],4],[94,8],[110,11],[128,15]],1e-4],[[[22,9],[44,5],[62,HERE[2],4],[78,HERE[2],4],[96,-8],[112,-4],[130,3]],1e-4],
   // the eye, seen from her: metres right, up, back
   [[[28,-.55],[48,-.78],[62,-.80],[80,-.78],[100,-.40],[120,-.10]],1e-4],[[[28,.45],[48,.68],[62,.78],[80,.78],[100,.78],[120,.62]],1e-4],[[[28,2.50],[48,2.45],[62,2.55],[80,2.55],[100,2.62],[120,2.50]],1e-4],
   [[[24,15],[44,23],[62,24],[80,23],[98,12],[114,6],[132,8]],1e-4],[[[24,5],[44,3],[62,-1],[80,-.5],[96,-1],[112,1],[130,5]],1e-4],[[[24,3],[44,1.5],[62,0],[80,0],[98,-3],[114,-1],[130,1.6]],1e-4],
   [[[28,1.52],[62,1.50],[86,1.47],[116,1.38]].map(([n,v])=>[n,Math.log(v)]),1e-4]];
  return K.map(([k,s],j)=>fit(k,i=>own[i][j],s));})();
 const row=n=>ways().map(L=>read(L,n)),still=n=>g5(52,64,n)*(1-g5(80,96,n));
 const her=n=>{const v=row(n),m=turned(v[3],v[4],v[5]).slice(),s=still(n);m[12]=v[0]+.006*s*sin(n*.19);m[13]=v[1]+.012*s*sin(n*.145+1);m[14]=v[2];return m;};
 const eye=n=>{const v=row(n);return bare(()=>mkCam(turned(v[9],v[10],v[11]),[v[0]+v[6],v[1]+v[7],v[2]+v[8]],Math.exp(v[12]),.12,9000));};
 G.her=n=>n<=0||n>=E_?F.mat(W0+clock(n)):her(n);G.eye=n=>n<=0||n>=E_?F.view(W0+clock(n)):eye(n);
 {const R=CITY.rider,m0=R.wMat,v0=R.wView,m1=R.mat,v1=CITY.view;R.wMat=w=>{const n=nOf(w);return n==null?m0(w):her(n);};R.wView=w=>{const n=nOf(w);return n==null?v0(w):eye(n);};
  R.mat=f=>{const n=nOf(CSHORT.w(f));return n==null?m1(f):her(n);};CITY.view=f=>{const n=nOf(CSHORT.w(f));return n==null?v1(f):eye(n);};R.view=CITY.view;
  const it0=R.item;R.item=function(f,...a){const it=it0.call(this,f,...a);if(on()){it.m=R.mat(f);it.pm=R.mat(max(CITY.E0,f-.5));}return it;};}
 // the step of the film's eye (69g) goes to nothing while she is at the mast: there the hand must be where the mast is
 {const own=EYEBACK.at;EYEBACK.at=function(m){const q=own.call(this,m);if(!q||!on()||m==null)return q;const n=GAME.at(ID),k=1-g5(6,48,n)*(1-g5(98,140,n));return k<=0?null:q.map(v=>v*k);};}
 {const own=RIDEFEEL.join;RIDEFEEL.join=(m,q)=>{q=own(m,q);if(!q||!on())return q;const n=GAME.at(ID),w=1-g5(2,32,n)*(1-g5(104,142,n));return{...q,turn:q.turn*w,ahead:q.ahead*w,gas:q.gas*w,lean:q.lean*w,up:q.up*w};};}
 // ---- her pose. First that of the film: her arm, already lifted to let them go, comes down again beside her (the film's own picture r+back(n), always before the hand opens)
 let O=null,own=null;const back=n=>-2+ev(max(n,0))-13*g5(5,32,n);
 const inHer=(n,p)=>M.pt(M.invRigid(G.her(n)),p),ring=n=>{const a=TAU*g5(T.AT+1,T.LET-1,n),k=g5(T.AT-2,T.AT+4,n)*(1-g5(T.LET-5,T.LET,n));return[.055*sin(a)*k,.025*sin(a*2)*k,.040*(1-cos(a))*k];};
 const hold=n=>V.add(V.add(TIE,V.mul([-.10,.07,.16],1-g5(T.AT-10,T.AT+1,n))),ring(n));   // the hand on its way round the mast
 const reach=(n,P)=>{const a=g5(26,50,n),o={lean:.66,side:.10,twist:-.20,shrug:.012},r=g5(T.LET,T.LET+9,n),st=[.04,.97,.10],near=g5(T.AT-9,T.AT,n),h=HAND.round('R',near<1?V.mix(GRIP,inHer(n,hold(n)),near):inHer(n,hold(n)),st,[.62,.08,-.78]);
  let q=h;if(n>T.LET){const u=V.norm(V.mix([.30,.62,-.72],[.40,.10,-.90],g5(78,98,n))),b=V.norm(V.mix([-.70,.10,-.60],[-.12,-.95,-.10],g5(76,98,n)));q={p:V.add(HAND.round('R',M.pt(M.invRigid(G.her(min(n,T.LET+6))),TIE),st,[.62,.08,-.78]).p,V.mul([-.09,.05,.13],r)),a:V.norm(V.mix(h.a,u,r)),b:V.norm(V.mix(h.b,b,r)),fist:0};}
  return{a,o,q};};
 const armOnly=(n,P)=>{const f=own.pose(O.r+back(n),P),e=1-g5(78,102,n),R=reach(n,P),o={...f};delete o.hyaw;delete o.hpitch;if(R.a<=0)return o;for(const k in R.o)o[k]=mix(f[k]??P[k]??0,R.o[k],R.a);if(e<1)for(const k in R.o)o[k]=mix(P[k]||0,o[k],e);
  const h=f.handR?HAND.mixh(f.handR,R.q,R.a):R.q;h.fist=n<=T.LET?1:0;o.handR=HAND.lift({...P,...o},'R',h,e,[.17,.02,-.22]);return o;};
 const film=n=>({...RIG.DEF,...base(W0+clock(n))});let base0=null;const base=w=>{const c=O.balloons,k=c.pose,g=O.gull.pose;c.pose=()=>({});O.gull.pose=()=>({});try{return CITY.rider.wParams(w);}finally{c.pose=k;O.gull.pose=g;}};
 const grip=n=>{const P=film(n),m=RIG.pose({...P,...armOnly(n,P)})[BONE.haR];return M.pt(G.her(n),M.pt(m,RIGDATA.gcR));};
 // ---- the bunch, worked out picture by picture from the film's own at the join; A: the ten that stay (and the eleventh as long as it is with them), L: the one that comes loose, with its own string
 const LOOSE=6;let TB=null;const LN=i=>.47+.040*(i%4)+.24*(i/11);
 const bunch=()=>TB||=(()=>{const n0=BUNCH.N,at=n=>own.at(O.r-2+n),a=at(-1),b=at(0),A=[{k:a.k,p:a.p},{k:b.k,p:b.p}],Lo=[],S=16,dt=1/(FPS*S),J=LOOSE;let P=b.p.map(p=>p.slice()),Q=b.p.map((p,i)=>V.mul(V.sub(p,a.p[i]),FPS)),K=b.k,kn=null,kv=[0,0,0],Kp=V.mul(V.sub(b.k,a.k),FPS);
  const H=Array.from({length:T.LET+2},(_,n)=>n?grip(n):b.k),holdAt=t=>{if(t>=T.LET)return TIE;const i=floor(t);return V.mix(V.mix(H[i],H[i+1],t-i),TIE,g5(T.LET-5,T.LET,t));};
  for(let n=0;n<N+2;n++){for(let s=1;s<=S;s++){const t=n+s/S,h=holdAt(t),Kv=V.mul(V.sub(h,K),1/dt),slow=g5(6,44,t),gust=.35*sin(t*.071)+.25*sin(t*.117+1),wind=V.mix([.12,0,-3.2],[.55+gust,0,-.75+.5*gust],slow),free=t>T.FREE,rel=(q=>V.mul(q,mix(1,1.5*Math.tanh(V.len(q)/1.5)/(V.len(q)+1e-6),g5(0,6,t))))(V.mul(V.sub(wind,Kv),.14+.10*slow));/* she takes the air round her along: when she gathers speed they are not left behind */const push=t<T.LET?V.mul(V.sub(Kv,Kp),.88):[0,0,0];Kp=Kv;K=h;if(free&&!kn){kn=K.slice();}
    for(let i=0;i<n0;i++){Q[i]=V.add(Q[i],push);const lo=free&&i===J,w=t<T.LET?V.add(Kv,rel):wind,r=V.sub(lo?V.add(wind,[.2,0,-.3]):w,Q[i]),sp=V.len(r);Q[i]=V.mad(Q[i],r,min(.5,dt*(lo?2.6:1.9)*(1+.32*sp)));Q[i][1]+=dt*(lo?10:13);P[i]=V.mad(P[i],Q[i],dt);}
    if(kn){kv=V.mad(kv,V.sub([0,-.8,0],kv),min(1,dt*5));kn=V.mad(kn,kv,dt);}
    for(let it=0;it<3;it++){for(let i=0;i<n0;i++)for(let j=0;j<i;j++){const d=V.sub(P[i],P[j]),l=V.len(d)+1e-6,m=.318;if(l<m){const e=V.mul(d,(m-l)*.42/l);P[i]=V.add(P[i],e);P[j]=V.sub(P[j],e);Q[i]=V.mad(Q[i],e,.35/dt*.12);Q[j]=V.mad(Q[j],e,-.35/dt*.12);}}
     for(let i=0;i<n0;i++){const lo=kn&&i===J,c=lo?kn:K,v=lo?kv:Kv,d=V.sub(P[i],c),l=V.len(d),x=l-LN(i)-.19;if(x>0){const e=V.mul(d,1/l);if(lo){kn=V.mad(kn,e,x);kv=V.mad(kv,e,max(0,V.dot(V.sub(Q[i],kv),e)));continue;}P[i]=V.mad(P[i],e,-x);const u=V.dot(V.sub(Q[i],v),e);if(u>0)Q[i]=V.mad(Q[i],e,-u);}}}}
   A.push({k:K.slice(),p:P.map(p=>p.slice())});Lo.push({k:kn?kn.slice():K.slice(),p:P.map(p=>p.slice())});}
  return{A,L:[A[0],A[1],...Lo]};})();
 const mid=q=>q.p.reduce((a,p)=>V.add(a,p),[0,0,0]).map(v=>v/q.p.length),spot=n=>BUNCH.at(bunch().A,-1,n),lone=n=>BUNCH.at(bunch().L,-1,n).p[LOOSE];G.spot=spot;G.lone=lone;G.grip=grip;
 const look=(n,P)=>{const s=spot(n),b=inHer(n,V.mix(s.k,mid(s),.55)),h=inHer(n,V.add(TIE,[0,.05,0])),l=inHer(n,lone(n)),a=lookAt(P,b),c=lookAt(P,h),d=lookAt(P,l),k1=g5(34,52,n),k2=g5(T.FREE+1,T.FREE+13,n),k3=1-g5(100,122,n),m=k=>mix(mix(a[k],c[k],k1),d[k],k2);return{hyaw:mix(P.hyaw||0,m('hyaw'),k3*.95),hpitch:mix(P.hpitch??P.lean*.62,m('hpitch'),k3*.95)};};
 const pose=(n,P)=>{const o=armOnly(n,P),f=own.pose(O.r+back(n),P),q=look(n,{...P,...o}),k=g5(2,30,n);o.hyaw=mix(f.hyaw??q.hyaw,q.hyaw,k);o.hpitch=mix(f.hpitch??q.hpitch,q.hpitch,k);return o;};
 // the cat looks up at them, at the hand and the mast, and when one comes loose it stretches up and reaches for it once
 const cat=(n,P)=>{const f=own.cat(O.r+back(n),P),s=spot(n),h=catLook(P,inHer(n,TIE)),l0=inHer(n,lone(n)),l=catLook(P,l0),k1=g5(40,58,n)*(1-g5(74,84,n)),k2=g5(74,85,n)*(1-g5(104,122,n)),o={...f};for(const k in h)o[k]=mix(mix(f[k]||0,h[k]*.8,k1),l[k]*.95,k2);const e=1-g5(98,122,n);for(const k in o)if(k!=='paw')o[k]*=max(e,k in h?0:e);
  const up=g5(78,90,n)*(1-g5(100,112,n)),st=g5(84,92,n)*(1-g5(97,107,n));o.cr=(o.cr||0)*(1-up)-.25*up;o.eR=(o.eR||0)*(1-up)-.2*up;o.eL=(o.eL||0)*(1-up)-.2*up;o.lx=(o.lx||0)+.34*up;o.sq=(o.sq||0)+.15*up;if(st>0){const c=[0,.42,-.30],d=V.norm(V.sub(l0,c));o.paw={to:V.mad(c,d,.34),s:st,g:1};}return o;};
 const things=n=>{const pick=(q,ok)=>({a:q.things.filter((_,j)=>ok(j)),l:q.strings.filter((_,j)=>ok(j))}),t=bunch(),w=[.2,0,-.5],a=pick(BUNCH.parts(t.A,-1,n,{wind:w}),j=>j!==LOOSE),b=pick(BUNCH.parts(t.L,-1,n,{wind:w}),j=>j===LOOSE);return{a:[...a.a,...b.a],l:[...a.l,...b.l]};};
 // the ends of the strings whip round the mast and hold the bunch there, under the lamp
 const wound=n=>{const s=g5(T.AT+4,T.LET+2,n);if(s<=0)return[];const a0=Math.atan2(SIDE[0],SIDE[2]),L=[];for(let j=0;j<4;j++){const p=[];for(let i=0;i<=30;i++){const a=i/30*s*TAU*2.2,sq=max(abs(sin(a0+a)),abs(cos(a0+a))),r=.056/sq*.93+.004*j/3;p.push([MAST[0]+sin(a0+a)*r,TIE[1]-.004*j-.016*a/TAU+.010*sin(a+j),MAST[2]+cos(a0+a)*r]);}L.push({p,q:p,w:.0032,c:[.80,.78,.74],a:.95});}return L;};
 G.pose=pose;G.bunch=bunch;
 // ---- into the film's things
 const patch=()=>{if(O)return;O=CITY.rider.moments();const b=O.balloons;own={pose:b.pose,cat:b.cat,things:b.things,at:b.at};for(const[k,fn]of[['pose',pose],['cat',cat]]){const o=b[k];b[k]=(f,P)=>{const n=nOf(f);return n==null?o(f,P):fn(n,P);};}
  {const o=b.things;b.things=f=>{const n=nOf(f);if(n==null)return on()&&GAME.at(ID)>N/2?{a:[],l:[]}:o(f);return things(n);};}
  // the gull that comes to her side in the film keeps its place beside her
  {const g=O.gull,o=g.things;g.things=f=>{const q=o(f),n=nOf(f);if(n==null||!q.a.length)return q;const m=(f,n)=>M.mul(her(n),M.invRigid(F.mat(f))),A=m(f,n),Q=m(f-.5,max(n-.5,.001));return{a:q.a.map(e=>({...e,b:e.b.map(b=>M.mul(A,b)),q:e.q&&e.q.map(b=>M.mul(Q,b))})),l:q.l};};}};
 {const P=CITY.part.life,i=P.init,h=P.held,d=P.draw;P.init=function(){i.call(this);patch();};
  P.held=function(w,m){const n=O&&m===O.balloons?nOf(w):null;return n==null?h.call(this,w,m):1;/* drawn with her as long as they are to be seen: behind the lamp's glow their colours would change on the spot */};
  P.draw=function(X){d.call(this,X);const n=X.pass==='main'?nOf(X.w):null;if(n!=null){const l=wound(n);if(l.length)this.ln.push([l,this.env(X,CITY.rider.light(X.f))]);}};}
 // what the city works out once from her way is worked out from the film's, before the first picture of the branch
 let warm=0;GAME.add(ID,{B,N,v:n=>B+clock(n),draw(v,opt){if(!warm){warm=1;const k=GAME.now;GAME.now=null;try{drawFlight(B,opt);}finally{GAME.now=k;}}drawFlight(v,opt);}});
 G.patch=patch;G.clock=clock;return G;})();
