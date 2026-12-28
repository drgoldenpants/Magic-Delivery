// ---------- level 2, S8, the noon clock 1: the tower. Place and size from the ground plan (L2.CLOCKT); its own axes: middle of the tower, y the height, four equal sides ----------
// NOON.side(k)   turns what is made for the side towards +z to side k (0..3)      NOON.B  own axes -> world
const NOON=(()=>{const T=KIT.M,K=KIT,C=L2.CLOCKT,tr=M.tr,N={};
 N.B=M.mul(M.tr(C.c[0],0,C.c[1]),M.ry(-C.yaw*PI/180));N.Y=C.face.y;N.side=k=>M.ry(k*PI/2);
 N.four=g=>K.join(g,[g,N.side(1)],[g,N.side(2)],[g,N.side(3)]);
 const ST={m:T.stone,pl:[2.3,1.05]},GO={m:T.gold},SM={m:T.stone};N.ST=ST;
 const put=(g,x,y,z)=>K.at(g,tr(x,y,z));N.put=put;
 // a wall from x -w/2 to w/2 and y 0 to h with a hole round (cx, cy): rad(angle) = how far the edge of the hole is from there; deep: thickness that is seen in the hole
 N.holed=(w,h,cy,rad,deep,o=ST,n=96,cx=0)=>{const g=new K.Geo(),A=[];for(let i=0;i<n;i++)A.push(i/n*TAU);for(const[x,y]of[[w/2,h],[-w/2,h],[-w/2,0],[w/2,0]])A.push((Math.atan2(y-cy,x-cx)+TAU)%TAU);A.sort((a,b)=>a-b);
  const out=a=>{const c=cos(a),s=sin(a),t=min(c>1e-6?(w/2-cx)/c:c<-1e-6?(-w/2-cx)/c:1e9,s>1e-6?(h-cy)/s:s<-1e-6?-cy/s:1e9);return[cx+c*t,cy+s*t];},inn=a=>{const r=rad(a);return[cx+cos(a)*r,cy+sin(a)*r];};let l=0;
  A.forEach((a,i)=>{const b=A[(i+1)%A.length];if(abs(a-b)<1e-7)return;const p=inn(a),q=inn(b),P=out(a),Q=out(b),e=Math.hypot(q[0]-p[0],q[1]-p[1]);g.quad([...p,0],[...P,0],[...Q,0],[...q,0],o,[p,P,Q,q]);if(deep)g.quad([...p,0],[...q,0],[...q,-deep],[...p,-deep],{...o,ao:.75},[[l,0],[l+e,0],[l+e,deep],[l,deep]]);l+=e;});return g;};
 // edge of an arched opening w wide, h high, seen from the middle of its lower part (height c above its foot)
 N.archR=(w,h,c)=>a=>{const x=cos(a),y=sin(a),s=h-w/2-c,R=w/2;let t=1e9;if(abs(x)>1e-6)t=R/abs(x);if(y<-1e-6)t=min(t,c/-y);if(y*t>s){const b=y*s,q=b*b-(s*s-R*R);t=b+sqrt(max(0,q));}return t;};
 const box=(w,h,d,x,y,z,o=SM)=>put(K.box(w,h,d,{bevel:min(.12,h*.2),...o}),x,y,z);
 const band=(y,half,h,o=SM)=>box(half*2,h,half*2,0,y+h/2,0,o);
 // a rolled beam without rivets, for the many
 N.beam=(a,b,h,w)=>{const m=K.facing(a,V.sub(b,a)),l=V.len(V.sub(b,a)),q=(x,y,z)=>K.box(x,y,z,{m:T.iron,bevel:.02});return K.at(K.join(q(w*.3,h,l),[q(w,h*.14,l),tr(0,h*.43,0)],[q(w,h*.14,l),tr(0,-h*.43,0)]),M.mul(m,tr(0,0,l/2)));};
 // only stone and enamel take the tint of the tower: [those, all the rest]
 N.split=g=>[0,1].map(k=>{const o=new K.Geo(),to=new Map();for(let t=0;t<g.i.length;t+=3){const m=Math.round(g.v[g.i[t]*14+10]);if((m===T.stone||m===T.enamel)!==(k===0))continue;for(let j=0;j<3;j++){const a=g.i[t+j];if(!to.has(a)){to.set(a,o.v.length/14);for(let q=0;q<14;q++)o.v.push(g.v[a*14+q]);}o.i.push(to.get(a));}}return o;});
 // ---- everything that stands still, in pieces of one side; far: without small things
 // the shaft: on every side a tall open slot with the wheels and the weight of the clock, pipes, galleries, rough blocks along the edges
 N.SLOT=6;N.shaft=()=>{const g=new K.Geo(),S=N.SLOT,GR={m:T.iron};
  for(const y of[40,63,86,109,132]){const h=y===132?22:23;for(const d of[-1,1])g.add(K.wall(15-S,h,[[d<0?4.4:2,4.2,2.6,14.6,{style:'arched',wall:T.stone,frame:T.verdigris,deep:.9,nx:2,ny:8,lit:0,seed:y+d}]],{...ST,seed:y+d}),tr(d<0?-15:S,y,15));
   for(const d of[-1,1]){g.add(box(3.6,.35,1.5,d*8.4+d*.3,y+3.6,15.7));for(const e of[-1,1])g.add(put(K.prism([[0,0],[1.3,1.1],[1.3,1.3],[0,1.3]],-.16,.16,{m:T.stone,bevel:.04}),0,0,0),M.mul(tr(d*8.7+e*1.3,y+2.2,15),M.ry(-PI/2)));g.add(K.at(K.railing([[-1.7,0,0],[-1.7,0,1.3],[1.7,0,1.3],[1.7,0,0]],1.05,'scroll'),tr(d*8.7,y+3.78,15.05)));}}
  // edges of the slot, its back and its arch
  for(const d of[-1,1]){const q=[[d*S,40,15],[d*S,40,11],[d*S,154,11],[d*S,154,15]];g.add(new K.Geo().quad(...(d>0?q:[q[3],q[2],q[1],q[0]]),{...ST,ao:.75},[[0,0],[4,0],[4,114],[0,114]]));}
  g.add(new K.Geo().quad([-S,40,11],[S,40,11],[S,154,11],[-S,154,11],{m:T.brick,ao:.6},[[0,0],[12,0],[12,114],[0,114]]));
  g.add(put(N.holed(2*S,9,.4,N.archR(2*S-.4,7.4,.38),2.5,{...ST,seed:7},60),0,145,15.05));g.add(put(K.arch(2*S-.4,5.8,.8,1.1,{seed:3}),0,146.6,15.3));
  for(let i=0;i<104;i++)for(const d of[-1,1]){const l=(i+(d>0))%2?1.5:.95;g.add(box(l,.94,.55,d*(S+l/2-.12),40.6+i*1.02,15.12,{m:T.stone,seed:i*.37+d,bevel:.09}));}
  // iron: bars that carry the axles, uprights, glazing bars at the weight
  for(let i=0;i<24;i++){const y=47+i*4.22;g.add(N.beam([-S,y,13.2],[S,y,13.2],.7,.4));g.add(box(.7,.9,2.4,i%2?-.2:-2.4,y,14.3,GR));}
  g.add(box(.35,104,.5,2.0,97,14.6,GR));for(let i=0;i<21;i++)g.add(box(3.9,.16,.25,4.0,47+i*4.8,14.75,GR));for(const x of[3.0,4.9])g.add(box(.12,102,.2,x,97,14.75,GR));
  // pipes with collars, bends, wheels and gauges
  const cu={m:T.copper};for(const d of[-1,1]){g.add(K.pipe([[d*11.5,41,16.0],[d*11.5,100,16.0],[d*12.0,102,16.0],[d*12.0,174,16.0],[d*12.0,176.4,18.4],[d*12.0,181.6,18.4]],.42,5.6,cu));g.add(K.pipe([[d*6.9,64,15.75],[d*6.9,128,15.75],[d*11.4,130,16.0]],.2,4,{m:T.brass}));
   for(const y of[58,92,121,149]){g.add(K.pipe([[d*11.5,y-.6,16.0],[d*11.5,y-.6,17.5],[d*11.5,y+1.5,17.5]],.17,0,{m:T.brass}));g.add(put(K.lathe([[.17,0],[.34,.35],[.34,.45],[.2,.45]],{m:T.brass,seg:14}),d*11.5,y+1.4,17.5));g.add(K.at(K.wheelValve(.62),tr(d*11.5,y+2.4,16.5)));g.add(K.at(K.gauge(.5,.4+y%3),tr(d*(y%2?10.7:12.4),y+4.4,16.5)));}}
  // hanging gallery of iron all round, before the wheels
  for(const y of[108.6,154.2]){g.add(box(37.6,.28,2.1,0,y,17.75,GR));for(let i=0;i<9;i++)g.add(N.beam([-16+i*4,y-2.6,15.2],[-16+i*4,y-.2,18.5],.35,.2));g.add(K.at(K.railing([[-18.7,0,0],[18.7,0,0]],1.25,'cross'),tr(0,y+.14,18.65)));}
  // the wheels under the clock
  g.add(put(N.holed(30,24,10,N.archR(20,21,8.4),2.2),0,154,15));g.add(put(K.arch(20,10,.9,1.15,{seed:3}),0,154+1.6+11,15.2));
  for(const y of[160,167,173])g.add(K.at(K.girder([-10,y,13],[10,y,13],.8,.5,'lattice'),M.id()));
  g.add(new K.Geo().quad([-15,154,9],[15,154,9],[15,178,9],[-15,178,9],{m:T.brick,ao:.5}));g.add(new K.Geo().quad([-10.5,155.6,15],[10.5,155.6,15],[10.5,155.6,9],[-10.5,155.6,9],{m:T.stone,ao:.6}));
  return N.four(g);};
 // wheels of the slot: large and small by turns, [x, y, large]
 N.SLOTW=[];for(let i=0;i<24;i++)N.SLOTW.push([i%2?-.2:-2.4,47+i*4.22,i%2?0:1]);
 N.solid=()=>{const g=new K.Geo();for(const y of[40,154]){g.add(band(y-1,16.1,1));g.add(band(y+.05,15.6,.35,GO));}
  {const q=new K.Geo();for(const y of[63,86,109,132])for(const d of[-1,1]){q.add(box(9.6,1,1.9,d*11.3,y-.5,15.15));q.add(box(9.2,.35,1.2,d*11.1,y+.22,15.0,GO));}g.add(N.four(q));}
  g.add(put(K.box(38,36,38,{...ST,bevel:.3}),0,22,0));g.add(band(39,18.2,.9));
  const oct=[[3.9,4],[3.9,40],[3.2,41.4]];for(const y of[63,86,109,132,154])oct.push([3.0,y-1.6],[3.5,y-1],[3.5,y],[3.0,y+.6]);oct.push([3.0,176]);const c=K.lathe(oct,{...ST,seg:8,from:PI/8,to:PI/8+TAU,hard:12});for(const x of[-15,15])for(const z of[-15,15])g.add(c,tr(x,0,z));
  // brackets and the balcony
  const pr=[[0,0],[.5,.1],[1.3,1.0],[2.0,2.2],[3.3,3.0],[5.0,3.4],[5.0,4.4],[0,4.4]],br=K.at(K.prism(pr,-.5,.5,{m:T.stone,bevel:.08}),M.basis([0,0,1],[0,1,0],[-1,0,0])),bs=new K.Geo();for(let i=0;i<13;i++)bs.add(br,tr(-15+i*2.5,174.2,15));g.add(N.four(bs));
  g.add(band(172.9,16.2,1.3));g.add(band(178.6,21,1.4));g.add(band(178.25,20.6,.35,GO));
  // clock storey
  const s=new K.Geo(),RZ=M.rx(PI/2);for(const x of[-1,1])s.add(box(1.7,36,2.4,x*17.7,198,17.8,{...ST,bevel:.08}));s.add(box(34,3.9,3,0,181.95,17.4,{...ST,bevel:.1}));s.add(box(34,.35,.5,0,183.7,18.95,GO));for(let i=0;i<9;i++)s.add(box(2.6,1.9,.25,-14.4+i*3.6,181.9,18.95,{m:T.stone,seed:i,bevel:.1}));
  for(let i=0;i<4;i++){const a=i*PI/2;s.add(K.girder([13.2*cos(a),N.Y+13.2*sin(a),15.6],[17*cos(a),N.Y+(i%2?15.4:17)*sin(a),15.6],1.5,.8,'lattice'));}
  for(const x of[-1,1]){s.add(K.pipe([[x*16.2,183.8,16.2],[x*16.2,195,16.2],[x*15.4,197,15.2],[x*15.4,205,15.2],[x*16.2,207,16.2],[x*16.2,216,16.2]],.3,3.4,{m:T.copper}));for(const y of[-1,1])s.add(K.at(K.lathe([[.9,-3.2],[.9,-.6],[.6,-.5],[.6,.62],[.35,.8],[0,.8]],{m:T.steel,seg:24}),M.mul(tr(x*N.CW[0],N.Y+y*N.CW[0],17.5),RZ)));}

  s.add(K.at(K.lathe([[13.95,-1.9],[13.95,.25],[13.95,.25],[13.6,.62],[13.3,.62],[13.15,.35],[12.95,.35],[12.7,.55],[12.3,.42],[12.12,.05],[12.12,-1.5]],{...GO,seg:120}),M.mul(tr(0,N.Y,19),RZ)));
  for(let i=0;i<60;i++){const a=i/60*TAU;s.add(put(K.ball(i%5?.13:.24,{...GO,seg:10,rows:5}),13.45*sin(a),N.Y+13.45*cos(a),19.62));}
  g.add(N.four(s));
  const col=K.lathe([[1.9,180],[1.9,181],[1.55,181.3],[1.7,181.8],[1.4,182.2],[1.28,184],[1.22,210.4,T.stone],[1.35,210.6,T.gold],[1.28,211.2,T.gold],[1.75,213.6,T.gold],[1.95,214.2,T.gold],[1.95,214.9,T.stone],[2.1,215],[2.1,216]],{m:T.stone,seg:24});for(let i=0;i<14;i++)col.add(K.box(.17,25.6,.17,{...SM,bevel:0}),M.mul(M.ry(i/14*TAU),tr(1.26,197.4,0)));for(const x of[-1,1])for(const z of[-1,1]){g.add(col,tr(x*18.3,0,z*18.3));g.add(K.box(2.2,36,2.2,{...ST,bevel:0}),tr(x*17.7,198,z*17.7));}
  g.add(band(216,20.4,1.5));g.add(band(217.5,19.6,2.4));g.add(band(219.9,20.2,.5));g.add(band(220.9,21.3,.9));g.add(band(221.8,20.9,.3,GO));
  const fr=new K.Geo();for(let i=0;i<34;i++)fr.add(box(.62,.6,.8,-19.8+i*1.2,220.6,20.3));for(let i=0;i<10;i++)for(const d of[-.42,0,.42])fr.add(box(.24,1.9,.22,-18.9+i*4.2+d,218.7,19.66));g.add(N.four(fr));
  g.add(box(41.2,.12,41.2,0,222.12,0,{m:T.slate,pl:[.6,.9]}));
  // attic with the hatches of the doves
  const a=new K.Geo();for(let i=0;i<7;i++){a.add(put(N.holed(34/7,4.6,2.3,q=>{const x=abs(cos(q)),y=abs(sin(q));return min(1.05/max(x,1e-6),1.25/max(y,1e-6));},1.2,{m:T.copper,pl:[1.62,1.15],seed:i},24),-17+34/14+i*34/7,222.1,17));a.add(box(2.6,.22,.5,-17+34/14+i*34/7,222.1+1.0,17.1));}a.add(new K.Geo().quad([-16.5,222.1,15.8],[16.5,222.1,15.8],[16.5,226.7,15.8],[-16.5,226.7,15.8],{m:T.iron,ao:.4}));for(let i=0;i<=7;i++)a.add(box(.42,4.5,.45,-17+i*34/7,224.4,17.1,GO));g.add(N.four(a));g.add(band(226.7,17.6,.7));g.add(band(227.4,17.3,.22,GO));g.add(box(34.1,.12,34.1,0,227.64,0,{m:T.slate,pl:[.6,.9]}));
  // belfry: three arches a side, the bell can be seen from everywhere
  const b=new K.Geo();for(let i=-1;i<2;i++){b.add(put(N.holed(7.4,9,4,N.archR(5.2,8,3.7),1.4,{...ST,seed:i+4},60),i*7.4,227.45,11.1));b.add(put(K.arch(5.2,2.6,.5,.45,{seed:i+2}),i*7.4,227.4+.3+5.4,11.15));}for(let i=0;i<4;i++)b.add(put(K.lathe([[.62,0],[.62,.5],[.46,.7],[.42,5.3,T.stone],[.5,5.4,T.gold],[.72,6.1,T.gold],[.72,6.4]],{m:T.stone,seg:14}),-11.1+i*7.4,227.4,11.55));g.add(N.four(b));
  g.add(band(236.4,12.4,.9));g.add(band(237.3,12.0,.3,GO));
  g.add(K.lathe([[12.3,237.6],[12.3,238.2],[11.6,239.3],[9.9,240.7],[7.4,241.9],[5.2,242.6],[4.0,243],[3.9,243.2]],{m:T.verdigris,pl:[1.1,1.6],seg:48,hard:60}));for(let i=0;i<16;i++){const q=i/16*TAU,P=[[12.35,237.7],[12.35,238.25],[11.65,239.38],[9.95,240.8],[7.43,242.0],[5.2,242.7],[4.0,243.1]].map(([r,y])=>[r*cos(q),y,r*sin(q)]);g.add(K.tube(P,.12,{...GO,seg:6}));}
  // what the bell and its two hammers hang from
  g.add(K.join(put(K.box(8.4,.5,.6,{m:T.iron,bevel:.05}),0,234.6,0),...[-3.9,0,3.9].map(x=>put(K.box(.4,1.7,.4,{m:T.iron,bevel:.04}),x,235.6,0)),...[-1,1].map(d=>K.at(K.lathe([[.34,-.42],[.34,.42]],{m:T.brass,seg:18}),M.mul(tr(d*3.36,234.4,0),M.rx(PI/2))))),M.ry(.6));
  // corner turrets
  const t=K.lathe([[2.3,222],[2.3,223],[1.9,223.4],[1.75,229.6],[2.2,230],[2.2,230.6],[2.0,230.8,T.verdigris],[1.1,233.6,T.verdigris],[.35,236.6,T.verdigris],[.2,238,T.gold],[.2,238.4]],{...ST,seg:8,from:PI/8,to:PI/8+TAU,hard:14});for(const y of[224.6,227.0,229.2])t.add(put(K.lathe([[2.02,-.16],[2.08,-.1],[2.08,.1],[2.02,.16]],{m:T.copper,seg:8,from:PI/8,to:PI/8+TAU,hard:14}),0,y,0));for(let i=0;i<8;i++){const a=i/8*TAU+.2,h=4.2+1.5*sin(i*2.3);t.add(put(K.lathe([[.27,0],[.27,h],[.33,h+.04],[.33,h+.2],[.24,h+.2]],{m:i%2?T.brass:T.copper,seg:12}),2.42*cos(a),222,2.42*sin(a)));}
  for(const x of[-1,1])for(const z of[-1,1]){g.add(t,tr(x*18.6,0,z*18.6));g.add(put(K.ball(.5,GO),x*18.6,238.8,z*18.6));for(const d of[0,1])g.add(put(K.lathe([[.3,0],[.3,2.6],[.42,2.7],[.42,3.4],[.18,3.7],[.18,4.1]],{m:T.brass,seg:14}),x*(d?18.6:15.6),222,z*(d?15.6:18.6)));}
  // stand of the planets
  g.add(K.lathe([[4.3,243],[4.3,243.5],[3.6,243.8],[1.3,244.3],[.9,245.2],[1.1,245.5],[.55,246],[.42,248.4]],{m:T.brass,seg:32}));
  // railing of the balcony: posts with balls, rail
  for(const k of[0,1,2,3]){const q=new K.Geo();q.add(box(41.6,.3,.6,0,181.45,20.6));q.add(box(41.6,.25,.7,0,180.12,20.6));for(let i=0;i<=8;i++){q.add(box(.7,1.6,.8,-20.5+i*5.125,180.8,20.6));q.add(put(K.ball(.36,{...GO,seg:12,rows:6}),-20.5+i*5.125,181.95,20.6));}g.add(q,N.side(k));}
  return g;};
 N.baluster=()=>K.lathe([[.17,0],[.17,.1],[.1,.2],[.19,.55],[.09,.95],[.14,1.05],[.14,1.15]],{m:T.stone,seg:10});
 N.balusters=()=>{const L=[];for(let k=0;k<4;k++)for(let i=0;i<8;i++)for(let j=1;j<9;j++)L.push({m:M.mul(M.mul(N.B,N.side(k)),tr(-20.5+i*5.125+j*.569,180.25,20.6)),seed:i+j});return L;};
 // a wheel of 80 teeth round every face, four of 18 in its corners
 N.GW=[80,.37];N.CW=[(80+18)*.185*Math.SQRT1_2,18,.37];
 // green iron behind them
 N.green=()=>{const g=new K.Geo(),o={m:T.enamel,pl:[3.1,2.2]};g.add(K.box(29.4,37,29.4,{...o,bevel:0}),tr(0,198.4,0));return g;};
 N.smallBell=()=>K.join(K.lathe([[1.02,0],[1.0,.1],[.82,.36],[.70,.85],[.58,1.3],[.42,1.55],[.15,1.65],[.12,2.1],[0,2.1]].map(([r,y])=>[r,y-2.1]),{m:T.gold,seg:30,hard:70}),K.at(K.ball(.17,{m:T.iron,seg:10,rows:5}),tr(0,-2.12,0)));
 N.bells=[];for(let k=0;k<4;k++)for(let i=-1;i<2;i++)N.bells.push([k,i*7.4,234.0,9.9]);
 // from afar: the outline only
 N.far=()=>{const g=new K.Geo(),o={...ST,bevel:0};g.add(put(K.box(37,36,37,o),0,22,0));g.add(put(K.box(30,140,30,o),0,108,0));for(const x of[-15,15])for(const z of[-15,15])g.add(put(K.lathe([[3.2,40],[3.2,176]],{...ST,seg:8}),x,0,z));for(const y of[40,63,86,109,132,154])g.add(band(y-1,16.1,1.3));g.add(band(174,18.5,4.6));g.add(band(178.6,21,1.4));for(const x of[-1,1])for(const z of[-1,1])g.add(put(K.box(2.8,36,2.8,o),x*17.6,198,z*17.6));g.add(band(180,18.9,3.9));g.add(band(216,20.6,5.8));g.add(band(221.8,17,5.4));g.add(put(K.box(22,9.4,22,o),0,232,0));g.add(band(236.4,12.4,1.1));g.add(K.lathe([[12.6,237.6],[10.4,239.1],[7.6,240.2],[4.0,242.6],[.6,243.4],[.42,248]],{m:T.verdigris,seg:16}));
  for(const x of[-1,1])for(const z of[-1,1])g.add(put(K.lathe([[2.2,222],[2.0,230.8],[.2,238]],{m:T.verdigris,seg:8}),x*18.6,0,z*18.6));return g;};
 return N;})();
