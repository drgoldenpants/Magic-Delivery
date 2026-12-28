// ---------- S2, the canal of bridges (pictures 600-1270): the frame of the canal, quays, lamps ----------
// Everything stands along the middle line of the canal in the ground plan (L2.CANAL): s = metres along it, x = metres to the right, y over the water. CANAL.s(n) says where she is
const CANAL=(()=>{const C={W:13,Q:4,YARD:6.4,S:[132,892],PL:{one:337.8,lock:454.5,two:603.4,swing:656}/* metres along: first bridge, lock, tall bridge, swing bridge (11_ground.js) */};
 C.M=()=>({...L2.M,glass:L2.M.glassdark??L2.M.glass??L2.M.water});
 // a lamp of the light things: comes up softly between far and .7 far, so that none switches on
 C.lamp=(c,q,far)=>{const d=V.len(V.sub(q.p,c.eye)),k=1-sstep(far*.70,far,d);if(k>.004)c.lamp({...q,col:V.mul(q.col,k)});};
 // a mesh with plates and planks: P[material] = [along u, along v] in metres (seams and rivets, l2/notes/KIT.md)
 C.mesh=(g,P={})=>{const D={[L2.M.iron]:[1.3,.62],[L2.M.copper]:[1.1,.8],[L2.M.wood]:[.21,0],[L2.M.paint]:[1.5,.75],[L2.M.verdigris]:[.75,1.1],...P},a=g.v,n=a.length/10,v=[];for(let i=0;i<n;i++){const k=i*10,q=D[a[k+8]];v.push(a[k],a[k+1],a[k+2],a[k+3],a[k+4],a[k+5],a[k+6],a[k+7],q?q[0]:0,q?q[1]:0,a[k+8],1,.25,a[k+9]);}return L2.mesh({st:14,v,i:g.i,n});};
 // a line of the ground plan, its corners rounded: p, d, r at s metres along it; m: matrix there (x to the right, y up, -z ahead); sweep: a long body along it
 C.line=of=>{const F=new Map(),L={len:of().len};const pos=s=>{let x=0,z=0,w=0;for(let k=-7;k<=7;k++){const g=1+Math.cos(k/8*PI),q=of(),t=s+k*3.2,e=clamp(t,0,q.len),a=q.at(e);x+=(a.p[0]+a.d[0]*(t-e))*g;z+=(a.p[1]+a.d[1]*(t-e))*g;w+=g;}return[x/w,z/w];};
  L.at=s=>{const K=Math.round(s*100);let q=F.get(K);if(!q){const p=pos(s),a=pos(s-1),b=pos(s+1),l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l];q={p:[p[0],0,p[1]],d:[d[0],0,d[1]],r:[-d[1],0,d[0]]};if(F.size<60000)F.set(K,q);}return q;};
  L.m=(s,x=0,y=0)=>{const q=L.at(s);return M.basis(q.r,[0,1,0],V.mul(q.d,-1),V.add(V.mad(q.p,q.r,x),[0,y,0]));};L.pt=(s,x,y)=>{const q=L.at(s);return[q.p[0]+q.r[0]*x,y,q.p[2]+q.r[2]*x];};return L;};
 // the foundry stands on the left bank from s 740 on, with a corner in the water: l metres in from its gate, u to the side. Nothing of mine goes in there; the ground of the yards lies under its floor (y 4)
 C.hall=(x,z)=>{const a=x-185,b=z+792;return{l:.585*a-.811*b,u:.811*a+.585*b};};C.inHall=(x,z,m=4)=>{const q=C.hall(x,z);return q.l>-m&&q.l<384&&abs(q.u)<45+m;};
 // cuts everything away that lies in the hall: from half a metre before the gate line on, between its side walls
 C.cut=g=>{const S=10,o=L2.geo(),L=v=>{const q=C.hall(v[0],v[2]);return q;},clip=(P,f)=>{const R=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],x=f(a),y=f(b);if(x>=0)R.push(a);if(x*y<0){const t=x/(x-y);R.push(a.map((e,k)=>k<8?mix(e,b[k],t):e));}}return R;},
   put=P=>{if(P.length<3)return;const n=o.v.length/S;for(const v of P)o.v.push(...v);for(let i=1;i+1<P.length;i++)o.i.push(n,n+i,n+i+1);};
  for(let i=0;i<g.i.length;i+=3){const T=[0,1,2].map(k=>{const a=g.i[i+k]*S;return Array.from(g.v.slice(a,a+S));}),q=T.map(L);if(q.every(e=>e.l<-.5)||q.every(e=>e.u>32.5)||q.every(e=>e.u<-32.5)||q.every(e=>e.l>384)){put(T);continue;}
   put(clip(T,v=>-.5-L(v).l));const R=clip(T,v=>L(v).l+.5);if(R.length>2){put(clip(R,v=>L(v).u-32.5));put(clip(R,v=>-32.5-L(v).u));put(clip(clip(clip(R,v=>32.5-L(v).u),v=>L(v).u+32.5),v=>L(v).l-384));}}
  return o;};
 let CL=null;const cl=()=>CL||=C.line(()=>L2.CANAL);C.at=s=>cl().at(s);C.m=(s,x,y)=>cl().m(s,x,y);C.pt=(s,x,y)=>cl().pt(s,x,y);
 // where she is along the canal in picture n
 C.s=n=>{const p=L2.her(n).p;return L2.CANAL.near(p[0],p[2]).s;};
 // places on the banks that stay free: e side (-1 left, 1 right), what: 0 anything that stands on the edge, 1 houses. She comes in from the street on the right, the arm of the swing bridge sweeps over the right bank, she leaves over the left one
 C.clear=(s,e,house)=>e>0?!(s>(house?200:216)&&s<(house?268:276))&&!(s>(house?636:640)&&s<(house?700:694)):house?s<652:s<690;
 // ---- shapes ----
 // a long body with one outline: P = [[x,y],...] seen along the way, from s0 to s1. side 1: seen from the right (the bank on the left), -1: from the left
 C.sweep=(g,P,s0,s1,mat,seed,side=1,ds=3,L=C)=>{const n=max(1,Math.ceil((s1-s0)/ds)),F=[];for(let i=0;i<=n;i++)F.push(L.at(mix(s0,s1,i/n)));let v=0;
  for(let k=0;k+1<P.length;k++){const a=P[k],b=P[k+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1e-6)continue;const nx=(b[1]-a[1])/l*side,ny=-(b[0]-a[0])/l*side,base=g.n;
   for(let i=0;i<=n;i++){const f=F[i],N=[f.r[0]*nx,ny,f.r[2]*nx],s=mix(s0,s1,i/n);for(const[q,h]of[[a,v],[b,v+l]])g.p([f.p[0]+f.r[0]*q[0],q[1],f.p[2]+f.r[2]*q[0]],N,s,h,mat,seed);}
   for(let i=0;i<n;i++){const j=base+2*i;side>0?g.tri(j,j+2,j+3).tri(j,j+3,j+1):g.tri(j,j+3,j+2).tri(j,j+1,j+3);}v+=l;}return g;};
 // a bar from a to b with a rectangular section, w across, h along up
 C.bar=(g,a,b,w,h,mat,seed=.5,up=[0,1,0])=>{const z=V.norm(V.sub(b,a)),x=V.norm(V.cross(abs(V.dot(up,z))>.98?[1,0,0]:up,z)),y=V.cross(z,x);return g.add(L2.geo().box([-w/2,-h/2,0],[w/2,h/2,V.len(V.sub(b,a))],mat,seed),M.basis(x,y,z,a));};
 // rolled girder: web and two flanges
 C.girder=(g,a,b,h,w,mat,seed=.5,up=[0,1,0],t=.035)=>{const z=V.norm(V.sub(b,a)),x=V.norm(V.cross(up,z)),y=V.cross(z,x),m=M.basis(x,y,z,a),l=V.len(V.sub(b,a));return g.add(L2.geo().box([-t/2,-h/2+t,0],[t/2,h/2-t,l],mat,seed).box([-w/2,-h/2,0],[w/2,-h/2+t,l],mat,seed).box([-w/2,h/2-t,0],[w/2,h/2,l],mat,seed),m);};
 // round pipe through several points, with collars
 C.pipe=(g,P,r,mat,seed=.5,seg=12)=>{for(let i=0;i+1<P.length;i++){g.cyl(P[i],P[i+1],r,r,seg,mat,seed,false);const d=V.norm(V.sub(P[i+1],P[i]));g.cyl(V.mad(P[i],d,-r*.5),V.mad(P[i],d,r*.5),r*1.45,r*1.45,seg,mat,seed);}return g;};
 // a body turned round the axis y: P=[[r,y],...] from below
 C.turned=(g,P,mat,seed=.5,seg=24,m)=>{const q=L2.geo();for(let k=0;k+1<P.length;k++){const[a,y]=P[k],[b,Y]=P[k+1];if(abs(Y-y)<1e-6&&abs(a-b)<1e-6)continue;const l=Math.hypot(b-a,Y-y),nr=(Y-y)/l,ny=(a-b)/l,s=q.n;for(let i=0;i<=seg;i++){const u=i/seg*TAU,c=cos(u),z=-sin(u);q.p([a*c,y,a*z],[nr*c,ny,nr*z],u*max(a,b),y,mat,seed);q.p([b*c,Y,b*z],[nr*c,ny,nr*z],u*max(a,b),y+l,mat,seed);}for(let i=0;i<seg;i++){const j=s+2*i;q.tri(j,j+2,j+3).tri(j,j+3,j+1);}}return g.add(q,m);};
 // toothed wheel in the plane x y, thick from -b/2 to b/2; the first tooth stands at angle 0. inner: hole
 C.gear=(g,z,mod,b,inner,mat,seed=.5,m)=>{const q=L2.geo(),r=z*mod/2,ro=r+mod*.95,ri=r-mod*1.15,O=[];for(let i=0;i<z;i++)for(const[a,R]of[[-.30,ri],[-.235,mix(ri,ro,.45)],[-.11,ro],[.11,ro],[.235,mix(ri,ro,.45)],[.30,ri]]){const w=(i+a)/z*TAU;O.push([R*cos(w),R*sin(w)]);}
  const n=O.length;for(const s of[1,-1]){const k=q.n;for(let i=0;i<=n;i++){const p=O[i%n],l=Math.hypot(...p);q.p([p[0],p[1],s*b/2],[0,0,s],p[0],p[1],mat,seed);q.p([p[0]/l*inner,p[1]/l*inner,s*b/2],[0,0,s],p[0]/l*inner,p[1]/l*inner,mat,seed);}for(let i=0;i<n;i++){const j=k+2*i;s>0?q.tri(j,j+2,j+3).tri(j,j+3,j+1):q.tri(j,j+3,j+2).tri(j,j+1,j+3);}}
  for(let i=0;i<n;i++){const p=O[i],e=O[(i+1)%n];q.quad([p[0],p[1],b/2],[p[0],p[1],-b/2],[e[0],e[1],-b/2],[e[0],e[1],b/2],mat,seed);const P=v=>{const l=Math.hypot(...v);return[v[0]/l*inner,v[1]/l*inner];},c=P(p),d=P(e);q.quad([c[0],c[1],-b/2],[c[0],c[1],b/2],[d[0],d[1],b/2],[d[0],d[1],-b/2],mat,seed);}
  return g.add(q,m);};
 return C;})();
L2.STAND.push([600,1270]);L2.mirror({from:560,to:1300,y:0});

// ---- quays, water, lamps, what stands about on the quays ----
{const C=CANAL,W=C.W,Q=C.Q,Y=C.YARD,cut=36;
 const LAMP=()=>{const M_=C.M(),g=L2.geo();C.turned(g,[[.26,0],[.26,.10],[.19,.16],[.19,.42],[.12,.52],[.075,.62],[.062,2.7],[.10,2.76],[.10,2.84],[.05,2.92],[.045,3.25]],M_.iron,.4,16);
  // ladder bar, crown and roof of the lantern
  g.cyl([-.34,2.98,0],[.34,2.98,0],.018,.018,8,M_.iron,.4);for(const e of[-1,1])g.cyl([e*.34,2.98,0],[e*.36,2.98,0],.032,.032,8,M_.brass,.6);
  C.turned(g,[[.05,3.25],[.15,3.30],[.15,3.33]],M_.brass,.6,6);C.turned(g,[[.27,3.80],[.29,3.83],[.20,3.95],[.10,4.02],[.11,4.05],[.07,4.12],[.02,4.16],[.018,4.26],[0,4.28]],M_.copper,.5,6);
  for(let i=0;i<6;i++){const a=i/6*TAU,c=cos(a),s=-sin(a);C.bar(g,[c*.148,3.32,s*.148],[c*.262,3.82,s*.262],.022,.022,M_.iron,.4);}return g;};
 const PANE=()=>C.turned(L2.geo(),[[.140,3.33],[.250,3.81]],C.M().glasslit,.5,6);
 // where the lamps stand: both sides, in turns, every 24 m
 const lampAt=C.lampAt=[];for(let s=150,i=0;s<880;s+=12,i++){const e=i&1?1:-1;{const p=C.pt(s,e*(W+1.05),Q);if(C.clear(s,e)&&!C.inHall(p[0],p[2],0))lampAt.push([s,e*(W+1.05),i]);}}
 // more of them in the open yards
 C.yard=(s,e)=>e<0?s>656&&s<884:(s>136&&s<268);for(let s=140,i=100;s<884;s+=s<270?12:19,i++)for(const e of[-1,1])for(const x of s<270?[22,31,40]:[25,42]){const t=s+(x>30?s<270&&x<35?6:9:0);if(s<270&&e<0)continue;if(!C.yard(t,e))continue;const p=C.pt(t,e*x,Q);if(!C.inHall(p[0],p[2])&&L2.RAIL.near(p[0],p[2]).d>4&&L2.free([p[0],Q+3,p[2]]).d>6)lampAt.push([t,e*x,i++]);}
 L2.add({id:'s2quay',from:470,to:1300,
  init(){const M_=C.M(),R=rng(3201),k={wall:[],lamps:[]};
   for(let s=C.S[0];s<C.S[1];s+=cut){const g=L2.geo();for(const e of[-1,1]){const x=v=>v.map(([a,b])=>[a*e,b]);
     C.sweep(g,x([[W+.10,-2],[W,Q-.36]]),s,s+cut,M_.stone,.35,-e);                                  // the wall, a little sloping
     C.sweep(g,x([[W-.10,Q-.36],[W-.10,Q],[W+.62,Q]]),s,s+cut,M_.stone,.8,-e);                       // coping stones
     C.sweep(g,x([[W,Q-.36],[W-.10,Q-.36]]),s,s+cut,M_.stone,.5,-e);
     C.sweep(g,x([[W+.62,Q],[W+Y,Q+.05]]),s,s+cut,M_.cobble,.5,-e);
     C.sweep(g,x([[W+Y,Q+.05],[W+Y,Q+.17],[W+Y+1.4,Q+.19],[W+Y+34,Q+.19]]),s,s+cut,M_.stone,.25,-e);  // kerb and pavement, the ground of the yards
     // an iron band and timber fenders on the wall
     C.sweep(g,x([[W-.05,1.70],[W-.16,1.70],[W-.16,1.94],[W-.03,1.94]]),s,s+cut,M_.wood,.35,-e);}
    k.wall.push(L2.mesh(C.cut(g)));}
   const w=L2.geo();C.sweep(w,[[W+.1,0],[-W-.1,0]],C.S[0]-6,C.S[1]+30,M_.water,.5,1,4);k.water=L2.mesh(w);
   const F=[],B=[],Rg=[],Cr=[],Ba=[],St=[];for(let s=C.S[0];s<C.S[1];s+=3.1)for(const e of[-1,1]){F.push({m:C.m(s,e*(W-.12),0),k:[R(),0,0,0]});}
   for(let s=C.S[0]+4,i=0;s<C.S[1];s+=9.3,i++)for(const e of[-1,1]){if(abs(s-656)<11&&e>0)continue;B.push({m:C.m(s+e*2.1,e*(W+.42),Q),k:[R(),0,0,0]});if(i%2)Rg.push({m:M.mul(C.m(s+4+e,e*(W-.02),2.55),M.ry(-e*PI/2)),k:[R(),0,0,0]});if(i%5===2)St.push({m:M.mul(C.m(s+3+e*2,e*(W-.06),0),M.ry(-e*PI/2)),k:[R(),0,0,0]});}
   // goods on the quays: heaps of crates and barrels, now here, now there
   for(let s=C.S[0]+20;s<C.S[1]-20;s+=6+R()*9){const e=R()<.5?-1:1,u_=C.clear(s,e)&&C.clear(s+6,e)&&C.clear(s-6,e);if(!u_)continue;const x=e*(W+2.6+R()*2.6),n=2+floor(R()*5),br=R()<.4;for(let i=0;i<n;i++){const up=i>2?1:0,a=(i%3)*(br?.82:1.22)-1,m=M.mul(C.m(s,x,Q+.04+up*(br?1.0:.95)),M.mul(M.tr(up?a+.5:a,0,(R()-.5)*.5),M.ry(R()*.5-.25)));(br?Ba:Cr).push({m,k:[R(),0,0,0]});}}
   const fender=L2.geo();C.bar(fender,[0,-1.4,0],[0,3.3,0],.24,.24,M_.wood,.3);fender.cyl([0,.4,.0],[0,.52,.0],.18,.18,12,M_.iron,.3).cyl([0,2.9,0],[0,3.0,0],.18,.18,12,M_.iron,.3);
   const bol=C.turned(L2.geo(),[[.24,0],[.24,.05],[.15,.10],[.13,.40],[.21,.48],[.23,.55],[.16,.63],[0,.65]],M_.iron,.35,16);
   const ring=L2.geo().cyl([0,.0,0],[0,0,.10],.07,.05,8,M_.iron,.3);for(let i=0;i<16;i++){const a=i/16*TAU,b=(i+1)/16*TAU,p=t=>[.17*sin(t),-.17+.17*cos(t),.09];ring.cyl(p(a),p(b),.02,.02,6,M_.iron,.3,false);}
   const stair=L2.geo();for(const e of[-.23,.23])stair.cyl([e,-.8,.06],[e,Q+.55,.06],.022,.022,8,M_.iron,.3);for(let y=-.6;y<Q+.4;y+=.29)stair.cyl([-.23,y,.06],[.23,y,.06],.016,.016,6,M_.iron,.3);
   const crate=L2.geo().box([-.48,.03,-.42],[.48,.88,.42],M_.wood,.55);for(const[a,b]of[[[-.5,0,-.44],[.5,.10,.44]],[[-.5,.80,-.44],[.5,.92,.44]]])crate.box(a,b,M_.wood,.8);for(const x of[-.5,.40])for(const z of[-.45,.37])crate.box([x,.05,z],[x+.10,.9,z+.08],M_.wood,.75);
   const bar=C.turned(L2.geo(),[[0,0],[.29,0],[.36,.25],[.385,.48],[.36,.71],[.29,.96],[.27,.96],[.27,.92],[0,.92]],M_.wood,.4,20);for(const[y,r]of[[.10,.33],[.30,.378],[.64,.378],[.84,.33]])C.turned(bar,[[r-.02,y],[r+.012,y],[r+.012,y+.055],[r-.02,y+.055]],M_.iron,.4,20);
   for(const l of[F,B,Rg,Cr,Ba,St])for(let i=l.length-1;i>=0;i--)if(C.inHall(l[i].m[12],l[i].m[14],-9))l.splice(i,1);
   Object.assign(k,{post:L2.mesh(LAMP()),pane:L2.mesh(PANE()),lamps:lampAt.map(([s,x,i])=>({m:M.mul(C.m(s,x,Q),M.ry(hash1(i)*2)),k:[hash1(i+5),0,0,0]})),F:L2.set(F),B:L2.set(B),Rg:L2.set(Rg),St:L2.set(St),Cr:L2.set(Cr),Ba:L2.set(Ba),
    fender:L2.mesh(fender),bol:L2.mesh(bol),ring:L2.mesh(ring),stair:L2.mesh(stair),crate:L2.mesh(crate),bar:L2.mesh(bar)});k.ls=L2.set(k.lamps);k.lp=lampAt.map(([s,x,i])=>[C.pt(s,x,Q+3.56),i]);return k;},
  frame(n,c){const k=c.kit;for(const m of k.wall)c.solid(m);c.solid(k.water,undefined,undefined,{shade:0,mirror:0,wet:1});c.inst(k.post,k.ls);c.inst(k.pane,k.ls,{glow:1.5});c.inst(k.fender,k.F);c.inst(k.bol,k.B);c.inst(k.ring,k.Rg);c.inst(k.stair,k.St);c.inst(k.crate,k.Cr);c.inst(k.bar,k.Ba);
   for(const[p,i]of k.lp){const d=V.len(V.sub(p,c.eye));if(d>420)continue;const b=1+.03*sin(n*.21+i*2.1)+.02*sin(n*.37+i);C.lamp(c,{p,col:[9*b,5.0*b,1.9*b],r:i>=100?22:17,soft:.3},95);c.glow({p,r:1.15+d*.004,col:[.95*b,.50*b,.17*b]});c.glow({p,r:.13,col:[3.2*b,1.9*b,.8*b],hard:1});}}});}
