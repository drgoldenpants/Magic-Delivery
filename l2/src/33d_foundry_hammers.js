// S3: steam hammers, rolling mill with the glowing bar, great wheels on the right wall, things that lie about
// height of the hammer's ram over the bar at picture n: slowly up, a rest, down in 8 pictures; the right side strikes at 1248+64k, the left at 1280+64k
F3.beat=(k,n)=>{const T=F3.HT,p=n-1248-(F3.HAM[k][1]<0?32:0);return((p%T)+T)%T;};   // 0 = the moment of the blow
F3.ram=(k,n)=>{const p=F3.beat(k,n),T=F3.HT,u=p<4?0:p<44?sstep(4,44,p):p<T-8?1:1-((p-T+8)/8)**2;return 1.9*u;};
F3.machines=()=>{const m=FM,L=[],add=V.add,R=rng(907);
 // hammer frame, turned towards the middle; the ram stands by itself
 const h=new FB(),leg=(e,z)=>{const P=[[.0,0,2.9],[.0,1.2,2.75],[0,3,2.15],[0,4.6,1.45],[0,5.9,1.05]];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];h.ibeam([a[0],a[1],a[2]*e],[b[0],b[1],b[2]*e],mix(1.25,.95,i/4),mix(.95,.7,i/4),m.coat,{up:[0,0,1],t:.09});}h.box([0,.2,e*3],[1,.22,.75],m.plate);for(const x of[-.7,.7])h.cyl([x,.42,e*3.35],[x,.62,e*3.35],.09,6,m.steel);};leg(1);leg(-1);
 h.box([0,.45,0],[1.25,.46,1.15],m.plate);h.box([0,1.02,0],[.8,.16,.62],m.steel);                                                     // anvil
 h.box([0,6.1,0],[.85,.32,1.5],m.coat);h.lathe([0,6.4,0],[0,1,0],[[.95,0],[.95,.16],[.72,.16],[.72,2.3],[.95,2.3],[.95,2.5],[.5,2.75],[.2,2.85],[.2,3.1],[0,3.1]],28,[m.plate,m.plate,m.coat,m.plate,m.plate,m.brass,m.brass,m.brass,m.brass]);for(let i=0;i<10;i++){const a=i/10*TAU;h.cyl([cos(a)*.84,8.9,sin(a)*.84],[cos(a)*.84,9.02,sin(a)*.84],.055,6,m.steel);}
 for(const e of[-1,1]){h.bar([0,1.3,e*.78],[0,5.9,e*.78],.42,.2,m.steel,{up:[0,0,1]});}                                                 // guides of the ram
 h.pipe([[0,7.2,.7],[0,7.2,1.7],[.9,7.2,1.7],[3.4,8.6,1.7],[9,8.6,1.7]],.17,12,m.copper,{fl:2});h.box([.0,7.2,.98],[.25,.5,.25],m.brass);h.bar([-.2,7.6,1.1],[-.35,3.4,1.75],.05,.05,m.steel);h.lathe([-.35,3.3,1.75],[1,0,0],[[.3,-.03],[.36,-.03],[.36,.03],[.3,.03],[.3,-.03]],16,m.brass);
 // tongs on a chain that hold the bar, and the bar (heat 0.8)
 h.box([.2,1.42,0],[1.0,.24,.27],m.hot,{q:.80});h.bar([1.15,1.44,0],[4.6,1.62,0],.12,.12,m.steel);h.bar([1.0,1.62,.1],[1.7,1.5,.05],.1,.1,m.steel);h.bar([1.0,1.24,-.1],[1.7,1.42,-.05],.1,.1,m.steel);h.chain([3.2,1.6,0],[3.2,7.5,0],.12);
 const at=[];F3.HAM.forEach(([s,g])=>at.push(g*F3.HX,0,-s,g));L.push({b:h,at,id:'hammer'});
 const r=new FB();r.box([0,1.68+.62,0],[.62,.62,.5],m.steel,{q:.3});r.box([0,1.72,0],[.5,.05,.42],m.steel);r.cyl([0,2.9,0],[0,7,0],.15,14,m.steel);F3.HAM.forEach(([s,g],k)=>L.push({b:r,at:[g*F3.HX,0,-s,g],id:'ram'+k,move:n=>M.tr(0,F3.ram(k,n),0)}));
 // ---- table of rollers from the casting pit to the mill; glowing blocks ride on it, one behind the other ----
 {const b=new FB(),[s0,s1]=F3.TAB,X=F3.MX;for(const e of[-1,1]){b.ibeam(FP(X+e*1.15,.6,s0),FP(X+e*1.15,.6,s1),.35,.95,m.plate,{ribs:2});b.cyl(FP(X+e*1.62,.8,s0),FP(X+e*1.62,.8,s1),.07,8,m.steel,{caps:0});}for(let s=s0+.4;s<s1;s+=.95){b.cyl(FP(X-1.1,.98,s),FP(X+1.1,.98,s),.2,14,m.steel);if((s*10|0)%3===0)b.gear(FP(X+1.45,.98,s),[1,0,0],14,.26,.1,m.brass,{sp:0});}
  for(let s=s0+6;s<s1;s+=24)for(const e of[-1,1]){b.box(FP(X+e*2.2,.55,s),[.55,.55,.9],m.coat);b.cyl(FP(X+e*2.2,1.45,s-.4),FP(X+e*2.2,1.45,s+.4),.36,18,m.copper);b.gear(FP(X+e*1.75,1.0,s),[1,0,0],26,.5,.12,m.brass,{sp:4});}
  L.push({b,id:'table'});const q=new FB();q.box([0,0,0],[.52,.30,1.25],m.hot,{q:.66});const at=[];for(let i=0;i<F3.TABN;i++)at.push(X,1.49,-(s0+2+i*F3.TABD),1);L.push({b:q,at,id:'blocks',move:n=>M.tr(0,0,-F3.ride(n))});}
 // ---- reheating furnaces along both walls: brick, iron bands, doors with fire behind them, flues ----
 {const b=new FB();for(const g of[-1,1])for(let k=0;k<4;k++){const s=226+k*18,x=g*26.6,I=g*-1;b.box(FP(x,2.1,s),[2.6,2.1,6.6],m.brick);b.box(FP(x,4.35,s),[2.9,.18,6.9],m.plate);b.box(FP(x,.2,s),[2.85,.22,6.8],m.stone);for(let i=-3;i<=3;i++)b.box(FP(x+I*2.68,2.1,s+i*2.15),[.1,2.1,.13],m.plate);
   for(let i=-2;i<=3;i++){const z=s+(i-.5)*2.15,op=hash1(k*5+i+g*9);b.box(FP(x+I*2.62,1.75,z),[.05,.62,.72],m.hot,{q:.55+.3*op});if(op<.62)b.box(FP(x+I*2.78,1.75+(op<.3?0:.75),z),[.07,.66,.78],m.rust);b.box(FP(x+I*2.8,1.02,z),[.35,.08,.85],m.plate);b.bar(FP(x+I*2.85,2.6,z),FP(x+I*2.85,4.6,z),.05,.05,m.steel);}
   b.pipe([FP(x,4.4,s+4),FP(x,6.6,s+4),FP(x+g*2.2,7.4,s+4),FP(x+g*2.2,18,s+4)],.55,14,m.rust,{fl:3});}L.push({b,id:'reheat'});}
 // ---- rolling mill: stands along the way, bar that runs through them over rollers ----
 {const b=new FB(),[s0,s1]=F3.MILL,X=F3.MX;for(const e of[-1,1]){b.ibeam(FP(X+e*1.05,.55,s0-4),FP(X+e*1.05,.55,s1+2),.4,1,m.plate,{ribs:2});}
  for(let s=s0-3.5;s<s1+2;s+=.9)b.cyl(FP(X-.95,.95,s),FP(X+.95,.95,s),.17,14,m.steel);
  for(let k=0;k<6;k++){const s=s0+4+k*12;for(const e of[-1,1]){for(const z of[-.75,.75])b.box(FP(X+e*1.7,2.2,s+z),[.36,2.2,.24],m.coat);b.box(FP(X+e*1.7,4.55,s),[.44,.32,1.05],m.coat);b.box(FP(X+e*1.7,.25,s),[.55,.3,1.2],m.plate);b.cyl(FP(X+e*1.7,4.8,s),FP(X+e*1.7,6,s),.16,12,m.steel);b.gear(FP(X+e*1.7,5.5,s),[0,1,0],30,.75,.16,m.brass,{sp:5});b.box(FP(X+e*1.7,2.65,s),[.3,.35,.5],m.brass);}
   b.bar(FP(X-1.7,5.2,s),FP(X+1.7,5.2,s),.3,.3,m.plate);for(const y of[.78,1.9])b.cyl(FP(X-1.4,y,s),FP(X+1.4,y,s),.44,28,m.steel);
   b.cyl(FP(X+2,1.9,s),FP(X+6.4,1.9,s),.2,14,m.steel);for(const y of[.9,1.9])b.gear(FP(X+6.8,y,s),[1,0,0],20,.5,.5,m.steel,{sp:4});b.box(FP(X+6.8,.5,s),[.7,.5,1.2],m.plate);}
  L.push({b,id:'mill'});
  const q=new FB();q.box(FP(X,1.33,(s0+s1)/2+3),[.27,.16,(s1-s0)/2-3],FM.bar,{q:.86});L.push({b:q,id:'bar'});}
 // ---- wheels on the right wall with belts, driven through all the hall ----
 F3.WHEEL=[[224,9.6,4.6,72],[236,13.4,2.2,36],[250,8.4,3.6,56],[266,12.4,2.6,40],[284,9.2,4.6,72]];
 F3.WHEEL.forEach(([s,y,rr,z],k)=>{const b=new FB();b.gear([0,0,0],[1,0,0],z,rr,.5,k&1?m.brass:m.coat,{sp:k&1?6:8,hub:.55});L.push({b,id:'wheel'+k,move:n=>M.mul(M.tr(F3.WALL-3.2,y,-s),M.rx((k&1?1:-1)*n/30*4.6/rr*.55))});});
 {const b=new FB();F3.WHEEL.forEach(([s,y,rr])=>{b.cyl(FP(F3.WALL-4.4,y,s),FP(F3.WALL-.5,y,s),.24,14,m.steel);for(const x of[-4,-2.2])b.bar(FP(F3.WALL+x,0,s),FP(F3.WALL+x,y+.3,s),.45,.5,m.plate,{up:[1,0,0]});});L.push({b,id:'shafts'});}
 // ---- what lies about: stacks of bars, moulds, sand heaps, trucks on rails, barrels ----
 {const b=new FB(),heap=(x,s,r,h,mt)=>{const K=22,J=6,k0=b.n;for(let j=0;j<=J;j++)for(let i=0;i<=K;i++){const a=i/K*TAU,t=j/J,q=1+.18*noise1(i%K*1.3+x*3)*(1-t)+.1*noise1(i%K*.7+j*3.1+s),X=cos(a)*r*(1-t)*q,Z=sin(a)*r*(1-t)*q,y=h*Math.pow(t,1.15);b.vert([x+X,y-.03,-s+Z],V.norm([cos(a)*h/r,1,sin(a)*h/r]),[a*r,t*r,99,99],mt,.5);if(j&&i<K){const e=k0+j*(K+1)+i;b.i.push(e-K-1,e-K,e+1,e-K-1,e+1,e);}}},
  stack=(x,s,n,l,mt)=>{for(let j=0;j<n;j++)for(let i=0;i<n-(j>>1);i++){const al=j&1;b.box(FP(x+(al?0:(i-(n-1)/2)*.42),.17+j*.33,s+(al?(i-(n-1)/2)*.42:0)),al?[l/2,.15,.17]:[.17,.15,l/2],mt,{q:R()});}},
  mould=(x,s)=>{b.box(FP(x,.95,s),[.52,.95,.52],m.rust);b.box(FP(x,1.93,s),[.36,.02,.36],m.hot,{q:.25+.45*R()});for(const y of[.35,1.55])b.box(FP(x,y,s),[.58,.1,.58],m.plate);},
  truck=(x,s,ld)=>{for(const z of[-1.1,1.1])for(const e of[-.72,.72])b.lathe(FP(x+e,.42,s+z),[1,0,0],[[0,-.06],[.36,-.06],[.36,.06],[0,.06]],16,m.steel);b.box(FP(x,.72,s),[.85,.12,1.75],m.plate);if(ld)for(const z of[-1,0,1])mould2(x,s+z*1.05);},mould2=(x,s)=>{b.box(FP(x,1.65,s),[.42,.82,.42],m.rust);b.box(FP(x,2.49,s),[.28,.02,.28],m.hot,{q:.6});};
  for(let i=0;i<30;i++){const g=i&1?1:-1,s=20+i*12.4+6*R();if(g<0&&s>140&&s<216||g>0&&s>146&&s<204||F3.BOIL.some(q=>q[1]===g&&abs(q[0]-s)<5.5))continue;const x=g*mix(21.5,28.5,R()),t=R();if(s>300)continue;if(t<.35)heap(x,s,2.2+1.6*R(),1.2+R(),R()<.5?m.sand:m.chain);else if(t<.7)stack(x,s,4+(R()*3|0),2.6,R()<.5?m.rust:m.plate);else for(let k=0;k<4;k++)mould(x+(k-1.5)*1.35,s);}
  // in the sand between the furnaces and right of the river: moulds, plates laid as paths, bars, shovels and hooks on racks
  for(let i=0;i<46;i++){const g=i%3?1:-1,s=149+77*R(),x=g*mix(g<0?6:7,15,R());if(g>0&&(s>211||x>9.5&&F3.TRIP.some(q=>abs(q[1]-s)<4))||F3.FUR.some(f=>g<0&&abs(s-f)<4)||g<0&&s>216)continue;const t=R();if(t<.45){mould(x,s);mould(x+1.3,s+.1);}else if(t<.7)stack(x,s,3,2.4,R()<.5?m.rust:m.plate);else heap(x,s,1+R(),.6+.5*R(),m.sand);}
  for(const[x,s0,s1]of[[-5.6,20,146],[7.4,150,214],[12.6,146,210],[-13.4,20,146]])for(let s=s0;s<s1;s+=2.05)b.box(FP(x+.12*(R()-.5),.05,s),[.62,.05,.98],m.deck,{q:R(),skip:'y'});
  for(let i=0;i<9;i++){const g=i&1?1:-1,s=30+i*14,x=g*15.6;for(const e of[-1,1])b.bar(FP(x,0,s+e),FP(x,1.7,s+e),.09,.09,m.plate);b.bar(FP(x,1.6,s-1.1),FP(x,1.6,s+1.1),.09,.09,m.plate);for(let k=0;k<6;k++){const z=s-.85+k*.34;b.bar(FP(x+.45*g*-1,.05,z),FP(x,1.95+.3*R(),z+.1),.045,.045,k%2?m.steel:m.rust);}}
  for(let i=0;i<14;i++){const s=242+i*9+3*R(),g=i&1?1:-1;stack(g*(16.2-R()*1.5),s,3,2,m.rust);}
  for(const g of[-1,1]){for(const e of[-.72,.72])b.bar(FP(g*20.8+e,.06,8),FP(g*20.8+e,.06,382),.07,.12,m.steel,{up:[0,1,0]});for(let i=0;i<5;i++)for(let k=0;k<3;k++)truck(g*20.8,60+i*66+k*4.4+(g>0?20:0),(i+k)%3>0);}
  L.push({b,id:'things'});}
 return L;};
F3.TAB=[247,297];F3.TABD=11.6;F3.TABN=4;F3.ride=n=>((n/30*2.9)%F3.TABD+F3.TABD)%F3.TABD;   // table of rollers: from, to; blocks: distance and number; how far they have come at picture n
FM.bar=20;F3.ALB[20]=[.1,.05,.03];
