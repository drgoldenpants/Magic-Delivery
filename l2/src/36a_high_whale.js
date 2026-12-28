// ---------- S6, the high air: the copper whale. An airship built like a whale: 60 m of copper plates over ribs, verdigris in the seams, fins that row, a tail that swings, eyes of glass with lamp light. ----------
// Metres. Own axes: nose -z, top +y, right +x; the tip of the snout at z = -30, the notch of the flukes at z = 27.
// Everything is a function of the numbers in a pose (WHALE.pose), nothing of the picture before.
// Every point carries its place at rest (plates, seams and stains stay where they are when it swims), its normal and
//   (u, v, kind, group) and a hollow (0 deep in a fold .. 1 free).
// Kinds: 0 body (u: arc from the ridge of the back in metres, v: arc from ridge to keel), 1 fin, 2 fluke, 3 fin on the back, 4 glass of the eye, 5 brass, 6 dark iron, 7 lid of the eye, 8 glass of a port hole, 9 rope, 10 iris behind the glass, 11 wood
// Groups: 0 body, 1 right fin, 2 left fin, 3 flukes, 4 right lid, 5 left lid, 6 rod to the right fin, 7 rod to the left fin
// ---- shapes for the things of this stretch: a point has place, normal, (u, v, kind, group) and a hollow or a free number
function highShapes(){const v=[],ix=[];let N=0;const put=(p,n,u,c)=>{v.push(p[0],p[1],p[2],n[0],n[1],n[2],u[0],u[1],u[2],u[3],c);return N++;},
   grid=(nu,nv,f,flip)=>{const o=N;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)f(i/nu,j/nv);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;flip?ix.push(a,b,c,b,d,c):ix.push(a,c,b,b,c,d);}};
  const lathe=(at,prof,kind,g=0,seg=36,cav=1)=>{const f=(i,j)=>{const a=i*TAU,k=min(prof.length-1.0001,max(0,j*(prof.length-1))),q=floor(k),u=k-q,r=mix(prof[q][0],prof[q+1][0],u),h=mix(prof[q][1],prof[q+1][1],u);return V.mad(V.mad(V.mad(at.p,at.n,h),at.t,r*cos(a)),at.b,r*sin(a));};
    for(let q=0;q<prof.length-1;q++){const[r0,h0]=prof[q],[r1,h1]=prof[q+1],l=Math.hypot(r1-r0,h1-h0)||1,nr=(h1-h0)/l,nh=-(r1-r0)/l;grid(seg,1,(i,j)=>{const a=i*TAU,r=j?r1:r0,h=j?h1:h0,d=V.mad(V.mul(at.t,cos(a)),at.b,sin(a));put(V.mad(V.mad(at.p,at.n,h),d,r),V.norm(V.mad(V.mul(d,nr),at.n,nh)),[i*TAU*max(r,.05),h,kind,g],cav);},true);}},
   ring=(at,R,r,kind,g=0,seg=64,h=0,m=10)=>grid(seg,m,(i,j)=>{const a=i*TAU,b=j*TAU,d=V.mad(V.mul(at.t,cos(a)),at.b,sin(a)),n=V.mad(V.mul(d,cos(b)),at.n,sin(b));put(V.mad(V.mad(V.mad(at.p,at.n,h),d,R),n,r),n,[a*R,b*r,kind,g],1);},true),
   dome=(at,r,h,kind,g=0,seg=14,m=5,lift=0)=>grid(seg,m,(i,j)=>{const a=i*TAU,b=(1-j)*PI/2,d=V.mad(V.mul(at.t,cos(a)),at.b,sin(a)),n=V.norm(V.mad(V.mul(d,sin(b)/r),at.n,cos(b)/h));put(V.mad(V.mad(V.mad(at.p,at.n,lift),d,r*sin(b)),at.n,h*cos(b)),n,[a*r,b,kind,g],1);},true),
   bolts=(at,R,n,r,kind,h=0,g=0)=>{for(let i=0;i<n;i++){const a=(i+.5)/n*TAU;dome({p:V.mad(V.mad(V.mad(at.p,at.n,h),at.t,R*cos(a)),at.b,R*sin(a)),n:at.n,t:at.t,b:at.b},r,r*.75,kind,g,8,3);}},
   tube=(pts,r,kind,g=0,seg=10)=>{const L=pts.length;let acc=0;const o=N;let X=null;for(let j=0;j<L;j++){const a=pts[max(j-1,0)],b=pts[min(j+1,L-1)],d=V.norm(V.sub(b,a));X=X?V.norm(V.mad(X,d,-V.dot(X,d))):V.norm(V.cross(d,abs(d[1])>.9?[1,0,0]:[0,1,0]));const Y=V.cross(d,X);if(j)acc+=V.len(V.sub(pts[j],pts[j-1]));const R=typeof r==='function'?r(j/(L-1)):r;
     for(let i=0;i<=seg;i++){const q=i/seg*TAU,n=V.mad(V.mul(X,cos(q)),Y,sin(q));put(V.mad(pts[j],n,R),n,[i/seg*TAU*R,acc,kind,g],1);}}for(let j=0;j<L-1;j++)for(let i=0;i<seg;i++){const a=o+j*(seg+1)+i,b=a+1,c=a+seg+1,d=c+1;ix.push(a,b,c,b,d,c);}},
   at0=(p,n,t)=>{n=V.norm(n);t=V.norm(V.mad(t,n,-V.dot(t,n)));return{p,n,t,b:V.cross(n,t)};};
  return{v,ix,put,grid,lathe,ring,dome,bolts,tube,at0,n:()=>N,mesh:()=>new Mesh(new Float32Array(v),[3,3,4,1],ix)};}
const WHALE=(()=>{
 const curve=PLANEBODY.curve,nose=P=>{const c=curve(P.map(([z,v])=>[sqrt(z+30),v]));return z=>c(sqrt(max(z+30,0)));};
 // the four lines of the body
 const TOP=nose([[-30,-1.35],[-29.6,.60],[-28.6,1.95],[-26.5,3.25],[-23,4.35],[-19.5,5.05],[-15.5,5.72],[-11,6.18],[-5,6.35],[2,6.15],[8,5.35],[14,4.10],[19,2.95],[23,2.05],[26,1.36],[27.2,1.00]]),
  BOT=nose([[-30,-1.35],[-29.6,-3.55],[-28.6,-5.10],[-26.5,-6.70],[-23,-7.85],[-18.5,-8.35],[-13,-8.15],[-7,-7.20],[0,-5.95],[7,-4.35],[13,-2.75],[18,-1.45],[22,-.55],[25,.12],[27.2,.84]]),
  WID=nose([[-30,0],[-29.6,2.25],[-28.6,3.75],[-26.5,5.20],[-23,6.25],[-18.5,6.80],[-13,6.90],[-7,6.55],[0,5.62],[7,4.30],[13,2.92],[18,1.80],[22,1.08],[25,.62],[27.2,.10]]),
  MID=nose([[-30,-1.35],[-28.6,-1.45],[-23,-1.55],[-15,-1.35],[-5,-.75],[5,.05],[14,.72],[20,.86],[27.2,.88]]),
  // the line of the mouth, corner at z = -13.6: from the tip gently down, long and level, then up to the corner before the eye: it smiles
  MOUTH=curve([[-30,-1.75],[-28,-2.35],[-25,-2.95],[-21.5,-3.20],[-18,-2.80],[-15.4,-1.75],[-13.6,-.55]]);
 const ES=1.36,EYE={z:-10.9,a:1.24},NP=11,LIDC=-.30*ES,PORT={z:-5.4,d:2.45,n:8,a:1.10,r:.62};   // the eye: where on the body; NP: folds of the throat to each side
 // the body at z, angle a from the ridge (0) to the keel (PI), side s. Returns the point and how deep it lies in a fold
 function hull(z,a,s){const zc=max(z,-29.999),t=TOP(zc),b=BOT(zc),w=WID(zc),m=MID(zc),ca=cos(a),sa=sin(a),up=ca>0;
  let x=w*sa*(1+.055*sin(2*a)*sin(2*a)*(up?.4:1)),y=m+(up?t-m:m-b)*ca,out=0,cav=1;
  // out: metres outwards along the section
  const yM=MOUTH(min(zc,-13.6)),mz=sstep(-13.2,-15.5,zc)*sstep(-30,-29.2,zc),d=y-yM;
  out+=mz*(.34*sstep(.05,-.55,d)*sstep(-3.4,-.5,d)-.10*exp(-d*d/.09));cav*=1-.55*mz*exp(-d*d/.05);          // the lower lip stands out
  {const dz=zc-EYE.z,da=(a-EYE.a+.10)*w,r=Math.hypot(dz/3.0,da/2.1);out+=.46*exp(-r*r*1.4);}                  // the bone round the eye
  {const dz=zc+17.2,r=Math.hypot(dz/2.6,x/1.35);if(up)out+=.55*exp(-r*r);}                                      // the hump of the blow hole
  if(up)out+=.10*exp(-x*x/.5)*sstep(-26,-22,zc)*sstep(24,16,zc);                                                // the ridge plate
  // the folds of the throat run from the chin to the navel
  {const q=(PI-a)/1.36,k=sstep(-29,-26.5,zc)*sstep(6.5+2.5*cos(q*9),-4,zc)*sstep(1.02,.93,q)*(mz>0?sstep(-.75,-1.35,d+mz*0):1);if(k>0){const c=.5+.5*cos(q*NP*TAU),f=1-Math.pow(1-c,2.2);out-=.44*k*(1-f)*min(1,w/4.5);cav*=1-.80*k*Math.pow(1-c,2);}}
  const nx=sa/(w+.3),ny=ca/((up?t-m:m-b)+.3),l=Math.hypot(nx,ny)||1;out*=min(1,w/1.2);
  return[s*(x+out*nx/l),y+out*ny/l,z,cav];}
 const hullN=(z,a,s)=>{const e=.02,f=.006,p=(Z,A)=>hull(Z,A,s),za=max(-29.98,z-e),A=V.sub(p(z+e,a),p(za,a)),B=V.sub(p(z,a+f),p(z,a-f));let n=V.norm(V.cross(A,B));if(s<0)n=V.mul(n,-1);return n;};
 // where something sits on the body: its foot, outwards, backwards along the skin, and across
 const seat=(z,a,s,h=0)=>{const p=hull(z,a,s).slice(0,3),n=hullN(z,a,s),q=hull(z+.05,a,s),t=V.norm(V.sub(q.slice(0,3),p)),b=V.cross(n,t);return{p:V.mad(p,n,h),n,t,b};};
 // ---- the fins: sections from root to tip. s 0..1 -> front edge, back edge, thickness; own axes: x outwards, z back, y up
 const PF={L:15.2,le:s=>-1.70+.6*s+3.3*s*s,wob:s=>.24*sin(s*33)*sstep(.12,.3,s)*sstep(1,.80,s),ch:curve([[0,3.6],[.12,4.6],[.35,4.5],[.6,3.55],[.82,2.25],[.95,1.05],[1,.12]]),th:s=>mix(.86,.10,Math.pow(s,.75))};
 const FL={L:11.2,le:s=>-2.35+1.1*s+4.6*Math.pow(s,1.55),ch:curve([[0,4.2],[.10,4.95],[.30,5.10],[.55,3.90],[.80,2.0],[.95,.70],[1,.10]]),th:s=>mix(.62,.07,Math.pow(s,.7))};
 const foil=(c,F,s)=>{// c 0..1 once round the section: back edge, over the top, front edge, below, back edge
  const u=c*TAU,q=.5+.5*cos(u),x=q,y=(sin(u)>=0?1:-1)*Math.pow(abs(sin(u)),1.15)*.5*(1-.35*x)*(1+.25*(1-x)),l=F.ch(s);return[F.L*s,y*F.th(s),F.le(s)+x*l+(F.wob?F.wob(s)*Math.pow(1-x,3):0),x];};
 // ---- the pose
 // t: seconds from picture 3488 (l2/notes/beat.md: a stroke of the fins in 96 pictures, down and up again in 192); swim: strength of the stroke; row: strength of the rowing; turn, dive: how far the body bends sideways (to a bow, snout and tail to the right) and up (rad over its length); lid 0 open .. 1 shut
 const PER=6.4,
  pose=(t,o={})=>{const w=TAU/PER,s=o.swim??1,r=o.row??1,ph=w*t;
   return{sw:[ph,2.5*s,o.turn||0,o.dive||0],
    fl:[.30*s*sin(ph-2.55-.9)+(o.fl||0),.020*s*sin(ph-2.55-1.7),0,0],                                                                // angle of the flukes to the stock, bend of their tips
    fr:[r*.40*sin(ph+.4)-.16+(o.lift||0),r*.34*cos(ph+.4)+.10+(o.feather||0),r*.028*sin(ph-.5)+.012,.30+.12*r*sin(ph+1.2)],   // up and down, turned about its length, bend, swept back
    lid:o.lid??blink(t),t};},
  blink=t=>{const u=((t%9.7)+9.7)%9.7;return sstep(.0,.35,u)*sstep(.95,.5,u);};
 // the bent body: the same sums as in G_SWIM
 const wv=z=>{const q=(z+30)/60;return .10+.95*Math.pow(max(q,0),2.1);},K=TAU/80,spine=(P,z)=>[P.sw[2]*(z+4)*(z+4)/60,P.sw[1]*wv(z)*sin(P.sw[0]-K*z)+P.sw[3]*(z+4)*abs(z+4)/60,z],
  bent=(P,p)=>{const e=.25,a=spine(P,p[2]-e),b=spine(P,p[2]+e),c=spine(P,p[2]),sx=(b[0]-a[0])/(2*e),sy=(b[1]-a[1])/(2*e),lz=1/Math.hypot(sx,sy,1),Z=[sx*lz,sy*lz,lz],X=V.norm(V.cross([0,1,0],Z)),Y=V.cross(Z,X);return[c[0]+X[0]*p[0]+Y[0]*p[1],c[1]+X[1]*p[0]+Y[1]*p[1],c[2]+X[2]*p[0]+Y[2]*p[1]];};
 const FRt=[5.35,-3.25,-9.2],FLt=[0,.98,23.9],EY=seat(EYE.z,EYE.a,1),f3=v=>v.toFixed(5);
 const G_SWIM=`uniform vec4 uSw,uFl,uFr;uniform float uLid;
float wv(float z){float q=(z+30.)/60.;return .10+.95*pow(max(q,0.),2.1);}
vec3 spine(vec4 S,float z){return vec3(S.z*(z+4.)*(z+4.)/60.,S.y*wv(z)*sin(S.x-${f3(K)}*z)+S.w*(z+4.)*abs(z+4.)/60.,z);}
vec3 bent(vec4 S,vec3 p,inout vec3 n){vec3 a=spine(S,p.z-.25),b=spine(S,p.z+.25),Z=normalize(b-a),X=normalize(cross(vec3(0.,1.,0.),Z)),Y=cross(Z,X);mat3 R=mat3(X,Y,Z);n=R*n;return spine(S,p.z)+X*p.x+Y*p.y;}
void ro(inout vec2 a,float w){float c=cos(w),s=sin(w);a=vec2(c*a.x-s*a.y,s*a.x+c*a.y);}
// a fin: bent along its length to an arc, turned about its length, swept back, set on the body
vec3 fin(vec4 F,vec3 p,inout vec3 n,float sg){float k=F.z+1e-4,r=max(p.x,0.),h=p.x,a=k*r,tw=F.y*(.25+.75*smoothstep(0.,9.,r));ro(p.yz,tw);ro(n.yz,tw);
 vec2 c=vec2(sin(a)/k,(1.-cos(a))/k);if(h<0.)c.x=h;vec3 q=vec3(c,p.z);q.xy+=vec2(-sin(a),cos(a))*p.y;ro(n.xy,a);ro(q.xy,F.x);ro(n.xy,F.x);ro(q.zx,-F.w);ro(n.zx,-F.w);
 q.x*=sg;n.x*=sg;return q+vec3(sg*${f3(FRt[0])},${f3(FRt[1])},${f3(FRt[2])});}
vec3 fluke(vec4 F,vec3 p,inout vec3 n){float a=F.x,x=abs(p.x);p.y+=F.y*x*x;n.x-=2.*F.y*p.x*n.y;p.z+=2.3;ro(p.zy,a);ro(n.zy,a);p.z-=2.3;return p+vec3(${FLt.map(f3)});}
vec3 lid(float k,vec3 p,inout vec3 n,float sg,bool up){vec3 c=vec3(sg*${f3(EY.p[0]+EY.n[0]*(LIDC-.10))},${f3(EY.p[1]+EY.n[1]*(LIDC-.10))},${f3(EY.p[2]+EY.n[2]*(LIDC-.10))}),t=normalize(vec3(sg*${f3(EY.t[0])},${f3(EY.t[1])},${f3(EY.t[2])}));p-=c;float w=sg*(up?.74:-.40)*k,cs=cos(w),sn=sin(w);p=p*cs+cross(t,p)*sn+t*dot(t,p)*(1.-cs);n=n*cs+cross(t,n)*sn+t*dot(t,n)*(1.-cs);return p+c;}
vec3 place(vec4 S,vec4 F,vec4 R,float L,vec3 p,vec4 U,inout vec3 n){float g=U.w;
 if(g>5.5){float sg=g<6.5?1.:-1.;vec3 m=vec3(0.),A=vec3(sg*5.9,-.55,-4.6),B=fin(R,vec3(3.1,.40,1.0),m,sg),d=normalize(B-A),x=normalize(cross(d,vec3(0.,0.,1.))),y=cross(d,x);n=x*n.x+y*n.y+d*n.z;p=mix(A,B,p.z)+x*p.x+y*p.y;}
 else if(g>4.5)p=lid(L,p,n,-1.,U.z<6.?dot(p-vec3(-1.,1.,1.)*vec3(${EY.p.map(f3)}),vec3(0.,1.,0.))>0.:U.y>0.);else if(g>3.5)p=lid(L,p,n,1.,U.z<6.?p.y>${f3(EY.p[1])}:U.y>0.);else if(g>2.5)p=fluke(F,p,n);else if(g>1.5)p=fin(R,p,n,-1.);else if(g>.5)p=fin(R,p,n,1.);return bent(S,p,n);}
`;
 // ---- the mesh
 function build(NA=230,NZ=520){const{v,ix,put,grid,lathe,ring,dome,bolts,tube,at0,n:cnt,mesh}=highShapes();
  // body: rings lie closer at the snout
  for(const s of[1,-1]){const o=cnt();for(let j=0;j<=NZ;j++){const q=j/NZ,z=-30+57.2*Math.pow(q,1.25),zz=max(z,-29.995),P=[],A=[0];for(let i=0;i<=NA;i++){const a=i/NA*PI;P.push(hull(zz,a,s));if(i)A.push(A[i-1]+V.len(V.sub(P[i],P[i-1])));}
    for(let i=0;i<=NA;i++)put(P[i],j?hullN(zz,clamp(i/NA*PI,.002,PI-.002),s):[0,0,-1],[A[i]*s,A[NA],0,0],P[i][3]);}
   for(let j=0;j<NZ;j++)for(let i=0;i<NA;i++){const a=o+j*(NA+1)+i,b=a+1,c=a+NA+1,d=c+1;s>0?ix.push(a,b,c,b,d,c):ix.push(a,c,b,b,c,d);}}
  // fins and flukes
  const wing=(F,kind,g,mir,nu=84,nv=130)=>grid(nu,nv,(c,s)=>{const S=min(s,.9999),e=1e-3,p=foil(c,F,S),a=V.sub(foil(c+e,F,S),foil(c-e,F,S)),b=V.sub(foil(c,F,min(S+e,1)),foil(c,F,max(S-e,0)));let n=V.norm(V.cross(b,a));const o=foil(c,F,S);if(n[1]*(c%1<.5?1:-1)<0)n=V.mul(n,-1);if(mir){p[0]*=-1;n[0]*=-1;}put(p,n,[S*F.L,p[3]*F.ch(S),kind,g],1);},mir);
  wing(PF,1,1);wing(PF,1,2);wing(FL,2,3,false,72,96);wing(FL,2,3,true,72,96);
  // fin on the back
  {const H=2.9,F={L:H,le:s=>8.6+3.3*Math.pow(s,.85),ch:curve([[0,5.4],[.2,3.7],[.5,2.25],[.8,1.05],[1,.12]]),th:s=>mix(.50,.08,s)};grid(60,50,(c,s)=>{const S=min(s,.9999),e=1e-3,f=(c,s)=>{const q=foil(c,F,s);return[q[1],TOP(q[2])-.12+q[0]*1.0+0*q[2],q[2],q[3]];},p=f(c,S),a=V.sub(f(c+e,S),f(c-e,S)),b=V.sub(f(c,min(S+e,1)),f(c,max(S-e,0)));let n=V.norm(V.cross(b,a));if(n[0]*(c<.5?1:-1)<0)n=V.mul(n,-1);put(p,n,[S*H,p[3]*F.ch(S),3,0],1);});}
  // ---- fittings. at: {p,n,t,b}; a profile of [radius, height] turned about the axis n
  for(const s of[1,-1]){
   // the eye: a stepped brass ring with bolts, behind it the blades of an iris, before it a bulging glass, over it a lid of copper
   const e=seat(EYE.z,EYE.a,s,-.10),Q=P=>P.map(([a,b])=>[a*ES,b*ES]);lathe(e,Q([[1.62,-.16],[1.62,.10],[1.52,.20],[1.26,.24],[1.20,.40],[1.08,.44],[1.00,.40],[.98,.05]]),5,0,84);bolts(e,1.39*ES,20,.075,5,.22*ES);ring(e,1.11*ES,.055,5,0,80,.43*ES);
   lathe(e,Q([[.98,.02],[.30,-.10]]),10,0,72,.9);dome(e,ES,.42*ES,4,0,64,18,.12*ES);
   for(const q of[1,-1]){const c=V.mad(e.p,e.n,LIDC),up=V.mul(e.b,(e.b[1]>0?1:-1)*q);for(const R of[1.13*ES,1.09*ES])grid(48,16,(i,j)=>{const f=.02+i*(PI-.04),w=.62+j*1.15,d=V.mad(V.mad(V.mul(e.t,cos(f)),e.n,sin(f)*cos(w)),up,sin(f)*sin(w));put(V.mad(c,d,R),V.mul(d,R>1.11*ES?1:-1),[i,j*q+(q<0?-1e-3:1e-3),7,s>0?4:5],1);},s*q>0);
    tube(Array.from({length:49},(_,k)=>{const f=.02+k/48*(PI-.04),w=.62;return V.mad(c,V.mad(V.mad(V.mul(e.t,cos(f)),e.n,sin(f)*cos(w)),up,sin(f)*sin(w)),1.12*ES);}),.045,5,s>0?4:5,8);}
   // the hub of the fin: a brass bowl on the body, a ball in it that turns with the fin
   {const p=[s*FRt[0],FRt[1],FRt[2]],h=at0(V.mad(p,[s,-.12,0],-.05),[s,-.18,0],[0,0,1]);lathe(h,[[2.30,-.55],[2.30,.25],[2.12,.42],[1.72,.50],[1.60,.36],[1.45,-.2]],5,0,80);bolts(h,1.93,26,.075,5,.45);
    dome(at0([-.20,0,0],[1,0,0],[0,0,1]),1.52,1.25,5,s>0?1:2,56,14);ring(at0([1.15,0,.05],[1,0,0],[0,0,1]),.98,.10,5,s>0?1:2,56);}
   // the rod that rows the fin: a cylinder on the body, a bright rod in it (group 6, 7: p.z runs 0..1 along it)
   {const g=s>0?6:7;const cyl=(r0,z0,z1,kind)=>grid(18,1,(i,j)=>{const a=i*TAU;put([cos(a)*r0,sin(a)*r0,j?z1:z0],[cos(a),sin(a),0],[a*r0,(j?z1:z0)*6,kind,g],1);},false),cap=(r0,r1,z,sg,kind)=>grid(18,1,(i,j)=>{const a=i*TAU,r=j?r1:r0;put([cos(a)*r,sin(a)*r,z],[0,0,sg],[a*r,0,kind,g],1);},sg<0);
    cyl(.22,.02,.60,5);cap(.10,.22,.60,1,5);cyl(.27,.55,.62,5);cap(.10,.27,.62,1,5);cap(.10,.27,.55,-1,5);cyl(.27,.04,.09,5);cap(.0,.27,.04,-1,5);cyl(.095,.60,.985,6);cyl(.20,.95,1.02,5);cap(0,.20,1.02,1,5);cap(0,.20,.95,-1,5);
    const b=seat(-4.6,1.52,s,-.05);dome(b,.62,.50,5);bolts(b,.50,8,.05,5,.18);}
   // the corner of the mouth: a brass boss
   {let a=1.6;for(let k=0;k<30;k++){const q=hull(-13.75,a,1)[1]-MOUTH(-13.75);a+=q*.12;}const h=seat(-13.75,a,s,-.04);lathe(h,[[.50,-.05],[.50,.06],[.40,.12],[.30,.12]],5,0,36);dome(h,.30,.16,5,0,24,6,.10);bolts(h,.42,9,.03,5,.09);}
   // port holes along the side
   for(let i=0;i<PORT.n;i++){const z=PORT.z+i*PORT.d,h=seat(z,PORT.a+.018*i,s,-.03),r=PORT.r-.025*i;lathe(h,[[r+.17,-.05],[r+.17,.07],[r+.13,.11],[r+.03,.12],[r,.07],[r,-.02]],5,0,30);bolts(h,r+.095,10,.022,5,.11);dome(h,r,.07,8,0,28,4,.03);}
   // a hand rope along the back on brass posts
   {const pt=[];for(let i=0;i<=17;i++){const z=-14+i*1.55,h=seat(z,.40-.004*i,s);tube([h.p,V.mad(h.p,[h.n[0]*.4,1,0],.42),V.mad(h.p,[h.n[0]*.5,1,0],.86)],.028,5,0,8);dome({...h,p:V.mad(h.p,[h.n[0]*.5,1,0],.86)},.055,.055,5,0,8,3);dome(h,.10,.05,5,0,8,2);const q=V.mad(h.p,[h.n[0]*.5,1,0],.82);
     if(i){const p=pt[pt.length-1];for(let k=1;k<=6;k++){const u=k/6;pt.push(V.add(V.mix(p,q,u),[0,-.34*u*(1-u),0]));}}else pt.push(q);}tube(pt,.020,9,0,6);}
   // the nostrils
   {const h=seat(-17.4,.085,s,-.05),a=at0(h.p,V.norm([s*.16,1,-.16]),[0,0,1]);lathe(a,[[.62,-.15],[.60,.12],[.46,.22],[.36,.42],[.35,.78],[.44,.92],[.40,.95],[.30,.80],[.28,.10]],5,0,40);bolts(a,.53,12,.035,5,.17);}
   // pipes that run from the blow hole along the back into the body, and one along the flank with flanges
   {const P=[];for(let i=0;i<=26;i++){const z=-15.4+i*.95;P.push(seat(z,mix(.18,.22,i/26),s,i<1?-.1:i>25?-.2:.17).p);}tube(P,.11,5,0,12);for(let i=2;i<25;i+=4){const h=at0(P[i],V.sub(P[i+1],P[i]),[1,0,0]);lathe(h,[[.10,-.05],[.19,-.05],[.19,.05],[.10,.05]],5,0,20);}}
  }
  // the mooring boss at the tip of the snout, with an eye bolt
  {const h=at0([0,-1.42,-29.93],[0,0,-1],[1,0,0]);lathe(h,[[.62,-.25],[.62,.05],[.54,.13],[.40,.15],[.34,.22]],5,0,40);dome(h,.36,.20,5,0,28,6,.18);bolts(h,.51,10,.035,5,.13);ring(at0([0,-1.42,-30.52],[1,0,0],[0,0,1]),.17,.045,5,0,28);}
  // hatches on the ridge, a lamp on the snout, hinges of the flukes
  for(const z of[-9.5,1.5]){const h=seat(z,.0001,1,.05);h.n=[0,1,0];h.t=[0,0,1];h.b=[1,0,0];lathe(h,[[.72,-.2],[.72,.22],[.64,.28],[.60,.22]],5,0,44);dome(h,.62,.26,7,0,40,8,.16);ring(h,.20,.03,5,0,24,.52);bolts(h,.66,16,.028,5,.26);}
  {const h=seat(-27.3,.0001,1,0);h.n=V.norm([0,1,-.25]);h.t=V.norm([0,.25,1]);h.b=[1,0,0];lathe(h,[[.26,-.1],[.22,.10],[.10,.16],[.09,.34],[.22,.40],[.23,.46]],5,0,28);dome(h,.21,.36,8,0,20,8,.45);lathe(h,[[.24,.80],[.10,.90],[.0,.92]],5,0,28);for(let i=0;i<4;i++){const a=i*TAU/4,d=V.mad(V.mul(h.t,cos(a)),h.b,sin(a));tube([V.mad(V.mad(h.p,h.n,.44),d,.225),V.mad(V.mad(h.p,h.n,.81),d,.225)],.016,5,0,6);}}
  for(let i=-3;i<=3;i++){if(!i)continue;const x=i*.62;tube([[x-.24,FLt[1]+.0,FLt[2]-2.3],[x+.24,FLt[1]+.0,FLt[2]-2.3]],.30-.03*abs(i),5,0,16);}
  return mesh();}
 // plates in each ring: how many from the ridge to the keel (rings of 1.5 m)
 const RING=1.5,PLN=[];for(let i=0;i<42;i++){const z=clamp(-31.5+(i+.5)*RING,-29.9,27);let g=0,p=hull(z,0,1);for(let k=1;k<=60;k++){const q=hull(z,k/60*PI,1);g+=V.len(V.sub(q,p));p=q;}PLN.push(max(2,Math.round(g/1.12)));}
 return{build,hull,seat,pose,bent,spine,G_SWIM,EYE,EY,TOP,BOT,WID,MID,MOUTH,RING,PLN,PF,FL,FRt,FLt,PER,ES,PORT};})();
