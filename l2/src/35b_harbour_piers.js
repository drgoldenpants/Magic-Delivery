// ---------- level 2, S5: piers, masts, cranes and everything that stands on them ----------
const HPIER={
 // lattice tower on four legs, wide at the foot; a riser pipe and a stair go up inside.
 // o.d: width of the crossbars. Towers that are seen from hundreds of metres have few and strong ones: bars thinner than a pixel become grain that shimmers. o.far: never seen from near, no small things
 tower(b,x,z,y0,y1,w,o={}){const k=o.k||1.55,c=o.c||.78;b.at(M.tr(x,0,z),b=>{b.truss([0,y0,0],[0,y1-2.2,0],w*k,w*k,o.bay||12.5,'iron',{w2:w*.86,h2:w*.86,c,d:o.d||c*.46,up:[0,0,1]});
   // the head: knees that carry the deck, a collar of plates
   for(const s of[1,-1])for(const t of[1,-1]){const a=w*.43,q=w*.72;b.tube([[s*a,y1-9,t*a],[s*(a+(q-a)*.35),y1-5.2,t*(a+(q-a)*.35)],[s*q,y1-2.0,t*q]],.30,6,'iron');}
   b.box([0,y1-2.0,0],[w*.60,.30,w*.60],'iron');b.box([0,y1-8.8,0],[w*.47,.22,w*.47],'iron');
   // a riveted shaft with the stair inside: it closes the view through many towers one behind the other
   if(o.d){const R=w*.25;b.tube([[0,y0,0],[0,y1-2.2,0]],R,20,'plate');if(o.far)return;for(let y=y1-9.2;y>y0+8;y-=11.5){b.lathe([[R,y],[R+.22,y],[R+.22,y],[R+.22,y+.6],[R+.22,y+.6],[R,y+.6]],20,'iron');for(const q of[[0,1],[0,-1],[1,0],[-1,0]])b.box([q[0]*(R+.01),y-5,q[1]*(R+.01)],[q[0]?.10:.42,.75,q[1]?.10:.42],'brass');}
    b.tube([[w*.33,y0,w*.10],[w*.33,y1-1,w*.10]],.32,10,'copper');return;}
   b.tube([[w*.16,y0,w*.14],[w*.16,y1-1,w*.14]],.55,12,'copper');for(let y=y1-6;y>y0+20;y-=12.5)b.lathe([[.55,y],[.80,y],[.80,y],[.80,y+.5],[.80,y+.5],[.55,y+.5]].map(p=>p),12,'brass');
   // stair in flights between landings
   for(let y=y1-2.4,i=0;y>y0+30&&i<9;y-=6.25,i++){const s=i%2?1:-1,r=w*.30;b.box([0,y-6.25,-s*r],[w*.34,.08,1.1],'iron');b.bar([-.8,y,s*r],[-.8,y-6.25,-s*r],.10,.42,'iron');b.bar([.8,y,s*r],[.8,y-6.25,-s*r],.10,.42,'iron');for(let j=1;j<14;j++)b.box([0,y-6.25*j/14,mix(s*r,-s*r,j/14)],[.8,.035,.17],'iron');}});return b;},
 // deck from a to b (level), w wide: planks over cross beams on two riveted girders with an arched lower edge
 deck(b,a,c,w,o={}){const{x,l,z}=HB.frame(a,c),at=(t,s,y)=>V.add(V.add(V.mix(a,c,t),V.mul(x,s)),[0,y,0]),n=Math.round(l/3);
  b.quad(at(0,-w/2,0),at(1,-w/2,0),at(1,w/2,0),at(0,w/2,0),[0,1,0],'planks',1,l,w);b.quad(at(0,-w/2,-.18),at(1,-w/2,-.18),at(1,w/2,-.18),at(0,w/2,-.18),[0,-1,0],'planks',.6,l,w);
  for(const s of[1,-1]){b.bar(at(0,s*w/2,-.09),at(1,s*w/2,-.09),.24,.34,'iron');const g=s*w*.40;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,d=t=>1.1+(o.arch??2.6)*Math.pow(abs(2*t-1),2.4);b.bar(at(t0,g,-.45),at(t1,g,-.45),.60,.10,'iron');b.bar(at(t0,g,-d(t0)-.3),at(t1,g,-d(t1)-.3),.60,.14,'iron');
    const A=at(t0,g,-.45),B=at(t1,g,-.45),C=at(t1,g,-d(t1)-.3),D=at(t0,g,-d(t0)-.3);for(const q of[1,-1])b.quad(A,B,C,D,V.mul(x,q),'plate',.95,l/n,d(t0),i*l/n,0);b.bar(at(t0,g+s*.12,-.45),at(t0,g+s*.12,-d(t0)-.3),.10,.16,'iron');}}
  for(let i=0;i<=n;i++)b.beam(at(i/n,-w/2,-.42),at(i/n,w/2,-.42),.24,.42,'iron',.8);
  if(o.rail!==false)for(const s of[1,-1]){const gaps=(o.gaps||[]).filter(g=>g[0]===s).map(g=>[g[1],g[2]]).sort((p,q)=>p[0]-q[0]);let t=0;for(const[g0,g1]of[...gaps,[1,1]]){if(g0-t>.01)b.rail([at(t,s*(w/2-.15),0),at(g0,s*(w/2-.15),0)]);t=g1;}}
  // pipes under the edge, a pair of rails for the crane
  b.tube([at(0,w*.5+.35,-.7),at(1,w*.5+.35,-.7)],.26,8,'copper');b.tube([at(0,w*.5+.30,-1.25),at(1,w*.5+.30,-1.25)],.15,6,'verdigris');
  if(o.track)for(const s of[-1.6,1.6])b.bar(at(0,s,.07),at(1,s,.07),.12,.14,'steel');return b;},
 // lamp post with an arm on both sides; returns where the lamps hang
 lamp(b,p,h=6.2,arms=2){const L=[];b.at(M.tr(...p),b=>{b.lathe([[.34,0],[.34,.25],[.34,.25],[.20,.45],[.13,.9],[.10,1.2],[.10,1.2],[.15,1.25],[.15,1.35],[.09,1.45],[.065,h-.5],[.065,h-.5],[.12,h-.4],[.05,h]],12,'iron');
   for(let i=0;i<arms;i++){const s=i?-1:1;b.tube([[0,h-.5,0],[s*.35,h+.05,0],[s*.85,h+.12,0],[s*1.05,h-.18,0]],.045,6,'iron');b.at(M.tr(s*1.05,h-.95,0),b=>{b.lathe([[.02,.80],[.10,.74],[.10,.74],[.30,.55],[.34,.50]],12,'brass');b.lathe([[.27,.48],[.27,.48],[.20,.04],[.20,.04]],8,'lampglass');b.lathe([[.21,.04],[.21,0],[.21,0],[.06,-.06],[.01,-.14]],10,'brass');});L.push(V.add(p,[s*1.05,h-.70,0]));}});return L;},
 // mooring mast: tapering lattice, gallery with railing, a head that turns with the ship, a cup that holds the spindle. Cup at (0,h,side)
 mast(b,p,h,dir=[0,0,1]){b.at(M.tr(...p),b=>{b.truss([0,0,0],[0,h-6,0],7.5,7.5,4.6,'iron',{w2:2.9,h2:2.9,c:.34,d:.17,up:[0,0,1]});for(const[y,r]of[[h*.45,4.4],[h-6,3.9]]){b.lathe([[0,y],[r,y],[r,y],[r,y+.22],[r,y+.22],[0,y+.22]],24,'planks');const P=[];for(let i=0;i<=16;i++){const a=i/16*TAU;P.push([(r-.12)*sin(a),y+.22,(r-.12)*cos(a)]);}b.rail(P,1.1,'iron',1.7);for(let i=0;i<8;i++){const a=i/8*TAU;b.bar([1.7*sin(a),y-2.2,1.7*cos(a)],[r*.95*sin(a),y,r*.95*cos(a)],.12,.16,'iron');}}
   b.lathe([[1.7,h-5.8],[1.7,h-4.6],[1.7,h-4.6],[1.25,h-4.2],[1.05,h-2.6],[1.05,h-2.6],[1.30,h-2.5],[1.30,h-1.9],[1.30,h-1.9],[.9,h-1.5],[.9,h+.9],[.9,h+.9],[1.1,h+1.0],[.8,h+1.5],[.12,h+2.3],[.05,h+5.8]],20,'brass');
   b.at(M.mul(M.tr(0,h,0),M.mul(M.ry(Math.atan2(dir[0],dir[2])),M.rx(PI/2))),b=>b.lathe([[.45,.3],[.45,1.3],[.45,1.3],[.62,1.6],[.95,2.4],[1.02,2.4],[1.02,2.4],[.70,1.5],[.5,1.35],[.01,1.3]],20,'steel'));
   b.tube([[1.2,.3,1.2],[.9,h*.5,.9],[.6,h-5.9,.6]],.14,6,'copper');});return b;},
 // steam crane: turning house with a boiler, lattice boom, rope; hook at the returned place
 crane(b,p,yaw,o={}){const B=o.boom||17,e=rad(o.el||48),drop=o.drop||9;const m=M.mul(M.tr(...p),M.ry(yaw));b.at(m,b=>{b.lathe([[2.3,0],[2.3,.5],[2.3,.5],[1.7,.7],[1.5,1.5],[1.5,1.5],[2.1,1.6],[2.1,1.85],[2.1,1.85],[0,1.85]],24,'iron');
   b.box([0,3.2,1.0],[1.55,1.35,2.3],'plate');b.box([0,4.62,1.0],[1.8,.10,2.6],'copper');b.box([0,2.9,4.0],[1.7,1.0,.75],'iron');for(const s of[1,-1])b.box([s*1.56,3.6,.3],[.03,.55,.75],'carwin');
   b.at(M.tr(0,1.85,2.3),b=>b.lathe([[.75,2.6],[.75,4.6],[.75,4.6],[.3,5.1],[.3,7.2],[.3,7.2],[.42,7.3],[.42,7.7],[.42,7.7],[.3,7.7]],16,'copper'));
   const T=[0,2.4+B*sin(e),-1.4-B*cos(e)],F=[0,2.4,-1.4];b.truss(F,T,1.5,1.2,1.7,'iron',{w2:.45,h2:.45,c:.12,d:.07,plates:false,up:[1,0,0]});b.at(M.mul(M.tr(...T),M.rz(PI/2)),b=>b.lathe([[0,-.14],[.55,-.14],[.55,-.14],[.45,-.05],[.45,.05],[.55,.14],[.55,.14],[0,.14]],18,'brass'));
   for(const s of[.35,-.35]){b.tube([[s,4.7,3.2],[s*.4,T[1]+.1,T[2]]],.035,4,'steel');b.tube([[s,4.7,3.2],[s,3.2,4.3]],.05,4,'steel');}
   for(const s of[.07,-.07])b.tube([V.add(T,[s,-.3,-.45]),V.add(T,[s,-drop,-.45])],.022,4,'steel');b.at(M.tr(T[0],T[1]-drop,T[2]-.45),b=>{b.lathe([[.02,.35],[.28,.25],[.28,-.25],[.02,-.35]],12,'brass');b.tube([[0,-.3,0],[0,-.75,0],[.18,-.95,0],[.2,-1.15,0],[0,-1.3,0],[-.18,-1.15,0]],.055,6,'steel');});});
  const T=[0,2.4+B*sin(e)-drop-1.2,-1.85-B*cos(e)];return M.pt(m,T);},
 // crate with a frame of battens, iron corners
 crate(b,p,s,yaw=0){const[x,y,z]=s;b.at(M.mul(M.tr(...p),M.ry(yaw)),b=>{b.box([0,y,0],[x,y,z],'crate',1,'y');const t=.05+.03*y;for(const i of[1,-1])for(const j of[1,-1]){b.box([i*x,y,j*z],[t,y+.02,t],'wood');b.box([0,y+j*(y-t),i*z],[x,t,t*.8],'wood');b.box([i*x,y+j*(y-t),0],[t*.8,t,z],'wood');}for(const i of[1,-1])b.bar([-x+t,2*t,i*(z+.02)],[x-t,2*y-2*t,i*(z+.02)],2*t,.06,'wood');});return b;},
 barrel(b,p,r=.42,h=1.15){b.at(M.tr(...p),b=>{b.lathe([[0,h],[r*.88,h],[r*.88,h],[r,h*.68],[r*1.03,h*.5],[r,h*.32],[r*.88,0]],14,'wood');for(const y of[.12,.36,.64,.88])b.lathe([[r*(.93+.09*sin(y*PI)),h*y-.03],[r*(.95+.09*sin(y*PI)),h*y+.03]],14,'iron');});return b;},
 bollard(b,p){b.at(M.tr(...p),b=>b.lathe([[.42,0],[.42,.12],[.42,.12],[.26,.2],[.22,.75],[.40,.9],[.42,1.05],[.30,1.16],[.01,1.2]],14,'iron'));return b;},
 // winch: drum with rope between two cheeks, toothed wheel, hand wheel
 winch(b,p,yaw=0){b.at(M.mul(M.tr(...p),M.ry(yaw)),b=>{for(const s of[1,-1]){b.box([s*1.0,.7,0],[.07,.7,.6],'iron');}b.at(M.mul(M.tr(-.9,1.05,0),M.rz(-PI/2)),b=>{b.lathe([[.62,0],[.62,.08],[.62,.08],[.40,.1],[.46,.3],[.46,1.5],[.40,1.7],[.62,1.72],[.62,1.8]],20,'rope');b.lathe([[0,1.98],[.85,1.98],[.85,1.98],[.85,2.12],[.85,2.12],[0,2.12]],36,'brass');});});return b;},
 // gangway from a to c with a railing and a canopy of linen on hoops
 gangway(b,a,c,w=2.2){const{x}=HB.frame(a,c),at=(t,s,y)=>V.add(V.add(V.mix(a,c,t),V.mul(x,s)),[0,y,0]),l=V.len(V.sub(c,a));b.quad(at(0,-w/2,0),at(1,-w/2,0),at(1,w/2,0),at(0,w/2,0),[0,1,0],'planks',1,l,w);b.quad(at(0,-w/2,-.1),at(1,-w/2,-.1),at(1,w/2,-.1),at(0,w/2,-.1),[0,-1,0],'planks',.6,l,w);
  for(const s of[1,-1]){b.truss(at(0,s*w/2,.35),at(1,s*w/2,.35),.16,1.3,1.6,'iron',{c:.07,d:.045,plates:false});b.bar(at(0,s*w/2,1.05),at(1,s*w/2,1.05),.10,.08,'brass');}
  const n=Math.round(l/2.4),arc=(t,q)=>{const g=q*PI;return at(t,cos(g)*w/2,1.05+1.0+sin(g)*.75);};for(let i=0;i<=n;i++){const P=[at(i/n,w/2,1.05)];for(let j=0;j<=8;j++)P.push(arc(i/n,j/8));P.push(at(i/n,-w/2,1.05));b.tube(P,.035,5,'brass');}b.sheet((u,v)=>{const p=arc(u,mix(.12,.88,v)),f=(u*n)%1;p[1]-=.10*4*f*(1-f)*(sin(v*PI));return p;},n*4,8,'awning',1,l,w*1.3);return b;},
 // the harbour master's house: eight sides of iron and glass under a cupola of copper, a signal arm above
 house(b,p,r=3.6){b.at(M.tr(...p),b=>{b.lathe([[r+.3,0],[r+.3,.35],[r+.3,.35],[r,.4],[r,1.5]],8,'carplank');b.lathe([[r,1.5],[r,3.5]],8,'carwin');b.lathe([[r,3.5],[r,4.1],[r,4.1],[r+.55,4.2],[r+.55,4.4],[r+.55,4.4],[r*.98,4.7],[r*.93,5.6],[r*.72,6.7],[r*.38,7.5],[r*.20,7.9],[r*.20,7.9],[r*.20,9.0],[r*.20,9.0],[r*.32,9.1],[r*.18,9.6],[.05,10.4],[.04,13]],24,'verdigris');for(let i=0;i<8;i++){const a=(i)/8*TAU;b.bar([r*1.01*sin(a),.3,r*1.01*cos(a)],[r*1.01*sin(a),4.2,r*1.01*cos(a)],.18,.18,'brass');}});return b;},
 // signal mast with three lamps under hoods; gives their places
 signal(b,p,h=11){const L=[];b.at(M.tr(...p),b=>{b.truss([0,0,0],[0,h,0],.9,.9,1.3,'iron',{w2:.45,h2:.45,c:.08,d:.05,plates:false,up:[0,0,1]});for(let i=0;i<3;i++){const y=h-1.0-i*1.25;b.box([0,y,.5],[.42,.5,.12],'iron');b.at(M.mul(M.tr(0,y,.62),M.rx(PI/2)),b=>{b.lathe([[.36,0],[.36,.5],[.33,.5],[.33,.02]],16,'iron');b.lathe([[.01,.12],[.2,.10],[.30,.02]],14,'siglens');});L.push(V.add(p,[0,y,.80]));}b.lathe([[.5,h],[.5,h+.1],[.5,h+.1],[.05,h+.5],[.03,h+2.2]],10,'brass');});return L;}
};
