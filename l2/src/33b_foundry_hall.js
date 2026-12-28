// S3: the building. One bay of 12 m is made once and stands 33 times; what is open (roof) or different is left out by the place lists.
F3.hall=()=>{const C=F3.COL,W=F3.WALL,B=F3.BAY,E=F3.EAVE,m=FM,add=V.add;
 // ---- frame: column pair, truss, crane rail ----
 const lg=new FB();/* long parts from column to column: set on the bays, so that nothing reaches out through the end walls */
 let f=new FB();for(const s of[-1,1]){const X=s*C,a=.62,b=.42,y1=E;
  f.box([X,.45,0],[1.15,.45,.95],m.stone);f.box([X,1,0],[.95,.1,.75],m.plate);
  for(const i of[-1,1])for(const k of[-1,1]){f.ang([X+i*a,1,k*b],[X+i*a,y1,k*b],.2,m.plate,[-i,0,0],[0,0,-k]);}
  const st=1.27;for(let y=1.1,j=0;y<y1-1;y+=st,j++){const u=y+st;for(const k of[-1,1])f.bar([X+(j&1?a:-a),y,k*b],[X+(j&1?-a:a),u,k*b],.1,.035,m.plate,{up:[0,0,1]});for(const i of[-1,1])f.bar([X+i*a,y,j&1?b:-b],[X+i*a,u,j&1?-b:b],.1,.035,m.plate,{up:[1,0,0]});}
  for(const y of[6.6,F3.RAIL-1.75,E-.3])f.box([X,y,0],[a+.1,.32,b+.1],m.plate);
  // bracket and crane rail girder with ribs, rail on top
  f.box([X-s*1.05,F3.RAIL-1.6,0],[.75,.16,.36],m.plate);f.quad([X-s*.6,F3.RAIL-1.7,.05],[X-s*1.7,F3.RAIL-1.7,.05],[X-s*.7,F3.RAIL-3,.05],[X-s*.6,F3.RAIL-3,.05],m.plate);
  lg.ibeam([X-s*1.15,F3.RAIL-.75,6],[X-s*1.15,F3.RAIL-.75,-6],.6,1.35,m.plate,{ribs:1.5});lg.bar([X-s*1.15,F3.RAIL+.02,6],[X-s*1.15,F3.RAIL+.02,-6],.1,.16,m.steel);
  // gallery with railing between columns and wall
  if(s>0||1){lg.box([X+s*1.9,7.9,0],[1.1,.07,6],m.deck,{skip:'zZ'});lg.fence([[X+s*.85,7.97,6],[X+s*.85,7.97,-6]]);f.bar([X+s*.6,7.7,0],[X+s*3,7.7,0],.12,.3,m.plate);f.bar([X+s*.6,6.2,0],[X+s*2.9,7.6,0],.09,.09,m.plate);}
  // aisle roof beam and wall pier
  f.ibeam([X,E-.6,0],[s*W,E-5.2,0],.3,.55,m.plate);for(let k=0;k<4;k++){const t=(k+.5)/4,x=mix(X,s*W,t),y=mix(E-.6,E-5.2,t);f.bar([x,y,0],[X+s*.6,mix(E-2.8,E-5.5,t),0],.1,.1,m.plate);}
  f.box([s*(W-.35),7.4,0],[.55,7.4,.95],m.brick);f.box([s*(W-.5),14.4,0],[.75,.35,1.15],m.stone);f.box([s*(W-.45),.5,0],[.75,.5,1.1],m.stone);
 }
 const fr=f;f=new FB();   // from here the trusses: only where the roof is closed
 // arched truss: lower chord a bow, upper chord straight; double angle irons with plates at the joints
 const N=9,lo=t=>[mix(-C,C,t),E-.2+5.4*sin(PI*t),0],up=t=>[mix(-C,C,t),E+1.6+(F3.RIDGE-E-1.6)*(1-abs(2*t-1)),0];
 for(let i=0;i<2*N;i++){const a=i/(2*N),b=(i+1)/(2*N);for(const z of[-.13,.13]){const q=[0,0,z];f.bar(add(lo(a),q),add(lo(b),q),.1,.24,m.plate,{ends:1});f.bar(add(up(a),q),add(up(b),q),.1,.24,m.plate,{ends:1});}
  if(i)f.bar(lo(a),up(a),.12,.12,m.plate);f.bar(i<N?lo(a):lo(b),i<N?up(b):up(a),.09,.09,m.plate);for(const p of[lo(a),up(a)])f.box(p,[.34,.3,.05],m.plate,{q:.5});}
 f.bar([-C,E+.4,0],[C,E+.4,0],.07,.07,m.steel);f.bar([0,E+.4,0],lo(.5),.06,.06,m.steel);
 const tr=f;f=fr;
 // where it is open: the ends of the trusses carry a girder with a rail, on it the roof slides
 const op=new FB(),O=F3.OW,yo=mix(F3.RIDGE,E+1.6,O/C);for(const s of[-1,1]){op.ibeam([s*C,E+1.6,0],[s*O,yo,0],.25,.4,m.plate);op.bar([s*C,E-2.6,0],[s*O,yo-1.1,0],.18,.3,m.plate);op.bar([s*(C+O)/2,mix(E+1.6,yo,.5),0],[s*(C+O)/2,mix(E-2.6,yo-1.1,.5),0],.12,.12,m.plate);op.ibeam([s*O,yo-.55,6],[s*O,yo-.55,-6],.4,1.15,m.plate,{ribs:2});op.bar([s*O,yo+.12,6],[s*O,yo+.12,-6],.09,.14,m.steel);
  op.quad([s*O,yo+.05,-6*s],[s*O,yo+.05,6*s],[s*(C+.8),E+1.5,6*s],[s*(C+.8),E+1.5,-6*s],m.sheet,.5,V.norm([-s*.47,-1,0]));for(let k=1;k<4;k++){const t=k/3.4;op.ibeam([s*mix(O,C,t),mix(yo,E+1.6,t)-.1,6],[s*mix(O,C,t),mix(yo,E+1.6,t)-.1,-6],.12,.26,m.plate,{t:.03});}}
 // ---- skin: walls with windows, roof, purlins, lantern ----
 const w=new FB(),rf=new FB(),ai=new FB();
 for(const s of[-1,1]){const x=s*W,h=3.35,y0=3.2,yc=9.6,n=[-s,0,0],q=(z0,z1,a,b,mt=m.brick,d=0)=>w.quad([x-s*d,a,s*z0>s*z1?z0:z1].slice(),[x-s*d,a,s*z0>s*z1?z1:z0],[x-s*d,b,s*z0>s*z1?z1:z0],[x-s*d,b,s*z0>s*z1?z0:z1],mt,.5,n);
  q(-6,-h,0,15.9);q(h,6,0,15.9);q(-h,h,0,y0);
  // wall over the arch, in strips, and the deep reveal of the opening
  const K=14;for(let i=0;i<K;i++){const a0=PI*i/K,a1=PI*(i+1)/K,z0=-h*cos(a0),z1=-h*cos(a1),b0=yc+h*sin(a0),b1=yc+h*sin(a1);w.i.push(...[0,1,2,0,2,3].map(k=>k+w.n));for(const[zz,yy]of[[z0,b0],[z1,b1],[z1,15.9],[z0,15.9]])w.vert([x,yy,zz],n,[zz+6,yy,12,15.9],m.brick,.5);
   w.quad([x,b0,z0],[x,b1,z1],[x+s*.6,b1,z1],[x+s*.6,b0,z0],m.brick,.3);const r=(a,rr)=>[x-s*.06,yc+rr*sin(a),-rr*cos(a)];w.quad(r(a0,h),r(a1,h),r(a1,h+.45),r(a0,h+.45),m.stone,.2+.6*hash1(i),n);}
  for(const z of[-h,h])w.quad([x,y0,z],[x,yc,z],[x+s*.6,yc,z],[x+s*.6,y0,z],m.brick,.3);w.box([x-s*.12,y0-.12,0],[.3,.14,h+.3],m.stone);
  // panes (one sheet; which of them are dark or broken the shader says) and bars
  w.quad([x+s*.42,y0,h*s],[x+s*.42,y0,-h*s],[x+s*.42,yc+h,-h*s],[x+s*.42,yc+h,h*s],m.pane,.5,n);
  for(let i=-3;i<=3;i++){const z=i*h/3.5,t=yc+sqrt(max(0,h*h-z*z));w.bar([x+s*.36,y0,z],[x+s*.36,t,z],i?.07:.16,.1,m.plate,{up:[1,0,0]});}for(let y=y0+1.25,j=0;y<yc+h-.3;y+=1.06,j++){const zz=y>yc?sqrt(h*h-(y-yc)**2):h;w.bar([x+s*.36,y,-zz],[x+s*.36,y,zz],.1,j%3===2?.16:.07,m.plate,{up:[0,1,0]});}
  // pipes along the wall and a cable tray
  w.cyl([x-s*.9,2.1,6],[x-s*.9,2.1,-6],.28,14,m.copper,{caps:0});w.cyl([x-s*.75,1.35,6],[x-s*.75,1.35,-6],.16,10,m.rust,{caps:0});for(const z of[-3,3])w.lathe([x-s*.9,2.1,z],[0,0,1],[[.28,-.06],[.4,-.06],[.4,.06],[.28,.06]],14,m.copper);
  // aisle roof
  ai.quad([s*C,E+.1,-6*s],[s*C,E+.1,6*s],[s*(W+.5),E-4.9,6*s],[s*(W+.5),E-4.9,-6*s],m.sheet,.5,V.norm([-s*.35,-1,0]));for(let k=0;k<5;k++){const t=(k+.3)/4.6,X=mix(s*C,s*W,t),y=mix(E-.15,E-4.9,t);ai.bar([X,y,6],[X,y,-6],.12,.2,m.plate);}
  // clerestory strip above the crane rail: low blue panes between column heads
  ai.quad([s*(C+.02),E+1.6,-6*s],[s*(C+.02),E+1.6,6*s],[s*(C+.02),E+.1,6*s],[s*(C+.02),E+.1,-6*s],m.pane,.2,n);for(let i=-3;i<3;i++)ai.bar([s*C,E,i*2],[s*C,E+1.7,i*2],.1,.08,m.plate,{up:[1,0,0]});ai.bar([s*C,E+1.65,6],[s*C,E+1.65,-6],.3,.25,m.plate);
  // main roof and purlins; the lantern along the ridge
  const L=5.2,yl=mix(F3.RIDGE,E+1.6,L/C);rf.quad([s*L,yl+.3,-6*s],[s*L,yl+.3,6*s],[s*(C+.8),E+1.5,6*s],[s*(C+.8),E+1.5,-6*s],m.sheet,.5,V.norm([-s*.47,-1,0]));
  for(let k=0;k<7;k++){const t=k/6.3,X=mix(s*L,s*C,t),y=mix(yl,E+1.6,t)+.12;rf.ibeam([X,y,6],[X,y,-6],.12,.26,m.plate,{t:.03});}
  rf.quad([s*L,yl+2.5,-6*s],[s*L,yl+2.5,6*s],[s*L,yl+.3,6*s],[s*L,yl+.3,-6*s],m.pane,.8,n);for(let i=-6;i<6;i++)rf.bar([s*L,yl+.3,i],[s*L,yl+2.5,i],i%3?.05:.12,.06,m.plate,{up:[1,0,0]});rf.bar([s*L,yl+1.4,6],[s*L,yl+1.4,-6],.05,.06,m.plate);
  // its roof is glass: bars, and here and there a light that was mended with iron. Through it one sees the morning
  const gy=t=>mix(yl+4.1,yl+2.4,t),gx_=t=>s*(L+.5)*t;for(let i=-6;i<6;i++)rf.bar([0,yl+4.1,i],[gx_(1),yl+2.4,i],i%3?.05:.11,i%3?.07:.14,m.plate);for(const t of[.02,.34,.67,.99])rf.bar([gx_(t),gy(t),6],[gx_(t),gy(t),-6],.07,.08,m.plate);for(const[i,k]of s>0?[[-5,1],[2,0],[3,2]]:[[-2,2],[4,0],[-3,1]]){const a=k/3,b=(k+1)/3;rf.quad([gx_(a),gy(a),i],[gx_(a),gy(a),i+1],[gx_(b),gy(b),i+1],[gx_(b),gy(b),i],m.rust,.4,V.norm([-s*.3,-1,0]));}rf.bar([0,yl+3.9,0],[s*L,yl+2.3,0],.12,.2,m.plate);rf.bar([s*L,yl+2.4,6],[s*L,yl+2.4,-6],.2,.25,m.plate);
 }
 // ---- end walls: gate with its doors, far wall with one great window ----
 const e=new FB(),zf=-F3.L;const wall=(z,n,hole)=>{for(const s of[-1,1]){e.quad([s*hole,0,z],[s*W,0,z],[s*W,E-5,z],[s*hole,E-5,z],m.brick,.5,n);const p=[[hole,E-5],[W,E-5],[C,E],[C,E+1.6],[hole,E+1.6+(F3.RIDGE-E-1.6)*(1-hole/C)]];const k=e.n;for(const[X,y]of p)e.vert([s*X,y,z],n,[X,y,99,99],m.brick,.5);e.i.push(k,k+1,k+2,k,k+2,k+3,k,k+3,k+4);}};
 wall(0,[0,0,-1],12);wall(zf,[0,0,1],12);
 const arch=(z,n,h,yc,ytop)=>{const K=24;for(let i=0;i<K;i++){const a0=PI*i/K,a1=PI*(i+1)/K,x0=-h*cos(a0),x1=-h*cos(a1),k=e.n,t=x=>ytop-abs(x)*(F3.RIDGE-E-1.6)/C;for(const[X,y]of[[x0,yc+h*.75*sin(a0)],[x1,yc+h*.75*sin(a1)],[x1,t(x1)],[x0,t(x0)]])e.vert([X,y,z],n,[X+99,y,199,99],m.brick,.5);e.i.push(k,k+1,k+2,k,k+2,k+3);const r=(a,q)=>[-(h+q)*cos(a),yc+(h*.75+q)*sin(a),z+n[2]*.15];e.quad(r(a0,0),r(a1,0),r(a1,1),r(a0,1),m.stone,.2+.6*hash1(i+40),n);}};
 arch(0,[0,0,-1],12,11,F3.RIDGE);arch(zf,[0,0,1],12,11,F3.RIDGE);
 e.quad([-12,0,zf],[12,0,zf],[12,4,zf],[-12,4,zf],m.brick,.5,[0,0,1]);e.quad([-12,4,zf-.4],[12,4,zf-.4],[12,20,zf-.4],[-12,20,zf-.4],m.pane,.9,[0,0,1]);for(let i=-7;i<=7;i++)e.bar([i*1.6,4,zf-.3],[i*1.6,11+9*sqrt(1-(i*1.6/12)**2),zf-.3],i%4?.1:.3,.15,m.plate,{up:[0,0,1]});for(let y=5.5;y<19.5;y+=1.5)e.bar([-12,y,zf-.3],[12,y,zf-.3],.15,abs(y-11.5)<.5?.4:.1,m.plate);
 // folded iron doors of the gate, seen from inside at its sides
 for(const s of[-1,1])for(let k=0;k<3;k++)e.box([s*(13+k*.5),9,-.6-k*.35],[2,9,.12],m.rust);
 // floor
 const g=new FB();for(let i=0;i<F3.NB;i++){const z=-i*B;for(const s of[-1,1]){g.quad([s*(C-1.6),0,z],[s*W,0,z],[s*W,0,z-B],[s*(C-1.6),0,z-B],m.deck,hash1(i+s),[0,1,0]);}g.quad([-C+1.6,0,z],[C-1.6,0,z],[C-1.6,0,z-B],[-C+1.6,0,z-B],i*B<228?m.sand:m.deck,hash1(i),[0,1,0]);}
 // places
 const all=[],roof=[],aisle=[],shut=[],open_=[];for(let i=0;i<=F3.NB;i++)if(i*B<=F3.OPEN[0])shut.push(0,0,-i*B,1);for(let i=0;i<=F3.NB;i++)all.push(0,0,-i*B,1);for(let i=0;i<F3.NB;i++){const s=i*B+6;aisle.push(0,0,-s,1);(s<F3.OPEN[0]?roof:open_).push(0,0,-s,1);}
 return[{b:f,at:all},{b:lg,at:aisle},{b:tr,at:shut},{b:op,at:open_},{b:w,at:aisle},{b:ai,at:aisle},{b:rf,at:roof},{b:e},{b:g}];};
// chains and hooks that hang from the trusses, lamps on the columns
F3.hang=()=>{const f=new FB(),R=rng(311);for(let i=1;i<F3.NB;i++)for(let k=0;k<2;k++){const x=(R()<.5?-1:1)*mix(9,16.5,R()),s=i*12+(R()-.5)*1.2,y=mix(8.5,15,R()),t=F3.EAVE+2+3*(1-abs(x)/18);if(R()<.35||s>F3.OPEN[0]-6||[0,2.5,5].some(d=>L2.free(M.pt(F3.HM,FP(x,y+d,s))).d<5))continue;f.chain(FP(x,t,s),FP(x,y,s),.16);
   f.box(FP(x,y-.25,s),[.16,.24,.12],FM.brass);f.lathe(FP(x,y-.75,s),[0,0,1],[[.2,-.05],[.3,-.05],[.3,.05],[.2,.05],[.2,-.05]],12,FM.steel,{a0:-.6,a1:3.9});}
 for(let i=1;i<F3.NB;i+=2)for(const s of[-1,1]){const x=s*(F3.COL-.95),z=i*12;f.bar(FP(x+s*.3,5.4,z),FP(x-s*.5,5.7,z),.06,.06,FM.brass);f.cyl(FP(x-s*.5,5.25,z),FP(x-s*.5,5.6,z),.13,10,FM.lamp,{r1:.17});f.lathe(FP(x-s*.5,5.6,z),[0,1,0],[[.3,-.02],[.08,.16],[.04,.3]],12,FM.brass);}
 return[{b:f}];};
