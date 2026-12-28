// S3: the hall from outside: front with the great gate, side walls with lit windows, roofs, chimneys. Shapes of the kit, drawn by the core with the light of the day. Own metres of the hall (x right, y up from the floor, z = -s)
{const Fo={};F3.outside=()=>{const K=KIT,m=K.M,k={},E=F3.EAVE,R=F3.RIDGE,C=F3.COL,W=F3.WALL+1.15,T=M.tr,mu=(...a)=>a.reduce((p,q)=>M.mul(p,q)),Lz=-F3.L;
 // outline of the front: height of the wall at x
 const top=x=>{x=abs(x);return x>C+.9?mix(E+1.0,E-4.1,(x-C-.9)/(W-C-.9)):mix(R+1.6,E+3.0,x/(C+.9));},hole=x=>abs(x)<12?11+9*sqrt(1-(x/12)**2):-6;
 const front=(z,d,open)=>{const g=new K.Geo(),b={m:m.brick,seed:.3},P=(x,y,q)=>[x,y,q];const X=[];for(let x=-W;x<W-.01;){X.push(x);x+=abs(x+.5)<13?.5:1.5;}X.push(-C-.9,C+.9,-12,12,W);X.sort((p,q)=>p-q);
  for(let i=1;i<X.length;i++){const a=X[i-1],c=X[i];if(c-a<.01)continue;const u=(a+c)/2,sd=abs(u)>C+.9?1:0,h=x=>open?(abs(u)<12?hole(x):-6):-6,t=x=>sd?top(Math.sign(x)*max(abs(x),C+.901)):top(Math.sign(x||1)*min(abs(x),C+.899));
   const q=d>0?[P(a,h(a),z),P(c,h(c),z),P(c,t(c),z),P(a,t(a),z)]:[P(c,h(c),z),P(a,h(a),z),P(a,t(a),z),P(c,t(c),z)];g.quad(...q,b,q.map(p=>[p[0],p[1]]));
   {const w=z-d*1.1,y=t(u)-4.5,e=[P(a,y,w),P(c,y,w),P(c,t(c),w),P(a,t(a),w)],o=d>0?[e[1],e[0],e[3],e[2]]:e;/* the back of the coping wall */g.quad(...o,b,o.map(p=>[p[0],p[1]]));}
   const v=[[a,z],[c,z],[c,z-d*1.1],[a,z-d*1.1]].map(([x,w])=>P(x,t(x)+.0,w));g.quad(...(d>0?v:[v[1],v[0],v[3],v[2]]),{m:m.stone,pl:[1.2,1.2]});}
  // stones along the slopes, steps where the side roofs begin
  for(const s of[-1,1]){const rail=[[0,R+1.75],[C+.9,E+3.15]],r2=[[C+.9,E+1.15],[W+.2,E-4.0]];for(const q of[rail,r2])g.add(K.sweep(q.map(p=>[s*p[0],p[1],z-d*.45]),K.rect(1.7,.38,.06),{m:m.stone,pl:[1.4,0]}));
   for(const x of[13.6,C+.9,W-.7]){const h=top(x)+(x>20?1.2:1.0);g.add(K.box(1.5,h+6,.7,{m:m.brick,seed:.6}),T(s*x,h/2-3,z+d*.35));g.add(K.box(1.9,.45,1.1,{m:m.stone}),T(s*x,h+.2,z+d*.35));g.add(K.lathe([[.62,0],[.7,.15],[.35,.35],[.5,.75],[.36,1.15],[.08,1.4],[0,1.9]],{m:m.copper,seg:18}),T(s*x,h+.42,z+d*.35));}
   g.add(K.box(W-13,.5,.5,{m:m.stone,pl:[1.4,0]}),T(s*(W+12.4)/2,3.2,z+d*.2));g.add(K.box(W-13,.4,.45,{m:m.stone,pl:[1.4,0]}),T(s*(W+12.4)/2,E-6.1,z+d*.2));}
  return g;};
 // the front itself
 const f=front(1.15,1,true);{const arc=(r,a=0,b=PI,n=40)=>Array.from({length:n+1},(_,i)=>{const t=mix(b,a,i/n);return[r*cos(t),11+r*.75*sin(t),0];});
  f.add(K.sweep([[-12.6,-6,0],...arc(12.6),[12.6,-6,0]],K.rect(1.5,1.3,.08),{m:m.stone,pl:[1.1,0],fix:[0,0,1]}),T(0,0,.85));f.add(K.sweep([[-13.6,11,0],...arc(13.6),[13.6,11,0]],K.rect(.35,.5,.05),{m:m.brick,fix:[0,0,1]}),T(0,0,1.3));f.add(K.prism([[-1,0],[1,0],[1.35,2.6],[-1.35,2.6]],0,.9,{m:m.stone,bevel:.08}),T(0,19.6,1.2));
  // rose window behind the great wheel
  f.add(K.lathe([[4.5,0],[5.3,0],[5.3,.4],[5,.55],[4.6,.5],[4.5,.3]],{m:m.stone,seg:60,pl:[1,0]}),mu(T(0,26.7,1.1),M.rx(PI/2)));f.add(new K.Geo().face(K.circle(4.5,48).map(p=>[p[0],p[1],0]),{m:m.glasslit,pl:[1.1,1.1]}),T(0,26.7,1.25));
  for(const s of[-1,1]){for(const x of[17,22.6,29])f.add(K.window(3,x>19?7:8,{style:'arched',lit:1,nx:4,ny:7,seed:x}),T(s*x,5,1.37));f.add(K.lathe([[.8,0],[1.7,0],[1.7,.3],[.8,.3]],{m:m.stone,seg:30}),mu(T(s*17,17.6,1.1),M.rx(PI/2)));f.add(new K.Geo().face(K.circle(1.0,24).map(p=>[p[0],p[1],0]),{m:m.glasslit,pl:[.7,.7]}),T(s*17,17.6,1.25));
   // doors, folded back against the wall; pipes; lamps on arms
   f.add(K.box(.35,12.5,5.4,{m:m.wood,pl:[.5,0]}),mu(T(s*13.5,6.2,4.1),M.ry(s*.25)));for(const y of[1.5,6,11])f.add(K.box(.5,.3,5.5,{m:m.iron}),mu(T(s*13.5,y,4.1),M.ry(s*.25)));
   f.add(K.pipe([[s*W*.985,0,1.75],[s*W*.985,15,1.75],[s*15,18.2,1.75],[s*15,24,1.75]],.28,2.4,{bend:.9}));f.add(K.lantern(.7),T(s*15.6,8.2,2.9));f.add(K.bar([s*15.6,9.6,1],[s*15.6,9.6,2.95],.12,.12,{m:m.iron}));f.add(K.lampPost(5,'double'),T(s*16.5,0,2.6));}}
 k.front=K.gpu(f);Fo.lamps=f.lamps;k.back=K.gpu(front(Lz-1.15,-1,false));
 k.w1=K.gpu(K.gear(40,.2,.5,6,'curve'));k.w2=K.gpu(K.gear(16,.2,.5,5,'cross',{m:m.copper}));
 // one bay of the side: wall, buttress, window; roofs
 const b=new K.Geo();for(const s of[-1,1]){const w=new K.Geo();w.add(K.box(12,E+1.6,.7,{m:m.brick,bevel:0,seed:.4}),T(0,(E-4.9)/2-3,0));w.add(K.window(6.7,9.4,{style:'arched',lit:1,nx:7,ny:9,sill:true}),T(0,3.2,.54));w.add(K.box(1.5,E+.8,1.3,{m:m.brick,seed:.7}),T(6,(E-6.4)/2-3,.6));w.add(K.box(1.8,.4,1.6,{m:m.stone}),T(6,E-5.9,.6));w.add(K.box(12,.5,.6,{m:m.stone,pl:[1.5,0]}),T(0,E-5.1,.35));b.add(w,mu(T(s*(W-.35),0,0),M.ry(s*PI/2)));
  const roof=(x0,y0,x1,y1)=>{const l=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y0-y1,x1-x0);b.add(K.box(l,.1,12,{m:m.slate,bevel:0,pl:[.5,.9]}),mu(T(s*(x0+x1)/2,(y0+y1)/2+.35,0),M.rz(-s*a)));};roof(C-.1,E+.15,W+.5,E-4.75);Fo.roof=roof;}
 k.bay=K.gpu(b);
 const r=new K.Geo(),o=new K.Geo(),sl=(x)=>mix(R,E+1.6,x/C);for(const s of[-1,1])for(const[g,x0]of[[r,5.3],[o,F3.OW]]){const x1=C+1,l=Math.hypot(x1-x0,sl(x0)-sl(x1)),a=Math.atan2(sl(x0)-sl(x1),x1-x0);g.add(K.box(l,.1,12,{m:m.slate,bevel:0,pl:[.5,.9]}),mu(T(s*(x0+x1)/2,(sl(x0)+sl(x1))/2+.42,0),M.rz(-s*a)));g.add(K.bar([s*x0,sl(x0)+.55,-6],[s*x0,sl(x0)+.55,6],.4,.25,{m:m.copper}));if(g===r)g.add(K.lathe([[.5,0],[.5,1],[.8,1.1],[.8,1.5],[.1,2]],{m:m.copper,seg:16}),T(s*11,sl(11)+.3,0));}
 k.roof=K.gpu(r);k.open=K.gpu(o);const A=[],B=[],D=[];for(let i=0;i<F3.NB;i++){const s=i*12+6,q={m:mu(F3.HM,T(0,0,-s)),seed:hash1(i),glow:1};A.push(q);(s<F3.OPEN[0]?B:D).push(q);}k.A=K.instances(A);k.B=K.instances(B);k.D=K.instances(D);
 // chimneys of the furnaces and of the boilers
 k.big=K.gpu(K.chimney(62,6,'stack'));k.small=K.gpu(K.chimney(30,1.7,'iron'));Fo.big=F3.FUR.map((s,i)=>[-W-6.5,-4,-s,62]);Fo.big.push([W+6.5,-4,-192,62]);Fo.small=[60,100,240,276].flatMap(s=>[[-W-1.6,0,-s,30],[W+1.6,0,-s-9,30]]);return k;};
L2.add({id:'S3 outside',from:560,to:5400,init(){return F3.outside();},frame(n,c){const k=c.kit,H=F3.HM,at=(x,y,z)=>M.mul(H,M.tr(x,y,z)),W=p=>M.pt(H,p),e=M.pt(F3.HI,c.eye),far=e[2]>-200?e[2]:0;
 if(n<1340||n>1840){c.solid(k.front,H);const a=q=>q/16*TAU/40,t=q=>M.mul(at(0,26.7,2.1),M.rz(a(q)));c.solid(k.w1,t(n),t(n-.5));const r=5.6,p=-.62,u=q=>M.mul(at(cos(p)*r,26.7+sin(p)*r,2.1),M.rz(KIT.meshAngle(40,a(q),16,p)));c.solid(k.w2,u(n),u(n-.5));}
 if(n<1340||n>1640){c.solid(k.back,H);c.inst(k.bay,k.A);c.inst(k.roof,k.B);c.inst(k.open,k.D);for(const q of Fo.small){c.solid(k.small,at(q[0],q[1],q[2]));}for(const q of Fo.big)c.solid(k.big,at(q[0],q[1],q[2]));}
 {const w=1-sstep(1225,1285,n);if(w>0)for(const l of Fo.lamps)c.lamp({p:W(l),col:V.mul([14,7.5,2.6],w),r:14});}
 // light of the fire that falls out of the gate, and the glow in the smoke over the open roof
 {const w=1-sstep(1200,1262,n);if(w>0)c.lamp({p:W([0,6,5]),col:V.mul([46,17,4.5],w),r:40,soft:9});}
 if(typeof L2AIR!=='undefined'&&(n<1290||n>1760))for(const[i,q]of[...Fo.big,...Fo.small.slice(0,4)].entries())c.plume({p:W([q[0],q[1]+q[3],q[2]]),v:3,tau:.8,r0:q[3]>40?1.9:.55,r1:q[3]>40?13:5,life:q[3]>40?11:7,rate:q[3]>40?1.6:1.2,rise:1.6,dens:.75,seed:i*.17+.2});}});}
