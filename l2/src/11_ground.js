// ---------- level 2: the ground plan, as numbers for everybody ----------
// Metres, x east, y up, z south, water at y 0. Everything big that stands in the world has its place and size here; a stretch may build richer things, but nothing solid may come nearer to the way than L2.AIR.
//  L2.free(p)        -> {d: metres from p to the nearest place where the eye or she ever is, n: the picture}      build where d > L2.AIR
//  L2.boxFree(b)     -> the same for a box {c:[x,y,z], h:[half,half,half], yaw}: smallest d over it
//  L2.PLAN           -> the solids (kinds: box, tube, arch, disc), each with id, stretch, colour of the wire model
//  L2.THINGS         -> the ten things to be found: middle p (or a function of n), size r, near: pictures at which she passes, see: pictures in which her head goes to it
//  L2.thing(id,n)    -> its middle at picture n        L2.ground(x,z) -> height of streets, quays, bottom of the canal, hills
//  The insides of foundry, engine and harbour belong to their helpers; where the blocks stand is L2.PLACE (10z_blocks.js, made from their numbers)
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
L2.SWING={s:K(146,-697),y:5.2,pivot:[162.5,-687.5],long:32.3,short:12.5/* its two arms */,ring:7.5,open:[960,1152]/* pictures in which it turns ahead, away from her, until it lies along the right bank */};
// the hanging railway: a rail over the canal, cars under it; comes over the roofs from the east
const RAILW=L2.RAIL=Object.assign(line([[330,-430],[220,-452],[160,-470],[132,-500],[126,-545],[130,-595],[134,-645],[146,-697],[150,-760],[110,-860],[20,-960],[-150,-1100]]),{y:21.5,car:[17.2,21.5]/* bottom and top of a car */,cars:3,carL:12.5,gap:1.5});
RAILW.head=n=>{/* metres along the rail of the front of the train */const s0=RAILW.near(128,-570).s;return s0+20.5*(n-885)/30;};
// ---- S3: the foundry hall (33a_foundry_plan.js): along l from the gate, to the side u (right of it), y of the world
const FM=L2.PLACE.m('foundry'),HO=L2.PLACE.foundry.O,HALL=L2.HALL={o:[HO[0],HO[2]],d:[-FM[8],-FM[10]],r:[FM[0],FM[2]],yaw:-L2.PLACE.foundry.yaw*PI/180,len:384,w:64,col:18,floor:HO[1],rail:19,tie:25.4/* iron ties of the trusses, one every 12 m */,eave:25,ridge:36,top:38,gate:{w:24,h:20},open:{from:300,to:384,w:25}/* here the middle of the roof is slid open, ties and trusses too; the gable of the end wall stays, she goes over it */,at:(l,u,y)=>{const p=M.pt(FM,[u,0,-l]);return[p[0],y,p[2]];}};
// ---- S4: the great engine (34a_engine_numbers.js): own metres x right, y up, z back, middle = main shaft
const EB=L2.BLOCKS.engine,EM=L2.PLACE.m('engine'),ENGINE=L2.ENGINE={...EB,at:(x,y,z)=>M.pt(EM,[x,y,z]),dir:(x,y,z)=>M.dir(EM,[x,y,z]),yaw:-L2.PLACE.engine.yaw*PI/180,front:{x:[-28,8],y:[136,170]}/* the opening she flies out of */,gate:{w:36,y:[20,62]}/* the opening of the nave */};
L2.TOWER={c:[L2.PLACE.engine.C[0],L2.PLACE.engine.C[2]],h:EB.tower.h,wall:EB.tower.wall,top:EB.tower.top,yaw:ENGINE.yaw};
L2.WHEELS=EB.wheels.map(q=>({id:q[0],own:q[1],c:ENGINE.at(...q[1]),n:ENGINE.dir(...q[2]),u:ENGINE.dir(...q[3]),r:q[4],w:q[5]*2,ang:n=>q[7]+2*PI*q[6]*n,style:q[8],k:q[9]}));
{const q=EB.pen,A=n=>q.A*Math.sin(2*PI*n/q.T+q.ph);L2.PENDULUM={p:ENGINE.at(...q.p),len:q.L,r:4,amp:q.A};L2.bob=n=>ENGINE.at(q.p[0],q.p[1]-q.L*Math.cos(A(n)),q.p[2]-q.L*Math.sin(A(n)));}
// ---- S5: the harbour (35d_harbour_plan.js): every ship lies with its nose to the wind at a mast
const HB=L2.BLOCKS.harbour,HM=L2.PLACE.m('harbour'),hyaw=-L2.PLACE.harbour.yaw*PI/180,HP=(x,y,z)=>M.pt(HM,[x,y,z]);L2.HARBOUR={at:HP,yaw:hyaw,mist:HB.mist};
L2.SHIPS=HB.ships.map(q=>({...q,r:q.R,yaw:hyaw*180/PI,mid:[q.nose[0],q.nose[1],q.nose[2]+q.L/2+4]}));
L2.ship=(q,n)=>{let o=[0,0,0];if(q.off){const[a,up,back,sd]=q.off,x=Math.max(0,n-a),t=cl(x/320),u=t*t*t*(t*(6*t-15)+10),w=Math.min(1.5,x/320);o=[sd*u*w,up*u*w*1.2,back*u];}return HP(q.mid[0]+o[0],q.mid[1]+o[1],q.mid[2]+o[2]);};
const NB=L2.PLACE.north.by;   // garden, hill and tower moved north with engine and harbour
// ---- S7: the glass garden on its hill: palm house along g from the entrance, to the side u
const GDN=L2.GARDEN={o:[-152+NB[0],-2034+NB[1]],d:[-.30,.954],r:[-.954,-.30],len:160,w:44,floor:139,eave:154,ridge:171,win:{w:24,h:24},at:(l,u,y)=>[-152+NB[0]-.30*l-.954*u,y,-2034+NB[1]+.954*l-.30*u]};
// ---- S8: the clock tower: square, four faces
const CLOCK=L2.CLOCKT={c:[-312+NB[0],-1672+NB[1]],half:15,y:[0,232],head:19,/* half width of the clock storey */headY:[180,222],face:{y:201,r:12},top:240,yaw:20/* degrees the tower is turned */};
// the hour of the day for the hands (L2.clock of the core if it is there); it strikes twelve at 4980, while the west face is before her
L2.hour=n=>{if(L2.clock)return L2.clock(n);const K=[[0,4.667],[600,4.95],[1270,5.55],[1980,6],[2730,6.5],[3370,7.6],[3980,9.9],[4650,11.83],[4980,12],[5400,12.02]];return spline(K,n)[0];};
// ---- height of the ground
L2.ground=(x,z)=>{const c=CANAL.near(x,z);if(c.d<CANAL.w/2)return CANAL.depth;let y=4;const s=STREET.near(x,z),hill=STREET.y(s.s)*1,h=ss(150,20,s.d);if(z>-262)y=Math.max(y,mx(4,z>-40?mx(31,34,ss(-40,10,z)):hill,h));
 const g=Math.hypot((x-NB[0]+178)/150,(z-NB[1]+1965)/170);y=Math.max(y,mx(4,GDN.floor-1,ss(1.15,.42,g)));return y;};
// ---- the ten things
const W=n=>L2.way(n),side=(n,right,up,ahead)=>{const w=W(n),c=Math.cos(w.yaw),s=Math.sin(w.yaw);return[w.eye[0]+c*right+s*ahead,w.eye[1]+up,w.eye[2]+s*right-c*ahead];};
// the copper whale (36z_high_scene.js): out of a cloud on her left, beside her, away into the next cloud; frame that glides along with her
const WK=[[3400,235,-90,-60],[3560,120,-56,-70],[3640,60,-15,-66],[3700,31,.5,-50],[3760,20.5,3,-26],[3820,18.5,1.5,-2],[3875,24,-14,8],[3930,44,-52,6],[3990,78,-84,-14],[4060,104,-74,-46]];
L2.whale=n=>{n=cl(n,3400,4060);let d=[0,0,0];for(const k of[-40,-20,0,20,40])d=add(d,V.sub(L2.herAt(n+k+6),L2.herAt(n+k-6)));d[1]*=.6;d=V.norm(d);const z=V.mul(d,-1),x=V.norm(V.cross([0,1,0],z)),B=M.basis(x,V.cross(z,x),z,L2.herAt(n)),q=spline(WK,n),c=M.pt(B,[-q[0],q[1],q[2]]),f=M.dir(B,[.25,0,-1]);return{c,d:f,nose:add(c,f,24),tail:add(c,f,-22)};};
L2.THINGS={
 lamp:{p:L2.HOME.lamp,r:.6,near:[0,130],see:[20,100]},
 railway:{p:n=>{const q=RAILW.at(RAILW.head(n)-RAILW.carL*1.5-RAILW.gap);return[q.p[0],19.3,q.p[1]];},r:6,near:[840,1080],see:[880,1000]},
 swing:{p:[L2.SWING.pivot[0]-6,L2.SWING.y+1,L2.SWING.pivot[1]],r:9,near:[1010,1170],see:[1060,1130]},
 ladle:{/* between the ladle on its crane and the jet that falls out of it */p:HALL.at(236,3.4,11.5),r:4,near:[1520,1690],see:[1580,1668]},
 red:{p:L2.WHEELS.find(q=>q.id==='redgold').c,r:7.5,near:[2180,2350],see:[2215,2310]},
 pendulum:{p:n=>L2.bob(n),r:4,near:[2340,2520],see:[2390,2480]},
 striped:{p:n=>L2.ship(L2.SHIPS[0],n),r:20,near:[2790,3060],see:[2860,3010]},
 whale:{p:n=>L2.whale(n).c,r:13,near:[3600,3890],see:[3650,3850]},
 butterfly:{p:n=>side(n,.45+.3*Math.sin(n*.043),.05+.2*Math.sin(n*.061+1),4.9+.5*Math.sin(n*.031)),r:.3,near:[4220,4480],see:[4270,4430]},
 clock:{p:n=>[CLOCK.c[0],CLOCK.face.y,CLOCK.c[1]],r:12,near:[4660,5120],see:[4760,5060]}};
L2.thing=(id,n)=>{const t=L2.THINGS[id];return typeof t.p==='function'?t.p(n):t.p;};
// ---- how much air there is
const v=(f,n)=>typeof f==='function'?f(n):f;
// metres from p to a solid at picture n (nought inside)
L2.dist=(q,p,n)=>{if(q.kind==='box'){const c=v(q.c,n),a=v(q.yaw,n),x=p[0]-c[0],z=p[2]-c[2],C=Math.cos(a),S=Math.sin(a);return Math.hypot(Math.max(0,Math.abs(C*x+S*z)-q.h[0]),Math.max(0,Math.abs(p[1]-c[1])-q.h[1]),Math.max(0,Math.abs(S*x-C*z)-q.h[2]));}
 if(q.kind==='ball'){const c=v(q.c,n);return Math.max(0,Math.hypot(p[0]-c[0],p[1]-c[1],p[2]-c[2])-q.r);}
 if(q.kind==='tube'){const a=v(q.a,n),b=v(q.b,n),d=add(b,a,-1),e=add(p,a,-1),t=cl((e[0]*d[0]+e[1]*d[1]+e[2]*d[2])/(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]));return Math.max(0,Math.hypot(e[0]-d[0]*t,e[1]-d[1]*t,e[2]-d[2]*t)-q.r);}
 if(q.kind==='disc'){const c=v(q.c,n),e=add(p,c,-1),h=e[0]*q.n[0]+e[1]*q.n[1]+e[2]*q.n[2],r=Math.sqrt(Math.max(0,e[0]*e[0]+e[1]*e[1]+e[2]*e[2]-h*h));return Math.hypot(Math.max(0,Math.abs(h)-q.h),Math.max(0,r-q.r));}
 if(q.kind==='wheel'){/* a great spoked wheel one can fly through: rim, hub, spokes */const e=add(p,q.c,-1),h=V.dot(e,q.n),a=V.dot(e,q.u),b=V.dot(e,V.cross(q.n,q.u)),r=Math.hypot(a,b),H=Math.max(0,Math.abs(h)-q.h);let o=Math.min(Math.hypot(H,Math.max(0,q.r-q.rim-r,r-q.r)),Math.hypot(H,Math.max(0,r-q.hub)));const w=Math.atan2(b,a)-q.ang(n),s=2*PI/q.k,t=((w%s)+s*1.5)%s-s/2;if(r<q.r)o=Math.min(o,Math.hypot(H,Math.max(0,Math.abs(Math.sin(t))*r-q.sw)));return o;}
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
 {const w=L2.SWING,q=CANAL.at(w.s),a=Math.atan2(q.d[0],-q.d[1]),yw=n=>a+PI/2*ss(w.open[0],w.open[1],n),off=(w.long-w.short)/2;P.push({kind:'box',id:'swing bridge',s:2,c:n=>[w.pivot[0]-Math.cos(yw(n))*off,w.y,w.pivot[1]-Math.sin(yw(n))*off],h:[(w.long+w.short)/2,1,3],yaw:yw,col:'#fd6'});}
 for(let i=1;i<RAILW.P.length;i++){const a=RAILW.P[i-1],b=RAILW.P[i];P.push({kind:'tube',id:'rail',s:2,a:[a[0],RAILW.y,a[1]],b:[b[0],RAILW.y,b[1]],r:.6,col:'#9f9'});}
 for(let i=0;i<RAILW.cars;i++)P.push({kind:'box',id:'car',s:2,c:n=>{const q=RAILW.at(RAILW.head(n)-RAILW.carL/2-i*(RAILW.carL+RAILW.gap));return[q.p[0],19.35,q.p[1]];},h:[1.5,2.15,RAILW.carL/2],yaw:n=>{const q=RAILW.at(RAILW.head(n)-RAILW.carL/2-i*(RAILW.carL+RAILW.gap));return Math.atan2(q.d[0],-q.d[1]);},col:'#9f9'});
 // hall
 const H=(id,l,u,y,hu,hh,hl)=>box(id,3,HALL.at(l,u,y),[hu,hh,hl],HALL.yaw,'#f84');
 for(const k of[-1,1]){H('hall wall',192,k*32.6,11.5,.6,7.5,192);H('hall columns',192,k*18,14.5,1.2,10.5,192);H('aisle roof',192,k*25.3,22.5,7.3,2.6,192);H('gate pier',0,k*22,19,10,15,1);H('end wall',384,k*22,16,9.5,12,1);H('roof beside the opening',342,k*15.3,30,2.7,5,42);
  for(const l of[152,176,200])if(k<0)H('furnace',l,-25.5,15,7,11,7);for(const[s,g]of[[220,1],[252,-1],[260,1],[274,-1],[282,1],[296,-1]])if(g===k)H('hammer',s,g*12.6,8.7,1.5,4.7,3.2);}
 for(let l=6;l<HALL.open.from;l+=12)H('hall roof',l,0,31.5,18,6.1,6);H('lintel',0,0,30.5,18,6.5,1);H('end wall low',384,0,15,18,11,1);for(let i=0;i<6;i++)H('end gable',384,0,27+i*1.2,(33.8-26.4-i*1.2)/9.4*18+1,.6,1);/* closed up to the ridge, coping 33.6 */H('mill',337,0,7.2,2.6,3.2,37);
 H('crane',236,0,20.9,17.5,1.6,2.2);P.push({kind:'ball',id:'ladle',s:3,c:HALL.at(236,2.6,13.8),r:3,col:'#fb4'},{kind:'tube',id:'ladle ropes',s:3,a:HALL.at(236,2.6,14),b:HALL.at(236,2.6,23),r:1.2,col:'#fb4'});
 // engine: nave, square tower with its openings, shafts, wheels
 {const N=EB.nave,T=EB.tower,at=ENGINE.at,B=(id,x,y,z,hx,hy,hz)=>box(id,4,at(x,y,z),[hx,hy,hz],ENGINE.yaw,'#cb5'),zm=(N.z0+N.z1)/2,zh=(N.z1-N.z0)/2,W=T.h+T.wall/2,g=ENGINE.gate,f=ENGINE.front;
  for(const k of[-1,1]){B('nave wall',k*(N.h+1),N.top/2,zm,1,N.top/2,zh);B('nave gate wall',k*(g.w/2+N.h)/2,N.top/2,N.z1,(N.h-g.w/2)/2,N.top/2,1);B('tower wall',k*W,T.top/2,0,T.wall/2,T.top/2,T.h);}
  B('nave roof',0,N.top+1,zm,N.h,1,zh);B('nave gate top',0,(g.y[1]+N.top)/2,N.z1,g.w/2,(N.top-g.y[1])/2,1);B('nave gate low',0,g.y[0]/2,N.z1,g.w/2,g.y[0]/2,1);
  B('tower wall behind',0,(N.top+T.top)/2,W,T.h,(T.top-N.top)/2,T.wall/2);const F=(x0,x1,y0,y1)=>B('tower front',(x0+x1)/2,(y0+y1)/2,-W,(x1-x0)/2,(y1-y0)/2,T.wall/2);F(-T.h,T.h,0,f.y[0]);F(-T.h,T.h,f.y[1],T.top);F(-T.h,f.x[0],...f.y);F(f.x[1],T.h,...f.y);B('tower roof',0,T.top+1,0,T.h,1,T.h);
  for(const[id,a,b,r]of EB.shafts)P.push({kind:'tube',id:'shaft '+id,s:4,a:at(...a),b:at(...b),r,col:'#fd4'});
  for(const q of L2.WHEELS)P.push(q.style==='great'?{kind:'wheel',id:'wheel '+q.id,s:4,c:q.c,n:q.n,u:q.u,r:q.r,h:q.w/2,rim:3.2,hub:4,k:q.k,sw:.8,ang:q.ang,col:'#dc7'}:{kind:'disc',id:'wheel '+q.id,s:4,c:q.c,n:q.n,r:q.r,h:q.w/2,col:q.id==='redgold'?'#f43':'#dc7'});}
 P.push({kind:'tube',id:'pendulum rod',s:4,a:L2.PENDULUM.p,b:n=>L2.bob(n),r:.5,col:'#fff'},{kind:'ball',id:'pendulum bob',s:4,c:n=>L2.bob(n),r:L2.PENDULUM.r,col:'#fff'});
 // harbour: decks on their towers, masts, ships and their cars
 for(const[a,b,w,t]of HB.decks){const m=V.mix(a,b,.5),l=Math.hypot(b[0]-a[0],b[2]-a[2])/2,ow=Math.atan2(b[0]-a[0],-(b[2]-a[2]));box('deck',5,HP(m[0],m[1]-1,m[2]),[w/2,2.6,l],hyaw+ow,'#f9b');for(let k=0;k<t;k++){const p=V.mix(a,b,t>1?mx(.045,.955,k/(t-1)):.62);box('deck tower',5,HP(p[0],(p[1]+70)/2-1,p[2]),[w*.5,(p[1]-70)/2,w*.5],hyaw,'#c79');}}
 for(const q of L2.SHIPS){const ends=k=>n=>{const c=L2.ship(q,n);return[c[0]+k*Math.sin(hyaw)*(q.L/2-q.r*.8),c[1],c[2]-k*Math.cos(hyaw)*(q.L/2-q.r*.8)];};P.push({kind:'tube',id:'airship '+q.id,s:5,a:ends(-1),b:ends(1),r:q.r,col:q.id==='striped'?'#f55':'#fbc'});
  P.push({kind:'box',id:'car '+q.id,s:5,c:n=>add(L2.ship(q,n),[0,-q.r-2.2,0]),h:[2.4,2.6,q.car/2+3],yaw:hyaw,col:'#fbc'});const dk={striped:215,freighter:290}[q.id]||370,z=q.nose[2]-5;P.push({kind:'tube',id:'mast '+q.id,s:5,a:HP(q.nose[0],dk,z),b:HP(q.nose[0],q.nose[1],z),r:3.4,col:'#c79'});}
 for(const[x,y,z,l,h]of HB.far){const a=h*PI/180+hyaw,c=HP(x,y,z+l/2);P.push({kind:'tube',id:'far airship',s:5,a:[c[0]-Math.sin(a)*l*.4,c[1],c[2]+Math.cos(a)*l*.4],b:[c[0]+Math.sin(a)*l*.4,c[1],c[2]-Math.cos(a)*l*.4],r:l*.11,col:'#a68'});}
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
   if(q.kind==='disc'||q.kind==='wheel'){const m=v(q.c,n);if(q.kind==='wheel')for(let i=0;i<q.k;i++){const w=q.ang(n)+i*2*PI/q.k,y=V.cross(q.n,q.u),e=V.add(V.mul(q.u,Math.cos(w)),V.mul(y,Math.sin(w)));ln(add(m,e,q.hub),add(m,e,q.r-q.rim),c);}ring(add(m,q.n,q.h),q.n,q.r);ring(add(m,q.n,-q.h),q.n,q.r);}
   else if(q.kind==='ball'){const m=v(q.c,n);ring(m,[0,1,0],q.r);ring(m,[1,0,0],q.r);}
   else{const a=v(q.a,n),b=v(q.b,n),d=V.norm(V.sub(b,a)),big=q.r>5?6:2;let xy;for(let i=0;i<=big;i++)xy=ring(V.mix(a,b,i/big),d,q.r);for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])ln(add(add(a,xy[0],i*q.r),xy[1],j*q.r),add(add(b,xy[0],i*q.r),xy[1],j*q.r),c);}}}
 const F=CLOCK.face,A=CLOCK.yaw*PI/180;for(let f=0;f<4;f++){const a=A+f*PI/2,x=[Math.cos(a),0,Math.sin(a)],z=[Math.sin(a),0,-Math.cos(a)],m=add([CLOCK.c[0],F.y,CLOCK.c[1]],z,CLOCK.head+.4),pt=(w,r)=>add(add(m,x,-r*Math.sin(w)),up,r*Math.cos(w));let b=null;for(let i=0;i<=24;i++){const e=pt(i*PI/12,F.r);if(b)ln(b,e,'#fff');b=e;}const h=L2.hour(n);ln(m,pt(h/12*2*PI,F.r*.55),'#f80');ln(m,pt(h*2*PI,F.r*.85),'#f80');}
 for(let s=0;s<CANAL.len-8;s+=8)for(const k of[-1,1]){const a=CANAL.at(s),b=CANAL.at(s+8),g=q=>[q.p[0]+q.r[0]*13*k,0,q.p[1]+q.r[1]*13*k];ln(g(a),g(b),'#48f');}
 return o;};
})(typeof L2!=='undefined'?L2:(globalThis.L2={}));
