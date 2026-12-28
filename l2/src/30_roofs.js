// ---------- S1, lamplight roofs (pictures 0-600): the houses of the steep street, their shops, balconies, pipes; road, lamps, iron bridges ----------
// Everything local to a house: front looks to +z, foot y=0, middle x=0. LOT wide, DEEP deep.
var S1={LOT:12.3,DEEP:11,BASE:4.4,from:0,to:900};
{const M3=M,tr=M.tr,put=(g,x,y,z,ry=0)=>KIT.at(g,ry?M.mul(tr(x,y,z),M.ry(ry)):tr(x,y,z));
S1.put=put;S1.tick=(n,k=16)=>{const a=floor(n/k),t=(n-a*k)/5;return a+(t<1?1-(1-t)*(1-t)*(1+1.4*t):1);};   // a jerk on every pulse: runs, goes a little too far, rests
// an attic window with its little roof; foot y=0 at the front, reaches d back
S1.dormer=(lit,seed,d=2.2)=>{const K=KIT,T=K.M,g=new K.Geo(),w=1.5,h=1.7;g.add(K.wall(w,h,[[.25,.3,1,1.25,{style:'sash',lit,seed,sill:false,head:false,nx:2,ny:3}]],{m:T.wood,seed,pl:[.14,0]}),tr(-w/2,0,0));for(const x of[1,-1])g.add(put(K.box(.08,h,d,{m:T.slate,seed,bevel:0}),x*(w/2),h/2,-d/2));
 const r=.75;for(const x of[1,-1]){const a=[x*(w/2+.15),h-.1,.18],b=[x*(w/2+.15),h-.1,-d-.4],c=[0,h+r,-d-.4],e=[0,h+r,.18],q=x>0?[a,b,c,e]:[b,a,e,c];g.quad(...q,{m:T.slate,seed:seed+x});g.quad(...[...q].reverse(),{m:T.wood,ao:.5});g.add(K.bar(a,e,.05,.14,{m:T.wood,seed}));}g.face([[-w/2,h,0],[w/2,h,0],[0,h+r,0]],{m:T.wood,seed,pl:[.14,0]});return g;};
// shop on the ground floor: real room behind the glass (the clockwork in it moves, see frame). gears: places of the shows
S1.BAY=3.86;
S1.shop=v=>{const K=KIT,T=K.M,g=new K.Geo(),W=S1.LOT,z=S1.DEEP/2,B=S1.BAY,fm=[T.verdigris,T.wood,T.copper,T.wood,T.brass,T.verdigris][v%6];
 g.add(put(K.box(W-.05,S1.BASE,S1.DEEP-3,{m:T.brick,seed:v,bevel:0}),0,S1.BASE/2,-1.5));
 for(let i=0;i<4;i++)g.add(put(K.box(.46,S1.BASE-.5,.5,{m:T.stone,seed:v+i,pl:[.5,.62],bevel:.03}),-W/2+.25+i*(W-.5)/3,(S1.BASE-.5)/2,z-.02));
 for(let i=0;i<3;i++){const x=-W/2+.25+(i+.5)*(W-.5)/3,w=(W-.5)/3-.46;
  if(i===1){g.add(put(K.box(w,3.9,.2,{m:T.wood,seed:v+2,pl:[.16,0],bevel:0}),x,1.95,z-.45));g.add(put(K.window(1.3,2.05,{style:'arched',lit:true,seed:v*3+1,frame:fm,sill:false,head:false,nx:2,ny:3,deep:.05}),x,1.15,z-.32));g.add(put(K.box(1.3,1.0,.06,{m:fm,pl:[.65,.5],seed:v}),x,.62,z-.33));g.add(put(K.box(w,.14,.9,{m:T.stone,seed:v,bevel:.02}),x,.07,z-.1));g.add(put(K.ball(.05,{m:T.brass,seg:10,rows:6}),x+.5,1.12,z-.26));continue;}
  // the show: floor, back, sides, ceiling, all looking inwards
  const y0=.78,y1=3.55,zb=z-1.35,a=x-w/2,b=x+w/2,o={m:T.wood,pl:[.3,0],seed:v+i,ao:.95},c={m:T.plaster,seed:v,ao:.95};g.quad([a,y0,zb],[b,y0,zb],[b,y1,zb],[a,y1,zb],c);g.quad([a,y0,z-.1],[b,y0,z-.1],[b,y0,zb],[a,y0,zb],o);g.quad([a,y1,zb],[b,y1,zb],[b,y1,z-.1],[a,y1,z-.1],c);g.quad([a,y0,z-.1],[a,y0,zb],[a,y1,zb],[a,y1,z-.1],c);g.quad([b,y0,zb],[b,y0,z-.1],[b,y1,z-.1],[b,y1,zb],c);
  g.add(put(K.box(w,y0,.24,{m:T.wood,seed:v+7,pl:[.42,0],bevel:.02}),x,y0/2,z-.14));for(let k=0;k<=3;k++)g.add(put(K.box(.07,y1-y0,.09,{m:fm,seed:v,bevel:0}),a+w*k/3,(y0+y1)/2,z-.08));for(const y of[y0,y0+(y1-y0)*.72,y1])g.add(put(K.box(w,.08,.1,{m:fm,seed:v,bevel:0}),x,y,z-.08));
  // things for sale: brass balls, small boilers, bottles
  for(let k=0;k<5;k++){const q=a+.3+k*(w-.6)/4,h=.22+.3*hash1(v*9+i*5+k);g.add(put(K.lathe([[.02,0],[.11,.01],[.13,h*.4],[.07,h*.7],[.09,h*.75],[.03,h],[0,h+.04]],{m:[T.brass,T.copper,T.steel,T.enamel,T.brass][(k+v)%5],seg:12}),q,y0,z-.55-.2*hash1(k+v)));}
  g.lamps.push([x,y1-.35,z-.75]);}
 g.add(put(K.box(W-.2,.66,.24,{m:fm===T.wood?T.verdigris:T.wood,seed:v+4,pl:[3,0],bevel:.03}),0,3.96,z+.06));g.add(put(K.box(W,.16,.62,{m:T.stone,seed:v,bevel:.03}),0,S1.BASE-.06,z+.08));
 g.add(put(K.lampPost(.6,'wall',{w:.42}),-W/2+.25+(W-.5)/3,3.1,z+.24));return g;};
// the whole house v
S1.house=v=>{const K=KIT,T=K.M,W=S1.LOT,D=S1.DEEP,z=D/2,fh=3.1,F=[6,7,5,6,7,5][v],h=S1.BASE+F*fh,ty=['mansard','gable','mansard','gable','hip','gable'][v],pit=[46,47,46,42,44,50][v],k=Math.tan(pit*PI/180),g=S1.shop(v);
 g.add(K.house(W,D,F,{seed:21+v*13,lit:.46,shutters:v%3===1,fh,bay:[1.9,2.3,1.9,2.6,2.0,2.3][v],m:[T.brick,T.brick,T.plaster,T.brick,T.stone,T.brick][v],win:v===3?'factory':undefined,roof:{type:ty,pitch:pit,m:v===4?T.verdigris:v===2?T.copper:T.slate,ridge:v===4||v===2?T.copper:T.tile}}),tr(0,S1.BASE,0));
 const b=W/floor(W/[1.9,2.3,1.9,2.6,2.0,2.3][v]),bx=i=>-W/2+b*(i+.5),bal=(i,j,f,st)=>{const y=S1.BASE+f*fh+.05,a=bx(i)-b*.46,e=bx(j)+b*.46,d=1.0;g.add(put(K.box(e-a,.1,d,{m:T.stone,seed:f+i,bevel:.02}),(a+e)/2,y,z+d/2));g.add(K.railing([[a+.05,y+.05,z+.05],[a+.05,y+.05,z+d-.06],[e-.05,y+.05,z+d-.06],[e-.05,y+.05,z+.05]],.95,st));for(const x of[a+.2,e-.2]){g.add(K.bar([x,y-.75,z+.02],[x,y-.06,z+d-.15],.05,.09,{m:T.iron}));g.add(K.bar([x,y-.1,z],[x,y-.1,z+d-.1],.05,.07,{m:T.iron}));}
  if((i+f+v)%2===0)for(let q=0;q<3;q++){const x=mix(a+.4,e-.4,q/2);g.add(put(K.lathe([[.1,0],[.15,.24],[.17,.24],[.17,.28],[.12,.26],[0,.25]],{m:T.tile,seg:10}),x,y+.05,z+d-.3));for(let l=0;l<9;l++){const t=l*2.4,r=.12+.12*hash1(l+q),p=[x+cos(t)*r,y+.4+.22*hash1(l*3+q),z+d-.3+sin(t)*r];g.add(K.at(K.ball(.10,{m:T.leaf,seg:6,rows:4,seed:l*.1}),M.mul(tr(...p),M.sc(1.2,.7,1))));}}};
 const N=floor(W/[1.9,2.3,1.9,2.6,2.0,2.3][v]);
 if(v===0){bal(0,N-1,1,'bars');bal(1,2,3,'scroll');bal(3,4,3,'scroll');}if(v===1){bal(1,1,2,'scroll');bal(3,3,3,'scroll');bal(1,1,4,'scroll');}if(v===2){bal(0,1,1,'scroll');bal(N-2,N-1,1,'scroll');bal(2,3,3,'bars');}if(v===3){bal(0,N-1,4,'cross');}if(v===4){bal(1,N-2,1,'scroll');bal(0,0,3,'scroll');bal(N-1,N-1,3,'scroll');bal(1,N-2,5,'bars');}if(v===5){bal(0,0,2,'scroll');bal(2,2,2,'scroll');bal(N-1,N-1,2,'scroll');}
 // rain pipe, and on two houses the great copper steam pipe with its valve
 g.add(K.pipe([[W/2-.3,h-.4,z+.3],[W/2-.3,h-.9,z+.14],[W/2-.3,.4,z+.14]],.06,3.1,{m:T.verdigris,bend:.12}));
 if(v===1||v===4){const x=-W/2+.55;g.add(K.pipe([[x,4.6,z+.05],[x,4.9,z+.42],[x,h+.9,z+.42],[x,h+1.7,z-.6],[x+1.2,h+3.2,z-1.6],[x+1.2,h+5.4,z-1.6]],.24,2.6,{bend:.5}));g.add(put(K.wheelValve(.3),x,8.6,z+.66));g.add(put(K.gauge(.22,1.2),x+.02,9.6,z+.68));g.smoke.push([x+1.2,h+5.5,z-1.6,.3]);}
 // lanterns high on the front: they light the upper walls and her
 for(const[x,f]of[[[-W/2+b*2,3],[W/2-b*1,5]],[[-W/2+b*3,4]],[[W/2-b*2,2],[-W/2+b,4]],[[-W/2+b*2,2],[W/2-b*2,5]],[[0,3],[W/2-b,6]],[[-W/2+b*2,3]]][v])g.add(put(K.lampPost(.6,'wall',{w:.46}),x,S1.BASE+f*fh+1.1,z));
 // roof: attic windows, chimneys, a tank
 const r0=v*7;if(ty==='mansard')for(const x of[-3.9,0,3.9])g.add(put(S1.dormer(hash1(r0+x+4)<.6,r0+x),x,h+.3,z-.12,0));if(ty==='gable')for(const x of v===3?[]:[-3,3])g.add(put(S1.dormer(hash1(r0+x+9)<.55,r0+x,3),x,h+1.0*k,z-1.0));
 const top=ty==='mansard'?h+3.4:h+D/2*k*.72;g.add(put(K.chimney(top>h+3.8?3.6:3.0,1.9,'brick',{seed:v+3,pots:4}),-W/2+1.4,top-.6,-1.6,PI/2));g.add(put(K.chimney(3.4,1.4,'brick',{seed:v+8,pots:3}),W/2-1.6,top-1.2,-2.2));
 // life on the roofs: a water tank on legs, a copper vent with a cowl, a pipe along the ridge, a small boiler
 const slope=zz=>h+(D/2-abs(zz))*k*(ty==='mansard'?.55:1);
 if(v===0||v===3){const zz=-D*.24,y=slope(zz)-.6;g.add(put(K.lathe([[1.15,0],[1.18,.1],[1.18,1.9],[1.3,1.95],[.7,2.45],[.1,2.7],[0,2.75]],{m:T.wood,seg:20,pl:[.2,0],seed:v}),1.6,y+2.0,zz));for(const q of[.35,1.1,1.75])g.add(put(K.lathe([[1.18,-.04],[1.21,-.04],[1.21,.04],[1.18,.04]],{m:T.iron,seg:20}),1.6,y+2.0+q,zz));for(const a of[-.8,.8])for(const e of[-.8,.8])g.add(K.bar([1.6+a*1.15,y-1.2,zz+e*1.15],[1.6+a,y+2.0,zz+e],.12,.12,{m:T.iron}));g.add(K.pipe([[2.9,y+2.2,zz],[3.4,y+2.2,zz],[3.4,y-1.0,zz]],.07,2.2,{m:T.copper,bend:.2}));}
 for(const[x,zz,q]of[[-2.6,D*.2,.30],[3.6,D*.22,.24]]){if(ty==='mansard')continue;const y=slope(zz)-.4;g.add(put(K.lathe([[q,0],[q,1.25],[q+.05,1.27],[q+.05,1.33],[q*.8,1.36]],{m:T.copper,seg:16,seed:x}),x,y,zz));g.add(put(K.lathe([[q*1.7,1.5],[q*1.2,1.72],[q*.3,1.9],[.03,2.05],[0,2.06]],{m:T.copper,seg:16,seed:x}),x,y,zz));for(let a=0;a<3;a++)g.add(K.bar([x+q*.8*cos(a*2.1),y+1.3,zz+q*.8*sin(a*2.1)],[x+q*1.2*cos(a*2.1),y+1.62,zz+q*1.2*sin(a*2.1)],.025,.025,{m:T.iron}));if(x<0)g.smoke.push([x,y+1.6,zz,.22]);}
 if(v===1||v===3||v===5){const y=slope(0)+.32;g.add(K.pipe([[-W/2+.6,y-1.6,.5],[-W/2+.6,y,.15],[W/2-2.4,y,.15],[W/2-2.4,y+1.1,.15]],.13,1.6,{m:T.copper,bend:.3}));}
 if(v===2||v===5){g.add(put(K.chimney(4.4,.5,'iron'),1.8,top-.4,-1.4));}
 return g;};
// ---- the road: cobbles, kerbs, pavements, two rails, lamps, steps of the square at the top
S1.road=()=>{const K=KIT,T=K.M,S=L2.STREET,g=new K.Geo(),p=(s,k,y=0)=>{const a=S.at(s);let d=a.d,q=a.p;if(s<0){q=[a.p[0]+d[0]*s,a.p[1]+d[1]*s];}const r=[-d[1],d[0]];return[q[0]+r[0]*k,S.y(max(s,0))+y,q[1]+r[1]*k];};S1.at=p;
 for(let s=-14;s<S.len+4;s+=3){const e=s+3,c={m:T.cobble},f=(k0,k1,y0,y1,o,u)=>g.quad(p(s,k0,y0),p(s,k1,y1),p(e,k1,y1),p(e,k0,y0),o,[[k0,s],[k1,s],[k1,e],[k0,e]]);f(-4.6,0,0,.07,c);f(0,4.6,.07,0,c);for(const k of[-1,1]){const a=k*4.6,b=k*8.4,o={m:T.slate,pl:[.9,1.1],seed:k+2};k>0?f(a,b,.17,.2,o):f(b,a,.2,.17,o);const q=[p(s,a,0),p(e,a,0),p(e,a,.17),p(s,a,.17)];k>0?g.quad(q[0],q[3],q[2],q[1],{m:T.stone,pl:[.9,.4]}):g.quad(q[0],q[1],q[2],q[3],{m:T.stone,pl:[.9,.4]});}}
 const P=[];for(let s=-6;s<=S.len;s+=1.5)P.push(p(s,0,-.085));const R=P.map((q,i)=>i&&i<P.length-1?V.mix(q,V.mix(P[i-1],P[i+1],.5),.6):q);g.add(K.rail(R,{gauge:1.35,sleepers:0}));return g;};
L2.STAND.push([-60,640]);
// the eye is used to the dark at the start
L2.EXP[0][1]=1.22;L2.EXP.push([420,1.2],[720,1]);
L2.add({id:'S1 street',from:S1.from,to:S1.to,
 init(K){const S=L2.STREET,road=L2.mesh(S1.road()),H=[];for(let v=0;v<6;v++)H.push(L2.mesh(S1.house(v)));
  // which house where: no two equal ones side by side or face to face
  const at=[],sh=[],O=[[3,0,2,1,4,5],[1,5,4,0,3,2]];[-1,1].forEach((k,a)=>{let i=0;for(let s=1+a*4;s<S.len-5;s+=S1.LOT+.12,i++){const q=S.at(s+S1.LOT/2),v=O[a][i%6],e=S.w/2+S1.DEEP/2+.1+.35*hash1(i*3+a),y=S.y(s+S1.LOT)-.25,m=M.mul(tr(q.p[0]+q.r[0]*k*e,y,q.p[1]+q.r[1]*k*e),M.ry(Math.atan2(-q.r[0]*k,-q.r[1]*k)));if(L2.boxFree){const d=L2.boxFree({c:M.pt(m,[0,14,0]),h:[6.2,14+4,6.4],yaw:Math.atan2(-q.r[0]*k,-q.r[1]*k)}).d;if(d<3)console.log('S1 house too near',i,k,d);}at.push({v,m,i:at.length});}});
  const lp=L2.mesh(K.lampPost(4.4,'post')),ld=L2.mesh(K.lampPost(4.8,'double')),L=[];for(let s=4,j=0;s<S.len;s+=15.5,j++){const k=j%2?1:-1;L.push({l:lp,m:tr(...S1.at(s,k*5.3,.17))});}for(const[s,k]of[[-8,-5.5],[-8,5.5]])L.push({l:ld,m:tr(...S1.at(s,k,.17))});
  // two iron bridges from house to house: one below her way, one above it
  const br=[[58,-9.5,1.7,'arch'],[104,24.6,1.6,'truss']].map(([s,,w,st])=>L2.mesh(K.bridge(16.2,w,st,{rise:2.2,h:2.3,seed:s}))),bm=[[58,36.0],[104,41.4]].map(([s,y])=>{const q=S.at(s);return M.mul(tr(q.p[0],y,q.p[1]),M.ry(Math.atan2(-q.r[1],q.r[0])));});
  // clockwork of the shop windows: three wheels that mesh, one tooth a pulse
  const mo=.052,t=[30,18,12],st=['cross','web','cross'],mt=[K.M.brass,K.M.steel,K.M.copper],G=t.map((q,i)=>L2.mesh(K.gear(q,mo,.07,i?4:6,st[i],{m:mt[i],seed:i})));
  const aw=L2.mesh((()=>{const g=new K.Geo(),w=3.5,o={m:K.M.linen};for(let i=0;i<8;i++){const a=i/8,b=(i+1)/8,f=u=>[u,.95-.75*u-.12*sin(u*PI),1.5*u];const p=(x,u)=>[x,f(u)[1],f(u)[2]];g.quad(p(-w/2,b),p(w/2,b),p(w/2,a),p(-w/2,a),o,[[0,b*1.7],[w,b*1.7],[w,a*1.7],[0,a*1.7]]);}g.quad([-w/2,0,1.5],[w/2,0,1.5],[w/2,.2,1.5],[-w/2,.2,1.5],o,[[0,0],[w,0],[w,.2],[0,.2]]);for(const x of[1,-1])g.add(K.bar([x*w/2,.2,1.5],[x*w/2,.4,0],.03,.03,{m:K.M.iron}));return g;})());
  const shows=[],awn=[[],[],[]];for(const q of at)for(const i of[0,2]){const x=(i-1)*(S1.LOT-.5)/3;shows.push(M.mul(q.m,tr(x-.45,2.15,S1.DEEP/2-1.15)));if((q.i*2+i/2)%3<2)awn[(q.i+i)%3].push({m:M.mul(q.m,tr(x,3.35,S1.DEEP/2+.18)),seed:q.i*.17});}
  return{road,H,at,sets:H.map((_,v)=>K.instances(at.filter(q=>q.v===v).map(q=>({m:q.m,seed:(q.i*.377)%1,tint:(q.i*.618%1-.5)*.36})))),L,br,bm,G,t,mo,shows,aw,awn:awn.map(a=>K.instances(a))};},
 frame(n,c){const k=c.kit;c.solid(k.road);k.H.forEach((h,i)=>c.inst(h,k.sets[i]));for(const l of k.L){c.solid(l.l,l.m);KIT.lamps(c,l.l,l.m,n,{r:19,col:[30,16.5,6.3],glow:.9});}k.br.forEach((b,i)=>c.solid(b,k.bm[i]));
  for(const q of k.at){const h=k.H[q.v],lit=KIT.lit(n);h.lamps.forEach((p,i)=>{const w=M.pt(q.m,p),wall=i>=2,far=i<2?1-sstep(45,75,V.len(V.sub(w,c.eye))):1;if(far>0)c.lamp({p:w,col:V.mul(i===2?[9,5,1.9]:wall?[8,4.5,1.8]:[5.2,3.2,1.35],lit*far),r:i===2?9:wall?16:4.2});if(wall)c.glow({p:w,r:.7,col:[.4*lit,.22*lit,.07*lit]});});}
  const A=(n,m)=>{const a=S1.tick(n)*TAU/k.t[0],r=KIT.pitchR,f1=-.35,f2=1.25,d1=r(k.t[0],k.mo)+r(k.t[1],k.mo),d2=r(k.t[0],k.mo)+r(k.t[2],k.mo);return[M.mul(m,M.rz(a)),M.mul(m,M.mul(tr(d1*cos(f1),d1*sin(f1),0),M.rz(KIT.meshAngle(k.t[0],a,k.t[1],f1)))),M.mul(m,M.mul(tr(d2*cos(f2),d2*sin(f2),0),M.rz(KIT.meshAngle(k.t[0],a,k.t[2],f2))))];};
  const B=[[],[],[]];for(const m of k.shows){if(V.len(V.sub([m[12],m[13],m[14]],c.eye))>75)continue;const a=A(n,m),b=A(n-.5,m);for(let i=0;i<3;i++)B[i].push({m:a[i],pm:b[i],k:[i*.3,0,0,0]});}B.forEach((l,i)=>c.inst(k.G[i],l));
  // steam and smoke of the roofs near her
  {const lit=1;k.at.forEach((q,j)=>k.H[q.v].smoke.slice(0,2).forEach((s,i)=>{const p=M.pt(q.m,s),f=1-sstep(110,170,V.len(V.sub(p,c.eye)));if(f>0&&L2.free(p).d>7)c.plume({p,dir:[0,1,0],v:1.3,tau:.6,r0:.2,r1:1.9,life:4.5,rate:2.2,rise:1.1,dens:.42*f,col:[.62,.62,.66],seed:j*17+i*5+301});}));}
  k.awn.forEach((s,i)=>c.inst(k.aw,s,{two:1,stripe:1.5,tint:[[.62,.56,.44],[.60,.58,.50],[.58,.50,.36]][i],tint2:[[.05,.10,.20],[.30,.05,.035],[.06,.15,.12]][i]}));}});
}

// ---- light upon her: the moon stronger than on the walls, blue from the open sky, warm from the street below
{const old=L2.sunOnHer;L2.sunOnHer=n=>(old?old(n):1)*(1+2.6*(1-sstep(480,680,n))+9*(1-sstep(120,260,n)));
L2.rooms.push({a:[-90,-10,-262],b:[120,95,40],soft:16,yaw:0,sky:1,amb:[0,0,0],dust:0,light:(p,n)=>{const w=1-sstep(520,700,n),s=sstep(-24,-60,p[2])*w,q=KIT.lit(n);return d=>{const u=max(d[1],0),l=max(-d[1],0),h=1-u-l;return V.add(V.mul([.055,.085,.165],(u+.5*h)*w*(1+3.6*(1-sstep(120,260,n)))),V.mul([.34,.19,.075],(l*1.0+h*.35)*s*q));};}});}
