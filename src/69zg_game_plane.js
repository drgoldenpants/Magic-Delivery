// ---------- the game: do_plane, she knocks at a window of the great airliner (branch off film picture 3262) ----------
// x: branch picture. 0-38 she drifts in from beside the engine to the row of windows, while behind them the blinds are drawn, one here, one there; KN three knocks; from LIT on the blinds go up from her window outwards along the body
// (warm light, seats, nobody), 70-108 the cat looks in from her shoulder, 78-130 she slides out and falls back over the wing, 103-143 the airliner rocks its wings: left, right; its lamps swell; she waves; from 125 the portal ahead.
// Everything is laid out in the axes of the airliner (F: its course without the rocking; 1 unit = 2 m, nose -z, left side -x, wall of the body at x = -1.42): the eye E, she G, both blended from the film's own places with a weight that is nothing at picture 0.
// The film's clock runs on, softly slower (v): the clouds behind lose nothing of their way, and her hand in the cloud (SKIM) and the dive (DIVEH) of the film stay out.
{const ID='do_plane',B=3262,N=189,JOIN=3398,RATE=.56;
/*HOT*/GAME.plane=(()=>{
 const G0={},g5=glide5,hump=(a,b,c,d,x)=>g5(a,b,x)*(1-g5(c,d,x)),NM=V.norm,rot=m=>[...m.slice(0,12),0,0,0,1],r3=(a,b,w)=>w<=0?a:w>=1?b:unquat(slerp(quat(a),quat(b),w),[0,0,0]);
 // ---- the way back: from BACK on the film's own movement (its hand in the cloud, its dive) goes on beneath, from R0 to R1 it takes over; from R1 on everything is the film's, but the windows stay lit till the airliner is out of sight
 const BACK=112,R0=120,R1=162,ret=x=>1-g5(R0,R1,x);G0.BACK=BACK;G0.R1=R1;G0.ret=ret;
 // ---- the clock: film pictures gone by at branch picture n, and back
 const st=.25,TB=[0];for(let i=0;i<(N+4)/st;i++)TB.push(TB[i]+st*(1-(1-RATE)*g5(3,43,(i+.5)*st)*(1-g5(127.4545455,159.4545455,(i+.5)*st))));
 const gone=n=>{if(n<=0)return n;if(n>=R1)return n-N+JOIN-B;const q=min(n/st,TB.length-1.001),i=floor(q);return mix(TB[i],TB[i+1],q-i);},
  back=s=>{if(s<=0)return s;if(s>=R1-N+JOIN-B)return s+N-JOIN+B;let a=0,b=TB.length-1;if(s>=TB[b])return b*st;while(b-a>1){const c=a+b>>1;if(TB[c]<=s)a=c;else b=c;}return(a+(s-TB[a])/(TB[b]-TB[a]))*st;};
 const G=Object.assign(G0,{gone,u0:null,X:n=>back(G.u0(n)+3030-B)});
 // ---- when what happens
 const KN=[43,50,57],LIT=64,WZ=-7.867,WY=.09,WALL=-1.42;
 G.KN=KN;G.LIT=LIT;
 const wP=x=>g5(0,38,x)*ret(x),wE=x=>g5(0,42,x)*ret(x),out=x=>g5(78,115,x),fall=x=>g5(82,130,x),near=x=>g5(10,36,x)*(1-g5(74,102,x)),lit=x=>g5(LIT,LIT+22,x);
 // she (the middle of her stick) and the eye behind her
 const K=[-1.645,-.135,WZ+.035],Z=[-7.4,1.75,7.6];
 const her=x=>{const a=out(x),b=fall(x);return[mix(K[0],Z[0],a)+.006*sin(x*.13),mix(K[1],Z[1],g5(74,104,x))+.3*hump(82,99,104,128,x)+.007*sin(x*.17+1)*(1-near(x)*.6)+.05*sin(x*.05)*b,mix(K[2],Z[2],b)];},
  off=x=>{const b=g5(84,128,x);return V.mix([-.115,.30,.72],[.10,.40,1.16],b);},eye=x=>V.add(her(x),off(x)),
  // how the eye looks: right of the course, up, lean (degrees)
  look=x=>{const b=g5(80,127,x);return[mix(15,6,b),mix(-11,-9,b),0];},
  // how she lies: right, nose up, lean to the right (degrees)
  lie=x=>{const s=x=>her(x),v=V.sub(s(x+1.5),s(x-1.5));return[9+8*near(x)-9*out(x)+40*v[0]/3,mix(5,8,out(x))+30*v[1]/3,-1.5*near(x)+120*v[0]/3+9*hump(2,16,22,38,x)];};
 // ---- the airliner rocks: + left wing down
 const rock=x=>{const q=(x-103)/40;return q<=0||q>=1?0:8.5*Math.sin(TAU*q)*g5(0,.16,q)*(1-g5(.84,1,q));};
 G.rock=rock;G.herAt=her;G.lieDir=x=>{const l=lie(x);return M.dir(M.mul(M.ry(-rad(l[0])),M.rx(rad(l[1]))),[0,0,-1]);};
 const yaw0=n=>{const w=HIGH.way(HSPD.k(n),HSPD.dp);return Math.atan2(w[0],-w[1]);};
 // the axes F at the clock n seen from the eye (in the middle), and the airliner itself
 const frame=n=>{const x=G.X(n),b=PWAY.at(n);if(x<=0||x>=R1)return{x,m:b,b,A:rot(b),e:null};const w=wP(x),A=r3(rot(b),M.mul(M.ry(-yaw0(n)),M.rx(rad(1.2))),w),e=V.mix(M.pt(M.invRigid(b),[0,0,0]),eye(x),wE(x)),t=M.dir(A,e);return{x,b,A,e,m:[...A.slice(0,12),-t[0],-t[1],-t[2],1]};};
 const plane=n=>{const f=frame(n),r=rock(f.x);return r?M.mul(f.m,M.rz(rad(r))):f.m;};
 G.frame=frame;G.at=plane;
 G.cam=(r,n)=>{const x=G.X(n);if(x<=0||x>=R1)return r;const l=look(x),w=r3(rot(r.w),M.mul(M.ry(-yaw0(n)-rad(l[0])),M.mul(M.rx(rad(l[1])),M.rz(-rad(l[2])))),wP(x));return Object.assign({},r,G.plain(w,r.F));};
 G.plain=(w,F,a=.02,b=400)=>{const k=[CAMX,CAMO,SWING];CAMX=CAMO=SWING=null;const r=mkCam([...w.slice(0,12),0,0,0,1],[0,0,0],F,a,b);[CAMX,CAMO,SWING]=k;return r;};
 // ---- she: place m from the film's own. fc: the film's eye
 const place=(m,cam,fc,n)=>{const f=frame(n),x=f.x;if(x<=0||x>=R1)return m;const ib=M.invRigid(f.b),W0=M.mul(rot(fc.w),M.mul(M.invRigid(cam.w),m)),gb=M.pt(ib,V.mul([W0[12],W0[13],W0[14]],.5)),Rb=M.mul(rot(ib),rot(W0)),l=lie(x),w=wP(x),
   R=M.mul(f.A,r3(Rb,M.mul(M.ry(-rad(l[0])),M.mul(M.rx(rad(l[1])),M.rz(-rad(l[2])))),w)),t=V.mul(M.dir(f.A,V.sub(V.mix(gb,her(x),w),f.e)),2);return[...R.slice(0,12),...t,1];};
 // a point of the airliner in her own space (metres)
 const toHer=(m,f,p)=>M.pt(M.invRigid(m),V.mul(M.pt(f.m,p),2)),dirHer=(m,f,d)=>NM(M.dir(M.invRigid(m),M.dir(f.A,d)));
 // ---- fingers: closed round the stick, a fist for knocking, open for waving
 const FIST=[60,92,48,0,64,94,48,0,68,94,48,0,72,94,48,0,34,14,30,42,12],GRIP=[48,70,40,0,52,72,42,0,56,74,42,0,60,76,42,0,34,20,24,34,8],OPEN=[4,5,4,5,5,6,4,1,8,8,5,-3,13,11,6,-7,4,-4,4,6,0];
 // how far the knuckles stand off the glass (metres) at picture x: the hand swings back between the knocks, comes fast and springs off
 const gap=x=>{const a=KN[0],z=KN.at(-1);if(x<=a){const u=clamp((a-x)/8,0,1);return .115*Math.sin(PI*Math.min(1,u*.62)**.85);}if(x>=z)return .10*g5(z,z+10,x)+.012*sin(PI*clamp((x-z)/4,0,1));for(let i=1;i<KN.length;i++)if(x<=KN[i]){const u=(x-KN[i-1])/(KN[i]-KN[i-1]);return .115*Math.sin(PI*Math.pow(u,1.12));}return 0;};
 const slerpD=(a,b,t)=>{const c=clamp(V.dot(a,b),-1,1),g=Math.acos(c);if(g<1e-3)return b;const s=Math.sin(g);return NM(V.add(V.mul(a,Math.sin((1-t)*g)/s),V.mul(b,Math.sin(t*g)/s)));};
 // the right arm from the stick to a hand T {p wrist, a, b, pole}: shoulder, elbow, hand turn one after the other. w: three shares
 const arm=(P,T,w,k)=>{const J=RIGDATA,q=J.haR,O=RIG.pose({...P,handR:null}),Q=RIG.pose({...P,handR:T,poleR:T.pole}),S=M.pt(O[1],V.add(J.shR,[0,P.shrug||0,0])),pt=O=>[M.pt(O[7],J.elR),M.pt(O[11],J.wrR)],[E0,W0]=pt(O),[E1,W1]=pt(Q),l=(a,b)=>V.len(V.sub(b,a)),
   e=slerpD(NM(V.sub(E0,S)),NM(V.sub(E1,S)),w[0]),a=slerpD(NM(V.sub(W0,E0)),NM(V.sub(W1,E1)),w[1]),h=slerpD(NM(M.dir(O[11],[q[0],q[1],q[2]])),T.a,w[2]),b=NM(V.mix(NM(M.dir(O[11],[q[4],q[5],q[6]])),T.b,w[2])),p=V.add(V.add(S,V.mul(e,mix(l(S,E0),l(S,E1),w[0]))),V.mul(a,mix(l(E0,W0),l(E1,W1),w[1])));
  return{...P,handR:{p,a:h,b:NM(V.mad(b,h,-V.dot(b,h))),w:1,fist:w[2]<.06?1:0,fx:{k}},poleR:e};};
 const mixK=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));Object.assign(G,{arm,mixK,GRIP,OPEN});   // for 69zm_game_moon.js too
 // what she looks at (axes F): her window, then along the row as the light runs, the airliner before her, at last the way ahead
 const aim=x=>{const p=V.mix([WALL,.10,WZ],[WALL,.3,WZ-1.2],g5(LIT+2,LIT+16,x)),q=V.mix(p,[-2,.9,-3],g5(94,118,x));return q;};
 G.aim=aim;
 // and the cat: into the glass right beside it
 const aimC=x=>{const h=her(x);return V.mix([WALL+.1,WY-.02,mix(WZ,h[2]-.10,G.hop(x).k[2])],aim(x),g5(86,102,x));};
 const pose=(P0,m,f,n)=>{const x=f.x,w=g5(0,26,x),k=near(x),P={...P0},L=(q,v)=>{P[q]=mix(P0[q]??RIG.DEF[q]??0,v,w);};
  const wv=hump(107,120,136,149,x),up=hump(96,114,150,174,x);
  L('lean',mix(.98,.70,k)-.10*wv+.012*sin(x*.09));L('side',.13*k-.03*wv);L('twist',.06*k-.05*wv);L('shrug',.012*k+.008*wv);L('hroll',.05*k+.05*wv-.14*G.hop(x).k[2]);
  const T=toHer(m,f,aim(x)),a=1-g5(134,154,x),h=lookAt({...P,hyaw:0,hpitch:P.lean*.62},T,.94*a,1.15);P.hyaw=mix(P0.hyaw,h.hyaw,w);P.hpitch=mix(P0.hpitch??P0.lean*.62,h.hpitch+.10*up,w);
  // knocking
  const c=k2=>g5(20+k2,37+k2,x)*(1-g5(59+k2,77+k2,x)),wk=[c(0),c(1),c(2)];let R=P;
  if(wk[0]>0){const g=gap(x),pt=toHer(m,f,[WALL-.004-g*.5,WY+.012+g*.10,WZ+.012+g*.12]),nn=dirHer(m,f,[1,0,0]),u=dirHer(m,f,[0,1,0]),fw=dirHer(m,f,[0,0,-1]),cock=g*3.2;
   const A=NM(V.add(V.mul(nn,.80-cock*.3),V.add(V.mul(u,.16+cock),V.mul(fw,.52)))),b0=V.add(V.mul(u,-.86),V.add(V.mul(nn,.30),V.mul(fw,-.10))),Bv=NM(V.mad(b0,A,-V.dot(b0,A))),C=V.cross(A,Bv),kn=[.086,.013,.012];
   const p=V.sub(pt,V.add(V.mul(A,kn[0]),V.add(V.mul(Bv,kn[1]),V.mul(C,kn[2]))));
   R=arm(P,{p,a:A,b:Bv,w:1,pole:[.62,-.72,.30]},wk,mixK(GRIP,FIST,g5(.1,.7,wk[2])));}
  // waving: at the airliner, back of the hand to the eye
  if(x>105){const d=NM(V.sub(T,[.3,.6,-.2])),t=(x-119)/16*TAU,s=sin(t)*g5(111,121,x)*(1-g5(134,144,x)),s2=sin(t-.8)*g5(112,122,x)*(1-g5(135,146,x)),A=NM([.16+.46*s2,1,-.12]);
   const c=k2=>g5(105+k2,119+k2,x);R=arm(P,{p:[.36+.060*s,.645-.012*s*s,-.18],a:A,b:NM(V.mad([d[0],.05,d[2]],A,-V.dot([d[0],.05,d[2]],A))),w:1,pole:[.9,-.35,.20]},[c(0),c(1.5),c(3)],mixK(GRIP,OPEN,g5(.1,.7,c(3))));}
  return R;};
 // from her own pose A to the one the film gives her, F (its hand in the cloud): the body by v, the arm from where the wave has left it straight down into the cloud, shoulder, elbow and hand one after the other
 const over=(A,F,x)=>{const v=g5(138,160,x),c=k=>g5(136+k,157+k,x),w=[c(0),c(1.5),c(3)],o={...F};if(v<=0&&w[0]<=0)return A;for(const k in A){if(k==='handR'||k==='poleR')continue;const a=A[k],f=F[k]??RIG.DEF[k];if(typeof a==='number')o[k]=typeof f==='number'?mix(a,f,v):a;else if(Array.isArray(a)&&Array.isArray(f)&&a.length===f.length&&typeof a[0]==='number')o[k]=mixK(a,f,v);}
  if(!F.handR)return{...o,handR:A.handR,poleR:A.poleR};
  const J=RIGDATA,q=J.haR,O=RIG.pose({...o,handR:A.handR,poleR:A.poleR}),PL=F.poleR||[.75,.205,-.3263],Q=RIG.pose({...o,handR:F.handR,poleR:PL}),S=M.pt(O[1],V.add(J.shR,[0,o.shrug||0,0])),pt=O=>[M.pt(O[7],J.elR),M.pt(O[11],J.wrR)],[E0,W0]=pt(O),[E1,W1]=pt(Q),l=(a,b)=>V.len(V.sub(b,a)),dr=(O,i)=>NM(M.dir(O[11],[q[i],q[i+1],q[i+2]])),e=slerpD(NM(V.sub(E0,S)),NM(V.sub(E1,S)),w[0]),a=slerpD(NM(V.sub(W0,E0)),NM(V.sub(W1,E1)),w[1]),h=slerpD(dr(O,0),NM(F.handR.a),w[2]),b=slerpD(dr(O,4),NM(F.handR.b),w[2]),p=V.add(V.add(S,V.mul(e,mix(l(S,E0),l(S,E1),w[0]))),V.mul(a,mix(l(E0,W0),l(E1,W1),w[1])));
  const H={p,a:h,b:NM(V.mad(b,h,-V.dot(b,h))),w:1,fist:0};if(w[2]>.5)H.skim=F.handR.skim;else H.fx=A.handR?.fx||{k:OPEN};return{...o,handR:H,poleR:V.mix(e,PL,g5(146,160,x))};};
 // it: as the film has made it, everything of the flight already in it
 G.her=(it,n,fcam)=>{const x=G.X(n);if(x<=0||x>=R1||it.gpl)return it;RIDEFEEL.apply(it);if(!it.eyeb){it.eyeb=1;if(EYEBACK.v!=null)for(const[k,c]of[['m',it.cam],['pm',it.pcam||it.cam]])if(it[k])it[k]=EYEBACK.put(it[k],c);}
  let F=null;if(x>BACK){F={...it,skimp:1};G.film(F,n);}const n0=n-.36,c0=it.pcam||it.cam;it.m=place(it.m,it.cam,fcam(0,n),n);it.pm=place(it.pm||it.m,c0,fcam(1,n0),n0);if(it.mr)it.mr=it.m;const P0=it.P0||it.P;it.P=pose(it.P,it.m,frame(n),n);it.P0=pose(P0,it.pm,frame(n0),n0);if(F){it.P=over(it.P,F.P,x);it.P0=over(it.P0,F.P0||F.P,G.X(n0));}
  it.gpl={x,T:toHer(it.m,frame(n),aimC(x)),k:g5(0,24,x)*(1-g5(136,154,x)),l:near(x)};return it;};
 // the cat hops up behind her right shoulder to look in, and back to the stick before she waves: where between the two it is (side, height, along), and the bow
 G.hop=x=>{const[a,b,c,d]=[70,81,97,108],u=clamp((x-a)/(b-a),0,1)*(1-clamp((x-c)/(d-c),0,1)),e=(p,q)=>g5(p,q,u);return{w:u,k:[e(0,.6),e(0,.9),e(.2,1)],bow:.13*sin(PI*u)};};
 G.cat=(s,O,x)=>{const h=G.hop(x);if(h.w<=0)return s;const q=V.add(M.pt(O[1],V.add(RIGDATA.shR,[.028,.008,.06])),V.mul(s.Y,RCAT.foot*s.k)),d=[0,1,2].map(i=>(q[i]-s.o[i])*h.k[i]+s.Y[i]*h.bow);return{...CATR.move(s,[1,0,0,0,0,1,0,0,0,0,1,0,...d,1]),paw:null,tl:s.tl.map(([a,b])=>[mix(a,1.1,h.k[0]),mix(b,.2,h.k[0])])};};
 G.sleeve=n=>{const x=G.X(n);return max(hump(20,37,62,84,x),g5(105,119,x)*(1-g5(140,160,x)));};
 // ---- light: out of the windows on to her
 G.light=(L,n)=>{const x=G.X(n),k=lit(x)*mix(1,.30,g5(88,120,x))*(1-g5(122,158,x));if(k<=0)return L;const d=NM(M.dir(frame(n).A,[1,.05,-.35]));return{...L,uL2:NM(V.mix(L.uL2,d,g5(0,.5,k))),uL2C:V.add(V.mul(L.uL2C,1-.5*k),V.mul([7.2,3.1,.7],k))};};
 // ---- the picture of it: as PWAY.draw, but at its place here, without the cloud and the vapour of the turn
 const FSG=`in vec2 q;uniform vec3 uK;uniform float uG;layout(location=0)out vec4 oC;layout(location=1)out vec4 oV;void main(){float r=dot(q,q);if(r>=1.)discard;float a=uG>0.?(1.-r)*(1.-r):exp(-r*26.)*2.6+pow(1.-sqrt(r),3.)*.42;oC=vec4(uK*a,0.);oV=vec4(0.);}`,
  VSG=`#version 300 es
layout(location=0)in vec2 aQ;uniform mat4 uVP;uniform vec3 uC,uA,uB;out vec2 q;void main(){q=aQ;gl_Position=uVP*vec4(uC+uA*aQ.x+uB*aQ.y,1.);}`;
 const gl_=()=>G.gl||={p:new Prog('gpglow',FSG,VSG),q:new Mesh([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1],[2])};
 // the warm light on the cloud below, on what the cloud shows there
 const glow=(vp,fr,k)=>{const g=gl,D=gl_();k*=1-g5(118,146,fr.x);if(k>0){g.enable(g.BLEND);g.blendFunc(g.DST_COLOR,g.ONE);const o=M.pt(fr.m,[-9,0,-5]);D.p.use({uVP:vp,uC:[o[0],-19.5,o[2]],uA:V.mul(M.dir(fr.A,[1,0,0]),19),uB:V.mul(M.dir(fr.A,[0,0,1]),30),uK:V.mul([.85,.32,-.06],k),uG:1});D.q.draw();g.disable(g.BLEND);}};
 const lamps=(c,m,x,fl)=>{const g=gl,D=gl_();
  // its lamps answer: a slow swell, three times, on wing tips, back and tail
  const b=hump(99,104,124,130,x)*Math.pow(.5+.5*Math.cos(TAU*(x-108)/14),2);if(b>.002){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.disable(g.DEPTH_TEST);const X_=V.norm([c.w[0],c.w[1],c.w[2]]),Y_=V.norm([c.w[4],c.w[5],c.w[6]]);
   for(const[P_,C,r]of[[[-15.5,1.7+fl,7.4],[2.6,.35,.18],1.5],[[15.5,1.7+fl,7.4],[.25,2.3,.7],1.5],[[0,2.0,-2.2],[1.7,.3,.13],.9],[[0,7.2,15],[2,1.8,1.5],1.3]]){const o=M.pt(m,P_),R=max(r,.045*V.len(o));D.p.use({uVP:c.vp,uC:V.mul(o,.985),uA:V.mul(X_,R),uB:V.mul(Y_,R),uK:V.mul(C,b*.8),uG:0});D.q.draw();}}g.disable(g.BLEND);};
 // how its wings, ailerons and fans stand while it lies still beside her and rocks
 const lr=x=>-.10*(rock(x)-rock(x-4)),al=x=>{const r=(rock(x+5)-rock(x+1))*.075;return[clamp(r,-.2,.2),clamp(-r,-.2,.2)];},
  opts=(n,x)=>{const t=G.u0(n),fx=PWAY.flex(min(t,250));return{flex:[fx[0],fx[1]+lr(x)],flq:[fx[0],fx[1]+lr(x-.4)],fan:[PWAY.sim(t)[5],PWAY.sim(G.u0(n-.36))[5]],ail:[...al(x),...al(x-.4)],wet:.12,bank:0,thr:0,vap:0,go:[0,1]};};
 // from BACK on PWAY.draw of the film draws it; here it gets my place, and thrust, vapour and lean of the film come in softly
 G.swap=(n,U,m,o,draw)=>{const x=G.X(n),a=opts(n,x),r=g5(BACK,140,x),k=1-ret(x),m1=plane(n),q=plane(n-.36),e={...o};for(const i in a)e[i]=typeof a[i]==='number'?mix(a[i],o[i],r):mixK(a[i],o[i],r);e.q=q;
  const T=r3(rot(m1),rot(o.tm),k);e.tm=[...T.slice(0,12),...V.mix([m1[12],m1[13],m1[14]],[o.tm[12],o.tm[13],o.tm[14]],k),1];
  if(o.vm){const s2=(v,a)=>{const e=[0,1,3].map(i=>v[i]*a[12]+v[4+i]*a[13]+v[8+i]*a[14]+v[12+i]);return[e[0]/e[2],e[1]/e[2]];},A=s2(U.uVP,m1),B=s2(U.uPVP,q);e.vm=[(A[0]-B[0])/2,(A[1]-B[1])/2,o.vm[2]*k];}
  glow(U.uVP,frame(n),lit(x));draw(n,U,m1,e);lamps(o.cam,m1,x,a.flex[0]);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.DEPTH_TEST);};
 G.uni=n=>{const f=frame(n),x=f.x,k=near(x);if(x<=0)return{uGW:[0,0,0,0],uGS:[0,0,0,0],uGT:[0,0,0,0]};const h=her(x),g=gap(x);return{uGW:[x,Math.floor(WZ/.2667),LIT,0],uGS:[WALL,h[1]+.12,h[2]+.02,.34*k],uGT:[WALL,WY+.03,WZ+.02,.55*k*Math.exp(-g*g/.004)*g5(26,38,x)]};};
 G.draw=(n,cam,pc,L,t_)=>{const t=G.u0(n),x=G.X(n),S=SCENES.S,H_=HIGH,g=gl,n0=n-.36,hc=H_.cam(cam,n),hp=H_.cam(pc,n0),c=G.plain(hc.w,hc.F,.10,60000),p=G.plain(hp.w,hp.F,.10,60000),m=plane(n),q=plane(n0),U={...camU(c,p,t_),...L,uSun:azel(0,mix(16.2,8,H_.evening(n))),...G.uni(n)};
  const fg=PWAY.fg||=new RT(W>>1,H>>1,1,{});if(fg.w!==W>>1||fg.h!==H>>1)fg.alloc(W>>1,H>>1);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.disable(g.CULL_FACE);fg.bind([0,0,0,0]);fsq(PWAY.pf||=new Prog('pwnear',FS_PWNEAR),{uL:H_.rD.tex[0],uZ:H_.rC.tex[1],uSc:13});S.rt.bind();
  const fr=frame(n),k=lit(x);
  glow(c.vp,fr,k);
  const fx=PWAY.flex(min(t,250));PLANE.draw(n,U,m,{...opts(n,x),q,tm:m,cam:c,fg:fg.tex[0]});
  lamps(c,m,x,fx[0]);
  g.disable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.enable(g.DEPTH_TEST);g.depthMask(true);};
 return G;})();/*END*/
GAME.add(ID,{B,N,join:JOIN,v:n=>B+GAME.plane.gone(n)});
// Some tables are laid down for the whole flight by the first picture that asks (how the way draws at her, the springs of the straw). Asked inside a branch that changes the way they would keep it for good, and skirt and straw would hang
// otherwise in every browser that began elsewhere: so the film's own pictures come first, once
{const own=drawBranch,done={};drawBranch=function(id,n,opt){const b=GAME.BR[id];if((id===ID||id==='do_moon')&&!done[id]){done[id]=1;for(const v of[b.B,(b.B+b.join)>>1,b.join-1])drawFlight(v);}return own(id,n,opt);};}
// ---- the hooks into the film's code: all of them do nothing outside this branch and at its picture 0
const on=()=>JOURNEY&&JNOW!=null&&GAME.at(ID)>0&&GAME.at(ID)<G().R1,G=()=>GAME.plane,late=()=>GAME.at(ID)>G().BACK;   // late: the film goes on beneath
{GAME.plane.u0=PWAY.u;const u0=PWAY.u;PWAY.u=n=>{const t=u0(n);return on()&&t>232?mix(232+10*(1-Math.exp(-(t-232)/10)),t,glide5(G().BACK,150,G().X(n))):t;};}
{const own=PWAY.draw;PWAY.draw=function(n,...a){return on()&&!late()?G().draw(n,...a):own.call(this,n,...a);};
 const cl=PWAY.cloud;PWAY.cloud=function(n,t,U,m,q,fl,fg){return on()?cl.call(this,n,this.u(n),U,G().at(n),G().at(n-.36),fl,fg):cl.call(this,n,t,U,m,q,fl,fg);};}
{const own=PWAY.sheet;PWAY.sheet=function(n){const s=own.call(this,n);if(!on())return s;const m=G().at(n),l=Math.hypot(m[0],m[2]),bk=11,SC=13;return{...s,uPl:[(m[12]+bk*m[8])/SC,(m[14]+bk*m[10])/SC,m[2]/l,m[0]/l]};};}
let film=null,eyes=null,quiet=0;{const own=HIGH.cam;film=(c,n)=>own.call(HIGH,c,n);HIGH.cam=function(c,n){const r=own.call(this,c,n);return on()?G().cam(r,n):r;};}
{const own=HIGH.sink;HIGH.sink=function(n,...a){if(!on())return own.call(this,n,...a);quiet=1;const s=own.call(this,min(n,4126),...a);quiet=0;return late()?mix(s,own.call(this,n,...a),glide5(G().BACK,152,G().X(n))):s;};}
{const own=HIGH.light;HIGH.light=function(n,...a){const L=own.call(this,n,...a);return on()?G().light(L,n):L;};}
{const S=SCENES.S,item=S.item;
 S.item=function(...a){const it=item.apply(this,a);return on()?G().her(it,JNOW,(i,n)=>film(eyes[i],n)):it;};}
// the film's eye before HIGH.cam, for her place: kept while the picture is drawn
{const S=SCENES.S,own=S.frame;S.frame=function(f,t,k,over){if(on())eyes=over?[over.cam,over.pc]:[ABOVE.cam(f),ABOVE.cam(f-.36)];return own.call(this,f,t,k,over);};}
// her hand in the cloud and the dive: out while she is at the airliner; from BACK on they go on beneath, seen only as far as the film has taken over again
const still=()=>on()&&(quiet||!late());
for(const[k,v]of[['look',w=>w],['place',p=>p],['sink',(n,s)=>s],['bow',()=>{}],['on',()=>false]]){const own=SKIM[k];SKIM[k]=function(...a){return still()?v(...a):own.apply(this,a);};}
{const P=SKIM.pose;SKIM.pose=function(it,n){if(!on())return P.call(this,it,n);};GAME.plane.film=(it,n)=>P.call(SKIM,it,n);
 // the furrow and the threads behind her fingers begin when they are there
 const q=n=>glide5(150,162,G().X(n)),d=SKIM.draw;SKIM.draw=function(it,cam){if(!on())return d.call(this,it,cam);const k=q(JNOW),f=fsq;if(k<=0||!late())return;fsq=(p,U)=>f(p,{...U,uIn:U.uIn*k,uGo:U.uGo*k});try{return d.call(this,it,cam);}finally{fsq=f;}};
 const u=SKIM.uni;SKIM.uni=(c,n)=>{if(!on())return u(c,n);const o={...u(c,late()?n:0)},k=q(n);if(o.uHnd[3]>0){o.uHnd=[...o.uHnd.slice(0,3),o.uHnd[3]*k];o.uHnl=mix(.25,o.uHnl,k);}return o;};
 const s=SKIM.sleeve;SKIM.sleeve=n=>on()?[0,mix(G().sleeve(n),late()?s(n)[1]:0,glide5(136,160,G().X(n)))]:s(n);const h=DIVEH.on;DIVEH.on=function(n){return!on()&&h.call(this,n);};}
// the film shakes her in the wake and turns her head to the airliner once more after all this (68lb, act): on the way back that fades out, beneath she has it already
{const jr=journeyRider,put=PWAY.put,look=PWAY.look;let act=0;journeyRider=function(it){act=on()&&late()?1-glide5(G().BACK,146,GAME.at(ID)):-1;try{return jr.call(this,it);}finally{act=-1;}};
 PWAY.look=t=>act<0?look(t):look(t)*max(act,1e-4);PWAY.put=(m,c,n)=>{const q=put(m,c,n);if(act<0)return q;const r=unquat(slerp(quat([...m.slice(0,12),0,0,0,1]),quat([...q.slice(0,12),0,0,0,1]),act),[0,0,0]);return[...r.slice(0,12),...V.mix([m[12],m[13],m[14]],[q[12],q[13],q[14]],act),1];};act=-1;}
// the cat looks where she looks, and leans over to the window
CATACT.push((mv,g,it)=>{const q=it&&it.gpl;if(!q)return mv;const L=catLook(it.P,q.T,1),o={...mv};for(const i of['hy','hp','ex'])o[i]=mix(mv[i],L[i],q.k);const x=q.x,h=G().hop(x).w,b=(a,b,c,d)=>glide5(a,b,x)*(1-glide5(c,d,x));o.lx=mix((mv.lx||0)+.30*q.l,.34,h);o.cr=(mv.cr||0)*(1-h)+.7*b(63,69,70,73)+.5*b(79,82,83,90)+.6*b(91,96,97,100)+.5*b(106,109,110,117);o.sq=(mv.sq||0)+.16*b(70,74,76,81)+.16*b(97,101,103,108);return o;});
{const u=CATR.update;CATR.update=function(cat,it,O,O0){const r=u.call(this,cat,it,O,O0),q=it&&it.gpl;if(!r||!q||G().hop(q.x).w<=0&&G().hop(q.x-.36).w<=0)return r;const s=G().cat(CATR.sit(cat,it,O,it.f),O,q.x),p=G().cat(CATR.sit(cat,{...it,P:it.P0||it.P,m:it.pm||it.m},O0,it.f0),O0,q.x-.36);cat.s=s;cat.fl=null;cat.pose(s,cat.sh.P);cat.pose(p,cat.sh.Q);cat.sh.finish(1);return r;};}
// ---- the skin of the airliner: blinds, light, her shade on the wall
{const own=PLANEBODY.FS;PLANEBODY.FS=(...a)=>{let s=own(...a);const r=(x,y)=>{if(!s.includes(x))throw Error('game plane: '+x);s=s.replace(x,()=>y);};
 r('uniform vec3 uVm;','uniform vec4 uGW,uGS,uGT;uniform vec3 uVm;');
 r('float d=bx(p,vec2(.066,.098),.052);','float d=bx(p,vec2(.066,.098),.052),go_=0.;if(uGW.x>0.){float t1=uGW.z+22.*log(1.+(abs(wi-uGW.y)+up*2.)/5.)+step(0.,sg)*6.;go_=smoothstep(t1,t1+9.,uGW.x);}');
 r('smoothstep(.20,.09,px);','smoothstep(.20,.09,px);if(go_>0.)em+=al*vec3(2.3,.86,.12)*go_*exp(-max(d-.02,0.)/.026)*smoothstep(.2,.13,abs(p.y));');
 r('*h11(s*5.1):9.;','*h11(s*5.1):9.;if(uGW.x>0.){float cl=smoothstep(0.,16.,uGW.x-1.-15.*k.x);bl=mix(mix(min(bl,.105),-.12,cl),.11,go_);if(bl>.1045)bl=9.;}');
 r('vec3 bd=vec3(.60,.58,.53)','c+=go_*w0*vec3(2.0,.85,.12);if(go_>0.)cb=mix(cb,cb*vec3(4.8,1.95,.42)+vec3(.26,.085,.008),go_);vec3 bd=vec3(.60,.58,.53)');
 r('c+=em;c=mix(c,uHor*.92,airH(D));','if(uGS.w>0.){vec3 q=(L-uGS.xyz)*vec3(1.,1.,.55);c*=1.-uGS.w*exp(-dot(q,q)/.035);q=L-uGT.xyz;c*=1.-uGT.w*exp(-dot(q,q)/.0016);}c+=em;c=mix(c,uHor*.92,airH(D));');return s;};
 const d=PLANE.draw;PLANE.draw=function(f,U,m,o){if(U.uGW)return d.call(this,f,U,m,o);const lit=JOURNEY&&JNOW!=null&&GAME.at(ID)>0;U={...U,...lit?G().uni(f):{uGW:[0,0,0,0],uGS:[0,0,0,0],uGT:[0,0,0,0]}};return on()?G().swap(f,U,m,o,(...a)=>d.call(this,...a)):d.call(this,f,U,m,o);};}
}
