// ---------- S4 the great engine: what stands and works in the house ----------
// parts that move: {mesh, m(n)}; everything else goes into one body
const ENW={
 // one upright steam engine, crank below, cylinder above. Local: origin under the crank on the floor, x outwards (to the wall), z along the shaft
 engine(S){const K=ENS.M,y=ENG.CR.y;
  S.box(K.stone,[0,.5,0],[5.6,.5,5.4],.12);S.box(K.green,[0,1.35,4.6],[4.2,.38,.7],.08,K.gilt);S.box(K.green,[0,1.35,-4.6],[4.2,.38,.7],.08,K.gilt);
  for(const q of[-1,1]){// main bearings
   S.box(K.green,[0,(1.6+y)/2-.2,q*5.0],[1.25,(y-1.9)/2+.2,.42],.09,K.gilt);S.lathe(K.brass,[0,y,q*5.0-.55],[0,0,1],[[0,.43],[0,.86],[.06,.92],[1.04,.92],[1.1,.86],[1.1,.43]],28);S.box(K.green,[0,y+.78,q*5.0],[1.05,.22,.40],.07,K.gilt);for(const x of[-.85,.85])S.bolt(K.steel,[x,y+1.0,q*5.0],[0,1,0],.13);S.lathe(K.brass,[0,y+1.0,q*5.0],[0,1,0],[[0,.09],[.12,.09],[.16,.17],[.42,.17],[.46,.1],[.54,0]],14);
   // A frame
   for(const x of[-1,1]){const A=[x*4.3,1.7,q*3.5],B=[x*1.75,19.3,q*2.0];S.beam(K.green,A,B,.62,.95,[1,0,0],.09,{edge:K.gilt,rib:3.4,rv:.62,rr:.045});S.box(K.green,V.add(A,[0,.05,0]),[.85,.16,.75],.05,K.gilt);for(const e of[-.6,.6])S.bolt(K.steel,V.add(A,[e,.2,.55*q]),[0,1,0],.12);}
   S.beam(K.green,[-3.05,10.4,q*2.75],[3.05,10.4,q*2.75],.4,.6,[0,1,0],.07,{edge:K.gilt,rib:1.5});S.bar(K.green,[-3.9,4.6,q*3.25],[2.2,16.2,q*2.25],.10,.30,[0,0,1],.02);S.bar(K.green,[3.9,4.6,q*3.25],[-2.2,16.2,q*2.25],.10,.30,[0,0,1],.02);S.turn(K.brass,[[-.09,0],[-.09,.40],[.0,.46],[.09,.40],[.09,0]],20,[0,11.4+.55,q*2.75]);}
  // guides of the crosshead
  for(const x of[-1,1]){S.box(K.steel,[x*1.12,14.4,0],[.13,5.0,.42],.03);S.box(K.green,[x*1.36,14.4,0],[.12,5.0,.26],.03);for(const yy of[9.8,14.4,18.9])S.bar(K.green,[x*1.3,yy,0],[x*mix(3.0,1.9,(yy-9.8)/9),yy,0],.5,.34,[0,1,0],.05);}
  // table, cylinder in mahogany staves with brass hoops, covers with bolts
  S.box(K.green,[0,19.7,0],[3.2,.42,2.9],.1,K.gilt);const c=[0,20.1,0],up=[0,1,0],B=(q,r)=>[q,r];
  S.lathe(K.green,c,up,[[0,1.0],[0,2.72],[.1,2.82],[.5,2.82],[.6,2.72],[.6,2.2]],56);S.boltRing(K.steel,[0,20.7,0],up,2.52,18,.12);
  for(let i=0;i<36;i++){const a=(i+.5)/36*TAU;S.seed=hash1(i*5.3);S.at(M.basis([-sin(a),0,cos(a)],[0,1,0],[-cos(a),0,-sin(a)].map(v=>-v),[cos(a)*2.24,24.0,sin(a)*2.24]),s=>s.box(K.wood,[0,0,0],[.188,3.3,.09],.022));}S.seed=.4;
  for(const h of[1.3,3.9,6.5]){S.lathe(K.brass,[0,20.1+h-.16,0],up,[[0,2.33],[0,2.40],[.03,2.43],[.29,2.43],[.32,2.40],[.32,2.33]],56);S.boltRing(K.steel,[0,20.1+h,0],up,2.45,2,.06);}
  S.lathe(K.green,[0,27.3,0],up,[[0,2.2],[0,2.75],[.1,2.85],[.42,2.85],[.5,2.75],[.5,2.3]],56);S.lathe(K.brass,[0,27.8,0],up,[[0,2.3],[.12,2.2],[.5,1.7],[.72,1.0],[.8,.5],[1.05,.45],[1.12,.3],[1.4,.26],[1.5,0]],48);S.boltRing(K.steel,[0,27.8,0],up,2.55,18,.12);
  // steam chest, valve rod, pipes
  S.box(K.green,[0,24,3.05],[1.15,2.5,.85],.12,K.gilt);for(const x of[-1,1])for(let k=0;k<6;k++)S.bolt(K.steel,[x*.98,21.9+k*.84,3.9],[0,0,1],.09);S.box(K.brass,[0,24,3.93],[.72,2.0,.05],.03);S.rod(K.steel,[0,14,3.05],[0,21.6,3.05],.10,12);S.lathe(K.brass,[0,21.1,3.05],up,[[0,.12],[.05,.30],[.3,.30],[.42,.2],[.42,.12]],16);
  S.pipe(K.copper,[[1.1,25.4,3.05],[4.0,25.4,3.05],[4.0,31.2,3.05],[5.4,31.2,3.05]],.42,{R:1.1,fl:K.brass});S.pipe(K.copper,[[1.6,21.4,-1.2],[4.6,21.4,-1.2],[4.6,3,-1.2]],.5,{R:1.2,fl:K.brass,every:7});
  // hand wheel and small gauge on the front
  S.lathe(K.brass,[-3.9,21.6,2.0],[-1,0,0],[[-.05,.62],[-.05,.72],[.05,.72],[.05,.62],[-.05,.62]],24);for(let k=0;k<5;k++){const a=k*TAU/5;S.bar(K.brass,[-3.9,21.6,2],[-3.9,21.6+sin(a)*.66,2+cos(a)*.66],.06,.06,[1,0,0],0);}S.rod(K.steel,[-3.9,21.6,2],[-2.6,21.6,2],.07,8);
  S.lathe(K.brass,[-3.3,23.4,-1.4],[-1,0,0],[[-.3,.75],[.1,.95],[.2,.95],[.22,.80],[.16,.78]],32);S.lathe(K.dial,[-3.3,23.4,-1.4],[-1,0,0],[[.16,.8],[.17,0]],32);S.bar(K.oil,[-3.49,23.4,-1.4],[-3.49,23.85,-1.05],.05,.02,[1,0,0],0);S.pipe(K.copper,[[-3.0,23.4,-1.4],[-2.5,23.4,-1.4],[-2.5,22,-1.4]],.07,{R:.2,seg:8});},
 throwBody(S){const K=ENS.M,r=ENG.CR.r;for(const q of[-1,1]){S.at(M.tr(0,0,q*.92),s=>{s.box(K.steel,[r*.5-.55,0,0],[r*.5+1.15,.72,.30],.09);s.turn(K.steel,[[-.31,0],[-.31,.92],[-.27,.97],[.27,.97],[.31,.92],[.31,0]],32,[0,0,0]);s.turn(K.steel,[[-.31,0],[-.31,.70],[-.27,.75],[.27,.75],[.31,.70],[.31,0]],32,[r,0,0]);s.box(K.steel,[-1.75,0,0],[.75,1.25,.30],.12);s.boltRing(K.brass,[0,0,q*.31],[0,0,q],.7,8,.07);});}S.turn(K.steel,[[-.9,.42],[.9,.42]],28,[r,0,0]);},
 rodBody(S){const K=ENS.M,L=ENG.CR.L;S.lathe(K.brass,[0,0,-.52],[0,0,1],[[0,.42],[0,.78],[.05,.83],[.99,.83],[1.04,.78],[1.04,.42]],32);S.box(K.steel,[0,.62,0],[.80,.34,.40],.08);S.box(K.steel,[0,-.82,0],[.72,.20,.40],.07);for(const x of[-.62,.62]){S.rod(K.steel,[x,-1.15,0],[x,1.2,0],.10,10);S.bolt(K.steel,[x,-1.02,0],[0,-1,0],.15);S.bolt(K.steel,[x,.96,0],[0,1,0],.15);}
  const P=[];for(let k=0;k<=8;k++){const t=k/8;P.push([mix(.9,L-.6,t),mix(.34,.25,t)+.06*sin(PI*t)]);}S.lathe(K.steel,[0,0,0],[0,1,0],P,24);S.lathe(K.brass,[0,L,-.42],[0,0,1],[[0,.2],[0,.50],[.05,.55],[.79,.55],[.84,.50],[.84,.2]],28);},
 headBody(S){const K=ENS.M;S.box(K.steel,[0,0,0],[.62,.52,.62],.08);for(const x of[-1,1])S.box(K.brass,[x*.80,0,0],[.18,.80,.46],.05);S.lathe(K.steel,[0,.5,0],[0,1,0],[[0,.42],[.35,.42],[.5,.27],[9.5,.27]],24);S.rod(K.steel,[0,0,-.75],[0,0,.75],.24,18);S.lathe(K.brass,[0,.5,0],[0,1,0],[[.36,.44],[.36,.5],[.5,.5],[.5,.3]],20);},
 // governor: spindle and collar turn, balls fly out with the speed
 govBase(S){const K=ENS.M;S.lathe(K.stone,[0,0,0],[0,1,0],[[0,2.2],[.7,2.2],[.8,2.0],[1.4,2.0],[1.5,1.7]],8);S.lathe(K.green,[0,1.5,0],[0,1,0],[[0,1.5],[.3,1.5],[.4,1.2],[1.2,.75],[1.4,.8],[1.6,.6],[9.5,.42],[9.7,.6],[9.9,.75],[10.3,.8],[10.4,.5]],28);for(const h of[1.4,5.5,9.9])S.lathe(K.gilt,[0,1.5+h,0],[0,1,0],[[0,.5],[.02,.84],[.12,.84],[.14,.5]],28);for(let k=0;k<4;k++){const a=k*PI/2+.4;S.bar(K.green,[cos(a)*1.7,2,sin(a)*1.7],[cos(a)*.55,6,sin(a)*.55],.12,.4,[cos(a),0,sin(a)],.03,K.gilt);}S.boltRing(K.steel,[0,1.8,0],[0,1,0],1.32,10,.1);},
 pendulum(S){const K=ENS.M,L=ENG.PEN.L;S.box(K.steel,[0,-1,0],[.10,1.3,.9],.03);for(const q of[-1,1]){S.rod(K.bob,[0,-1.6,q*.62],[0,-L-5.4,q*.62],.21,14);S.rod(K.brass,[0,-3,q*.24],[0,-L-2,q*.24],.12,10);}
  for(let y=4;y<L-4;y+=4.2){S.box(K.bob,[0,-y,0],[.30,.24,1.1],.05);for(const q of[-1,1])S.bolt(K.steel,[-.22,-y,q*.55],[-1,0,0],.09);}
  S.at(M.mul(M.basis([0,0,1],[0,1,0],[-1,0,0],[0,-L,0]),M.sc(1.4,1.4,1.4)),s=>{s.turn(K.bob,[[-1.0,0],[-.98,.6],[-.85,1.5],[-.55,2.35],[-.2,2.8],[0,2.9],[.2,2.8],[.55,2.35],[.85,1.5],[.98,.6],[1.0,0]],96);for(const[r,z]of[[2.25,.62],[.9,.96]])s.turn(K.green,[[z-.06,r-.12],[z+.06,r-.09],[z+.06,r+.05],[z-.10,r+.08]],96);s.boltRing(K.steel,[0,0,.70],[0,0,1],1.95,24,.075);s.turn(K.brass,[[.96,.55],[1.10,.5],[1.18,.3],[1.2,0]],40);for(let k=0;k<12;k++){const a=k*PI/6;s.bar(K.green,[cos(a)*1.0,sin(a)*1.0,.93],[cos(a)*1.75,sin(a)*1.75,.79],.10,.08,[0,0,1],.02);}});
  S.lathe(K.steel,[0,-L-6.1,0],[0,1,0],[[0,0],[.5,.14],[.9,.2],[1.0,.6],[1.3,.6],[1.35,.2]],20);},
 // still things of the works
 still(S,G,LL){const K=ENS.M,C=ENG.CR,H=ENH;
  for(const s of[-1,1]){const z0=C.z0-8,z1=C.z0+(C.N-1)*C.dz+8;
   // walk along the cylinders with stairs, main steam pipe over them, drain below
   S.at(M.basis([0,0,-s],[0,1,0],[-s,0,0],[s*(C.x-3.1),0,0]),q=>H.walk(q,-s*(s>0?z1:z0),-s*(s>0?z0:z1),20.2,2.2,{br:6.25,rv:.5}));
   S.pipe(K.copper,[[s*(C.x+5.4),31.2,z0],[s*(C.x+5.4),31.2,211]],1.05,{fl:K.brass,every:6.25,seg:24});for(let z=z0+3;z<z1;z+=12.5)S.bar(K.green,[s*(C.x+5.4),30,z],[s*42,28,z],.3,.5,[0,1,0],.05);
   S.pipe(K.iron,[[s*(C.x-6.3),1.1,z0],[s*(C.x-6.3),1.1,211]],.55,{every:6.25,seg:14});
   for(let i=0;i<C.N;i++){const z=C.z0+(i+.5)*C.dz;H.lamp(S,G,LL,[s*(C.x-5.4),22.9,z],1.35,{});S.bar(K.brass,[s*(C.x-5.3),20.2,z],[s*(C.x-5.4),22.6,z],.09,.09,[1,0,0],.02);}
   for(let i=0;i<C.N;i+=2){const z=C.z0+i*C.dz+6.25;H.lamp(S,G,LL,[s*(C.x-6.6),6.4,z+3],1.6,{});S.lathe(K.green,[s*(C.x-6.6),0,z+3],[0,1,0],[[0,.5],[.3,.5],[.4,.3],[1.2,.2],[1.4,.26],[1.5,.13],[5.5,.09],[5.6,.2],[5.8,.2],[5.9,.1]],12);}}
  // bearings of all shafts: a block with a brass bush at both ends, held from the wall or by girders
  for(const h of ENG.SH){const d=V.norm(V.sub(h.b,h.a));if(h.crank||h.main)continue;for(const[e,p]of[[0,h.a],[1,h.b]]){const r=h.r,u=V.mad(p,d,e?-r*1.1:r*1.1);S.lathe(K.brass,V.mad(u,d,-r*1.1),d,[[0,r],[0,r*1.75],[r*.15,r*1.9],[r*2.05,r*1.9],[r*2.2,r*1.75],[r*2.2,r]],28);const w=abs(d[1])>.9;
     if(w){const o=V.norm([u[0],0,u[2]]),t=min(46/max(abs(o[0]),1e-3),46/max(abs(o[2]),1e-3)),W=[o[0]*t,u[1],o[2]*t],t2=[-o[2],0,o[0]];S.lattice(K.green,V.mad(u,o,r*1.6),W,.7,1.5,[0,1,0],{t:.2,k:1,edge:K.gilt});for(const q of[-1,1])S.bar(K.green,V.mad(u,o,r*2),V.add(V.mad(W,t2,q*8),[0,-.2,0]),.4,.5,[0,1,0],.05,K.gilt);S.lathe(K.green,V.add(u,[0,-r*1.4,0]),[0,1,0],[[0,r*1.9],[.05,r*2.3],[r*2.7,r*2.3],[r*2.8,r*1.9]],24);}
     else S.box(K.green,V.add(u,[0,-r*2.4,0]),abs(d[0])>.5?[r*1.0,r*.9,r*2.3]:[r*2.3,r*.9,r*1.0],.06,K.gilt);}}
  // the great axle stands on two lattice trestles
  for(const z of[37.5,22.5])for(const s of[-1,1]){S.lattice(K.green,[s*15,0,z],[s*1.6,41.6,z],1.5,2.6,[1,0,0],{t:.3,k:1,edge:K.gilt});for(const y of[10,22,33])if(s>0){const x=mix(15,1.6,y/41.6);S.lattice(K.green,[-x,y,z],[x,y,z],1.0,1.3,[0,1,0],{t:.2,k:1});}}
  for(const z of[37.5,22.5]){S.box(K.green,[0,42.1,z],[3.1,.9,1.3],.15,K.gilt);S.lathe(K.brass,[0,44,z-1.4],[0,0,1],[[0,1.35],[0,2.2],[.1,2.35],[2.7,2.35],[2.8,2.2],[2.8,1.35]],48);S.box(K.green,[0,46.0,z],[2.6,.42,1.2],.12,K.gilt);for(const x of[-2.1,2.1])for(const q of[-.7,.7])S.bolt(K.steel,[x,46.4,z+q],[0,1,0],.24);}
  // lamps on long arms from the inner trestle, so that the fitters can see the bevel wheel of the axle: they light its rings and arms from the side (she passes at x -17)
  for(const[x,y,x0,y0]of[[-7.4,51,-2.4,46.3],[-9.2,39.5,-3.6,37.5],[7.4,51,2.4,46.3],[9.2,39.5,3.6,37.5]]){S.pipe(K.brass,[[x0,y0,21.6],[x0,y0+1.6,20.6],[x,y+1.7,14.2],[x,y+1.7,12.6],[x,y+.4,12.6]],.13,{R:.8,seg:10});S.lathe(K.gilt,[x,y+.35,12.6],[0,1,0],[[0,1.05],[.1,1.08],[.5,.55],[.8,.2],[.9,0]],24);H.lamp(S,G,LL,[x,y,12.6],1.9,{k:.62,w:15});LL[LL.length-1].first=.45;}
  // the main shaft is held in three collars; the girders leave out the side where she passes
  for(const[y,skip]of[[74,96],[103.5,-1],[138.6,325]]){if(skip<0)continue;S.lathe(K.brass,[0,y-1.3,0],[0,1,0],[[0,1.7],[0,2.6],[.15,2.8],[2.45,2.8],[2.6,2.6],[2.6,1.7]],48);S.lathe(K.green,[0,y-.9,0],[0,1,0],[[0,2.8],[0,3.7],[.1,3.85],[1.7,3.85],[1.8,3.7],[1.8,2.8]],48);S.boltRing(K.steel,[0,y+.9,0],[0,1,0],3.3,16,.14);
    for(const o of[70,140,220,290]){const t=rad(skip+o),d=[-cos(t),0,-sin(t)],l=min(46/max(abs(d[0]),1e-3),46/max(abs(d[2]),1e-3));S.lattice(K.green,V.add(V.mul(d,3.6),[0,y,0]),V.add(V.mul(d,l),[0,y,0]),1.3,2.6,[0,1,0],{t:.28,k:1,edge:K.gilt});}}
  // pendulum: its bracket on the wall
  {const p=ENG.PEN.p;S.box(K.green,[p[0]+3,p[1]+.9,0],[5,.7,2.4],.12,K.gilt);for(const q of[-1,1]){S.lattice(K.green,[46,p[1]-9,q*4],[p[0],p[1]+.2,q*1.6],.7,1.4,[0,1,0],{t:.2,k:1,edge:K.gilt});S.beam(K.green,[46,p[1]+.9,q*2],[p[0]-2,p[1]+.9,q*2],.5,.9,[0,1,0],.08,{edge:K.gilt,rib:1.6});}}
  // stairs in the corners of the tower
  for(const[x,z]of[[40,-40],[-40,-40]])for(let f=0;f<21;f++){const y=f*8,q=f%2?1:-1,A=[x-q*3.6,y,z],B=[x+q*3.6,y+8,z];for(const e of[-.6,.6]){S.bar(K.green,V.add(A,[0,0,e+q*.8]),V.add(B,[0,0,e+q*.8]),.09,.34,[0,1,0],0);S.bar(K.gun,V.add(A,[0,1.1,e+q*.8]),V.add(B,[0,1.1,e+q*.8]),.06,.06,[0,1,0],0);}for(let i=0;i<24;i++){const p=V.mix(A,B,(i+.5)/24);S.box(K.iron,V.add(p,[0,0,q*.8]),[.16,.02,.6],0);}S.box(K.plate,[x+q*4.4,y+8,z],[.9,.07,1.6],.02);for(const e of[-1.6,1.6])S.bar(K.green,[x+q*5.2,y,z+e],[x+q*5.2,y+8.1,z+e],.2,.2,[1,0,0],.03);}
  // pipes up the walls
  for(const[x,z,r,m]of[[44.2,-23,.55,K.copper],[43.6,0,.40,K.brass],[44.2,23,.62,K.copper],[-44.2,0,.6,K.copper],[-44.0,-24.5,.45,K.brass],[-12.5,-44.2,.5,K.copper],[12.4,-44.2,.62,K.copper],[25,-44,.35,K.brass]])S.pipe(m,[[x,0,z],[x,128,z]],r,{every:7,fl:K.brass,seg:16});},
 shaftBody(h){const S=new ENS(),K=ENS.M,l=V.len(V.sub(h.b,h.a)),r=h.r;S.turn(K.steel,[[0,0],[0,r-.04],[.04,r],[l-.04,r],[l,r-.04],[l,0]],r>1?48:24);const st=h.main?0:max(4,r*8);if(st)for(let z=st*.6;z<l-r;z+=st){S.turn(K.brass,[[z-r*.35,r],[z-r*.35,r*1.35],[z+r*.35,r*1.35],[z+r*.35,r]],24);}
  if(h.main){for(let z=6;z<l-4;z+=7.4){S.turn(K.gilt,[[z-.5,r],[z-.5,r*1.10],[z-.42,r*1.14],[z+.42,r*1.14],[z+.5,r*1.10],[z+.5,r]],48);S.turn(K.gun,[[z+.6,r],[z+.6,r*1.3],[z+.7,r*1.36],[z+1.5,r*1.36],[z+1.6,r*1.3],[z+1.6,r]],48);S.boltRing(K.steel,[0,0,z+1.6],[0,0,1],r*1.2,12,.12);S.boltRing(K.steel,[0,0,z+.6],[0,0,-1],r*1.2,12,.12);}
   // flutes wind round it: one sees it turn
   for(let k=0;k<4;k++){const P=[];for(let i=0;i<=160;i++){const z=i/160*l,a=k*PI/2+z*.095;P.push([cos(a)*r*1.0,sin(a)*r*1.0,z]);}S.tube(K.gilt,P,.13,7);}}
  return S;}
};
