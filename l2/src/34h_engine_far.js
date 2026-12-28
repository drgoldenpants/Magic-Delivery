// S4 from afar: the house of the great engine as it stands in the city at noon (seen from about 700 m, 3828-4156 and 5128-5400). Only an outside of large plain forms, nothing thinner than a pixel there; the works are not drawn. Own metres of the engine, shapes and materials of the kit
{const far=K=>{const g=new K.Geo(),m=K.M,T=M.tr,mu=(...a)=>a.reduce((p,q)=>M.mul(p,q)),bx=(w,h,d,x,y,z,o={},t)=>g.add(K.box(w,h,d,{m:m.stone,bevel:.15,...o}),t?mu(t,T(x,y,z)):T(x,y,z)),br={m:m.brick,bevel:0},sl={m:m.slate,pl:[2,3]},cu={m:m.verdigris,pl:[2.2,5]};
 // pointed outline, against the clock: half width a, foot y0, spring y1, rise h
 const pt=(a,y0,y1,h,n=6)=>{const R=(a*a+h*h)/(2*a),A=[];for(let i=0;i<=n;i++){const t=i/n*Math.asin(min(1,h/R));A.push([a-R+R*cos(t),y1+R*sin(t)]);}return[[-a,y0],[a,y0],...A,...A.slice(0,-1).reverse().map(p=>[-p[0],p[1]])];};
 const win=(t,x,a,y0,y1,h,o={})=>{const P=pt(a,y0,y1,h),q=(p,z)=>[p[0]+x,p[1],z];g.add(new K.Geo().face(pt(a+1.1,y0-1.1,y1,h+1.3).map(p=>q(p,.5)),{m:m.stone}),t);g.add(new K.Geo().face(P.map(p=>q(p,.62)),{m:m.glass,pl:[a,a*1.1],seed:hash1(x*3.1+y0),...o}),t);if(a>3)bx(.7,y1-y0+h*.9,.5,x,(y0+y1+h*.9)/2,.75,{bevel:0,m:m.verdigris},t);};
 // ---- tower: four sides, each four bays; bands, piers, windows
 bx(92,172,92,0,86,0,br);
 const side=[mu(T(46,0,0),M.ry(PI/2)),mu(T(0,0,-46),M.ry(PI)),mu(T(-46,0,0),M.ry(-PI/2)),T(0,0,46)];
 side.forEach((t,w)=>{const lo=w===3?88:0;for(let i=0;i<=4;i++){const x=-46+23*i;bx(i%4?2.6:4.2,170-lo,i%4?2:3.4,clamp(x,-45,45),(170+lo)/2,.6,{pl:[2.6,3]},t);}
  for(const y of w===3?[88,130]:[46,88,130])bx(93,1.6,2.6,0,y,.6,{},t);bx(95,2.6,4.4,0,171.4,.4,{},t);bx(93,1.2,3,0,167.6,.6,{},t);
  for(let i=0;i<4;i++){const x=-34.5+23*i,gate=w===1&&i===1/* turned round: her way out lies at x -11.5 */;if(w<3){win(t,x,w===1?7.6:4.6,7,28,w===1?13:9);win(t,x,4.5,51,70,13);}win(t,x,4.5,93,112,13);if(!(w===1&&i===2))win(t,x,4.5,134.5,150,13);}});
 // the way out: open and dark, a frame of stone, the balcony
 {const t=side[1],x=11.5;g.add(new K.Geo().face(pt(11.4,134.6,151,17.4,9).map(p=>[p[0]+x,p[1],.5]),{m:m.stone}),t);g.add(new K.Geo().face(pt(9.2,137,151,15,9).map(p=>[p[0]+x,p[1],.7]),{m:m.tar}),t);bx(26,1,8,x,136,4,{},t);}
 // roof of the tower: copper on ribs, gallery, lantern, a golden wheel for a vane
 {const Q=[[47,172.6],[34,179],[23,185],[12.5,193]],S8=(r,y)=>{const o=[];for(let i=0;i<16;i++){const a=(i+.5)/16*TAU,k=mix(1/max(abs(cos(a)),abs(sin(a))),1,sstep(47,14,r));o.push([cos(a)*r*k,y,sin(a)*r*k]);}return o;};
  for(let j=0;j<3;j++){const A=S8(...Q[j]),B=S8(...Q[j+1]);for(let i=0;i<16;i++){const k=(i+1)%16;g.quad(A[k],A[i],B[i],B[k],cu);}}
  for(let i=0;i<16;i+=1){const L=Q.map(q=>S8(q[0]*1.004,q[1]+.3)[i]);for(let j=0;j<3;j++)g.add(K.bar(L[j],L[j+1],.9,.7,{m:m.copper}));}
  g.add(K.lathe([[13.6,192.4],[14,194],[11.4,194.2],[11.4,195.4],[10.6,195.6]],{m:m.stone,seg:32}));g.add(K.lathe([[10.2,195],[10.2,205]],{m:m.glass,seg:16,pl:[2.5,2.5]}));for(let i=0;i<8;i++){const a=(i+.5)/8*TAU;bx(1.3,10,1.3,cos(a)*10.4,200,sin(a)*10.4);}
  g.add(K.lathe([[12.2,204.6],[12.2,205.8],[10.6,206.4],[8.6,210.4],[4.6,214],[1.4,216],[1,219],[1.7,220],[1,221],[.45,222],[.35,230]],{m:m.verdigris,seg:32,pl:[2,3]}));}
 for(const x of[-46,46])for(const z of[-46,46]){bx(8.4,16,8.4,x,178,z,br);bx(9.6,1.2,9.6,x,186.2,z);for(const[a,b]of[[4.3,0],[-4.3,0],[0,4.3],[0,-4.3]])bx(a?.4:2.4,9,b?.4:2.4,x+a,179,z+b,{m:m.glass,bevel:0});g.add(K.lathe([[5.6,186.6],[4.6,189],[1.4,200],[.8,202],[1.3,203],[.3,204],[.2,208]],{m:m.verdigris,seg:8,hard:20,pl:[2,3]}),T(x,0,z));}
 // ---- nave: walls with buttresses and windows, roof of slate with a strip of glass, the south front
 for(const s of[-1,1]){const t=mu(T(s*42.6,0,130),M.ry(s*PI/2));bx(168,60,1,0,30,-.5,br,t);bx(168,1.6,2.4,0,60,.3,{},t);for(let i=0;i<13;i++)bx(3,58,3.6,-81+13.5*i,29,1.2,br,t);for(let i=0;i<12;i++)win(t,-74.25+13.5*i,3.6,12,36,10);
  const e=[s*45,59.6],r=[0,79],f=u=>[mix(e[0],r[0],u),mix(e[1],r[1],u)],strip=(a,b,o,d=0)=>{const[p,q]=[f(a),f(b)],Z=[46,214].map(z=>z),P=[[p[0],p[1]+d,Z[0]],[p[0],p[1]+d,Z[1]],[q[0],q[1]+d,Z[1]],[q[0],q[1]+d,Z[0]]];g.quad(...(s>0?P.reverse():P),o);};strip(0,.72,sl);strip(.72,.97,{m:m.glass,pl:[3,4.2]});g.add(K.bar([...f(.72),46],[...f(.72),214],.9,.6,{m:m.copper}));
  for(let i=1;i<6;i++)g.add(K.lathe([[1.3,0],[1.3,2.6],[2.1,2.8],[1.8,3.8],[.2,4.8]],{m:m.copper,seg:14}),T(f(.5)[0],f(.5)[1]-.6,46+28*i));}
 g.add(K.bar([0,79.2,46],[0,79.2,214],2.4,1.2,{m:m.copper}));
 {const O=[[-43,0],[43,0],[43,63],[0,87],[-43,63]];g.add(K.prism(O,213,219,{m:m.brick}));for(const s of[-1,1])g.add(K.bar([s*43,63.4,216],[0,87.4,216],7,1.3,{m:m.stone}));const t=T(0,0,218.7);g.add(new K.Geo().face(pt(33.5,0,25,37,10).map(p=>[p[0],p[1],.4]),{m:m.stone}),t);g.add(new K.Geo().face(pt(31,0,25,35,10).map(p=>[p[0],p[1],.55]),{m:m.tar}),t);
  g.add(K.lathe([[5.4,.4],[7,.4],[7,1.2],[5.4,1.2]],{m:m.gold,seg:32}),mu(T(0,72.5,218.7),M.rx(PI/2)));g.add(new K.Geo().face(K.circle(5.5,24).map(p=>[p[0],p[1]+72.5,219.5]),{m:m.glass,pl:[2,2]}));
  for(const s of[-1,1]){bx(14,88,14,s*50,44,219,br);for(const y of[18,34,60,87.6])bx(15.2,1.4,15.2,s*50,y,219);for(const e of[-7,7])for(const f of[-7,7])bx(1.9,88,1.9,s*50+e*.97,44,219+f*.97);for(const r of[0,PI/2,-PI/2])for(const[a,b]of[[22,28],[40,52],[64,73]])win(mu(T(s*50,0,219),M.ry(r),T(0,0,7)),0,2,a,b,3);}}
 return g;};
 // the four great mirrors that catch the sun, on forks: they shine from far away
 const dish=(K,r)=>{const m=K.M,g=new K.Geo();g.add(K.lathe([[0,-.8],[r*.5,-.55],[r*.9,.1],[r,.5],[r+.7,.6],[r+.7,-.3],[r*.5,-1.2],[0,-1.5]],{m:m.gold,seg:40}));return g;};
 L2.add({id:'S4 far',from:3700,to:5400,init(K){const k={g:K.gpu(far(K)),d:{}};for(const c of ENX.CAT)k.d[c.r]=k.d[c.r]||K.gpu(dish(K,c.r));const f=new K.Geo();ENX.CAT.forEach((c,i)=>{const[x,y,z]=c.p,y0=i<2?88.6:y-c.r*1.02-3.4;f.add(K.lathe([[2.2,y0],[2.2,y0+.5],[1,y0+1.6],[.9,y-c.r-1]],{m:K.M.iron,seg:12}),M.tr(x,0,z));f.add(K.tube(Array.from({length:13},(_,j)=>{const a=PI+PI*j/12,R=c.r+1.5;return[x+R*cos(a),y+R*sin(a),z];}),.5,{m:K.M.iron}));
   if(i>1){f.add(K.box(7,.7,7,{m:K.M.iron}),M.tr(x,y0-.4,z));for(const s of[-1,1]){f.add(K.bar([x+s*2.6,y0-1,z-2],[x+s*2.6,y0-1,-46],.8,1.1,{m:K.M.iron}));f.add(K.bar([x+s*2.6,y0-1.2,z-1.5],[x+s*2.6,y0-17,-46],.8,1,{m:K.M.iron}));}}});k.f=K.gpu(f);return k;},
  frame(n,c){if(n>4180&&n<5100)return;/* not in the picture */const k=c.kit,W=ENG.W,l=c.light,s=V.norm(M.dir(M.invRigid(W),l.sun));c.solid(k.g,W);c.solid(k.f,W);
   for(const q of ENX.CAT){const z=V.norm(V.add(s,V.norm(V.sub(q.to,q.p)))),x=V.norm(V.cross([0,1,0],z)),y=V.cross(z,x);c.solid(k.d[q.r],M.mul(W,M.mul(M.basis(x,y,z,q.p),M.rx(PI/2))));}
   for(const s of[-1,1])c.plume({p:M.pt(W,[s*21.5,68.5,214-28*3]),v:3,tau:.9,r0:1.2,r1:8,life:8,rate:1.3,rise:1.6,dens:.7,seed:.31+s*.2});}});}
