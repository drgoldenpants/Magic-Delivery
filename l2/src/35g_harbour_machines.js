// ---------- level 2, S5: the machines of the harbour: steam engines that drive wheels, winches that haul the ropes in, gas for the ships, gauges, clocks ----------
// Wheels turn about z in their own frame and mesh as KIT.meshAngle says. Each pier shows its machines to the side on which she passes: SIDE -1 west, +1 east.
const HMACH={SIDE:[-1,1,1,-1],
 // ---- shapes, once
 shapes(){const K=KIT,MM=K.M,S={},j=(...a)=>K.join(...a),box=(w,h,d,x,y,z,m,o={})=>[K.box(w,h,d,{m,...o}),M.tr(x,y,z)];
  // boiler of copper with bands of brass on an iron cradle, fire door, dome, safety valve, gauges, chimney with a crown. Length along z
  {const b=new HB(),l=5.2,r=1.12;b.at(M.mul(M.tr(0,2.0,0),M.rx(PI/2)),b=>{b.lathe([[0,-l/2-.18],[r*.55,-l/2-.14],[r*.92,-l/2],[r,-l/2+.12],[r,l/2-.12],[r*.92,l/2],[r*.55,l/2+.14],[0,l/2+.18]],36,'copper');for(let i=0;i<5;i++){const y=mix(-l/2+.25,l/2-.25,i/4);b.lathe([[r+.005,y-.09],[r+.035,y-.08],[r+.035,y+.08],[r+.005,y+.09]],36,'brass');}});
   b.at(M.tr(0,2.95,-.7),b=>b.lathe([[.52,0],[.52,.55],[.46,.80],[.28,.98],[.02,1.04]],24,'brass'));for(const s of[1,-1])b.at(M.tr(s*.16,3.92,-.7),b=>b.lathe([[.05,0],[.05,.35],[.09,.36],[.09,.44],[.02,.5]],10,'steel'));
   b.at(M.tr(0,2.9,1.75),b=>b.lathe([[.40,0],[.40,.25],[.33,.35],[.30,3.6],[.30,3.6],[.44,3.7],[.55,4.05],[.55,4.05],[.49,4.05],[.38,3.75]],24,'iron'));b.at(M.tr(0,2.9,1.75),b=>{for(const y of[1.2,2.4])b.lathe([[.32,y-.05],[.355,y-.04],[.355,y+.04],[.32,y+.05]],24,'brass');});
   for(const z of[-1.6,0,1.6]){b.box([0,.55,z],[1.0,.55,.13],'iron');b.box([0,.06,z],[1.25,.06,.28],'iron');}
   b.kit(K.pipe([[0,3.7,-.7],[0,4.3,-.7],[1.5,4.3,-.7],[1.5,1.4,-.7]],.11,1.4));b.kit(K.pipe([[-.8,2.6,-1.9],[-1.5,2.6,-1.9],[-1.5,.2,-1.9]],.08,1.1));
   const g=K.gauge?K.gauge(.26,.8):null;if(g)for(const[x,y]of[[-.42,2.5],[.42,2.5],[0,3.0]])b.kit(g,M.tr(x,y,l/2+.16));if(K.wheelValve)for(const[x,y,z]of[[1.5,2.6,-.58],[-1.5,1.5,-1.78]])b.kit(K.wheelValve(.24),M.tr(x,y,z));
   S.boiler=b.solid();S.stack=[0,7.0,1.75];}
  // engine bed: cylinder, slide bars, two bearings. The crank turns about z at (0,1.7,0); the cylinder lies at -x
  {const b=new HB();b.box([-1.9,.35,0],[3.3,.35,.75],'iron');b.at(M.mul(M.tr(-4.0,1.7,0),M.rz(PI/2)),b=>{b.lathe([[0,-.95],[.62,-.95],[.62,-.80],[.50,-.78],[.50,.78],[.62,.80],[.62,.95],[0,.95]],28,'copper');for(const y of[-.4,0,.4])b.lathe([[.505,y-.05],[.535,y-.04],[.535,y+.04],[.505,y+.05]],28,'brass');});
   b.box([-4.0,.9,0],[.8,.45,.45],'iron');for(const s of[1,-1])b.bar([-3.0,1.7+s*.30,0],[-1.3,1.7+s*.30,0],.16,.08,'steel');b.box([-1.3,1.2,0],[.08,.6,.12],'iron');for(const z of[-.62,.62]){b.box([0,1.05,z],[.34,.72,.13],'iron');b.at(M.mul(M.tr(0,1.7,z),M.rx(PI/2)),b=>b.lathe([[.0,-.17],[.30,-.17],[.30,.17],[0,.17]],20,'brass'));}
   b.box([-4.0,2.42,0],[.62,.18,.26],'brass');b.kit(K.pipe([[-4.0,2.55,0],[-4.0,3.2,0],[-5.4,3.2,0],[-5.4,.2,0]],.10,1.2));S.bed=b.solid();}
  {const b=new HB();b.at(M.rx(PI/2),b=>b.lathe([[0,-.8],[.12,-.8],[.12,1.5],[0,1.5]],16,'steel'));for(const z of[-.24,.24])b.box([.3,0,z],[.55,.2,.07],'steel');b.at(M.mul(M.tr(.65,0,0),M.rx(PI/2)),b=>b.lathe([[0,-.3],[.09,-.3],[.09,.3],[0,.3]],12,'brass'));S.crank=b.solid();}
  {const b=new HB();b.bar([0,0,0],[2.3,0,0],.10,.17,'steel');for(const x of[0,2.3])b.at(M.mul(M.tr(x,0,0),M.rx(PI/2)),b=>b.lathe([[0,-.09],[.17,-.09],[.17,.09],[0,.09]],16,'brass'));S.rod=b.solid();}
  {const b=new HB();b.bar([0,0,0],[-1.75,0,0],.09,.09,'steel');b.box([0,0,0],[.16,.24,.12],'brass');S.cross=b.solid();}
  S.fly=K.gear(96,.05,.32,6,'curve',{m:MM.iron});{const b=new HB();b.at(M.rx(PI/2),b=>b.lathe([[2.30,-.2],[2.56,-.2],[2.56,-.2],[2.56,.2],[2.56,.2],[2.30,.2]],64,'iron'));for(let i=0;i<6;i++){const a=i/6*TAU;b.bar([.2*cos(a),.2*sin(a),0],[2.35*cos(a),2.35*sin(a),0],.16,.10,'iron');}b.at(M.rx(PI/2),b=>b.lathe([[0,-.3],[.34,-.3],[.34,.3],[0,.3]],20,'brass'));b.at(M.rx(PI/2),b=>b.lathe([[2.57,-.17],[2.585,-.16],[2.585,.16],[2.57,.17]],64,'brass'));S.fly=b.solid();}
  // wheels of the shafts: all of module .11
  S.g80=K.gear(80,.11,.40,8,'curve',{m:MM.brass});S.g48=K.gear(48,.11,.36,6,'cross',{m:MM.copper});S.g18=K.gear(18,.11,.46,0,'web',{m:MM.steel});S.g32=K.gear(32,.11,.34,5,'cross',{m:MM.brass});
  // governor: two balls on arms, turns about y
  {const b=new HB();b.tube([[0,0,0],[0,1.5,0]],.05,8,'steel');for(const s of[1,-1]){b.bar([0,1.4,0],[s*.55,.85,0],.05,.05,'brass');b.bar([s*.55,.85,0],[0,.45,0],.04,.04,'brass');b.at(M.tr(s*.55,.85,0),b=>b.lathe([[.01,-.17],[.10,-.137],[.17,0],[.10,.137],[.01,.17]],16,'brass'));}b.lathe([[.0,.38],[.14,.40],[.14,.5],[0,.52]],14,'brass');b.lathe([[.0,1.42],[.10,1.44],[.05,1.62],[0,1.66]],14,'brass');S.gov=b.solid();}
  // drum of a winch, turns about z; its cheeks
  {const b=new HB();b.at(M.rx(PI/2),b=>{b.lathe([[0,-1.35],[1.05,-1.35],[1.05,-1.25],[.62,-1.22]],28,'iron');b.lathe([[.62,1.22],[1.05,1.25],[1.05,1.35],[0,1.35]],28,'iron');});const P=[];for(let i=0;i<=360;i++){const a=i/360*TAU*15;P.push([.68*cos(a),.68*sin(a),-1.15+2.3*i/360]);}b.tube(P,.085,5,'rope');S.drum=b.solid();}
  {const b=new HB();for(const z of[-1.62,1.62]){for(const s of[1,-1])b.bar([s*.95,0,z],[0,1.55,z],.16,.26,'iron');b.box([0,1.45,z],[.28,.28,.12],'iron');b.at(M.mul(M.tr(0,1.45,z),M.rx(PI/2)),b=>b.lathe([[0,-.2],[.2,-.2],[.2,.2],[0,.2]],16,'brass'));}b.box([0,.08,0],[1.35,.08,1.95],'iron');S.cheek=b.solid();}
  // ball of gas: riveted copper, belts of brass, on six legs, stair, valve; hose goes on from its crown
  {const b=new HB(),r=3.3,P=[];for(let i=0;i<=24;i++){const a=-PI/2+PI*i/24;P.push([max(.01,r*cos(a)),5.0+r*sin(a)]);}b.lathe(P,48,'copper');for(const e of[-.62,0,.62]){const y=5+r*sin(e),q=r*cos(e);b.lathe([[q+.0,y-.14],[q+.06,y-.12],[q+.06,y+.12],[q,y+.14]],48,'brass');}for(let i=0;i<8;i++){const a=i/8*TAU;const Q=[];for(let k=0;k<=16;k++){const e=-1.45+2.9*k/16;Q.push([(r+.03)*cos(e)*sin(a),5+(r+.03)*sin(e),(r+.03)*cos(e)*cos(a)]);}b.tube(Q,.055,5,'brass');}
   for(let i=0;i<6;i++){const a=(i+.5)/6*TAU,x=sin(a),z=cos(a);b.tube([[x*3.0,0,z*3.0],[x*3.05,2.6,z*3.05],[x*2.9,3.5,z*2.9]],.16,8,'iron');b.at(M.tr(x*3.0,0,z*3.0),b=>b.lathe([[.4,0],[.4,.12],[.2,.2]],12,'brass'));const a2=(i+1.5)/6*TAU;b.bar([x*3.03,.5,z*3.03],[3.03*sin(a2),2.7,3.03*cos(a2)],.05,.05,'steel');b.bar([x*3.03,2.7,z*3.03],[3.03*sin(a2),.5,3.03*cos(a2)],.05,.05,'steel');}
   b.at(M.tr(0,8.25,0),b=>b.lathe([[.6,0],[.6,.12],[.3,.2],[.3,.9],[.42,.95],[.42,1.1],[.1,1.25],[.02,1.3]],18,'brass'));b.kit(K.pipe([[0,1.75,0],[0,.6,0],[0,.6,4.2],[0,.15,4.2]],.17,1.3));if(K.gauge)b.kit(K.gauge(.42,1.4),M.tr(0,5,r+.02));S.gas=b.solid();}
  // dial with twelve strokes; hands apart
  {const b=new HB();b.at(M.rx(PI/2),b=>{b.lathe([[0,-.06],[1.35,-.06],[1.35,.05],[1.35,.05],[1.12,.10],[1.12,.02],[0,.02]],48,'brass');});for(let i=0;i<12;i++){const a=i/12*TAU;b.at(M.rz(a),b=>b.box([0,.90,.035],[.03,i%3?.09:.15,.015],'iron'));}S.dial=b.solid();}
  for(const[k,l,w]of[['hour',.55,.06],['minute',.88,.04]]){const b=new HB();b.bar([0,-.14,.07],[0,l,.07],w*2,.03,'iron',1,[0,0,1]);b.at(M.mul(M.tr(0,0,.07),M.rx(PI/2)),b=>b.lathe([[0,-.03],[.09,-.03],[.09,.05],[0,.06]],14,'brass'));S[k]=b.solid();}
  return S;},
 // ---- where they stand: per pier [kind, z along the deck, ...]
 plan(){if(this.L)return this.L;const L=[],D=HBPLAN.DECKS;HBPLAN.SHIPS.forEach((s,g)=>{const d=D[g*2],sd=this.SIDE[g],x=d.a[0],y=d.a[1],e=d.w/2,z0=d.b[2],l=d.a[2]-d.b[2],
    F=(z,o=0,h=0)=>M.mul(M.tr(x+sd*(e+o),y+h,z),M.ry(sd*PI/2));   // frame at the edge: its z looks away from the deck
   const zs=g<2?[.80,.50,.20]:[.74,.30];zs.forEach((t,i)=>{const z=z0+l*t;L.push({k:'train',g,F:F(z,.55,-1.2),s:i*1.7+g});});
   (g<2?[.65,.30]:[.55]).forEach((t,i)=>{const z=z0+l*t;L.push({k:'engine',g,F:F(z,-2.6,0),s:i*2.3+g*.7});});
   (g<2?[.90,.42,.10]:[.88,.44]).forEach((t,i)=>L.push({k:'winch',g,F:F(z0+l*t,-2.0,0),s:i+g}));
   L.push({k:'gas',g,F:F(z0+l*(g<2?.045:.05)+3,-e*2+3.7,0),s:0});L.push({k:'dial',g,F:M.mul(M.tr(x+(g>1?0:0)+sd*(g<1?3.75:3.4),y+2.5+2.05,g===0?-1853:g===1?-2053:-2252),M.ry(sd*PI/2)),s:0});});return this.L=L;},
 // what stands still, one shape for each pier
 still(S,g){const b=new HB(),K=KIT;for(const q of this.plan()){if(q.g!==g)continue;const F=q.F;
   if(q.k==='engine'){b.kit(S.boiler,M.mul(F,M.mul(M.tr(5.6,0,-.6),M.ry(PI/2))));b.kit(S.bed,M.mul(F,M.tr(0,0,.6)));b.kit(K.pipe([[4.9,1.4,-2.1],[4.9,.35,-2.1],[-5.4,.35,-2.1],[-5.4,.35,-.6]],.11,2),F);}
   if(q.k==='winch')b.kit(S.cheek,F);if(q.k==='gas')b.kit(S.gas,F);if(q.k==='dial')b.kit(S.dial,F);
   if(q.k==='train')b.at(F,b=>{for(const[x,y]of[[0,0],[-5.39,0],[2.98,-1.99]]){b.at(M.mul(M.tr(x,y,0),M.rx(PI/2)),b=>b.lathe([[0,-1.0],[.16,-1.0],[.16,.42],[0,.42]],14,'steel'));b.box([x,y,-.55],[.42,.42,.14],'iron');b.box([x,y,.36],[.34,.34,.05],'brass');for(const s of[1,-1]){b.bar([x,y,.36],[x+s*1.5,y-1.7,-.5],.12,.12,'iron');}b.bar([x,y,.36],[x,y+1.5,-.55],.12,.12,'iron');}});}
  // along the edge on her side: two copper pipes with flanges, a rail of brass and gauges on posts
  const d=HBPLAN.DECKS[g*2],sd=this.SIDE[g],x=d.a[0]+sd*(d.w/2+.42),y=d.a[1],z0=d.a[2],z1=d.b[2];b.kit(K.pipe([[x,y-.62,z0],[x,y-.62,z1]],.30,6.5,{seg:14}));b.kit(K.pipe([[x+sd*.1,y-1.45,z0],[x+sd*.1,y-1.45,z1]],.19,4.5,{seg:10,m:K.M.verdigris}));return b.solid();},
 // what turns: [shape, matrix at n]
 moving(n){const O=[],K=KIT,T=TAU;for(const q of this.plan()){const F=q.F,put=(k,m)=>O.push([k,M.mul(F,m),q.F]);
   if(q.k==='train'){// 18 teeth on the shaft of the engine drive 80, these 48
    const a1=n/4*T/18+q.s,r=(a,b)=>(a+b)*.055,ph=PI,p2=-.588,A=r(18,80),a2=K.meshAngle(18,a1,80,ph),c=[r(18,48)*cos(p2),r(18,48)*sin(p2)];put('g18',M.rz(a1));put('g80',M.mul(M.tr(-A,0,0),M.rz(a2)));put('g48',M.mul(M.tr(c[0],c[1],0),M.rz(K.meshAngle(18,a1,48,p2))));}
   if(q.k==='engine'){const a=-T*n/64-q.s,c=[.65*cos(a),.65*sin(a)],X=c[0]-sqrt(2.3*2.3-c[1]*c[1]),t=(m)=>M.mul(M.tr(0,1.7,.6),m);put('crank',t(M.rz(a)));put('fly',t(M.mul(M.tr(0,0,1.15),M.rz(a))));put('cross',t(M.tr(X,0,0)));put('rod',t(M.mul(M.tr(X,0,0),M.rz(Math.atan2(c[1],c[0]-X)))));put('gov',M.mul(M.tr(-2.6,.7,.1),M.ry(-3*a)));}
   if(q.k==='winch'){const w=n/8*T/18+q.s,x=(18+32)*.055,a2=K.meshAngle(18,w,32,PI*.75);put('drum',M.mul(M.tr(0,1.45,0),M.rz(a2)));put('g32',M.mul(M.tr(0,1.45,1.95),M.rz(a2)));put('g18',M.mul(M.tr(x*cos(-PI/4),1.45+x*sin(-PI/4),1.95),M.rz(w)));}
   if(q.k==='dial'){const h=L2.hour?L2.hour(n):L2.clock(n);put('hour',M.rz(-T*h/12));put('minute',M.rz(-T*(h%1)));}}return O;},
 stacks(){return this.plan().filter(q=>q.k==='engine').map(q=>M.pt(M.mul(q.F,M.mul(M.tr(5.6,0,-.6),M.ry(PI/2))),[0,7.05,1.75]));}
};
