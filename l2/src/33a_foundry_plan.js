// S3, the foundry: a hall 384 m long, on the axis of L2.HALL (11_ground.js). All of it is reckoned in the hall's own metres: x to the right, y up from the floor, z = -s (s = metres from the gate); F3.HM brings that into the world.
const F3={
 L:384,BAY:12,NB:32,
 COL:18,WALL:32,RAIL:15,EAVE:21,RIDGE:32,          // columns, outer walls (x), crane rail, foot of the trusses, ridge (y)
 OPEN:[300,384],OW:12.5,                                    // from here the middle of the roof (OW to each side) is slid open: she climbs out there
 RIV:[14,226],rw:2.1,ry:.75,                        // glowing river: from, to (s), half its width, height of the metal
 FUR:[152,176,200],FX:-25.5,                        // blast furnaces, left
 CONV:[160,192],CX:24,                              // converters, right
 LAD:{s:236,x:2.6,y:9.8,tilt:.92,k:1.3},POUR:[1504,1536,1696,1728],   // ladle: its trunnions; when it tips, pours, stops pouring, stands again (l2/notes/beat.md)
 HAM:[[220,1],[252,-1],[260,1],[274,-1],[282,1],[296,-1]],HX:12.6,HT:64,   // steam hammers: s and side; one stroke in 64 pictures (l2/notes/beat.md: right side = A, left side = B)
 MILL:[302,372],MX:0,BARV:3.2,                      // rolling mill and speed of the bar, m/s
 riv:s=>2.6*sin((s-75)/29.5)*sstep(0,40,s),   // middle line of the river
};
{const H=L2.HALL;F3.HM=M.basis([H.r[0],0,H.r[1]],[0,1,0],[-H.d[0],0,-H.d[1]],[H.o[0],H.floor+.05,H.o[1]]);}F3.HI=M.invRigid(F3.HM);
const FP=(x,y,s)=>[x,y,-s];
// materials
const FM={plate:1,rust:2,brick:3,pane:4,sand:5,deck:6,steel:7,hot:8,brass:9,sheet:10,fire:11,chain:12,glass:13,stone:14,river:15,coat:16,lamp:17,copper:18,enamel:21};
// colour (reflected share of light) for the light volume
F3.ALB={1:[.10,.10,.11],2:[.16,.10,.07],3:[.24,.13,.09],4:[.03,.04,.05],5:[.26,.19,.14],6:[.12,.11,.11],7:[.4,.38,.36],8:[.1,.1,.1],9:[.4,.28,.12],10:[.13,.13,.15],11:[.3,.2,.13],12:[.08,.08,.08],13:[.05,.05,.06],14:[.25,.23,.21],15:[.1,.05,.03],16:[.07,.10,.12],17:[.3,.3,.3],18:[.35,.18,.11],21:[.6,.55,.45]};
// light of hot metal, t = 0 dull .. 1 white hot; the same in the shaders
F3.hot=t=>[14*Math.pow(t,1.6),6.6*Math.pow(t,2.9),1.9*Math.pow(t,5)];
F3.BLUE=[.30,.62,1.45];                             // light of the windows
// what glows in the light volume: material -> light it gives off (t is the last number of the vertex for hot things)
F3.GAIN=5.5;                                       // the light the fire throws is stronger than the metal looks: else the picture would burn out
F3.EMIT=(m,t)=>m===8||m===20?V.mul(F3.hot(t),F3.GAIN*(t>.5?1:.6)):m===15?V.mul(F3.hot(.64),F3.GAIN*.8):m===19?V.mul(F3.hot(.85),F3.GAIN*.6):m===4?F3.BLUE:m===17?[60,28,9]:m===21?[3,2,1]:[0,0,0];

// builder. A vertex: place 3, normal 3, panel 4 (where on its panel in metres, size of the panel), material, own number 0..1 (hot things: heat)
class FB{constructor(){this.v=[];this.i=[];this.R=rng(97);}
 get n(){return this.v.length/12;}
 vert(p,n,u,m,q){this.v.push(p[0],p[1],p[2],n[0],n[1],n[2],u[0],u[1],u[2],u[3],m,q);}
 // four corners in a ring, a>b is the panel's first direction
 quad(a,b,c,d,m,q=this.R(),n){const e=V.sub(b,a),f=V.sub(d,a);n=n||V.norm(V.cross(e,f));const U=V.len(e),W=V.len(f),k=this.n;this.vert(a,n,[0,0,U,W],m,q);this.vert(b,n,[U,0,U,W],m,q);this.vert(c,n,[U,W,U,W],m,q);this.vert(d,n,[0,W,U,W],m,q);this.i.push(k,k+1,k+2,k,k+2,k+3);return this;}
 // box: middle, half sizes, axes; skip: letters of faces left out (xXyYzZ, small = minus)
 box(c,h,m,o={}){const B=o.B||[[1,0,0],[0,1,0],[0,0,1]],q=o.q??this.R(),P=(x,y,z)=>V.add(c,V.add(V.mul(B[0],x*h[0]),V.add(V.mul(B[1],y*h[1]),V.mul(B[2],z*h[2])))),s=o.skip||'';
  if(!s.includes('X'))this.quad(P(1,-1,1),P(1,-1,-1),P(1,1,-1),P(1,1,1),m,q);if(!s.includes('x'))this.quad(P(-1,-1,-1),P(-1,-1,1),P(-1,1,1),P(-1,1,-1),m,q);
  if(!s.includes('Y'))this.quad(P(-1,1,1),P(1,1,1),P(1,1,-1),P(-1,1,-1),m,q);if(!s.includes('y'))this.quad(P(-1,-1,-1),P(1,-1,-1),P(1,-1,1),P(-1,-1,1),m,q);
  if(!s.includes('Z'))this.quad(P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1),m,q);if(!s.includes('z'))this.quad(P(1,-1,-1),P(-1,-1,-1),P(-1,1,-1),P(1,1,-1),m,q);return this;}
 // bar from a to b, w x h; up: where its h side points
 bar(a,b,w,h,m,o={}){const z=V.norm(V.sub(b,a));let u=o.up||(abs(z[1])>.9?[0,0,1]:[0,1,0]);const x=V.norm(V.cross(u,z)),y=V.cross(z,x);return this.box(V.mix(a,b,.5),[w/2,h/2,V.len(V.sub(b,a))/2],m,{B:[x,y,z],skip:o.ends?'':'zZ',q:o.q});}
 // angle iron: two thin plates
 ang(a,b,w,m,x,y){const t=w*.14,e=V.mul(x,w/2),f=V.mul(y,w/2);this.bar(V.add(a,e),V.add(b,e),w,t,m,{up:y});this.bar(V.add(a,f),V.add(b,f),t,w,m,{up:y});return this;}
 // I-beam or plate girder: web and two flanges
 ibeam(a,b,w,h,m,o={}){const z=V.norm(V.sub(b,a)),x=V.norm(V.cross(o.up||[0,1,0],z)),y=V.cross(z,x),t=o.t||h*.05,g=V.mul(y,h/2);this.bar(a,b,t,h,m,{up:y});this.bar(V.add(a,g),V.add(b,g),w,t*1.6,m,{up:y,ends:1});this.bar(V.sub(a,g),V.sub(b,g),w,t*1.6,m,{up:y,ends:1});
  if(o.ribs){const L=V.len(V.sub(b,a)),k=Math.round(L/o.ribs);for(let i=0;i<=k;i++){const c=V.mix(a,b,i/k);for(const s of[-1,1])this.box(V.mad(c,x,s*w*.23),[w*.23,h/2-t,.03],m,{B:[x,y,z],skip:'yYxX'});}}return this;}
 // turned body round an axis: profile [[r,along],...]; flat: keep edges sharp where the profile bends by more than 30 degrees
 lathe(c,ax,prof,k,m,o={}){const y=V.norm(ax),x=V.norm(V.cross(abs(y[1])>.9?[0,0,1]:[0,1,0],y)),z=V.cross(x,y),q=o.q??this.R(),a0=o.a0||0,a1=o.a1??TAU;let L=0;for(let j=0;j<prof.length-1;j++){const[r0,h0]=prof[j],[r1,h1]=prof[j+1],l=Math.hypot(r1-r0,h1-h0);if(l<1e-6)continue;const nr=(h1-h0)/l,nh=(r0-r1)/l,mm=Array.isArray(m)?m[j]:m,
   sm=(i,j2)=>{const p=prof[j2],q2=prof[j2+1];if(!p||!q2)return[nr,nh];const l2=Math.hypot(q2[0]-p[0],q2[1]-p[1])||1,a=(q2[1]-p[1])/l2,b=(p[0]-q2[0])/l2;if(a*nr+b*nh<.8)return[nr,nh];const s=Math.hypot(a+nr,b+nh);return[(a+nr)/s,(b+nh)/s];},n0=sm(0,j-1),n1=sm(1,j+1),b=this.n,R=max(r0,r1),C=(a1-a0)*R;
   for(let i=0;i<=k;i++){const a=a0+(a1-a0)*i/k,d=V.add(V.mul(x,cos(a)),V.mul(z,sin(a)));this.vert(V.add(V.mad(c,y,h0),V.mul(d,r0)),V.add(V.mul(d,n0[0]),V.mul(y,n0[1])),[i/k*C,0,C,l],mm,q);this.vert(V.add(V.mad(c,y,h1),V.mul(d,r1)),V.add(V.mul(d,n1[0]),V.mul(y,n1[1])),[i/k*C,l,C,l],mm,q);if(i<k){const e=b+2*i;this.i.push(e,e+1,e+3,e,e+3,e+2);}}L+=l;}return this;}
 cyl(a,b,r,k,m,o={}){const d=V.sub(b,a),l=V.len(d);return this.lathe(a,d,o.caps===0?[[r,0],[o.r1??r,l]]:[[0,0],[r,0],[o.r1??r,l],[0,l]],k,m,o);}
 // pipe along points, with bends and flanges
 pipe(pts,r,k,m,o={}){const q=o.q??this.R(),P=[];for(let i=0;i<pts.length;i++){const p=pts[i],a=pts[i-1],b=pts[i+1];if(!a||!b){P.push(p);continue;}const la=V.len(V.sub(p,a)),lb=V.len(V.sub(b,p)),c=min(r*3,la*.45,lb*.45),p0=V.mad(p,V.norm(V.sub(a,p)),c),p1=V.mad(p,V.norm(V.sub(b,p)),c);for(let j=0;j<=6;j++){const t=j/6;P.push(V.mix(V.mix(p0,p,t),V.mix(p,p1,t),t));}}
  let x=null,L=0,b=this.n;const C=TAU*r;P.forEach((p,i)=>{const d=V.norm(V.sub(P[min(i+1,P.length-1)],P[max(i-1,0)]));x=x?V.norm(V.mad(x,d,-V.dot(x,d))):V.norm(V.cross(abs(d[1])>.9?[0,0,1]:[0,1,0],d));const y=V.cross(d,x);if(i)L+=V.len(V.sub(p,P[i-1]));for(let j=0;j<=k;j++){const a=j/k*TAU,n=V.add(V.mul(x,cos(a)),V.mul(y,sin(a)));this.vert(V.mad(p,n,r),n,[L,j/k*C,1e3,C],m,q);if(i&&j<k){const e=b+i*(k+1)+j;this.i.push(e-k-1,e,e+1,e-k-1,e+1,e-k);}}});
  if(o.fl)for(let i=1;i<pts.length;i++){const a=pts[i-1],c=pts[i],l=V.len(V.sub(c,a)),d=V.norm(V.sub(c,a)),N=max(1,Math.round(l/o.fl));for(let j=0;j<=N;j++){const t=clamp(l*j/N,r*3,l-r*3);if(l>r*6)this.lathe(V.mad(a,d,t-.05),d,[[r,0],[r*1.32+.03,0],[r*1.32+.03,.1],[r,.1]],k,m,{q});}}return this;}
 // toothed wheel round an axis: teeth, pitch radius, width, spokes
 gear(c,ax,z,r,w,m,o={}){const y=V.norm(ax),x=V.norm(V.cross(abs(y[1])>.9?[0,0,1]:[0,1,0],y)),zz=V.cross(x,y),q=o.q??.5,md=2*r/z,D=a=>V.add(V.mul(x,cos(a)),V.mul(zz,sin(a))),P=(a,rr,h)=>V.add(V.mad(c,y,h),V.mul(D(a),rr)),rr=r-1.25*md,ra=r+md,ri=rr-max(md*1.2,r*.06),st=TAU/z,h=w/2;
  if(z)for(let i=0;i<z;i++){const a=i*st+(o.a||0),A=[[a-st*.5,rr],[a-st*.29,rr],[a-st*.13,ra],[a+st*.13,ra],[a+st*.29,rr],[a+st*.5,rr]];for(let j=1;j<5;j++){const[p,u]=A[j-1],[s,v]=A[j];this.quad(P(p,u,-h),P(p,u,h),P(s,v,h),P(s,v,-h),m,q);}this.quad(P(A[1][0],rr,h),P(A[4][0],rr,h),P(A[3][0],ra,h),P(A[2][0],ra,h),m,q,y);this.quad(P(A[1][0],rr,-h),P(A[4][0],rr,-h),P(A[3][0],ra,-h),P(A[2][0],ra,-h),m,q,V.mul(y,-1));}
  this.lathe(c,y,[[ri,h],[ri,-h],[rr,-h],[rr,h],[ri,h]],max(24,z),m,{q});const rh=o.hub||r*.14;this.lathe(c,y,[[0,-h*1.4],[rh,-h*1.4],[rh,h*1.4],[0,h*1.4]],20,m,{q});for(let i=0;i<(o.sp??6);i++){const a=i*TAU/(o.sp??6);this.bar(P(a,rh*.8,0),P(a,ri*1.01,0),r*.09,w*.55,m,{up:y,q});}return this;}
 // chain a>b: links as crossed flat rings are too fine from here; two crossed bars a link
 chain(a,b,w,m=FM.chain){const l=V.len(V.sub(b,a)),N=max(1,Math.round(l/(w*2.4)));for(let i=0;i<N;i++){const p=V.mix(a,b,i/N),q=V.mix(a,b,(i+1.18)/N),e=i&1?[1,0,0]:[0,0,1];for(const s of[-1,1])this.bar(V.mad(p,e,s*w*.36),V.mad(q,e,s*w*.36),w*.26,w*.26,m);}return this;}
 // railing along points: posts, two rails
 fence(pts,m=FM.plate){for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],l=V.len(V.sub(b,a)),k=max(1,Math.round(l/1.5));for(const h of[.55,1.05])this.bar(V.add(a,[0,h,0]),V.add(b,[0,h,0]),.05,.05,m);for(let j=0;j<=k;j++){const p=V.mix(a,b,j/k);this.bar(p,V.add(p,[0,1.05,0]),.05,.05,m);}}return this;}
}
