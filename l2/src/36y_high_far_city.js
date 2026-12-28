// ---------- STAND-IN for the high air: the city far below, small, until the real ground plan can be seen from up here. Roofs, chimneys and towers that stand out of the morning mist ----------
L2.add({id:'high_far_city',from:3400,to:4400,init(){const G=()=>L2.geo(),m=L2.M,R=rng(77),
  house=G().box([-.5,0,-.5],[.5,.72,.5],m.brick,.4),roof=G().tri(0,0,0),w=[[-.54,.72],[0,1],[.54,.72]];roof.i.length=0;
  for(const s of[1,-1])roof.quad([s*.54,.70,s*.54],[s*.54,.70,-s*.54],[0,1,-s*.54],[0,1,s*.54],m.slate,.5);for(const s of[1,-1]){const n=[0,0,s],a=roof.p([-.5*s,.7,.5*s],n,0,0,m.brick,.5),b=roof.p([.5*s,.7,.5*s],n,1,0,m.brick,.5),c=roof.p([0,1,.5*s],n,.5,1,m.brick,.5);roof.tri(a,b,c);}
  const ch=G().cyl([0,0,0],[0,1,0],.055,.036,18,m.brick,.35).cyl([0,.975,0],[0,1.0,0],.046,.046,18,m.stone,.5),
   tower=G().box([-.09,0,-.09],[.09,.78,.09],m.stone,.6).box([-.105,.74,-.105],[.105,.80,.105],m.copper,.4).box([-.085,.80,-.085],[.085,.90,.085],m.stone,.6).cyl([0,.90,0],[0,1.02,0],.095,.004,12,m.verdigris,.5),
   hs=[],cs=[],ts=[];
  for(let i=0;i<5200;i++){const x=1100-R()*3600,z=-250-R()*3100,d=Math.hypot(x+560,z+1240);if(d<90)continue;const a=(floor(R()*2)*90+14*noise1(x*.002+z*.0013))*PI/180,w=14+R()*22,h=14+R()*R()*30;hs.push({m:M.mul(M.tr(x,0,z),M.mul(M.ry(a),M.sc(w,h,w*(.7+R())))),k:[R(),0,0,0]});}
  const P=[];for(let i=0;i<150;i++){const x=1000-R()*3300,z=-300-R()*2900,h=62+R()*R()*95;cs.push({m:M.mul(M.tr(x,0,z),M.sc(h,h,h)),k:[R(),0,0,0]});if(i<34)P.push([x,h,z,R()]);}
  for(let i=0;i<34;i++){const x=900-R()*3000,z=-300-R()*2800,h=70+R()*70;ts.push({m:M.mul(M.tr(x,0,z),M.mul(M.ry(R()*3),M.sc(h,h,h))),k:[R(),0,0,0]});}ts.push({m:M.mul(M.tr(-560,0,-1240),M.sc(235,235,235)),k:[.5,0,0,0]});
  return{h:L2.mesh(house),r:L2.mesh(roof),c:L2.mesh(ch),t:L2.mesh(tower),hs:L2.set(hs,{cell:400}),cs:L2.set(cs,{cell:400}),ts:L2.set(ts,{cell:400}),P};},
 frame(n,c){const k=c.kit;c.inst(k.h,k.hs,{tint:[.62,.60,.62]});c.inst(k.r,k.hs,{tint:[.55,.6,.68]});c.inst(k.c,k.cs,{tint:[.6,.55,.55]});c.inst(k.t,k.ts,{tint:[.50,.46,.42]});
  for(const[x,h,z,s]of k.P)if(V.len(V.sub([x,h,z],c.eye))<2600)c.plume({p:[x,h,z],dir:[0,1,0],v:5,tau:.8,r0:2.2,r1:22,life:13,rate:1.1,rise:3.2,dens:.6,seed:900+s*90,col:s<.3?[.62,.58,.57]:[1,1,1]});}});
