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
 // only stone and enamel take the tint of the tower: [those, all the rest]
 N.split=g=>[0,1].map(k=>{const o=new K.Geo(),to=new Map();for(let t=0;t<g.i.length;t+=3){const m=Math.round(g.v[g.i[t]*14+10]);if((m===T.stone||m===T.enamel)!==(k===0))continue;for(let j=0;j<3;j++){const a=g.i[t+j];if(!to.has(a)){to.set(a,o.v.length/14);for(let q=0;q<14;q++)o.v.push(g.v[a*14+q]);}o.i.push(to.get(a));}}return o;});
 // ---- everything that stands still, in pieces of one side; far: without small things
 N.shaft=()=>{const g=new K.Geo();
  const F=[40,63,86,109,132];for(const y of F){const holes=[6.1,13.4,20.7].map((x,i)=>[x,3.6,3.2,15.6,{style:'arched',wall:T.stone,frame:T.iron,deep:.95,nx:2,ny:9,lit:(y*7+i*3)%5<1,seed:y+i}]);g.add(K.wall(30,23,holes,{...ST,seed:y}),tr(-15,y,15));
   for(const x of[-6.6,.7+0,8])g.add(put(K.box(.5,.5,.5,GO),x+.0,y+21.2,15.05));for(const x of[-3.65,3.65])g.add(box(.9,19.5,.7,x,y+11.6,15.2));}
  // the bay with the wheels, under the clock
  g.add(put(N.holed(30,24,10,N.archR(17,20.5,8.4),2.2),0,154,15));g.add(put(K.arch(17,8.5,.9,1.15,{seed:3}),0,154+1.6+12,15.2));
  g.add(box(.5,20,.5,0,165.5,13.4,{m:T.iron}));for(const y of[160,167,173])g.add(box(16.6,.45,.5,0,y,13.4,{m:T.iron}));
  g.add(new K.Geo().quad([-15,154,9],[15,154,9],[15,178,9],[-15,178,9],{m:T.brick,ao:.5}));g.add(new K.Geo().quad([-9,155.6,15],[9,155.6,15],[9,155.6,9],[-9,155.6,9],{m:T.stone,ao:.6}));
  return N.four(g);};
 N.solid=()=>{const g=new K.Geo();for(const y of[40,63,86,109,132,154]){g.add(band(y-1,16.1,1));g.add(band(y+.05,15.6,.35,GO));}
  g.add(put(K.box(38,36,38,{...ST,bevel:.3}),0,22,0));g.add(band(39,18.2,.9));
  const oct=[[3.9,4],[3.9,40],[3.2,41.4]];for(const y of[63,86,109,132,154])oct.push([3.0,y-1.6],[3.5,y-1],[3.5,y],[3.0,y+.6]);oct.push([3.0,176]);const c=K.lathe(oct,{...ST,seg:8,from:PI/8,to:PI/8+TAU,hard:12});for(const x of[-15,15])for(const z of[-15,15])g.add(c,tr(x,0,z));
  // brackets and the balcony
  const pr=[[0,0],[.5,.1],[1.3,1.0],[2.0,2.2],[3.3,3.0],[5.0,3.4],[5.0,4.4],[0,4.4]],br=K.at(K.prism(pr,-.5,.5,{m:T.stone,bevel:.08}),M.basis([0,0,1],[0,1,0],[-1,0,0])),bs=new K.Geo();for(let i=0;i<13;i++)bs.add(br,tr(-15+i*2.5,174.2,15));g.add(N.four(bs));
  g.add(band(172.9,16.2,1.3));g.add(band(178.6,21,1.4));g.add(band(178.25,20.6,.35,GO));
  // clock storey
  const s=new K.Geo();s.add(put(N.holed(35,36,21,()=>12.75,1.5,{...ST,seed:9},144),0,180,19));
  const RZ=M.rx(PI/2);s.add(K.at(K.lathe([[13.95,0],[13.95,.25],[13.6,.62],[13.3,.62],[13.15,.35],[12.95,.35],[12.7,.55],[12.3,.42],[12.12,.05],[12.12,-1.5]],{...GO,seg:120}),M.mul(tr(0,N.Y,19),RZ)));
  for(let i=0;i<60;i++){const a=i/60*TAU;s.add(put(K.ball(i%5?.13:.24,{...GO,seg:10,rows:5}),13.45*sin(a),N.Y+13.45*cos(a),19.62));}
  // carved scrolls between ring and wheels, a gold line round the whole panel
  const sp=[];for(let i=0;i<=34;i++){const u=i/34,a=-1.9+u*8.6,q=1.75*(1-u)+.22;sp.push([14.75-q*cos(a),7.6+q*sin(a),0]);}const sc=K.join(K.tube([[16.1,1.0,0],[16.3,3.2,0],[16.0,5.0,0],...sp.slice(3)],.2,{...GO,seg:8}),K.tube([[15.6,1.4,0],[15.5,3.4,0],[14.4,5.0,0],[13.2,5.3,0]],.15,{...GO,seg:8,scale:t=>1-.7*t}),K.at(K.ball(.42,{...GO,seg:14,rows:7}),tr(14.75,7.6,0)));
  for(const x of[-1,1])for(const y of[-1,1])for(const d of[0,1])s.add(sc,M.mul(tr(0,N.Y,19.05),M.mul(M.sc(x,y,1),d?M.basis([0,1,0],[1,0,0],[0,0,1]):M.id())));
  for(const q of[-1,1]){s.add(box(33.6,.16,.2,0,N.Y+q*16.75,19.06,GO));s.add(box(.16,33.6,.2,q*16.75,N.Y,19.06,GO));}
  // frames in the corners for the turning wheels
  for(const x of[-1,1])for(const y of[-1,1]){s.add(K.at(K.lathe([[2.75,0],[2.75,.3],[2.45,.42],[2.3,.1]],{...GO,seg:40}),M.mul(tr(x*13.6,N.Y+y*13.4,19),RZ)));s.add(K.at(K.lathe([[2.4,.02],[0,.02]],{m:T.iron,seg:32}),M.mul(tr(x*13.6,N.Y+y*13.4,19),RZ)));}
  g.add(N.four(s));
  const col=K.lathe([[1.9,180],[1.9,181],[1.55,181.3],[1.7,181.8],[1.4,182.2],[1.28,184],[1.22,210.4,T.stone],[1.35,210.6,T.gold],[1.28,211.2,T.gold],[1.75,213.6,T.gold],[1.95,214.2,T.gold],[1.95,214.9,T.stone],[2.1,215],[2.1,216]],{m:T.stone,seg:24});for(let i=0;i<14;i++)col.add(K.box(.17,25.6,.17,{...SM,bevel:0}),M.mul(M.ry(i/14*TAU),tr(1.26,197.4,0)));for(const x of[-1,1])for(const z of[-1,1]){g.add(col,tr(x*18.3,0,z*18.3));g.add(K.box(5,36,5,{...ST,bevel:0}),tr(x*16.4,198,z*16.4));}
  g.add(band(216,20.4,1.5));g.add(band(217.5,19.6,2.4));g.add(band(219.9,20.2,.5));g.add(band(220.9,21.3,.9));g.add(band(221.8,20.9,.3,GO));
  const fr=new K.Geo();for(let i=0;i<34;i++)fr.add(box(.62,.6,.8,-19.8+i*1.2,220.6,20.3));for(let i=0;i<10;i++)for(const d of[-.42,0,.42])fr.add(box(.24,1.9,.22,-18.9+i*4.2+d,218.7,19.66));for(let i=0;i<9;i++)fr.add(K.at(K.lathe([[.62,0],[.62,.12],[.3,.3],[0,.32]],{...GO,seg:16}),M.mul(tr(-16.8+i*4.2,218.7,19.6),RZ)));g.add(N.four(fr));
  g.add(box(41.2,.12,41.2,0,222.12,0,{m:T.slate,pl:[.6,.9]}));
  // attic with the hatches of the doves
  const a=new K.Geo();for(let i=0;i<7;i++){a.add(put(N.holed(34/7,4.6,2.3,q=>{const x=abs(cos(q)),y=abs(sin(q));return min(1.05/max(x,1e-6),1.25/max(y,1e-6));},1.2,{...ST,seed:i},24),-17+34/14+i*34/7,222.1,17));a.add(box(2.6,.22,.5,-17+34/14+i*34/7,222.1+1.0,17.1));}a.add(new K.Geo().quad([-16.5,222.1,15.8],[16.5,222.1,15.8],[16.5,226.7,15.8],[-16.5,226.7,15.8],{m:T.iron,ao:.4}));g.add(N.four(a));g.add(band(226.7,17.6,.7));g.add(band(227.4,17.3,.22,GO));g.add(box(34.1,.12,34.1,0,227.64,0,{m:T.slate,pl:[.6,.9]}));
  // belfry: three arches a side, the bell can be seen from everywhere
  const b=new K.Geo();for(let i=-1;i<2;i++){b.add(put(N.holed(7.4,9,4,N.archR(5.2,8,3.7),1.4,{...ST,seed:i+4},60),i*7.4,227.45,11.1));b.add(put(K.arch(5.2,2.6,.5,.45,{seed:i+2}),i*7.4,227.4+.3+5.4,11.15));}for(let i=0;i<4;i++)b.add(put(K.lathe([[.62,0],[.62,.5],[.46,.7],[.42,5.3,T.stone],[.5,5.4,T.gold],[.72,6.1,T.gold],[.72,6.4]],{m:T.stone,seg:14}),-11.1+i*7.4,227.4,11.55));g.add(N.four(b));
  g.add(band(236.4,12.4,.9));g.add(band(237.3,12.0,.3,GO));
  g.add(K.lathe([[12.6,237.6],[12.2,238.3],[10.4,239.1],[7.6,240.2],[5.2,241.5],[4.0,242.6],[3.9,243]],{m:T.verdigris,pl:[1.1,1.6],seg:48,hard:60}));for(let i=0;i<16;i++){const q=i/16*TAU,P=[[12.5,237.8],[12.2,238.4],[10.4,239.2],[7.6,240.3],[5.2,241.6],[4.0,242.7]].map(([r,y])=>[r*cos(q),y,r*sin(q)]);g.add(K.tube(P,.12,{...GO,seg:6}));}
  // what the bell and its two hammers hang from
  g.add(K.join(put(K.box(8.4,.5,.6,{m:T.iron,bevel:.05}),0,234.6,0),...[-3.9,0,3.9].map(x=>put(K.box(.4,1.7,.4,{m:T.iron,bevel:.04}),x,235.6,0)),...[-1,1].map(d=>K.at(K.lathe([[.34,-.42],[.34,.42]],{m:T.brass,seg:18}),M.mul(tr(d*3.36,234.4,0),M.rx(PI/2))))),M.ry(.6));
  // corner turrets
  const t=K.lathe([[2.3,222],[2.3,223],[1.9,223.4],[1.75,229.6],[2.2,230],[2.2,230.6],[2.0,230.8,T.verdigris],[1.1,233.6,T.verdigris],[.35,236.6,T.verdigris],[.2,238,T.gold],[.2,238.4]],{...ST,seg:8,from:PI/8,to:PI/8+TAU,hard:14});for(const x of[-1,1])for(const z of[-1,1]){g.add(t,tr(x*18.6,0,z*18.6));g.add(put(K.ball(.5,GO),x*18.6,238.8,z*18.6));for(const d of[0,1])g.add(put(K.lathe([[.3,0],[.3,2.6],[.42,2.7],[.42,3.4],[.18,3.7],[.18,4.1]],{m:T.brass,seg:14}),x*(d?18.6:15.6),222,z*(d?15.6:18.6)));}
  // stand of the planets
  g.add(K.lathe([[4.3,243],[4.3,243.5],[3.6,243.8],[1.3,244.3],[.9,245.2],[1.1,245.5],[.55,246],[.42,248.4]],{m:T.brass,seg:32}));
  // railing of the balcony: posts with balls, rail
  for(const k of[0,1,2,3]){const q=new K.Geo();q.add(box(41.6,.3,.6,0,181.45,20.6));q.add(box(41.6,.25,.7,0,180.12,20.6));for(let i=0;i<=8;i++){q.add(box(.7,1.6,.8,-20.5+i*5.125,180.8,20.6));q.add(put(K.ball(.36,{...GO,seg:12,rows:6}),-20.5+i*5.125,181.95,20.6));}g.add(q,N.side(k));}
  return g;};
 N.baluster=()=>K.lathe([[.17,0],[.17,.1],[.1,.2],[.19,.55],[.09,.95],[.14,1.05],[.14,1.15]],{m:T.stone,seg:10});
 N.balusters=()=>{const L=[];for(let k=0;k<4;k++)for(let i=0;i<8;i++)for(let j=1;j<9;j++)L.push({m:M.mul(M.mul(N.B,N.side(k)),tr(-20.5+i*5.125+j*.569,180.25,20.6)),seed:i+j});return L;};
 // from afar: the outline only
 N.far=()=>{const g=new K.Geo(),o={...ST,bevel:0};g.add(put(K.box(37,36,37,o),0,22,0));g.add(put(K.box(30,140,30,o),0,108,0));for(const x of[-15,15])for(const z of[-15,15])g.add(put(K.lathe([[3.2,40],[3.2,176]],{...ST,seg:8}),x,0,z));for(const y of[40,63,86,109,132,154])g.add(band(y-1,16.1,1.3));g.add(band(174,18.5,4.6));g.add(band(178.6,21,1.4));g.add(put(K.box(38,36,38,o),0,198,0));g.add(band(216,20.6,5.8));g.add(band(221.8,17,5.4));g.add(put(K.box(22,9.4,22,o),0,232,0));g.add(band(236.4,12.4,1.1));g.add(K.lathe([[12.6,237.6],[10.4,239.1],[7.6,240.2],[4.0,242.6],[.6,243.4],[.42,248]],{m:T.verdigris,seg:16}));
  for(const x of[-1,1])for(const z of[-1,1])g.add(put(K.lathe([[2.2,222],[2.0,230.8],[.2,238]],{m:T.verdigris,seg:8}),x*18.6,0,z*18.6));return g;};
 return N;})();
