// ---------- the kit of the clockwork city, part 1: shapes (l2/notes/kit.md has the list) ----------
// Metres, y up. A shape is a KIT.Geo: vertices (place 3, normal 3, u v plateU plateV, material shade edge seed), triangles, and the places of its lamps and smoke, which travel with it through at() and join().
// What stands has its foot at y=0; what is flat on a wall looks to +z and its back is z=0; wheels lie in x-y and turn about z. No Math.random: everything varies by o.seed.
const KIT=(()=>{
 const M_={brass:0,copper:1,verdigris:2,iron:3,steel:4,rust:5,brick:6,slate:7,cobble:8,wood:9,glass:10,glasslit:11,linen:12,stone:13,hot:14,enamel:15,plaster:16,gold:17,rope:18,lamp:19,lampglass:20,pane:21,tar:22,tile:23};
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],rot2=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)];
 class Geo{constructor(){this.st=14;this.v=[];this.i=[];this.lamps=[];this.smoke=[];}
  get n(){return this.v.length/14;}
  // o: m material, seed, pl [u,v] size of the plates in metres (0: none; panes: size of the pane), ao shade, edge wear
  p(p,n,u,v,o,edge,ao){this.v.push(p[0],p[1],p[2],n[0],n[1],n[2],u,v,o.pl?o.pl[0]:0,o.pl?o.pl[1]:0,o.m||0,ao??o.ao??1,edge??o.edge??0,o.seed||0);return this.n-1;}
  tri(a,b,c){this.i.push(a,b,c);}
  // four points against the clock, seen from outside; uv: four pairs, else metres measured on the face
  quad(a,b,c,d,o={},uv,ns,ed){let n=ns?null:V.norm(V.cross(V.sub(c,a),V.sub(d,b)));if(!uv){const e=V.norm(V.sub(b,a)),nn=n||V.norm(V.cross(V.sub(c,a),V.sub(d,b))),f=V.cross(nn,e);uv=[a,b,c,d].map(q=>{const r=V.sub(q,a);return[V.dot(r,e),V.dot(r,f)];});}
   const k=[a,b,c,d].map((q,j)=>this.p(q,ns?ns[j]:n,uv[j][0],uv[j][1],o,ed&&ed[j]));this.i.push(k[0],k[1],k[2],k[0],k[2],k[3]);return this;}
  // a flat many-sided face (points against the clock); uv from the plane's own axes
  face(P,o={},uAxis){let n=[0,0,0];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];n=V.add(n,V.cross(a,b));}n=V.norm(n);const e=uAxis||V.norm(V.sub(P[1],P[0])),f=V.cross(n,e),q=P.map(p=>[V.dot(p,e),V.dot(p,f)]),k=P.map((p,i)=>this.p(p,n,q[i][0],q[i][1],o));for(const t of ears(q))this.i.push(k[t[0]],k[t[1]],k[t[2]]);return this;}
  add(g,m){const b=this.n,s=g.v,v=this.v;if(!m){for(let i=0;i<s.length;i++)v.push(s[i]);}else{const neg=V.dot(V.cross([m[0],m[1],m[2]],[m[4],m[5],m[6]]),[m[8],m[9],m[10]])<0,q=[0,4,8].map(c=>1/(m[c]*m[c]+m[c+1]*m[c+1]+m[c+2]*m[c+2]));
    for(let i=0;i<s.length;i+=14){const p=M.pt(m,[s[i],s[i+1],s[i+2]]),n=V.norm(M.dir(m,[s[i+3]*q[0],s[i+4]*q[1],s[i+5]*q[2]]));v.push(p[0],p[1],p[2],n[0],n[1],n[2],s[i+6],s[i+7],s[i+8],s[i+9],s[i+10],s[i+11],s[i+12],s[i+13]);}
    if(neg){for(let i=0;i<g.i.length;i+=3)this.i.push(g.i[i]+b,g.i[i+2]+b,g.i[i+1]+b);this.take(g,m);return this;}}
   for(let i=0;i<g.i.length;i++)this.i.push(g.i[i]+b);this.take(g,m);return this;}
  take(g,m){for(const k of['lamps','smoke'])for(const q of g[k])this[k].push(m?[...M.pt(m,q),...q.slice(3)]:q);}
  reseed(s){for(let i=13;i<this.v.length;i+=14)this.v[i]+=s;return this;}
  bounds(){const a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9],v=this.v;for(let i=0;i<v.length;i+=14)for(let k=0;k<3;k++){a[k]=min(a[k],v[i+k]);b[k]=max(b[k],v[i+k]);}return{lo:a,hi:b,c:V.mix(a,b,.5),r:V.len(V.sub(b,a))/2};}}
 const at=(g,m)=>new Geo().add(g,m),join=(...L)=>{const o=new Geo();for(const g of L)g instanceof Geo?o.add(g):g[0] instanceof Geo&&!(g[1] instanceof Geo)?o.add(g[0],g[1]):o.add(join(...g));return o;};
 // triangles of a simple outline (against the clock)
 function ears(q){const n=q.length,I=[...Array(n).keys()],T=[],cr=(a,b,c)=>(q[b][0]-q[a][0])*(q[c][1]-q[a][1])-(q[b][1]-q[a][1])*(q[c][0]-q[a][0]);let g=0;
  while(I.length>3&&g++<4000){let ok=false;for(let k=0;k<I.length;k++){const a=I[(k+I.length-1)%I.length],b=I[k],c=I[(k+1)%I.length];if(cr(a,b,c)<=1e-12)continue;let hit=false;for(const d of I){if(d===a||d===b||d===c)continue;if(cr(a,b,d)>1e-12&&cr(b,c,d)>1e-12&&cr(c,a,d)>1e-12){hit=true;break;}}if(hit)continue;T.push([a,b,c]);I.splice(k,1);ok=true;break;}if(!ok)I.splice(0,1);}
  T.push([I[0],I[1],I[2]]);return T;}
 // ---- first shapes
 // box, middle at 0; bevel in metres (0: twelve triangles for far things)
 function box(w,h,d,o={}){const g=new Geo(),b=min(o.bevel??.012,w*.45,h*.45,d*.45),H=[w/2,h/2,d/2],F=[[X,Y,Z],[[-1,0,0],Y,[0,0,-1]],[[0,0,-1],Y,X],[Z,Y,[-1,0,0]],[X,[0,0,-1],Y],[X,Z,[0,-1,0]]],e=a=>abs(a[0])*H[0]+abs(a[1])*H[1]+abs(a[2])*H[2];
  for(const[u,v,n]of F){const a=e(u)-b,c=e(v)-b,m=e(n),P=(x,y)=>V.add(V.add(V.mul(u,x),V.mul(v,y)),V.mul(n,m)),q=[[-a,-c],[a,-c],[a,c],[-a,c]];g.quad(...q.map(k=>P(...k)),o,q.map(k=>[k[0]+e(u),k[1]+e(v)]),[n,n,n,n]);}
  if(b>0){const S=[-1,1];for(let k=0;k<3;k++){const i=(k+1)%3,j=(k+2)%3;for(const s of S)for(const t of S){const f=(z,A)=>{const p=[0,0,0];p[k]=z*(H[k]-b);p[i]=s*(A?H[i]:H[i]-b);p[j]=t*(A?H[j]-b:H[j]);return p;},ni=[0,0,0],nj=[0,0,0];ni[i]=s;nj[j]=t;const q=[f(-1,1),f(1,1),f(1,0),f(-1,0)],nn=[ni,ni,nj,nj],uv=[[0,0],[2*H[k],0],[2*H[k],b*1.4],[0,b*1.4]];s*t<0?g.quad(...q,o,uv,nn,[1,1,1,1]):g.quad(q[3],q[2],q[1],q[0],o,[uv[3],uv[2],uv[1],uv[0]],[nj,nj,ni,ni],[1,1,1,1]);}}
   for(const x of S)for(const y of S)for(const z of S){const c=[x*(H[0]-b),y*(H[1]-b),z*(H[2]-b)],k=[[x,0,0],[0,y,0],[0,0,z]].map(n=>g.p(V.mad(c,n,b),n,0,0,o,1));x*y*z>0?g.tri(...k):g.tri(k[0],k[2],k[1]);}}
  return g;}
 // round about y: P=[[radius,height,(material)]...] from below upwards on the outside; o.seg, o.from o.to (angles), o.hard: angle in degrees from which an edge is sharp
 function lathe(P,o={}){const g=new Geo(),n=o.seg||24,a0=o.from||0,a1=o.to??TAU,L=P.length,N=[],hard=cos((o.hard??42)*PI/180);let s=0;
  for(let i=0;i<L-1;i++){const dr=P[i+1][0]-P[i][0],dy=P[i+1][1]-P[i][1],l=Math.hypot(dr,dy)||1;N.push([dy/l,-dr/l,l]);}
  const R=max(...P.map(p=>p[0]));for(let i=0;i<L-1;i++){const[nr,ny,l]=N[i];if(l<1e-6)continue;const f=(j)=>{const q=N[j];if(!q||q[0]*nr+q[1]*ny<hard)return[[nr,ny],1];const x=nr+q[0],y=ny+q[1],m=Math.hypot(x,y);return[[x/m,y/m],0];},A=f(i-1),B=f(i+1),oo=P[i][2]!=null?{...o,m:P[i][2]}:o,b=g.n;
   for(let k=0;k<=n;k++){const a=a0+(a1-a0)*k/n,c=cos(a),z=-sin(a),u=(a-a0)*R;for(const[p,w,v]of[[P[i],A,s],[P[i+1],B,s+l]])g.p([p[0]*c,p[1],p[0]*z],[w[0][0]*c,w[0][1],w[0][0]*z],u,v,oo,w[1]*.8);}
   for(let k=0;k<n;k++){const q=b+k*2;g.i.push(q,q+2,q+3,q,q+3,q+1);}s+=l;}return g;}
 const lathing=(m,...P)=>o=>lathe(P,{m,...o});
 // a cross-section (points against the clock, in x-y) led along a line; o.scale(t) o.turn(t) with t 0..1, o.smooth, o.closed, o.caps, o.up
 function sweep(path,sec,o={}){const g=new Geo(),n=path.length,k=sec.length,cl=o.closed,T=path.map((p,i)=>{const a=path[cl?(i+n-1)%n:max(0,i-1)],b=path[cl?(i+1)%n:min(n-1,i+1)];return V.norm(V.sub(b,a));});
  let U=o.up||(abs(T[0][1])>.9?Z:Y);U=V.norm(V.mad(U,T[0],-V.dot(U,T[0])));const FR=[];let len=0;const S=[0];for(let i=0;i<n;i++){if(i){len+=V.len(V.sub(path[i],path[i-1]));S.push(len);if(o.fix){U=V.norm(V.mad(o.fix,T[i],-V.dot(o.fix,T[i])));}else U=V.norm(V.mad(U,T[i],-V.dot(U,T[i])));}FR.push([V.cross(U,T[i]),U]);}
  const rows=cl?n+1:n;if(cl)S.push(len+V.len(V.sub(path[0],path[n-1])));const per=[0];for(let j=0;j<k;j++)per.push(per[j]+Math.hypot(sec[(j+1)%k][0]-sec[j][0],sec[(j+1)%k][1]-sec[j][1]));
  const pt=(i,j)=>{const r=i%n,t=n>1?i/(n-1):0,s=o.scale?o.scale(t):1,a=o.turn?o.turn(t):0;let[x,y]=sec[j%k];if(a)[x,y]=rot2(x,y,a);return[V.add(path[r],V.add(V.mul(FR[r][0],x*s),V.mul(FR[r][1],y*s))),(vx,vy)=>{if(a)[vx,vy]=rot2(vx,vy,a);return V.norm(V.add(V.mul(FR[r][0],vx),V.mul(FR[r][1],vy)));}];};
  const en=j=>{const a=sec[j%k],b=sec[(j+1)%k],x=b[1]-a[1],y=a[0]-b[0],l=Math.hypot(x,y)||1;return[x/l,y/l];};
  for(let j=0;j<k;j++){const b=g.n,e=en(j),e0=en(j+k-1),e1=en(j+1),nA=o.smooth?[e[0]+e0[0],e[1]+e0[1]]:e,nB=o.smooth?[e[0]+e1[0],e[1]+e1[1]]:e;for(let i=0;i<rows;i++){const[p,f]=pt(i,j),[q,h]=pt(i,j+1);g.p(p,f(...nA),per[j],S[i],o);g.p(q,h(...nB),per[j+1],S[i],o);}
   for(let i=0;i<rows-1;i++){const q=b+i*2;g.i.push(q,q+1,q+3,q,q+3,q+2);}}
  if(o.caps!==false&&!cl){g.face(sec.map((_,j)=>pt(n-1,j)[0]),o);g.face(sec.map((_,j)=>pt(0,j)[0]).reverse(),o);}return g;}
 const circle=(r,n=10,a0=0)=>Array.from({length:n},(_,i)=>[r*cos(a0+TAU*i/n),r*sin(a0+TAU*i/n)]),rect=(w,h,b=0)=>b?[[w/2-b,-h/2],[w/2,-h/2+b],[w/2,h/2-b],[w/2-b,h/2],[-w/2+b,h/2],[-w/2,h/2-b],[-w/2,-h/2+b],[-w/2+b,-h/2]]:[[w/2,-h/2],[w/2,h/2],[-w/2,h/2],[-w/2,-h/2]];
 const tube=(path,r,o={})=>sweep(path,circle(r,o.seg||10),{smooth:true,...o});
 const bar=(a,b,w,h,o={})=>sweep([a,b],rect(w,h,o.bevel??min(w,h)*.12),o);
 // an outline in x-y pulled out along z from z0 to z1, with a small bevel at the front
 function prism(P,z0,z1,o={}){const g=new Geo(),n=P.length,b=o.bevel??0,In=!b?P:P.map((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],u=V.norm([p[0]-a[0],p[1]-a[1],0]),v=V.norm([c[0]-p[0],c[1]-p[1],0]),m=[-(u[1]+v[1]),u[0]+v[0]],l=max(.35,(m[0]*m[0]+m[1]*m[1])/2);return[p[0]+m[0]*b/l,p[1]+m[1]*b/l];});let s=0;
  g.face(In.map(p=>[p[0],p[1],z1]),o,X);if(o.back!==false)g.face(P.map(p=>[p[0],p[1],z0]).reverse(),o,X);
  for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n],l=Math.hypot(c[0]-a[0],c[1]-a[1]);g.quad([a[0],a[1],z0],[c[0],c[1],z0],[c[0],c[1],z1-b],[a[0],a[1],z1-b],o,[[s,0],[s+l,0],[s+l,z1-z0],[s,z1-z0]]);if(b){const d=In[i],e=In[(i+1)%n];g.quad([a[0],a[1],z1-b],[c[0],c[1],z1-b],[e[0],e[1],z1],[d[0],d[1],z1],o,[[s,0],[s+l,0],[s+l,b],[s,b]],null,[1,1,1,1]);}s+=l;}return g;}
 const ball=(r,o={})=>lathe(Array.from({length:(o.rows||8)+1},(_,i)=>{const a=PI*(i/(o.rows||8)-.5);return[max(0,r*cos(a)),r*sin(a)];}),{hard:180,seg:12,...o});
 // hanging line between two points; drop: how far the middle hangs down
 const sag=(a,b,drop,n=16)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return V.add(V.mix(a,b,t),[0,-4*drop*t*(1-t),0]);});
 // corners of a line made round with radius R
 function round(P,R,n=6){const o=[P[0]];for(let i=1;i<P.length-1;i++){const p=P[i],a=V.sub(P[i-1],p),b=V.sub(P[i+1],p),la=V.len(a),lb=V.len(b),u=V.norm(a),v=V.norm(b),c=clamp(V.dot(u,v),-1,1),h=Math.acos(c)/2;if(h>PI/2-.02){o.push(p);continue;}const t=min(R/Math.tan(h),la*.48,lb*.48),r=t*Math.tan(h),m=V.norm(V.add(u,v)),C=V.mad(p,m,r/sin(h)),A=V.sub(V.mad(p,u,t),C),B=V.sub(V.mad(p,v,t),C),w=PI-2*h;for(let k=0;k<=n;k++){const s=k/n;o.push(V.add(C,V.add(V.mul(A,sin((1-s)*w)/sin(w)),V.mul(B,sin(s*w)/sin(w)))));}}o.push(P[P.length-1]);return o;}
 // turns z of a shape to direction d, at p
 const facing=(p,d,up=Y)=>{const z=V.norm(d),x=V.norm(V.cross(abs(V.dot(z,up))>.99?(abs(z[2])>.9?X:Z):up,z));return M.basis(x,V.cross(z,x),z,p);};
 // heads of rivets or bolts: L=[[place,direction]...]
 function rivets(L,r=.02,o={}){const head=o.bolt?prism(circle(r,6),0,r*.9,{m:M_.iron,...o,bevel:r*.18,back:false}):at(lathe([[r,0],[r*.82,r*.5],[r*.42,r*.78],[0,r*.86]],{m:M_.iron,seg:o.seg||8,hard:180,...o}),M.rx(PI/2)),g=new Geo();for(const[p,d]of L)g.add(head,facing(p,d));return g;}
 // ---- wheels. teeth, module (tooth size: pitch circle = teeth*module), width; style 'cross' arms with a rib, 'curve' bent arms, 'web' a disc with holes, 'ring' only the toothed ring. Real involute flanks of 20 degrees
 const pitchR=(t,m)=>t*m/2;
 // angle of the second wheel so that its teeth stand in the gaps of the first. phi: direction from the first middle to the second (angle in x-y); a1: angle of the first
 const meshAngle=(t1,a1,t2,phi)=>phi+PI+PI/t2-(a1-phi)*t1/t2;
 function gear(t,md,w,spokes=6,style='cross',o={}){o={m:M_.brass,...o};const ot={...o,m:o.teeth||(o.m===M_.iron?M_.steel:o.m)},/* painted iron: the teeth run bare */g=new Geo(),rp=t*md/2,ra=rp+md,rf=rp-1.25*md,rb=rp*cos(PI/9),inv=a=>Math.tan(a)-a,psi=r=>PI/(2*t)*.965+inv(PI/9)-inv(Math.acos(min(1,rb/max(r,rb)))),K=o.flank||(t>90?3:4),rim=o.rim||max(md*1.5,rp*.055),ri=rf-rim,F=[];
  for(let k=0;k<=K;k++){const r=mix(rf,ra,k/K);F.push([r,psi(r)]);}
  const out=[],sg=TAU/t;for(let i=0;i<t;i++){const c=i*sg;out.push([rf,c-sg*.5,0]);for(const[r,p]of F)out.push([r,c-p,k01(r)]);for(let k=K;k>=0;k--)out.push([F[k][0],c+F[k][1],k01(F[k][0])]);}
  function k01(r){return clamp((r-rf)/(ra-rf));}const n=out.length,xy=(r,a,z)=>[r*cos(a),r*sin(a),z],z1=w/2;
  for(const s of[1,-1]){const b=g.n;for(let i=0;i<=n;i++){const q=out[i%n],a=q[1]+(i===n?TAU:0);g.p(xy(q[0],a,s*z1),[0,0,s],a*rp,q[0],ot,.25+.75*q[2]);g.p(xy(ri,a,s*z1),[0,0,s],a*rp,ri,ot,.5);}for(let i=0;i<n;i++){const q=b+i*2;s>0?g.i.push(q,q+2,q+3,q,q+3,q+1):g.i.push(q,q+3,q+2,q,q+1,q+3);}}
  let s=0;for(let i=0;i<n;i++){const a=out[i],c=out[(i+1)%n],ac=c[1]+(i===n-1?TAU:0),A=xy(a[0],a[1],0),B=xy(c[0],ac,0),l=Math.hypot(B[0]-A[0],B[1]-A[1]);if(l<1e-7)continue;g.quad([A[0],A[1],-z1],[B[0],B[1],-z1],[B[0],B[1],z1],[A[0],A[1],z1],ot,[[s,0],[s+l,0],[s+l,w],[s,w]],null,[a[2],c[2],c[2],a[2]].map(x=>.3+.7*x));s+=l;}
  const m2=max(48,min(160,t)),inner=lathe([[ri,z1],[ri,-z1]],{...o,seg:m2,edge:0});g.add(inner,M.rx(PI/2));
  if(style!=='ring'){const rh=o.hub||max(rp*.15,md*1.4),bore=rh*.45,hw=w*.5+max(w*.18,md*.4);g.add(lathe([[bore,-hw],[rh*.86,-hw],[rh,-hw+rh*.12],[rh,hw-rh*.12],[rh*.86,hw],[bore,hw],[bore*.9,hw*1.02],[bore*.9,hw*1.35],[bore*.75,hw*1.42],[0,hw*1.42]],{...o,seg:32}),M.rx(PI/2));g.add(lathe([[0,-hw*1.3],[bore*.9,-hw*1.3],[bore*.9,-hw]],{...o,m:M_.steel,seg:24}),M.rx(PI/2));
   const nb=max(4,spokes),B=[];for(let i=0;i<nb;i++){const a=(i+.5)*TAU/nb;for(const z of[1,-1])B.push([[rh*.68*cos(a),rh*.68*sin(a),z*hw],[0,0,z]]);}g.add(rivets(B,rh*.085,{bolt:true,m:M_.steel,seed:o.seed}));
   // beads that stiffen the rim
   for(const z of[1,-1])g.add(lathe([[ri+rim*.05,0],[ri+rim*.05,w*.07],[ri+rim*.38,w*.07],[ri+rim*.38,0]].map(p=>[p[0],p[1]]).reverse(),{...o,seg:m2}),M.mul(M.tr(0,0,z*z1),M.rx(z*PI/2)));
   if(style==='web'){const nh=spokes,rm=(ri+rh)/2,hr=min((ri-rh)*.33,rm*PI/nh*.62),z=w*.16;
    // disc cut into sectors with a round hole in each
    for(let j=0;j<nh;j++){const c=(j+.5)*TAU/nh,h=PI/nh,Q=24,O=[],I=[];for(let k=0;k<=Q;k++){const b=k/Q*TAU,dx=cos(b),dy=sin(b);I.push([rm+hr*dx,hr*dy]);// outward ray to the border of the sector
       let lo=hr,hi=ri;for(let q=0;q<22;q++){const m=(lo+hi)/2,x=rm+dx*m,y=dy*m,R=Math.hypot(x,y),A=abs(Math.atan2(y,x));(R<ri&&R>rh&&A<h)?lo=m:hi=m;}O.push([rm+dx*lo,dy*lo]);}
     for(const s of[1,-1]){const b=g.n;for(let k=0;k<=Q;k++)for(const[p,e]of[[O[k],0],[I[k],1]]){const q=rot2(...p,c);g.p([q[0],q[1],s*z],[0,0,s],q[0],q[1],o,e*.6);}for(let k=0;k<Q;k++){const q=b+k*2;s>0?g.i.push(q,q+2,q+3,q,q+3,q+1):g.i.push(q,q+3,q+2,q,q+1,q+3);}}
     g.add(lathe([[hr*1.12,-z*1.5],[hr*1.12,z*1.5],[hr,z*1.5],[hr,-z*1.5],[hr*1.12,-z*1.5]],{...o,seg:24}),M.mul(M.rz(c),M.mul(M.tr(rm,0,0),M.rx(PI/2))));}}
   else for(let i=0;i<spokes;i++){const a=i*TAU/spokes,L=ri-rh*.8,wa=max(rh*.62,md),N=style==='curve'?12:4,path=Array.from({length:N+1},(_,k)=>{const q=k/N,r=rh*.8+L*q*1.02,b=a+(style==='curve'?.42*sin(q*PI)*(1-.3*q)+.12*q:0);return[r*cos(b),r*sin(b),0];}),sc=q=>1.12-.42*sin(PI*min(1,q*.62+.05))+.30*Math.pow(q,8);
    g.add(sweep(path,rect(wa,w*.26,min(wa,w)*.05),{...o,fix:Z,scale:sc,caps:false}));g.add(sweep(path,rect(wa*.26,w*.78,min(wa,w)*.04),{...o,fix:Z,caps:false}));}}
  return fixWind(g);}
 // every triangle is turned so that it looks where its normals look (for shapes put together from mirrored halves)
 function fixWind(g){const v=g.v,I=g.i;for(let k=0;k<I.length;k+=3){const[a,b,c]=[I[k]*14,I[k+1]*14,I[k+2]*14],e=[v[b]-v[a],v[b+1]-v[a+1],v[b+2]-v[a+2]],f=[v[c]-v[a],v[c+1]-v[a+1],v[c+2]-v[a+2]],n=V.cross(e,f);if(n[0]*(v[a+3]+v[b+3]+v[c+3])+n[1]*(v[a+4]+v[b+4]+v[c+4])+n[2]*(v[a+5]+v[b+5]+v[c+5])<0){const t=I[k+1];I[k+1]=I[k+2];I[k+2]=t;}}
  return g;}
 return{M:M_,Geo,at,join,box,lathe,sweep,tube,bar,prism,ball,circle,rect,sag,round,facing,rivets,gear,pitchR,meshAngle,fixWind,ears};
})();
