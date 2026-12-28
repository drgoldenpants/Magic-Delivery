// ---------- S2, the canal of bridges (pictures 600-1250): the frame of the canal, quays, lamps ----------
// Everything stands along the middle line of the canal, and that is her own way (L2.her), evened out: s = metres along it (0 at picture 600), x = metres to the right, y over the water. CANAL.s(n) says where she is
const CANAL=(()=>{const C={A:600,B:1250,W:12,Q:2.6,YARD:6.4},DS=2,S0=-90;let T=null;
 // the line: her places, evened out over some 25 m, at equal steps; straight on beyond both ends
 const table=()=>{if(T)return T;const raw=[];for(let n=530;n<=1330;n+=2){let x=0,z=0,w=0;for(let k=-6;k<=6;k++){const g=1+Math.cos(k/7*PI),p=L2.her(n+k*3.4).p;x+=p[0]*g;z+=p[2]*g;w+=g;}raw.push([n,x/w,z/w]);}
  const L=[0];for(let i=1;i<raw.length;i++)L.push(L[i-1]+Math.hypot(raw[i][1]-raw[i-1][1],raw[i][2]-raw[i-1][2]));const i0=raw.findIndex(q=>q[0]===C.A),o=L[i0];for(let i=0;i<L.length;i++)L[i]-=o;
  const P=[],end=Math.ceil((L[L.length-1]-S0)/DS);let j=0;for(let i=0;i<=end;i++){const s=S0+i*DS;while(j<L.length-2&&L[j+1]<s)j++;const t=(s-L[j])/(L[j+1]-L[j]||1);P.push([mix(raw[j][1],raw[j+1][1],t),mix(raw[j][2],raw[j+1][2],t)]);}
  return T={P,L,raw};};
 C.s=n=>{const{L,raw}=table(),u=clamp((n-530)/2,0,L.length-1.001),i=floor(u);return mix(L[i],L[i+1],u-i);};
 const pt=s=>{const{P}=table(),u=clamp((s-S0)/DS,1,P.length-3.001),i=floor(u),t=u-i,h=k=>{const a=P[i-1][k],b=P[i][k],c=P[i+1][k],d=P[i+2][k];return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));};return[h(0),h(1)];};
 // the frame at s: x to the right, y up, z back against the way (as she sees it: -z ahead)
 C.at=s=>{const p=pt(s),a=pt(s-1),b=pt(s+1),l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l];return{p:[p[0],0,p[1]],d:[d[0],0,d[1]],r:[-d[1],0,d[0]]};};
 C.m=(s,x=0,y=0)=>{const q=C.at(s);return M.basis(q.r,[0,1,0],V.mul(q.d,-1),V.add(V.mad(q.p,q.r,x),[0,y,0]));};
 C.pt=(s,x,y)=>{const q=C.at(s);return[q.p[0]+q.r[0]*x,y,q.p[2]+q.r[2]*x];};
 // ---- shapes ----
 // a long body with one outline: P = [[x,y],...] seen along the way, from s0 to s1. side 1: seen from the right (the bank on the left), -1: from the left
 C.sweep=(g,P,s0,s1,mat,seed,side=1,ds=3)=>{const n=max(1,Math.ceil((s1-s0)/ds)),F=[];for(let i=0;i<=n;i++)F.push(C.at(mix(s0,s1,i/n)));let v=0;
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
L2.STAND.push([CANAL.A-8,CANAL.B]);

// ---- quays, water, lamps, what stands about on the quays ----
{const C=CANAL,W=C.W,Q=C.Q,Y=C.YARD,cut=36;
 const LAMP=()=>{const M_=L2.M,g=L2.geo();C.turned(g,[[.26,0],[.26,.10],[.19,.16],[.19,.42],[.12,.52],[.075,.62],[.062,2.7],[.10,2.76],[.10,2.84],[.05,2.92],[.045,3.25]],M_.iron,.4,16);
  // ladder bar, crown and roof of the lantern
  g.cyl([-.34,2.98,0],[.34,2.98,0],.018,.018,8,M_.iron,.4);for(const e of[-1,1])g.cyl([e*.34,2.98,0],[e*.36,2.98,0],.032,.032,8,M_.brass,.6);
  C.turned(g,[[.05,3.25],[.15,3.30],[.15,3.33]],M_.brass,.6,6);C.turned(g,[[.27,3.80],[.29,3.83],[.20,3.95],[.10,4.02],[.11,4.05],[.07,4.12],[.02,4.16],[.018,4.26],[0,4.28]],M_.copper,.5,6);
  for(let i=0;i<6;i++){const a=i/6*TAU,c=cos(a),s=-sin(a);C.bar(g,[c*.148,3.32,s*.148],[c*.262,3.82,s*.262],.022,.022,M_.iron,.4);}return g;};
 const PANE=()=>C.turned(L2.geo(),[[.140,3.33],[.250,3.81]],L2.M.glasslit,.5,6);
 // where the lamps stand: both sides, in turns, every 24 m
 const lampAt=C.lampAt=[];for(let s=-70,i=0;s<575;s+=12,i++)lampAt.push([s,(i&1?1:-1)*(W+1.05),i]);
 L2.add({id:'s2quay',from:470,to:1300,
  init(){const M_=L2.M,R=rng(3201),k={wall:[],lamps:[]};
   for(let s=-84;s<560;s+=cut){const g=L2.geo();for(const e of[-1,1]){const x=v=>v.map(([a,b])=>[a*e,b]);
     C.sweep(g,x([[W+.10,-2],[W,Q-.36]]),s,s+cut,M_.stone,.35,-e);                                  // the wall, a little sloping
     C.sweep(g,x([[W-.10,Q-.36],[W-.10,Q],[W+.62,Q]]),s,s+cut,M_.stone,.8,-e);                       // coping stones
     C.sweep(g,x([[W,Q-.36],[W-.10,Q-.36]]),s,s+cut,M_.stone,.5,-e);
     C.sweep(g,x([[W+.62,Q],[W+Y,Q+.05]]),s,s+cut,M_.cobble,.5,-e);
     C.sweep(g,x([[W+Y,Q+.05],[W+Y,Q+.17],[W+Y+1.4,Q+.19],[W+Y+34,Q+.19]]),s,s+cut,M_.stone,.25,-e);  // kerb and pavement, the ground of the yards
     // an iron band and timber fenders on the wall
     C.sweep(g,x([[W-.06,1.10],[W-.16,1.10],[W-.16,1.32],[W-.04,1.32]]),s,s+cut,M_.wood,.35,-e);}
    k.wall.push(L2.mesh(g));}
   const w=L2.geo();C.sweep(w,[[W+.1,0],[-W-.1,0]],-88,566,M_.water,.5,1,4);k.water=L2.mesh(w);
   const F=[],B=[],Rg=[],Cr=[],Ba=[],St=[];for(let s=-80;s<558;s+=3.1)for(const e of[-1,1]){F.push({m:C.m(s,e*(W-.12),0),k:[R(),0,0,0]});}
   for(let s=-78,i=0;s<556;s+=9.3,i++)for(const e of[-1,1]){B.push({m:C.m(s+e*2.1,e*(W+.42),Q),k:[R(),0,0,0]});if(i%2)Rg.push({m:M.mul(C.m(s+4+e,e*(W-.02),1.62),M.ry(-e*PI/2)),k:[R(),0,0,0]});if(i%5===2)St.push({m:M.mul(C.m(s+3+e*2,e*(W-.06),0),M.ry(-e*PI/2)),k:[R(),0,0,0]});}
   // goods on the quays: heaps of crates and barrels, now here, now there
   for(let s=-60;s<548;s+=7+R()*12){const e=R()<.5?-1:1,x=e*(W+2.6+R()*2.6),n=2+floor(R()*5),br=R()<.4;for(let i=0;i<n;i++){const up=i>2?1:0,a=(i%3)*(br?.82:1.22)-1,m=M.mul(C.m(s,x,Q+.04+up*(br?1.0:.95)),M.mul(M.tr(up?a+.5:a,0,(R()-.5)*.5),M.ry(R()*.5-.25)));(br?Ba:Cr).push({m,k:[R(),0,0,0]});}}
   const fender=L2.geo();C.bar(fender,[0,-1.4,0],[0,2.05,0],.24,.24,M_.wood,.3);fender.cyl([0,.4,.0],[0,.52,.0],.18,.18,12,M_.iron,.3).cyl([0,1.7,0],[0,1.8,0],.18,.18,12,M_.iron,.3);
   const bol=C.turned(L2.geo(),[[.24,0],[.24,.05],[.15,.10],[.13,.40],[.21,.48],[.23,.55],[.16,.63],[0,.65]],M_.iron,.35,16);
   const ring=L2.geo().cyl([0,.0,0],[0,0,.10],.07,.05,8,M_.iron,.3);for(let i=0;i<16;i++){const a=i/16*TAU,b=(i+1)/16*TAU,p=t=>[.17*sin(t),-.17+.17*cos(t),.09];ring.cyl(p(a),p(b),.02,.02,6,M_.iron,.3,false);}
   const stair=L2.geo();for(const e of[-.23,.23])stair.cyl([e,-.8,.06],[e,Q+.55,.06],.022,.022,8,M_.iron,.3);for(let y=-.6;y<Q+.4;y+=.29)stair.cyl([-.23,y,.06],[.23,y,.06],.016,.016,6,M_.iron,.3);
   const crate=L2.geo().box([-.48,.03,-.42],[.48,.88,.42],M_.wood,.55);for(const[a,b]of[[[-.5,0,-.44],[.5,.10,.44]],[[-.5,.80,-.44],[.5,.92,.44]]])crate.box(a,b,M_.wood,.8);for(const x of[-.5,.40])for(const z of[-.45,.37])crate.box([x,.05,z],[x+.10,.9,z+.08],M_.wood,.75);
   const bar=C.turned(L2.geo(),[[0,0],[.29,0],[.36,.25],[.385,.48],[.36,.71],[.29,.96],[.27,.96],[.27,.92],[0,.92]],M_.wood,.4,20);for(const[y,r]of[[.10,.33],[.30,.378],[.64,.378],[.84,.33]])C.turned(bar,[[r-.02,y],[r+.012,y],[r+.012,y+.055],[r-.02,y+.055]],M_.iron,.4,20);
   Object.assign(k,{post:L2.mesh(LAMP()),pane:L2.mesh(PANE()),lamps:lampAt.map(([s,x,i])=>({m:M.mul(C.m(s,x,Q),M.ry(hash1(i)*2)),k:[hash1(i+5),0,0,0]})),F:L2.set(F),B:L2.set(B),Rg:L2.set(Rg),St:L2.set(St),Cr:L2.set(Cr),Ba:L2.set(Ba),
    fender:L2.mesh(fender),bol:L2.mesh(bol),ring:L2.mesh(ring),stair:L2.mesh(stair),crate:L2.mesh(crate),bar:L2.mesh(bar)});k.ls=L2.set(k.lamps);k.lp=lampAt.map(([s,x,i])=>[C.pt(s,x,Q+3.56),i]);return k;},
  frame(n,c){const k=c.kit;for(const m of k.wall)c.solid(m);c.solid(k.water,undefined,undefined,{shade:0,mirror:0,wet:1});c.inst(k.post,k.ls);c.inst(k.pane,k.ls,{glow:1.5});c.inst(k.fender,k.F);c.inst(k.bol,k.B);c.inst(k.ring,k.Rg);c.inst(k.stair,k.St);c.inst(k.crate,k.Cr);c.inst(k.bar,k.Ba);
   for(const[p,i]of k.lp){const d=V.len(V.sub(p,c.eye));if(d>420)continue;const b=1+.03*sin(n*.21+i*2.1)+.02*sin(n*.37+i);if(d<90)c.lamp({p,col:[9*b,5.0*b,1.9*b],r:17,soft:.3});c.glow({p,r:1.15+d*.004,col:[.95*b,.50*b,.17*b]});c.glow({p,r:.13,col:[3.2*b,1.9*b,.8*b],hard:1});}}});}
