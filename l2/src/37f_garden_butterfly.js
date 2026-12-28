// ---------- level 2, S7, the glass garden 6: the clockwork butterflies, brass with wings of coloured glass ----------
const FLIT=(()=>{const o={},K=KIT,T=K.M,B={m:T.brass},Q=PALMV,tr=M.tr,W=(...m)=>m.reduce((a,b)=>M.mul(a,b)),rad=PI/180;
 // the wing in its plane: x outwards, -z forwards. Angle from x to the front, how far the edge is there
 const EDGE={f:[[-14,.60],[-4,.70],[6,.80],[16,.86],[26,.96],[36,1.08],[45,1.13],[53,1.02],[60,.62]],h:[[-92,.36],[-80,.56],[-70,.96],[-62,.72],[-50,.70],[-38,.72],[-26,.70],[-15,.62],[-6,.48]]};
 const RING=[.13,.36,.60,.83,1];
 const net=k=>{const E=EDGE[k],R=rng(k==='f'?41:42);return E.map(([a,r],i)=>RING.map((q,j)=>{const w=j===0||j===4?q:q+(R()-.5)*.13,A=a*rad,l=r*w;return[cos(A)*l+.03,.035*sin(PI*w),-sin(A)*l+(k==='f'?-.05:.05)];}));};
 // the panes: kind 7, the colour stands in the last number
 const PANE={f:[[.30,.30,.10,.10,.30,.30,.10,.10],[.10,.10,.50,.10,.10,.30,.30,.70],[.10,.50,.10,.10,.50,.10,.70,.70],[.70,.90,.70,.90,.70,.90,.70,.90]],h:[[.30,.30,.10,.10,.10,.30,.30,.30],[.30,.10,.10,.30,.10,.10,.50,.10],[.70,.50,.10,.50,.10,.50,.10,.70],[.70,.70,.90,.70,.90,.70,.90,.70]]};
 o.panes=(k,s)=>{const g=new Q.Veg(),N=net(k),P=PANE[k];for(let i=0;i<N.length-1;i++)for(let j=0;j<4;j++){const q=[N[i][j],N[i][j+1],N[i+1][j+1],N[i+1][j]].map(p=>[p[0]*s,p[1],p[2]]),b=g.n,c=P[j][i],n=V.norm([(((i*7+j*3)%5)-2)*.05,1,(((i*3+j*5)%5)-2)*.05]);q.forEach((p,z)=>g.p(p,n,z===1||z===2?1:0,z>1?1:-1,7,0,1,c));g.i.push(b,b+1,b+2,b,b+2,b+3);}return g;};
 o.frame=(k,s)=>{const g=new K.Geo(),N=net(k),m=N.length,bar=(L,w,h,o2={})=>g.add(K.sweep(L.map(p=>[p[0]*s,p[1],p[2]]),K.rect(w,h,w*.2),{...B,fix:[0,1,0],caps:1,...o2}));
  for(let i=0;i<m;i++)bar(N[i],i===m-1&&k==='f'?.030:.013,.016);for(let j=1;j<5;j++)bar(N.map(r=>r[j]),j===4?.026:.010,j===4?.022:.014);
  // small rivets where the leads meet, a chain of balls along the edge
  for(let i=0;i<m;i++)for(let j=1;j<5;j++)g.add(K.ball(j===4?.019:.012,{...B,seg:8}),tr(N[i][j][0]*s,N[i][j][1]+.004,N[i][j][2]));return g;};
 o.body=()=>{const g=new K.Geo(),along=M.rx(-PI/2),L=(p,q={})=>g.add(K.lathe(p,{...B,seg:22,hard:30,...q}),along); // lathe axis -> -z (forwards)
  // rings of the abdomen, one smaller than the other, dark steel between
  for(let i=0;i<8;i++){const z=-.10-i*.066,r=.062*Math.pow(sin(PI*(.30+.62*(1-i/8.4))),.8);L([[r*.62,z-.060],[r*.98,z-.054],[r*1.08,z-.028],[r*.98,z-.006],[r*.62,z]]);L([[r*.6,z-.072],[r*.6,z+.004]],{m:T.steel});}
  // the chest: a drum with windows in which wheels turn, front and back plate
  L([[0,.17],[.05,.165],[.088,.145],[.092,.125],[.076,.118],[.076,-.078],[.092,-.085],[.088,-.105],[.05,-.12],[0,-.122]]);for(let i=0;i<14;i++){const a=i/14*TAU;g.add(K.ball(.0085,{...B,seg:8}),tr(cos(a)*.09,sin(a)*.09,-.135));g.add(K.ball(.0085,{...B,seg:8}),tr(cos(a)*.09,sin(a)*.09,.095));}
  // head with eyes of red glass, horns that end in spirals, rolled trunk, legs
  g.add(K.ball(.062,{...B,seg:18}),tr(0,.012,-.225));for(const s of[-1,1]){g.add(K.lathe([[.040,0],[.046,.010],[.040,.020],[.032,.020]],{...B,seg:16}),W(tr(s*.040,.022,-.245),M.rz(-s*1.15),M.rx(-.3)));g.add(K.ball(.034,{m:T.enamel,seg:16,seed:.4}),tr(s*.054,.028,-.250));
   const P=[];for(let i=0;i<=30;i++){const u=i/30;if(u<.6){const t=u/.6;P.push([s*(.02+.17*t*t+.03*t),.05+.21*sin(t*1.35),-.255-.24*t]);}else{const t=(u-.6)/.4,z=t*TAU*1.35,r=.040*(1-.75*t);P.push([s*(.22+.04-r*cos(z)),.2549+r*sin(z),-.495-.01*t]);}}g.add(K.tube(P,.0065,{...B,seg:7}));
   for(const[z,b]of[[-.12,-.10],[-.02,0],[.06,.09]])g.add(K.tube([[s*.05,-.05,z],[s*.15,-.10,z+b*.6],[s*.13,-.22,z+b],[s*.17,-.26,z+b*1.2]],.006,{m:T.steel,seg:6}));}
  g.add(K.tube(Array.from({length:26},(_,i)=>{const t=i/25,z=t*TAU*1.8,r=.050*(1-.8*t);return[0,-.035-.02-r*sin(z),-.285-.02+r*cos(z)-.02];}),.006,{m:T.copper,seg:6}));
  return g;};
 o.key=()=>{const g=new K.Geo();g.add(K.lathe([[.010,0],[.010,.11]],{m:T.steel,seg:10}));for(const s of[-1,1])g.add(K.sweep(K.circle(.044,18).map(q=>[s*.046+q[0],.150+q[1],0]),K.rect(.016,.014,.003),{...B,fix:[0,0,1],closed:1}));return g;};
 o.gears=()=>[K.gear(18,.0085,.014,5,'cross',B),K.gear(28,.0085,.012,6,'cross',{m:T.copper})];
 // how it moves: strokes in short runs with gliding between; angle of the wings over the plane
 o.beat=(n,s=0)=>{const t=n/30,run=sstep(-.35,.15,sin(t*1.7+s*9)),ph=(t*2.6+s*7)*TAU;return .34+.15*sin(t*1.1+s*5)+run*(.62*sin(ph)+.10*sin(2*ph));};
 let k=null;const kit=()=>{if(k)return k;k={body:L2.mesh(o.body()),key:L2.mesh(o.key()),g:o.gears().map(L2.mesh)};for(const w of['f','h'])for(const s of[1,-1]){k[w+s]=L2.mesh(o.frame(w,s));k['p'+w+s]=PALMS_.bed(o.panes(w,s),[{m:M.id(),k:[.5,.5,0,0]}],{shade:1})[0];}return k;};
 o.warm=()=>kit();
 // m(n): where it is; near: with wheels, key and body, else wings and body only
 o.draw=(c,n,m,{seed=0,near=1}={})=>{const q=kit(),h=n-.5,A=m(n),B_=m(h),wing=(M0,t,s,w)=>{const a=o.beat(t,seed)*(w==='h'?.86:1)+(w==='h'?.03:0);return W(M0,tr(s*.055,.045,w==='h'?.02:-.05),M.rz(s*a),M.rx(w==='f'?-.06:.04));};
  c.solid(q.body,A,B_,{tint:[.62,.045,.030]});for(const w of['f','h'])for(const s of[1,-1]){const a=wing(A,n,s,w),b=wing(B_,h,s,w);c.solid(q[w+s],a,b);PALMS_.draw(c,q['p'+w+s],a,b);}
  if(!near)return;const G=(M0,t)=>[W(M0,tr(0,.082,-.035),M.rx(-PI/2),M.rz(t*.10)),W(M0,tr(0,.088,.055),M.rx(-PI/2),M.rz(-t*.10*18/28)),W(M0,tr(0,.0,.13),M.rx(PI/2*.55),M.ry(t*.045))],a=G(A,n),b=G(B_,h);c.solid(q.g[0],a[0],b[0]);c.solid(q.g[1],a[1],b[1]);c.solid(q.key,W(A,tr(0,.075,.10),M.rx(.75),M.ry(n*.045)),W(B_,tr(0,.075,.10),M.rx(.75),M.ry(h*.045)));};
 // the one she meets
 o.hero=n=>{const q=L2.THINGS.butterfly.p,/* comes out of the ferns on the right and goes back there */side=t=>Math.pow(max(0,(4262-t)/42),2)+Math.pow(max(0,(t-4424)/30),2),p=t=>{const a=q(t),e=side(t);return V.add(a,M.dir(PALM.B,[8.2*e,1.6*e,1.2*e]));},a=p(n),v=V.sub(p(n+3),p(n-3)),y=Math.atan2(-v[0],-v[2]),lift=.035*sin(o.beat(n)*2);return W(tr(a[0],a[1]-lift,a[2]),M.ry(y-.42+.22*sin(n*.037)),M.rx(.42+.10*sin(n*.05)),M.rz(.16*sin(n*.043+1)),M.sc(.60,.60,.60));};
 // the small ones: each on its own round between the ways and the beds
 const SM=[];{const R=rng(77);for(let i=0;i<16;i++)SM.push({l:26+i*8.4+3*R(),u:(i%2?1:-1)*(6.6+2.2*R()),y:142.6+3.4*R(),r:.9+1.3*R(),w:.010+.008*R(),s:R(),z:.20+.10*R(),d:R()<.5?1:-1});}
 o.small=(c,n)=>{for(const q of SM){const at=t=>{const a=q.d*t*q.w+q.s*TAU;return[q.u+q.r*.8*cos(a),q.y+.5*sin(a*2.3+q.s*9)+.12*sin(o.beat(t,q.s)),-(q.l+q.r*1.7*sin(a))];};const m=t=>{const a=at(t),v=V.sub(at(t+1),at(t-1));return M.mul(PALM.B,W(tr(...a),M.ry(Math.atan2(-v[0],-v[2])),M.rx(.30),M.sc(q.z,q.z,q.z)));};if(V.len(V.sub(M.pt(PALM.B,at(n)),c.eye))<75)o.draw(c,n,m,{seed:q.s,near:0});}};
 return o;})();
