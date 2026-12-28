// ---------- S4 the great engine: the works as numbers ----------
// Everything that moves is reckoned from ONE shaft: the crankshaft on the right. It turns once in 96 pictures, dead points at 1952 + 96k; the great wheel sends a tooth home every 16 pictures, all wheels behind it every 8 (l2/notes/beat.md). Nothing here draws; l2/test_engine.mjs checks it.
// Own frame of the engine: origin on the axis of the main shaft at water level, y up, -z the way she flies in, +x her right. ENG.W puts it into the world.
//  ENG.WH      wheels {id, m module, z teeth, r pitch radius, b width, a axis, u,v (v = a x u), c centre, w turns per crank turn (sign: right hand round a), ph phase, style, mat, from}
//  ENG.ang(q,n)   angle of a wheel (or shaft) at picture n     ENG.mat(q,n)  its matrix (tooth 0 lies on local +x, axis = local +z)
//  mesh rule: at the point of contact a tooth of one stands in the middle of a gap of the other, both rims run the same way with the same speed; bevels too
const ENG=(()=>{
 const E={FL:3.6/* floor of the halls: the city's ground lies at 3.2 under it */,C:[404.8,0,-1415.4],T:96,N0:1952,RISE:1995,WH:[],BY:{},SH:[],LINK:[],TOWER:{h:46,wall:4,top:172},NAVE:{h:42,z0:46,z1:214,top:66}};
 {const f=[-sin(rad(3)),0,-cos(rad(3))]/* a little left of north: the sun of 2150-2300 then stands behind the great wheel, right of its axle */,z=V.mul(f,-1),x=[-f[2],0,f[0]];E.W=M.basis(x,[0,1,0],z,E.C);E.fwd=f;}
 const dir=(q,t)=>V.add(V.mul(q.u,cos(t)),V.mul(q.v,sin(t))),X=[1,0,0],Y=[0,1,0],Z=[0,0,1];E.dir=dir;
 const angOf=(q,d)=>Math.atan2(V.dot(d,q.v),V.dot(d,q.u));
 const put=o=>{const a=V.norm(o.a),u=V.norm(o.u||(abs(a[1])>.9?X:V.cross(Y,a)));const q={style:'spoke',mat:'brass',k:0,...o,a,u,v:V.cross(a,u),r:o.m*o.z/2};q.b=o.b||max(.1,q.r*.075);E.WH.push(q);E.BY[q.id]=q;return q;};
 // child c on parent p, touching where the parent's direction dp (from its centre) and the child's direction dc (from its own centre) meet
 const bite=(p,o,dp,dc)=>{const c=put({...o,m:o.m||p.m}),s=V.dot(V.cross(p.a,dp),V.cross(c.a,dc))>0?1:-1,tp=angOf(p,dp),tc=angOf(c,dc);c.w=s*p.w*p.z/c.z;c.ph=tc+s*((p.ph-tp)*p.z+PI)/c.z;c.from=p.id;E.LINK.push({p,c,dp,dc,s});return c;};
 // spur wheel beside p, towards the angle g (degrees in the parent's own u,v); dz: shifted along the axis is not allowed, they lie in one plane
 E.spur=(p,id,z,g,o={})=>{const d=dir(p,rad(g)),r=p.m*z/2;return bite(p,{id,z,a:p.a,u:p.u,b:p.b*.92,...o,m:p.m,c:V.mad(p.c,d,p.r+r)},d,V.mul(d,-1));};
 // bevel wheel: the axis of the child stands square on the parent's; e: direction from the parent's centre to the point of contact, which is also the child's axis
 E.bevel=(p,id,z,e,o={})=>{const r=p.m*z/2,sd=o.side||1,P=V.mad(p.c,e,p.r),a=o.a||e,c=V.mad(P,p.a,sd*r);p.bev=1;const ap=V.mad(p.c,p.a,sd*r);p.apex=sd*r;return bite(p,{id,z,style:'bevel',bev:1,b:p.b,...o,m:p.m,a,c,apex:V.dot(V.sub(ap,c),V.norm(a))},e,V.mul(p.a,-sd));};
 // another wheel on the same shaft, moved by d along the axis; home: a tooth of it points there on the beat (picture 1952)
 E.on=(p,id,m,z,d,o={})=>{const c=put({id,m,z,a:p.a,u:p.u,...o,c:V.mad(p.c,p.a,d)});c.w=p.w;c.ph=o.home?angOf(c,V.norm(o.home)):p.ph;c.same=p.id;return c;};
 const shaft=(id,q,a,b,r,o={})=>E.SH.push({id,q,a,b,r,...o});
 E.ang=(q,n)=>q.ph+TAU*q.w*(n-E.N0)/E.T;
 E.mat=(q,n)=>M.mul(M.basis(q.u,q.v,q.a,q.c),M.rz(E.ang(q,n)));

 // ---- the drive: crankshaft right -> wheel of 24 m -> pinion -> GREAT WHEEL (60 m)
 const KX=33.5,KY=4.3,G1={x:0,y:44,z:30};E.CR={x:KX,y:KY,r:2.5,L:9.5,z0:58,dz:12.5,N:12};
 const gx=19,gy=G1.y-sqrt(38*38-gx*gx);   // pinions of the great wheel, low on both sides
 const cr=put({id:'crankR',m:.5,z:18,a:Z,u:X,c:[KX,0,36.5],b:1.5,style:'pinion',mat:'steel'});cr.w=1;cr.ph=0;{const dy=-sqrt(16.5**2-(KX-gx)**2);cr.c[1]=gy+dy;E.CR.y=cr.c[1];}
 const at=(p,c)=>rad(0)+Math.atan2(V.dot(V.sub(c,p.c),p.v),V.dot(V.sub(c,p.c),p.u))*180/PI;
 const q1=E.spur(cr,'driveR',48,at(cr,[gx,gy,36.5]),{b:1.3,style:'spoke',k:6,mat:'green'});
 const g0=E.on(q1,'pinR',1,16,-6.5,{b:3.1,home:[-gx,G1.y-gy,0],style:'pinion',mat:'steel'});
 const g1=E.spur(g0,'great',60,at(g0,[0,G1.y,G1.z]),{b:2.8,style:'great',k:8,mat:'brass'});
 // the left engines hang on the same wheel: same numbers, their crank angle follows from it
 const g2=E.spur(g1,'pinL',16,at(g1,[-gx,gy,G1.z]),{b:3.1,style:'pinion',mat:'steel'}),q2=E.on(g2,'driveL',.5,48,6.5,{b:1.3,k:6,mat:'green'}),cl=E.spur(q2,'crankL',18,at(q2,[-KX,E.CR.y,36.5]),{b:1.5,style:'pinion',mat:'steel'});
 // ---- the great wheel's axle -> bevels -> MAIN SHAFT, straight up through the tower
 const b1=E.on(g1,'axleBevel',.4,60,-24,{b:1.7,style:'bevel',bev:1,mat:'green',k:8}),b2=E.bevel(b1,'mainBevel',30,[0,-1,0],{side:-1,a:Y,mat:'steel',b:1.7,k:0});
 const storey=(id,m,z,y,o)=>E.on(b2,id,m,z,y-b2.c[1],o),P=(p,id,z,deg,o)=>{const g=rad(deg),c=V.mad(p.c,[-cos(g),0,-sin(g)],p.r+p.m*z/2);return E.spur(p,id,z,at(p,c),o);};   // deg: 0 = left of the shaft (-x), 90 = ahead (-z), 180 = right, 270 = behind: the way she goes round
 const s1=storey('storey1',.5,60,62,{b:1.3,k:6,style:'curved',mat:'brass'}),s1a=P(s1,'s1a',36,176,{k:5,mat:'iron'}),s1b=P(s1,'s1b',26,228,{k:5,mat:'brass',style:'holes'});
 const s2=storey('storey2',.6,60,90,{b:1.4,k:8,style:'spoke',mat:'green'}),s2a=P(s2,'s2a',40,300,{k:6,style:'curved',mat:'brass'}),s2b=P(s2,'s2b',24,20,{k:5,style:'holes',mat:'iron'});
 const s3=storey('storey3',.45,60,119,{b:1.3,k:6,style:'curved',mat:'brass'}),s3a=P(s3,'s3a',48,62,{k:6,mat:'green'}),s3b=P(s3,'s3b',34,124,{k:5,style:'holes',mat:'brass'});
 const s4=storey('storey4',.56,60,148.5,{b:1.4,k:8,mat:'green'}),s4a=P(s4,'s4a',32,180,{k:5,style:'curved',mat:'brass'}),s4b=P(s4,'s4b',36,100,{k:6,mat:'brass'});
 // small wheels on the shafts of the side wheels, each with its own little train
 const t1=E.on(s1a,'t1',.24,36,4.5,{b:.6,style:'pinion',mat:'steel'}),t1a=P(t1,'t1a',64,200,{k:6,mat:'brass'}),t1b=P(t1a,'t1b',20,250,{style:'pinion',mat:'steel'});
 const t2=E.on(s2a,'t2',.24,40,-5,{b:.6,k:0,style:'pinion',mat:'steel'}),t2a=P(t2,'t2a',56,330,{k:6,mat:'brass'});
 // ---- ahead (wall -z): a cross shaft from the main shaft, a train of upright wheels, and in it the one RED-GOLD wheel
 const c1=storey('cross1',.48,30,101,{b:1.5,style:'bevel',bev:1,mat:'steel'}),c2=E.bevel(c1,'cross1b',30,[0,0,-1],{mat:'steel',b:1.5});
 const f1=E.on(c2,'front1',.62,60,30,{b:1.4,k:8,style:'curved',mat:'green'});   // stands at z about -37
 const U=(p,id,z,deg,o)=>{const g=rad(deg),c=V.add(p.c,V.mul(V.add(V.mul(E.right(p),cos(g)),[0,sin(g),0]),p.r+p.m*z/2));return E.spur(p,id,z,at(p,c),o);};   // deg as seen from inside the tower: 0 = right, 90 = up
 E.right=p=>{const k=abs(p.a[2])>.9?(p.c[2]<0?X:[-1,0,0]):(p.c[0]>0?Z:[0,0,-1]);return k;};
 const rg=U(f1,'redgold',24,240,{b:1.5,k:7,style:'gem',mat:'redgold'}),f2=U(rg,'front2',36,196,{k:6,mat:'brass'}),f3=U(f1,'front3',28,-32,{k:5,style:'holes',mat:'brass'}),f4=U(f3,'front4',42,-68,{k:6,mat:'iron'}),f5=U(f1,'front5',32,128,{k:6,mat:'brass'}),f6=U(f1,'front6',18,48,{style:'holes',k:5,mat:'steel'}),f7=U(f6,'front7',32,72,{k:6,style:'curved',mat:'iron'});
 const f8=E.on(f4,'front8',.24,42,-1.9,{b:.6,style:'pinion',mat:'steel'}),f9=U(f8,'front9',84,158,{b:.55,k:6,mat:'brass'}),f10=E.on(f2,'front10',.24,36,-1.9,{b:.6,style:'pinion',mat:'steel'}),f11=U(f10,'front11',76,104,{b:.55,k:6,style:'curved',mat:'brass'});
 // ---- right (wall +x): cross shaft high up, the wheel of the clock, the escape wheel and the pendulum of 40 m
 const d1=storey('cross2',.48,30,131,{b:1.5,style:'bevel',bev:1,mat:'steel'}),d2=E.bevel(d1,'cross2b',30,[1,0,0],{mat:'steel',b:1.5});
 const e1=E.on(d2,'right1',.54,60,32,{b:1.4,k:8,mat:'brass'}),e2=U(e1,'right2',34,200,{k:5,style:'holes',mat:'green'}),e3=U(e1,'right3',44,-38,{k:6,style:'curved',mat:'brass'}),e4=U(e3,'right4',30,-80,{k:5,mat:'iron'}),e5=U(e2,'right5',52,262,{k:6,mat:'brass'}),e6=U(e1,'right6',28,62,{k:5,mat:'brass',style:'holes'});
 // ---- left (wall -x): the crown of the cross shaft to the right drives a second one, opposite (at right angles the two bevels would bite each other)
 const l0=E.bevel(d1,'cross3b',30,[-1,0,0],{mat:'steel',b:1.5}),l1=E.on(l0,'left1',.5,60,31,{b:1.4,k:8,style:'curved',mat:'brass'}),l2=U(l1,'left2',36,58,{k:6,mat:'green'}),l3=U(l1,'left3',48,200,{k:6,mat:'iron'}),l4=U(l3,'left4',28,104,{k:5,style:'holes',mat:'brass'}),l5=U(l2,'left5',44,-22,{k:6,style:'curved',mat:'brass'}),l6=U(l1,'left6',20,-68,{k:5,style:'holes',mat:'steel'}),l7=U(l6,'left7',52,-34,{k:6,mat:'brass'}),l8=U(l3,'left8',36,285,{k:5,mat:'brass'});
 // ---- behind (over the arch to the nave): the crown of the cross shaft ahead drives one back
 const h0=E.bevel(c1,'cross4b',30,[0,0,1],{mat:'steel',b:1.5}),h1=E.on(h0,'back1',.54,60,31,{b:1.4,k:8,mat:'green'}),h2=U(h1,'back2',30,205,{k:5,style:'holes',mat:'brass'}),h3=U(h2,'back3',40,112,{k:6,style:'curved',mat:'iron'}),h4=U(h1,'back4',26,-25,{k:5,mat:'brass'}),h5=U(h4,'back5',40,50,{k:6,mat:'brass'}),h6=U(h1,'back6',36,80,{k:6,style:'curved',mat:'brass'}),h8=U(h6,'back8',44,38,{k:6,mat:'iron'}),h9=U(h6,'back9',52,152,{k:7,mat:'brass'}),h7=U(h2,'back7',28,268,{k:5,mat:'green'});
 // pendulum: 384 pictures there and back, so its length follows: g (T/2 pi)^2 = 40.7 m to the middle of the bob
 E.PEN={p:[33.5,140.6,0],T:384,L:9.81*(384/30/TAU)**2,A:rad(10.5),axis:[1,0,0]};
 E.pend=n=>E.PEN.A*cos(TAU*(n-E.N0)/E.PEN.T);
 // ---- shafts
 for(const[s,q]of[[1,cr],[-1,cl]])shaft(s>0?'crankR':'crankL',q,[s*KX,cr.c[1],34],[s*KX,cr.c[1],E.CR.z0+(E.CR.N-1)*E.CR.dz+5],.42,{crank:1});
 for(const q of[g0,g2])shaft(q.id,q,V.add(q.c,[0,0,-3]),V.add(q.c,[0,0,10]),.75);
 shaft('axle',g1,[0,G1.y,34],[0,G1.y,4.4],1.35);shaft('main',b2,[0,-3,0],[0,164,0],1.7,{main:1});
 shaft('cross1',c2,V.add(c2.c,[0,0,1.5]),[0,c2.c[1],-42],.62);shaft('cross2',d2,V.add(d2.c,[-1.5,0,0]),[42,d2.c[1],0],.62);
 shaft('cross3',l0,V.add(l0.c,[1.5,0,0]),[-42,l0.c[1],0],.62);shaft('cross4',h0,V.add(h0.c,[0,0,-1.5]),[0,h0.c[1],42],.62);
 for(const[q,a,b]of[[s1a,-3,9],[s1b,-3,4],[s2a,-8,4],[s2b,-4,4],[s3a,-4,4],[s3b,-4,4],[s4a,-4,4],[s4b,-4,4],[t1a,-3,3],[t1b,-3,3],[t2a,-3,3]])shaft(q.id,q,V.mad(q.c,q.a,a),V.mad(q.c,q.a,b),q.m>.4?.45:.24);
 for(const q of[rg,f2,f3,f4,f5,f6,f7,f9,f11,e2,e3,e4,e5,e6,l2,l3,l4,l5,l6,l7,l8,h2,h3,h4,h5,h6,h7,h8,h9]){const w=abs(q.a[2])>.9?[0,0,Math.sign(q.c[2])]:[Math.sign(q.c[0]),0,0],o=42-abs(V.dot(q.c,w));shaft(q.id,q,V.mad(q.c,w,-(q.m<.3?1:2.4)),V.mad(q.c,w,o),q.m>.4?.42:.24);}
 // crank k of side s: angle of its crank pin about +z, height of its crosshead. Six and six make one even wave
 E.crank=(s,k,n)=>{const q=s>0?cr:cl,a=E.ang(q,n)+PI/2+k*rad(150),c=E.CR,x=c.r*cos(a),y=c.r*sin(a);return{a,z:c.z0+k*c.dz,pin:[s*KX+x,c.y+y],head:c.y+y+sqrt(c.L*c.L-x*x)};};
 // tooth: involute, pressure angle 20 degrees. half(z, rho/m) = half the angle of a tooth at that radius, in radians; bl: play
 E.PA=rad(20);E.AD=.95;E.DE=1.2;const inv=a=>Math.tan(a)-a;
 E.half=(z,rho,bl=.03)=>{const rb=z/2*cos(E.PA),a=rho>rb?Math.acos(rb/rho):0;return max(0,PI/(2*z)-bl/z+inv(E.PA)-inv(a));};
 // governor: balls fly out with the speed of their spindle and breathe a little with the load
 E.gov=(n,s=0)=>rad(38)+rad(3)*sin(TAU*n/(E.T*2)+s);
 // her way (a proposal: l2/src/10_way.js wins). Through the nave between the engines, through the great wheel, once round the main shaft, out ahead at 150 m
 const RAW=[[0,41,304],[0,41,262],[0,41,220],[0,41,180],[-1,41.5,145],[-4,42.5,110],[-9,44,76],[-14,46,46],[-17,47.6,30],[-21.5,50,13]];
 for(let g=8;g<=352;g+=16){const t=rad(g);RAW.push([-24.5*cos(t),51.5+94*g/360,-24.5*sin(t)]);}RAW.push([-22.5,148.5,-15],[-17,150.5,-33],[-10,151.5,-50],[-4,152,-68],[-1,152.5,-86]);
 const PT=[];{const n=RAW.length;for(let i=1;i<n-2;i++)for(let k=0;k<20;k++)PT.push(spline([0,1,2,3].map(j=>[j-1,...RAW[i-1+j]]),k/20));for(let r=0;r<60;r++)for(let i=1;i<PT.length-1;i++)PT[i]=V.mix(PT[i],V.mul(V.add(PT[i-1],PT[i+1]),.5),.5);}
 const LEN=[0];for(let i=1;i<PT.length;i++)LEN.push(LEN[i-1]+V.len(V.sub(PT[i],PT[i-1])));
 const s0=0,s1_=LEN[LEN.length-1]-8;E.wayLen=s1_;
 const pos=x=>{x=clamp(x,0,LEN[LEN.length-1]-1e-6);let a=0,b=LEN.length-1;while(b-a>1){const c=a+b>>1;LEN[c]<=x?a=c:b=c;}return V.mix(PT[a],PT[b],(x-LEN[a])/(LEN[b]-LEN[a]));};
 E.way=n=>{const x=s0+(s1_-s0)*(n-1950)/750,p=pos(x),d=V.norm(V.sub(pos(x+3),pos(x-3))),d1=V.norm(V.sub(pos(x+9),pos(x+5))),d0=V.norm(V.sub(pos(x-5),pos(x-9)));return{p,d,turn:Math.asin(clamp(d0[0]*d1[2]-d0[2]*d1[0],-1,1))};};
 // the spokes of the great wheel stand so that the middle of a gap is where she flies through
 {const g=E.BY.great;let n=1950;while(E.way(n).p[2]>g.c[2]&&n<2700)n+=.25;const p=E.way(n).p;g.arm=Math.atan2(V.dot(V.sub(p,g.c),g.v),V.dot(V.sub(p,g.c),g.u))-E.ang(g,n)-PI/g.k;E.through=n;}
 return E;})();
