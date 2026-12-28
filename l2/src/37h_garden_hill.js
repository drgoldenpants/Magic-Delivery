// ---------- level 2, S7, the glass garden 8: the hill, nine terraces of stone arches with lawns, flower beds, trees and hanging green ----------
// Outline of terrace k: |(l-80)/a|^3 + |u/b|^3 = 1. Every wall is 15 m high; its foot stands on the next terrace
const HILL=(()=>{const o={n:9,H:15,top:138.98},K=KIT,T=K.M,P=PALM,Q=PALMV,tr=M.tr,W=(...m)=>m.reduce((a,b)=>M.mul(a,b)),S={m:T.stone,pl:[1.7,.62]},E=3;
 o.a=k=>92+11.6*k;o.b=k=>42+12.6*k;o.y=k=>o.top-15*k;
 o.at=(k,t)=>{const c=cos(t),s=sin(t),a=o.a(k),b=o.b(k),r=Math.pow(Math.pow(abs(c)/a,E)+Math.pow(abs(s)/b,E),-1/E);return[80+c*r,s*r];};// l, u
 // points in even steps along the outline; q: [l, u, direction outwards (l, u)]
 o.ring=(k,n)=>{const m=1440,L=[0],A=[];for(let i=0;i<=m;i++){A.push(o.at(k,i/m*TAU));if(i)L.push(L[i-1]+Math.hypot(A[i][0]-A[i-1][0],A[i][1]-A[i-1][1]));}const R=[];let j=1;for(let i=0;i<n;i++){const s=L[m]*i/n;while(L[j]<s)j++;const f=(s-L[j-1])/(L[j]-L[j-1]),p=[mix(A[j-1][0],A[j][0],f),mix(A[j-1][1],A[j][1],f)],d=[A[j][0]-A[j-1][0],A[j][1]-A[j-1][1]],e=Math.hypot(...d);R.push([...p,d[1]/e,-d[0]/e]);}R.len=L[m];return R;};
 o.count=k=>Math.round(o.ring(k,4).len/9.4/2)*2;
 // the tops: lawn, kind 8, with the share of the way across (0 at the wall behind, 1 at the edge) and the length along the ring
 o.lawn=()=>{const g=new Q.Veg();for(let k=0;k<o.n;k++){const n=180,O=o.ring(k,n),I=k?o.ring(k-1,n):null,y=o.y(k),b=g.n;for(let i=0;i<=n;i++){const p=O[i%n],q=I?I[i%n]:null,s=O.len*i/n;if(q)g.p([q[1],y,-q[0]],[0,1,0],s,0,8,0,.45,k/9);else g.p([p[1]*.56,y-.02,-(80+(p[0]-80)*.84)],[0,1,0],s,.0,8,0,.7,k/9);if(q){g.p([mix(q[1],p[1],.25),y,-mix(q[0],p[0],.25)],[0,1,0],s,.25,8,0,1,k/9);}else g.p([p[1]*.8,y,-(80+(p[0]-80)*.93)],[0,1,0],s,.5,8,0,1,k/9);g.p([p[1],y,-p[0]],[0,1,0],s,1,8,0,1,k/9);}
   for(let i=0;i<n;i++)for(let j=0;j<2;j++){const a=b+i*3+j,c=a+3;g.i.push(a,a+1,c+1,a,c+1,c);}}return g;};
 // one field of the wall, 9.4 m wide: x along the wall, z outwards, y from the foot; an arch with a deep niche, pillar, cornice, balusters, vase
 o.field=()=>{const g=new K.Geo(),w=9.4,h=15,r=2.9,sp=8.2,dz=-1.7,n=14,at=(q,...m)=>g.add(q,W(...m));const f=(a,b,c,d,u,m=T.stone,s=.3)=>g.quad(a,b,c,d,{m,pl:[1.7,.62],seed:s},u);
  for(const s of[-1,1]){const x0=s<0?-w/2:r,x1=s<0?-r:w/2;f([x0,0,0],[x1,0,0],[x1,sp,0],[x0,sp,0],[[x0,0],[x1,0],[x1,sp],[x0,sp]]);f([x0,sp,0],[x1,sp,0],[x1,13.6,0],[x0,13.6,0],[[x0,sp],[x1,sp],[x1,13.6],[x0,13.6]]);const x=s*r;s<0?f([x,0,0],[x,0,dz],[x,sp,dz],[x,sp,0],[[0,0],[1.7,0],[1.7,sp],[0,sp]]):f([x,0,dz],[x,0,0],[x,sp,0],[x,sp,dz],[[0,0],[1.7,0],[1.7,sp],[0,sp]]);}
  for(let i=0;i<n;i++){const a=PI-PI*i/n,b=PI-PI*(i+1)/n,A=[cos(a)*r,sp+sin(a)*r],B=[cos(b)*r,sp+sin(b)*r];f([A[0],A[1],0],[B[0],B[1],0],[B[0],13.6,0],[A[0],13.6,0],[[A[0],A[1]],[B[0],B[1]],[B[0],13.6],[A[0],13.6]]);f([A[0],A[1],dz],[B[0],B[1],dz],[B[0],B[1],0],[A[0],A[1],0],[[r*a,0],[r*b,0],[r*b,1.7],[r*a,1.7]]);
   const ro=r+.62;f([A[0],A[1],.14],[B[0],B[1],.14],[cos(b)*ro,sp+sin(b)*ro,.14],[cos(a)*ro,sp+sin(a)*ro,.14],[[0,0],[.6,0],[.6,.6],[0,.6]],T.stone,.7+.1*(i%2));f([cos(a)*ro,sp+sin(a)*ro,.14],[cos(b)*ro,sp+sin(b)*ro,.14],[cos(b)*ro,sp+sin(b)*ro,0],[cos(a)*ro,sp+sin(a)*ro,0]);}
  f([-r,0,dz],[r,0,dz],[r,sp+r,dz],[-r,sp+r,dz],[[-r,0],[r,0],[r,sp+r],[-r,sp+r]],T.brick,.5);
  at(K.box(.95,13.6,.62,{...S,bevel:.04}),tr(-w/2,6.8,.16));at(K.box(1.35,.5,.95,{...S,bevel:.05}),tr(-w/2,.25,.2));at(K.box(1.3,.45,.95,{...S,bevel:.05}),tr(-w/2,13.3,.2));
  at(K.box(w,.42,1.0,{...S,bevel:.05}),tr(0,13.8,.12));at(K.box(w,.24,.62,{...S,bevel:.03}),tr(0,14.12,.12));at(K.box(w,.17,.46,{...S,bevel:.03}),tr(0,15.12,.12));at(K.box(.8,1.05,.72,{...S,bevel:.04}),tr(-w/2,14.72,.12));
  for(let i=1;i<14;i++)at(K.lathe([[.10,0],[.06,.10],[.13,.34],[.06,.70],[.10,.80]],{m:T.stone,seg:6,hard:80}),tr(-w/2+w*i/14,14.24,.12));
  at(K.lathe([[0,0],[.26,0],[.12,.16],[.12,.26],[.40,.55],[.46,.86],[.40,.90],[.30,.84],[0,.80]],{m:T.stone,seg:14}),tr(-w/2,15.24,.12));return g;};
 o.fields=()=>{const L=[];for(let k=0;k<o.n;k++){const n=o.count(k),R=o.ring(k,n),w=R.len/n,y=o.y(k)-15;R.forEach((q,i)=>{const p=R[(i+1)%n],l=(q[0]+p[0])/2,u=(q[1]+p[1])/2,dl=p[0]-q[0],du=p[1]-q[1],e=Math.hypot(dl,du),x=[du/e,0,-dl/e],z=V.cross(x,[0,1,0]),out=z[0]*(u)+z[2]*(-(l-80));const Z=out<0?V.mul(z,-1):z,X=V.cross([0,1,0],Z);
   L.push({m:M.mul(P.B,M.mul(M.basis(X,[0,1,0],Z,[u,y,-l]),M.sc(e/9.4*1.004,1,1))),l:M.basis(X,[0,1,0],Z,[u,y,-l]),k,i,at:[l,u],w:e});});}return L;};
 // trees: a round crown of leaves on a trunk; a cypress; a ball of box
 const dir=(a,e)=>[cos(a)*cos(e),sin(e),sin(a)*cos(e)];
 o.tree=(seed,H,r,n,kind=0,c0=.2)=>{const R=rng(seed),g=new Q.Veg(),B=[];if(kind===1){for(let i=0;i<n;i++){const u=Math.pow(R(),.8),a=R()*TAU,q=r*(1-.92*u)*(.25+.75*Math.pow(min(1,u*6),.5))*(.86+.2*R());B.push([cos(a)*q,.35+H*u,sin(a)*q,a,.95+.3*R(),.75-.35*u]);}}
  else{g.stem([[0,0,0],[.1,H*.3,.05],[0,H*.62,0]],u=>.22*(1-.4*u)*r/2.4,{seg:7,c:.4,ao:.7});const C=Array.from({length:6},(_,i)=>i?[r*.55*cos(i*1.26+R()),H*.66+r*(.1+.45*(R()-.3)),r*.55*sin(i*1.26+R()),r*(.55+.2*R())]:[0,H*.72,0,r*.8]);for(let i=0;i<n;i++){const q=C[i%6],d=dir(R()*TAU,Math.asin(2*R()-1)),z=.72+.34*R();B.push([q[0]+d[0]*q[3]*z,q[1]+d[1]*q[3]*z*.85,q[2]+d[2]*q[3]*z,Math.atan2(d[2],d[0]),d[1]*1.1,.35+.45*clamp(d[1]*.5+.5)+.2*z]);}}
  for(const b of B){const s=r*(kind===1?.36:.27)*(.8+.5*R());g.blade([b[0],b[1],b[2]],dir(b[3]+(R()-.5)*1.4,b[4]+(R()-.5)*.8),[0,1,0],s*1.35,v=>s*.52*Math.pow(sin(PI*clamp(Math.pow(v,.7)*.92+.05)),.7),{seg:2,droop:.7,fold:.3,k:0,s0:.2,s1:.5,a0:clamp(b[5]*.7,.2,1),a1:clamp(b[5]+.1,.3,1),c:c0+.4*R()});}return g;};
 // green that hangs over a wall: from the top (y = 0) down
 o.drape=(seed,L,fl)=>{const R=rng(seed),g=new Q.Veg();for(let i=0;i<150;i++){const x=(R()-.5)*4.4,d=L*(1-Math.pow(abs(x)/2.3,2))*(.5+.6*noise1(x*2.1+seed*7)),y=-Math.pow(R(),1.3)*max(.3,d),b=fl>=0&&R()<.30;g.blade([x,y+.12,.30+.18*R()],dir(PI/2+(R()-.5)*1.8,.3-1.2*R()),[0,1,0],.34+.24*R(),v=>.15*Math.pow(sin(PI*clamp(Math.pow(v,.7)*.92+.05)),.7),{seg:2,droop:1.1,fold:.25,k:b?4:2,s0:.1,s1:.6,a0:.55,a1:1,c:b?fl:.15+.6*R()});}return g;};
 o.plants=()=>{const R=rng(919),F=o.fields(),T_={t0:[],t1:[],t2:[],cy:[],bx:[],d0:[],d1:[],d2:[]},kk=(s=.05)=>[R(),R(),R()<.2?R()*.8:0,s],ax=q=>abs(q.at[1])<27&&(q.at[0]<80||q.at[0]>80);
  for(const q of F){const y=o.y(q.k),z=(x,d)=>M.pt(q.l,[x,15,d]);
   if(!ax(q)&&q.k<8){const y2=[0,0,0];const put=(k,x,d,s,sw)=>{const p=M.pt(q.l,[x,0,d]);(T_[k+(q.k?'_':'')]||=[]).push({m:M.mul(tr(p[0],p[1]-.05,p[2]),M.mul(M.ry(R()*TAU),M.sc(s,s*(.9+.25*R()),s))),k:kk(sw)});};
    if((q.i+q.k)%2)put('cy',-4.7,2.6,.9+.3*R(),.10);else put('bx',-4.7,2.3,.9+.4*R(),.02);if(R()<.42)put('t'+floor(R()*3),(R()-.5)*3,4.4+2.5*R(),.72+.4*R(),.09);if(R()<.7)put('bx',(R()-.5)*7,5+4*R(),.6+.4*R(),.02);}
   if(R()<.62){const p=M.pt(q.l,[(R()-.5)*3,15.0,.18]);(T_['d'+floor(R()*3)+'_']||=[]).push({m:M.mul(M.mul(tr(...p),[...q.l.slice(0,12),0,0,0,1]),M.sc(1,.8+.5*R(),1)),k:kk(.10)});}}
  o.under=new Set();const G={t0:()=>o.tree(1,6.2,2.6,420),t1:()=>o.tree(2,5.2,2.3,380,0,.45),t2:()=>o.tree(3,7,2.4,400,0,.05),cy:()=>o.tree(4,6.6,.95,330,1,.0),bx:()=>o.tree(5,.9,.95,240,0,.1),d0:()=>o.drape(6,3.4,-1),d1:()=>o.drape(7,4.6,.60),d2:()=>o.drape(8,2.8,.25)};
  const B=[];o.tri={};const made={};for(const q in T_){if(!T_[q].length)continue;const w=q.replace('_',''),g=made[w]||=G[w](),b=PALMS_.bed(g,T_[q],{shade:!/^d|bx/.test(q)});o.tri[q]=[g.i.length/3,T_[q].length];if(w!==q)b.forEach(e=>o.under.add(e));B.push(...b);}B.push(...PALMS_.bed(o.lawn(),[{m:M.id(),k:[0,.5,0,0]}],{shade:1}));return B;};
 return o;})();
// From inside the house (and just before and behind it) the edge of the upper terrace hides all that lies lower
HILL.hid=eye=>{const q=PALM.loc(eye);return q[0]>-4&&q[0]<166&&abs(q[1])<30&&q[2]>140&&q[2]<158;};
// The ground for all others: flat land with the terraces on it instead of a round hill, and nothing of the town under the terraces, the aqueducts or the way out
{const G=L2.GARDEN,g0=L2.ground,h0=LAND.hole;G.hill=1;const lu=(x,z)=>{const u=x-G.o[0],v=z-G.o[1];return[u*G.d[0]+v*G.d[1],u*G.r[0]+v*G.r[1]];},ins=(k,l,u,r=0)=>Math.pow(abs(l-80)/(HILL.a(k)+r),3)+Math.pow(abs(u)/(HILL.b(k)+r),3)<1;
 L2.ground=(x,z)=>{const[l,u]=lu(x,z);if(abs(l-80)>215||abs(u)>205)return g0(x,z);for(let k=0;k<HILL.n;k++)if(ins(k,l,u))return HILL.y(k);return min(4,g0(x,z));};
 LAND.hole=(x,z,r=0)=>{const[l,u]=lu(x,z);if(ins(HILL.n-1,l,u,8+r))return true;for(const[a,s,n]of WORKS.aq)if(abs(l-a)<5+r&&u*s>30&&u*s<44+n*12+r)return true;const o=WORKS.out;for(const q of o.u)if(abs(u-q)<5+r&&l>o.l0-10&&l<o.l0+o.n*12+r||Math.hypot(u-q,l-o.end)<16+r)return true;return h0(x,z,r);};}
