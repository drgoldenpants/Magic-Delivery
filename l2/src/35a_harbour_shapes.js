// ---------- level 2, S5: the sky harbour. Its shapes, built in the page ----------
// HB collects triangles: place, normal, [material, shade 0..1, u, v] with u, v in metres along and across a part, so that rivets, planks and seams can be set by the metre.
// Materials are names here ('iron', 'wood', ...); HB.M gives them the numbers of the kit.
class HB{
 // cloth has its own shader; all else: [name in the kit, size of plates or planks, tint]
 static CLOTH=['finlinen','awning','flag0','flag1','flag2','flag3','gull','gullw'];
 static SOLID=['iron','plate','steel','brass','copper','verdigris','wood','planks','crate','carplank','carwood','carwin','rope','lampglass','siglens','propwood'];
 static M=n=>{const i=HB.CLOTH.indexOf(n);if(i>=0)return i;const k=HB.SOLID.indexOf(n);if(k<0)throw new Error('harbour: no material '+n);return 100+k;};
 constructor(){this.v=[];this.i=[];this.T=null;}
 get n(){return this.v.length/10;}
 at(m,f){const o=this.T;this.T=o?M.mul(o,m):m;f(this);this.T=o;return this;}
 vert(p,n,mat,ao,u,v){const T=this.T;if(T){p=M.pt(T,p);n=V.norm(M.dir(T,n));}this.v.push(p[0],p[1],p[2],n[0],n[1],n[2],HB.M(mat),ao,u,v);return this.n-1;}
 quad(a,b,c,d,n,mat,ao=1,u=1,v=1,u0=0,v0=0){const k=this.vert(a,n,mat,ao,u0,v0);this.vert(b,n,mat,ao,u0+u,v0);this.vert(c,n,mat,ao,u0+u,v0+v);this.vert(d,n,mat,ao,u0,v0+v);this.i.push(k,k+1,k+2,k,k+2,k+3);return this;}
 // box round c with half sizes h; the longest way is u
 box(c,h,mat,ao=1,skip=''){const[x,y,z]=h,P=(a,b,d)=>[c[0]+a*x,c[1]+b*y,c[2]+d*z];
  if(!skip.includes('X'))this.quad(P(1,-1,1),P(1,-1,-1),P(1,1,-1),P(1,1,1),[1,0,0],mat,ao,2*z,2*y);if(!skip.includes('x'))this.quad(P(-1,-1,-1),P(-1,-1,1),P(-1,1,1),P(-1,1,-1),[-1,0,0],mat,ao,2*z,2*y);
  if(!skip.includes('Y'))this.quad(P(-1,1,1),P(1,1,1),P(1,1,-1),P(-1,1,-1),[0,1,0],mat,ao,2*x,2*z);if(!skip.includes('y'))this.quad(P(-1,-1,-1),P(1,-1,-1),P(1,-1,1),P(-1,-1,1),[0,-1,0],mat,ao*.8,2*x,2*z);
  if(!skip.includes('Z'))this.quad(P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1),[0,0,1],mat,ao,2*x,2*y);if(!skip.includes('z'))this.quad(P(1,-1,-1),P(-1,-1,-1),P(-1,1,-1),P(1,1,-1),[0,0,-1],mat,ao,2*x,2*y);return this;}
 static frame(a,b,up=[0,1,0]){const z=V.norm(V.sub(b,a));if(abs(V.dot(z,up))>.98)up=abs(z[0])>.9?[0,0,1]:[1,0,0];const x=V.norm(V.cross(up,z)),y=V.cross(z,x);return{x,y,z,l:V.len(V.sub(b,a))};}
 // straight bar from a to b, w wide (across), h high; no ends
 bar(a,b,w,h,mat,ao=1,up){const{x,y,l}=HB.frame(a,b,up),X=V.mul(x,w/2),Y=V.mul(y,h/2),P=(o,s,t)=>V.add(o,V.add(V.mul(X,s),V.mul(Y,t)));
  this.quad(P(a,1,-1),P(b,1,-1),P(b,1,1),P(a,1,1),x,mat,ao,l,h);this.quad(P(b,-1,-1),P(a,-1,-1),P(a,-1,1),P(b,-1,1),V.mul(x,-1),mat,ao,l,h);
  this.quad(P(a,1,1),P(b,1,1),P(b,-1,1),P(a,-1,1),y,mat,ao,l,w);return this.quad(P(a,-1,-1),P(b,-1,-1),P(b,1,-1),P(a,1,-1),V.mul(y,-1),mat,ao*.85,l,w);}
 // girder with the profile of an I: two flanges and a web
 beam(a,b,w,h,mat,ao=1){const{y}=HB.frame(a,b),t=max(.04,h*.09),o=V.mul(y,h/2-t/2);this.bar(V.add(a,o),V.add(b,o),w,t,mat,ao);this.bar(V.sub(a,o),V.sub(b,o),w,t,mat,ao);return this.bar(a,b,max(.03,w*.12),h-2*t,mat,ao*.85);}
 // round tube along points; r a number or one for each point
 tube(P,r,k,mat,ao=1,caps=false){let up=null,s=0;const o=this.n;for(let i=0;i<P.length;i++){const d=V.norm(V.sub(P[min(i+1,P.length-1)],P[max(i-1,0)]));up=up?V.norm(V.mad(up,d,-V.dot(up,d))):V.norm(V.cross(d,abs(d[1])>.9?[1,0,0]:[0,1,0]));const x=V.cross(d,up),R=r.length?r[i]:r;if(i)s+=V.len(V.sub(P[i],P[i-1]));
   for(let j=0;j<=k;j++){const a=j/k*TAU,n=V.add(V.mul(up,cos(a)),V.mul(x,sin(a)));this.vert(V.mad(P[i],n,R),n,mat,ao,s,a*R);}}
  for(let i=0;i<P.length-1;i++)for(let j=0;j<k;j++){const a=o+i*(k+1)+j;this.i.push(a,a+1,a+k+1,a+1,a+k+2,a+k+1);}
  if(caps)for(const e of[0,P.length-1]){const d=V.norm(V.sub(P[e],P[e?e-1:1])),c=this.vert(P[e],d,mat,ao,0,0),q=this.n;for(let j=0;j<=k;j++){const f=o+e*(k+1)+j,p=this.v.slice(f*10,f*10+3);this.v.push(...p,...(this.T?V.norm(M.dir(this.T,d)):d),HB.M(mat),ao,0,.3);}for(let j=0;j<k;j++)e?this.i.push(c,q+j,q+j+1):this.i.push(c,q+j+1,q+j);}
  return this;}
 // turned about the y axis: profile [[r,y],...]; a doubled point makes an edge
 lathe(prof,k,mat,ao=1){const o=this.n;let s=0;const N=prof.map((p,i)=>{const a=prof[i-1],b=prof[i+1],same=(p,q)=>p&&q&&Math.hypot(p[0]-q[0],p[1]-q[1])<1e-6;let A=same(a,p)?p:a||p,B=same(b,p)?p:b||p;const d=[B[0]-A[0],B[1]-A[1]],l=Math.hypot(...d)||1;return[d[1]/l,-d[0]/l];});
  prof.forEach((p,i)=>{if(i)s+=Math.hypot(p[0]-prof[i-1][0],p[1]-prof[i-1][1]);for(let j=0;j<=k;j++){const a=j/k*TAU;this.vert([p[0]*sin(a),p[1],p[0]*cos(a)],[N[i][0]*sin(a),N[i][1],N[i][0]*cos(a)],mat,ao,a*max(p[0],.02),s);}});
  for(let i=0;i<prof.length-1;i++)for(let j=0;j<k;j++){const a=o+i*(k+1)+j;this.i.push(a,a+1,a+k+2,a,a+k+2,a+k+1);}return this;}
 // smooth sheet P(u,v), both sides
 sheet(P,nu,nv,mat,ao=1,su=1,sv=1,thick=0){const e=1e-3;for(const side of[1,-1]){const o=this.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,a=V.sub(P(min(1,u+e),v),P(max(0,u-e),v)),b=V.sub(P(u,min(1,v+e)),P(u,max(0,v-e))),n=V.mul(V.norm(V.cross(a,b)),side);this.vert(V.mad(P(u,v),n,thick/2),n,mat,ao,u*su,v*sv);}
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i;side>0?this.i.push(a,a+1,a+nu+2,a,a+nu+2,a+nu+1):this.i.push(a,a+nu+2,a+1,a,a+nu+1,a+nu+2);}}return this;}
 // lattice girder from a to b: four corner bars, crosses on all sides, plates where they meet
 truss(a,b,w,h,bay,mat,o={}){const{x,y,z,l}=HB.frame(a,b,o.up),n=max(1,Math.round(l/bay)),c=o.c||max(.10,min(w,h)*.10),d=o.d||c*.55,w2=o.w2??w,h2=o.h2??h,P=(i,s,t)=>{const q=i/n;return V.add(V.mad(a,z,l*q),V.add(V.mul(x,s*mix(w,w2,q)/2),V.mul(y,t*mix(h,h2,q)/2)));},S=[[-1,-1],[1,-1],[1,1],[-1,1]];
  for(const[s,t]of S)this.bar(P(0,s,t),P(n,s,t),c,c,mat);
  for(let i=0;i<=n;i++)for(let k=0;k<4;k++){const A=S[k],B=S[(k+1)%4];this.bar(P(i,...A),P(i,...B),d,d,mat,.95);
   if(o.plates!==false){const p=P(i,...A),g=c*1.5;this.box(p,abs(z[1])>.7?[c*.62,g,c*.62]:[c*.62,c*.62,g],mat);}
   if(i<n){this.bar(P(i,...A),P(i+1,...B),d,d*.5,mat,.92);if(o.x!==false)this.bar(P(i,...B),P(i+1,...A),d,d*.5,mat,.92);}}return this;}
 // rope that hangs between a and b, sag metres deep in the middle
 static hang(a,b,sag,n=16){return Array.from({length:n+1},(_,i)=>{const t=i/n,p=V.mix(a,b,t);p[1]-=4*sag*t*(1-t);return p;});}
 rope(a,b,sag,r,mat='rope',n=16,k=5){return this.tube(HB.hang(a,b,sag,n),r,k,mat);}
 // railing along points on a deck
 rail(P,h=1.15,mat='iron',gap=2.2){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=V.len(V.sub(b,a)),n=max(1,Math.round(l/gap));for(const y of[h,h*.62,h*.28])this.bar(V.add(a,[0,y,0]),V.add(b,[0,y,0]),y===h?.09:.05,y===h?.07:.05,y===h?'brass':mat);for(let j=0;j<=n;j++){const p=V.mix(a,b,j/n);this.box(V.add(p,[0,h/2,0]),[.045,h/2,.045],mat);this.box(V.add(p,[0,h+.07,0]),[.075,.07,.075],'brass');}}return this;}
 mesh(){return new Mesh(new Float32Array(this.v),[3,3,4],this.i);}
 // what is cloth, as a mesh of its own
 cloth(){const o=new HB(),at=new Map();for(let i=0;i<this.i.length;i+=3){if(this.v[this.i[i]*10+6]>=100)continue;for(let k=0;k<3;k++){const j=this.i[i+k];let q=at.get(j);if(q==null){q=o.n;at.set(j,q);for(let c=0;c<10;c++)o.v.push(this.v[j*10+c]);}o.i.push(q);}}return o;}
 // a shape of the kit put in at m
 kit(g,m=M.id()){(this.K||(this.K=[])).push([g,this.T?M.mul(this.T,m):m]);return this;}
 // what is solid, as a shape of the kit; every triangle turned so that it is seen from outside. In HB.LOOK: [material, plate or plank size, grain turned]
 static LOOK={iron:['iron'],plate:['iron',[1.5,1.1]],steel:['steel'],brass:['brass'],copper:['copper',[1.6,1.2]],verdigris:['verdigris'],wood:['wood',null,1],planks:['wood',[.24,0]],crate:['wood',[.19,0],1],carplank:['wood',[.24,0],1],carwood:['wood',null,1],carwin:['glasslit',[.95,1.4]],rope:['rope'],lampglass:['lampglass'],siglens:['lampglass'],propwood:['wood',null,1]};
 solid(){const G=new KIT.Geo(),v=this.v,at=new Map();
  for(let i=0;i<this.i.length;i+=3){const T=[this.i[i],this.i[i+1],this.i[i+2]];if(v[T[0]*10+6]<100)continue;const P=T.map(j=>[v[j*10],v[j*10+1],v[j*10+2]]),n=V.cross(V.sub(P[1],P[0]),V.sub(P[2],P[0]));let d=0;for(const j of T)d+=n[0]*v[j*10+3]+n[1]*v[j*10+4]+n[2]*v[j*10+5];if(d<0)T.reverse();
   for(const j of T){let q=at.get(j);if(q==null){const o=j*10,[k,pl,tu]=HB.LOOK[HB.SOLID[v[o+6]-100]],a=v[o+8],b=v[o+9];q=G.p([v[o],v[o+1],v[o+2]],[v[o+3],v[o+4],v[o+5]],tu?b:a,tu?a:b,{m:KIT.M[k],pl,ao:v[o+7],edge:.35,seed:hash1((v[o+6]*3.1+Math.floor(j/8))%977)});at.set(j,q);}G.i.push(q);}}
  for(const[g,m]of this.K||[])G.add(g,m);return G;}
 // into a mesh of the core: while it does not know the shapes of the kit, they are made simpler
 static gpu(G){if(L2.kitMesh)return L2.kitMesh(G);const o=L2.geo(),v=G.v,K=KIT.M,X=L2.M,N=Object.keys(K).sort((a,b)=>K[a]-K[b]).map(k=>X[k]??({rust:X.copper,glass:X.slate,hot:X.hot,enamel:X.paint,plaster:X.stone,gold:X.brass,rope:X.linen,lamp:X.glasslit,lampglass:X.glasslit,pane:X.steel,tar:X.iron,tile:X.brick}[k]??X.iron));for(let i=0;i<v.length;i+=14)o.v.push(v[i],v[i+1],v[i+2],v[i+3],v[i+4],v[i+5],v[i+6],v[i+7],N[v[i+10]],v[i+13]%1);o.i=G.i;return L2.mesh(o);}
}

// ---- the skin of an airship: turned about z, nose at -.4 L, tail at .6 L, thickest at 0. s: share of the way from the nose
const HSHIP={
 prof(s){s=clamp(s);return s<.4?Math.pow(max(0,1-((.4-s)/.4)**2.15),.5):Math.pow(max(0,1-((s-.4)/.6)**2.0),.92);},
 // k gores (the long bars under the linen), rows of rings; [s, angle in gores] go along for the shader
 skin(L,R,k,q=4,rows=72){const v=[],idx=[],N=k*q;for(let j=0;j<=rows;j++){const t=j/rows,s=t<.5?.4*(1-Math.cos(t*PI))**1*1:.4+.6*sin((t-.5)*PI),z=(s-.4)*L;for(let i=0;i<=N;i++){const a=i/N*TAU,f=(i%q)/q,sag=1-.011*4*f*(1-f)*24/k,r=max(.002,R*this.prof(s)*sag);v.push(r*sin(a),r*cos(a),z,s,i/q);}}
  for(let j=0;j<rows;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;idx.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2);}return new Mesh(new Float32Array(v),[3,2],idx);},
 // what is fixed to the skin. o: {L,R,cars:[[z,side],...],gond:[z0,z1],cap}
 fittings(o){const{L,R}=o,b=new HB(),r=z=>R*this.prof(z/L+.4),on=(z,a,d=0)=>{const q=r(z)+d;return[q*sin(a),q*cos(a),z];};
  // nose: brass cap, spindle, battens
  {const zn=-.4*L,cap=[];for(let i=0;i<=8;i++){const z=zn+.022*L*i/8;cap.push([max(.02,r(z)+.10),-(z-zn)]);}b.at(M.mul(M.tr(0,0,zn),M.rx(-PI/2)),b=>{b.lathe(cap.map(([a,y])=>[a,y]).reverse(),40,'brass');b.lathe([[.55,-.6],[.55,1.4],[.55,1.4],[.34,1.6],[.34,3.0],[.34,3.0],[.62,3.1],[.62,3.5],[.62,3.5],[.2,3.8],[.01,3.8]],18,'steel');});
   for(let i=0;i<24;i++){const a=i/24*TAU,P=[];for(let j=0;j<=10;j++)P.push(on(zn+L*(.018+.075*(j/10)**1.4),a,.10));b.tube(P,.11,5,'wood');}}
  // fins: a cross of four, linen over ribs, with a rudder on a hinge
  for(let q=0;q<4;q++)b.at(M.rz(q*PI/2),b=>{const z0=.36*L,z1=.545*L,zr=.605*L,H=R*1.02,y=(z,t)=>mix(r(min(z,.595*L))-.3,H*sstep(z0-.03*L,z0+.09*L,z),t),T=(z,t)=>.55*(1-.65*t)*sin(PI*clamp((z-z0+1)/(zr-z0+2)))+.10;
   for(const s of[1,-1])b.sheet((u,v)=>{const z=mix(z0,z1,u);return[s*T(z,v),y(z,v),z];},18,10,'finlinen',1,z1-z0,H);
   for(let i=0;i<=6;i++){const z=mix(z0+.03*L,z1,i/6);b.bar([0,y(z,.0),z],[0,y(z,1)+.15,z],.16+2*T(z,.5),.10,'wood');}
   for(let i=0;i<9;i++){const z=mix(z0+.05*L,z1-.4,i/8);for(const s of[1,-1]){const P=[];for(let j=0;j<=8;j++){const t=j/8;P.push([s*(T(z,t)+.03),y(z,t),z]);}b.tube(P,.055,4,'wood');}}for(const t of[.3,.6])for(const s of[1,-1]){const P=[];for(let j=0;j<=10;j++){const z=mix(z0+.05*L,z1,j/10);P.push([s*(T(z,t)+.03),y(z,t),z]);}b.tube(P,.05,4,'wood');}for(const z of[.44*L,.52*L])for(const s of[1,-1])b.tube([[0,y(z,.86),z],[s*r(z)*.72,r(z)*.70,z]],.035,4,'steel');
   b.bar([0,y(z0+.10*L,1),z0+.10*L],[0,y(z1,1),z1],.42,.30,'wood');b.tube([[0,r(z1),z1+.2],[0,H+.7,z1+.2]],.16,8,'steel');
   // the post of the rudder: its hinges, the wheels over which the ropes run, the ropes to the horns of the rudder
   for(const t of[.18,.5,.84]){const Y=y(z1,t);b.at(M.tr(0,Y-.35,z1+.2),b=>b.lathe([[.0,0],[.34,0],[.34,.7],[0,.7]],14,'brass'));for(const s of[1,-1])b.box([s*.24,Y,z1-1.0],[.05,.16,1.1],'brass');}
   for(const s of[1,-1]){const Y=y(z1,.5),zp=z1-.10*L,yp=y(zp,.2);b.at(M.mul(M.tr(s*(T(zp,.2)+.5),yp,zp),M.rz(PI/2)),b=>b.lathe([[0,-.09],[.42,-.09],[.34,-.02],[.34,.02],[.42,.09],[0,.09]],18,'brass'));b.bar([s*T(zp,.2),yp,zp],[s*(T(zp,.2)+.62),yp,zp],.14,.14,'iron');b.tube([[s*1.15,Y,z1+.75],[s*(T(zp,.2)+.5),yp+.36,zp],[s*r(zp-.05*L)*.25,r(zp-.05*L)*.97,zp-.05*L]],.05,5,'rope');}});
  // belly: keel of lattice work, and curtains of ropes that carry the car
  const kz0=-.27*L,kz1=.34*L,kn=22;for(let i=0;i<kn;i++){const za=mix(kz0,kz1,i/kn),zb=mix(kz0,kz1,(i+1)/kn),A=[0,-r(za)-1.5,za],B=[0,-r(zb)-1.5,zb];b.bar(A,B,.26,.26,'iron');for(const s of[1,-1]){const c=on(za,PI-s*.085*20/R,.02),d=on(zb,PI-s*.085*20/R,.02);b.bar(c,d,.18,.18,'iron');b.bar(A,c,.12,.12,'iron');b.bar(A,d,.09,.09,'iron');}}
  // outriggers: struts from two rings to each engine, a walk of planks, pipes
  for(const[z,sd]of o.eng||[]){const a=PI-sd*.95,E=(d,u,w)=>{const q=r(z)+d;return[q*sin(a)+u*cos(a),q*cos(a)-u*sin(a),z+w];};for(const w of[-1.7,1.1])for(const u of[-2.4,2.4])b.bar(on(z+w*2.2,a+u/r(z),-.1),E(2.7,u*.25,w),.16,.16,'iron');for(const w of[-1.7,1.1])b.bar(E(-.1,0,w),E(2.8,0,w),.2,.2,'iron');for(const u of[-.5,.5])b.tube([E(-.2,u,-.4),E(1.4,u*1.3,-.4),E(2.9,u,-.4)],.12,6,'copper');for(const u of[-.55,.55])b.bar(E(-.1,u,-1.7),E(2.7,u,1.1),.08,.08,'steel');b.at(M.mul(M.tr(...on(z,a,-.02)),M.rz(-a)),b=>b.lathe([[1.5,.0],[1.5,.10],[1.5,.10],[0,.16]],20,'brass'));}
  // ladder of rungs and two ropes over the back, vents of brass along it
  for(let i=0;i<5;i++){const z=mix(-.22*L,.26*L,i/4);b.at(M.tr(0,r(z)-.05,z),b=>b.lathe([[.9,0],[.9,.25],[.9,.25],[.5,.4],[.5,.9],[.5,.9],[.75,.95],[.4,1.3],[.02,1.4]],16,'brass'));}
  for(const s of[1,-1]){const P=[];for(let i=0;i<=40;i++)P.push(on(mix(-.33*L,.36*L,i/40),s*.10,.35));b.tube(P,.03,4,'rope');}
  return b;},
 // rudder of a fin, turns about y; its post at 0. The same height as the fin at its end
 rudder(o){const{L,R}=o,b=new HB(),z1=.545*L,H=R*1.02,y0=R*this.prof(z1/L+.4)+.3,l=.068*L,h=H-y0,W=t=>l*(t<.12?.55+.45*t/.12:1-.28*Math.pow((t-.12)/.88,2.2)),T=u=>.02+.24*Math.pow(1-u,.8);
  for(const s of[1,-1])b.sheet((u,v)=>[s*T(u),y0+v*h,.25+u*W(v)],8,10,'finlinen',1,l,H);
  for(let i=0;i<=6;i++){const t=i/6,Y=y0+t*h;b.bar([0,Y,.2],[0,Y,.25+W(t)],.30,.12,'wood');}
  {const P=[];for(let i=0;i<=16;i++)P.push([0,y0+i/16*h,.25+W(i/16)]);b.tube(P,.10,6,'wood');}for(const t of[.35,.7])for(const s of[1,-1]){const P=[];for(let i=0;i<=10;i++)P.push([s*(T(t)+.02),y0+i/10*h,.25+t*W(i/10)]);b.tube(P,.045,4,'wood');}
  const Y=mix(R*this.prof(z1/L+.4)-.3,H,.5);b.bar([-1.25,Y,.55],[1.25,Y,.55],.12,.24,'brass');for(const s of[1,-1]){b.bar([s*1.15,Y,.55],[s*.12,Y,3.0],.08,.10,'brass');}for(const t of[.18,.5,.84]){const q=mix(R*this.prof(z1/L+.4)-.3,H,t);for(const s of[1,-1])b.box([s*.27,q+.0,1.2],[.05,.16,1.1],'brass');}
  return b;},
 // the car under the keel: a long narrow ship's body of wood and brass with a row of windows, a bow of glass, a deck with a railing. Middle of its roof at 0
 car(l,w=5.2,h=4.4){const b=new HB(),hz=l/2,W=t=>w/2*Math.pow(max(0,1-Math.pow(abs(t),5)),.5),n=46,
   ring=[[0,-h,.0],[.52,-h,.0],[.86,-h+.55,0],[1,-h+1.4,0],[1,-1.95,0],[1,-.55,0],[.97,-.12,0],[1.05,-.10,0],[1.05,0,0],[0,.18,0]];
  for(const s of[1,-1])for(let k=0;k<ring.length-1;k++){const[a,y0]=ring[k],[c,y1]=ring[k+1],win=k===4;b.sheet((u,v)=>{const t=mix(-.999,.999,u),x=max(.05,W(t)),lift=(k<3?1:0)*1.15*Math.pow(abs(t),4)*(k===0?1:1-k*.3);return[s*mix(a,c,v)*x,mix(y0,y1,v)+(k<4?1.0*Math.pow(abs(t),4)*(1-(mix(y0,y1,v)+h)/(h-1.9)):0),t*hz];},n,win?2:2,win?'carwin':k>5?'brass':k===3||k===5?'carwood':'carplank',1,l,Math.hypot((c-a)*w/2,y1-y0));}
  // ribs of brass on the wood, one between any two windows; lamps; the deck above with its railing
  const N=Math.round(l/1.9);for(let i=1;i<N;i++){const t=mix(-1,1,i/N),x=W(t);if(x<.8)continue;for(const s of[1,-1])b.bar([s*(x+.03),-h+1.5,t*hz],[s*(x+.03),-.1,t*hz],.10,.13,'brass',1,[0,0,1]);}
  for(const y of[-1.95,-.52])for(const s of[1,-1]){const P=[];for(let i=0;i<=30;i++){const t=mix(-.985,.985,i/30);P.push([s*(W(t)+.05),y,t*hz]);}b.tube(P,.07,5,'brass');}
  for(const s of[1,-1]){const P=[];for(let i=0;i<=14;i++){const t=mix(-.93,.93,i/14);P.push([s*W(t)*1.02,.02,t*hz]);}b.rail(P,1.0,'brass',2.4);}
  return b;},
 // boiler behind the car, hung from the keel: copper with bands of brass, fire box, gauges, a funnel bent to the back; pipes go up and along the keel to the engines. Same frame as the car; l: length of the car
 boil(o){const l=o.car,b=new HB(),K=KIT,r=1.15,ky=z=>o.R-o.R*this.prof((z+o.carz)/o.L+.4)+.2,way=(x,a,e,d)=>Array.from({length:9},(_,i)=>{const z=mix(a,e,i/8);return[x,ky(z)+d,z];}),L=5.6,z0=l/2+1.1,y=-2.1;b.at(M.mul(M.tr(0,y,z0+L/2),M.rx(PI/2)),b=>{b.lathe([[0,-L/2-.25],[r*.6,-L/2-.2],[r*.94,-L/2],[r,-L/2+.15],[r,L/2-.15],[r*.94,L/2],[r*.6,L/2+.2],[0,L/2+.25]],36,'copper');for(let i=0;i<5;i++){const e=mix(-L/2+.3,L/2-.3,i/4);b.lathe([[r+.005,e-.09],[r+.04,e-.08],[r+.04,e+.08],[r+.005,e+.09]],36,'brass');}});
  b.box([0,y-r-.42,z0+1.2],[.85,.62,1.0],'iron');b.box([0,y-r-.55,z0+.17],[.42,.30,.05],'brass');for(const s of[1,-1]){for(const z of[z0+.6,z0+L-.6])b.bar([s*r*.85,y+r*.55,z],[s*.55,.9,z],.12,.12,'iron');b.box([s*(r+.62),y-1.0,z0+L/2],[.42,.05,L/2],'planks');b.rail([[s*(r+1.0),y-.95,z0],[s*(r+1.0),y-.95,z0+L]],1.0,'brass',1.4);for(const z of[z0+.5,z0+L-.5])b.bar([s*.7,y-.8,z],[s*(r+1.0),y-1.0,z],.08,.10,'iron');}
  b.at(M.tr(0,y+r-.1,z0+1.9),b=>b.lathe([[.45,0],[.45,.40],[.38,.62],[.2,.76],[.02,.8]],20,'brass'));b.tube([[0,y+.3,z0+L],[0,y+.25,z0+L+1.2],[0,y-.2,z0+L+2.3],[0,y-1.3,z0+L+3.6]],.30,14,'iron');b.at(M.mul(M.tr(0,y-1.3,z0+L+3.6),M.rx(PI/2+.85)),b=>b.lathe([[.31,-.35],[.46,-.05],[.46,.05],[.30,.08]],18,'brass'));
  for(const s of[1,-1]){b.kit(K.pipe([[s*.5,y+.8,z0+2.6],...way(s*.42,z0+2.6,.26*o.L-o.carz,-.32)],.12,2.4));b.kit(K.pipe([[s*.8,y+.6,z0+3.5],...way(s*.72,z0+3.5,-.21*o.L-o.carz,-.30)],.09,2.4));}
  // gauges on the head of the boiler that looks to the back: rim, dial, hand
  for(const[x,h,q,a]of[[-.45,.35,.26,.7],[.42,.42,.22,-.5],[.0,-.25,.32,1.6]])b.at(M.tr(x,y+h,z0+L+.12),b=>{b.at(M.rx(PI/2),b=>b.lathe([[0,0],[q,0],[q,.18],[q*.86,.20],[q*.84,.13],[0,.13]],22,'brass'));b.bar([0,0,.16],[q*.7*sin(a),q*.7*cos(a),.16],.03,.02,'iron',1,[0,0,1]);});
  return b;},
 // engine car on an outrigger: barrel of copper, cylinders, fly wheel, exhaust. Shaft along z, propeller behind at z = 2.6
 engine(){const b=new HB();b.at(M.rx(PI/2),b=>{b.lathe([[.02,-3.0],[.5,-2.9],[.95,-2.4],[1.15,-1.6],[1.15,-1.6],[1.22,-1.6],[1.22,-1.4],[1.22,-1.4],[1.15,-1.4],[1.15,1.2],[1.15,1.2],[1.22,1.2],[1.22,1.4],[1.22,1.4],[1.0,1.5],[.55,2.1],[.3,2.3],[.3,2.6]],28,'copper');});
  for(const s of[1,-1])for(let i=0;i<3;i++){const z=-1.1+i*.95;b.at(M.mul(M.tr(0,0,z),M.rz(-s*.62)),b=>b.lathe([[.34,1.0],[.34,1.75],[.34,1.75],[.42,1.76],[.42,1.9],[.42,1.9],[.2,2.02],[.02,2.04]],14,'brass'));b.tube([[s*1.15,1.55,z],[s*1.5,1.3,z],[s*1.62,.7,z],[s*1.62,.1,z]],.09,6,'copper');}
  for(const s of[1,-1])b.tube([[s*1.62,.1,-1.3],[s*1.62,.1,1.2],[s*1.62,.0,2.0],[s*1.75,-.1,2.7]],.17,8,'iron',1,true);
  return b;},
 // propeller of glued wood with brass edges; k blades, radius r, turns about z
 prop(k,r){const b=new HB();for(let i=0;i<k;i++)b.at(M.rz(i/k*TAU),b=>{const c=t=>r*.115*(.55+1.1*sin(PI*Math.pow(t,.72)))*(1-Math.pow(t,9)),tw=t=>mix(1.15,.30,Math.pow(t,.6)),th=t=>.085*r/2.4*(1-.75*t);
   for(const s of[1,-1])b.sheet((u,v)=>{const t=mix(.06,1,v),x=(u-.5)*2*c(t),d=s*th(t)*(1-(2*u-1)**2),a=tw(t);return[x*cos(a)-d*sin(a),t*r,x*sin(a)+d*cos(a)];},6,16,'propwood',1,r*.3,r);});
  b.at(M.rx(PI/2),b=>b.lathe([[.26,-.25],[.30,-.2],[.30,.2],[.30,.2],[.2,.42],[.02,.55]],16,'brass'));return b;}
};
