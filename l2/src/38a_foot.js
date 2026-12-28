// ---------- level 2, S8: foot of the clock tower (y 4 to 40) and the square round it, 58 m wide to every side. Nobody is there ----------
(()=>{const T=KIT.M,K=KIT,N=NOON,tr=M.tr,put=N.put,ST=N.ST,GO={m:T.gold},Y=N.GY=4;
 const box=(w,h,d,x,y,z,o={m:T.stone})=>put(K.box(w,h,d,{bevel:min(.12,h*.2),...o}),x,y,z);
 N.foot=()=>{const f=new K.Geo();
  // one side: a gate with a wheel of bars over its doors, two high windows, rough blocks at the corners
  f.add(put(N.holed(38,36,10,N.archR(12,20,8.6),3.4,{...ST,pl:[2.9,1.35],seed:21},90),0,Y,19));f.add(put(K.arch(12,6,1.3,1.5,{seed:5}),0,Y+1.4+14,19.3));f.add(put(K.arch(15.6,7.8,.7,.6,{m:T.stone,seed:6}),0,Y+1.4+14,19.15));
  f.add(new K.Geo().quad([-6.2,Y,15.7],[6.2,Y,15.7],[6.2,Y+22,15.7],[-6.2,Y+22,15.7],{m:T.iron,ao:.6}));
  for(const d of[-1,1]){f.add(box(5.5,13.4,.35,d*2.85,Y+8,15.95,{m:T.copper,pl:[1.35,1.6]}));for(const y of[3,7.6,12.2])f.add(box(5.3,.28,.5,d*2.85,Y+y,16.05,{m:T.brass}));f.add(put(K.ball(.24,GO),d*.6,Y+7.2,16.35));
   f.add(put(K.window(3.4,13,{style:'arched',wall:T.stone,frame:T.verdigris,nx:2,ny:7,lit:0,deep:.3}),d*12.6,Y+9,19.42));f.add(box(4.6,.5,1.0,d*12.6,Y+8.6,19.4));
   for(let i=0;i<26;i++){const l=i%2?3.1:2.0;f.add(box(l,1.28,.5,d*(19.1-l/2),Y+2.6+i*1.33,19.05,{m:T.stone,seed:i*.31+d,bevel:.12}));}
   f.add(K.pipe([[d*8.6,Y+2,19.7],[d*8.6,Y+24,19.7],[d*11.5,Y+27,19.7],[d*11.5,Y+36.5,19.7],[d*11.5,Y+38.5,16]],.42,5,{m:T.copper}));}
  f.add(K.at(K.gear(30,.36,.5,8,'cross',{m:T.brass}),tr(0,Y+15.6,16.2)));f.add(box(12.2,.7,.8,0,Y+14.7,16.2,{m:T.iron}));
  for(let i=0;i<19;i++)f.add(box(1.0,.9,.9,-18+i*2,Y+33.6,19.3));f.add(box(39,.35,.6,0,Y+32.7,19.2,GO));
  const g=N.four(f);g.add(box(40.6,2.2,40.6,0,Y+1.1,0,{...ST}));g.add(box(40.2,1.1,40.2,0,Y+34.7,0));
  // steps
  for(let i=0;i<6;i++)g.add(box(44+(5-i)*2.2,.3,44+(5-i)*2.2,0,Y+.15+i*.3,0,{m:T.stone,pl:[2.4,1.1],bevel:.03}));return g;};
 // ---- the square: rings of light stone in the paving, a dial of rays, borders of grass. All flat and lying on each other in clear steps
 N.floor=()=>{const g=new K.Geo(),flat=(r0,r1,y,m,seg=96,from=0,to=TAU)=>g.add(K.lathe([[r1,y-.4],[r1,y],[r0,y]],{m,seg,from,to,pl:[1.6,.9]}));
  flat(0,57,Y+.06,T.cobble);flat(29.5,31.2,Y+.12,T.stone);flat(42,43,Y+.12,T.stone);flat(55.2,57,Y+.2,T.stone);
  for(let i=0;i<60;i++){const a=i/60*TAU,b=i%5===0;g.add(K.box(b?10.8:5,.12,b?1.3:.4,{m:T.stone,bevel:0}),M.mul(M.ry(a),tr(b?36.6:39.5,Y+.07,0)));}return g;};
 N.grass=()=>{const g=new K.Geo(),L=L2.M.leaf;for(let i=0;i<12;i++){const a=(i+.17)/12*TAU,b=(i+.83)/12*TAU;g.add(K.lathe([[53.6,Y+.1],[53.6,Y+.5],[45.6,Y+.5],[45.6,Y+.1]],{m:L,seg:10,from:a,to:b,hard:30}));}return g;};
 N.kerb=()=>{const g=new K.Geo();for(let i=0;i<12;i++){const a=(i+.15)/12*TAU,b=(i+.85)/12*TAU;for(const[r,q]of[[45.2,45.7],[53.5,54]])g.add(K.lathe([[q,Y],[q,Y+.62],[r,Y+.62],[r,Y]],{m:T.stone,seg:10,from:a,to:b,hard:30}));}return g;};
 N.tree=()=>{const R=rng(31),g=new K.Geo();g.add(K.tube([[0,0,0],[.12,2,.05],[0,3.8,0]],.26,{m:T.wood,seg:8,scale:t=>1-.45*t}));for(let i=0;i<13;i++){const a=i*2.4,q=i<9?1.5:.6;g.add(put(K.ball(1.15+.55*R(),{m:L2.M.leaf,seg:12,rows:7,seed:i}),q*cos(a),4.4+i*.24+R()*.5,q*sin(a)));}return g;};
 N.trees=()=>{const R=rng(8),L=[];for(let i=0;i<12;i++)for(let j=0;j<4;j++){const a=(i+.27+j*.153)/12*TAU,r=49.6+(j%2?1.4:-1.4),s=.95+.4*R();L.push({m:M.mul(N.B,M.mul(tr(r*cos(a),Y+.45,r*sin(a)),M.mul(M.ry(R()*TAU),M.sc(s,s*(.95+.2*R()),s)))),k:[R(),(R()-.5)*.5,0,0]});}return L;};
 N.lamp=()=>K.lampPost(5.2,'double');
 N.lamps=()=>Array.from({length:12},(_,i)=>{const a=(i+.0)/12*TAU+.0;return{m:M.mul(N.B,M.mul(tr(44*cos(a),Y+.1,44*sin(a)),M.ry(-a))),k:[i*.08,0,0,0]};});
 // a fountain at every corner: basin, bowl, small wheel; the water stands in it
 N.fountain=()=>K.join(K.lathe([[4.6,0],[4.7,.2],[4.5,.9],[4.75,1.0],[4.75,1.2],[4.2,1.2],[4.1,.5],[0,.5]],{m:T.stone,seg:40}),K.lathe([[.9,.5],[.6,.9],[.42,2.4],[.6,2.7],[1.9,3.1],[2.1,3.35],[1.9,3.35],[.3,3.05]],{m:T.verdigris,seg:28}),K.at(K.gear(20,.09,.14,5,'cross',{m:T.gold}),tr(0,4.1,0)));
 N.pool=()=>K.lathe([[4.15,.92],[0,.92]],{m:L2.M.water,seg:36});
 N.founts=()=>[0,1,2,3].map(i=>{const a=(i+.5)*PI/2;return M.mul(N.B,tr(36.5*cos(a),Y+.06,36.5*sin(a)));});
 L2.add({id:'S8 square',from:3000,to:5400,init(){const mk=L2.mesh,F=N.founts();return{floor:N.split(N.floor()).map(mk),grass:mk(N.grass()),kerb:mk(N.kerb()),tree:mk(N.tree()),trees:L2.set(N.trees(),{cell:40}),lamp:mk(N.lamp()),lamps:L2.set(N.lamps(),{cell:60}),f:N.split(N.fountain()).map(mk),pool:mk(N.pool()),F};},
  frame(n,c){const k=c.kit,u={tint:[.56,.52,.45]};c.solid(k.floor[0],N.B,undefined,u);c.solid(k.floor[1],N.B);c.solid(k.grass,N.B);c.solid(k.kerb,N.B,undefined,u);c.inst(k.tree,k.trees);c.inst(k.lamp,k.lamps);k.F.forEach((m,i)=>{c.solid(k.f[0],m,undefined,u);c.solid(k.f[1],m);c.solid(k.pool,m);
   // jets
   if(n>4380&&n<4700)for(let j=0;j<6;j++){const a=j/6*TAU;c.plume({p:M.pt(m,[1.9*cos(a),3.4,1.9*sin(a)]),dir:V.norm([cos(a)*.5,1,sin(a)*.5]),v:3,tau:.5,r0:.12,r1:.5,life:.9,rate:9,rise:-3,seed:300+i*7+j,dens:.35});}});}});
})();
