// S3: the last third of the hall (cooling bank, works train, stacks) and the yard behind it, up to the engine tower
F3.end=()=>{const m=FM,K=KIT,T=M.tr,L=[],R=rng(4711),mu=(...a)=>a.reduce((p,q)=>M.mul(p,q)),b=new FB();
 // cooling bank, left: rolled bars pushed out sideways, the youngest still orange
 for(let i=0;i<=8;i++)b.bar(FP(-15.6+i*1.35,.42,306),FP(-15.6+i*1.35,.42,371),.16,.3,m.plate);for(let i=0;i<72;i++){const s=306.5+i*.9,h=.5*Math.pow(1-i/86,1.2)+.12*(R()-.5);b.bar(FP(-16.1+.3*R(),.68,s),FP(-4.3+.3*R(),.68,s),.2,.18,h>.16?m.hot:m.rust,{q:h,up:[0,1,0],ends:1});}
 for(const s of[312,334,356])for(const x of[-16.9,-3.6]){b.box(FP(x,.6,s),[.3,.6,1.1],m.coat);b.kit(K.gauge(.26,s),T(x,1.6,-s+.6));b.kit(K.wheelValve(.34),T(x,1.05,-s+1.12));}
 // works train on the right: a small saddle engine and wagons with glowing blocks
 {const X=11.6;for(const e of[-.72,.72])b.bar(FP(X+e,.06,300),FP(X+e,.06,382),.07,.13,m.steel,{up:[0,1,0]});for(let s=300;s<382;s+=1.1)b.box(FP(X,.02,s),[1.25,.05,.14],m.rust,{skip:'y'});
  const wh=(x,s,r)=>{for(const e of[-1,1])b.kit(K.gear(18,r/9.4,.12,7,'cross',{m:K.M.iron}),mu(T(x+e*.78,r+.12,-s),M.ry(PI/2)));},s0=338;
  for(const d of[-1.35,0,1.35])wh(X,s0+d,.46);b.box(FP(X,.95,s0),[.95,.16,2.9],m.coat);b.kit(K.boiler(.72,3.1),mu(T(X,1.85,-s0-.5),M.ry(PI/2)));b.box(FP(X,2.1,s0-2.1),[1.0,1.15,.85],m.coat);b.box(FP(X,3.35,s0-2.1),[1.2,.07,1.15],m.plate);for(const e of[-1,1])b.box(FP(X+e*.5,2.6,s0-2.97),[.28,.3,.03],m.lamp);b.box(FP(X,1.55,s0-2.98),[.42,.34,.04],m.hot,{q:.74});
  b.lathe(FP(X,2.45,s0+1.75),[0,1,0],[[.2,0],[.2,.75],[.34,.95],[.3,1.1],[.18,1.1]],18,m.copper);b.lathe(FP(X,2.5,s0+.3),[0,1,0],[[.34,0],[.34,.35],[.2,.55],[0,.6]],18,m.brass);F3.VENT.push([X,3.6,s0+1.75,1264,32,.55]);
  for(let k=0;k<5;k++){const s=s0-5.4-k*4.5;for(const d of[-1.15,1.15])wh(X,s+d,.4);b.box(FP(X,.86,s),[1.05,.12,1.95],m.plate);for(const d of[-1.2,0,1.2])b.box(FP(X,1.42,s+d),[.62,.42,.46],m.hot,{q:.60-.07*k+.05*R()});}
  for(let k=0;k<4;k++){const s=s0+6+k*4.6;for(const d of[-1.15,1.15])wh(X,s+d,.4);b.box(FP(X,.86,s),[1.05,.12,1.95],m.plate);for(let i=0;i<9;i++)b.ibeam(FP(X-.7+(i%3)*.7,1.2+(i/3|0)*.44,s-1.9),FP(X-.7+(i%3)*.7,1.2+(i/3|0)*.44,s+1.9),.42,.36,m.rust,{t:.05});}}
 // stacks of girders and plates, barrels, lamps on poles
 for(let i=0;i<9;i++){const s=304+i*8.6,x=15.3;for(let j=0;j<3;j++)for(let k=0;k<3-j;k++)b.ibeam(FP(x-.5+k*.55+j*.27,.35+j*.5,s-2.6),FP(x-.5+k*.55+j*.27,.35+j*.5,s+2.6),.45,.42,i%3?m.rust:m.coat,{t:.05});}
 for(let i=0;i<26;i++){const s=302+78*R(),g=R()<.5?-1:1,x=g*(22.5+7*R());if(R()<.5)for(let j=0;j<4;j++)b.lathe(FP(x+(j&1)*.8,0,s+(j>>1)*.8),[0,1,0],[[.32,0],[.38,.3],[.38,.65],[.32,.95],[.3,.95],[0,.92]],16,j&1?m.rust:m.copper);else for(let j=0;j<5;j++)b.box(FP(x,.1+j*.2,s),[1.3,.08,1.9],j&1?m.plate:m.rust,{q:R()});}
 for(let s=308;s<380;s+=12)for(const x of[-2.9,8.4]){b.lathe(FP(x,0,s),[0,1,0],[[.2,0],[.2,.25],[.07,.4],[.06,3.4],[.12,3.5]],12,m.coat);b.lathe(FP(x,3.55,s),[0,1,0],[[.12,0],[.2,.1],[.2,.42],[.1,.5]],14,m.lamp);b.lathe(FP(x,4.05,s),[0,1,0],[[.3,0],[.12,.2],[0,.3]],14,m.copper);}
 L.push({b,id:'end'});return L;};
// ---- the yard behind the hall: paving, tracks, sheds with glowing roofs, gas holder, coal, lamps; drawn by the core ----
F3.yard=()=>{const K=KIT,m=K.M,T=M.tr,mu=(...a)=>a.reduce((p,q)=>M.mul(p,q)),R=rng(812),k={},g=new K.Geo(),Z=-F3.L-1.3;
 g.add(K.box(150,5,118,{m:m.cobble,bevel:0,pl:[1,1]}),T(0,-2.56,Z-59));for(const x of[-75.3,75.3])g.add(K.box(1.2,5.4,118,{m:m.stone,pl:[1.6,.6]}),T(x,-2.5,Z-59));
 for(const x of[-58,-50,-12,-4,30,38])g.add(K.rail([[x,.02,Z-2],[x,.02,Z-40],[x+6*(x<0?1:-1),.02,Z-80],[x+9*(x<0?1:-1),.02,Z-116]],{}));
 const shed=(x,z,w,d,h,lit)=>{const s=new K.Geo();s.add(K.box(w,h,d,{m:m.brick,bevel:0}),T(0,h/2,0));s.add(K.roof(w,d,{type:'gable',pitch:.62,eaves:.5,m:m.slate,wall:m.brick}),T(0,h,0));for(const e of[-1,1]){for(let i=0;i<w/4-1;i++)s.add(K.window(1.7,2.6,{style:'arched',lit:lit?1:0,seed:i+x}),mu(M.ry(e>0?0:PI),T(-w/2+2.6+i*4,1.3,d/2+.18)));for(let i=0;i<w/5-1;i++)s.add(K.box(2.6,.12,2,{m:m.glasslit,pl:[.6,.9],bevel:0}),mu(T(-w/2+4+i*5,h+d*.155+.2,e*d*.25),M.rx(e*.555)));}s.add(K.chimney(h+9,1.4,'brick'),T(w/2-2,0,-d/4));g.add(s,T(x,0,z));};
 shed(-34,Z-26,30,12,6,1);shed(18,Z-22,22,11,5.5,1);shed(-30,Z-62,34,13,6.5,1);shed(52,Z-46,26,12,6,1);shed(20,Z-70,28,12,6,1);shed(-62,Z-92,20,11,5,1);
 // gas holder: riveted drum in its ring of columns
 for(const[x,z,r]of[[54,Z-84,13],[-60,Z-46,11]]){g.add(K.lathe([[r,0],[r,9],[r*.97,9.3],[r*.6,10.4],[0,11]],{m:m.rust,seg:56,pl:[2.4,1.5]}),T(x,0,z));for(let i=0;i<14;i++){const a=i/14*TAU,p=[x+cos(a)*(r+1.2),0,z+sin(a)*(r+1.2)],q=[x+cos(a+TAU/14)*(r+1.2),0,z+sin(a+TAU/14)*(r+1.2)];g.add(K.lathe([[.4,0],[.3,.4],[.22,16],[.42,16.3],[0,16.9]],{m:m.iron,seg:10}),T(...p));for(const y of[5.6,11,16])g.add(K.bar([p[0],y,p[2]],[q[0],y,q[2]],.22,.4,{m:m.iron}));}}
 for(let i=0;i<9;i++){const x=(R()-.5)*120,z=Z-8-R()*100,r=2.5+3*R();if(abs(x)<16&&z>Z-14)continue;g.add(K.lathe([[r,0],[r*.75,r*.22],[r*.4,r*.45],[0,r*.6]],{m:m.tar,seg:14,hard:180}),T(x,0,z));}
 // pipes on trestles from the hall to the tower
 for(const x of[3.5,5.2])g.add(K.pipe([[x,9,Z+1],[x,9,Z-60],[x-12,9,Z-90],[x-12,9,Z-117]],x>4?.5:.75,3.2,{bend:3}));for(let i=0;i<9;i++){const z=Z-5-i*6.6;g.add(K.girder([1.5,0,z],[3,8.2,z],.5,.4,'lattice'));g.add(K.girder([7.4,0,z],[6,8.2,z],.5,.4,'lattice'));g.add(K.bar([1.2,8.2,z],[7.6,8.2,z],.3,.35,{m:m.iron}));}
 // wagons
 for(const[x,z,n]of[[-12,Z-6,5],[-4,Z-14,4],[30,Z-4,6],[-50,Z-8,7]])for(let i=0;i<n;i++){const q=z-i*4.8;g.add(K.box(2,1.1,4,{m:i%3?m.rust:m.wood,pl:[.5,0]}),T(x,1.35,q));g.add(K.box(1.8,.4,3.8,{m:i%2?m.tar:m.slate}),T(x,1.95,q));for(const e of[-1,1])for(const d of[-1.2,1.2])g.add(K.lathe([[0,0],[.45,0],[.45,.12],[0,.12]],{m:m.iron,seg:14}),mu(T(x+e*.8,.47,q+d),M.rz(PI/2)));}
 const lamp=K.lampPost(5.5,'double');for(const[x,z]of[[-20,Z-10],[8,Z-8],[-8,Z-32],[24,Z-34],[-46,Z-28],[40,Z-24],[-14,Z-56],[8,Z-54],[36,Z-62],[-44,Z-74],[4,Z-84],[-24,Z-94],[36,Z-96]])g.add(lamp,T(x,0,z));
 k.mesh=K.gpu(g);k.lamps=g.lamps;k.smoke=g.smoke;return k;};
L2.add({id:'S3 yard',from:1560,to:5400,init(){return F3.yard();},frame(n,c){const k=c.kit,H=F3.HM;c.solid(k.mesh,H);if(n<2150)for(const l of k.lamps){const p=M.pt(H,l);c.lamp({p,col:[13,7,2.5],r:15});c.glow({p,r:.9,col:[.8,.42,.13]});}
 if(typeof L2AIR!=='undefined'&&n>1700&&n<2300)k.smoke.forEach((q,i)=>c.plume({p:M.pt(H,q),v:2.5,tau:.7,r0:.4,r1:5,life:7,rate:1.6,rise:1.5,dens:.7,seed:i*.137+.41}));}});
