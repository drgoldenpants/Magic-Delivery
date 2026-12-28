// ---------- the land of the whole run (pictures 1720-5400): coast, streets, squares, parks, railways, and where every house stands ----------
// The houses themselves are drawn by 31b_city.js from the lists given here (L2.CITY.parts); this file draws the ground, the quays, the trees and the trains.
//  LAND.f(x,z)   -> metres to the nearest water (minus: in the water)     LAND.hole(x,z,r) -> true where a place of the plan (foundry, engine, garden, clock) wants the ground for itself
//  LAND.town(x,z)-> the quarter: {c middle, a angle, e metres to its edge}. Every quarter has its own grid of streets, wide streets run between them, a square lies in its middle
const LAND=(()=>{const o={Y:4,from:1720,to:5400},w1=(t,s)=>Math.sin(t*.0041+s)*.6+Math.sin(t*.0113+s*2.3)*.28+Math.sin(t*.031+s*4.1)*.12;
 const seg=(P,x,z)=>{let d=1e9;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],u=b[0]-a[0],v=b[1]-a[1],t=clamp(((x-a[0])*u+(z-a[1])*v)/(u*u+v*v));d=min(d,Math.hypot(x-a[0]-u*t,z-a[1]-v*t));}return d;};o.seg=seg;
 const spl=(P,st=14)=>{const Q=[];for(let i=0;i<P.length-1;i++){const p=[P[max(0,i-1)],P[i],P[i+1],P[min(P.length-1,i+2)]],l=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]),N=max(1,Math.round(l/st));for(let k=0;k<N;k++){const t=k/N;Q.push([0,1].map(j=>.5*(2*p[1][j]+(p[2][j]-p[0][j])*t+(2*p[0][j]-5*p[1][j]+4*p[2][j]-p[3][j])*t*t+(3*p[1][j]-p[0][j]-3*p[2][j]+p[3][j])*t*t*t)));}}Q.push(P[P.length-1]);return Q;};
 // the canal of S2, led on to the sea in the west; it ends at the foundry's gate
 const CN=[[-1300,-60],[-900,-110],[-520,-130],[-330,-165],...L2.CANAL.P.filter(p=>p[0]<165)];
 // moles of the sea harbour west of the clock
 o.MOLES=[[[-880,-1560],[-1080,-1600],[-1180,-1720]],[[-900,-2120],[-1090,-2090],[-1170,-1960]]];
 o.f=(x,z)=>{const bay=230*Math.exp(-(((z+1850)/330)**2)),c=min(x+1010+80*w1(z,1)-bay*.55,1560+110*w1(z,2)-x,z+3080+100*w1(x,3),330+70*w1(x,4)-z);let d=min(c,seg(CN,x,z)-13);for(const m of o.MOLES)d=max(d,8-seg(m,x,z));return d;};
 // railways: main line from the south-east past engine and garden to the north-west; branch from the foundry to the sea harbour
 o.RAILS=[[[1600,-420],[1180,-560],[860,-820],[700,-1120],[690,-1480],[560,-1860],[300,-2300],[-90,-2590],[-560,-2700],[-880,-2690]],[[700,-1120],[560,-960],[340,-880],[30,-1010],[-190,-1230],[-560,-1350],[-800,-1500],[-880,-1560]]].map(P=>spl(P));
 const HI=M.invRigid(L2.PLACE.m('foundry')),EI=M.invRigid(L2.PLACE.m('engine')),G=L2.GARDEN,C=L2.CLOCKT.c;
 o.hole=(x,z,r=0)=>{let p=M.pt(HI,[x,0,z]);if(abs(p[0])<46+r&&p[2]<34+r&&p[2]>-412-r)return true;p=M.pt(EI,[x,0,z]);if(abs(p[0])<66+r&&p[2]>-70-r&&p[2]<236+r)return true;if(Math.hypot(x-C[0],z-C[1])<58+r)return true;const u=x-G.o[0],v=z-G.o[1],l=u*G.d[0]+v*G.d[1],q=u*G.r[0]+v*G.r[1];if(abs(q)<60+r&&l>-50-r&&l<200+r)return true;return false;};
 // under the floors of foundry and engine the ground lies deeper, so that it does not show through
 o.deep=(x,z)=>{let p=M.pt(HI,[x,0,z]);if(abs(p[0])<60&&p[2]<20&&p[2]>-410)return true;p=M.pt(EI,[x,0,z]);return abs(p[0])<72&&p[2]>-76&&p[2]<240;};
 // quarters
 const Q=300,key=(i,j)=>{const s=hash1(i*37.7+j*91.3+5),t=hash1(i*17.1-j*53.9+9),u=hash1(i*71.3+j*11.7+2);return{i,j,c:[(i+.5+(s-.5)*.62)*Q,(j+.5+(t-.5)*.62)*Q],a:u*PI/2,k:hash1(i*5.3+j*7.9+31),id:i*1000+j};};
 o.town=(x,z)=>{const i=floor(x/Q),j=floor(z/Q);let b=null,L=[];for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){const q=key(i+a,j+c),d=Math.hypot(x-q.c[0],z-q.c[1]);L.push([d,q]);if(!b||d<b[0])b=[d,q];}let e=1e9;for(const[d,q]of L)if(q!==b[1])e=min(e,(d*d-b[0]*b[0])/(2*Math.hypot(q.c[0]-b[1].c[0],q.c[1]-b[1].c[1])));return{...b[1],d:b[0],e};};
 o.key=key;o.Q=Q;return o;})();
// where everything stands: made once
LAND.plan=()=>{if(LAND.P_)return LAND.P_;const R=rng(4711),P=LAND.P_={houses:[],big:[],smoke:[],lots:[],trees:[],squares:[]},Q=LAND.Q,rail=(x,z)=>min(...LAND.RAILS.map(r=>LAND.seg(r,x,z)));
 const way=[];for(let n=1700;n<5400;n+=20){const e=L2.way(n).eye;way.push([e[0],e[2]]);}const far=(x,z)=>{let d=1e9;for(const w of way)d=min(d,(w[0]-x)**2+(w[1]-z)**2);return Math.sqrt(d);};
 const clear=(x,y,z,r)=>L2.free([x,y,z]).d>14+r;
 for(let i=-5;i<=5;i++)for(let j=-11;j<=1;j++){const q=LAND.key(i,j),[cx,cz]=q.c;if(LAND.f(cx,cz)<-60)continue;
  const D=far(cx,cz),sc=D<700?1.08:D<1200?1.4:1.75,ca=cos(q.a),sa=sin(q.a),W=(u,v)=>[cx+u*ca+v*sa,cz-u*sa+v*ca];   // the same turn as M.ry(a)
  const work=min(Math.hypot(cx-350,cz+1000),Math.hypot(cx-404,cz+1415))<430,park=!work&&q.k>.78,sq=park?74:30+14*q.k;
  const lx=13.4*sc,lz=15.5*sc,bx=5*lx+10*sc,bz=2*lz+9*sc,N=Math.ceil(Q/bx)+1,K=Math.ceil(Q/bz)+1;
  for(let a=-N;a<=N;a++)for(let b=-K;b<=K;b++)for(let h=0;h<5;h++)for(const s of[-1,1]){const u=a*bx+(h-2)*lx,v=b*bz+s*lz/2,[x,z]=W(u,v),r1=R(),r2=R(),r3=R(),r4=R();
   if(max(abs(u),abs(v))<sq+7*sc)continue;const t=LAND.town(x,z);if(t.i!==i||t.j!==j||t.e<8+7.5*sc)continue;if(LAND.f(x,z)<14+7*sc||LAND.hole(x,z,9*sc)||rail(x,z)<9+8*sc)continue;const y=L2.ground(x,z);if(y>34&&z<-700)continue;if(Math.abs(L2.ground(x+7,z)-L2.ground(x-7,z))+Math.abs(L2.ground(x,z+7)-L2.ground(x,z-7))>9)continue;
   P.lots.push([x,z,q.a,lx/2,lz/2,y,r4]);if(r1<.05)continue;const S=sc*(.94+.12*r2);if(!clear(x,y+24*S,z,8*S)||!clear(x,y+10,z,8*S))continue;
   P.houses.push([x,y-(r3<.4?1.5:0),z,q.a+(s<0?PI:0)+(r4-.5)*.05,S,floor(r3*7.999)]);if(D<900&&r4<.07)P.smoke.push([x+3,y+21*S,z,.35]);}
  // the square, and what stands on it
  const y=L2.ground(cx,cz);if(LAND.f(cx,cz)<sq+6||LAND.hole(cx,cz,sq*.7)||rail(cx,cz)<sq*.8||y>30)continue;
  P.squares.push([cx,cz,q.a,sq,y,park?1:0]);const kind=work?(q.k<.5?2:3):q.k<.4?0:1,k=(work?1.25:1.1)+.5*q.k,r=[4,13,15,4][kind]*k;
  if(!park&&clear(cx,y+45*k,cz,r)&&clear(cx,y+20,cz,r))P.big.push([cx,y,cz,q.a,k,kind]);
  if(kind===3&&!park)P.smoke.push([cx,y+46*k,cz,1.6]);
  const T=park?70:12;for(let n=0;n<T;n++){const u=park?(R()*2-1)*(sq-5):(n%2?1:-1)*(sq-4),v=park?(R()*2-1)*(sq-5):(floor(n/2)/5*2-1)*(sq-4),[x,z]=W(u,v);if(park&&Math.hypot(u,v)<15)continue;if(clear(x,y+9,z,4))P.trees.push([x,y,z,.8+.6*R(),R()]);}}
 // stacks of the workshops, here and there; they stand out of the mist of the morning
 for(let i=0,k=0;i<900&&k<46;i++){const x=-900+R()*2350,z=-2950+R()*3100,s=1.15+.8*R(),t=R();if(LAND.f(x,z)<30||LAND.hole(x,z,20)||rail(x,z)<16||L2.ground(x,z)>12)continue;if(Math.hypot(x-350,z+1200)>700&&R()<.55)continue;if(!clear(x,46*s,z,7)||!clear(x,24,z,7))continue;if(P.big.some(b=>Math.hypot(b[0]-x,b[2]-z)<70))continue;
  for(let j=P.houses.length-1;j>=0;j--)if(Math.hypot(P.houses[j][0]-x,P.houses[j][2]-z)<9+7*P.houses[j][4])P.houses.splice(j,1);P.big.push([x,4,z,t*TAU,s,3]);k++;if(k%2)P.smoke.push([x,4+46*s,z,1.6]);}
 return P;};
(L2.CITY.parts=L2.CITY.parts||[]).push({id:'land',from:LAND.from,to:LAND.to,make:()=>LAND.plan()});
// the ground, the quays, squares, trees, railways and trains
L2.STAND.push([1950,2740],[3960,4600]);
L2.add({id:'S7 land',from:LAND.from,to:LAND.to,init(K){const T=K.M,P=LAND.plan(),Y=LAND.Y,tr=M.tr;let k_hill;const rows=[[],[],[],[],[]];
 // ground: squares of 24 m, cut off along the water; where it is cut stands the quay wall
 const st=24,X0=-1344,X1=1752,Z0=-3264,Z1=432,cells=new Map(),cell=(x,z)=>{const k=floor((x+1500)/500)*100+floor((z+3500)/500);if(!cells.has(k))cells.set(k,new K.Geo());return cells.get(k);},
  F=[],nx=(X1-X0)/st,nz=(Z1-Z0)/st,h=(x,z)=>{if(LAND.deep(x,z))return Y-.8;const g=L2.ground(x,z);return g<Y?Y-.05:g>Y+.5?(z<-1500?Y-.5:g-.5):Y;};
 for(let j=0;j<=nz;j++){const r=new Float32Array(nx+1);for(let i=0;i<=nx;i++)r[i]=LAND.f(X0+i*st,Z0+j*st);F.push(r);}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=X0+i*st,z=Z0+j*st,c=[[x,z+st,F[j+1][i]],[x+st,z+st,F[j+1][i+1]],[x+st,z,F[j][i+1]],[x,z,F[j][i]]];if(c.every(q=>q[2]<=0))continue;const g=cell(x,z),L=[];
  for(let a=0;a<4;a++){const p=c[a],q=c[(a+1)%4];if(p[2]>0)L.push([p[0],p[1],0]);if(p[2]>0!==q[2]>0){const t=p[2]/(p[2]-q[2]);L.push([mix(p[0],q[0],t),mix(p[1],q[1],t),1]);}}
  const V3=L.map(q=>[q[0],q[2]?Y:h(q[0],q[1]),q[1]]);
  if(L.length===4&&!L.some(q=>q[2]))g.quad(V3[0],V3[1],V3[2],V3[3],{m:T.cobble,ao:.9},V3.map(q=>[q[0],-q[2]]));else for(let a=2;a<V3.length;a++)g.quad(V3[0],V3[a-1],V3[a],V3[a],{m:T.cobble,ao:.9},[0,a-1,a,a].map(k=>[V3[k][0],-V3[k][2]]));
  for(let a=0;a<L.length;a++){const p=L[a],q=L[(a+1)%L.length];if(!p[2]||!q[2])continue;const u=V.norm([q[0]-p[0],0,q[1]-p[1]]),n=[-u[2],0,u[0]],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<.01)continue;const A=(s,y,o)=>{const e=s?q:p;return[e[0]+n[0]*o,y,e[1]+n[2]*o];};
   g.quad(A(0,-3,.2),A(1,-3,.2),A(1,Y,.2),A(0,Y,.2),{m:T.stone,pl:[1.6,.8],ao:.8},[[0,-3],[l,-3],[l,Y],[0,Y]]);g.quad(A(0,Y+.35,.35),A(1,Y+.35,.35),A(1,Y+.35,-1.1),A(0,Y+.35,-1.1),{m:T.stone,pl:[1.6,1.4]},[[0,0],[l,0],[l,1.4],[0,1.4]]);g.quad(A(0,Y-.1,.35),A(1,Y-.1,.35),A(1,Y+.35,.35),A(0,Y+.35,.35),{m:T.stone},[[0,0],[l,0],[l,.45],[0,.45]]);}}
 // pavements and yards: a slab under every house
 for(const[x,z,a,hx,hz,y,s]of P.lots){const c=cos(a),d=sin(a),yy=y+.22,W=(u,v,w)=>[x+u*c+v*d,w,z-u*d+v*c],g=cell(x,z),q=[W(-hx,hz,yy),W(hx,hz,yy),W(hx,-hz,yy),W(-hx,-hz,yy)];g.quad(...q,{m:T.stone,pl:[1.2,.9],seed:.4+.1*s,ao:.62},[[-hx,-hz],[hx,-hz],[hx,hz],[-hx,hz]]);}
 // squares: a ring of light stone round the middle; parks: grass with two paths across
 const grass=L2.M.leaf;for(const[x,z,a,s,y,park]of P.squares){const c=cos(a),d=sin(a),W=(u,v,w)=>[x+u*c+v*d,y+w,z-u*d+v*c],g=cell(x,z),slab=(u0,v0,u1,v1,w,o)=>g.quad(W(u0,v1,w),W(u1,v1,w),W(u1,v0,w),W(u0,v0,w),o,[[u0,-v1],[u1,-v1],[u1,-v0],[u0,-v0]]);
  if(park){const e=s-3;for(const i of[-1,1])for(const j of[-1,1])slab(i<0?-e:3,j<0?-e:3,i<0?-3:e,j<0?-3:e,.25,{m:grass,ao:.8});slab(-s,-s,s,s,.15,{m:T.stone,pl:[1.4,1.4],ao:.9});g.add(K.at(K.lathe([[7,0],[7,.9],[6.4,.9],[6.4,.55],[1.1,.55],[.8,2.2],[2.6,2.8],[2.4,2.9],[.4,2.9],[.3,4.4],[0,4.8]],{m:T.stone,seg:24}),tr(x,y+.2,z)));}
  else{slab(-s+3,-s+3,s-3,s-3,.12,{m:T.stone,pl:[2.4,2.4],ao:.85});slab(-s+9,-s+9,s-9,s-9,.2,{m:T.cobble,ao:.8});}}
 // railways on a low viaduct, and the wall beside them
 const lines=LAND.RAILS.map((R,ri)=>{const L=[0];for(let i=1;i<R.length;i++)L.push(L[i-1]+Math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]));const y=s=>Y+4.6,N=R.map((p,i)=>{const a=R[max(0,i-1)],b=R[min(R.length-1,i+1)],d=V.norm([b[0]-a[0],0,b[1]-a[1]]);return[-d[2],0,d[0]];}),at=(i,u,w)=>[R[i][0]+N[i][0]*u,w,R[i][1]+N[i][2]*u];
  for(let i=1;i<R.length;i++){const g=cell(R[i][0],R[i][1]),a=L[i-1],b=L[i],q=(u0,w0,u1,w1,o)=>g.quad(at(i-1,u0,w0),at(i,u0,w0),at(i,u1,w1),at(i-1,u1,w1),o,[[a,0],[b,0],[b,Math.hypot(u1-u0,w1-w0)],[a,Math.hypot(u1-u0,w1-w0)]]),H=y(0);
   q(5.4,Y-1,5.4,H+.9,{m:T.brick,ao:.85});q(5.4,H+.9,4.9,H+.9,{m:T.stone});q(4.9,H+.9,4.9,H,{m:T.brick});q(4.9,H,-4.9,H,{m:T.cobble,ao:.55});q(-4.9,H,-4.9,H+.9,{m:T.brick});q(-4.9,H+.9,-5.4,H+.9,{m:T.stone});q(-5.4,H+.9,-5.4,Y-1,{m:T.brick,ao:.85});for(const u of[-3,-1.56,1.56,3])q(u+.07,H+.18,u-.07,H+.18,{m:T.steel});}
  const pos=s=>{s=clamp(s,0,L[L.length-1]);let i=1;while(i<L.length-1&&L[i]<s)i++;const t=(s-L[i-1])/(L[i]-L[i-1]),d=V.norm([R[i][0]-R[i-1][0],0,R[i][1]-R[i-1][1]]);return{p:[mix(R[i-1][0],R[i][0],t),y(s)+.2,mix(R[i-1][1],R[i][1],t)],d};};return{len:L[L.length-1],pos};});
 // light houses at the ends of the moles
 for(const m of LAND.MOLES){const e=m[2];cell(e[0],e[1]).add(K.at(K.lathe([[5,-3],[5,2],[3.4,2.2],[2.5,17],[3.3,17.4],[3.3,18],[1.9,18.1],[1.9,21],[2.3,21.2],[1.2,23],[0,24.5]].map((p,i)=>[...p,i>7?T.verdigris:T.stone]),{seg:16,hard:25}),tr(e[0],Y,e[1])));}
 // the garden's hill: grass, a road that winds up to the palm house, a terrace of stone round it
 if(!L2.GARDEN.hill){/* 37h builds the terraces there */const G=L2.GARDEN,mx0=L2.PLACE.north.by[0]-178,mz0=L2.PLACE.north.by[1]-1965,g=new K.Geo(),q=8,H=(x,z)=>L2.ground(x,z),N=(x,z)=>V.norm([H(x-3,z)-H(x+3,z),6,H(x,z-3)-H(x,z+3)]),loc=(x,z)=>{const u=x-G.o[0],v=z-G.o[1];return[u*G.d[0]+v*G.d[1],u*G.r[0]+v*G.r[1]];};
  for(let x=mx0-184;x<mx0+184;x+=q)for(let z=mz0-208;z<mz0+208;z+=q){const C4=[[x,z+q],[x+q,z+q],[x+q,z],[x,z]];if(!C4.some(p=>H(...p)>Y+.05))continue;const k=C4.map(([a,b])=>{const n=N(a,b);return g.p([a,H(a,b)-(H(a,b)<=Y+.05?.6:0),b],n,a*.5,-b*.5,{m:L2.M.leaf,ao:.75+.12*noise1(a*.05+b*.031),seed:.5+.4*sin(a*.02)*cos(b*.017)});});g.tri(k[0],k[1],k[2]);g.tri(k[0],k[2],k[3]);}
  const e=(l,u,w)=>G.at(l,u,w),slab=(l0,u0,l1,u1,w,o)=>g.quad(e(l0,u0,w),e(l1,u0,w),e(l1,u1,w),e(l0,u1,w),o,[[l0,u0],[l1,u0],[l1,u1],[l0,u1]]),slabR=(l0,u0,l1,u1,w,o)=>g.quad(e(l0,u1,w),e(l1,u1,w),e(l1,u0,w),e(l0,u0,w),o,[[l0,u1],[l1,u1],[l1,u0],[l0,u0]]),F_=G.floor-.35;
  {const o={m:T.stone,pl:[1.5,1.5],ao:.85},n0=V.cross(V.sub(e(1,0,0),e(0,0,0)),V.sub(e(0,1,0),e(0,0,0)))[1]>0?slab:slabR;n0(-22,-33,G.len+22,33,F_,o);}
  for(const[a,b]of[[[-22,-33],[G.len+22,-33]],[[G.len+22,-33],[G.len+22,33]],[[G.len+22,33],[-22,33]],[[-22,33],[-22,-33]]]){const p=e(a[0],a[1],0),r=e(b[0],b[1],0);g.add(K.bar([p[0],F_-2.4,p[2]],[r[0],F_-2.4,r[2]],.8,5.6,{m:T.stone,bevel:0,pl:[1.4,.7]}));}
  // the road: round the hill, always climbing
  const ray=(a,y)=>{let lo=.38,hi=1.16;for(let i=0;i<24;i++){const m=(lo+hi)/2,h=H(mx0+cos(a)*150*m,mz0+sin(a)*170*m);if(h>y)lo=m;else hi=m;}return[mx0+cos(a)*150*lo,mz0+sin(a)*170*lo];},RD=[];for(let i=0;i<=190;i++){const t=i/190,y=mix(Y+1,G.floor-5,t),a=2.2+t*TAU*1.9,p=ray(a,y);RD.push([p[0],y+.4,p[1]]);}
  LAND.road=RD;for(let i=1;i<RD.length;i++){const a=RD[i-1],b=RD[i],n=p=>V.norm([(p[0]-mx0)/150,0,(p[2]-mz0)/170]),na=n(a),nb=n(b),P2=(p,m,o,w)=>[p[0]+m[0]*o,p[1]+w,p[2]+m[2]*o],l=V.len(V.sub(b,a)),qd=(o0,w0,o1,w1,o)=>{const L=[P2(a,na,o0,w0),P2(b,nb,o0,w0),P2(b,nb,o1,w1),P2(a,na,o1,w1)],f=V.cross(V.sub(L[1],L[0]),V.sub(L[3],L[0])),out=o.up?f[1]:V.dot(f,na);g.quad(...(out>0?L:[L[1],L[0],L[3],L[2]]),o,[[0,w0+o0],[l,w0+o0],[l,w1+o1],[0,w1+o1]]);};
   qd(3.4,0,-3.6,0,{m:T.cobble,up:1,ao:.95});qd(3.4,-7,3.4,.9,{m:T.stone,pl:[1.4,.7],ao:.85});qd(3.4,.9,2.9,.9,{m:T.stone,up:1});}
  k_hill=L2.mesh(g);
  // hedges and rows of flowers along the slope
  for(let y=16,j=0;y<G.floor-8;y+=6.5,j++){const N=170;for(let i=0;i<N;i++){const a=i/N*TAU,p=ray(a,y),q=ray(a+TAU/N,y),l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(noise1(a*3.1+j*.9)<.42||l<1.5||l>14)continue;const x=(p[0]+q[0])/2,z=(p[1]+q[1])/2;if(RD.some(e=>Math.hypot(e[0]-x,e[2]-z)<5.5&&abs(e[1]-y)<7)||L2.free([x,y+1,z]).d<10)continue;
   const c=noise1(a*4.7+j*2.3+20),k=c<.45?0:1+floor(hash1(j*7.7+floor(a*4))*3.999);rows[k].push({m:M.mul(tr(x,y+.1,z),M.mul(M.ry(Math.atan2(-(q[1]-p[1]),q[0]-p[0])),M.sc(l*.62,k?1.1:1.9,k?1.8:1.6))),seed:hash1(i+j*31)});}}
  const R=rng(909);for(let i=0;i<2600;i++){const a=R()*TAU,m=.36+.8*Math.sqrt(R()),x=mx0+cos(a)*150*m,z=mz0+sin(a)*170*m,y=H(x,z),[l,u]=loc(x,z);if(y<Y+1||abs(u)<42&&l>-60&&l<G.len+60)continue;if(noise1(x*.021+7)+noise1(z*.024+3)<.28+.38*R())continue;if(RD.some(p=>Math.hypot(p[0]-x,p[2]-z)<7.5&&abs(p[1]-y)<12))continue;if(L2.free([x,y+7,z]).d<17)continue;P.trees.push([x,y-.5,z,.7+.8*R(),R()]);}}
 // tree: three crowns on a stem
 const tree=new K.Geo();tree.add(K.lathe([[.32,0],[.2,3.4]],{m:T.wood,seg:7}));for(const[x,y,z,r]of[[0,6,0,2.9],[1.3,4.7,.7,2],[-1.2,4.9,-.8,2.1]])tree.add(K.at(K.ball(r,{m:L2.M.leaf,seg:9}),M.mul(tr(x,y,z),M.sc(1,.86,1))));
 const bush=new K.Geo();bush.add(K.at(K.ball(1,{m:L2.M.leaf,seg:8}),M.sc(1,1,1)));
 // boats: little steamers and sailing boats in the sea harbour and before the coast
 const hull=(g,L,w,m)=>{const N=8,P=t=>w*Math.pow(1-Math.pow(abs(t),2.6),.7)*(t<0?1:.9);for(const e of[-1,1])for(let i=0;i<N;i++){const a=-1+2*i/N,b=-1+2*(i+1)/N,A=[e*P(a),1.5+.5*a*a,-a*L],B=[e*P(b),1.5+.5*b*b,-b*L],a0=[e*P(a)*.6,-.5,-a*L*.93],b0=[e*P(b)*.6,-.5,-b*L*.93];e>0?g.quad(a0,b0,B,A,{m}):g.quad(b0,a0,A,B,{m});}
  for(let i=0;i<N;i++){const a=-1+2*i/N,b=-1+2*(i+1)/N;g.quad([-P(a),1.3+.5*a*a,-a*L],[P(a),1.3+.5*a*a,-a*L],[P(b),1.3+.5*b*b,-b*L],[-P(b),1.3+.5*b*b,-b*L],{m:T.wood,pl:[.3,0]});}};
 const box0=(g,w,hh,d,x,y,z,m)=>g.add(K.at(K.box(w,hh,d,{m,bevel:0}),tr(x,y,z)));
 const st0=new K.Geo();hull(st0,13,3.2,T.iron);box0(st0,3.6,2.6,9,0,2.7,1.5,T.plaster);box0(st0,2.6,2.0,3,0,5,-1,T.wood);box0(st0,4.1,.2,9.6,0,4.05,1.5,T.copper);st0.add(K.at(K.lathe([[.8,0],[.7,5],[.95,5.2],[.95,5.7],[0,5.7]],{m:T.copper,seg:12}),tr(0,4,3.2)));st0.add(K.bar([0,1.5,-8],[0,10,-8],.2,.2,{m:T.wood,bevel:0}));
 const sl0=new K.Geo();hull(sl0,8,2.2,T.wood);sl0.add(K.bar([0,1,-1],[0,16,-1],.24,.24,{m:T.wood,bevel:0}));for(const e of[-1,1]){const q=(a,b,c)=>e>0?sl0.quad(a,b,c,c,{m:T.linen}):sl0.quad(b,a,c,c,{m:T.linen});q([.05*e,2.6,-.8],[.05*e+.9,2.8,6.8],[.05*e,15.2,-.9]);q([.05*e+.5,2.2,-1.6],[.05*e,2.2,-7.6],[.05*e,14,-1.3]);}
 const boats=[];{const R=rng(31337);for(let i=0;i<900&&boats.length<64;i++){const x=-2300+R()*1500,z=-3100+R()*3300,a=R()*TAU,v=1.2+2*R(),f=LAND.f(x,z);if(f>-26||(R()<.5&&(abs(z+1840)>420||x<-1200)))continue;const e=[x+sin(a)*-v*125,z-cos(a)*v*125],m=[(x+e[0])/2,(z+e[1])/2];if(LAND.f(...e)>-26||LAND.f(...m)>-26||boats.some(b=>Math.hypot(b.x-x,b.z-z)<60))continue;boats.push({x,z,a,v,s:R()<.45?0:1,k:R()});}}
 // engine and carriage of the trains
 const wag=new K.Geo(),box=(g,w,hh,d,x,y,z,m)=>g.add(K.at(K.box(w,hh,d,{m,bevel:0}),tr(x,y,z)));box(wag,2.9,2.3,15.5,0,2.35,0,T.brick);box(wag,3.0,.9,14.8,0,2.75,0,T.glass);box(wag,3.1,.35,15.9,0,3.7,0,T.copper);box(wag,2.3,.7,14,0,.75,0,T.iron);
 const loc=new K.Geo();loc.add(K.at(K.lathe([[0,-5],[1.15,-5],[1.15,4],[1.0,4.4],[0,4.5]],{m:T.iron,seg:16}),M.mul(tr(0,2.4,-1.5),M.rx(-PI/2))));box(loc,2.9,3.2,3,0,2.5,4.6,T.verdigris);box(loc,3.2,.3,3.8,0,4.2,4.6,T.copper);box(loc,2.5,.9,12.5,0,.8,0,T.iron);loc.add(K.at(K.lathe([[.42,0],[.36,1.3],[.6,1.7],[.55,1.8]],{m:T.copper,seg:12}),tr(0,3.4,-4.6)));loc.add(K.at(K.lathe([[.6,0],[.6,.5],[0,1]],{m:T.brass,seg:12}),tr(0,3.5,-.6)));
 return{land:[...(k_hill?[k_hill]:[]),...[...cells.values()].map(g=>L2.mesh(g))],tree:L2.mesh(tree),trees:K.instances(P.trees.map(([x,y,z,s,r])=>({m:M.mul(tr(x,y,z),M.mul(M.ry(r*TAU),M.sc(s,s,s))),seed:r,tint:(r-.5)*.4})),{cell:160}),rows:rows.map(l=>K.instances(l,{cell:200})),nr:rows.map(l=>l.length),bush:L2.mesh(bush),st0:L2.mesh(st0),sl0:L2.mesh(sl0),boats,wag:L2.mesh(wag),loc:L2.mesh(loc),lines};},
 // trains: [line, side of the track, speed m/s, where it is at picture 1700 (metres), carriages]
 T:[[0,1,17,-150,8],[0,-1,-15,3600,7],[1,1,13,-500,6],[1,-1,-12,2100,9],[0,1,17,-2100,9]],
 frame(n,c){const k=c.kit;for(const g of k.land)c.solid(g);c.inst(k.tree,k.trees);
  const col=[null,[.62,.09,.10],[.75,.42,.05],[.42,.20,.62],[.80,.62,.60]];k.rows.forEach((r,i)=>k.nr[i]&&c.inst(k.bush,r,i?{tint:col[i]}:{}));
  if(n>3500){const A=[[],[]],at=(b,n)=>{const d=b.v*(n-4650)/30+b.v*62;return M.mul(M.tr(b.x-sin(b.a)*d,.12*sin(n*.03+b.k*9),b.z-cos(b.a)*d),M.mul(M.ry(b.a),M.mul(M.rz(.035*sin(n*.021+b.k*40)+(b.s?.09:0)),M.sc(1.6,1.6,1.6))));};for(const b of k.boats){const m=at(b,n);A[b.s].push({m,pm:at(b,n-.5),k:[b.k,0,0,0]});if(!b.s&&V.len(V.sub([m[12],0,m[14]],c.eye))<1700)c.plume({p:M.pt(m,[0,9.8,3.2]),dir:[0,1,0],v:2,tau:.7,r0:.5,r1:4.5,life:7,rate:1.2,rise:1.2,dens:.45,col:[.5,.49,.5],seed:7000+b.k*900});}
   if(A[0].length)c.inst(k.st0,A[0]);if(A[1].length)c.inst(k.sl0,A[1],{two:1});}
  const W=[],Wp=[];this.T.forEach(([li,sd,v,s0,N],ti)=>{const l=k.lines[li],dir=Math.sign(v),m=(s,back)=>{const q=l.pos(s),d=V.mul(q.d,dir);return M.mul(M.tr(q.p[0]-q.d[2]*2.28*sd,q.p[1],q.p[2]+q.d[0]*2.28*sd),M.ry(Math.atan2(-d[0],-d[2])));},S=t=>s0+v*(t-1700)/30;
   for(let i=0;i<=N;i++){const o=i?-(15.2+(i-1)*17)*dir:0,s=S(n)+o,sp=S(n-.5)+o;if(s<12||s>l.len-12)continue;if(!i){c.solid(k.loc,m(s),m(sp));const q=M.pt(m(s),[0,5.3,-4.6]);c.plume({p:q,dir:[0,1,0],v:4,tau:.7,r0:.5,r1:5.5,life:6,rate:2.2,rise:2,dens:.55,col:[.95,.95,.96],seed:4000+ti*97});}else W.push({m:m(s),pm:m(sp),k:[.1*ti,0,0,0]});}});
  if(W.length)c.inst(k.wag,W);}});
// houses and great things of L2.CITY.parts in a plain form (walls, windows, roofs, chimneys), until 31b_city.js draws the parts itself; it then sets L2.CITY.draws=1
L2.add({id:'S7 city plain',from:LAND.from,to:LAND.to,init(K){if(L2.CITY.draws)return null;const T=K.M,P=LAND.plan(),tr=M.tr,WM=[T.brick,T.brick,T.plaster,T.brick,T.stone,T.brick,T.plaster,T.brick],RM=[T.slate,T.slate,T.slate,T.verdigris,T.slate,T.tile,T.slate,T.copper];
 const B=WM.map((m,v)=>{const g=new K.Geo(),R=rng(61+v*17),w=11.4+1.6*R(),d=11.4+1.6*R(),h=[12.5,15.5,13,18.5,15.5,12.5,16,19][v],e=.35,k=.62+.3*R(),H=d/2*k,o={m,seed:.1*v};
  const side=(l,q)=>{const p=(x,y,z)=>M.pt(q,[x,y,z]),r=(x0,x1,y0,y1,z,o,uv)=>g.quad(p(x0,y0,z),p(x1,y0,z),p(x1,y1,z),p(x0,y1,z),o,uv||[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]);r(-l/2,l/2,-5,h,0,o);r(-l/2-.1,l/2+.1,h-.5,h-.1,.22,{m:T.stone});r(-l/2,l/2,3.3,3.6,.1,{m:T.stone});const N=4,F=Math.round((h-1)/3);for(let f=0;f<F;f++)for(let i=0;i<N;i++){const x=-l/2+l*(i+.5)/N,y=h-3*(f+1)+.6,lit=R()<.3,s=R();r(x-.72,x+.72,y-.14,y+1.95,.05,{m:T.stone,seed:s});r(x-.55,x+.55,y,y+1.8,.1,{m:lit?T.glasslit:T.glass,seed:s,pl:[1.1,1.8]},[[0,0],[1.1,0],[1.1,1.8],[0,1.8]]);}};
  side(w,tr(0,0,d/2));side(w,M.mul(tr(0,0,-d/2),M.ry(PI)));side(d,M.mul(tr(w/2,0,0),M.ry(PI/2)));side(d,M.mul(tr(-w/2,0,0),M.ry(-PI/2)));
  const a=w/2+e,b=d/2+e,y=h-e*k,ro={m:RM[v],seed:.13*v},L=Math.hypot(b,h+H-y),uv=[[-a,0],[a,0],[a,L],[-a,L]];
  if(v%3===2){const c=w*.18;g.quad([-a,y,b],[a,y,b],[c,h+H,0],[-c,h+H,0],ro,uv);g.quad([a,y,-b],[-a,y,-b],[-c,h+H,0],[c,h+H,0],ro,uv);g.quad([a,y,b],[a,y,-b],[c,h+H,0],[c,h+H,0],ro,uv);g.quad([-a,y,-b],[-a,y,b],[-c,h+H,0],[-c,h+H,0],ro,uv);}
  else{g.quad([-a,y,b],[a,y,b],[a,h+H,0],[-a,h+H,0],ro,uv);g.quad([a,y,-b],[-a,y,-b],[-a,h+H,0],[a,h+H,0],ro,uv);g.face([[w/2,h,d/2],[w/2,h,-d/2],[w/2,h+H,0]],o,[0,0,-1]);g.face([[-w/2,h,-d/2],[-w/2,h,d/2],[-w/2,h+H,0]],o,[0,0,1]);
   for(const x of[-w*.22,w*.2]){const z=d*.27,yy=h+H*(1-z/(d/2));g.add(K.at(K.box(1.6,1.9,2.6,{m,bevel:0}),tr(x,yy+.55,z)));g.quad([x-.5,yy-.1,z+1.33],[x+.5,yy-.1,z+1.33],[x+.5,yy+1.2,z+1.33],[x-.5,yy+1.2,z+1.33],{m:T.glass,pl:[1,1.3]},[[0,0],[1,0],[1,1.3],[0,1.3]]);g.add(K.at(K.box(1.9,.18,3,{m:RM[v],bevel:0}),tr(x,yy+1.55,z)));}}
  for(const[x,z,cw,cd]of[[-w*.34,-1,.8,2],[w*.3,1.2,1.7,.8]]){const t=3.2,yy=h+H*(1-abs(z)/(d/2))-.8;g.add(K.at(K.box(cw,t,cd,{m:T.brick,bevel:0}),tr(x,yy+t/2,z)));g.add(K.at(K.box(cw+.25,.25,cd+.25,{m:T.stone,bevel:0}),tr(x,yy+t-.2,z)));for(const u of[-.3,.3])g.add(K.at(K.lathe([[.15,0],[.12,.7],[0,.7]],{m:T.tile,seg:6}),tr(x+(cw>cd?u*cw:0),yy+t,z+(cw>cd?0:u*cd))));}
  return g;});
 const lt=(p,seg,o)=>K.lathe(p,{seg,hard:25,...o}),ring=(g,N,r,y,w,h)=>{for(let i=0;i<N;i++)g.add(K.at(K.window(w,h,{style:'arched',lit:i%3===0,seed:i,head:false,sill:false}),M.mul(M.ry((i+.5)*TAU/N),tr(0,y,r))));};
 const tow=new K.Geo();tow.add(lt([[4.2,-5],[4.2,30],[4.8,30.4],[4.8,31.2],[3.8,31.5],[3.8,36],[4.6,36.4],[4.6,37],[3.9,37.2],[3.2,41],[1.5,45],[.5,47],[.3,52],[0,55]].map((p,i)=>[...p,i>8?T.verdigris:T.stone]),16,{pl:[1.1,.6]}));ring(tow,8,3.9,32.2,1.3,3);for(const y of[4,10,16,22])ring(tow,4,4.25,y,.9,2);
 const dome=new K.Geo(),DP=[[13,-5],[13,12],[13.8,12.3],[13.8,13.2],[12,13.4]];for(let i=0;i<=10;i++){const a=i/10*PI/2;DP.push([12*cos(a)+.01,14+12*sin(a)]);}dome.add(lt(DP.map((p,i)=>[...p,i<4?T.stone:T.verdigris]),28,{pl:[1.6,1.2]}));dome.add(K.at(lt([[2.2,0],[2.2,3.4],[2.6,3.6],[1.6,5],[.2,6],[.15,9],[0,9.2]],12,{m:T.copper}),tr(0,25.8,0)));ring(dome,20,13.1,4,1.7,5.5);
 const gas=new K.Geo(),r=15,h=24;gas.add(lt([[r-1.2,-5],[r-1.2,15],[r-1.5,15.3],[r*.5,17.3],[0,18]],32,{m:T.iron,pl:[2.4,1.6]}));for(let i=0;i<14;i++){const p=(a,y)=>[r*cos(a),y,r*sin(a)],a=i*TAU/14,b=a+TAU/14;gas.add(K.bar(p(a,-5),p(a,h),.5,.5,{m:T.iron,bevel:0}));for(const y of[8,16,h])gas.add(K.bar(p(a,y),p(b,y),.3,.45,{m:T.iron,bevel:0}));}
 const stack=new K.Geo();stack.add(lt([[3.1,-5],[3.1,1.5],[2.6,1.8],[1.75,42],[2.25,42.6],[2.3,44.2],[1.9,44.6],[1.9,46],[1.2,46],[1.2,44]].map((p,i)=>[...p,i>3?T.stone:T.brick]),18,{}));
 const L=B.map(()=>[]),G=[tow,dome,gas,stack],GL=G.map(()=>[]);for(const p of L2.CITY.parts){const q=p.make();for(const[x,y,z,a,s,k]of q.houses)L[k].push({m:M.mul(tr(x,y,z),M.mul(M.ry(a),M.sc(s,s,s))),seed:hash1(x*.31+z),tint:(hash1(z*.7+x)-.5)*.5});for(const[x,y,z,a,s,k]of q.big)GL[k].push({m:M.mul(tr(x,y,z),M.mul(M.ry(a),M.sc(s,s,s))),seed:hash1(x)});}
 return{B:B.map(g=>L2.mesh(g)),S:L.map(l=>K.instances(l,{cell:150})),G:G.map(g=>L2.mesh(g)),GS:GL.map(l=>K.instances(l,{cell:500})),smoke:P.smoke};},
 frame(n,c){const k=c.kit;if(!k)return;k.B.forEach((b,i)=>c.inst(b,k.S[i]));k.G.forEach((b,i)=>k.GS[i].cells.length&&c.inst(b,k.GS[i]));
  k.smoke.forEach((s,i)=>{const d=V.len(V.sub(s,c.eye)),big=s[3]>1,f=1-sstep(big?1500:300,big?2000:420,d);if(f<=0)return;big?c.plume({p:s.slice(0,3),dir:[0,1,0],v:3,tau:.8,r0:1.5,r1:12,life:11,rate:1.1,rise:1.8,dens:.55*f,col:[.62,.61,.64],seed:i*13+5}):c.plume({p:s.slice(0,3),dir:[0,1,0],v:1,tau:.6,r0:.25,r1:2.6,life:6,rate:1.1,rise:1,dens:.3*f,col:[.7,.7,.73],seed:i*13+5});});}});
