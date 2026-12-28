// ---------- S2, the canal: the lock, two riveted arch bridges, the swing bridge on its toothed ring ----------
// SWING: a = how far it has turned (0 across the canal, PI/2 along it). It unlocks at 864, turns until 1056 and stops with a thud (l2/notes/beat.md). A tooth of the ring comes home every 16 pictures while it runs
{const C=CANAL,PL={lock:740,one:800,swing:1085,two:1160};C.PL=PL;
 const SW=C.SWING={x:-6.6,r:3.1,z:48,L:19,y:4.3,at(n){const u=clamp((n-864)/192),e=.10,k=1/(1-e),t=u<e?u*u/(2*e)*k:u>1-e?1-(1-u)*(1-u)/(2*e)*k:(u-e/2)*k;/* with weight: slowly off, slowly to a stop */const q=n-1056;return t*PI/2+(q>0?.0045*sin(q*.55)*Math.exp(-q*.10):0);}};
 // rivets along a line, heads looking along N
 const rivet=(L,a,b,N,d=.17)=>{const l=V.len(V.sub(b,a)),n=max(1,Math.round(l/d)),y=V.norm(N),x=V.norm(V.cross(abs(y[1])>.9?[1,0,0]:[0,1,0],y)),z=V.cross(x,y);for(let i=0;i<=n;i++)L.push({m:M.basis(x,y,z,V.mix(a,b,i/n)),k:[.5,0,0,0]});};
 const HEAD=()=>C.turned(L2.geo(),[[.034,0],[.030,.012],[.018,.021],[0,.024]],L2.M.iron,.6,8);
 // ---- arch bridge, across the canal (along x), middle at 0 ----
 const arch=(rv)=>{const M_=L2.M,g=L2.geo(),X=C.W+.5,y0=C.Q+.2,yc=9.7,Y=11.0,N=26,yA=x=>y0+(yc-y0)*(1-(x/X)**2),I=M_.iron;
  for(const z of[-2.7,2.7]){const o=Math.sign(z);let pr=null;for(let i=0;i<=N;i++){const x=mix(-X,X,i/N),p=[x,yA(x),z];
    if(pr){const n=V.norm([-(p[1]-pr[1]),p[0]-pr[0],0]);C.girder(g,V.mad(pr,n,.28),V.mad(p,n,.28),.62,.40,I,.4,n,.045);for(const h of[.05,.51])rivet(rv,V.mad(V.add(pr,[0,0,o*.202]),n,h),V.mad(V.add(p,[0,0,o*.202]),n,h),[0,0,o],.2);
     // plates over the joints
     if(i%2===0)g.add(L2.geo().box([-.22,-.27,-.03],[.22,.27,.03],I,.7),M.basis(V.norm(V.sub(p,pr)),n,[0,0,1],V.mad(V.add(p,[0,0,o*.03]),n,.28)));}
    const top=[x,Y-.35,z];if(top[1]-p[1]>1.0){C.bar(g,[x,p[1]+.5,z],top,.16,.16,I,.45,[1,0,0]);if(pr&&i%1===0){const a=[pr[0],yA(pr[0])+.55,z],b=[pr[0],Y-.4,z],w=[x,p[1]+.55,z];C.bar(g,a,top,.05,.10,I,.5);C.bar(g,b,w,.05,.10,I,.5);}}pr=p;}
   C.girder(g,[-X-7,Y-.1,z],[X+7,Y-.1,z],.62,.36,I,.35);for(const y of[Y-.34,Y+.14])rivet(rv,[-X-1,y,z+o*.185],[X+1,y,z+o*.185],[0,0,o],.2);
   // hand rail: posts, bars, a row of rings
   for(let x=-X-6.5;x<=X+6.6;x+=1.18){C.turned(g,[[.05,0],[.05,.10],[.032,.14],[.032,.95],[.055,1.0],[.055,1.06],[.02,1.1]],I,.5,8,M.tr(x,Y+.22,z));if(x<X+6)for(let k=0;k<12;k++){const a=k/12*TAU,b=(k+1)/12*TAU,q=t=>[x+.59+.30*cos(t),Y+.72+.30*sin(t),z];g.cyl(q(a),q(b),.016,.016,5,M_.brass,.4,false);}}
   for(const y of[.38,1.05,1.24])g.cyl([-X-7,Y+y,z],[X+7,Y+y,z],y>1.2?.045:.022,y>1.2?.045:.022,8,y>1.2?M_.brass:I,.5);}
  // between the two arches: crosses and tubes
  for(let i=2;i<=N-2;i+=3){const x=mix(-X,X,i/N),y=yA(x)+.3;g.cyl([x,y,-2.7],[x,y,2.7],.09,.09,10,I,.4);if(i<N-4){const x2=mix(-X,X,(i+3)/N),y2=yA(x2)+.3;C.bar(g,[x,y,-2.6],[x2,y2,2.6],.07,.07,I,.4);C.bar(g,[x,y,2.6],[x2,y2,-2.6],.07,.07,I,.4);}}
  // way: planks on cross beams, tram rails
  for(let x=-X-6.8;x<X+6.8;x+=1.18)C.girder(g,[x,Y-.02,-2.7],[x,Y-.02,2.7],.30,.16,I,.35,[0,1,0],.02);for(let i=0,x=-X-7;x<X+7;x+=.32,i++)g.box([x,Y+.13,-2.62],[x+.29,Y+.21,2.62],M_.wood,.3+.4*hash1(i));for(const z of[-.72,.72])g.box([-X-7,Y+.21,z-.04],[X+7,Y+.29,z+.04],M_.steel,.5);
  // stone piers on the quays, with a lamp each
  for(const e of[-1,1]){const x=e*(X+1.5);g.box([x-1.35,C.Q-.1,-3.3],[x+1.35,C.Q+.7,3.3],M_.stone,.3);for(const z of[-2.55,2.55]){g.box([x-1.1,C.Q+.7,z-.7],[x+1.1,Y-.45,z+.7],M_.brick,.35);g.box([x-1.25,Y-.45,z-.85],[x+1.25,Y-.40+.2,z+.85],M_.stone,.6);for(const y of[4.6,6.6,8.6])g.box([x-1.16,y,z-.76],[x+1.16,y+.24,z+.76],M_.stone,.5);}}
  return g;};
 // ---- swing bridge: the turning part, along x, pivot at 0, y from the top of the ring ----
 const swing=(rv)=>{const M_=L2.M,g=L2.geo(),L=SW.L,I=M_.iron,hy=x=>1.15+2.5*Math.pow(max(0,1-(x/L)**2),.8);
  for(const z of[-2.1,2.1]){const o=Math.sign(z);C.girder(g,[-L,.55,z],[L,.55,z],.60,.34,I,.35);for(const y of[.32,.78])rivet(rv,[-L,y,z+o*.175],[L,y,z+o*.175],[0,0,o],.22);const n=20;let p=null;
   for(let i=0;i<=n;i++){const x=mix(-L,L,i/n),q=[x,.55+hy(x),z];if(p){const u=V.norm([-(q[1]-p[1]),q[0]-p[0],0]);C.girder(g,p,q,.34,.32,I,.4,u);rivet(rv,V.add(p,[0,.09,o*.165]),V.add(q,[0,.09,o*.165]),[0,0,o],.24);C.bar(g,[p[0],.8,z],i%2?q:[q[0],q[1]-.1,z],.06,.13,I,.5);C.bar(g,[p[0],p[1]-.1,z],[x,.8,z],.06,.13,I,.45);}C.bar(g,[x,.7,z],q,.17,.17,I,.45,[1,0,0]);
    g.add(L2.geo().box([-.26,-.24,-.03],[.26,.24,.03],I,.7),M.tr(x,.86,z+o*.10));p=q;}}
  for(let i=1;i<20;i+=2){const x=mix(-L,L,i/20),y=.55+hy(x);if(y>3.0)C.girder(g,[x,y,-2.1],[x,y,2.1],.22,.16,I,.4);}
  for(let x=-L;x<=L+.01;x+=1.9)C.girder(g,[x,.42,-2.1],[x,.42,2.1],.30,.18,I,.35,[0,1,0],.02);for(let i=0,x=-L;x<L;x+=.32,i++)g.box([x,.60,-1.9],[x+.29,.68,1.9],M_.wood,.3+.4*hash1(i+40));
  // turntable, rollers, the house of the engine with its boiler
  C.turned(g,[[2.75,-.02],[2.75,.16],[2.4,.30],[0,.30]],M_.iron,.4,48);C.turned(g,[[.9,.30],[.9,.9],[0,.95]],M_.brass,.5,32);
  g.add(L2.geo().cyl([-1.5,0,0],[1.5,0,0],.62,.62,24,M_.copper,.5).cyl([-1.55,0,0],[-1.42,0,0],.68,.68,24,M_.brass,.6).cyl([-.4,0,0],[-.28,0,0],.65,.65,24,M_.brass,.6).cyl([.5,0,0],[.62,0,0],.65,.65,24,M_.brass,.6).cyl([1.42,0,0],[1.55,0,0],.68,.68,24,M_.brass,.6).cyl([1.55,0,0],[1.6,0,0],.24,.24,16,M_.hot,.5),M.tr(0,1.50,1.05));
  C.turned(g,[[.20,0],[.20,2.4],[.30,2.5],[.32,2.75],[.22,2.8]],M_.iron,.4,18,M.tr(-1.05,1.95,1.05));C.turned(g,[[.16,0],[.16,.35],[.05,.55],[0,.56]],M_.brass,.7,16,M.tr(.1,2.1,1.05));C.pipe(g,[[.95,2.05,1.05],[.95,2.55,1.05],[.95,2.55,-.9],[.95,1.0,-.9]],.075,M_.copper,.6);
  for(const x of[-L+.3,L-.3])for(const z of[-2.1,2.1])C.turned(g,[[.06,0],[.06,.7],[.11,.75],[.11,.8]],M_.brass,.6,10,M.tr(x,.55+hy(x)+.1,z));
  return g;};
 L2.add({id:'s2bridges',from:490,to:1300,
  init(){const M_=L2.M,k={},one=[],sw=[],s=n=>C.s(n);
   k.arch=L2.mesh(arch(one));k.at=[s(PL.one),s(PL.two)];k.am=L2.set(k.at.map((q,i)=>({m:C.m(q),k:[.2+.4*i,0,0,0]})));k.head=L2.mesh(HEAD());k.rv=L2.set(k.at.flatMap(q=>one.map(r=>({m:M.mul(C.m(q),r.m),k:r.k}))),{cell:16});
   k.swing=L2.mesh(swing(sw));k.sr=sw;k.sc=V.len([SW.L,3,0]);
   k.lp=k.at.flatMap(q=>[-1,1].flatMap(e=>[-2.7,2.7].map(z=>M.pt(C.m(q),[e*(C.W+2),11.2,z]))));const lamp=C.turned(L2.geo(),[[.10,0],[.10,.12],[.05,.2],[.04,1.7],[.09,1.75],[.12,1.8]],M_.iron,.5,12),lite=C.turned(L2.geo(),[[.13,1.8],[.24,2.0],[.24,2.2],[.14,2.36]],M_.glasslit,.5,16);C.turned(lamp,[[.16,2.34],[.18,2.38],[.05,2.52],[0,2.6]],M_.copper,.5,16);k.lamp=L2.mesh(lamp);k.lite=L2.mesh(lite);k.ls=L2.set(k.lp.map((p,i)=>({m:M.tr(...p),k:[hash1(i),0,0,0]})));
   // the pier of the swing bridge: stone drum, the ring with 48 teeth, rollers on it
   const S=C.m(s(PL.swing),SW.x),d=L2.geo();C.turned(d,[[3.9,-2],[3.75,.2],[3.75,2.7],[3.95,2.8],[3.95,3.25],[0,3.25]],M_.stone,.35,48);C.turned(d,[[4.02,.5],[4.12,.55],[4.12,.85],[4.0,.9]],M_.wood,.4,48);C.gear(d,SW.z,2*SW.r/SW.z,.42,2.5,M_.brass,.45,M.mul(M.tr(0,3.52,0),M.rx(PI/2)));C.turned(d,[[2.5,3.25],[2.62,3.25],[2.62,3.78],[2.5,3.78]],M_.steel,.5,48);
   for(let i=0;i<24;i++){const a=i/24*TAU;d.cyl([2.25*cos(a),3.9,2.25*sin(a)],[2.68*cos(a),3.9,2.68*sin(a)],.16,.16,12,M_.steel,.5);}k.drum=L2.mesh(d);k.S=S;
   // piles before the pier, so that no boat runs into it
   const pl=L2.geo();for(const z of[-1,1]){for(const[x,q]of[[-1.6,0],[0,1.4],[1.6,0]])pl.cyl([x,-2,z*(5.4+q)],[x,2.6,z*(5.4+q)],.2,.18,12,M_.wood,.35).cyl([x,2.6,z*(5.4+q)],[x,2.75,z*(5.4+q)],.22,.10,12,M_.iron,.4);C.bar(pl,[-1.6,1.6,z*5.4],[0,1.6,z*6.8],.16,.26,M_.wood,.5);C.bar(pl,[1.6,1.6,z*5.4],[0,1.6,z*6.8],.16,.26,M_.wood,.5);}k.piles=L2.mesh(pl);
   // small wheel that drives: 12 teeth, hung under the turning part, with its shaft
   const pn=L2.geo(),md=2*SW.r/SW.z;C.gear(pn,12,md,.40,.12,M_.steel,.6,M.rx(PI/2));pn.cyl([0,-.2,0],[0,1.6,0],.10,.10,12,M_.steel,.5);C.gear(pn,20,.07,.12,.1,M_.brass,.6,M.mul(M.tr(0,.95,0),M.rx(PI/2)));k.pin=L2.mesh(pn);
   // the rests on both banks where its ends lie when it is shut
   const r=L2.geo();r.box([C.W-.1,C.Q-.1,-2.8],[C.W+3,4.55,2.8],M_.stone,.35).box([C.W-.1,4.55,-2.5],[C.W+3,4.70,2.5],M_.iron,.4).box([-C.W-13,C.Q-.1,-2.8],[-C.W-10,4.55,2.8],M_.stone,.35);for(const z of[-2.1,2.1])C.gear(r,16,.05,.2,.08,M_.brass,.6,M.mul(M.tr(C.W+.3,4.95,z),M.ry(PI/2)));k.rest=L2.mesh(r);k.Sm=C.m(s(PL.swing));
   // ---- the lock: stone cheeks, gates that stand open in their niches, toothed racks, capstans, two small towers ----
   const l=L2.geo(),lt=L2.geo(),Z=14;for(const e of[-1,1]){const x=v=>v.map(([a,b])=>[a*e,b]);for(const z of[-Z,Z]){const a=[e>0?C.W-2.4:-C.W-.5,-2,z-3.2],b=[e>0?C.W+.5:-C.W+2.4,C.Q+.5,z+3.2];l.box(a,b,M_.stone,.4);l.box([a[0]-.1,C.Q+.5,z-3.35],[b[0]+.1,C.Q+.72,z+3.35],M_.stone,.8);
     // gate leaf, open: ribs of iron, planks, a foot board and rail on top
     const G=L2.geo(),w=8.2;G.box([0,-1.8,-.09],[w,C.Q+.2,.09],M_.wood,.35);for(let i=0;i<=5;i++)C.girder(G,[i*w/5,-1.8,.2],[i*w/5,C.Q+.3,.2],.26,.2,M_.iron,.4,[0,0,1]);for(const y of[-.2,.9,2.0,2.7])C.girder(G,[0,y,.2],[w,y,.2],.22,.22,M_.iron,.45,[0,0,1]);G.box([0,C.Q+.3,-.25],[w,C.Q+.38,.55],M_.wood,.6);for(let i=0;i<=5;i++)G.cyl([i*w/5,C.Q+.38,.5],[i*w/5,C.Q+1.35,.5],.02,.02,6,M_.iron,.4);G.cyl([0,C.Q+1.35,.5],[w,C.Q+1.35,.5],.028,.028,8,M_.brass,.5);
     for(const X of[1.6,4.2,6.6]){C.gear(G,14,.05,.1,.08,M_.brass,.6,M.tr(X,C.Q+.75,.05));for(let i=0;i<16;i++)G.box([X+.36,C.Q-.8+i*.12,.0],[X+.44,C.Q-.74+i*.12,.08],M_.steel,.5);G.box([X+.44,C.Q-.9,-.02],[X+.50,C.Q+1.2,.10],M_.steel,.5);}
     l.add(G,M.mul(M.tr(e*(C.W-2.55),0,z+(z<0?3.4:-3.4)),M.mul(M.ry(z<0?-PI/2:PI/2),M.tr(0,0,0))));
     C.turned(l,[[.45,0],[.45,.1],[.22,.25],[.2,.7],[.32,.95],[.34,1.1],[.1,1.18],[0,1.18]],M_.iron,.4,20,M.tr(e*(C.W+1.3),C.Q+.05,z));}
    // tower
    const t=L2.geo(),D=2.1;t.box([-D,0,-D],[D,8.6,D],M_.brick,.45).box([-D-.15,0,-D-.15],[D+.15,.8,D+.15],M_.stone,.3).box([-D-.12,5.4,-D-.12],[D+.12,5.65,D+.12],M_.stone,.6).box([-D-.35,8.6,-D-.35],[D+.35,8.95,D+.35],M_.stone,.6);C.turned(t,[[3.5,8.95],[3.3,9.5],[1.5,11.6],[.4,12.6],[.25,13.6],[.4,13.7],[0,14.3]],M_.verdigris,.4,8,M.ry(PI/8));for(let i=0;i<4;i++){const q=M.mul(M.ry(i*PI/2),M.tr(0,6.9,D));C.turned(t,[[.98,0],[1.1,.05],[1.1,.16],[.92,.16]],M_.brass,.6,32,M.mul(q,M.rx(PI/2)));t.add(L2.geo().box([-.03,0,.13],[.03,.7,.16],M_.iron,.4),M.mul(q,M.rz(-1.1-i*.0)));lt.add(C.turned(L2.geo(),[[.95,.08],[0,.10]],M_.glasslit,.3,32),M.mul(M.tr(e*(C.W+4.1),C.Q+.1,-7),M.mul(q,M.rx(PI/2))));for(const y of[1.5,3.4])t.box([-.35,y,D],[.35,y+1.1,D+.03],M_.water,.4);}l.add(t,M.tr(e*(C.W+4.1),C.Q+.1,-7));}
   k.lock=L2.mesh(l);k.dial=L2.mesh(lt);k.Lm=C.m(s(PL.lock));return k;},
  frame(n,c){const k=c.kit;c.inst(k.arch,k.am);c.inst(k.lamp,k.ls);c.inst(k.lite,k.ls,{glow:1.6});if(n>640)c.inst(k.head,k.rv,{shade:0});
   for(const p of k.lp){const q=V.add(p,[0,2.1,0]),d=V.len(V.sub(q,c.eye));if(d<380)c.glow({p:q,r:1.0+d*.004,col:[.9,.52,.2]});if(d<60)c.lamp({p:q,col:[7,4,1.6],r:14,soft:.3});}
   c.solid(k.lock,k.Lm);c.solid(k.dial,k.Lm,undefined,{glow:.6});
   c.solid(k.drum,k.S);c.solid(k.piles,k.S);c.solid(k.rest,k.Sm);const T=t=>M.mul(k.S,M.mul(M.tr(0,3.98,0),M.ry(SW.at(t)))),m=T(n),pm=T(n-.5);c.solid(k.swing,m,pm);
   // the driving wheel goes round with the bridge and rolls on the ring: 48/12 = 4 turns for one
   const md=2*SW.r/SW.z,a0=-.62,rd=SW.r+6*md,P=t=>{const a=SW.at(t),u=a0;return M.mul(T(t),M.mul(M.tr(rd*cos(u),-.46,-rd*sin(u)),M.ry(-(a+u)+(a+u)*(1+SW.z/12)-a+PI/12)));};c.solid(k.pin,P(n),P(n-.5));
   if(n>930&&n<1130&&V.len(V.sub([k.S[12],4,k.S[14]],c.eye))<75){const L=k.sr.map(r=>({m:M.mul(m,r.m),pm:M.mul(pm,r.m),k:r.k}));c.inst(k.head,L,{shade:0});}
   // the fire of its boiler and its steam: thick while it works
   const w=sstep(840,880,n)*(1-sstep(1056,1100,n)),f=M.pt(m,[1.75,1.5,1.05]),ch=M.pt(m,[-1.05,4.8,1.05]);c.lamp({p:f,col:[5,1.7,.4],r:9,soft:.3});c.glow({p:f,r:.8,col:[1.0,.34,.08]});
   for(let i=0;i<12;i++){const u=(n/128+i/12)%1,g=1-u;c.steam({p:[ch[0]+u*u*3,ch[1]+u*7.5,ch[2]+u*1.2],r:.3+1.9*u,dens:(.16+.42*w)*g*sstep(0,.06,u),col:[.85,.85,.9],seed:i/12,age:u*4.2});}
   for(const e of[-1,1]){const q=M.pt(m,[e*(SW.L-.3),2.6,2.1]);c.glow({p:q,r:.8,col:e>0?[1.2,.16,.06]:[.12,.95,.45]});c.glow({p:q,r:.10,col:e>0?[4,.5,.2]:[.4,3.2,1.5],hard:1});}}});}
