// ---------- level 2, S8, the noon clock 5: puts it together ----------
{const N=NOON,K=KIT,T=K.M,mk=g=>L2.mesh(g),W2=(...m)=>m.reduce((a,b)=>M.mul(a,b)),tr=M.tr,NEAR=3990;
const WHITE=[1.0,.97,.90],NAVY=[.012,.022,.07],PORC=[.93,.91,.85];
L2.add({id:'S8 tower',init(){const k={far:mk(N.far()),near:mk(N.solid()),shaft:mk(N.shaft()),dial:mk(N.dial()),gold:mk(N.gold()),dark:mk(N.dark()),boss:mk(N.boss()),bal:mk(N.baluster())};
  k.bals=L2.set(N.balusters().map(q=>({m:q.m,k:[q.seed*.13%1,0,0,0]})),{cell:60});for(const[a,h]of[['mh',N.hand(10.7,.62,2.6)],['hh',N.hand(6.7,.95,1.9)]])k[a]={dark:mk(h.dark),gold:mk(h.gold)};
  k.train=N.TRAIN.map(q=>mk(K.gear(q[0],q[1],.34,q[5],q[6],{m:q[7]})));k.corner=mk(K.gear(26,.155,.3,6,'cross',{m:T.brass}));k.big=[mk(K.gear(48,.26,.7,8,'cross',{m:T.brass})),mk(K.gear(20,.26,.8,5,'curve',{m:T.copper})),mk(K.gear(30,.26,.6,6,'web',{m:T.brass}))];
  k.bell=mk(K.lathe([[3.35,0],[3.3,.25],[2.75,1.0],[2.35,2.4],[2.0,3.8],[1.55,4.5],[.6,4.8],[.5,5.3],[0,5.4]],{m:T.gold,seg:48,hard:70}));k.ham=mk(K.join(K.at(K.lathe([[.55,-.75],[.62,-.6],[.62,.6],[.55,.75],[0,.75]],{m:T.iron,seg:20}),tr(0,0,0)),K.bar([0,0,0],[0,-4.2,0],.22,.22,{m:T.brass})));
  const O=N.O;k.sun=mk(O.sun());k.rings=mk(O.rings());k.pl=O.P.map(p=>({arm:mk(O.arm(p)),ball:mk(O.ball(p)),trim:mk(O.trim(p))}));k.wh=[[64,.12],[26,.12],[40,.12]].map(([t,m],i)=>mk(K.gear(t,m,.2,i?5:8,'cross',{m:i===1?T.copper:T.brass})));
  const D=N.D;k.dove=[D.body(),D.wing()].map(mk);k.dl=mk(K.at(D.wing(),M.sc(-1,1,1)));k.flap=mk(K.at(K.join(K.box(2.02,2.4,.12,{m:T.brass,bevel:.04}),...[-.7,0,.7].map(x=>[K.box(.1,2.3,.18,{m:T.gold,bevel:.03}),tr(x,0,0)])),tr(0,-1.2,0)));return k;},
 frame(n,c){const k=c.kit,B=N.B,near=n>=NEAR,u={tint:WHITE};if(near){c.solid(k.near,B,undefined,u);c.solid(k.shaft,B,undefined,u);c.inst(k.bal,k.bals,u);}else c.solid(k.far,B,undefined,u);
  const a=N.minA(n),b=N.minA(n-.5),h=N.hourA(n),g=N.hourA(n-.5),A=N.trainA(n),A0=N.trainA(n-.5),q=n/16*TAU/48,q0=(n-.5)/16*TAU/48;
  for(let i=0;i<4;i++){const S=M.mul(B,N.side(i)),F=M.mul(S,tr(0,N.Y,17.65));c.solid(k.dial,F,undefined,{tint:PORC});c.solid(k.gold,F);c.solid(k.dark,F,undefined,{tint:NAVY});
   for(const[H,x,y,z]of[[k.hh,h,g,.42],[k.mh,a,b,.72]]){const m=W2(F,tr(0,0,z),M.rz(x)),p=W2(F,tr(0,0,z),M.rz(y));c.solid(H.gold,m,p);c.solid(H.dark,m,p,{tint:NAVY});}c.solid(k.boss,M.mul(F,tr(0,0,.55)));
   if(!near)continue;N.TRAIN.forEach((t,j)=>c.solid(k.train[j],W2(F,tr(t[2],t[3],t[4]),M.rz(A[j])),W2(F,tr(t[2],t[3],t[4]),M.rz(A0[j]))));
   for(const x of[-1,1])for(const y of[-1,1]){const at=tr(x*13.6,N.Y+y*13.4,19.25),s=x*y*3;c.solid(k.corner,W2(S,at,M.rz(s*A[0])),W2(S,at,M.rz(s*A0[0])));}
   const G=[[0,-3.6,166.2,q,q0],[1,0,0],[2,0,0]],r=(48+20)*.13,p1=.35,x1=-3.6+r*cos(p1),y1=166.2+r*sin(p1),r2=(20+30)*.13,p2=-1.25,f=(w,w1)=>{const m1=K.meshAngle(48,w,20,p1);return[w,m1,K.meshAngle(20,m1,30,p2)];},w=f(q),w0=f(q0),P=[[-3.6,166.2],[x1,y1],[x1+r2*cos(p2),y1+r2*sin(p2)]];P.forEach((p,j)=>c.solid(k.big[j],W2(S,tr(p[0],p[1],11.9),M.rz(w[j])),W2(S,tr(p[0],p[1],11.9),M.rz(w0[j]))));}
  if(near){c.solid(k.bell,M.mul(B,tr(0,228.6,0)));// two hammers, one after the other, strike at 4960 + 32k
   const st=(m,s)=>{let a=.42;for(let i=0;i<12;i++){if(i%2!==s)continue;const f=m-(4960+32*i);if(f>-22&&f<30)a=f<0?mix(.42,.95,sstep(-22,-7,f))-.95*sstep(-6,0,f)**2:.42*sstep(0,14,f);}return a;};for(const s of[0,1]){const D=s?-1:1,Hm=m=>W2(B,M.ry(.6),tr(D*3.9,233.6-4.2,0),M.rz(-D*st(m,s)),tr(0,4.2-4.2,0));const at=m=>W2(B,M.ry(.6),tr(D*3.75,230.2,0),tr(0,4.2,0),M.rz(D*st(m,s)),tr(0,-4.2,0),M.mul(M.rz(PI/2),M.id()));c.solid(k.ham,at(n),at(n-.5));}
   // the planets
   const O=N.O,OB=M.mul(B,tr(0,O.y,0));c.solid(k.sun,M.mul(OB,M.ry(n*TAU/960)),M.mul(OB,M.ry((n-.5)*TAU/960)));c.solid(k.rings,OB);O.P.forEach((p,i)=>{const at=m=>M.mul(OB,M.ry(p[4]+(m-4960)*TAU/p[3])),m=at(n),o=at(n-.5),q=k.pl[i],s=m=>M.mul(m,tr(p[0],p[1],0));c.solid(q.arm,m,o);c.solid(q.ball,s(m),s(o),{tint:p[5]});c.solid(q.trim,s(m),s(o));});
   {const W3=(x,z,a)=>W2(B,tr(x,243.95,z),M.rx(-PI/2),M.rz(a)),w=m=>{const a=m/8*TAU/64,p1=.5,p2=2.6;return[a,K.meshAngle(64,a,26,p1),K.meshAngle(64,a,40,p2)];},r1=90*.06,r2=104*.06,a=w(n),o=w(n-.5);[[0,0],[r1*cos(.5),-r1*sin(.5)],[r2*cos(2.6),-r2*sin(2.6)]].forEach(([x,z],i)=>c.solid(k.wh[i],W3(x,z,a[i]),W3(x,z,o[i])));}
   // hatches and doves
   {const L=[];for(let s=0;s<4;s++)for(let h=0;h<7;h++){const f=m=>W2(B,N.side(s),tr(-17+34/14+h*34/7,222.1+3.52,16.95),M.rx(-N.D.flap(s,h,m)));L.push({m:f(n),pm:f(n-.5),k:[h*.13,0,0,0]});}c.inst(k.flap,L);const[a,r,l]=N.D.lists(n);c.inst(k.dove[0],a);c.inst(k.dove[1],r,{two:1});c.inst(k.dl,l.map(q=>({...q,m:M.mul(q.m,M.sc(-1,1,1)),pm:M.mul(q.pm,M.sc(-1,1,1))})),{two:1});}
   // every stroke: white steam from the whistles at the four corners
   for(let i=0;i<4;i++)for(const d of[0,1]){const p=M.pt(M.mul(B,N.side(i)),[d?18.6:15.6,226.2,d?15.6:18.6]);c.plume({p,dir:V.norm([(p[0]+312)*.02,1,(p[2]+1672)*.02]),v:15,tau:.42,r0:.28,r1:3.4,life:3.4,rate:16,rise:1.5,seed:880+i*2+d,dens:.95,on:m=>{const f=m-4960;if(f<0||f>352+20)return 0;const g=f%32;return sstep(0,2,g)*(1-sstep(9,16,g));}});}
  }
 }});
L2.STAND.push([4560,5400]);
}
