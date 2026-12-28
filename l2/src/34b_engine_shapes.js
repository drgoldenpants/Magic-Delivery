// ---------- S4 the great engine: shapes ----------
// ENS: collector for hard-surface things: every edge is broken by a narrow bevel (it catches the light), bolts and rivets are bodies. Vertex: pos3 nrm3 (material, ao, seed, wear)
// Numbers of the materials: ENS.M. They follow the vertex, so one mesh may hold many of them.
// Packed as it is made: 20 bytes a vertex (pos 3 floats, normal 10:10:10, material/ao/seed/wear 4 bytes) in blocks that go to the graphics card one by one: millions of corners without long lists
class ENS{constructor(){this.vb=[];this.ib=[];this.nv=0;this.ni=0;this.m=null;this.seed=.5;this.wear=0;this.ao=1;this.sz=0;}
 // own width of narrow things (class 1-7: 8 mm doubled each time), so that far away they can fade before they are thinner than a pixel; wear 1 marks what may vanish (bolts, rivets), wear .992 what is kept at .8 pixels at least (rods, thin bars)
 wd(w){const m=this.m;return clamp(Math.round(Math.log2(w*(m?Math.hypot(m[0],m[1],m[2]):1)/.008))+1,1,7);}
 small(w,f,k=1){const o=this.sz,q=this.wear;this.sz=this.wd(w);this.wear=k;f();this.sz=o;this.wear=q;return this;}
 get n(){return this.nv;}
 vert(p,n,mat,ao=1,wear=0){if(this.m){p=M.pt(this.m,p);n=V.norm(M.dir(this.m,n));}const Q=ENS.Q,k=this.nv%Q;if(!k){const b=new ArrayBuffer(Q*20);this.vb.push({f:new Float32Array(b),u:new Uint32Array(b)});}const{f,u}=this.vb[this.vb.length-1],o=k*5,t=x=>Math.round(clamp(x,-1,1)*511)&1023,b=x=>Math.round(clamp(x,0,1)*255);
  f[o]=p[0];f[o+1]=p[1];f[o+2]=p[2];u[o+3]=t(n[0])|t(n[1])<<10|t(n[2])<<20;u[o+4]=(mat|this.sz<<5|b(ao*this.ao)<<8|b(this.seed-Math.floor(this.seed))<<16|b(max(wear,this.wear))<<24)>>>0;return this.nv++;}
 tri(a,b,c){const Q=ENS.Q*3,k=this.ni%Q;if(!k)this.ib.push(new Uint32Array(Q));const d=this.ib[this.ib.length-1];d[k]=a;d[k+1]=b;d[k+2]=c;this.ni+=3;}
 // flat face through 3 or 4 points; it turns itself so that the front looks along n
 face(P,mat,n,ao=1,wear=0){const N=V.norm(V.cross(V.sub(P[1],P[0]),V.sub(P[P.length-1],P[0]))),f=!n||V.dot(N,n)>0,Q=f?N:V.mul(N,-1),k=P.map((p,i)=>this.vert(p,Q,mat,Array.isArray(ao)?ao[i]:ao,wear));for(let i=1;i<P.length-1;i++)f?this.tri(k[0],k[i],k[i+1]):this.tri(k[0],k[i+1],k[i]);return this;}
 at(m,f){const o=this.m;this.m=o?M.mul(o,m):m;f(this);this.m=o;return this;}
 // box with broken edges: c middle, h half sizes, e bevel
 box(mat,c,h,e=.02,edge=mat){const[w,w2]=h.map(x=>x*2).sort((a,b)=>a-b);/* a bar, not a plate */return w<.11&&w2<.2&&this.wear<.9?this.small(w,()=>this.box_(mat,c,h,e,edge),.992):this.box_(mat,c,h,e,edge);}
 box_(mat,c,h,e,edge){e=min(e,h[0]*.45,h[1]*.45,h[2]*.45);const s=[-1,1];
  for(let a=0;a<3;a++)for(const q of s){const b=(a+1)%3,d=(a+2)%3,P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>{const p=[...c];p[a]+=q*h[a];p[b]+=x*(h[b]-e);p[d]+=y*(h[d]-e);return p;}),n=[0,0,0];n[a]=q;this.face(P,mat,n);}
  const z0=this.sz;if(e>0&&this.wear<.9)this.sz=this.wd(e*1.41);if(e>0)for(let a=0;a<3;a++){const b=(a+1)%3,d=(a+2)%3;for(const x of s)for(const y of s){const p=(l,i,j)=>{const r=[...c];r[a]+=l*(h[a]-e);r[b]+=x*(h[b]-i);r[d]+=y*(h[d]-j);return r;},n=[0,0,0];n[b]=x;n[d]=y;this.face([p(-1,0,e),p(1,0,e),p(1,e,0),p(-1,e,0)],edge,n,1,.6);}}
  this.sz=z0;return this;}
 // bar from A to B, w across, d along "up"
 bar(mat,A,B,w,d,up=[0,1,0],e=.015,edge=mat){const l=V.len(V.sub(B,A)),z=V.mul(V.sub(B,A),1/l);if(abs(V.dot(z,up))>.97)up=abs(z[0])<.9?[1,0,0]:[0,0,1];const x=V.norm(V.cross(up,z)),y=V.cross(z,x);return this.at(M.basis(x,y,z,V.mix(A,B,.5)),s=>s.box(mat,[0,0,0],[w/2,d/2,l/2],e,edge));}
 // turned body about local z: P [[z,r,(mat)],...]; corners sharper than 35 degrees stay hard
 turn(mat,P,seg=32,c=[0,0,0],a0=0,a1=TAU,wear=0){const n=P.length,N=[];for(let j=0;j<n-1;j++){const dz=P[j+1][0]-P[j][0],dr=P[j+1][1]-P[j][1],l=Math.hypot(dz,dr)||1;N.push([-dr/l,dz/l]);}
  for(let j=0;j<n-1;j++){const m=P[j+1][2]??mat;if(P[j][1]<1e-6&&P[j+1][1]<1e-6)continue;const nn=k=>{const o=N[j],q=N[k];return q&&o[0]*q[0]+o[1]*q[1]>.82?[(o[0]+q[0])/2,(o[1]+q[1])/2]:o;},A=nn(j-1),B=nn(j+1),o=this.n;
   for(let s=0;s<=seg;s++){const t=a0+(a1-a0)*s/seg,cs=cos(t),sn=sin(t);for(const[p,q]of[[P[j],A],[P[j+1],B]]){const l=Math.hypot(q[0],q[1])||1;this.vert([c[0]+p[1]*cs,c[1]+p[1]*sn,c[2]+p[0]],[-q[1]*0+q[1]/l*cs,q[1]/l*sn,q[0]/l],m,1,wear);}}
   for(let s=0;s<seg;s++){const a=o+s*2;this.tri(a,a+2,a+1);this.tri(a+1,a+2,a+3);}}return this;}
 // the same about any axis
 lathe(mat,c,ax,P,seg=32,wear=0){const z=V.norm(ax),x=V.norm(V.cross(abs(z[1])>.9?[1,0,0]:[0,1,0],z));return this.at(M.basis(x,V.cross(z,x),z,c),s=>s.turn(mat,P,seg,[0,0,0],0,TAU,wear));}
 rod(mat,A,B,r,seg=16,e=.03){return r<.08&&this.wear<.9?this.small(r*2,()=>this.rod_(mat,A,B,r,seg,e),.992):this.rod_(mat,A,B,r,seg,e);}
 rod_(mat,A,B,r,seg,e){const l=V.len(V.sub(B,A));return this.lathe(mat,A,V.sub(B,A),[[0,0],[0,r-e],[e,r],[l-e,r],[l,r-e],[l,0]],seg);}
 ball(mat,c,r,seg=24,sq=1){const P=[];for(let i=0;i<=seg/2;i++){const t=PI*i/(seg/2);P.push([-cos(t)*r*sq,sin(t)*r]);}return this.lathe(mat,c,[0,1,0],P,seg);}
 tube(mat,pts,r,seg=12){const n=pts.length,o=this.n;let up=[.13,.95,.21];for(let k=0;k<n;k++){const t=V.norm(V.sub(pts[min(k+1,n-1)],pts[max(k-1,0)]));let x=V.norm(V.cross(up,t));const y=V.cross(t,x);up=y;for(let s=0;s<=seg;s++){const a=s/seg*TAU,d=V.add(V.mul(x,cos(a)),V.mul(y,sin(a)));this.vert(V.mad(pts[k],d,r),d,mat);}}
  for(let k=0;k<n-1;k++)for(let s=0;s<seg;s++){const a=o+k*(seg+1)+s;this.tri(a,a+1,a+seg+1);this.tri(a+1,a+seg+2,a+seg+1);}return this;}
 // pipe through corners with round bends, flanges with bolts at both ends of every straight run
 pipe(mat,C,r,o={}){const R=o.R||r*3,P=[C[0]],F=[];for(let i=1;i<C.length-1;i++){const a=V.norm(V.sub(C[i-1],C[i])),b=V.norm(V.sub(C[i+1],C[i]));const p=V.mad(C[i],a,R),q=V.mad(C[i],b,R);F.push([p,V.mul(a,-1)],[q,b]);for(let k=0;k<=8;k++){const t=k/8;P.push(V.add(V.add(V.mul(p,(1-t)**2),V.mul(C[i],2*t*(1-t))),V.mul(q,t*t)));}}P.push(C[C.length-1]);this.tube(mat,P,r,o.seg||14);
  for(const[p,d]of F)this.flange(o.fl??mat,p,d,r);const ev=o.every;if(ev)for(let i=0;i<C.length-1;i++){const l=V.len(V.sub(C[i+1],C[i])),d=V.norm(V.sub(C[i+1],C[i]));for(let x=ev/2;x<l;x+=ev)this.flange(o.fl??mat,V.mad(C[i],d,x),d,r);}return this;}
 flange(mat,p,d,r){const t=r*.16;this.lathe(mat,p,d,[[-t,r],[-t,r*1.38],[-t*.7,r*1.45],[-.012*r,r*1.45],[0,r*1.38],[.012*r,r*1.45],[t*.7,r*1.45],[t,r*1.38],[t,r]],22);return this.boltRing(3,V.mad(p,d,t),d,r*1.24,max(6,min(12,Math.round(r*9))),r*.075);}
 bolt(mat,p,d,r,h){return this.small(r*2,()=>this.bolt_(mat,p,d,r,h));}
 rivet(mat,p,d,r){return this.small(r*2,()=>this.rivet_(mat,p,d,r));}
 bolt_(mat,p,d,r,h=r*1.1){const z=V.norm(d),x=V.norm(V.cross(abs(z[1])>.9?[1,0,0]:[0,1,0],z));return this.at(M.basis(x,V.cross(z,x),z,p),s=>{const a=i=>i*PI/3+s.seed*7,q=(i,R,z)=>[cos(a(i))*R,sin(a(i))*R,z];for(let i=0;i<6;i++){const n=[cos(a(i+.5)),sin(a(i+.5)),0];s.face([q(i,r,0),q(i+1,r,0),q(i+1,r,h*.8),q(i,r,h*.8)],mat,n);s.face([q(i,r,h*.8),q(i+1,r,h*.8),q(i+1,r*.78,h),q(i,r*.78,h)],mat,V.add(n,[0,0,1]),1,.6);s.face([[0,0,h],q(i,r*.78,h),q(i+1,r*.78,h)],mat,[0,0,1]);}});}
 rivet_(mat,p,d,r){const z=V.norm(d),x=V.norm(V.cross(abs(z[1])>.9?[1,0,0]:[0,1,0],z));return this.at(M.basis(x,V.cross(z,x),z,p),s=>s.turn(mat,[[0,r],[r*.42,r*.80],[r*.66,0]],6));}
 boltRing(mat,p,d,R,n,r,rv){const z=V.norm(d),x=V.norm(V.cross(abs(z[1])>.9?[1,0,0]:[0,1,0],z)),y=V.cross(z,x);for(let i=0;i<n;i++){const t=(i+.5)/n*TAU;this[rv?'rivet':'bolt'](mat,V.add(p,V.add(V.mul(x,cos(t)*R),V.mul(y,sin(t)*R))),d,r);}return this;}
 rivets(mat,A,B,d,step,r){const l=V.len(V.sub(B,A)),n=max(1,Math.round(l/step));for(let i=0;i<n;i++)this.rivet(mat,V.mix(A,B,(i+.5)/n),d,r);return this;}
 // riveted I-beam from A to B: w flange, h height along up, t thickness
 beam(mat,A,B,w,h,up=[0,1,0],t=.06,o={}){const l=V.len(V.sub(B,A)),z=V.mul(V.sub(B,A),1/l);if(abs(V.dot(z,up))>.97)up=abs(z[0])<.9?[1,0,0]:[0,0,1];const x=V.norm(V.cross(up,z)),y=V.cross(z,x);
  return this.at(M.basis(x,y,z,A),s=>{for(const q of[-1,1])s.box(mat,[0,q*(h/2-t/2),l/2],[w/2,t/2,l/2],.012,o.edge??mat);s.box(mat,[0,0,l/2],[t*.4,h/2-t,l/2],0);const st=o.rib||h*1.6,n=max(1,Math.round(l/st));for(let i=0;i<=n;i++)for(const q of[-1,1])s.box(mat,[q*w*.23,0,clamp(i/n*l,t,l-t)],[w*.21,h/2-t,t*.35],0);
   if(o.rv)for(const q of[-1,1])for(const k of[-1,1]){s.rivets(mat,[k*w*.36,q*h/2,0],[k*w*.36,q*h/2,l],[0,q,0],o.rv,o.rr||.028);s.rivets(mat,[k*t*.4,q*(h/2-t*2.4),0],[k*t*.4,q*(h/2-t*2.4),l],[k,0,0],o.rv,o.rr||.028);}});}
 // lattice girder: two booms and crossed flats, seen through; w thickness, h height
 lattice(mat,A,B,w,h,up=[0,1,0],o={}){const l=V.len(V.sub(B,A)),z=V.mul(V.sub(B,A),1/l);if(abs(V.dot(z,up))>.97)up=abs(z[0])<.9?[1,0,0]:[0,0,1];const x=V.norm(V.cross(up,z)),y=V.cross(z,x),t=o.t||h*.075;
  return this.at(M.basis(x,y,z,A),s=>{for(const q of[-1,1])for(const k of[-1,1]){s.box(mat,[k*w*.5,q*(h/2-t/2),l/2],[w*.20,t/2,l/2],.012,o.edge??mat);s.box(mat,[k*w*.36,q*(h/2-t*1.5),l/2],[t*.22,t,l/2],0);}
   const n=max(2,Math.round(l/h/(o.k||1)));for(let i=0;i<n;i++){const a=l*i/n,b=l*(i+1)/n,q=h/2-t*.8;for(const k of[-1,1]){s.bar(mat,[k*w*.40,-q,a],[k*w*.40,q,b],t*.24,t*.95,[0,1,0],0);s.bar(mat,[k*w*.46,q,a],[k*w*.46,-q,b],t*.24,t*.95,[0,1,0],0);if(o.rv!==0){s.boltRing(mat,[k*w*.48,0,(a+b)/2],[k,0,0],t*.25,3,t*.13,1);for(const p of[-1,1])s.boltRing(mat,[k*w*.52,p*q,a],[k,0,0],t*.42,4,t*.13,1);}}
    s.box(mat,[0,q,a],[w*.45,t*.35,t*.5],0);s.box(mat,[0,-q,a],[w*.45,t*.35,t*.5],0);}});}
 rail(mat,P,o={}){const h=o.h||1.05;for(let i=0;i<P.length-1;i++){const A=P[i],B=P[i+1],l=V.len(V.sub(B,A)),n=max(1,Math.round(l/(o.step||1.6)));for(const y of[h,h*.55])this.bar(mat,V.add(A,[0,y,0]),V.add(B,[0,y,0]),y===h?.06:.035,y===h?.06:.035,[0,1,0],y===h?.015:0);for(let k=0;k<=n;k++){const p=V.mix(A,B,k/n);this.bar(mat,p,V.add(p,[0,h,0]),.045,.045,[1,0,0],0);if(k%2===0)this.ball(o.knob??mat,V.add(p,[0,h+.07,0]),.065,8);}}return this;}
 mesh(){const g=gl,Q=ENS.Q,vao=g.createVertexArray(),idx=this.ni;g.bindVertexArray(vao);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,this.nv*20,g.STATIC_DRAW);this.vb.forEach((b,k)=>{g.bufferSubData(g.ARRAY_BUFFER,k*Q*20,b.u,0,min(Q,this.nv-k*Q)*5);this.vb[k]=null;});
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,idx*4,g.STATIC_DRAW);this.ib.forEach((b,k)=>{g.bufferSubData(g.ELEMENT_ARRAY_BUFFER,k*Q*12,b,0,min(Q*3,idx-k*Q*3));this.ib[k]=null;});
  for(let l=0;l<3;l++)g.enableVertexAttribArray(l);g.vertexAttribPointer(0,3,g.FLOAT,false,20,0);g.vertexAttribPointer(1,4,g.INT_2_10_10_10_REV,true,20,12);g.vertexAttribPointer(2,4,g.UNSIGNED_BYTE,false,20,16);g.bindVertexArray(null);
  return{vao,idx,tris:idx/3,draw(){g.bindVertexArray(vao);g.drawElements(g.TRIANGLES,idx,g.UNSIGNED_INT,0);}};}
}
ENS.Q=1<<14;ENS.M={brass:0,gun:1,iron:2,steel:3,green:4,redgold:5,brick:6,stone:7,wood:8,lamp:9,window:10,oil:11,copper:12,gilt:13,plate:14,dial:15,slate:16,tile:17,bob:18,floor:19};

// ---- wheel q of the train (34a) as a body about local z, tooth 0 on +x
function engineWheel(q){let h=q.b/2;const S=new ENS(),K=ENS.M,m=q.m,z=q.z,R=q.r,b=q.b,rr=R-ENG.DE*m,rt=max(.32*m,R*.035),ri=rr-rt*1.5,c=min(.05*m+.01,.06),big=q.id==='great';
 const col={brass:[K.brass,big?K.brass:K.gun,K.gilt],green:[K.green,K.green,K.gilt],iron:[K.iron,K.iron,K.steel],steel:[K.steel,K.steel,K.steel],redgold:[K.redgold,K.redgold,K.gilt]}[q.mat],[B,W,L]=col,k0=q.k||0,TE=q.mat==='green'?K.brass:q.mat==='iron'?K.steel:B;S.seed=hash1(z*3.7+R);
 // teeth
 const T=[],nf=big?6:m>.4?5:4;for(let k=0;k<z;k++){const a=k*TAU/z,g=[];for(let i=0;i<=nf;i++){const t=i/nf,ro=mix(z/2-ENG.DE,z/2+ENG.AD-.10,t);g.push([ENG.half(z,ro)+(i===0?.25/z:0),ro*m]);}g.push([ENG.half(z,z/2+ENG.AD-.02)*.8,(z/2+ENG.AD)*m]);
  for(const[w,r]of g)T.push([a-w,r,k]);for(const[w,r]of g.slice().reverse())T.push([a+w,r,k]);}
 const cast=q.style==='bevel'&&q.k,apex=q.apex||0,sc=x=>apex?1-(x+Math.sign(apex)*h*0)/apex:1,n=T.length,lay=[[-h,c],[-h+c,0],[h-c,0],[h,c]];   // bevel wheel: everything shrinks towards the apex
 const zz=apex?(x=>x+Math.sign(apex)*h):(x=>x),Pt=(i,l)=>{const[t,r]=T[(i+n)%n],[x,e]=l,X=zz(x),s=apex?1-X/apex:1,rd=(r-(r>rr+.01?e:0))*s,f=r>rr+.01&&e?1-e/(m*1.2)*.5:1;const k=T[(i+n)%n][2]*TAU/z,tt=k+(t-k)*f;return[cos(tt)*rd,sin(tt)*rd,X];};
 for(let j=0;j<3;j++)for(let i=0;i<n;i++){const A=Pt(i,lay[j]),C=Pt(i+1,lay[j]),E=Pt(i+1,lay[j+1]),F=Pt(i,lay[j+1]),r0=T[i][1],r1=T[(i+1)%n][1],land=r0<rr+.01&&r1<rr+.01,tip=(r0+r1)/2>R+.7*m,o=V.add(A,E);let N=V.cross(V.sub(C,A),V.sub(F,A));if(V.dot(N,[o[0],o[1],0])<0&&(land||tip))N=V.mul(N,-1);
   if(!land&&!tip){const k=T[i][2]*TAU/z,mid=[-sin(k),cos(k),0],sd=V.dot(o,mid)>0?1:-1;if(V.dot(N,mid)*sd<0)N=V.mul(N,-1);}
   S.sz=S.wd(j===1?V.len(V.sub(C,A)):c*1.41);S.face([A,C,E,F],land?W:TE,N,land?.55:[r0,r1,r1,r0].map(r=>mix(.55,1,clamp((r-rr)/(1.6*m)))),land?0:j===1?(tip?.55:.9):.95);}S.sz=0;
 for(const[l,d]of[[lay[0],-1],[lay[3],1]])for(let i=0;i<n;i++){const A=Pt(i,l),C=Pt(i+1,l),X=A[2],s=apex?1-X/apex:1,q0=p=>{const t=Math.atan2(p[1],p[0]);return[cos(t)*ri*s*1.001,sin(t)*ri*s*1.001,X];};if(T[i][2]!==T[(i+1)%n][2]||1)S.face([A,C,q0(C),q0(A)],T[i][1]<rr+.01&&T[(i+1)%n][1]<rr+.01?(cast?TE:W):cast?TE:B,[0,0,d],1,.25);}
 const seg=big?192:R>9?120:R>4?84:56;
 if(q.style==='bevel'&&!cast){const H=(a,b)=>{const s=1-zz(a)/apex;return[zz(a),b*s];},sg=Math.sign(apex);const P=[H(-h,ri),H(-h,ri*.98),H(h,ri*.98),H(h,ri)];S.turn(B,sg>0?[[zz(-h),0],[zz(-h),ri*(1-zz(-h)/apex)],[zz(-h)-.001,ri*(1-zz(-h)/apex)]]:[[zz(-h),0],[zz(-h),ri*(1-zz(-h)/apex)]],seg);S.turn(B,[[zz(h),ri*(1-zz(h)/apex)],[zz(h),0]],seg);
  const lo=min(zz(-h),zz(h)),hi=max(zz(-h),zz(h)),rh=min(R*.45,2.6);S.turn(W,[[lo-1.1,0],[lo-1.1,rh-.1],[lo-1,rh],[hi+.5,rh],[hi+.6,rh-.1],[hi+.6,0]],40);for(const[x,d]of[[lo,-1],[hi,1]]){S.boltRing(K.steel,[0,0,x],[0,0,d],mix(rh,ri*.8,.35),12,min(.16,R*.03));S.turn(L,[[x,ri*.72],[x+d*.05,ri*.71],[x+d*.05,ri*.69],[x,ri*.68]].sort((a,b)=>d>0?0:0),seg);}return S;}
 // rim: band under the teeth, flange inwards on both faces with a gilt line
 const fl=rt*(big?1.25:1.5)+(cast?R*.05:0),ri2=ri-fl;
 if(cast){// a great bevel wheel seen from its broad side: bright band under the teeth, two raised rings, a green ring full of bolts, open arms sunk behind it (the teeth lie on a cone towards -z)
  const a=zz(-h),s=1-a/apex,ring=(m,x,y,t)=>S.turn(m,[[-.02,x],[t-.05,x],[t,x+.05],[t,y-.05],[t-.05,y],[-.02,y]].reverse(),seg),u=(ri-ri2);
  S.turn(TE,[[0,ri+.001],[0,ri-u*.34]].reverse(),seg);S.turn(B,[[0,ri-u*.34],[0,ri2+.06],[-.06,ri2],[-1.05,ri2],[a,ri*s-u*.6],[a,ri*s+.001]].reverse(),seg);
  ring(L,ri-u*.44,ri-u*.32,.13);ring(L,ri2+.05,ri2+u*.13,.10);S.boltRing(K.steel,[0,0,0],[0,0,1],ri-u*.66,k0*4,.17);S.boltRing(K.steel,[0,0,0],[0,0,1],ri-u*.16,z,.07);
  S.m=M.tr(0,0,-.62);h=.62;}
 const wt=h*.34;if(!cast)S.turn(B,[[h-c,ri+.001],[h-.01,ri],[h,ri-c],[h,ri2+c],[h-c,ri2],[wt,ri2],[wt,ri2],[-wt,ri2],[-h+c,ri2],[-h,ri2+c],[-h,ri-c],[-h+.01,ri]].reverse(),seg);
 if(!cast)for(const d of[-1,1]){const x=d*(h+.004),P=[[x,ri-fl*.18],[x+d*.02,ri-fl*.20],[x+d*.02,ri-fl*.30],[x,ri-fl*.32]];S.turn(L,d>0?P.reverse():P,seg);S.boltRing(K.steel,[0,0,d*h],[0,0,d],ri-fl*.62,big?z*2:Math.round(ri*TAU/max(.55,m*1.5)),big?.13:max(.03,m*.12));}
 const rb=big?5.2:min(R*.24,3.2),hb=h*1.45+.12;
 // hub: collar, cap, keyed ring of bolts
 S.turn(W,[[-hb,0],[-hb,rb*.62],[-hb+.06,rb*.66],[-h*1.05,rb*.70],[-h*.98,rb*.95],[-h*.94,rb],[h*.94,rb],[h*.98,rb*.95],[h*1.05,rb*.70],[hb-.06,rb*.66],[hb,rb*.62],[hb,0]],big?64:40);
 for(const d of[-1,1]){const P=[[d*hb,rb*.42],[d*(hb+.05),rb*.40],[d*(hb+.12+.05*rb),rb*.25],[d*(hb+.14+.07*rb),0]];S.turn(L,d>0?P:P.reverse(),32);S.boltRing(K.steel,[0,0,d*h*.98],[0,0,d],rb*.82,big?20:10,rb*.055);const G=[[d*h*.985,rb*.96],[d*(h*.985+.03),rb*.945],[d*(h*.985+.03),rb*.915],[d*h*.985,rb*.90]];S.turn(L,d>0?G:G.reverse(),48);}
 const k=q.k||0;
 if(big){// spokes as riveted lattice girders with gusset plates; a second ring with pierced circles inside the rim; a small ring half way in
  const r2=21.6,r3=9.6;for(const[r,t,w]of[[r2,.55,.62],[r3,.5,.62]]){S.turn(B,[[-h*w,r-t],[-h*w,r+t],[-h*w+.05,r+t+.05],[h*w-.05,r+t+.05],[h*w,r+t],[h*w,r-t],[h*w-.05,r-t-.05],[-h*w+.05,r-t-.05],[-h*w,r-t]],seg);for(const d of[-1,1]){S.boltRing(K.steel,[0,0,d*h*w],[0,0,d],r,r>15?144:64,.075,1);const P=[[d*h*w,r+t*.55],[d*(h*w+.02),r+t*.5],[d*(h*w+.02),r+t*.38],[d*h*w,r+t*.33]];S.turn(L,d>0?P:P.reverse(),seg);}}
  const N=64,rm=(ri2+r2+.6)/2,rc=(ri2-r2-.6)/2;for(let i=0;i<N;i++){const a=(i+.5)/N*TAU;S.turn(W,[[-.42,rc-.24],[-.42,rc-.02],[-.36,rc+.03],[.36,rc+.03],[.42,rc-.02],[.42,rc-.24],[.36,rc-.29],[-.36,rc-.29],[-.42,rc-.24]],28,[cos(a)*rm,sin(a)*rm,0]);S.turn(L,[[-.2,.30],[-.2,.34],[.2,.34],[.2,.30],[.24,.26],[.26,0]],12,[cos(i/N*TAU)*(ri2-.5),sin(i/N*TAU)*(ri2-.5),0]);S.turn(L,[[-.2,.24],[.2,.24],[.24,.2],[.26,0]],12,[cos(i/N*TAU)*(r2+1.0),sin(i/N*TAU)*(r2+1.0),0]);}
  for(let i=0;i<k;i++){const a=i/k*TAU+(q.arm||0),d=[cos(a),sin(a),0],s=[-sin(a),cos(a),0];
   for(const f of[-1,1]){S.lattice(B,V.add(V.mul(d,rb*.8),[0,0,f*h*.52]),V.add(V.mul(d,ri2+.3),[0,0,f*h*.52]),.34,2.3,s,{t:.21,k:.8,edge:L});}
   for(let r=6;r<ri2;r+=2.05)S.box(W,V.mul(d,r),[.05,.05,h*.5],0);
   for(const[r,w]of[[rb+.7,2.1],[r3,1.8],[r2,1.8],[ri2-.3,1.9]])for(const f of[-1,1])S.at(M.basis(d,s,[0,0,1],V.add(V.mul(d,r),[0,0,f*(h*.52+.25)])),S=>{S.box(W,[0,0,0],[.75,w,.045],.03,L);for(const x of[-.5,0,.5])for(const y of[-1,-.72,.72,1])S.rivet(K.steel,[x,y*w*.86,f*.045],[0,0,f],.075);});}
  // sector plates where the rim is joined
  for(let i=0;i<16;i++){const a=(i+.5)/16*TAU,d=[cos(a),sin(a),0],s=[-sin(a),cos(a),0];for(const f of[-1,1])S.at(M.basis(d,s,[0,0,1],V.add(V.mul(d,ri-fl*.5),[0,0,f*(h+.05)])),S=>{S.box(L,[0,0,0],[fl*.46,1.15,.05],.03);for(const x of[-.55,.55])for(const y of[-.85,-.3,.3,.85])S.bolt(K.steel,[x*fl*.55,y,f*.05],[0,0,f],.13);});}
  return S;}
 if(q.style==='pinion'||!k){S.turn(W,[[-wt,rb*.9],[-wt,ri2+.02]],seg);S.turn(W,[[wt,ri2+.02],[wt,rb*.9]],seg);for(const d of[-1,1])S.boltRing(K.steel,[0,0,d*wt],[0,0,d],(rb+ri2)/2,8,max(.04,R*.022));return S;}
 if(q.style==='holes'){// plate with round windows
  S.wear=0;const r0=rb*.92,r1=ri2+.02,rm=(r0+r1)/2,rh=min((r1-r0)*.36,rm*sin(PI/k)*.78),n1=40;for(let i=0;i<k;i++){const a=(i+.5)/k*TAU,cx=[cos(a)*rm,sin(a)*rm];const ed=t=>{// ray from the middle of the hole to the border of its sector
    let lo=rh*.9,hi=r1*2;for(let j=0;j<26;j++){const e=(lo+hi)/2,x=cx[0]+cos(t)*e,y=cx[1]+sin(t)*e,r=Math.hypot(x,y),g=abs(wrapA(Math.atan2(y,x)-a));r<r1&&r>r0&&g<PI/k?lo=e:hi=e;}return[cx[0]+cos(t)*lo,cx[1]+sin(t)*lo];};
   for(let j=0;j<n1;j++){const t0=j/n1*TAU,t1=(j+1)/n1*TAU,A=ed(t0),C=ed(t1),a0=[cx[0]+cos(t0)*rh,cx[1]+sin(t0)*rh],a1=[cx[0]+cos(t1)*rh,cx[1]+sin(t1)*rh];for(const d of[-1,1])S.face([[...A,d*wt],[...C,d*wt],[...a1,d*wt],[...a0,d*wt]],W,[0,0,d]);}
   S.turn(L,[[-wt-.05,rh+.02],[-wt-.05,rh+rh*.10],[-wt,rh*1.14],[-wt,rh*1.14]].reverse(),n1,[...cx,0]);S.turn(L,[[wt,rh*1.14],[wt+.05,rh*1.10],[wt+.05,rh+.02],[-wt-.05,rh]],n1,[...cx,0]);S.turn(L,[[wt+.05,rh+.02],[wt+.05,rh*.99],[-wt-.05,rh*.99],[-wt-.05,rh+.02]],n1,[...cx,0]);}
  return S;}
 // arms: a rib across a flat, tapering, straight or swung; at the rim they spread into a foot
 const cv=q.style==='curved'?.42:0,na=cv?10:5,gem=q.style==='gem';for(let i=0;i<k;i++){const a=i/k*TAU,P=[];for(let j=0;j<=na;j++){const t=j/na,r=mix(rb*.85,ri2+.05,t),g=a+cv*(t-.15)*(1-t*.35)*1.6;P.push([cos(g)*r,sin(g)*r,0]);}
  for(let j=0;j<na;j++){const w=t=>R*mix(.125,.080,t)+R*.07*Math.pow(t,9)+R*.05*Math.pow(1-t,7),w0=w(j/na),w1=w((j+1)/na),d=V.norm(V.sub(P[j+1],P[j])),d0=V.norm(V.sub(P[min(j+1,na)],P[max(j-1,0)])),d1=V.norm(V.sub(P[min(j+2,na)],P[j])),s0=[-d0[1],d0[0],0],s1=[-d1[1],d1[0],0],t=h*.30,e=.02*R*.3;
   for(const f of[-1,1]){const Zf=x=>[0,0,f*x];S.face([V.add(V.mad(P[j],s0,-w0/2),Zf(t)),V.add(V.mad(P[j],s0,w0/2),Zf(t)),V.add(V.mad(P[j+1],s1,w1/2),Zf(t)),V.add(V.mad(P[j+1],s1,-w1/2),Zf(t))],W,[0,0,f]);
    // raised rim along both borders of the arm
    for(const u of[-1,1]){const o0=V.mad(P[j],s0,u*w0*.42),o1=V.mad(P[j+1],s1,u*w1*.42);S.bar(L,V.add(o0,Zf(t+h*.10)),V.add(o1,Zf(t+h*.10)),h*.2,w0*.16,s0,h*.05);}
    S.bar(W,V.add(P[j],Zf(t+h*.18)),V.add(P[j+1],Zf(t+h*.18)),h*.36,w0*.20,s0,h*.05,W);}
   for(const u of[-1,1])S.face([V.add(V.mad(P[j],s0,u*w0/2),[0,0,-t]),V.add(V.mad(P[j],s0,u*w0/2),[0,0,t]),V.add(V.mad(P[j+1],s1,u*w1/2),[0,0,t]),V.add(V.mad(P[j+1],s1,u*w1/2),[0,0,-t])],W,V.mul(s0,u));}
  if(gem){const g=(i+.5)/k*TAU,rm=ri2-R*.115;S.turn(L,[[-h*.4,R*.075],[-h*.4,R*.105],[h*.4,R*.105],[h*.4,R*.075],[-h*.4,R*.075]],28,[cos(g)*rm,sin(g)*rm,0]);}}
 if(R>8){const r=mix(rb,ri2,.56),t=R*.018;S.turn(W,[[-h*.42,r-t],[-h*.42,r+t],[h*.42,r+t],[h*.42,r-t],[-h*.42,r-t]],seg);for(const d of[-1,1])S.boltRing(K.steel,[0,0,d*h*.42],[0,0,d],r,k*6,R*.008,1);}
 return S;}
const wrapA=x=>x-TAU*Math.round(x/TAU);
