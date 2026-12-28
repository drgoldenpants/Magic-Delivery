// ---------- level 2: the ground plan, as numbers for everybody ----------
// Metres, x east, y up, z south, water at y 0. Everything big that stands in the world has its place and size here; a stretch may build richer things, but nothing solid may come nearer to the way than L2.AIR.
//  L2.free(p)        -> {d: metres from p to the nearest place where the eye or she ever is, n: the picture}      build where d > L2.AIR
//  L2.boxFree(b)     -> the same for a box {c:[x,y,z], h:[half,half,half], yaw}: smallest d over it
//  L2.PLAN           -> the solids (kinds: box, tube, arch, disc), each with id, stretch, colour of the wire model
//  L2.THINGS         -> the ten things to be found: middle p (or a function of n), size r, near: pictures at which she passes, see: pictures in which her head goes to it
//  L2.thing(id,n)    -> its middle at picture n        L2.ground(x,z) -> height of streets, quays, bottom of the canal, hills
//  L2.wire(n)        -> lines [[a,b,colour],...] of the plan within sight, for a wire picture; l2/tools/way_view.mjs draws it
(L2=>{const PI=Math.PI,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);},mx=(a,b,t)=>a+(b-a)*t,add=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s];
L2.AIR=3;
// a line on the ground: at(s) -> {p:[x,z], d: direction, r: to the right}, s in metres along it
const line=P=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
 const at=s=>{s=cl(s,0,L[L.length-1]);let i=1;while(i<P.length-1&&L[i]<s)i++;const t=(s-L[i-1])/(L[i]-L[i-1]),a=P[i-1],b=P[i],l=L[i]-L[i-1],d=[(b[0]-a[0])/l,(b[1]-a[1])/l];return{p:[mx(a[0],b[0],t),mx(a[1],b[1],t)],d,r:[-d[1],d[0]]};};
 const near=(x,z)=>{let o={d:1e9};for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=L[i]-L[i-1],d=[(b[0]-a[0])/l,(b[1]-a[1])/l],t=cl((x-a[0])*d[0]+(z-a[1])*d[1],0,l),q=Math.hypot(x-a[0]-d[0]*t,z-a[1]-d[1]*t);if(q<o.d)o={d:q,s:L[i-1]+t,side:(x-a[0])*-d[1]+(z-a[1])*d[0]};}return o;};return{P,len:L[L.length-1],at,near};};
// ---- S1: the hill with her house, the steep street down to the quay
const STREET=L2.STREET=Object.assign(line([[-4,-40],[-8,-75],[-9,-106],[-3,-134],[8,-164],[15,-192],[21,-220],[31,-250]]),{w:16,/* between the walls */y:s=>mx(31,4,ss(-20,205,s)),house:[20,30]/* height of the houses over the street */});
const HOME=L2.HOME={terrace:[0,60,6],ridge:{z:-20,y:61},lamp:[-3.2,62.6,-1.5],box:[2.4,60.8,1.5]};
// ---- S2: the canal. s 0 = far in the west; the street comes to it at about s 235
const CANAL=L2.CANAL=Object.assign(line([[-190,-215],[-70,-262],[10,-288],[52,-312],[79,-358],[94,-402],[108,-448],[119,-496],[126,-545],[130,-595],[134,-645],[146,-697],[160,-742],[230,-790],[330,-800]]),{w:26,quay:4,depth:-4});
const K=(x,z)=>CANAL.near(x,z).s;
L2.BRIDGES=[{id:'first',s:K(86,-380),soffit:12.5,deck:14.5,w:7},{id:'tall',s:K(134,-640),soffit:13,deck:15,w:8}];
L2.LOCK={s:K(118.5,-492),top:3.4,w:7,cranes:[K(108,-448)+6,K(126,-545)]};
L2.SWING={s:K(146,-697),y:5.2,pivot:[162.5,-687.5],r:17/* half the span */,ring:7.5,open:[930,1110]/* pictures in which it turns out of the way */};
// the hanging railway: a rail over the canal, cars under it; comes over the roofs from the east
const RAILW=L2.RAIL=Object.assign(line([[330,-430],[220,-452],[160,-470],[132,-500],[126,-545],[130,-595],[134,-645],[146,-697],[150,-760],[110,-860],[20,-960],[-150,-1100]]),{y:21.5,car:[14.8,20.2]/* bottom and top of a car */,cars:3,carL:12.5,gap:1.5});
RAILW.head=n=>{/* metres along the rail of the front of the train */const s0=RAILW.near(128,-570).s;return s0+20.5*(n-885)/30;};
// ---- S3: the foundry hall: along l from the gate, to the side u (right of it)
const HALL=L2.HALL={o:[185,-792],d:[.585,-.811],r:[.811,.585],len:380,w:64,floor:4,eave:27,ridge:41,gate:{w:28,h:24},open:{from:292,to:380,w:30}/* the roof is open here */,at:(l,u,y)=>[185+.585*l+.811*u,y,-792-.811*l+.585*u]};
// ---- S4: the engine tower, round, with the main shaft in the middle
const TOWER=L2.TOWER={c:[492,-1273],r:60,/* inside */wall:4,top:232,floor:4,shaft:3.2,doorIn:{a:-93,y:[40,70],w:26},doorOut:{a:57,y:[148,192],w:30}/* a: degrees, 0 east, 90 north */};
const tw=(a,r,y)=>[TOWER.c[0]+r*Math.cos(a*PI/180),y,TOWER.c[1]-r*Math.sin(a*PI/180)];L2.towerAt=tw;
// ---- S5: the harbour: iron piers, airships; {c, L: half length, r, yaw: 0 = nose to the north}
L2.DECK=205;
L2.PIERS=[{p:[552,-1440],y:205},{p:[494,-1500],y:205},{p:[548,-1590],y:205},{p:[440,-1610],y:205},{p:[512,-1740],y:205},{p:[415,-1800],y:205},{p:[492,-1890],y:205},{p:[398,-1930],y:205}].map(q=>({...q,r:9}));
L2.SHIPS=[{id:'striped',c:[470,268,-1645],L:78,r:21,yaw:6},{id:'left',c:[414,306,-1890],L:56,r:15,yaw:4,cast:[3080,3400],go:[-20,26,-60]},{id:'right',c:[489,300,-1895],L:58,r:15,yaw:-3,cast:[3120,3440],go:[26,18,-70]},{id:'far1',c:[640,330,-1560],L:60,r:16,yaw:30},{id:'far2',c:[330,240,-1700],L:64,r:17,yaw:-20},{id:'far3',c:[640,260,-1850],L:50,r:14,yaw:80}];
L2.ship=(q,n)=>{const u=q.cast?Math.max(0,(n-q.cast[0])/(q.cast[1]-q.cast[0])):0,w=u*u/(1+.5*u);return q.go?add(q.c,q.go,w):q.c;};
// ---- S7: the glass garden on its hill: palm house along g from the entrance, to the side u
const GDN=L2.GARDEN={o:[-152,-2034],d:[-.30,.954],r:[-.954,-.30],len:160,w:44,floor:139,eave:154,ridge:171,win:{w:24,h:24},at:(l,u,y)=>[-152-.30*l-.954*u,y,-2034+.954*l-.30*u]};
// ---- S8: the clock tower: square, four faces
const CLOCK=L2.CLOCKT={c:[-312,-1672],half:15,y:[0,232],head:19,/* half width of the clock storey */headY:[180,222],face:{y:201,r:12},top:240,yaw:20/* degrees the tower is turned */};
// the hour of the day for the hands (L2.clock of the core if it is there); it strikes twelve at 4980, while the west face is before her
L2.hour=n=>{if(L2.clock)return L2.clock(n);const K=[[0,4.667],[600,4.95],[1270,5.55],[1980,6],[2730,6.5],[3370,7.6],[3980,9.9],[4650,11.83],[4980,12],[5400,12.02]];return spline(K,n)[0];};
// ---- height of the ground
L2.ground=(x,z)=>{const c=CANAL.near(x,z);if(c.d<CANAL.w/2)return CANAL.depth;let y=4;const s=STREET.near(x,z),hill=STREET.y(s.s)*1,h=ss(150,20,s.d);if(z>-262)y=Math.max(y,mx(4,z>-40?mx(31,34,ss(-40,10,z)):hill,h));
 const g=Math.hypot((x+178)/150,(z+1965)/170);y=Math.max(y,mx(4,GDN.floor-1,ss(1.15,.42,g)));return y;};
// ---- the ten things
const W=n=>L2.way(n),side=(n,right,up,ahead)=>{const w=W(n),c=Math.cos(w.yaw),s=Math.sin(w.yaw);return[w.eye[0]+c*right+s*ahead,w.eye[1]+up,w.eye[2]+s*right-c*ahead];};
// wheels of the engine: middle, axis, radius, width. The great ones lie round the main shaft, under, inside and over her way
L2.WHEELS=[{id:'floor',c:tw(0,0,37),n:[0,1,0],r:30,w:4},{id:'inner',c:tw(0,0,92),n:[0,1,0],r:25,w:3},{id:'upper',c:tw(0,0,136),n:[0,1,0],r:21,w:2.5},{id:'crown',c:tw(0,0,204),n:[0,1,0],r:30,w:4},
 {id:'red',c:tw(128,48,97),n:[-Math.sin(128*PI/180),0,-Math.cos(128*PI/180)],r:9,w:1.6},{id:'east',c:tw(20,49,72),n:[-Math.sin(20*PI/180),0,-Math.cos(20*PI/180)],r:10,w:2},{id:'south',c:tw(318,48,152),n:[-Math.sin(318*PI/180),0,-Math.cos(318*PI/180)],r:10,w:2}];
// the pendulum: 40 m, swings along the wall in the south-west; 12.7 s there and back
L2.PENDULUM={p:tw(236,47.5,176),len:40,r:4,amp:.24,dir:[-Math.sin(235*PI/180),0,-Math.cos(235*PI/180)]};
L2.bob=n=>{const q=L2.PENDULUM,a=q.amp*Math.cos(n/30*Math.sqrt(9.81/q.len)-.6);return[q.p[0]+q.dir[0]*Math.sin(a)*q.len,q.p[1]-Math.cos(a)*q.len,q.p[2]+q.dir[2]*Math.sin(a)*q.len];};
// the copper whale: comes from above on her left, goes beside her, dives away under her
const WK=[[3370,-120,60,150],[3490,-52,30,96],[3610,-22,9,58],[3720,-13,2,44],[3800,-13,-5,42],[3880,-20,-24,46],[3960,-36,-70,60],[4060,-70,-150,90]],wh=n=>{const q=spline(WK,n);return side(n,q[0],q[1],q[2]);};
L2.whale=n=>{n=cl(n,3330,4100);const c=wh(n),d=V.norm(V.sub(wh(n+3),wh(n-3)));return{c,d,nose:add(c,d,13),tail:add(c,d,-15)};};
L2.THINGS={
 lamp:{p:L2.HOME.lamp,r:.6,near:[0,130],see:[20,100]},
 railway:{p:n=>{const q=RAILW.at(RAILW.head(n)-RAILW.carL*1.5-RAILW.gap);return[q.p[0],17.5,q.p[1]];},r:6,near:[840,1080],see:[880,1000]},
 swing:{p:[L2.SWING.pivot[0]-6,L2.SWING.y+1,L2.SWING.pivot[1]],r:9,near:[1010,1170],see:[1060,1130]},
 ladle:{/* its crane carries it slowly along the hall, the way she flies */p:n=>L2.HALL.at(cl(228+5*(n-1570)/30,200,256),3,17),r:4.5,near:[1500,1640],see:[1550,1630]},
 red:{p:L2.WHEELS[4].c,r:9,near:[2180,2340],see:[2220,2310]},
 pendulum:{p:n=>L2.bob(n),r:4,near:[2330,2500],see:[2390,2470]},
 striped:{p:n=>L2.ship(L2.SHIPS[0],n),r:21,near:[2800,3070],see:[2880,3010]},
 whale:{p:n=>L2.whale(n).c,r:13,near:[3500,3890],see:[3600,3830]},
 butterfly:{p:n=>side(n,.75+.35*Math.sin(n*.043),-.05+.22*Math.sin(n*.061+1),4.9+.5*Math.sin(n*.031)),r:.3,near:[4210,4470],see:[4260,4420]},
 clock:{p:n=>[CLOCK.c[0],CLOCK.face.y,CLOCK.c[1]],r:12,near:[4650,5060],see:[4760,5000]}};
L2.thing=(id,n)=>{const t=L2.THINGS[id];return typeof t.p==='function'?t.p(n):t.p;};
// ---- how much air there is
const v=(f,n)=>typeof f==='function'?f(n):f;
// metres from p to a solid at picture n (nought inside)
L2.dist=(q,p,n)=>{if(q.kind==='box'){const c=v(q.c,n),a=v(q.yaw,n),x=p[0]-c[0],z=p[2]-c[2],C=Math.cos(a),S=Math.sin(a);return Math.hypot(Math.max(0,Math.abs(C*x+S*z)-q.h[0]),Math.max(0,Math.abs(p[1]-c[1])-q.h[1]),Math.max(0,Math.abs(S*x-C*z)-q.h[2]));}
 if(q.kind==='ball'){const c=v(q.c,n);return Math.max(0,Math.hypot(p[0]-c[0],p[1]-c[1],p[2]-c[2])-q.r);}
 if(q.kind==='tube'){const a=v(q.a,n),b=v(q.b,n),d=add(b,a,-1),e=add(p,a,-1),t=cl((e[0]*d[0]+e[1]*d[1]+e[2]*d[2])/(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]));return Math.max(0,Math.hypot(e[0]-d[0]*t,e[1]-d[1]*t,e[2]-d[2]*t)-q.r);}
 if(q.kind==='disc'){const c=v(q.c,n),e=add(p,c,-1),h=e[0]*q.n[0]+e[1]*q.n[1]+e[2]*q.n[2],r=Math.sqrt(Math.max(0,e[0]*e[0]+e[1]*e[1]+e[2]*e[2]-h*h));return Math.hypot(Math.max(0,Math.abs(h)-q.h),Math.max(0,r-q.r));}
 // arch: a half ellipse through a bridge
 const C=Math.cos(q.yaw),S=Math.sin(q.yaw),x=p[0]-q.c[0],z=p[2]-q.c[2],a=C*x+S*z,l=Math.max(0,Math.abs(S*x-C*z)-q.w);let o=1e9;for(let i=0;i<=24;i++){const w=PI*i/24,X=-q.half*Math.cos(w),Y=q.spring+(q.soffit-q.spring)*Math.sin(w);o=Math.min(o,Math.hypot(a-X,Math.max(0,Y-p[1],p[1]-Math.max(q.deck,Y))));}return Math.hypot(o,l);};
let T=null;const tube=()=>{if(T)return T;T=[];for(let n=0;n<L2.N;n+=2){T.push([n,L2.way(n).eye]);const h=L2.her(n).p;T.push([n,[h[0],h[1]+.2,h[2]]]);}return T;};
L2.free=p=>{let d=1e9,n=0;for(const[k,q]of tube()){const e=(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2;if(e<d){d=e;n=k;}}return{d:Math.sqrt(d),n};};
L2.boxFree=b=>{const q={kind:'box',yaw:0,...b};let d=1e9,n=0;for(const[k,p]of tube()){const e=L2.dist(q,p,k);if(e<d){d=e;n=k;}}return{d,n};};
// ---- the solids
const P=L2.PLAN=[],box=(id,s,c,h,yaw=0,col='#888')=>P.push({kind:'box',id,s,c,h,yaw,col});
{// the terrace, the ridge of her house, houses along the street on both sides
 box('home',1,[0,50,2],[9,10,12],0,'#c96');box('home roof',1,[0,50.5,-20],[9,10.5,8],0,'#c96');
 for(let s=4;s<STREET.len-14;s+=13)for(const k of[-1,1]){const q=STREET.at(s+6),h=22+8*(((s*7+k*3)%5+5)%5)/5,y=STREET.y(s+6),e=STREET.w/2+6;box('house',1,[q.p[0]+q.r[0]*k*e,y+h/2-3,q.p[1]+q.r[1]*k*e],[6,h/2+3,6.3],Math.atan2(q.d[0],-q.d[1]),'#b75');}
 for(let s=250;s<CANAL.len-110;s+=22)for(const k of[-1,1]){const q=CANAL.at(s),h=16+9*(((s*3+k)%4+4)%4)/4,e=CANAL.w/2+6+8;const c=[q.p[0]+q.r[0]*k*e,4+h/2,q.p[1]+q.r[1]*k*e];if(L2.boxFree({c,h:[8,h/2,10.3],yaw:Math.atan2(q.d[0],-q.d[1])}).d<4.5)continue;box('warehouse',2,c,[8,h/2,10.3],Math.atan2(q.d[0],-q.d[1]),'#a66');}
 for(const b of L2.BRIDGES){const q=CANAL.at(b.s);P.push({kind:'arch',id:'bridge '+b.id,s:2,c:[q.p[0],0,q.p[1]],half:CANAL.w/2,spring:4,soffit:b.soffit,deck:b.deck,w:b.w/2,yaw:Math.atan2(q.d[0],-q.d[1]),col:'#7ad'});}
 {const q=CANAL.at(L2.LOCK.s);box('lock',2,[q.p[0],L2.LOCK.top/2-1,q.p[1]],[13,L2.LOCK.top/2+1,L2.LOCK.w/2],Math.atan2(q.d[0],-q.d[1]),'#7ad');}
 P.push({kind:'box',id:'swing bridge',s:2,c:[L2.SWING.pivot[0],L2.SWING.y,L2.SWING.pivot[1]],h:[L2.SWING.r,1,3],yaw:n=>{const q=CANAL.at(L2.SWING.s),a=Math.atan2(q.d[0],-q.d[1]);return a+PI/2*ss(L2.SWING.open[0],L2.SWING.open[1],n);},col:'#fd6'});
 for(let i=1;i<RAILW.P.length;i++){const a=RAILW.P[i-1],b=RAILW.P[i];P.push({kind:'tube',id:'rail',s:2,a:[a[0],RAILW.y,a[1]],b:[b[0],RAILW.y,b[1]],r:.6,col:'#9f9'});}
 for(let i=0;i<RAILW.cars;i++)P.push({kind:'box',id:'car',s:2,c:n=>{const q=RAILW.at(RAILW.head(n)-RAILW.carL/2-i*(RAILW.carL+RAILW.gap));return[q.p[0],17.5,q.p[1]];},h:[1.5,2.7,RAILW.carL/2],yaw:n=>{const q=RAILW.at(RAILW.head(n)-RAILW.carL/2-i*(RAILW.carL+RAILW.gap));return Math.atan2(q.d[0],-q.d[1]);},col:'#9f9'});
 // hall: walls, roof (open at its end), gate wall and end wall
 const hy=Math.atan2(HALL.d[0],-HALL.d[1]),H=(id,l,u,y,hu,hh,hl)=>box(id,3,HALL.at(l,u,y),[hu,hh,hl],hy,'#f84');
 for(const k of[-1,1]){H('hall wall',190,k*(HALL.w/2+1),15.5,1,11.5,190);H('gate pier',0,k*(HALL.gate.w/2+HALL.w/2)/2,18,(HALL.w-HALL.gate.w)/4,14,1.5);H('end wall',380,k*(HALL.open.w/2+HALL.w/2)/2,18,(HALL.w-HALL.open.w)/4,14,1.5);
  const e=HALL.open;for(let l=10;l<380;l+=20)for(let u=HALL.w/2-4;u>0;u-=8){if(l>e.from&&u<e.w/2+4)continue;H('hall roof',l,k*u,mx(HALL.ridge,HALL.eave,u/(HALL.w/2)),4,1,10);}}
 H('lintel',0,0,33,HALL.gate.w/2,5,1.5);H('end wall low',380,0,13,HALL.open.w/2,9,1.5);
 // tower: a round wall with two openings, the shaft
 for(let a=0;a<360;a+=7.5)for(let y=4;y<TOWER.top;y+=12){const f=d=>{const t=((a-d.a)%360+540)%360-180;return Math.abs(t)*PI/180*TOWER.r<d.w/2+3.9&&y+6>d.y[0]-6&&y+6<d.y[1]+6;};if(f(TOWER.doorIn)||f(TOWER.doorOut))continue;box('tower wall',4,tw(a,TOWER.r+2,y+6),[4.1,6,2],PI/2-a*PI/180,'#cb5');}
 P.push({kind:'tube',id:'main shaft',s:4,a:[TOWER.c[0],4,TOWER.c[1]],b:[TOWER.c[0],TOWER.top,TOWER.c[1]],r:TOWER.shaft,col:'#fd4'});
 for(const g of L2.WHEELS)P.push({kind:'disc',id:'wheel '+g.id,s:4,c:g.c,n:g.n,r:g.r,h:g.w/2,col:g.id==='red'?'#f43':'#dc7'});
 P.push({kind:'tube',id:'pendulum rod',s:4,a:L2.PENDULUM.p,b:n=>L2.bob(n),r:.5,col:'#fff'},{kind:'ball',id:'pendulum bob',s:4,c:n=>L2.bob(n),r:L2.PENDULUM.r,col:'#fff'});
 // harbour
 for(const q of L2.PIERS)P.push({kind:'tube',id:'pier',s:5,a:[q.p[0],4,q.p[1]],b:[q.p[0],q.y,q.p[1]],r:q.r,col:'#f9b'});
 for(const q of L2.SHIPS){const ends=k=>n=>{const c=L2.ship(q,n),a=q.yaw*PI/180;return[c[0]+k*Math.sin(a)*(q.L-q.r),c[1],c[2]-k*Math.cos(a)*(q.L-q.r)];};P.push({kind:'tube',id:'airship '+q.id,s:5,a:ends(-1),b:ends(1),r:q.r,col:q.id==='striped'?'#f55':'#fbc'});
  P.push({kind:'box',id:'gondola '+q.id,s:5,c:n=>add(L2.ship(q,n),[0,-q.r-2.2,0]),h:[2.4,2.2,q.L*.22],yaw:q.yaw*PI/180,col:'#fbc'});}
 P.push({kind:'tube',id:'whale',s:6,a:n=>L2.whale(n).tail,b:n=>L2.whale(n).nose,r:6.5,col:'#fa5'});
 // palm house
 const gy=Math.atan2(GDN.d[0],-GDN.d[1]),Q=(id,l,u,y,hu,hh,hl)=>box(id,7,GDN.at(l,u,y),[hu,hh,hl],gy,'#6e9');
 for(const k of[-1,1]){Q('glass wall',80,k*22.5,146.5,.5,7.5,80);for(const l of[0,160])Q('glass end',l,k*17,146.5,5,7.5,.5);for(let u=20;u>0;u-=5)Q('glass roof',80,k*u,mx(171,154,(u/22)**1.6),2.6,1,80);}
 for(const l of[0,160])Q('glass end top',l,0,168,12,3,.5);
 // clock tower
 box('clock tower',8,[CLOCK.c[0],90,CLOCK.c[1]],[CLOCK.half,90,CLOCK.half],CLOCK.yaw*PI/180,'#ffe');box('clock storey',8,[CLOCK.c[0],201,CLOCK.c[1]],[CLOCK.head,21,CLOCK.head],CLOCK.yaw*PI/180,'#ffe');box('clock roof',8,[CLOCK.c[0],231,CLOCK.c[1]],[9,9,9],CLOCK.yaw*PI/180,'#ffe');}
// ---- lines for a wire picture
L2.wire=n=>{const o=[],ln=(a,b,c)=>o.push([a,b,c]),up=[0,1,0];
 for(const q of P){const c=q.col;if(q.kind==='box'){const m=v(q.c,n),a=v(q.yaw,n),C=Math.cos(a),S=Math.sin(a),k=(i,j,l)=>[m[0]+C*i*q.h[0]+S*l*q.h[2],m[1]+j*q.h[1],m[2]+S*i*q.h[0]-C*l*q.h[2]];
   for(const i of[-1,1])for(const j of[-1,1]){ln(k(i,j,-1),k(i,j,1),c);ln(k(i,-1,j),k(i,1,j),c);ln(k(-1,i,j),k(1,i,j),c);}}
  else if(q.kind==='arch'){const C=Math.cos(q.yaw),S=Math.sin(q.yaw),k=(x,y,l)=>[q.c[0]+C*x+S*l,y,q.c[2]+S*x-C*l];for(const l of[-q.w,q.w]){let b=null;for(let i=0;i<=16;i++){const w=PI*i/16,e=k(-q.half*Math.cos(w),q.spring+(q.soffit-q.spring)*Math.sin(w),l);if(b)ln(b,e,c);b=e;}ln(k(-q.half,q.deck,l),k(q.half,q.deck,l),c);}}
  else{const ring=(m,ax,r)=>{const x=V.norm(V.cross(ax,Math.abs(ax[1])>.9?[1,0,0]:up)),y=V.cross(ax,x);let b=null;for(let i=0;i<=20;i++){const w=i*PI/10,e=add(add(m,x,r*Math.cos(w)),y,r*Math.sin(w));if(b)ln(b,e,c);b=e;}return[x,y];};
   if(q.kind==='disc'){const m=v(q.c,n);ring(add(m,q.n,q.h),q.n,q.r);ring(add(m,q.n,-q.h),q.n,q.r);}
   else if(q.kind==='ball'){const m=v(q.c,n);ring(m,[0,1,0],q.r);ring(m,[1,0,0],q.r);}
   else{const a=v(q.a,n),b=v(q.b,n),d=V.norm(V.sub(b,a)),big=q.r>5?6:2;let xy;for(let i=0;i<=big;i++)xy=ring(V.mix(a,b,i/big),d,q.r);for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])ln(add(add(a,xy[0],i*q.r),xy[1],j*q.r),add(add(b,xy[0],i*q.r),xy[1],j*q.r),c);}}}
 const F=CLOCK.face,A=CLOCK.yaw*PI/180;for(let f=0;f<4;f++){const a=A+f*PI/2,x=[Math.cos(a),0,Math.sin(a)],z=[Math.sin(a),0,-Math.cos(a)],m=add([CLOCK.c[0],F.y,CLOCK.c[1]],z,CLOCK.head+.4),pt=(w,r)=>add(add(m,x,-r*Math.sin(w)),up,r*Math.cos(w));let b=null;for(let i=0;i<=24;i++){const e=pt(i*PI/12,F.r);if(b)ln(b,e,'#fff');b=e;}const h=L2.hour(n);ln(m,pt(h/12*2*PI,F.r*.55),'#f80');ln(m,pt(h*2*PI,F.r*.85),'#f80');}
 for(let s=0;s<CANAL.len-8;s+=8)for(const k of[-1,1]){const a=CANAL.at(s),b=CANAL.at(s+8),g=q=>[q.p[0]+q.r[0]*13*k,0,q.p[1]+q.r[1]*13*k];ln(g(a),g(b),'#48f');}
 return o;};
})(typeof L2!=='undefined'?L2:(globalThis.L2={}));
