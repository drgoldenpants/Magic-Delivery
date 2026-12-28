// S3: the brass near her: portals of pipes over the river with meshing wheels and lit dials, valve stands on the banks, boilers in the aisles, the wheels of the crane. Shapes of the kit, light of the hall
// a shape of the kit into the hall's own form; map: other materials for some of its own
F3.KM={0:9,1:18,2:18,3:1,4:7,5:2,6:3,7:1,8:14,9:2,10:13,11:17,12:10,13:14,14:8,15:12,16:21,17:9,18:12,19:17,20:17,21:13,22:12,23:3};
FB.prototype.kit=function(g,m=M.id(),map={},q){const v=g.v,b=this.n,o=new KIT.Geo().add(g,m),w=o.v;for(let i=0;i<w.length;i+=14)this.vert([w[i],w[i+1],w[i+2]],[w[i+3],w[i+4],w[i+5]],[w[i+6],w[i+7],99,99],map[w[i+10]]??F3.KM[w[i+10]]??1,q??(w[i+13]*7.31%1));for(const k of o.i)this.i.push(k+b);return this;};
F3.PORT=[[41.8,11.6],[76.2,11.6],[110.6,11.8],[145,12.4],[205,15.4-1.2]];   // portals: s, underside of the beam
F3.VENT=[];                                                                  // where steam comes out: [x,y,s,start in pictures, period, size]
F3.brass=()=>{const m=FM,L=[],K=KIT,T=(x,y,z)=>M.tr(x,y,z),mu=(...a)=>a.reduce((p,q)=>M.mul(p,q));
 const G=(t,mod,w,sp,st,o)=>{const b=new FB();b.kit(K.gear(t,mod,w,sp,st,o),M.id(),{},hash1(t));return b;},big=G(48,.1,.3,6,'curve'),mid=G(26,.1,.3,5,'cross'),sml=G(16,.1,.34,0,'web',{m:K.M.copper});
 // a train of wheels: [shape, teeth, x, y], each driven by the one before; a0(n) turns the first
 const train=(id,W,z,a0)=>{const A=[a0];W.forEach(([b,t,x,y],i)=>{if(i){const[,t1,x1,y1]=W[i-1],p=Math.atan2(y-y1,x-x1),f=A[i-1];A[i]=n=>K.meshAngle(t1,f(n),t,p);}const f=A[i];L.push({b,id:id+i,move:n=>mu(T(x,y,z),M.rz(f(n)))});});};
 const next=(x,y,t1,t2,phi)=>{const r=(t1+t2)*.05;return[x+cos(phi)*r,y+sin(phi)*r];};
 F3.PORT.forEach(([s,y],k)=>{const b=new FB(),g=k&1?-1:1,z=-s,X=14.4;
  for(const e of[-1,1]){for(const d of[-.55,.55])b.kit(K.girder([e*X,0,z+d],[e*X,y+1.9,z+d],.42,.3,'lattice'));b.box([e*X,.25,z],[.8,.25,1.15],m.stone);b.box([e*X,.62,z],[.62,.12,.95],m.plate);}
  for(const d of[-.55,.55])b.kit(K.girder([-X-.4,y+.8,z+d],[X+.4,y+.8,z+d],1.5,.26,'lattice'));b.bar([-X,y+1.62,z],[X,y+1.62,z],1.3,.06,m.deck);b.fence([[-X,y+1.65,z-.6],[X,y+1.65,z-.6]]);b.fence([[-X,y+1.65,z+.6],[X,y+1.65,z+.6]]);
  // two steam pipes across, down at the legs, with flanges; a thin one that feeds the dials
  b.kit(K.pipe([[-X+.9,.2,z+1.0],[-X+.9,y+.35,z+1.0],[X-.9,y+.35,z+1.0],[X-.9,.2,z+1.0]],.34,2.1,{bend:1.1}),M.id(),{5:18});b.kit(K.pipe([[-X+1.75,.2,z+.95],[-X+1.75,y+1.22,z+.95],[X-1.75,y+1.22,z+.95],[X-1.75,.2,z+.95]],.17,1.6,{bend:.7}),M.id(),{1:9,5:9});
  // dials and valve wheels, on the beam and on the legs at the height of her eye
  const dial=(x,yy,r,a)=>{b.kit(K.gauge(r,a),mu(T(x,yy,z+1.22)));b.kit(K.pipe([[x,yy-r*.9,z+1.1],[x,y+.5,z+1.1]],.05,0));};
  dial(g*3.4,y+1.75,.95,.6+k);dial(g*5.35,y+1.45,.55,2.1+k*.7);dial(g*6.7,y+1.4,.42,3.0-k*.5);for(const e of[-1,1]){b.kit(K.gauge(.42,1+k+e),T(e*(X-.9),3.6,z+1.38));b.kit(K.gauge(.3,2+k-e),T(e*(X-1.75),2.7,z+1.15));b.kit(K.wheelValve(.52,{m:K.M.rust}),T(e*(X-.9),2.1,z+1.36));b.kit(K.wheelValve(.36,{m:K.M.brass}),T(e*(X-1.75),4.6,z+1.14));b.kit(K.wheelValve(.5,{m:K.M.rust}),T(e*9.3,y+.35,z+1.36));
   // lamp under the beam, and a whistle on top
   b.lathe([e*8,y-.62,z],[0,1,0],[[0,0],[.13,.03],[.17,.16],[.11,.3],[0,.32]],14,m.lamp);b.lathe([e*8,y-.34,z],[0,1,0],[[.36,0],[.3,.1],[.1,.2],[.05,.36]],18,m.copper);
   b.lathe([e*10.6,y+1.4,z+.95],[0,1,0],[[.12,0],[.12,.5],[.2,.55],[.2,1.15],[.05,1.3]],16,m.brass);F3.VENT.push([e*10.6,y+2.7,s,1248+k*16+(e>0?32:0),64,.75]);}
  L.push({b,id:'portal'+k});
  // wheels in front of the beam: one tooth every 16 pictures for the greatest
  const x0=-g*4.2,y0=y+1.25,[x1,y1]=next(x0,y0,48,26,g>0?.12:PI-.12),[x2,y2]=next(x0,y0,48,16,g>0?PI-.5:.5),a=n=>g*n/16*TAU/48;train('gA'+k,[[big,48,x0,y0],[mid,26,x1,y1]],z+1.55,a);train('gB'+k,[[big,48,x0,y0],[sml,16,x2,y2]],z+1.551,a);L.splice(L.findIndex(q=>q.id==='gB'+k+'0'),1);
  const q=new FB();for(const[x,yy]of[[x0,y0],[x1,y1],[x2,y2]])q.cyl([x,yy,z+.5],[x,yy,z+1.95],.16,14,m.steel);L.push({b:q,id:'axles'});});
 // stands on the banks: a valve wheel, two dials, copper bends that cool the trough
 {const b=new FB();b.box([0,.12,0],[.6,.12,.6],m.stone);b.kit(K.pipe([[0,.2,0],[0,1.9,0]],.17,.8),M.id(),{1:9});b.kit(K.wheelValve(.42,{m:K.M.rust}),mu(T(0,2.12,0),M.rx(-1.1)));b.kit(K.gauge(.36,1.2),T(-.5,1.62,.12));b.kit(K.gauge(.24,2.6),T(.42,1.5,.12));b.kit(K.pipe([[-.5,1.6,0],[.42,1.6,0]],.07,0));b.kit(K.pipe([[0,.75,0],[.9,.75,0],[.9,1.25,0],[1.7,1.25,0]],.1,.5,{bend:.2}));b.kit(K.pipe([[0,.45,-.2],[-.9,.45,-.2],[-.9,.1,-.2]],.1,.5,{bend:.2}));
  const at=[];[41.8,59,76.2,93.4,110.6,127.8,146,160,171,188,212].forEach((s,i)=>{for(const g of[-1,1])if(i<6||(i+(g>0))%2)at.push(F3.riv(s)-g*5.25,0,-s+.4*g,g);});L.push({b,at,id:'stands'});}
 // boilers along the outer walls, each with its fire, dial, wheel and flue
 {const b=new FB(),at=[];b.box([0,.5,0],[1.35,.5,2.9],m.brick);b.kit(K.boiler(1.45,4.8),mu(T(0,2.3,0),M.ry(PI/2)));b.box([0,1.3,2.95],[1.2,1.15,.35],m.plate);b.box([0,1.05,3.32],[.5,.38,.04],m.hot,{q:.78});for(const e of[-1,1])b.box([e*.75,1.05,3.4],[.22,.42,.05],m.rust);b.kit(K.gauge(.42,1.8),T(0,3.1,3.0));b.kit(K.gauge(.24,.8),T(-.62,2.75,2.95));b.kit(K.wheelValve(.34),T(.66,2.75,2.95));
  b.kit(K.pipe([[0,3.6,-1.6],[0,6.2,-1.6],[1.6,7.6,-1.6],[1.6,15.4,-1.6]],.3,2.2,{bend:.8}),M.id(),{1:2});b.kit(K.pipe([[0,3.6,.6],[0,5.0,.6],[-3.6,5.0,.6],[-3.6,14,.6]],.2,1.8,{bend:.6}));b.lathe([0,3.65,1.6],[0,1,0],[[.4,0],[.4,.5],[.3,.62],[.12,.7],[.12,1],[.2,1.02],[0,1.1]],20,m.brass);
  F3.BOIL.forEach(([s,g],i)=>{at.push(g*26.8,0,-s,g);F3.VENT.push([g*26.8,4.9,s,1256+i*48,128,.6]);});L.push({b,at,id:'boilers'});}
 // wheels of the crane: they turn as it goes along its rails
 {const z=-F3.LAD.s+2.45,y=F3.RAIL+1.75,a=n=>(F3.ls(n)-200)/2.4,W=[[big,48,-6.2,y],[mid,26,...next(-6.2,y,48,26,-.1)]],V2=[[big,48,8.6,y],[sml,16,...next(8.6,y,48,16,2.7)]],i0=L.length;train('cA',W,z,a);train('cB',V2,z,a);const q=new FB();for(const w of[...W,...V2])q.cyl([w[2],w[3],z-.9],[w[2],w[3],z+.35],.17,14,m.steel);q.kit(K.gauge(.8,1.5),T(1.6,y+.1,z+.02));q.kit(K.gauge(.45,2.7),T(.1,y-.15,z+.02));q.cyl([-17,y-1.15,z-.15],[17,y-1.15,z-.15],.1,12,m.brass);L.push({b:q,id:'cW'});for(let i=i0;i<L.length;i++){const f=L[i].move;L[i].crane=1;L[i].move=n=>M.mul(M.tr(0,0,F3.LAD.s-F3.ls(n)),f?f(n):M.id());}}
 // trip hammers, struck on 1256+16k: a wheel with four cams presses the tail of the beam down, lets go, and the head falls
 F3.TRIP.forEach(([x,s],k)=>{const b=new FB(),z=-s;b.box([x-1.95,.45,z],[.5,.45,.45],m.stone);b.box([x-1.95,1.0,z],[.3,.14,.24],m.steel);b.box([x-1.95,1.17,z],[.2,.05,.42],m.hot,{q:.72});for(const e of[-1,1]){b.bar([x-.4,0,z+e*.42],[x,1.95,z+e*.42],.16,.3,m.coat,{up:[0,0,1]});b.bar([x+.4,0,z+e*.42],[x,1.95,z+e*.42],.16,.3,m.coat,{up:[0,0,1]});b.bar([x+1.75,0,z+e*.42],[x+1.75,1.5,z+e*.42],.2,.34,m.coat);b.cyl([x,1.85,z+e*.62],[x,1.85,z+e*.3],.2,16,m.brass);}b.box([x,.1,z],[2.5,.1,.75],m.plate);b.cyl([x+1.75,1.45,z-.7],[x+1.75,1.45,z+1.4],.09,12,m.steel);b.kit(K.gauge(.26,1),T(x+.9,2.7,z+.5));b.kit(K.pipe([[x+.9,.2,z+.45],[x+.9,2.45,z+.45]],.06,0));L.push({b,id:'trip'});
  const h=new FB();h.bar([-1.95,0,0],[1.5,0,0],.26,.34,m.rust,{ends:1,up:[0,1,0]});for(const q of[-1.5,-.7,.7,1.3])h.box([q,0,0],[.07,.21,.17],m.steel);h.box([-1.95,-.22,0],[.27,.42,.24],m.steel);h.cyl([0,0,-.34],[0,0,.34],.15,14,m.steel);L.push({b:h,id:'tripb',move:n=>mu(T(x,1.85,z),M.rz(-F3.trip(n)))});
  const c=new FB();c.kit(K.gear(32,.05,.12,5,'cross'),T(0,0,1.15));c.cyl([0,0,-.2],[0,0,.2],.42,20,m.plate);for(let i=0;i<4;i++){const a=i*TAU/4+.35;c.box([cos(a)*.5,sin(a)*.5,0],[.16,.09,.2],m.steel,{B:[[cos(a),sin(a),0],[-sin(a),cos(a),0],[0,0,1]]});}L.push({b:c,id:'tripc',move:n=>mu(T(x+1.75,1.45,z),M.rz(-(n-1256)/64*TAU))});});
 return L;};
// how far the beam of the trip hammers is lifted at picture n
F3.trip=n=>{const p=((n-1256)%16+16)%16;return .30*(p<1.5?0:p<12?sstep(1.5,12,p):1-((p-12)/4)**2);};
F3.TRIP=[[14.2,153],[14.2,168],[14.2,208]];
F3.BOIL=[[36,1],[56,-1],[78,1],[98,-1],[118,1],[124,-1]];
