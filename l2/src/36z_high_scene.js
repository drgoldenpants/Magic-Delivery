// ---------- S6, the high air (pictures 3450-4150): who is where when ----------
L2.STAND.push([3370,3980]);
const L2HIGH=(()=>{const T0=3488;
 // the air she flies through: a frame that glides along with her, level and without her banking. x right, y up, z back
 const fr=n=>{let d=[0,0,0];for(const k of[-40,-20,0,20,40]){const a=L2.her(n+k-6).p,b=L2.her(n+k+6).p;d=V.add(d,V.sub(b,a));}d[1]*=.6;d=V.norm(d);const z=V.mul(d,-1),x=V.norm(V.cross([0,1,0],z)),y=V.cross(z,x);return M.basis(x,y,z,L2.her(n).p);};
 // the whale: where its middle is in that frame [picture, left, up, back], how it is turned against it [yaw right, nose up, roll] in degrees
 const WK=[[3400,235,-90,-60,20,16,0],[3560,104,-52,-62,23,20,-2],[3640,51,-7,-55,28,17,-9],[3700,36,6.5,-41,21,10,-8],[3760,33,12.5,-39,12,5,-5],[3820,34,15.5,-39,6,-4,0],[3860,36,5,-42,3,-15,3],[3885,37,-7,-46.6,-9.1,-27.6,3],[3910,35.4,-20.8,-59.2,0,-28.1,3],[3935,22.4,-31.7,-72.4,19.2,-21.7,3],[3960,-3.4,-33,-78.8,34.7,-10.4,3],[3985,-35.8,-24.9,-75.3,46.2,-0.9,3],[4010,-71.8,-12.4,-63.5,52.3,4.7,1],[4040,-117.8,0.3,-45.1,56.3,7.6,1],[4070,-165.2,8.8,-24,63.8,7.7,1],[4110,-226.4,20.2,-11.9,65.9,5.5,1],[4150,-283.4,34.1,-37,60.9,4,1],[4200,-339.6,43.3,-105.7,51.8,1.5,1]];
 const whale=n=>{let s=[0,0,0,0,0,0],w=0;for(let k=-3;k<=3;k++){const g=1+cos(PI*k/4),q=spline(WK,n+k*7);s=s.map((v,i)=>v+q[i]*g);w+=g;}s=s.map(v=>v/w);const m=M.mul(fr(n),M.mul(M.tr(-s[0],s[1],s[2]),M.mul(M.ry(-rad(s[3])),M.mul(M.rx(rad(s[4])),M.rz(-rad(s[5]))))));
  return{m,P:WHALE.pose((n-T0)/FPS,{dive:0,turn:.40*sstep(3600,3665,n)*sstep(3790,3705,n),fl:.10})};};
 // where its right eye looks: to her, as far as the eye can turn
 const gaze=(w,n)=>{const E=WHALE.EY,b=V.cross(E.n,E.t),e=M.pt(w.m,WHALE.bent(w.P,E.p)),d=V.norm(M.dir(M.invRigid(w.m),V.sub(L2.her(n).p,e))),x=V.dot(d,E.t),y=V.dot(d,b),l=Math.hypot(x,y)||1,k=.42*min(1,l*1.15)/l;return[x*k,y*k];};
 // the flock: thirteen birds in a loose wedge. Its middle in her frame [picture, right, up, back]
 const FK=[[3380,30,26,-190],[3470,20,15,-105],[3560,11,5,-46],[3640,17,6,-40],[3720,24,9,-52],[3800,34,15,-70],[3900,62,34,-130],[4000,120,70,-260],[4200,240,130,-520]],NB=13,B=[];
 {const R=rng(361);for(let i=0;i<NB;i++){const[s,k]=i<9?[i%2?1:-1,(i+1)>>1]:[1,i-4];B.push({o:[s*k*8.0+(R()-.5)*2,(R()-.5)*3+k*(s<0?1.4:.5),k*8.4+(R()-.5)*2.4],ph:(R()-.5)*2.2+k*.35,s:.62+.14*R(),a:R()*9,tone:[R(),R(),R(),0]});}}
 const still=(K,n,m=3,st=7)=>{let s=null,w=0;for(let k=-m;k<=m;k++){const g=1+cos(PI*k/(m+1)),q=spline(K,n+k*st);s=s?s.map((v,i)=>v+q[i]*g):q.map(v=>v*g);w+=g;}return s.map(v=>v/w);};
 const birdAt=(b,n)=>{const t=(n-T0)/FPS,c=still(FK,n),o=b.o,w=q=>sin(t*.55*q+b.a*q);return M.pt(fr(n),[c[0]+o[0]+.9*w(1),c[1]+o[1]+1.0*w(1.3),c[2]+o[2]+1.1*w(.7)]);};
 const bird=(i,n)=>{const b=B[i],ph=TAU*(n-T0)/32+b.ph,p=birdAt(b,n),q=birdAt(b,n+5),r=birdAt(b,n+11),d=V.norm(V.sub(q,p)),e=V.norm(V.sub(r,q)),tu=V.cross(d,e)[1];
  return{m:M.mul(M.tr(p[0],p[1]-.16*b.s*sin(ph-.3),p[2]),M.mul(L2.turn(d,clamp(tu*9,-.6,.6)),M.sc(b.s,b.s,b.s))),a:HIGHTHINGS.beat(ph,{yaw:clamp(-tu*4,-.35,.35)}),p,tone:b.tone};};
 // the gardens hang in the air at places of their own beside her way: [picture at which she is beside it, right, up, which, turned, tone]
 const GA=[[3790,46,-13,1,.9,.34],[3862,92,4,0,2.6,.7],[4000,-64,8,0,.4,.1],[4050,33,4,1,2.1,.55],[4120,-46,-10,1,4.0,.3],[4100,95,18,0,1.0,.8],[4015,120,-22,1,3.0,.45],[4130,82,34,0,5.2,.62]];let GP=null;
 const garden=(i,n)=>{GP||=GA.map(g=>M.pt(fr(g[0]),[g[1],g[2],0]));const t=(n-T0)/FPS,g=GA[i],p=GP[i],a=i*2.3,bob=.45*sin(t*.42+a);return{m:M.mul(M.tr(p[0]+.5*sin(t*.23+a),p[1]+bob,p[2]+.5*sin(t*.19+a)),M.mul(M.ry(g[4]+.05*sin(t*.17+a)),M.mul(M.rx(.018*sin(t*.42+a+1)),M.rz(.018*sin(t*.36+a))))),mesh:g[3],tone:[g[5],0,0,0],p};};
 // steam from the blow hole: it calls at 3680, blows at 3680 and 4064 (l2/notes/beat.md)
 const hole=n=>{const w=whale(n);return M.pt(w.m,WHALE.bent(w.P,[0,5.9,-17.4]));},up=n=>{const w=whale(n);return V.norm(M.dir(w.m,[0,1,.30]));},
  blow=n=>max(sstep(3676,3681,n)*sstep(3716,3694,n),sstep(4060,4065,n)*sstep(4100,4078,n));
 return{T0,fr,gaze,whale,bird,NB,garden,NG:GA.length,hole,up,blow};})();
L2.add({id:'high_whale',from:3480,to:4190,init(){WHALESKIN.init();return{};},frame(n,c){c.plume({p:L2HIGH.hole,dir:L2HIGH.up,v:30,tau:.6,r0:.8,r1:6.5,life:3.6,rate:80,rise:.8,wind:.6,turb:1.6,dens:.95,seed:361,on:L2HIGH.blow});
 const a=L2HIGH.whale(n),b=L2HIGH.whale(n-.5);a.gaze=L2HIGH.gaze(a,n);
 c.own({p:M.pt(a.m,[0,0,0]),r:36,draw(pass,U,vp){WHALESKIN.pass(pass,U,vp,a,b);}});}});

L2.add({id:'high_birds',from:3400,to:4060,init(){HIGHTHINGS.init();},frame(n,c){for(let i=0;i<L2HIGH.NB;i++){const a=L2HIGH.bird(i,n),b=L2HIGH.bird(i,n-.5);c.own({p:a.p,r:7,draw(pass,U,vp){HIGHTHINGS.pass(pass,U,vp,'bird',{m:a.m,pm:b.m,a:a.a,b:b.a,tone:a.tone,t:n/FPS});}});}}});
L2.add({id:'high_gardens',from:3600,to:4400,init(){HIGHTHINGS.init();},frame(n,c){for(let i=0;i<L2HIGH.NG;i++){const a=L2HIGH.garden(i,n),b=L2HIGH.garden(i,n-.5);c.own({p:V.add(a.p,[0,2,0]),r:21,draw(pass,U,vp){HIGHTHINGS.pass(pass,U,vp,a.mesh,{m:a.m,pm:b.m,tone:a.tone,t:n/FPS});}});}}});
// the cloud out of which the whale comes, and the one into which it dives
{const at=(n,o)=>M.pt(L2HIGH.whale(n).m,o);L2AIR.cloud({p:at(3648,[0,-13,14]),r:44,seed:3,from:3400,to:3900});L2AIR.cloud({p:V.add(L2.her(4000).p,[28,-32,8]),r:60,seed:8,from:3600,to:4150,veil:n=>sstep(3980,4006,n)*sstep(4062,4012,n),dens:n=>sstep(4006,3993,n)**2});L2AIR.cloud({p:V.add(L2.her(4000).p,[-68,-35,12]),r:46,seed:11,from:3600,to:4150,dens:n=>sstep(4006,3993,n)**2});}
// she turns her head to the eye of this whale (L2.her asks for it, and the whale's frame asks L2.her for the place: the second question gets the plan's whale, its answer does not touch the place)
{const t=L2.THINGS&&L2.THINGS.whale,old=t&&t.p;let busy=0,N0=null,P0=null;if(t)t.p=n=>{if(busy)return old(n);if(n===N0)return P0;busy=1;try{const w=L2HIGH.whale(n);P0=M.pt(w.m,WHALE.bent(w.P,[3.5,0,-19]));N0=n;return P0;}finally{busy=0;}};}
// the white of the clouds needs a little more depth than the evening and the halls; it comes and goes slowly
{const old=L2.grade;L2.grade=n=>{const k=sstep(3390,3500,n)*sstep(4000,3900,n),g=old?old(n):{};return k?{...g,con:mix(g.con??.03,.075,k),sat:mix(g.sat??1.02,1.10,k)}:g;};}
