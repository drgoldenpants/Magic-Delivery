// S3: what works in the hall: river and casting beds, blast furnaces, converters, ladle on its crane, steam hammers, rolling mill, wheels. Every part: {b: builder, at: places, move: picture -> matrix}
FM.stream=19;F3.ALB[19]=[.1,.05,.03];
F3.works=()=>{const m=FM,L=[],R=rng(733),add=V.add;
 // ---- river: metal, banks of sand with an iron edge ----
 {const b=new FB(),[s0,s1]=F3.RIV,w=F3.rw,y=F3.ry,N=200,at=i=>{const s=mix(s0,s1,i/N),x=F3.riv(s),d=(F3.riv(s+.1)-F3.riv(s-.1))/.2;return{s,x,n:V.norm([1,0,d])};};
  // cross-section of the banks: [across, height, material of the strip to the next point]
  const pr=[[-w-2.2,0,m.sand],[-w-1.5,.75,m.sand],[-w-.75,1.08,m.plate],[-w-.62,1.2,m.plate],[-w-.4,1.2,m.fire],[-w-.1,1.02,m.fire],[-w,y-.1,0]];
  for(let i=0;i<N;i++){const p=at(i),q=at(i+1),P=(o,a,h)=>[o.x+o.n[0]*a,h,-o.s+o.n[2]*a],u0=p.s,u1=q.s,k=b.n;for(const[o,u]of[[p,u0],[q,u1]])for(const a of[-1,0,1])b.vert(P(o,a*w*1.02,y),[0,1,0],[u,a,1e3,2],m.river,.66);b.i.push(k,k+1,k+4,k,k+4,k+3,k+1,k+2,k+5,k+1,k+5,k+4);
   for(const g of[-1,1])for(let j=0;j<pr.length-1;j++){const[a,h,mt]=pr[j],[c,e]=pr[j+1],l=Math.hypot(c-a,e-h),nn=[(a>c?1:-1)*(e-h)/l*-1*-1,(c-a)/l],wob=(o,A)=>mt===m.sand?A-.25*noise1(o.s*.9+j*7+g*31):A,k2=b.n,nx=o=>V.norm([g*-(e-h)/l*-1*-1*o.n[0],abs(c-a)/l+.05,g*-(e-h)/l*o.n[2]]);
     for(const[o,u]of[[p,u0],[q,u1]]){b.vert(P(o,g*(j?a:wob(o,a)),h),nx(o),[u,j*.5,1e3,l],mt,.85);b.vert(P(o,g*c,e),nx(o),[u,j*.5+l,1e3,l],mt,.85);}b.i.push(k2,k2+1,k2+3,k2,k2+3,k2+2);}}
  for(let i=0;i<=N;i+=6)for(const g of[-1,1]){const o=at(i);b.box([o.x+g*(w+.9),.8,-o.s],[.09,.55,.07],m.rust);}
  L.push({b,id:'river'});}
 // ---- casting beds: a runner beside the river, bars in the sand across it; the further from the furnace the older and darker ----
 {const b=new FB();for(const g of[-1,1])for(let k=0;k<7;k++){const s0=26+k*17.2,n=17,x0=g*8.9+.8*F3.riv(s0+7),heat=[.16,.40,.26,.47,.22,.52,.44,.30,.18,.43,.33,.50,.27,.56][k*2+(g>0?1:0)];
   b.box(FP(x0,.12,s0+7),[.3,.2,7.4],m.hot,{q:min(.72,heat+.12),skip:'y'});for(const e of[-1,1])b.quad(FP(x0+e*.3,.34,s0-.5),FP(x0+e*.3,.34,s0+14.5),FP(x0+e*1,.02,s0+14.5),FP(x0+e*1,.02,s0-.5),m.sand,.7,V.norm([e*.4,1,0]));
   for(let i=0;i<n;i++)for(const e of[-1,1]){const s=s0+i*.86,xa=x0+e*.75,xb=x0+e*(3.6+.1*R()),h=clamp(heat+(R()-.5)*.16-.04*e*g-.10*(R()<.15),0,.62);if(abs(xb)>C_-1.2)continue;const mm=x=>x;
     b.box(FP((xa+xb)/2,.14,s),[abs(xb-xa)/2,.17,.2],m.hot,{q:h,skip:'y'});b.box(FP((xa+xb)/2,.07,s+.43),[abs(xb-xa)/2+.12,.16,.15],m.sand,{q:R(),skip:'y'});}}
  L.push({b,id:'beds'});}
 // ---- blast furnaces ----
 {const b=new FB();for(const s of F3.FUR){const c=FP(F3.FX,0,s),q=(x,y,z)=>[c[0]+x,y,c[2]+z];
   b.lathe(c,[0,1,0],[[5.4,0],[5.4,1.2],[4.5,1.5],[4.3,4.6],[5.2,7.4],[5.2,8.2],[3.7,20],[3.7,24]],40,[m.stone,m.stone,m.rust,m.rust,m.plate,m.plate,m.plate]);
   for(let y=9;y<20;y+=1.7){const r=mix(5.2,3.7,(y-8.2)/11.8);b.lathe(add(c,[0,y,0]),[0,1,0],[[r,-.12],[r+.14,-.12],[r+.14,.12],[r,.12]],40,m.rust);}
   for(let i=0;i<6;i++){const a=i/6*TAU+.5;b.bar(q(cos(a)*5.9,0,sin(a)*5.9),q(cos(a)*5.6,8,sin(a)*5.6),.5,.5,m.plate);}b.lathe(add(c,[0,8,0]),[0,1,0],[[5.1,-.3],[6.3,-.3],[6.3,.25],[5.1,.25]],40,m.plate);
   // wind main round the hearth and the pipes that blow into it
   {const P=[];for(let i=0;i<=36;i++){const a=i/36*TAU;P.push(q(cos(a)*7,5.6,sin(a)*7));}b.pipe(P,.55,14,m.copper);for(let i=0;i<10;i++){const a=(i+.5)/10*TAU;b.pipe([q(cos(a)*7,5.2,sin(a)*7),q(cos(a)*6.8,3.4,sin(a)*6.8),q(cos(a)*4.4,2.6,sin(a)*4.4)],.2,10,m.copper,{fl:1.2});b.lathe(q(cos(a)*4.55,2.65,sin(a)*4.55),[cos(a),.3,sin(a)],[[0,.02],[.16,.02],[.34,0],[.34,-.3]],14,[m.lamp,m.brass,m.brass]);}}
   // casting arch with its glow, trough to the river
   b.box(q(4.6,1.6,0),[.7,1.7,1.5],m.stone);b.box(q(5.35,1.45,0),[.05,.75,.6],m.hot,{q:.95});for(let i=0;i<9;i++){const a=PI*i/8;b.box(q(5.4,1.9+.85*sin(a),-.85*cos(a)),[.12,.2,.2],m.fire,{q:.95});}
   const x1=F3.riv(s-3)-F3.rw-.3,P0=[c[0]+5.3,1.35,c[2]],P1=[x1,.95,c[2]+3],K=14;for(let i=0;i<K;i++){const f=t=>{const e=V.mix(P0,P1,t);return e;},A=f(i/K),B2=f((i+1)/K),k=b.n;for(const[o,u]of[[A,i],[B2,i+1]])for(const a of[-1,1])b.vert(add(o,[a*.0,0,a*.42]),[0,1,0],[u*1.3,a,1e3,1],m.river,.80);b.i.push(k,k+1,k+3,k,k+3,k+2);for(const a of[-1,1]){b.bar(add(A,[0,.05,a*.62]),add(B2,[0,.05,a*.62]),.4,.5,m.fire,{q:.8,up:[0,1,0]});b.bar(add(A,[0,.08,a*.85]),add(B2,[0,.08,a*.85]),.07,.55,m.plate,{up:[0,1,0]});}if(i%3===1)b.box([A[0],A[1]/2-.15,A[2]],[.15,A[1]/2-.1,.7],m.plate);}
   // platform with railing, steps, gas pipe that comes down from the top
   for(let i=0;i<20;i++){const a=i/20*TAU,d=(i+1)/20*TAU;b.quad(q(cos(a)*4.6,12.2,sin(a)*4.6),q(cos(d)*4.6,12.2,sin(d)*4.6),q(cos(d)*6.3,12.2,sin(d)*6.3),q(cos(a)*6.3,12.2,sin(a)*6.3),m.deck,.4,[0,1,0]);b.fence([q(cos(a)*6.2,12.2,sin(a)*6.2),q(cos(d)*6.2,12.2,sin(d)*6.2)]);if(i%4===0)b.bar(q(cos(a)*4.4,10.6,sin(a)*4.4),q(cos(a)*6.2,12.1,sin(a)*6.2),.12,.12,m.plate);}
   b.pipe([q(3.2,24,2),q(5.4,21,3.4),q(7.2,16,4.6),q(7.2,3,4.6)],.75,16,m.rust,{fl:4});b.lathe(q(7.2,1.4,4.6),[0,1,0],[[1.5,0],[1.5,2.2],[.75,3.4]],20,[m.plate,m.plate]);}
  L.push({b,id:'furnace'});}
 // ---- converters: iron eggs on trunnions, one tipped towards the hall and glowing, with toothed wheel ----
 {const b=new FB();F3.CONV.forEach((s,k)=>{const c=FP(F3.CX,6.2,s),t=k?-.25:.75,ax=[-sin(t),cos(t),0],G=(x,y,z)=>add(c,[x,y,z]);b.lathe(c,ax,[[0,-3.6],[1.4,-3.4],[2.5,-2.4],[2.9,-.6],[2.9,.9],[2.5,2.2],[1.35,3.7],[1.35,4.1],[1.05,4.1],[1.05,3.7],[2.0,2.4],[2.3,.6],[0,.4]],36,[m.plate,m.plate,m.rust,m.plate,m.plate,m.plate,m.rust,m.rust,m.fire,m.fire,m.fire,m.hot],{q:k?.5:.93});
   for(const h of[-.9,1.1])b.lathe(c,ax,[[2.9,h-.16],[3.05,h-.16],[3.05,h+.16],[2.9,h+.16]],36,m.brass);for(const e of[-1,1]){b.cyl(G(0,0,e*2.8),G(0,0,e*4.2),.5,18,m.steel);b.bar(G(0,-6.2,e*3.7),G(0,-.5,e*3.7),1.3,.7,m.plate,{up:[1,0,0],ends:1});b.bar(G(-2,-6.2,e*3.7),G(0,-.6,e*3.7),.35,.35,m.plate);b.bar(G(2,-6.2,e*3.7),G(0,-.6,e*3.7),.35,.35,m.plate);b.box(G(0,0,e*3.7),[.75,.6,.42],m.plate);}
   b.gear(G(0,0,4.6),[0,0,1],40,1.9,.35,m.brass,{sp:6});b.gear(G(-2.5,-.9,4.6),[0,0,1],12,.57+.19,.4,m.steel,{sp:4});b.pipe([G(0,0,-4.4),G(0,0,-5.4),G(5,-3,-5.4),G(8,-3,-5.4)],.35,12,m.copper,{fl:2.5});});L.push({b,id:'conv'});}
 // ---- crane bridge, trolley, ladle ----
 {const D=F3.LAD,b=new FB(),y=F3.RAIL+1.1,z=-D.s;for(const e of[-1,1]){b.ibeam([-17.1,y+.7,z+e*1.5],[17.1,y+.7,z+e*1.5],.55,1.5,m.coat,{ribs:1.4});b.bar([-17.1,y+1.53,z+e*1.5],[17.1,y+1.53,z+e*1.5],.09,.12,m.steel);b.fence([[-16.5,y+1.45,z+e*2],[16.5,y+1.45,z+e*2]]);b.box([e*16.9,y-.25,z],[.4,.42,2.9],m.coat);for(const q of[-2.2,2.2])b.lathe([e*16.85,F3.RAIL+.45,z+q],[1,0,0],[[0,-.12],[.42,-.12],[.42,.12],[0,.12]],20,m.steel);}
  for(let x=-15;x<16;x+=3)b.bar([x,y+.1,z-1.5],[x+1.5,y+.1,z+1.5],.1,.1,m.coat);
  // trolley: drum, gear, motor-less winch with a small steam engine
  const X=D.x;b.box([X,y+1.75,z],[1.7,.12,1.9],m.plate);b.cyl([X-1.1,y+2.55,z],[X+1.1,y+2.55,z],.62,24,m.steel);b.gear([X+1.3,y+2.55,z],[1,0,0],36,.95,.2,m.brass,{sp:6});b.gear([X+1.3,y+2.55,z+1.25],[1,0,0],12,.32,.22,m.steel,{sp:4});for(const e of[-1,1])b.box([X+e*1.5,y+2.2,z],[.08,.5,.8],m.plate);b.cyl([X-.6,y+2.3,z-1.45],[X+.5,y+2.3,z-1.45],.34,16,m.copper);
  L.push({b,id:'crane'});
  // ropes and hook beam (they swing with the ladle)
  const r=new FB(),yb=D.y+4.3*D.k;for(const e of[-1,1])for(const d of[-.35,.35])r.cyl([X+d,y+2.5,z+e*.5],[X+d,yb+.75,z+e*.35],.035,6,m.chain,{caps:0});for(const e of[-.42,.42])r.lathe([X+e,yb+.8,z],[1,0,0],[[.12,-.09],[.62,-.09],[.62,.09],[.12,.09]],22,m.brass);r.box([X,yb+.55,z],[.6,.45,.16],m.coat);L.push({b:r,id:'rope'});
  // ladle itself, in its own metres round the trunnions; yaw: it pours towards the eye and to the right
  const h=new FB();h.bar([-2.35,4.3,0],[2.35,4.3,0],.5,.75,m.coat,{ends:1});for(const e of[-1,1]){h.bar([e*2.2,4.5,0],[e*2.2,-.45,0],.62,.16,m.coat,{up:[0,0,1],ends:1});h.lathe([e*2.2,0,0],[1,0,0],[[0,-.22],[.5,-.22],[.5,.22],[0,.22]],20,m.steel);h.box([e*2.2,2.4,0],[.12,.06,.34],m.brass);}L.push({b:h,id:'bail'});
  const l=new FB();l.lathe([0,0,0],[0,1,0],[[0,-2.2],[1.38,-2.2],[1.5,-2.05],[1.78,1.35],[1.95,1.35],[1.95,1.6],[1.5,1.6],[1.45,1.3],[1.15,-1.7],[0,-1.8]],44,[m.rust,m.plate,m.plate,m.plate,m.plate,m.rust,m.fire,m.fire,m.fire],{q:.9});
  for(const v of[-1.2,.1,1])l.lathe([0,0,0],[0,1,0],[[1.55+.06*v,v-.13],[1.75+.06*v,v-.13],[1.75+.06*v,v+.13],[1.55+.06*v,v+.13]],44,m.rust);
  for(let i=0;i<22;i++){const a=i/22*TAU;l.lathe([sin(a)*1.72,.55,cos(a)*1.72],[sin(a),0,cos(a)],[[.05,0],[.05,.05],[0,.07]],6,m.steel);}
  // lip, trunnion plates, tilting gear
  for(let i=0;i<8;i++){const t=i/7*2-1,u=(i+1)/7*2-1;if(i<7)l.quad([t*.55,1.42+.12*t*t,1.3],[u*.55,1.42+.12*u*u,1.3],[u*.3,1.42+.12*u*u,2.3],[t*.3,1.42+.12*t*t,2.3],m.fire,.98,[0,1,0]);}l.box([0,1.25,1.95],[.5,.14,.4],m.rust);
  for(const e of[-1,1])l.box([e*1.82,0,0],[.12,.62,.62],m.plate);l.gear([1.98,0,0],[1,0,0],44,1.25,.16,m.brass,{sp:0});
  L.push({b:F3.bath(1600),id:'bath'});
  L.push({b:l,id:'ladle'});
  // falling metal: a jet that gets thinner as it gets faster, and the pit it falls into
  const j=new FB(),p0=F3.lip(),d=F3.pour,N=26,k=14;for(let i=0;i<=N;i++){const o=F3.jet(i/N);for(let a=0;a<=k;a++){const e=a/k*TAU,n=[cos(e)*d[2]+0,0,-cos(e)*d[0]],q=V.norm(add(V.mul([d[2],0,-d[0]],cos(e)),V.mul(o.u,sin(e))));j.vert(V.mad(o.p,q,o.r),q,[o.l,e,1e3,TAU],m.stream,.98);if(i&&a<k){const g=j.n-1;j.i.push(g-k-1,g,g+1,g-k-1,g+1,g-k);}}}L.push({b:j,id:'jet'});
  const pt=F3.jet(1).p,t=new FB();t.lathe([pt[0],0,pt[2]],[0,1,0],[[2.3,0],[2.2,2.5],[1.75,2.5],[1.7,2.05],[0,2.1]],36,[m.rust,m.plate,m.fire,m.stream],{q:.9});for(const v of[.4,1.4,2.2])t.lathe([pt[0],v,pt[2]],[0,1,0],[[2.2,-.12],[2.42,-.12],[2.42,.12],[2.2,.12]],36,m.plate);for(let i=0;i<4;i++)t.lathe([pt[0]+(i<2?-1.5:1.5),.35,pt[2]+(i&1?2.2:-2.2)],[1,0,0],[[0,-.12],[.42,-.12],[.42,.12],[0,.12]],18,m.steel);for(const e of[-2.2,2.2]){const q=new FB();q.bar([pt[0]+e*.68,.06,-214],[pt[0]+e*.68,.06,-268],.12,.12,m.steel,{up:[0,1,0]});L.push({b:q,id:'pitrail'});}L.push({b:t,id:'pit'});}
 return L;};
const C_=F3.COL-1.6;
// ladle: place and turn at picture n; the tip of the lip, direction of the pouring, way of the jet (t 0..1)
F3.pour=V.norm([.72,0,.69]);
// how far along the hall the crane stands (L2.THINGS.ladle; starts and stops softly)
F3.ls=n=>{let a=0;for(let i=-3;i<=3;i++){const p=L2.thing('ladle',n+i*8);a-=M.pt(F3.HI,p.p||p)[2]/7;}return a;};
F3.tilt=n=>{const[a,b,c,d]=F3.POUR;return F3.LAD.tilt*(sstep(a,b,n)-sstep(c,d,n));};
F3.ladM=(n,tilt=F3.tilt(n))=>{const D=F3.LAD,w=.010*sin(n/30*TAU/5.6),yaw=Math.atan2(F3.pour[0],F3.pour[2]);const H=F3.RAIL+4-D.y;return M.mul(M.tr(D.x,D.y+H,-F3.ls(n)),M.mul(M.rz(w),M.mul(M.tr(0,-H,0),M.mul(M.ry(yaw),M.mul(M.sc(D.k,D.k,D.k),M.rx(tilt))))));};
// the metal in the ladle: always level, also when the ladle is tipped; at full tilt it stands at the lip
F3.bath=n=>{const l=new FB(),T=F3.tilt(n),K=40,P=[],c=cos(T),s=sin(T),Y=mix(-.62,-1.29,(T/F3.LAD.tilt)**2)*c,W=p=>p[1]*c-p[2]*s;for(let i=0;i<K;i++){const a=i/K*TAU,p0=[sin(a)*1.15,-1.7,cos(a)*1.15],p1=[sin(a)*1.47,1.5,cos(a)*1.47],t=clamp((Y-W(p0))/(W(p1)-W(p0)));P.push(V.mix(p0,p1,t));}const o=P.reduce((q,p)=>V.add(q,V.mul(p,1/K)),[0,0,0]),u=[0,c,-s],k=l.n;l.vert(o,u,[0,0,9,9],FM.stream,.97);P.forEach(p=>l.vert(p,u,[p[0],p[2],9,9],FM.stream,.97));for(let i=0;i<K;i++)l.i.push(k,k+1+i,k+1+(i+1)%K);return l;};
F3.lip=(n=0)=>M.pt(F3.ladM(n,F3.LAD.tilt),[0,1.46,2.3]);
// how far the jet reaches at picture n: from, to (metres of its way): its head falls first, at the end its tail
F3.cut=n=>{const f=a=>{const t=max(0,n-a)/30;return .6*t+4.905*t*t;};return[f(F3.POUR[2]),f(F3.POUR[1])];};
F3.jet=(t,n=0)=>{const p=F3.lip(n),d=F3.pour,H=p[1]-2.0,T=sqrt(2*H/9.81),q=t*T*.98,vx=1.15,vy=9.81*q,v=Math.hypot(vx,vy),u=V.norm([d[0]*vy,vx,d[2]*vy]);return{p:[p[0]+d[0]*vx*q,p[1]-.5*9.81*q*q+.02,p[2]+d[2]*vx*q],u,r:.40*Math.pow(1.6/(1.6+v),.38),l:vx*q+.5*9.81*q*q};};
