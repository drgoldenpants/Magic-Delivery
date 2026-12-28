// ---------- the game: do_wave. In the hollow of the great breaker she drifts to the wall of water on her left and runs her fingers through it, as one does along a fence: a white line stands up behind the hand; a drop hits her nose; she shoots out of the mouth, the lip falls behind her and its spray carries her up ----------
// x: branch picture, also between two; C(x): pictures of the film gone by since the join. Everything goes by this one slower clock: water, rain, she. Her place and the hand are reckoned before the eye, the water in the axes of the storm (68g, 68gb): x to the right of the crest line, y up, z along it, metres.
// Everything grows from nothing after x = 0 and is gone at the end: the last picture is the film's own.
const GAMEWAVE=(()=>{const B=2420,N=150,END=88,J0=2799,F0=2436,/* clock of the flight and picture of the scene J at B */g5=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*t*(t*(t*6-15)+10);},hump=(a,b,c,d,x)=>g5(a,b,x)*(1-g5(c,d,x)),key=(K,x)=>spline(K,x);
 const S={B,N,END,g5,hump,T:{reach:[10,34],touch:[32,38],off:[74,80],home:[75,100],nose:54,out:80}};
 // ---- the clock: full pace at both ends
 const TAB=(()=>{const m=8,slow=x=>g5(1,24,x)*(1-g5(86,130,x)),n=(N-1)*m,I=[0];for(let i=0;i<n;i++)I.push(I[i]+slow((i+.5)/m)/m);const q=(N-1-END)/I[n];return I.map((v,i)=>i/m-q*v);})();
 const C=S.C=x=>{if(x<=0)return x;if(x>=N-1)return END+x-N+1;const i=x*8,k=Math.min(floor(i),TAB.length-2);return mix(TAB[k],TAB[k+1],i-k);},inv=S.inv=c=>{if(c<=0)return c;if(c>=END)return N-1+c-END;let a=0,b=TAB.length-1;while(b-a>1){const k=(a+b)>>1;TAB[k]<=c?a=k:b=k;}return(a+(c-TAB[a])/(TAB[b]-TAB[a]))/8;};
 GAME.add('do_wave',{B,N,join:B+END+1,v:n=>B+C(n)});
 const on=S.on=()=>{const n=GAME.at('do_wave');return n!=null&&n>0&&n<N-1&&!(JX&&JX.peek);};
 // ================= the wall of water, reckoned as VS_BARREL does it (68gb) =================
 let SEC=null;const sec=(u,k)=>{if(!SEC){const b=Uint8Array.from(atob(BREAKER.D),c=>c.charCodeAt(0)),h=new Uint16Array(b.buffer);SEC=Float32Array.from(h,v=>{const s=v>>15?-1:1,e=v>>10&31,m=v&1023;return e?s*2**(e-15)*(1+m/1024):s*2**-14*m/1024;});}
  const x=clamp(u/19)*255,y=clamp(k)*15,i=min(floor(x),254),j=min(floor(y),14),f=x-i,g=y-j,a=c=>{const p=(j*256+i)*4+c,q=p+1024;return mix(mix(SEC[p],SEC[p+4],f),mix(SEC[q],SEC[q+4],f),g);};return[a(0),a(1)];};
 const wide=g=>1+.22*sstep(2806,2766,g)+.12*sstep(2822,2840,g);
 // how far to the left the wall stands at the height h over its foot, at the place g of the crest, when she passes there
 const wall=S.wall=(g,h,f=1)=>{/* f 0: without the short bulges */const k=wide(g);const m=g*2.3,t=g/30,X=u=>.42*sin(m*.21+u*.9+t*1.1)+f*.20*sin(m*.63-u*1.7+t*2),Y=u=>.36*sin(m*.17-u*1.1-t*1.3)+f*.16*sin(m*.71+u*2.1);let a=12.9,b=15.4;for(let i=0;i<24;i++){const u=(a+b)/2;(sec(u,1)[1]+Y(u))*k>h?a=u:b=u;}return(sec(a,1)[0]+X(a))*k;};
 // ================= the eye: nearer to the wall =================
 const raw=n=>STORMSEA.raw(n),wayAt=n=>{const a=raw(n-1).pos,b=raw(n+1).pos,l=Math.hypot(b[0]-a[0],b[2]-a[2]);return[(b[0]-a[0])/l,(b[2]-a[2])/l,l/2];};
 const near=x=>g5(-2,36,x)*(1-g5(74,127,x)),HAND_H=5.0,AHEAD=2.5;
 S.shift=x=>{const w=near(x);if(w<=0)return[0,0];return[w*(wall(clamp(J0+C(x)+1.2,2799,2838),HAND_H,0)+1.66),w*.55];};
 const view0=STORMSEA.view;STORMSEA.view=function(n){const q=view0.call(this,n);if(!on())return q;const x=inv(n-J0),s=S.shift(x);if(!s[0]&&!s[1])return q;const d=wayAt(n);return{...q,pos:[q.pos[0]+d[1]*s[0],q.pos[1]+s[1],q.pos[2]-d[0]*s[0]]};};
 // from the axes of the storm to those of the eye and back
 const toEye=(q,d)=>{const m=q.m,z=-d[2];return[0,1,2].map(i=>m[4*i]*d[0]+m[4*i+1]*d[1]+m[4*i+2]*z);},toSea=(q,v)=>{const m=q.m,w=[0,1,2].map(i=>m[i]*v[0]+m[4+i]*v[1]+m[8+i]*v[2]);return[w[0],w[1],-w[2]];};
 // where the finger tips touch the wall, before the eye
 S.tip=x=>{const n=J0+C(x),q=STORMSEA.view(n),d=wayAt(n),h=HAND_H+.10*sin(x*.13)+.05*sin(x*.31+1),r=raw(n),W=wall(clamp(n+AHEAD/2.25,2799,2839),h),p=[r.pos[0]+d[0]*AHEAD+d[1]*W,h-STORMSEA.SEA,r.pos[2]+d[1]*AHEAD-d[0]*W];return toEye(q,V.sub(p,q.pos));};
 // ================= she =================
 let relAt=null;const QV=2438.5,QA=3.5;
 const sh=P=>{const O=RIG.pose({...P,handL:null,handR:null});return M.pt(O[1],V.add(RIGDATA.shL,[0,P.shrug||0,0]));},R3=m=>[...m.slice(0,12),0,0,0,1];
 const SH=[-.21,.50,-.16];   // her left shoulder over her broom, leaning as she does here
 // her place before the eye: the shoulder an arm's length off the wall, a little before the hand; then up with the spray
 const placeW=x=>g5(4,37,x)*(1-g5(72,122,x)),LIFT=x=>.46*hump(84,106,106,129,x),TURN=x=>.34*hump(8,40,98,125,x);// her nose a little to the right: so the cat before her is seen
 const put=(rel,x)=>{const w=placeW(x),y=LIFT(x),tn=TURN(x);if(w<=0&&y<=0&&tn<=0)return rel;const o=M.mul(R3(rel),M.ry(-tn));for(let i=12;i<15;i++)o[i]=rel[i];if(w>0){const t=S.tip(x),s=M.dir(o,SH),p=[t[0]+.50-s[0],t[1]+.13-s[1],t[2]-.16-s[2]];for(let i=0;i<3;i++)o[12+i]=mix(rel[12+i],p[i],w);}o[13]+=y;return o;};
 {const own=journeyRider;journeyRider=function(it){const go=JX&&!it.jx&&on();own(it);if(!go||!it.m||!it.cam)return;const x=inv(JNOW-J0),p=it.pcam||it.cam;it.m=M.mul(it.cam.w,put(M.mul(M.invRigid(it.cam.w),it.m),x));it.pm=M.mul(p.w,put(M.mul(M.invRigid(p.w),it.pm||it.m),inv(JNOW-J0-.5)));it.wave=x;relAt=M.mul(M.invRigid(it.cam.w),it.m);
  // the cloth of the flight was worked out for two hanging arms: here the arms would stick out of the sleeves. Each sleeve is a bell of cloth round its arm (WAVE.bell, 27zz)
  const w=hump(2,14,112,127,x),c=it.clothx||{hem:1,dress(){},hair(){},bow:o=>o,settle(){}};if(w>0)it.clothx={...c,settle:(D,P,O,ff)=>{if(c.settle)c.settle(D,P,O,ff);WAVE.bell(D,P,O,x,{w:[w,w],len:.90,air:[0,0,.55],rd:.075});}};};}
 // the wind in her skirt was worked out for the film's own pace: with the slow clock its gusts would hold up the back hem for a long while. A quiet stretch of the same wind blows instead
 {const own=DRESSWIND.far;DRESSWIND.far=function(D,v,o){const r=own.call(this,D,v,o);if(!on())return r;const x=inv(v-B),k=hump(0,11,112,138,x);if(k<=0)return r;const q=this.wq&&this.wq.length===o.length?this.wq:this.wq=new Float32Array(o.length);own.call(this,D,QV+QA*sin(x*.13),q);for(let i=0;i<o.length;i++)o[i]+=k*(q[i]-o[i]);return r;};}
 // the hand from the stick into the water and back; her head: to the hand, a drop on the nose, she shakes it off, looks ahead
 const armW=x=>g5(...S.T.reach,x)*(1-g5(...S.T.home,x)),shake=x=>0;
 S.act=(P,x,rel)=>{if(x<=0||x>=N-1)return P;const o={...P},w=armW(x),l=hump(10,32,50,66,x),k2=hump(52,64,74,90,x)/* then she looks at the cat */,l2=0,hit=0,hp=P.hpitch??P.lean*.62;
  o.side=(P.side||0)-.09*w;o.twist=(P.twist||0)*(1-.7*w)+.06*w;o.hyaw=(P.hyaw||0)-.62*l+.22*k2;o.hpitch=hp-.16*l-.24*k2;o.hroll=(P.hroll||0)*(1-.5*w)+.10*k2;
  if(w>.002&&rel){const i=M.invRigid(rel),d=v=>M.dir(i,v),t=M.pt(i,S.tip(x)),s=sh(o),far=V.sub(t,s),L=V.len(far),m=.60,tip=L>m?V.mad(s,far,m/L):t,j=.02*hump(24,30,72,78,x);
   const h=HAND.tips('L',V.add(tip,[0,j*sin(x*1.9),j*sin(x*1.3+1)]),d([-.80,.10+.06*sin(x*.7),.52]),d([-.42,-.62,-.66])),k=HAND.lift(o,'L',{...h,fist:0},w,[.10,.02,-.02]);if(k){if(!k.fist)k.fx={k:[8,10,6,5,11,13,7,1,15,17,9,-3,20,20,11,-7,-6,-6,3,5,0].map((v,q)=>v+1.6*sin(x*.8+q)*(q<16?1:0))};o.handL=k;o.poleL=V.norm(V.mix(P.poleL||[-.75,-.10,.55],[-.55,-.55,.60],w));}}return o;};
 {const own=RIDEFEEL.apply;RIDEFEEL.apply=function(it,...a){const f=it.feel;own.call(this,it,...a);if(f||!it.feel||it.wave==null||!on())return;const x=it.wave,x0=inv(C(x)-.5),P0=it.P0||it.P,q=it.pcam||it.cam;it.P=S.act(it.P,x,M.mul(M.invRigid(it.cam.w),it.m));it.P0=S.act(P0,x0,M.mul(M.invRigid(q.w),it.pm));if(it.P.handL&&!it.P0.handL)it.P0.handL={...it.P.handL,w:.003};if(it.P0.handL&&!it.P.handL)it.P0.handL=null;};}
 // ---- the cat: it looks round at the hand, a drop hits its nose, it starts back, shakes itself from head to back, drops fly off in a ring, and it looks ahead again
 S.shake=x=>sin((x-59)*TAU/5.2)*hump(57,61,66,75,x);
 CATACT.push((mv,f,it)=>{if(!on()||it.wave==null)return mv;const x=it.wave,l=hump(26,42,52,57,x),j=hump(52.5,54.5,56,61,x),q=S.shake(x),z=hump(56,60,67,76,x);if(l+j+z<=0)return mv;
  return{...mv,hy:mix(mv.hy,-.95,l)*(1-z)+.62*q,hp:mix(mv.hp,.12,l)+.30*j-.22*z,ex:mv.ex*(1-l-z*.9),ey:mv.ey*(1-l-z*.9),bl:clamp((mv.bl||0)*(1-l)+j+z),eR:mix(mv.eR,-.1,l)+.55*j+.35*z+.25*q,eL:mix(mv.eL,-.1,l)+.55*j+.35*z-.25*q,sq:(mv.sq||0)-.04*j,lx:mv.lx+.05*S.shake(x-1.2),lz:mv.lz+.05*j};});
 // ================= the water in the air =================
 // every drop is worked out from the picture alone: where it left (H), how it was thrown, how long it has flown
 const hs=(i,s)=>{const q=Math.sin(i*127.1+s*311.7+4.3)*43758.5453;return q-floor(q);};
 let HT=null;const hands=()=>{if(HT)return HT;HT=[];for(let i=0;i<=62*4;i++){const x=20+i/4,n=J0+C(x),q=STORMSEA.view(n),d=wayAt(n),t=S.tip(x);HT.push({p:V.add(q.pos,toSea(q,t)),d,c:C(x)});}return HT;};
 const from=x=>{const T_=hands(),i=clamp((x-20)*4,0,T_.length-1.001),k=floor(i),f=i-k,a=T_[k],b=T_[k+1];return{p:V.mix(a.p,b.p,f),d:a.d,c:mix(a.c,b.c,f)};};
 // kind 0 drops, 1 mist, 2 the white line that stays on the wall, 3 the burst out of the mouth: mist, 4: drops
 const KIND=[[0,3600],[1,420],[2,3600],[3,1500],[4,9000],[5,150]],LIST=(()=>{const L=[];for(const[k,n]of KIND)for(let i=0;i<n;i++)L.push([k,i,n]);return L;})(),FL=11;
 const strong=x=>hump(...S.T.touch,...S.T.off,x)*(.82+.18*sin(x*.55)*sin(x*.23+1));
 const at=(k,i,n,c)=>{// c: pictures of the film since the join. -> place, radius, cover, seed
  const r=s=>hs(i,s+k*17);
  if(k<3){const xb=32+48*(i+r(0))/n,h=from(xb),a=c-h.c;if(a<=0||r(1)>strong(xb))return null;const s=a/30,V_=h.d[2]*30,F=[h.d[0],0,h.d[1]],R=[h.d[1],0,-h.d[0]],p=h.p,g=(e,up,rt,jit)=>[0,1,2].map(q=>p[q]+F[q]*e+R[q]*rt+(q===1?up:0)+jit[q]);
   if(k===2){if(a>7||r(1)>.35+.65*hs(floor(xb*7),3)*(1.1+.5*sin(xb*2.3)))return null;const u=(r(2)+r(3)-1)*(.035+.075*a),up=8.5*s*(.8+.4*r(3));return[g(0,up+u,.05,[0,0,0]),.007+.022*r(4)**2*(1+.5*a),(.30+.6*r(5))*(1-sstep(3.5,7,a)),r(6)];}
   const carry=k===0?.45+.50*r(2)**.7:.35+.35*r(2),dr=k===0?1.2:5,sl=(1-exp(-dr*s))/dr,e=V_*carry*sl,up=(k===0?.6+5.2*r(3)**2.2:.6+1.8*r(3))*sl-(k===0?4.9*s*s:.6*s*s),rt=(k===0?.3+3.6*r(4)**1.8:.4+1.5*r(4))*sl;if(a>16)return null;
   return[g(e,up,rt,[0,1,2].map(q=>(r(7+q)-.5)*.07)),k===0?.0035+.013*r(5)**3:.05+.10*r(5)+.55*s*3,k===0?.9:.20*(1-sstep(4,14,a))*sstep(0,.6,a),r(6)];}
  if(k===5){const xb=58+13*r(0),c1=C(xb),a=c-c1,ct=S.cat?S.cat(xb):null;if(a<=0||a>9||!ct)return null;const s=a/30,an=TAU*r(1),v=1.6+2.6*r(2),dr=1.5,sl=(1-exp(-dr*s))/dr,V_=ct.d[2]*30,e=V_*s*(1-.16*s)+(r(4)-.3)*1.2*sl,z=v*sl*sin(an)-4.9*s*s,rt=v*sl*Math.cos(an);
   return[[0,1,2].map(q=>ct.p[q]+[ct.d[0],0,ct.d[1]][q]*e+[ct.d[1],0,-ct.d[0]][q]*rt+(q===1?z:0)+(r(5+q)-.5)*.05),.0035+.009*r(8)**2,.95,r(6)];}
  // the lip strikes behind her and the air shut in under it blows the spray out of the mouth after her, faster than she is; then the wind of her flight stops it, it sinks and she leaves it behind
  const c0=36.5+7*r(0),a=c-c0;if(a<=0||a>27)return null;const s=a/30,n0=J0+c0,q=raw(n0),d=wayAt(n0),F=[d[0],0,d[1]],R=[d[1],0,-d[0]],an=TAU*r(1),rad_=2.2+3.4*r(2),V0=d[2]*30*(1.38+.55*r(3)),dr=.8,sl=(1-exp(-dr*s))/dr,p0=[q.pos[0],-STORMSEA.SEA+4.2,q.pos[2]];
  const e=-5.5-3*r(4)+V0*sl,rt=rad_*Math.cos(an)*(1+1.1*s),up=rad_*.62*Math.sin(an)+(1.5+5.5*r(5))*sl-(k===3?3.6:4.9)*s*s;return[[0,1,2].map(z=>p0[z]+F[z]*e+R[z]*rt+(z===1?up:0)),k===3?.13+.30*r(6)**2+.80*s*(.5+.9*r(7)):.0025+.010*r(6)**4,k===3?sstep(0,3,a)*(1-sstep(7,27,a)):.9,r(8)];};
 // the cat's head in the axes of the storm
 const HEAD=[0,.36,-.42];const it_=xb=>{if(!relAt)return null;const n=J0+C(xb),q=STORMSEA.view(n),d=wayAt(n);return{p:V.add(q.pos,toSea(q,M.pt(relAt,HEAD))),d};};
 let ms=null;const draw=({n,q,look})=>{if(!on())return;const c=n-J0,x=inv(c);if(x<32||c>79)return;if(it_)S.cat=xb=>it_(xb);const o=STORMSEA.view(n-.24),D=[];hands();
  for(const[k,i,m]of LIST){const a=at(k,i,m,c);if(!a||a[2]<=.004)continue;const b=at(k,i,m,c-.24)||a;D.push(...a[0],a[1],...V.sub(b[0],V.sub(o.pos,q.pos)),a[2],k===0||k>3?0:k===2?2:k===3?3:1,a[3],k<3?1:0);}
  if(!D.length)return;const g=gl;if(!ms){ms={v:g.createVertexArray(),q:g.createBuffer(),b:g.createBuffer()};g.bindVertexArray(ms.v);g.bindBuffer(g.ARRAY_BUFFER,ms.q);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindBuffer(g.ARRAY_BUFFER,ms.b);[[1,4,0],[2,4,16],[3,3,32]].forEach(([l,z,w])=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,z,g.FLOAT,false,FL*4,w);g.vertexAttribDivisor(l,1);});g.bindVertexArray(null);}
  const inn=BARREL.in(n);g.enable(g.DEPTH_TEST);g.depthMask(false);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.disable(g.CULL_FACE);(S.p||=new Prog('gamewave',FS_GWAVE,VS_GWAVE)).use({uFl:q.m,uPos:q.pos,uF:q.F,uAsp:ASP,uNoi:cloudTile(),uFoam:look.uFoam,uAir:V.mix(look.uLo,[.42,.62,.60],inn*.7),uT:c/30,uPx:2/H});
  g.bindVertexArray(ms.v);g.bindBuffer(g.ARRAY_BUFFER,ms.b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(D),g.DYNAMIC_DRAW);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,D.length/FL);g.bindVertexArray(null);g.disable(g.BLEND);g.depthMask(true);};
 STORMSEA.THINGS.push(draw);
 return S;})();
const VS_GWAVE=`#version 300 es
precision highp float;layout(location=0)in vec2 aQ;layout(location=1)in vec4 aA;layout(location=2)in vec4 aB;layout(location=3)in vec3 aC;uniform mat4 uFl;uniform vec3 uPos;uniform float uF,uAsp,uPx;out vec2 vQ;flat out vec4 vA;out float vZ;
// a drop is drawn out along the way it takes while the shutter is open
vec3 E(vec3 p){vec3 d=p-uPos;return transpose(mat3(uFl))*vec3(d.xy,-d.z);}
void main(){vec3 a=E(aA.xyz),b=E(aB.xyz);float z=max(-a.z,.02),zb=max(-b.z,.05);vec2 s=vec2(uF/uAsp,uF),p=a.xy/z,q=b.xy/zb,w=p-q;float l=length(w),r=aA.w/z,m=max(r,uPx*.55/uF);if(aC.x>.5&&aC.x<1.5)l=0.;if(aC.x>2.5)l=l*2.+r*2.2;l=min(l,aC.x>2.5?.9:.35);vec2 t=l>1e-4?normalize(w):vec2(1.,0.),c=l>1e-4?p-t*l*.5:p;
 vec2 o=c+t*aQ.x*(m+l*.5)+vec2(-t.y,t.x)*aQ.y*m;vQ=aQ;vZ=z;vA=vec4(aB.w*min(1.,r*r/(m*m)*3.)*mix(1.,m/(m+l*.5),.72),aC.x,aC.y,r);gl_Position=a.z>-.12?vec4(2.,2.,2.,1.):vec4(o*s*z,z*1.00002-.6-.008*z-aC.z*1.1*min(1.,z*.4),z);}`;
const FS_GWAVE=`precision highp sampler3D;in vec2 vQ;flat in vec4 vA;in float vZ;uniform sampler3D uNoi;uniform vec3 uFoam,uAir;uniform float uT;layout(location=0)out vec4 o;
void main(){float r=length(vQ),a=vA.x*smoothstep(.15,.7,vZ);vec3 c=uFoam;if(vA.y>.5&&vA.y<1.5){float n=textureLod(uNoi,vec3(vQ*.16+vA.z*7.,vA.z*3.+uT*.5),0.).r,m=textureLod(uNoi,vec3(vQ*.42+vA.z*3.,vA.z*5.+uT*.9),0.).r;a*=smoothstep(0.,.75,1.-r+.9*(n-.5)+.45*(m-.5))*smoothstep(1.,.7,r)*smoothstep(.3,2.2,vZ);c=mix(uAir,uFoam,.45+.5*n);}else if(vA.y>2.5){// spray torn by the wind: it goes by coming apart, not by growing pale
  float n=textureLod(uNoi,vec3(vQ*vec2(.30,.12)+vA.z*7.,vA.z*3.+uT*.6),0.).r,m=textureLod(uNoi,vec3(vQ*vec2(.85,.24)+vA.z*3.,vA.z*5.+uT*1.1),0.).r,d=1.-r+1.1*(n-.5)+1.0*(m-.5),e=mix(1.0,-.10,vA.x);a=smoothstep(e,e+.80,d)*smoothstep(1.,.45,r)*.60*smoothstep(0.,.15,vA.x)*smoothstep(.5,2.6,vZ);c=mix(uAir*.8,uFoam*.92,clamp(.25+.8*n+.35*vQ.y,0.,1.));}
 else a*=smoothstep(1.,vA.y>1.5?.1:.35,r);if(a<.003)discard;o=vec4(c*a,a);}`;
