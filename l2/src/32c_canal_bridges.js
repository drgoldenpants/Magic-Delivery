// ---------- S2, the canal: the lock, two riveted arch bridges, the swing bridge on its toothed ring ----------
// SWING.at(n): how far it has turned (0 across the canal, PI/2 along the right bank, the long arm ahead). It unlocks at 960, turns until 1152, ahead of her, and stops with a thud. A tooth of the ring comes home every 16 pictures while it runs
{const C=CANAL,PL=C.PL;
 const SW=C.SWING={x:18.2,r:7.5,z:48,A:32.3/* the long arm, over the water */,T:12.5/* the short one with the weights */,y:4.72,open:[960,1152],at(n){const u=clamp((n-960)/192),e=.10,k=1/(1-e),t=u<e?u*u/(2*e)*k:u>1-e?1-(1-u)*(1-u)/(2*e)*k:(u-e/2)*k;/* with weight: slowly off, slowly to a stop */const q=n-1152;return t*PI/2+(q>0?.0035*sin(q*.55)*Math.exp(-q*.10):0);}};
 // rivets along a line, heads looking along N
 const rivet=(L,a,b,N,d=.17)=>{const l=V.len(V.sub(b,a)),n=max(1,Math.round(l/d)),y=V.norm(N),x=V.norm(V.cross(abs(y[1])>.9?[1,0,0]:[0,1,0],y)),z=V.cross(x,y);for(let i=0;i<=n;i++)L.push({m:M.basis(x,y,z,V.mix(a,b,i/n)),k:[.5,0,0,0]});};
 const HEAD=()=>C.turned(L2.geo(),[[.034,0],[.030,.012],[.018,.021],[0,.024]],C.M().iron,.6,8);
 // ---- arch bridge, across the canal (along x), middle at 0 ----
 const arch=(rv,yc,Y)=>{const M_=C.M(),g=L2.geo(),X=C.W+.5,y0=C.Q+.2,N=28,yA=x=>y0+(yc-y0)*(1-(x/X)**2),I=M_.iron;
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
  for(const e of[-1,1]){const x=e*(X+1.5);g.box([x-1.35,C.Q-.1,-3.3],[x+1.35,C.Q+.7,3.3],M_.stone,.3);for(const z of[-2.55,2.55]){g.box([x-1.1,C.Q+.7,z-.7],[x+1.1,Y-.45,z+.7],M_.brick,.35);g.box([x-1.25,Y-.45,z-.85],[x+1.25,Y-.40+.2,z+.85],M_.stone,.6);for(let y=6;y<Y-1.6;y+=2.1)g.box([x-1.16,y,z-.76],[x+1.16,y+.24,z+.76],M_.stone,.5);}}
  return g;};
 // ---- swing bridge: the turning part. Pivot at 0, long arm along -x, short one along +x, y from the top of the ring ----
 SW.GL=[-31,-26,-21,-16,-11,-6,6,11].flatMap(x=>[-3.15,3.15].map(z=>[x,1.22,z]));SW.DL=[-2.45,-1.75,-1.05,-.35,.35,1.05,1.75,2.45].map(a=>[-8.98*cos(a),3.05,8.98*sin(a)]);
 const top=x=>.55+(x<0?1.45+4.3*Math.pow(1+x/SW.A,1.25):5.75-2.9*Math.pow(x/SW.T,1.4)),swing=(rv,li)=>{const M_=C.M(),g=L2.geo(),a=-SW.A,b=SW.T,I=M_.iron,n=28,X=i=>mix(a,b,i/n),Z=2.5;
  for(const z of[-Z,Z]){const o=Math.sign(z);C.girder(g,[a,.55,z],[b,.55,z],.66,.38,I,.35);for(const y of[.30,.80])rivet(rv,[a,y,z+o*.195],[b,y,z+o*.195],[0,0,o],.22);let p=null;
   for(let i=0;i<=n;i++){const x=X(i),q=[x,top(x),z];if(p){const u=V.norm([-(q[1]-p[1]),q[0]-p[0],0]);C.girder(g,p,q,.40,.38,I,.4,u);rivet(rv,V.add(p,[0,.11,o*.195]),V.add(q,[0,.11,o*.195]),[0,0,o],.24);rivet(rv,V.add(p,[0,-.11,o*.195]),V.add(q,[0,-.11,o*.195]),[0,0,o],.24);C.bar(g,[p[0],.85,z],[q[0],q[1]-.1,z],.07,.15,I,.5);C.bar(g,[p[0],p[1]-.1,z],[x,.85,z],.07,.15,I,.45);}C.bar(g,[x,.7,z],q,.20,.20,I,.45,[1,0,0]);
    g.add(L2.geo().box([-.30,-.28,-.03],[.30,.28,.03],I,.7),M.tr(x,.92,z+o*.12)).add(L2.geo().box([-.26,-.24,-.03],[.26,.24,.03],I,.7),M.tr(x,q[1],z+o*.21));p=q;}
   // braces of brass-shod rods from the top over the pivot to both ends
   for(const e of[a*.62,b*.8])g.cyl([0,top(0)+.1,z*1.06],[e,.95,z*1.06],.035,.035,8,M_.steel,.5,false);}
  for(let i=6;i<=n;i+=2){const x=X(i),y=top(x);if(y>3.9){C.girder(g,[x,y,-Z],[x,y,Z],.26,.18,I,.4);if(i+2<=n&&top(X(i+2))>3.9){C.bar(g,[x,y,-Z],[X(i+2),top(X(i+2)),Z],.07,.07,I,.45);C.bar(g,[x,y,Z],[X(i+2),top(X(i+2)),-Z],.07,.07,I,.45);}}}
  for(let i=0;i<=n;i++)C.girder(g,[X(i),.40,-Z],[X(i),.40,Z],.32,.20,I,.35,[0,1,0],.02);for(let i=0,x=a;x<b;x+=.32,i++)g.box([x,.60,-Z+.2],[x+.29,.69,Z-.2],M_.wood,.3+.4*hash1(i+40));
  // turntable; the boiler that turns it; weights of cast iron
  C.turned(g,[[6.9,-.02],[6.9,.14],[6.3,.26],[0,.26]],I,.4,64);C.turned(g,[[1.3,.26],[1.3,.9],[.9,1.1],[0,1.15]],M_.brass,.5,32);
  const B=[4.6,1.62,0];g.add(L2.geo().cyl([-1.9,0,0],[1.9,0,0],.82,.82,28,M_.copper,.5).cyl([1.9,0,0],[1.95,0,0],.30,.30,18,M_.hot,.5),M.tr(...B));for(const x of[-1.9,-.95,0,.95,1.9])g.add(L2.geo().cyl([x-.07,0,0],[x+.07,0,0],.87,.87,28,M_.brass,.6),M.tr(...B));
  C.turned(g,[[.34,0],[.34,.4],[.26,.5],[.26,4.4],[.36,4.5],[.40,4.8],[.28,4.85]],I,.4,20,M.tr(B[0]-1.4,B[1]+.7,0));C.turned(g,[[.22,0],[.22,.45],[.08,.7],[0,.72]],M_.brass,.7,18,M.tr(B[0]+.3,B[1]+.78,0));C.pipe(g,[[B[0]+1.2,2.3,0],[B[0]+1.2,3.0,0],[B[0]+1.2,3.0,1.6],[B[0]+1.2,1.1,1.6]],.09,M_.copper,.6);C.gear(g,30,.09,.2,.9,M_.brass,.6,M.mul(M.tr(B[0]-.2,1.9,1.35),M.rz(.05)));
  for(let i=0;i<3;i++)g.box([b-2.9+i*.98,.72,-1.75],[b-2.02+i*.98,2.5,1.75],I,.25+.1*i);
  // globes of light on small arms along both sides
  for(const p of SW.GL){const o=Math.sign(p[2]);C.bar(g,[p[0],1.02,o*Z],[p[0],1.02,p[2]],.05,.05,M_.brass,.6);C.turned(g,[[.0,-.10],[.05,-.08],[.12,.03],[.12,.06]],M_.brass,.7,12,M.tr(p[0],1.02,p[2]));C.turned(li,[[.11,.05],[.17,.16],[.17,.24],[.10,.36],[0,.40]],M_.glasslit,.5,14,M.tr(p[0],1.02,p[2]));C.turned(g,[[.13,.35],[.06,.44],[0,.50]],M_.brass,.7,12,M.tr(p[0],1.02,p[2]));}
  for(const[x,z]of[[a+.3,-Z],[a+.3,Z],[b-.3,-Z],[b-.3,Z],[0,-Z],[0,Z]])C.turned(g,[[.07,0],[.07,.7],[.13,.75],[.13,.8]],M_.brass,.6,10,M.tr(x,top(x)+.15,z));
  return g;};
 L2.add({id:'s2bridges',from:490,to:1300,
  init(){const M_=C.M(),k={},one=[],sw=[];
   k.at=[PL.one,PL.two];const two=[],H=L2.BRIDGES;k.arch=[C.mesh(arch(one,H[0].soffit,H[0].deck)),C.mesh(arch(two,H[1].soffit,H[1].deck))];k.head=L2.mesh(HEAD());k.rv=L2.set([one,two].flatMap((l,i)=>l.map(r=>({m:M.mul(C.m(k.at[i]),r.m),k:r.k}))),{cell:16});
   const li=L2.geo();k.swing=C.mesh(swing(sw,li),{[M_.wood]:[0,0]});k.sr=sw;
   k.lp=k.at.flatMap((q,i)=>[-1,1].flatMap(e=>[-2.7,2.7].map(z=>M.pt(C.m(q),[e*(C.W+2),H[i].deck+.2,z]))));const lamp=C.turned(L2.geo(),[[.10,0],[.10,.12],[.05,.2],[.04,1.7],[.09,1.75],[.12,1.8]],M_.iron,.5,12),lite=C.turned(L2.geo(),[[.13,1.8],[.24,2.0],[.24,2.2],[.14,2.36]],M_.glasslit,.5,16);C.turned(lamp,[[.16,2.34],[.18,2.38],[.05,2.52],[0,2.6]],M_.copper,.5,16);k.lamp=L2.mesh(lamp);k.lite=L2.mesh(lite);k.ls=L2.set(k.lp.map((p,i)=>({m:M.tr(...p),k:[hash1(i),0,0,0]})));
   // the pier of the swing bridge: stone drum, the ring with 48 teeth, rollers on it
   const S=C.m(PL.swing,SW.x),md=2*SW.r/SW.z,R0=8.5,d=L2.geo(),dl=L2.geo();C.turned(d,[[R0+.15,-2],[R0,.2],[R0,3.55],[R0+.2,3.6],[R0+.2,4.02],[0,4.02]],M_.stone,.35,72);C.turned(d,[[R0+.02,1.7],[R0+.16,1.75],[R0+.16,2.0],[R0,2.05]],M_.wood,.4,72);C.gear(d,SW.z,md,.46,SW.r-md*1.15-.55,M_.brass,.45,M.mul(M.tr(0,4.27,0),M.rx(PI/2)));C.turned(d,[[SW.r-1.4,4.0],[SW.r-1.15,4.0],[SW.r-1.15,4.46],[SW.r-1.4,4.46]],M_.steel,.5,64);
   for(let i=0;i<32;i++){const a=i/32*TAU,A=SW.r-1.55,B=SW.r-1.0;d.cyl([A*cos(a),4.59,A*sin(a)],[B*cos(a),4.59,B*sin(a)],.13,.13,12,M_.steel,.5);}for(const p of SW.DL){const u=[p[0]/8.98,0,p[2]/8.98],q=M.tr(p[0],p[1],p[2]);C.bar(d,V.mad([p[0],p[1]+.45,p[2]],u,-.45),[p[0],p[1]+.45,p[2]],.05,.05,M_.brass,.6);C.turned(d,[[.19,.30],[.13,.42],[0,.50]],M_.brass,.6,12,q);C.turned(d,[[0,-.12],[.13,-.08],[.14,.0]],M_.brass,.6,12,q);C.turned(dl,[[.13,.0],[.17,.10],[.17,.22],[.14,.30]],M_.glasslit,.5,12,q);}k.drum=L2.mesh(d);k.dl=L2.mesh(dl);k.li=L2.mesh(li);k.S=S;
   // piles in the water before the drum, so that no boat runs into it
   const pl=L2.geo();for(const z of[-1,1]){for(const[x,q]of[[-7.4,7.6],[-8.6,6.2],[-9.6,4.6]])pl.cyl([x,-2,z*q],[x,3.0,z*q],.22,.20,12,M_.wood,.35).cyl([x,3.0,z*q],[x,3.18,z*q],.24,.10,12,M_.iron,.4);C.bar(pl,[-7.4,2.0,z*7.6],[-9.6,2.0,z*4.6],.16,.30,M_.wood,.5);}C.bar(pl,[-9.6,2.0,-4.6],[-9.6,2.0,4.6],.16,.30,M_.wood,.5);k.piles=L2.mesh(pl);
   // two small wheels that drive: 12 teeth, hung under both arms, each with its shaft
   const pn=L2.geo();C.gear(pn,12,md,.42,.22,M_.steel,.6,M.rx(PI/2));pn.cyl([0,-.24,0],[0,.62,0],.20,.20,16,M_.steel,.5).cyl([0,.2,0],[0,.32,0],.7,.6,24,M_.brass,.6);k.pin=L2.mesh(pn);
   // the rest on the left bank where the long arm lies when it is shut
   const r=L2.geo();r.box([-C.W-2.2,C.Q-.1,-3.2],[-C.W-.05,4.62,3.2],M_.stone,.35).box([-C.W-1.9,4.62,-2.9],[-C.W-.3,4.74,2.9],M_.iron,.4);k.rest=L2.mesh(r);k.Sm=C.m(PL.swing);
   // ---- the lock: stone cheeks, gates that stand open in their niches, toothed racks, capstans, two small towers ----
   const l=L2.geo(),lt=L2.geo(),Z=14;for(const e of[-1,1]){const x=v=>v.map(([a,b])=>[a*e,b]);for(const z of[-Z,Z]){const a=[e>0?C.W-4.2:-C.W-.5,-2,z-3.2],b=[e>0?C.W+.5:-C.W+4.2,C.Q+.5,z+3.2];l.box(a,b,M_.stone,.4);l.box([a[0]-.1,C.Q+.5,z-3.35],[b[0]+.1,C.Q+.72,z+3.35],M_.stone,.8);
     // gate leaf, open: ribs of iron, planks, a foot board and rail on top
     const G=L2.geo(),w=8.2,hd=(x,y,f)=>G.cyl([x,y,f],[x,y,f+Math.sign(f)*.03],.045,.03,8,M_.iron,.7);G.box([0,-1.8,-.11],[w,C.Q+.2,.11],M_.wood,.35);
     for(const f of[-.22,.22]){const F=[0,0,Math.sign(f)];for(let i=0;i<=5;i++)C.girder(G,[i*w/5,-1.8,f],[i*w/5,C.Q+.3,f],.22,.28,M_.iron,.4,F);const Y=[.55,1.6,2.6,3.6];for(const y of Y)C.girder(G,[0,y,f],[w,y,f],.20,.26,M_.iron,.45,F);
      // braces across the fields, corner plates, rivets
      for(let i=0;i<5;i++){const a=i*w/5,b=(i+1)*w/5;C.bar(G,[a,i%2?.55:3.6,f*.8],[b,i%2?3.6:.55,f*.8],.05,.16,M_.iron,.5,F);}for(let i=0;i<=5;i++)for(const y of Y){const x=clamp(i*w/5,.24,w-.24),z=f*1.55;G.box([x-.24,y-.24,min(z,z+Math.sign(f)*.02)],[x+.24,y+.24,max(z,z+Math.sign(f)*.02)],M_.iron,.6);for(const u of[-.17,.17])for(const v of[-.17,.17])hd(x+u,y+v,z);}for(let x=.35;x<w;x+=.33)for(const y of Y)hd(x,y,f*1.5);
      // paddles: small shutters in the gate, each with its rack
      for(const X of[1.65,4.95]){G.box([X-.5,.75,f*.95-.04],[X+.5,1.5,f*.95+.04],M_.iron,.3);for(let r=0;r<20;r++)G.box([X-.05,1.5+r*.145,f*1.02-.05],[X+.05,1.57+r*.145,f*1.02+.05],M_.steel,.5);C.bar(G,[X-.08,1.5,f],[X-.08,C.Q+1.0,f],.05,.08,M_.steel,.5);}
      // a chain hangs along the walk
      for(let i=0;i<5;i++)for(let j=0;j<12;j++){const p=t=>[(i+t)*w/5,C.Q+.12-.55*sin(PI*t),f*1.9];const a=p(j/12),b=p((j+1)/12);C.bar(G,a,b,j%2?.10:.03,j%2?.03:.10,M_.iron,.4);}}
     G.box([-.1,C.Q+.3,-.62],[w+.1,C.Q+.38,.62],M_.wood,.6);for(const o of[-.58,.58]){for(let i=0;i<=5;i++)G.cyl([i*w/5,C.Q+.38,o],[i*w/5,C.Q+1.35,o],.022,.022,6,M_.iron,.4);for(const y of[.86,1.35])G.cyl([0,C.Q+y,o],[w,C.Q+y,o],y>1?.03:.018,y>1?.03:.018,8,y>1?M_.brass:M_.iron,.5);}
     for(const X of[1.6,4.2,6.6]){C.gear(G,14,.05,.1,.08,M_.brass,.6,M.tr(X,C.Q+.75,.05));for(let i=0;i<16;i++)G.box([X+.36,C.Q-.8+i*.12,.0],[X+.44,C.Q-.74+i*.12,.08],M_.steel,.5);G.box([X+.44,C.Q-.9,-.02],[X+.50,C.Q+1.2,.10],M_.steel,.5);}
     l.add(G,M.mul(M.tr(e*(C.W-4.35),0,z+(z<0?3.4:-3.4)),M.mul(M.ry(z<0?-PI/2:PI/2),M.tr(0,0,0))));
     C.turned(l,[[.45,0],[.45,.1],[.22,.25],[.2,.7],[.32,.95],[.34,1.1],[.1,1.18],[0,1.18]],M_.iron,.4,20,M.tr(e*(C.W+1.3),C.Q+.05,z));}
    // tower
    const t=L2.geo(),D=2.1;t.box([-D,0,-D],[D,8.6,D],M_.brick,.45).box([-D-.15,0,-D-.15],[D+.15,.8,D+.15],M_.stone,.3).box([-D-.12,5.4,-D-.12],[D+.12,5.65,D+.12],M_.stone,.6).box([-D-.35,8.6,-D-.35],[D+.35,8.95,D+.35],M_.stone,.6);C.turned(t,[[3.5,8.95],[3.3,9.5],[1.5,11.6],[.4,12.6],[.25,13.6],[.4,13.7],[0,14.3]],M_.verdigris,.4,8,M.ry(PI/8));for(let i=0;i<4;i++){const q=M.mul(M.ry(i*PI/2),M.tr(0,6.9,D));C.turned(t,[[.98,0],[1.1,.05],[1.1,.16],[.92,.16]],M_.brass,.6,32,M.mul(q,M.rx(PI/2)));{const f=L2.geo().box([-.035,-.18,.17],[.035,.74,.20],M_.iron,.4).cyl([0,0,.12],[0,0,.24],.09,.07,16,M_.brass,.6);t.add(f,M.mul(q,M.rz(-.9)));for(let j=0;j<=20;j++){const a=-.75*PI+j/20*1.5*PI,l=j%5?.09:.20;t.add(L2.geo().box([-.018,.88-l,.12],[.018,.88,.15],M_.iron,.3),M.mul(q,M.rz(a)));}}lt.add(C.turned(L2.geo(),[[.95,.08],[0,.10]],M_.glasslit,.3,32),M.mul(M.tr(e*(C.W+4.1),C.Q+.1,-7),M.mul(q,M.rx(PI/2))));{const f=L2.geo();for(const y of[1.5,3.4]){const L_=y>2===(i%2>0),o=(L_?lt:t);f.box([-.55,y-.16,0],[.55,y-.04,.14],M_.stone,.6).box([-.55,y+1.2,0],[.55,y+1.42,.10],M_.stone,.6);const pane=L2.geo().box([-.42,y,0],[.42,y+1.2,.03],L_?M_.glasslit:M_.glass,.4);if(L_)lt.add(pane,M.mul(M.tr(e*(C.W+4.1),C.Q+.1,-7),M.mul(M.ry(i*PI/2),M.tr(0,0,D))));else f.add(pane);for(const x of[-.42,0,.42])f.box([x-.025,y,.02],[x+.025,y+1.2,.07],M_.iron,.4);for(const q of[0,.4,.8,1.2])f.box([-.42,y+q-.02,.02],[.42,y+q+.02,.07],M_.iron,.4);}t.add(f,M.mul(M.ry(i*PI/2),M.tr(0,0,D)));C.pipe(t,[[D+.12,.1,D-.3],[D+.12,8.3,D-.3]],.06,M_.copper,.5,10);}}l.add(t,M.tr(e*(C.W+4.1),C.Q+.1,-7));}
   k.lock=C.mesh(l);k.dial=L2.mesh(lt);k.Lm=C.m(PL.lock);return k;},
  frame(n,c){const k=c.kit;k.arch.forEach((g,i)=>c.solid(g,C.m(k.at[i])));c.inst(k.lamp,k.ls);c.inst(k.lite,k.ls,{glow:1.6});if(n>690)c.inst(k.head,k.rv,{shade:0});
   for(const p of k.lp){const q=V.add(p,[0,2.1,0]),d=V.len(V.sub(q,c.eye));if(d<380)c.glow({p:q,r:1.0+d*.004,col:[.9,.52,.2]});if(d<60)c.lamp({p:q,col:[7,4,1.6],r:14,soft:.3});}
   c.solid(k.lock,k.Lm);for(const e of[-1,1]){const p=M.pt(k.Lm,[e*(C.W+6.5),C.Q+4.6,-6]);for(let i=0;i<10;i++){const u=(n/96+i/10+(e>0?.05:0))%1,b=.6+.4*sin(TAU*(n-u*96)/32);c.steam({p:[p[0]+u*u*2.4,p[1]+u*6,p[2]+u*.8],r:.22+1.5*u,dens:.5*b*(1-u)*sstep(0,.06,u),col:[.85,.86,.92],seed:i/10+(e>0?.05:0),age:u*3.2});}for(const z of[-10.2,10.2]){const q=M.pt(k.Lm,[e*(C.W-4.9),2.75,z]);c.glow({p:q,r:.75,col:e>0?[.10,.85,.55]:[1.0,.5,.16]});c.glow({p:q,r:.10,col:e>0?[.4,3.0,2.0]:[3.6,2.0,.8],hard:1});if(V.len(V.sub(q,c.eye))<70)c.lamp({p:q,col:e>0?[.5,3.6,2.4]:[5.5,3,1.1],r:9,soft:.5});}}c.solid(k.dial,k.Lm,undefined,{glow:.6});
   c.solid(k.drum,k.S);c.solid(k.piles,k.S);c.solid(k.rest,k.Sm);const T=t=>M.mul(k.S,M.mul(M.tr(0,SW.y,0),M.ry(-SW.at(t)))),m=T(n),pm=T(n-.5);c.solid(k.swing,m,pm);c.solid(k.li,m,pm,{glow:1.5});c.solid(k.dl,k.S,undefined,{glow:1.5});{const d=V.len(V.sub([k.S[12],5,k.S[14]],c.eye));if(d<330){SW.GL.forEach((p,i)=>{const q=M.pt(m,p);c.glow({p:q,r:.55+d*.0035,col:[.80,.43,.15]});if(d<110&&(i===2||i===4||i===7||i===9||i===11||i===14))c.lamp({p:M.pt(m,[p[0],1.9,p[2]*.45]),col:[8.5,4.5,1.7],r:14,soft:.6});});SW.DL.forEach((p,i)=>{const q=M.pt(k.S,p);c.glow({p:q,r:.55+d*.0035,col:[.80,.43,.15]});if(d<100&&(i===2||i===5))c.lamp({p:M.pt(k.S,V.mul(p,1.09)),col:[5,2.7,1.0],r:9,soft:.4});});}}
   // the driving wheels go round with the bridge and roll on the ring: 48 to 12 teeth
   const rd=SW.r+6*2*SW.r/SW.z;for(const u of[0,PI]){const P=t=>M.mul(T(t),M.mul(M.tr(rd*cos(u),4.27-SW.y,0),M.ry(-SW.at(t)*SW.z/12+PI/12)));c.solid(k.pin,P(n),P(n-.5));}
   if(n>990&&n<1190&&V.len(V.sub([k.S[12],4,k.S[14]],c.eye))<95){const L=k.sr.map(r=>({m:M.mul(m,r.m),pm:M.mul(pm,r.m),k:r.k}));c.inst(k.head,L,{shade:0});}
   // the fire of its boiler and its steam: thick while it works
   const w=sstep(930,975,n)*(1-sstep(1152,1200,n)),f=M.pt(m,[6.9,1.62,0]),ch=M.pt(m,[3.2,7.3,0]);c.lamp({p:f,col:[5,1.7,.4],r:9,soft:.3});c.glow({p:f,r:.8,col:[1.0,.34,.08]});
   for(let i=0;i<12;i++){const u=(n/128+i/12)%1,g=1-u;c.steam({p:[ch[0]+u*u*3,ch[1]+u*7.5,ch[2]+u*1.2],r:.3+1.9*u,dens:(.16+.42*w)*g*sstep(0,.06,u),col:[.85,.85,.9],seed:i/12,age:u*4.2});}
   for(const e of[-1,1]){const x=e>0?SW.T-.3:-SW.A+.3,q=M.pt(m,[x,top(x)+1.1,2.5]);c.glow({p:q,r:.8,col:e>0?[1.2,.16,.06]:[.12,.95,.45]});c.glow({p:q,r:.10,col:e>0?[4,.5,.2]:[.4,3.2,1.5],hard:1});}}});}
