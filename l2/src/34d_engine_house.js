// ---------- S4 the great engine: the house: a nave for the steam engines, and the tower of the wheels ----------
const ENH={RIB:{a:38,h:44,y:28},
 // half width of the pointed arch at height y above its spring; a: half width below, h: height
 arch:(a,h,n=14)=>{const R=(a*a+h*h)/(2*a),t1=Math.asin(min(1,h/R)),P=[];for(let i=0;i<=n;i++){const t=t1*i/n;P.push([R*cos(t)-(R-a),R*sin(t)]);}return P;},
 // one bay of a wall with a pointed window. Local: x along, y up, z towards the room, wall face at z=0. w width, y0..y1 the bay, o {a,s sill,p spring,h height of the point, d depth}
 bay(S,G,w,y0,y1,o,mat=ENS.M.brick){const K=ENS.M,P=this.arch(o.a,o.h),t=[];S.face([[-w/2,y0,0],[-o.a,y0,0],[-o.a,o.p,0],[-w/2,o.p,0]],mat,[0,0,1]);S.face([[w/2,y0,0],[o.a,y0,0],[o.a,o.p,0],[w/2,o.p,0]],mat,[0,0,1]);if(o.s>y0)S.face([[-o.a,y0,0],[o.a,y0,0],[o.a,o.s,0],[-o.a,o.s,0]],mat,[0,0,1]);
  for(let i=0;i<P.length-1;i++)for(const q of[-1,1]){const[a,b]=[P[i],P[i+1]];S.face([[q*a[0],o.p+a[1],0],[q*b[0],o.p+b[1],0],[q*w/2,o.p+b[1],0],[q*w/2,o.p+a[1],0]],mat,[0,0,1]);S.face([[q*a[0],o.p+a[1],0],[q*b[0],o.p+b[1],0],[q*b[0],o.p+b[1],-o.d],[q*a[0],o.p+a[1],-o.d]],K.stone,[-q,-.4,0]);
   S.bar(K.stone,[q*(a[0]+.35),o.p+a[1],.12],[q*(b[0]+.35),o.p+b[1]+(b[0]<.1?.3:0),.12],.7,.42,[0,0,1],.08);}
  S.face([[-w/2,o.p+o.h,0],[w/2,o.p+o.h,0],[w/2,y1,0],[-w/2,y1,0]],mat,[0,0,1]);
  if(w>20&&!o.plain)for(const q of[-1,1]){const x0=o.a+.75,x1=w/2-1.2;for(let y=o.s;y<y1-1;y+=5.6)S.box(K.stone,[q*(x0+x1)/2,y,.12],[(x1-x0)/2,.24,.2],.06);const cx=q*(x0+x1)/2,cy=o.p+o.h*.72,rg=(r,t,m,z=.2)=>S.turn(m,[[-.1,r-t],[z,r-t],[z+.12,r-t*.6],[z+.12,r+t*.6],[z,r+t],[-.1,r+t]],36,[cx,cy,0]);rg(2.2,.34,K.stone,.25);rg(1.25,.10,K.gilt);rg(.5,.12,K.gilt);for(let k=0;k<8;k++){const t=k*PI/4;S.bar(K.iron,[cx+cos(t)*.5,cy+sin(t)*.5,.2],[cx+cos(t)*1.95,cy+sin(t)*1.95,.2],.12,.2,[0,0,1],.03);}}
  for(const q of[-1,1]){S.face([[q*o.a,o.s,0],[q*o.a,o.p,0],[q*o.a,o.p,-o.d],[q*o.a,o.s,-o.d]],K.stone,[-q,0,0]);S.bar(K.stone,[q*(o.a+.35),o.s,.12],[q*(o.a+.35),o.p,.12],.7,.42,[0,0,1],.08);}
  S.face([[-o.a,o.s,.5],[o.a,o.s,.5],[o.a,o.s,-o.d],[-o.a,o.s,-o.d]],K.stone,[0,1,0]);S.box(K.stone,[0,o.s-.3,.3],[o.a+.9,.32,.5],.07);
  // iron tracery: mullions, cross bars, small points and a rose
  const zz=-o.d*.6,n=o.n||4,H=x=>{let k=0;while(k<P.length-1&&P[k+1][0]>abs(x))k++;const[a,b]=[P[k],P[min(k+1,P.length-1)]];return o.p+(abs(x)>=o.a?0:mix(a[1],b[1],clamp((a[0]-abs(x))/(a[0]-b[0]||1))));},mw=o.a*.035+.05;
  for(let i=1;i<n;i++){const x=(i/n*2-1)*o.a,top=i===n/2?o.p+o.h*.30:o.p+o.h*.12;S.box(K.iron,[x,(o.s+top)/2,zz],[mw,(top-o.s)/2,.16],.03);}
  for(let y=o.s+2.4;y<o.p;y+=2.4)S.box(K.iron,[0,y,zz],[o.a,mw*.6,.10],.02);
  for(let i=0;i<n;i++){const x=((i+.5)/n*2-1)*o.a,a=o.a/n,A=this.arch(a,a*1.7,5);for(let k=0;k<5;k++)for(const q of[-1,1])S.bar(K.iron,[x+q*A[k][0],o.p+A[k][1]-o.h*.05,zz],[x+q*A[k+1][0],o.p+A[k+1][1]-o.h*.05,zz],mw*1.5,.24,[0,0,1],.02);}
  const ry=o.p+o.h*.50,rr=o.a*.40,ring=(cx,cy,r,w)=>S.turn(K.iron,[[-.14,r-w],[-.14,r+w],[.14,r+w],[.14,r-w],[-.14,r-w]],24,[cx,cy,zz]);ring(0,ry,rr,mw*1.2);for(let i=0;i<6;i++){const t=i*PI/3+.52;ring(cos(t)*rr*.60,ry+sin(t)*rr*.60,rr*.34,mw*.7);}ring(0,ry,rr*.22,mw*.7);
  for(const q of[-1,1])S.bar(K.iron,[q*rr*.9,ry-rr*.5,zz],[q*o.a*.93,o.p+o.h*.10,zz],mw*1.4,.2,[0,0,1],.02);S.bar(K.iron,[0,ry+rr,zz],[0,o.p+o.h,zz],mw*1.6,.2,[0,0,1],.02);
  G.face([[-o.a-.3,o.s,zz-.05],[o.a+.3,o.s,zz-.05],[o.a+.3,o.p+o.h,zz-.05],[-o.a-.3,o.p+o.h,zz-.05]],K.window,[0,0,1]);},
 // walk of iron plates on brackets along a wall: from x0 to x1 (local x), width d, at height y
 walk(S,x0,x1,y,d,o={}){const K=ENS.M,z0=o.z||0;S.box(K.plate,[(x0+x1)/2,y-.06,z0+d/2],[(x1-x0)/2,.06,d/2],.02);S.beam(K.green,[x0,y-.36,z0+d-.12],[x1,y-.36,z0+d-.12],.24,.46,[0,1,0],.05,{edge:K.gilt,rib:3,rv:o.rv});S.rail(K.gun,[[x0,y,z0+d-.08],[x1,y,z0+d-.08]],{step:1.5,knob:K.brass});const n=max(1,Math.round((x1-x0)/(o.br||4)));for(let i=0;i<=n;i++){const x=mix(x0+.3,x1-.3,i/n);S.bar(K.green,[x,y-.4,z0],[x,y-.4,z0+d-.1],.16,.3,[0,1,0],.03);S.bar(K.green,[x,y-d*.95-.5,z0+.05],[x,y-.55,z0+d-.3],.12,.16,[0,1,0],.02);}},
 lamp(S,G,LL,p,k=1,o={}){const K=ENS.M;if(o.arm)S.pipe(K.brass,[V.add(p,o.arm),V.add(p,[o.arm[0],-.5*k,o.arm[2]]),V.add(p,[0,-.5*k,0]),V.add(p,[0,-.2*k,0])],.04*k,{R:.25*k,seg:8});S.lathe(K.brass,V.add(p,[0,-.32*k,0]),[0,1,0],[[0,.0],[0,.10*k],[.06*k,.17*k],[.12*k,.10*k]],14);G.ball(K.lamp,p,.27*k,14);S.lathe(K.brass,V.add(p,[0,.23*k,0]),[0,1,0],[[0,.14*k],[.05*k,.20*k],[.10*k,.10*k],[.24*k,.05*k],[.26*k,0]],14);LL.push({p:S.m?M.pt(S.m,p):p,k:o.k||1,w:o.w||9});},
 build(){const S=new ENS(),G=new ENS(),K=ENS.M,LL=[],N=ENG.NAVE,T=ENG.TOWER,R=this.RIB,W=(m,f)=>S.at(m,()=>G.at(m,()=>f()));
  // ==== nave: 13 bays of 12.5 m
  const side=s=>M.basis([0,0,-s],[0,1,0],[-s,0,0],[s*N.h,0,0]);   // local x runs to -z on the right wall, room = +z
  for(const s of[-1,1])for(let i=0;i<13;i++){const zc=51.75+i*12.5+.5;S.seed=hash1(i*7+s);W(M.mul(side(s),M.tr(-s*zc,0,0)),()=>{
    this.bay(S,G,12.5,16,60,{a:4,s:30,p:46,h:9.5,d:1.8,n:4});S.face([[-6.25,0,0],[6.25,0,0],[6.25,16,0],[-6.25,16,0]],K.tile,[0,0,1]);
    S.box(K.stone,[0,16.2,.35],[6.25,.35,.5],.08);S.box(K.stone,[0,1,.3],[6.25,1,.4],.1);
    // blind arch with pipes and a gauge below
    const A=this.arch(3.6,5,8);for(let k=0;k<8;k++)for(const q of[-1,1])S.bar(K.stone,[q*A[k][0],8+A[k][1],.12],[q*A[k+1][0],8+A[k+1][1],.12],.6,.4,[0,0,1],.07);for(const q of[-1,1])S.bar(K.stone,[q*3.6,2,.12],[q*3.6,8,.12],.6,.4,[0,0,1],.07);
   });}
  // piers and ribs
  const rib=this.arch(R.a,R.h,22),O=rib.map((p,i)=>{const a=rib[max(0,i-1)],b=rib[min(22,i+1)],d=V.norm([b[0]-a[0],b[1]-a[1],0]);return[p[0]+d[1]*1.9,p[1]-d[0]*1.9];});
  for(let i=0;i<=13;i++){const z=46+i*12.5+(i?0:1.2);S.seed=hash1(i*3.1);
   for(const s of[-1,1]){
    // pier: four green angle posts laced together, on a stone foot, with a gilt capital
    S.box(K.stone,[s*39.4,1.4,z],[2.3,1.4,1.5],.14);S.box(K.stone,[s*39.4,3,z],[1.95,.3,1.2],.1);for(const x of[-1,1])for(const q of[-1,1])S.box(K.green,[s*39.4+x*1.25,15.5,z+q*.62],[.24,12.5,.17],.05,K.gilt);
    S.lattice(K.green,[s*39.4,3.2,z-.62],[s*39.4,28,z-.62],.24,2.5,[1,0,0],{t:.2,k:1});S.lattice(K.green,[s*39.4,3.2,z+.62],[s*39.4,28,z+.62],.24,2.5,[1,0,0],{t:.2,k:1});
    for(const[y,k]of[[27.6,1],[28.1,1.15],[28.7,1.0]])S.box(y===28.1?K.gilt:K.green,[s*39.4,y,z],[1.75*k,.26,1.0*k],.09,K.gilt);
    // the rib: two curved booms, laced
    for(let k=0;k<22;k++){const a=rib[k],b=rib[k+1],c=O[k],d=O[k+1],p=(q,dz)=>[s*q[0],R.y+q[1],z+dz],up=[0,0,1];for(const f of[-.42,.42]){S.bar(K.green,p(a,f),p(b,f),.42,.20,up,.04,K.gilt);S.bar(K.green,p(c,f),p(d,f),.42,.20,up,.04,K.gilt);S.bar(K.green,p(a,f),p(d,f),.20,.07,up,0);S.bar(K.green,p(b,f),p(c,f),.20,.07,up,0);S.bar(K.green,p(a,f),p(c,f),.16,.08,up,0);S.boltRing(K.iron,p(V.mix([...a,0],[...c,0],.5),f+Math.sign(f)*.05),[0,0,f],.02,1,.09,1);}
     S.bar(K.green,p(V.mix([...a,0],[...b,0],.5),-.42),p(V.mix([...a,0],[...b,0],.5),.42),.3,.1,[0,1,0],0);}
    // spandrel: circles between rib, wall and roof
    for(const[cx,cy,r]of[[37.6,47.5,3.6],[33.6,54.6,2.5],[39.8,41.2,1.7]])S.turn(K.green,[[-.12,r-.18],[-.12,r+.18],[.12,r+.18],[.12,r-.18],[-.12,r-.18]],36,[s*cx,cy,z]);
    S.lattice(K.green,[s*41.4,28,z],[s*41.4,59,z],.5,1.0,[1,0,0],{t:.16,k:1,rv:0});}
   S.lathe(K.gilt,[0,R.y+R.h-1.2,z],[0,1,0],[[-2.6,0],[-2.4,.2],[-1.6,.55],[-.6,.35],[0,.9],[.5,1.1],[.9,.8]],20);
   S.lattice(K.green,[-41.8,59.4,z],[0,76.5,z],.5,1.3,[0,1,0],{t:.18,k:1,rv:0});S.lattice(K.green,[41.8,59.4,z],[0,76.5,z],.5,1.3,[0,1,0],{t:.18,k:1,rv:0});
   if(i)for(const s of[-1,1])S.rod(K.steel,[s*36.4,28.4,z],[s*2,R.y+R.h-3,z],.05,6);}
  // a chain of lamps on the last rib, before the great wheel
  for(let k=1;k<22;k+=2)for(const s of[-1,1])this.lamp(S,G,LL,[s*(rib[k][0]-1.1),R.y+rib[k][1]-.8,48.2],1.5,{k:.30,w:26});
  // roof: boards between purlins, a strip of glass along the ridge
  for(const s of[-1,1]){const f=t=>[s*mix(42,0,t),mix(60,77.4,t)];for(let k=0;k<13;k++){const[x,y]=f((k+.3)/13);S.beam(K.green,[x,y-.35,N.z0],[x,y-.35,N.z0+162.5],.3,.55,[0,1,0],.06,{rib:6.25});}
   const a=f(0),b=f(.80),c=f(1);for(let i=0;i<13;i++){const z=N.z0+i*12.5;for(let j=0;j<10;j++){S.seed=hash1(i*17+j*3+s);const u=f(j/10*.80),w=f((j+1)/10*.80);S.face([[u[0],u[1],z],[w[0],w[1],z],[w[0],w[1],z+12.5],[u[0],u[1],z+12.5]],K.wood,[0,-1,0],.7);}}
   G.face([[b[0],b[1],N.z0],[c[0],c[1],N.z0],[c[0],c[1],N.z0+162.5],[b[0],b[1],N.z0+162.5]],K.window,[0,-1,0]);for(let i=0;i<=130;i++){const z=N.z0+i*1.25;S.bar(K.iron,[b[0],b[1]-.1,z],[c[0],c[1]-.1,z],.07,.14,[0,1,0],0);}}
  // floor
  {const y=ENG.FL;S.face([[-N.h,y,N.z0-4],[N.h,y,N.z0-4],[N.h,y,N.z1],[-N.h,y,N.z1]],K.floor,[0,1,0]);}
  // ==== tower: 92 m square, 172 m high; four bays a side, three rows of windows; ahead (-z) the open gate at 150 m, behind the arch to the nave
  const walls=[[M.basis([0,0,1],[0,1,0],[-1,0,0],[46,0,0]),0],[M.basis([1,0,0],[0,1,0],[0,0,1],[0,0,-46]),1],[M.basis([0,0,-1],[0,1,0],[1,0,0],[-46,0,0]),2],[M.basis([-1,0,0],[0,1,0],[0,0,-1],[0,0,46]),3]];
  for(const[m,w]of walls)W(m,()=>{for(let i=0;i<4;i++){const x=-34.5+23*i;S.seed=hash1(w*9+i);W(M.tr(x,0,0),()=>{
     if(w===3){if(abs(x)>30||1){this.bay(S,G,23,90,130,{a:4.5,s:92,p:112,h:13,d:2.6,n:4},K.tile);this.bay(S,G,23,130,172,{a:4.5,s:134,p:150,h:13,d:2.6,n:4},K.tile);}}
     else{if(w===1)this.bay(S,G,23,0,46,{a:7.6,s:7,p:27,h:15.5,d:2.6,n:6,plain:1},K.tile);else S.face([[-11.5,0,0],[11.5,0,0],[11.5,46,0],[-11.5,46,0]],K.tile,[0,0,1]);this.bay(S,G,23,46,88,{a:4.5,s:50,p:70,h:14,d:2.6,n:4},K.tile);this.bay(S,G,23,88,130,{a:4.5,s:92,p:112,h:14,d:2.6,n:4},K.tile);if(w===1&&i===1)this.gate(S,23,130,172);else this.bay(S,G,23,130,172,{a:4.5,s:134,p:150,h:13,d:2.6,n:4},K.tile);
      if(w!==1)for(const q of[-1,1]){const A=this.arch(4.6,7,8),cx=q*5.6;for(let k=0;k<8;k++)for(const e of[-1,1])S.bar(K.stone,[cx+e*A[k][0],30+A[k][1],.15],[cx+e*A[k+1][0],30+A[k+1][1],.15],.7,.5,[0,0,1],.08);for(const e of[-1,1])S.bar(K.stone,[cx+e*4.6,6,.15],[cx+e*4.6,30,.15],.7,.5,[0,0,1],.08);}}
     });}
    // clustered piers between the bays, bands of stone, walks
    for(let i=0;i<5;i++){const x=-46+23*i;for(const[r,dx,dz]of[[.75,0,1.1],[.42,-.95,.55],[.42,.95,.55]]){const y0=w===3?92:0,cl=clamp(x+dx,-45.2,45.2);S.rod(K.stone,[cl,y0,dz],[cl,170,dz],r,12);for(const y of w===3?[128]:[20,46,88,128])S.lathe(K.stone,[cl,y,dz],[0,1,0],[[-.6,r],[-.5,r*1.35],[-.2,r*1.5],[0,r*1.2],[.3,r*1.6],[.5,r]],12);}}
    for(const y of w===3?[88,130]:[46,88,130]){S.box(K.stone,[0,y-.5,.5],[46,.5,.7],.12);if(!(w===3&&y===88))this.walk(S,-44.5,w===1&&y===130?-24:44.5,y+.4,2.6,{br:5.75});if(w===1&&y===130)this.walk(S,1,44.5,y+.4,2.6,{br:5.75});}
    for(const y of w===3?[132.3]:[48.3,90.3,132.3])for(let i=0;i<5;i++){const x=clamp(-46+23*i,-43,43);if(!(w===1&&y>130&&abs(x+11.5)<13))this.lamp(S,G,LL,[x,y+1,2.4],1.5);}
   });
  // wall over the arch to the nave
  W(walls[3][0],()=>{for(let k=0;k<22;k++)for(const q of[-1,1]){const a=O[k],b=O[k+1];S.face([[q*a[0],R.y+a[1],0],[q*b[0],R.y+b[1],0],[q*46,R.y+b[1],0],[q*46,R.y+a[1],0]],K.tile,[0,0,1]);S.bar(K.stone,[q*(a[0]+.5),R.y+a[1],.2],[q*(b[0]+.5),R.y+b[1],.2],1.3,.8,[0,0,1],.12);}for(const q of[-1,1])S.face([[q*O[0][0],0,0],[q*46,0,0],[q*46,R.y,0],[q*O[0][0],R.y,0]],K.brick,[0,0,1]);S.face([[-46,R.y+O[22][1],0],[46,R.y+O[22][1],0],[46,90,0],[-46,90,0]],K.tile,[0,0,1]);});
  {const y=ENG.FL;S.face([[-46,y,-46],[46,y,-46],[46,y,42],[-46,y,42]],K.floor,[0,1,0]);
   // wheels that reach under the floor run in pits: dark slots with a curb
   for(const q of ENG.WH){if(abs(q.a[1])>.5||q.c[1]-q.r>y-.1||q.c[1]<y)continue;const w=sqrt(q.r*q.r-(q.c[1]-y)**2)+1.1,b=q.b/2+.55;S.at(M.basis(V.cross([0,1,0],q.a),[0,1,0],q.a,[q.c[0],y,q.c[2]]),S=>{S.box(K.oil,[0,.03,0],[w,.03,b],0);for(const e of[-1,1]){S.box(K.green,[0,.22,e*(b+.2)],[w+.4,.22,.2],.05,K.gilt);S.box(K.green,[e*(w+.2),.22,0],[.2,.22,b],.05,K.gilt);}});}}
  // roof of the tower: iron cone of ribs with a lantern
  for(let i=0;i<16;i++){const t=(i+.5)/16*TAU,q=46/max(abs(cos(t)),abs(sin(t))),A=[cos(t)*q,171,sin(t)*q],B=[cos(t)*12,190,sin(t)*12];S.lattice(K.green,A,B,.6,2.2,[0,1,0],{t:.24,k:1.2,rv:0});}
  for(let i=0;i<32;i++){const a=i/32*TAU,b=(i+1)/32*TAU,q=t=>46/max(abs(cos(t)),abs(sin(t)));for(let k=0;k<4;k++){const u=k/4,v=(k+1)/4,p=(t,e)=>[cos(t)*mix(q(t),12,e),mix(172.2,191.2,e),sin(t)*mix(q(t),12,e)];S.face([p(a,u),p(b,u),p(b,v),p(a,v)],K.wood,[0,-1,0],.7);}G.face([[cos(a)*12,191,sin(a)*12],[cos(b)*12,191,sin(b)*12],[0,197,0]],K.window,[0,-1,0]);}
  this.LL=LL;return{S,G};},
 // the open gate high in the wall ahead: no glass
 gate(S,w,y0,y1){const K=ENS.M,a=9.2,p=151,s=137,A=this.arch(a,15,14);for(const q of[-1,1]){S.face([[q*w/2,y0,0],[q*a,y0,0],[q*a,p,0],[q*w/2,p,0]],K.brick,[0,0,1]);S.face([[q*a,s,0],[q*a,p,0],[q*a,p,-4],[q*a,s,-4]],K.stone,[-q,0,0]);S.bar(K.stone,[q*(a+.5),s,.2],[q*(a+.5),p,.2],1.1,.7,[0,0,1],.1);for(let i=0;i<14;i++){const[b,c]=[A[i],A[i+1]];S.face([[q*b[0],p+b[1],0],[q*c[0],p+c[1],0],[q*w/2,p+c[1],0],[q*w/2,p+b[1],0]],K.brick,[0,0,1]);S.face([[q*b[0],p+b[1],0],[q*c[0],p+c[1],0],[q*c[0],p+c[1],-4],[q*b[0],p+b[1],-4]],K.stone,[-q,-.5,0]);S.bar(K.stone,[q*(b[0]+.5),p+b[1],.2],[q*(c[0]+.5),p+c[1],.2],1.1,.7,[0,0,1],.1);}}
  S.face([[-a,y0,0],[a,y0,0],[a,s,0],[-a,s,0]],K.brick,[0,0,1]);S.face([[-w/2,p+15,0],[w/2,p+15,0],[w/2,y1,0],[-w/2,y1,0]],K.brick,[0,0,1]);S.box(K.stone,[0,s-.3,-1],[a+1,.4,2],.1);}
};
