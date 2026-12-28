// ---------- S6, the high air: the birds of linen and wood (ornithopters) and the small gardens that hang on balloons. Shapes, movement and one shader for both ----------
// Points as in highShapes (36a_high_whale.js): place, normal, (u, v, kind, group), a free number.
// Kinds: 0 linen (free number: how much it bulges), 1 wood, 2 brass, 3 iron, 4 lens with a lamp behind, 5 leaf, 6 petal, 7 earth and moss, 8 envelope of a balloon, 9 rope, 10 wicker, 11 water, 12 lantern, 13 bark
// Groups of a bird: 0 body, 1 right wing, 2 left wing, 3 tail, 4 crank wheels, 5 right rod, 6 left rod. Of a garden: 0 stands, 7 sways in the wind (free number: how much), 8 falling water
const HIGHTHINGS=(()=>{
 // ---- the bird: nose -z, 5.4 m long, 9.6 m from tip to tip
 const ELB=[1.55,-.92],TIP=[4.75,.55];   // the elbow and the tip of the wing: x, z
 // ribs of a wing: from the spar to the back edge
 const RIB=[[[.10,-.30],[.12,1.18]],[[.95,-.70],[1.05,1.32]],[ELB,[2.15,1.42]],[[2.05,-.84],[3.15,1.52]],[[2.70,-.62],[4.02,1.46]],[[3.45,-.28],[4.62,1.14]],[[4.30,.24],TIP]];
 function bird(){const H=highShapes(),{put,grid,lathe,ring,dome,bolts,tube,at0}=H;
  for(const s of[1,-1]){const g=s>0?1:2,cam=(t)=>.10*sin(PI*Math.pow(t,.6));
   // linen between the ribs, its back edge drawn in between them; both sides
   for(let k=0;k<RIB.length-1;k++){const[a0,a1]=RIB[k],[b0,b1]=RIB[k+1],P=(a,t)=>{const q=t*(1-.15*4*a*(1-a)*t),x=mix(mix(a0[0],a1[0],q),mix(b0[0],b1[0],q),a),z=mix(mix(a0[1],a1[1],q),mix(b0[1],b1[1],q),a);return[s*x,cam(t),z];};
    for(const sd of[1,-1])grid(8,14,(a,t)=>{const p=P(a,t);p[1]+=sd*.004;put(p,[0,sd,0],[k+a,t,0,g],4*a*(1-a)*sin(PI*Math.pow(t,.7)));},false);}
   // ribs, spar, joints
   RIB.forEach(([a,b],k)=>{const pt=[];for(let i=0;i<=9;i++){const t=i/9;pt.push([s*mix(a[0],b[0],t),cam(t)+.016,mix(a[1],b[1],t)]);}tube(pt,t=>mix(.030,.010,t),1,g,6);if(k)dome(at0([s*a[0],.03,a[1]],[0,1,0],[1,0,0]),.055,.04,2,g,10,3);});
   {const sp=[[.0,-.26],[.5,-.52],[1.0,-.74],ELB,[2.1,-.85],[2.75,-.62],[3.5,-.27],[4.3,.25],TIP],pt=[];for(let i=0;i<sp.length-1;i++)for(let k=0;k<4;k++){const u=k/4;pt.push([s*mix(sp[i][0],sp[i+1][0],u),.0,mix(sp[i][1],sp[i+1][1],u)]);}pt.push([s*TIP[0],0,TIP[1]]);tube(pt,t=>mix(.062,.018,t),1,g,8);}
   for(const p of[[.02,-.26],[ELB[0],ELB[1]]]){const h=at0([s*p[0],-.09,p[1]],[0,1,0],[1,0,0]);lathe(h,[[.0,0],[.11,0],[.11,.05],[.075,.06],[.075,.13],[.11,.14],[.11,.19],[0,.19]],2,g,18);}
   // wires from the body to the wing, seen as fine threads
   tube([[s*.25,.62,-.05],[s*1.5,.05,-.8]],.007,3,g,4);tube([[s*.25,.62,.1],[s*2.1,.08,1.1]],.007,3,g,4);
   // the crank wheel at the side and its rod
   {const h=at0([s*.40,-.10,-.10],[s,0,0],[0,0,1]);lathe(h,[[.055,-.05],[.055,.03],[0,.03]],3,4,12);ring(h,.27,.026,2,4,36);for(let i=0;i<5;i++){const a=i*TAU/5,d=V.add(V.mul(h.t,cos(a)),V.mul(h.b,sin(a)));tube([V.mad(h.p,d,.04),V.mad(h.p,d,.26)],.014,2,4,5);}
    for(let i=0;i<30;i++){const a=i*TAU/30,d=V.add(V.mul(h.t,cos(a)),V.mul(h.b,sin(a)));dome({p:V.mad(h.p,d,.275),n:d,t:h.n,b:h.t},.024,.035,2,4,5,2);}
    const g=s>0?5:6;grid(8,1,(i,j)=>{const a=i*TAU;put([cos(a)*.020,sin(a)*.020,j],[cos(a),sin(a),0],[a*.02,j,3,g],1);},false);}}
  // the body: linen over hoops and strips of wood, open at the ribs of the breast where the works turn
  const R=PLANEBODY.curve([[-1.75,.10],[-1.35,.24],[-.8,.38],[-.1,.44],[.8,.34],[1.8,.17],[2.6,.07]]),Y=z=>.10-.10*sin((z+1.7)*.8)+.02*z;
  grid(30,60,(i,j)=>{const z=mix(-1.72,2.6,j),a=i*TAU,r=R(z);put([sin(a)*r*.86,Y(z)+cos(a)*r,z],V.norm([sin(a)/.86,cos(a),0]),[a*r,z,0,0],.12);},false);
  for(const z of[-1.35,-.95,-.5,0,.5,1.0,1.5,2.0,2.45]){const r=R(z),pt=[];for(let i=0;i<=24;i++){const a=i/24*TAU;pt.push([sin(a)*r*.875,Y(z)+cos(a)*r*1.015,z]);}tube(pt,.017,1,0,5);}
  for(let k=0;k<8;k++){const a=k/8*TAU+.39,pt=[];for(let i=0;i<=26;i++){const z=mix(-1.7,2.55,i/26),r=R(z)*1.01;pt.push([sin(a)*r*.87,Y(z)+cos(a)*r,z]);}tube(pt,.013,1,0,5);}
  // head: a brass cap with two lenses and a beak
  {const c=[0,Y(-1.75),-1.80],h=at0(c,[0,-.06,-1],[1,0,0]);dome(h,.235,.34,2,0,28,12,-.03);lathe(h,[[.245,-.09],[.255,-.03],[.245,.02]],2,0,28);bolts(h,.25,10,.014,2,-.03);
   grid(16,10,(i,j)=>{const a=i*TAU,t=j,r=.085*(1-t)*(1-.3*t);put([sin(a)*r,c[1]-.03-.05*t-.11*t*t+cos(a)*r*1.2,c[2]-.26-.46*t],V.norm([sin(a),cos(a),-.25]),[a*r,t,3,0],1);},true);
   for(const s of[1,-1]){const e=at0([s*.165,c[1]+.085,c[2]-.12],[s*.85,.25,-.42],[0,1,0]);lathe(e,[[.085,-.05],[.085,.045],[.066,.055],[.062,.02]],2,0,20);dome(e,.064,.035,4,0,16,5,.02);}}
  // the tail: a fan of linen on five sticks, turning on a hinge at z = 2.45
  {const n=5,Z0=2.42,A=k=>(k/(n-1)-.5)*1.15,L=k=>1.55-.16*abs(k-2);for(let k=0;k<n-1;k++)for(const sd of[1,-1])grid(6,8,(a,t)=>{const q=mix(A(k),A(k+1),a),l=mix(L(k),L(k+1),a)*t*(1-.13*4*a*(1-a)*t);put([sin(q)*l,.05+sd*.004,Z0+cos(q)*l],[0,sd,0],[k+a+20,t,0,3],.5*4*a*(1-a)*sin(PI*t));},false);
   for(let k=0;k<n;k++)tube([[0,.055,Z0],[sin(A(k))*L(k)*.5,.06,Z0+cos(A(k))*L(k)*.5],[sin(A(k))*L(k),.055,Z0+cos(A(k))*L(k)]],t=>mix(.022,.009,t),1,3,6);lathe(at0([0,-.02,Z0],[0,1,0],[1,0,0]),[[0,0],[.09,0],[.09,.13],[0,.13]],2,3,16);}
  // a keel strip and two claws of iron folded under the body
  for(const s of[1,-1]){tube([[s*.14,Y(.6)-.28,.55],[s*.16,Y(.6)-.50,.85],[s*.15,Y(.6)-.46,1.35]],.022,3,0,6);for(const q of[-1,0,1])tube([[s*.15,Y(.6)-.46,1.35],[s*.15+q*.07,Y(.6)-.50,1.58],[s*.15+q*.10,Y(.6)-.56,1.66]],.013,3,0,5);}
  return H.mesh();}
 // how it beats its wings: ph = angle of the stroke. Down it goes flat and full, up it folds at the elbow
 const beat=(ph,o={})=>({w:[.16+.60*sin(ph)*(o.k??1),-.30-.36*cos(ph-.35),-.17*cos(ph-.2)+.03,.20*cos(ph)],q:[ph,(o.tail||0)+.10*sin(ph-1.1),o.yaw||0,-.13*sin(ph)]});
 // ---- a garden: a round tub of wood and brass, 11 m across, with earth, a crooked tree, bushes, flowers, a lantern, a stream that falls over the rim; it hangs on seven balloons
 function garden(seed){const H=highShapes(),{put,grid,lathe,ring,dome,bolts,tube,at0}=H,R=rng(seed*7919+5),up=at0([0,0,0],[0,1,0],[1,0,0]),RT=5.4;
  const hill=(x,z)=>.35+.55*Math.exp(-((x+1.2)**2+(z-.8)**2)/5)+.12*noise1(x*1.1+seed)+.10*noise1(z*1.3+9);
  // the tub: staves, hoops, a ring of brass, feet of the ropes; below it narrows to a point with a boss
  lathe(up,[[RT,.62],[RT+.10,.60],[RT+.10,.30],[RT-.02,.26],[RT-.35,-.55],[RT-1.5,-1.45],[RT-3.2,-2.10],[.55,-2.45]],10,0,96);lathe(up,[[RT-.18,.35],[RT-.18,.62],[RT,.62]],1,0,96);
  for(const[r,y,w]of[[RT+.115,.46,.055],[RT-.17,-.10,.05],[RT-.72,-.80,.05],[RT-2.2,-1.72,.045]])ring(up,r,w,2,0,96,y,6);
  lathe(up,[[.75,-2.36],[.78,-2.52],[.40,-2.72],[.22,-3.0],[.30,-3.15],[.16,-3.42],[0,-3.5]],2,0,28);
  grid(56,16,(i,j)=>{const a=i*TAU,r=(RT-.15)*sqrt(j),x=cos(a)*r,z=sin(a)*r,e=.05;put([x,hill(x,z),z],V.norm([hill(x-e,z)-hill(x+e,z),2*e,hill(x,z-e)-hill(x,z+e)]),[x,z,7,0],1);},true);
  // leaves: small cards that keep the normal of the crown they belong to
  const leaf=(c,o,s,kind,col,sw)=>{const n=V.norm(V.add(V.mul(V.sub(c,o),1),[0,.35,0])),a=V.norm([R()-.5,R()-.5,R()-.5]),x=V.norm(V.cross(n,a)),d=V.norm(V.mad(V.cross(n,x),n,(R()-.5)*1.3)),k=[];for(const[u,w]of[[0,0],[1,-.42],[1,.42],[2,0]])k.push(put(V.add(c,V.add(V.mul(d,s*u*.5),V.mul(x,s*w))),n,[col,u*.5,kind,7],sw));H.ix.push(k[0],k[1],k[2],k[1],k[3],k[2]);},
   crown=(c,r,n,s,sw,kind=5,flat=.8)=>{const col=R();for(let i=0;i<n;i++){let p;do p=[R()*2-1,R()*2-1,R()*2-1];while(V.dot(p,p)>1);const l=V.len(p)||1,q=Math.pow(l,.35)/l;leaf([c[0]+p[0]*q*r,c[1]+p[1]*q*r*flat,c[2]+p[2]*q*r],c,s*(.7+.6*R()),kind,(col+R()*.35)%1,sw);}};
  // the tree: a crooked trunk that forks, crowns at its ends
  {const b=[-1.3,hill(-1.3,.7)-.1,.7],lim=(p,d,l,r,k)=>{const pt=[p];let q=p,e=d;for(let i=0;i<5;i++){e=V.norm(V.add(e,[(R()-.5)*.55,.10,(R()-.5)*.55]));q=V.mad(q,e,l/5);pt.push(q);}tube(pt,t=>r*mix(1,.55,t),13,0,9);if(k<2){const m=k?2:3;for(let i=0;i<m;i++){const a=i/m*TAU+R()*2;lim(q,V.norm(V.add(V.mul(e,.7),[cos(a)*.8,.25,sin(a)*.8])),l*.66,r*.52,k+1);}}else crown(V.mad(q,e,.2),.95+.35*R(),250,.24,.5);};lim(b,[.12,1,-.05],2.0,.20,0);}
  // a cypress, round bushes, a hedge along the rim that hangs over it, flowers
  {const a=2.2+seed,x=cos(a)*2.6,z=sin(a)*2.6,y=hill(x,z);tube([[x,y-.1,z],[x,y+.8,z]],.09,13,0,7);for(let i=0;i<9;i++){const u=i/8;crown([x,y+.6+u*3.3,z],mix(.62,.12,Math.pow(u,1.3)),130,.17,.25+.4*u,5,1.1);}}
  for(let i=0;i<9;i++){const a=R()*TAU,r=1.4+R()*2.9,x=cos(a)*r,z=sin(a)*r;crown([x,hill(x,z)+.22,z],.36+.36*R(),150,.13,.15);if(R()<.7)crown([x,hill(x,z)+.30,z],.40+.36*R(),46,.13,.15,6);}
  for(let i=0;i<46;i++){const a=(i+R()*.6)/46*TAU,x=cos(a)*(RT-.25),z=sin(a)*(RT-.25);crown([x,.62,z],.30+.16*R(),56,.14,.12);if(R()<.42){const L=.8+R()*2.4;for(let k=0;k<L*24;k++){const u=k/(L*24),w=.12*(1-u)+.03;leaf([cos(a)*(RT+.14)+(R()-.5)*w*2,.6-u*L,sin(a)*(RT+.14)+(R()-.5)*w*2],[0,.6-u*L,0],.13,5,R()*.3+.1,.3*u);}}if(R()<.5)crown([x,.75,z],.30,18,.12,.12,6);}
  const way=(a,r)=>abs(r-2.75)<.45;
  for(let i=0;i<900;i++){const a=R()*TAU,r=sqrt(R())*(RT-.4),x=cos(a)*r,z=sin(a)*r;if(!way(a,r))leaf([x,hill(x,z)+.03,z],[x,hill(x,z)-1,z],.16+.12*R(),R()<.10?6:5,R(),.10);}
  // flower beds, each of one colour: seven outside the path, three inside
  for(let k=0;k<10;k++){const a=(k<7?k/7:k/3+.12)*TAU+seed*1.3,q=k<7?RT-.98:1.45,c=[.04,.13,.19,.25][k%4],bx=cos(a)*q,bz=sin(a)*q,ex=k<7?.95:.62,ez=.46;
   for(let i=0;i<230;i++){const u=R()*TAU,l=sqrt(R()),t=l*cos(u)*ex,o=l*sin(u)*ez,x=bx-sin(a)*t+cos(a)*o,z=bz+cos(a)*t+sin(a)*o,h=hill(x,z)+.10+.30*(1-l*l)+.08*R();leaf([x,h,z],[x-(x-bx)*.4,h-1,z-(z-bz)*.4],.15+.09*R(),i%4?6:5,i%4?c:.3,.15);}}
  // a lantern on a post, a bench of planks
  {const x=1.7,z=-1.5,y=hill(x,z);tube([[x,y-.1,z],[x,y+1.9,z],[x+.10,y+2.12,z],[x+.34,y+2.15,z]],.045,3,0,8);const h=at0([x+.34,y+1.72,z],[0,1,0],[1,0,0]);tube([[x+.34,y+2.15,z],[x+.34,y+2.02,z]],.015,3,0,5);lathe(h,[[0,0],[.13,.0],[.15,.04],[.14,.05]],2,0,12);lathe(h,[[.12,.05],[.14,.24]],12,0,12);lathe(h,[[.17,.24],[.04,.36],[0,.37]],2,0,12);}
  {const x=2.3,z=.6,y=hill(x,z)+.42;for(let k=0;k<3;k++)tube([[x-.18+k*.17,y,z-.75],[x-.18+k*.17,y,z+.75]],.06,1,0,6);for(const e of[-.55,.55]){tube([[x-.2,y,z+e],[x-.24,y-.5,z+e]],.03,3,0,6);tube([[x+.2,y,z+e],[x+.24,y-.5,z+e]],.03,3,0,6);tube([[x+.2,y,z+e],[x+.34,y+.5,z+e]],.03,3,0,6);}for(const k of[.25,.45])tube([[x+.2+k*.27,y+k,z-.75],[x+.2+k*.27,y+k,z+.75]],.05,1,0,6);}
  // the stream over the rim: it breaks into drops and is mist long before it is down
  {const a=-1.15+seed*.7,d=[cos(a),0,sin(a)],b=[-d[2],0,d[0]];tube([V.mad([0,.42,0],d,RT-.9),V.mad([0,.56,0],d,RT+.45)],.17,2,0,14);for(const w of[1,-1])grid(8,40,(i,j)=>{const y=-15*j*j-.2*j,o=RT+.40+1.1*j,ww=(.12+.32*j)*(i*2-1);put(V.add(V.mad([0,.56+y,0],d,o),V.mul(b,ww)),V.mul(d,w),[i,15*j*j,11,8],1-j);},false);}
  // ---- balloons: one great one, six around it, each in a net of ropes that run together to a brass ring and from there to the rim
  const BA=[[0,14.2,0,3.3]];for(let k=0;k<6;k++){const a=k/6*TAU+seed;BA.push([cos(a)*(4.5+.5*R()),9.6+1.5*R(),sin(a)*(4.5+.5*R()),1.95+.45*R()]);}
  BA.forEach(([x,y,z,r],k)=>{const c=[x,y,z],sd=k*3+seed*29,pr=t=>{const a=t*PI;return[sin(a)*r*(1-.10*Math.pow(t,3)),-cos(a)*r*1.0-(t<.28?Math.pow((.28-t)/.28,2)*r*.42:0)];};
   grid(60,34,(i,j)=>{const a=i*TAU,[q,h]=pr(j),[q0,h0]=pr(max(j-.01,0)),[q1,h1]=pr(min(j+.01,1)),gore=1+.022*(1-Math.pow(abs(cos(a*6)),6)),n=V.norm([cos(a)*(h1-h0),-(q1-q0),sin(a)*(h1-h0)]);put([x+cos(a)*q*gore,y+h,z+sin(a)*q*gore],n,[i*12,j,8,0],sd);},false);
   const mth=[x,y-r*1.42,z],h=at0(mth,[0,1,0],[1,0,0]);lathe(h,[[.10,-.28],[.24,-.22],[.26,.02],[.17,.10]],2,0,18);dome(at0([x,y+r*.985,z],[0,1,0],[1,0,0]),.26,.16,2,0,16,4);
   // the net: from the equator down to the ring, and two hoops
   for(let i=0;i<12;i++){const a=(i+.5)/12*TAU,pt=[];for(let q=0;q<=14;q++){const t=mix(1,.40,q/14),[w,l]=pr(t);pt.push([x+cos(a)*w*1.02,y+l*1.01,z+sin(a)*w*1.02]);}pt.push([x+cos(a)*.24,mth[1]-.24,z+sin(a)*.24]);tube(pt,.017,9,0,4);}
   for(const t of[.5,.66,.82]){const[w,l]=pr(t);ring(at0([x,y+l,z],[0,1,0],[1,0,0]),w*1.02,.017,9,0,48,0,4);}
   const e=[x,mth[1]-.28,z];if(k){const a=Math.atan2(z,x);for(const q of[-.22,.22])tube(Array.from({length:7},(_,i)=>{const u=i/6,p=V.mix(e,[cos(a+q)*(RT+.08),.62,sin(a+q)*(RT+.08)],u);p[1]-=.25*4*u*(1-u)*.4;return p;}),.026,9,0,5);}else for(let q=0;q<6;q++){const a=q/6*TAU+seed+.52;tube([e,[cos(a)*(RT+.08),.62,sin(a)*(RT+.08)]],.026,9,0,5);}});
  return H.mesh();}
 // ---- drawing
 const MOVE=`uniform vec4 uBw,uBq;uniform float uT_;
vec3 wing(vec4 w,vec4 q,vec3 p,float s,float bul,inout vec3 n){float x=p.x*s,z=p.z;vec2 e=vec2(${ELB[0].toFixed(3)},0.);p.y+=bul*w.z*sign(1.);float tw=w.w*smoothstep(.0,4.7,x);p.y-=(z+.6)*tw;n=normalize(n+vec3(0.,0.,tw)*n.y);
 vec2 a=vec2(x,p.y);float t1=w.x,t2=w.x+w.y;vec2 r;if(x<e.x){float c=cos(t1),d=sin(t1);r=vec2(c*a.x-d*a.y,d*a.x+c*a.y);n.xy=vec2(c*n.x*s-d*n.y,d*n.x*s+c*n.y);}else{float c=cos(t2),d=sin(t2);a-=e;r=vec2(cos(t1),sin(t1))*e.x+vec2(c*a.x-d*a.y,d*a.x+c*a.y);n.xy=vec2(c*n.x*s-d*n.y,d*n.x*s+c*n.y);}
 n.x*=s;return vec3(s*(r.x+.22),r.y+.42,z);}
vec3 move(vec4 w,vec4 q,float t,vec3 p,vec4 U,float c,inout vec3 n){float g=U.w;if(g<.5)return p;
 if(g<2.5){float s=g<1.5?1.:-1.;return wing(w,q,p,s,c*step(U.z,.5),n);}
 if(g<3.5){p.z-=2.42;float a=q.y,co=cos(a),si=sin(a);p.yz=vec2(co*p.y-si*p.z,si*p.y+co*p.z);n.yz=vec2(co*n.y-si*n.z,si*n.y+co*n.z);a=q.z;co=cos(a);si=sin(a);p.xz=vec2(co*p.x+si*p.z,-si*p.x+co*p.z);p.z+=2.42;p.y+=.08+c*w.z*.6;return p;}
 if(g<4.5){vec2 o=vec2(-.10,-.10);float a=-q.x,co=cos(a),si=sin(a);vec2 r=p.yz-o;p.yz=o+vec2(co*r.x-si*r.y,si*r.x+co*r.y);n.yz=vec2(co*n.y-si*n.z,si*n.y+co*n.z);return p;}
 if(g<6.5){float s=g<5.5?1.:-1.;vec3 m=vec3(0.),A=vec3(s*.44,-.10+.21*sin(q.x-1.57),-.10+.21*cos(q.x-1.57)),B=wing(w,q,vec3(s*.62,-.03,-.56),s,0.,m),d=normalize(B-A),x=normalize(cross(d,vec3(1.,0.,0.))),y=cross(d,x);n=x*n.x+y*n.y+d*n.z;return mix(A,B,p.z)+x*p.x+y*p.y;}
 if(g<7.5){p+=c*vec3(.10*sin(t*1.7+p.x*1.3+p.y*.7)+.04*sin(t*4.3+p.z*5.),.03*sin(t*3.1+p.x*4.),.08*sin(t*1.3+p.z*1.1+p.y));return p;}
 float d=max(1.-c,0.);p.xz+=d*d*vec2(.9*sin(t*.8)+.5,.7*sin(t*.63+1.));return p;}
`;
 const VS=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aU;layout(location=3)in float aC;
uniform mat4 uVP,uM,uPM;uniform vec4 uBwP,uBqP;uniform float uTP;
${MOVE}
out vec3 vL,vN,vW,vS;out vec4 vU;out float vC;
void main(){vec3 n=aN,m=aN;vec3 p=move(uBw,uBq,uT_,aP,aU,aC,n),q=move(uBwP,uBqP,uTP,aP,aU,aC,m);vec4 w=uM*vec4(p,1.);vL=aP;vN=mat3(uM)*n;vW=w.xyz;vS=(uPM*vec4(q,1.)).xyz-w.xyz;vU=aU;vC=aC;gl_Position=uVP*w;
 if(aU.z>8.5&&aU.z<9.5){w.xyz+=normalize(vN)*max(.00062*gl_Position.w-.018,0.);vW=w.xyz;gl_Position=uVP*w;}}   // a rope is never thinner than about a pixel of the finished film, or it breaks into dots
`,
 VSD=VS.replace(/out vec3 vL[\s\S]*$/,'out vec3 vL;void main(){vec3 n=aN;gl_Position=uVP*(uM*vec4(move(uBw,uBq,uT_,aP,aU,aC,n),1.));if(aU.z>10.5&&aU.z<11.5)gl_Position=vec4(2.,2.,2.,1.);}');
 const FS=()=>L2.glsl()+`
in vec3 vL,vN,vW,vS;in vec4 vU;in float vC;layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;uniform mat4 uM;uniform vec4 uTone;uniform float uT_;   // uTone: seed, colours
float cov(float d,float p){return clamp(.5-d/max(p,1e-5),0.,1.);}
float ln(float d,float w,float p){return cov(abs(d)-w,p)*min(1.,2.*w/max(p,1e-5));}
void main(){int k=int(vU.z+.5);vec3 v=normalize(uEye-vW),n=normalize(vN),L=vL;float D=length(uEye-vW),px=length(fwidth(L)),thru=0.;if(k==0||k==5||k==6||k==11)n=dot(n,v)<0.&&k!=5&&k!=6?-n:n;
 Surf s;s.alb=vec3(.5);s.rough=.8;s.metal=0.;s.ao=1.;s.emit=vec3(0.);s.n=n;vec3 tc=vec3(1.);
 if(k==0){// linen: weave, seams along the ribs, stains of oil and weather
  float w=n2(L.xz*vec2(3.1,2.3)+uTone.x*40.+L.y),f=n2(L.xz*17.+uTone.x*9.);s.alb=mix(vec3(.62,.53,.37),vec3(.42,.32,.19),smoothstep(.35,.85,w)*.75)*(.86+.24*f);vec3 dye=mix(vec3(1.),uTone.y<.34?vec3(.72,.24,.14):uTone.y<.67?vec3(.20,.40,.50):vec3(.88,.58,.20),step(.5,uTone.z)*step(.62,vU.y)*step(vU.w,2.5)*step(.5,vU.w));s.alb*=dye;
  float e=abs(fract(vU.x)-.5),we=max(fwidth(vU.x),1e-4);if(vU.w>.5){s.alb*=1.-.35*ln(.5-e-.045,.006,we);s.alb*=.80+.20*smoothstep(.0,.12,.5-e);s.alb*=1.-.4*smoothstep(.965,.99,vU.y);float th=max(1.-smoothstep(.0,.9,px*160.),0.);s.alb*=1.+.10*th*(step(.5,fract(L.x*150.))+step(.5,fract(L.z*150.))-1.);}
  thru=vU.w>.5?.62:.10;tc=vec3(1.,.80,.52)*dye;s.rough=.92;
 }else if(k==1){float g=fbm2(vec2(vU.x*22.+uTone.x*7.,vU.y*2.1+L.x),4);s.alb=mix(vec3(.36,.19,.085),vec3(.15,.072,.032),g)*1.15;s.rough=.42;
 }else if(k==2){float g=fbm2(L.zy*3.1+L.x*2.,4);s.alb=mix(vec3(.80,.55,.22),vec3(.30,.18,.07),smoothstep(.36,.75,g));s.metal=1.;s.rough=.20+.24*g;
 }else if(k==3){s.alb=vec3(.085,.085,.095);s.metal=.7;s.rough=.45;
 }else if(k==4){s.alb=vec3(.02);s.rough=.05;s.emit=vec3(1.,.55,.18)*.55*(.4+.8*max(dot(n,v),0.));
 }else if(k==5){// leaves: their colour by the number of the crown, a rib down the middle
  float c=vU.x;s.alb=mix(mix(vec3(.060,.150,.030),vec3(.150,.235,.045),smoothstep(.0,.6,c)),vec3(.24,.27,.06),smoothstep(.7,1.,c));s.alb*=.75+.5*vU.y;s.rough=.55;thru=.55;tc=vec3(.80,1.,.22);
  s.ao=mix(.35,1.,smoothstep(-.7,.6,n.y));
 }else if(k==6){float c=fract(vU.x*3.7+uTone.x);s.alb=c<.33?vec3(.86,.80,.76):c<.60?vec3(.80,.22,.26):c<.82?vec3(.88,.60,.14):vec3(.48,.30,.70);s.alb*=.65+.45*vU.y;thru=.35;tc=vec3(1.);
 }else if(k==7){float g=fbm2(L.xz*2.3,4);s.alb=mix(vec3(.095,.190,.038),vec3(.075,.125,.030),smoothstep(.40,.66,g))*(.75+.5*n2(L.xz*19.));float w=abs(length(L.xz)-2.75-.18*sin(3.*atan(L.z,L.x)+uTone.x*9.))-.30,pw=max(fwidth(w),1e-4);s.alb=mix(s.alb,vec3(.46,.38,.26)*(.8+.4*n2(L.xz*31.)),cov(w,pw));s.ao=.85;
 }else if(k==8){// envelope: strips of silk in two colours, seams, a painted belt with stars
  float g=floor(vU.x),e=abs(fract(vU.x)-.5),w=max(fwidth(vU.x),1e-4),sd=fract(vC*.137+uTone.x);vec3 a=sd<.25?vec3(.72,.12,.085):sd<.5?vec3(.86,.52,.12):sd<.75?vec3(.075,.30,.36):vec3(.70,.27,.09),b=vec3(.84,.77,.62);s.alb=mod(g,2.)<.5?a:b;
  float t=vU.y,wt=max(fwidth(t),1e-4),band=cov(abs(t-.60)-.045,wt);s.alb=mix(s.alb,b*.96,band);vec2 q=vec2(fract(vU.x)-.5,(t-.60)*9.);float st=length(q)*(1.+.30*cos(5.*atan(q.y,q.x)));s.alb=mix(s.alb,a,cov(st-.23,max(w,wt*9.))*band);s.alb=mix(s.alb,vec3(.62,.40,.14),ln(abs(t-.60)-.050,.006,wt));
  s.alb*=1.-.45*ln(.5-e,.02,w);s.alb*=.56+.20*fbm2(vec2(vU.x*2.,t*7.)+vC,3);s.rough=.48;thru=.30;tc=mod(g,2.)<.5?a*1.6:vec3(1.,.85,.6);s.ao=.55+.45*smoothstep(-.9,.2,n.y);
 }else if(k==9){s.alb=vec3(.42,.32,.19)*(.7+.5*step(.5,fract(vU.y*7.+vU.x*9.)));
 }else if(k==10){// the tub: staves of oak, dark joints, wet and green at the edge
  float a=atan(L.z,L.x)*72./6.28318,e=abs(fract(a)-.5),w=max(fwidth(a),1e-4);if(w>1.)w=1.;float g=fbm2(vec2(a*2.7,L.y*3.),4);s.alb=mix(vec3(.30,.165,.080),vec3(.13,.066,.034),g)*(.75+.5*h12(ivec2(int(floor(a)),3)));s.alb*=1.-.75*ln(.5-e,.035,w);s.alb=mix(s.alb,vec3(.060,.105,.035),.6*smoothstep(-.4,.5,L.y+(g-.5)));s.rough=.55;s.ao=.7+.3*smoothstep(-2.,.4,L.y);
 }else if(k==12){s.alb=vec3(.1);s.emit=vec3(1.,.58,.2)*1.1;
 }else if(k==13){float g=fbm2(vec2(vU.x*14.,vU.y*3.),4);s.alb=mix(vec3(.17,.12,.085),vec3(.060,.042,.030),g);}
 if(k==11){// water: strands that tear into drops the further they fall; a hard edge, the four samples of a point make it soft
  float y=vU.y,f=1.-vC,g=n2(vec2(vU.x*7.,y*.9-uT_*6.)),h=n2(vec2(vU.x*19.+3.,y*2.4-uT_*9.)),e=abs(vU.x-.5)*2.;float a=.62*g+.38*h+.42*(1.-f)-.30*f-.35*e*e;if(a<.36)discard;
  s.alb=mix(vec3(.62,.74,.80),vec3(.90,.94,.96),smoothstep(.36,.62,a));s.rough=.9;s.metal=0.;s.n=normalize(vec3(0.,1.,0.)+.6*v);}
 vec3 c=l2lit(s,vW,v);
 if(thru>0.){float b=max(dot(-s.n,uSun),0.);if(k==5||k==6)b=.35+.65*max(dot(v,-uSun),0.);c+=s.alb*tc*uSunC*b*thru*l2sun(vW,-s.n)*.62;}
 oC=vec4(l2air(c,vW),1.);oV=vec4(velOf(vW,vS),D,1.);}`;
 let S=null;const init=()=>S||(S={bird:bird(),gar:[garden(1),garden(2)],p:new Prog('highthing',FS(),VS),d:new Prog('highthingD','void main(){}',VSD)}),Z=[0,0,0,0];
 // mesh: 'bird' or a garden's number; q: {m, pm, a: beat now, b: beat half a picture ago, tone, t}
 return{init,beat,pass(pass,U,vp,mesh,q){const s=init(),a=q.a||{w:Z,q:Z},b=q.b||a,o={uM:q.m,uBw:a.w,uBq:a.q,uT_:q.t||0};gl.disable(gl.CULL_FACE);if(pass==='shadow')s.d.use({...o,uVP:vp});else s.p.use({...U,...o,uPM:q.pm,uBwP:b.w,uBqP:b.q,uTP:(q.t||0)-.5/FPS,uTone:q.tone||Z});(mesh==='bird'?s.bird:s.gar[mesh]).draw();}};})();
