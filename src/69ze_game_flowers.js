// ---------- the game: do_flowers. She sinks into the turn over the great bed, her left hand draws a furrow through the cosmos and picks one; the petals rise after her and turn round her way in one wide spiral ----------
// In that turn she lies on her left side: the left arm hangs straight down into the blossoms, in full view. Branch picture n, film picture 1440+x(n): her clock runs a little slower while the hand is in the flowers.
// Everything stands in the axes of the land at picture m = 1730+x of these legs (LAY), in the wide lens of the meadow: at(m) gives her place there. What hangs on her goes by the scene's own picture f = 306+x.
{const ID='do_flowers',B=1440,M0=1730,F0=306,g5=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*t*(t*(t*6-15)+10);},hump=(a,b,c,d,x)=>g5(a,b,x)*(1-g5(c,d,x)),
 hs=(i,s)=>{const q=Math.sin(i*127.1+s*311.7+5.7)*43758.5453;return q-Math.floor(q);},I4=M.id(),lin3=c=>c.map(v=>Math.pow(v/255,2.2));
 const G=globalThis.GAMEFLOWERS=globalThis.GAMEFLOWERS||{};
 const T=G.T={N:144,END:101,REL:110,IN:33,PICK:58,OUT:62,UP:82};   // hand in the flowers from-to, the blossom is hers, held up, let go; END: film pictures from the join to the last picture
 // ---- the clock: pictures of the film gone by at branch picture n, and back
 const LOW=.615;let RS=100;const rate=n=>1-(1-LOW)*g5(3,34,n)*(1-g5(RS,T.N-3,n)),TAB=[0],tab=()=>{for(let i=0;i<260*8;i++)TAB[i+1]=TAB[i]+rate((i+.5)/8)/8;};
 {let a=86,b=T.N-12;for(let i=0;i<50;i++){RS=(a+b)/2;tab();TAB[(T.N-1)*8]>T.END?a=RS:b=RS;}}   // it runs at full speed again so early that the last picture is a whole one of the film
 const X=n=>n<=0?n:(i=>{const k=Math.min(Math.floor(i),TAB.length-2);return mix(TAB[k],TAB[k+1],i-k);})(n*8),inv=x=>{if(x<=0)return x;let a=0,b=TAB.length-1;while(b-a>1){const c=(a+b)>>1;TAB[c]<=x?a=c:b=c;}return(a+(x-TAB[a])/(TAB[b]-TAB[a]))/8;};
 Object.assign(G,{X,inv,g5});
 GAME.add(ID,{B,N:T.N,join:B+T.END+1,v:n=>B+(n===T.N-1?T.END:X(n))});
 const on=()=>{const n=GAME.at(ID);return n!=null&&n<T.N-1;};   // the last picture is the film's own
 const away=(a,n)=>1-g5(a,T.N-3,n);   // everything that was added goes back to nothing
 // ---- her place: nearer to the eye, and lower
 const near=n=>1+.44*g5(4,46,n)*away(98,n),sink=n=>.27*hump(6,34,60,88,n);
 G.near=near;
 const pose0=G.pose0||=riderPose,par0=G.par0||=riderParams,item0=G.item0||=riderItem,draw0=G.draw0||=drawRider,pet0=G.pet0||=PETALS.draw;
 riderPose=function(f){const q=pose0(f);if(!on()||q.k!=='C'||f<=F0)return q;const n=inv(f-F0),s=near(n),w=LAY.own('C',f).w,d=sink(n);return{...q,p:[0,1,2].map(i=>q.p[i]/s-w[4*i+1]*d)};};
 // ---- the pose
 // upwards in the world, seen from her
 const upOf=(f,q)=>M.dir(M.invRigid(M.mul([...LAY.own('C',f).w.slice(0,12),0,0,0,1],poseM({...q,p:[0,0,0]}))),[0,1,0]);
 const FX={stick:[58,58,26,0,60,60,28,0,62,62,30,0,64,60,30,0,30,18,8,14,10],open:[8,10,6,5,11,13,7,1,15,17,9,-3,20,20,11,-7,-6,-6,3,5,0],ease:[18,20,12,2,24,25,14,0,30,29,15,-1,36,33,17,-2,6,8,6,8,3],pinch:[40,40,15,2,50,46,18,0,56,52,20,-1,60,54,22,-2,14,10,9,15,15]};
 const FK=[[0,'stick'],[13,'stick'],[21,'ease'],[30,'open'],[T.PICK-6,'open'],[T.PICK+1,'pinch'],[T.REL-2,'pinch'],[T.REL+4,'open'],[T.REL+14,'ease'],[T.N-6,'stick'],[400,'stick']];
 const fingers=n=>{let i=0;while(i<FK.length-2&&FK[i+1][0]<=n)i++;const a=FX[FK[i][1]],b=FX[FK[i+1][1]],u=(n-FK[i][0])/(FK[i+1][0]-FK[i][0]);return a.map((v,k)=>{const q=k<16?k>>2:4,t=clamp(u*1.24-.08*(q===4?0:3-q));return mix(v,b[k],t*t*(3-2*t));});};
 // way of the wrist from the shoulder: [picture, share of 'down in the world', direction in her space, distance, fingers (down share, own), palm]
 G.arm=(P,f,q,n)=>{const w=g5(9,28,n)*(1-g5(T.REL+5,T.N-4,n));if(w<=0)return;const u=upOf(f,q),dn=V.mul(u,-1),J=RIGDATA,O=RIG.pose({...P,handL:null,handR:null}),sh=M.pt(O[1],J.shL),nv=V.norm,m=O[BONE.haL],h=J.haL,
   up=g5(T.OUT-3,T.UP,n),jit=(1-up)*g5(T.IN-6,T.IN,n),
   d1=nv(V.add(V.mul(dn,1),[.02*Math.sin(n*.5)*jit,0,-.16+.03*Math.sin(n*.8+1)*jit])),d2=nv([-.36,.80,-.52]),mid=nv([-.80,.10,-.60]),d=nv(V.mix(V.mix(d1,mid,up),V.mix(mid,d2,up),up)),r=mix(.425,.395,up)-.03*Math.sin(PI*up),
   a1=nv(V.add(V.mul(dn,.86),[0,0,.42])),b1=nv([.35,.15,-.9]),a2=nv([-.20,.62,-.76]),b2=nv([.90,.20,.10]);
  let p=V.mad(sh,d,r),a=nv(V.mix(a1,a2,up)),b=nv(V.mix(b1,b2,up));
  if(w<1){const x=M.pt(m,J.wrL);p=V.mix(x,p,w);p[0]-=.07*Math.sin(PI*w);p[1]+=.02*Math.sin(PI*w);a=nv(V.mix(M.dir(m,h.slice(0,3)),a,w));b=nv(V.mix(M.dir(m,h.slice(4,7)),b,w));}
  P.handL={p,a,b,w,fx:{k:fingers(n)}};P.liftL=1;P.poleL=nv(V.mix([-.75,-.10,.55],nv(V.add([-.35,-.25,.75],V.mul(u,.15))),w));};
 riderParams=function(f,q){q=q||riderPose(f);const P=par0(f,q);if(!on()||q.k!=='C'||f<=F0)return P;const n=inv(f-F0),l=hump(4,26,T.OUT,T.UP+6,n),h=g5(T.OUT+2,T.UP+4,n)*away(T.REL,n);
  if(P.hpitch==null)P.hpitch=P.lean*.62;P.side=(P.side||0)-.13*l;P.twist=(P.twist||0)-.05*l;P.hyaw=(P.hyaw||0)-.42*l-.12*h;P.hpitch+=-.10*l+.05*h;P.hroll=(P.hroll||0)-.05*l;G.arm(P,f,q,n);return P;};
 // ---- the cat: one petal dances before its nose; it looks up, swats at it, misses, and hits it with the second stroke. PET: the petal in her space
 const PET=[[66,-.40,1.00,-1.6],[76,-.28,.64,-.40],[84,-.19,.42,.32],[90,-.125,.300,.590],[93,-.115,.280,.612],[96,-.170,.390,.520],[99.5,-.110,.262,.622],[102,-.085,.208,.648],[104,-.15,.29,.63],[108,-.32,.42,.90],[114,-.62,.52,1.75]],PAWK=[[84,-.30,.40,-.70],[90,-.40,.88,-.25],[92,-.40,.90,-.20],[94,-.55,.20,-.80],[97.5,-.40,.90,-.20],[100,-.42,.88,-.22],[102,-.52,.48,-.70],[106,-.55,.10,-.78],[112,-.30,.05,-.80]];
 const petAt=n=>{const p=spline(PET,n);return[p[0]+.012*Math.sin(n*.9),p[1]+.010*Math.sin(n*1.3+1),p[2]];};
 G.cat=(mv,f,it)=>{if(!on()||!it.q||it.q.k!=='C')return mv;const n=inv(f-F0),l=hump(72,82,106,118,n),s=hump(84,90,104,112,n);if(l<=0&&s<=0)return mv;const p=petAt(clamp(n-1.2,66,110)),h=V.sub(p,[-.02,.235,.735]),yw=clamp(Math.atan2(h[0],-h[2]),-1.45,-.72),up=clamp(Math.atan2(h[1],Math.hypot(h[0],h[2])),-.3,.75),j=hump(91,93.5,94.5,98,n)+hump(99.5,101.8,103,107,n);
  return{...mv,hy:mix(mv.hy,yw,l),far:.1,hp:mix(mv.hp,up,l),bl:mv.bl*(1-l),ex:mv.ex*(1-l),ey:mv.ey*(1-l),eR:mix(mv.eR,-.12,l),eL:mix(mv.eL,-.12,l),sq:(mv.sq||0)+.07*j,lx:mv.lx-.06*j,lz:mv.lz-.04*j,cr:(mv.cr||0)+.15*hump(82,89,91,94,n),reach:s>.001?[-1,s,spline(PAWK,clamp(n,84,112)),.165]:mv.reach};};
 if(!G.catOn){G.catOn=1;CATACT.push((mv,f,it)=>GAMEFLOWERS.cat(mv,f,it));}
 // ---- the blossom in her hand
 const pinchAt=k=>{const q=FINGERS.fk(k);return V.mul(V.mix(q.t[3],q.f[0][3],.5),1e-3);};
 // frame of her hand in her space: place where thumb and finger meet, stalk (towards the thumb), along the fingers, out of the palm
 G.grip=(P)=>{const O=RIG.pose(P),J=RIGDATA,h=J.haL,m=O[BONE.haL],e=pinchAt(P.handL.fx.k),ax=i=>V.norm(M.dir(m,h.slice(4*i,4*i+3)));return{p:V.mad(V.mad(V.mad(M.pt(m,J.wrL),ax(0),e[0]),ax(1),e[1]),ax(2),e[2]),a:ax(0),b:ax(1),c:ax(2)};};
 // the flower: stalk from below the grip to the head, bent by the wind; R: radius of the blossom. m: matrix her space -> world of the scene
 const D3=c=>D(c[0],c[1],c[2]);
 const flower=(mk,o,R)=>{const{base,dir,face,L0,L1,bend}=o,pt=t=>V.add(V.mad(base,dir,mix(-L0,L1,t)),V.mul(bend,t*t)),nv=V.norm,gr=D3([104,140,58]),S=12;
  // stalk
  const rows=S,tan=t=>nv(V.sub(pt(t+.02),pt(t-.02))),r=.0046;mk.grid(rows,7,(u,v)=>{const p=pt(u),t=tan(u),x=nv(V.cross(t,[.3,.2,1])),y=V.cross(t,x),e=v*TAU;return V.mad(V.mad(p,x,Math.cos(e)*r),y,Math.sin(e)*r);},()=>[...gr,.3]);
  // two feathered leaves
  for(let i=0;i<10;i++){const t=.34+.055*(i>>1)+(i&1?.02:0),p=pt(t),q=tan(t),e=i*2.2,x=nv(V.cross(q,[Math.cos(e),Math.sin(e),.4])),d=nv(V.add(V.mul(x,.9),V.mul(q,.55)));mk.leaf(p,d,nv(V.cross(d,q)),.052-.003*i,.0030,.15,()=>[...gr,.4],{nu:3});}
  const c=pt(1),n=nv(face),x=nv(V.cross(n,Math.abs(n[1])>.9?[1,0,0]:[0,1,0])),y=V.cross(n,x);
  const deep=D3([150,22,92]),pink=D3([226,78,156]),pale=D3([240,122,186]);
  for(let i=0;i<8;i++){const e=(i+.13*Math.sin(i*5))/8*TAU,d0=V.add(V.mul(x,Math.cos(e)),V.mul(y,Math.sin(e))),fl=.10+.07*Math.sin(i*3.1+o.t*.5),d=nv(V.add(d0,V.mul(n,.20+fl))),z=nv(V.cross(n,d));
   mk.leaf(V.mad(V.mad(c,d,.006),n,(i&1)*.0022),d,z,R*(.95+.06*Math.sin(i*7)),R*.375,-.34-.1*Math.sin(i*2+o.t*.37),(u,v)=>{const k=u<.3?V.mix(deep,pink,u/.3):V.mix(pink,pale,(u-.3)/.7);return[...V.mul(k,1-.22*(Math.abs(v-.5)<.1)),.75];},{nu:9,roof:.16,sh:t=>Math.min(1,.16+1.18*Math.pow(t,.72))*Math.sqrt(Math.max(0,1-Math.pow(clamp((t-.70)/.31),2.4)*.93))});}
  // the yellow middle and the green cup behind it
  const dome=(rr,h,col,s)=>mk.grid(6,12,(u,v)=>{const a=u*PI/2,e=v*TAU;return V.mad(V.mad(V.mad(c,x,rr*Math.sin(a)*Math.cos(e)),y,rr*Math.sin(a)*Math.sin(e)),n,s*h*Math.cos(a));},(u,v)=>[...V.mul(col,.82+.36*(Math.sin(v*TAU*6+u*9)>0)),.1]);dome(R*.21,R*.13,D3([246,190,34]),1);dome(R*.15,R*.20,gr,-1);};
 G.R=.088;
 // frame in her space at picture n: in the bed it stands upright, in her hand it leans back in the wind
 G.held=(it,P,n)=>{const g=G.grip(P),t=n,u=g5(T.PICK-1.5,T.PICK+8,n);{const up=V.norm(M.dir(M.invRigid(it.m),[0,1,0]));if(u<1)g.c=V.norm(V.mix(up,g.c,u));if(n<T.PICK){const q=pl(X(n)),w=stand(),z=M.pt(q.view,w);z[2]/=q.kz;g.p=M.pt(M.invRigid(poseM(it.q)),z);}}const k=g5(T.PICK,T.PICK+9,n),wob=.010*Math.sin(n*1.3)+.007*Math.sin(n*2.2+1);return{base:g.p,dir:V.norm(V.mad(g.c,g.a,.10)),L0:.10,L1:.165,bend:[wob,.004,mix(.0,.055,k)+wob*.6],t,face:null,g};};
 // the wind takes the blossom: from its place in her hand it stays behind, rises a little, turns and goes past the eye
 const gripW=n=>{const x=X(n),f=F0+x,q=flyPose(f);return pl(x).to(M.pt(poseM(q),G.grip(riderParams(f,q)).p));};let loose_=null;
 const loose=x=>{const L=loose_||=(()=>{const x0=X(T.REL),o=way(x0),l=V.sub(gripW(T.REL),o.p);return{x0,a:V.dot(l,o.r),b:V.dot(l,o.u),c:V.dot(l,o.d)};})(),d=Math.max(0,x-L.x0),o=way(x),e=d-7*(1-Math.exp(-d/7));return V.mad(V.mad(V.mad(o.p,o.r,L.a-.03*e),o.u,L.b+.16*e*Math.exp(-d/16)),o.d,L.c-.62*e);};G.loose=loose;
 // drawn together with her hair
 let she=null;drawRider=function(...a){const k=she;she=on()&&a[0].kind==='rider2'&&!(typeof NORIDER!=='undefined'&&NORIDER)&&a[0].q&&a[0].q.k==='C'?a:null;try{return draw0(...a);}finally{she=k;}};
 const hair0=G.hair0||=drawHair;drawHair=function(...a){hair0(...a);if(!she)return;const[it,cam,,L]=she,n=inv(it.f-F0);if(n<T.PICK-1.5||n>T.REL+26||!it.P.handL)return;
  const o=G.held(it,it.P,n);if(n>T.REL){const x=X(n),v=pl(x),z=M.pt(v.view,loose(x));z[2]/=v.kz;if(z[2]>-.35)return;o.base=M.pt(M.invRigid(poseM(it.q)),z);const e=(x-X(T.REL)),s=.55*e*e/(e+8);o.dir=V.norm(V.add(V.mul(o.dir,Math.cos(s)),V.mul(V.norm(V.cross(o.dir,[.3,.2,-1])),Math.sin(s))));}
  const c=M.pt(M.invRigid(it.m),cam.pos),hd=V.mad(o.base,o.dir,o.L1);o.face=V.norm(V.add(V.mul(o.dir,.62),V.mul(V.norm(V.sub(c,hd)),.85)));const mk=new T1.tools.Mk();mk.m=it.m;flower(mk,o,G.R);T1.tools.paint(mk,cam,riderLight(it,L),{uGlos:.02,uAlb:.80});};
 // she comes to stand right before the sun: its glare then stays on the outline, the cat stays black and her dress blue
 const comp0=G.comp0||=composite;composite=function(env,fg,o={}){if(!on()||JOURNEY||JONLY||!o.post)return comp0(env,fg,o);const po=o.post,p=SCENES.C.pgl,k=g5(8,52,GAME.at(ID))*away(106,GAME.at(ID));
  return comp0(env,fg,{...o,post:c=>{const u=p.use;p.use=function(v){return u.call(this,{...v,uRim:mix(v.uRim,1,k),uG:v.uG.map((x,i)=>i&1?x:x*mix(1,.2,k))});};try{po(c);}finally{delete p.use;}}});};
 const ph0=G.ph0||=PHOTO.draw;PHOTO.draw=function(...a){const r=ph0.apply(this,a);if(on()&&GAME.at(ID)>0&&r&&r.grade&&a[0]==='C')r.grade={...r.grade,bloom:r.grade.bloom*mix(1,.25,g5(30,84,GAME.at(ID))*away(106,GAME.at(ID)))};return r;};
 // ---- places in the land at picture x of the film after the join, in the wide lens: her (p), the frame of her way (r right, u up, d ahead), the ground
 let memo=null;const pl=x=>{memo||=new Map();const k=Math.round(x*64);let o=memo.get(k);if(o)return o;const m=M0+k/64,E=LAY.eye(m),R=[...E.w.slice(0,12),0,0,0,1],Fr=focal('C'),kz=E.F/Fr,h=V.sub(M.dir(M.invRigid(R),V.sub(LAY.herAt(m).p,E.p)),[0,.05,.10]);
  const to=q=>V.add(E.p,M.dir(R,[q[0],q[1],q[2]*kz]));o={E,R,kz,to,h,p:to(V.add(h,[0,.12,.05])),view:M.invRigid([...R.slice(0,12),...E.p,1])};o.vp=M.mul(M.persp(Fr,ASP,.05,2e5),M.mul([1,0,0,0,0,1,0,0,0,0,1/kz,0,0,0,0,1],o.view));memo.set(k,o);return o;};
 // evened out: the frame on which the petals turn
 const ways=new Map(),way=x=>{const i=Math.floor(x),at=k=>{let o=ways.get(k);if(o)return o;const a=[0,0,0];let w=0;for(let j=-6;j<=6;j++){const e=Math.exp(-j*j/14);w+=e;const p=pl(k+j).p;for(let c=0;c<3;c++)a[c]+=e*p[c];}const p=a.map(v=>v/w);ways.set(k,p);return p;},t=x-i,a=at(i-1),b=at(i),c=at(i+1),d=at(i+2);
  const p=[0,1,2].map(k=>b[k]+.5*t*(c[k]-a[k]+t*(2*a[k]-5*b[k]+4*c[k]-d[k]+t*(3*(b[k]-c[k])+d[k]-a[k])))),v=V.norm(V.mix(V.sub(c,a),V.sub(d,b),t)),r=V.norm([-v[2],0,v[0]]);return{p,d:v,r,u:V.cross(r,v)};};
 const gnd=(X_,Z)=>{const c=LAY.toOwn('C',I4,[X_,0,Z]).p;return SCENES.C.fx.at(c[0],c[2])+LAY.place('C').o[1];};
 // where her hand is: middle of the fingers
 const hands=new Map(),hand=x=>{const k=Math.round(x*8);let o=hands.get(k);if(o)return o;const f=F0+k/8,q=flyPose(f),P=riderParams(f,q),O=RIG.pose(P),J=RIGDATA,h=J.haL,m=O[BONE.haL],p=V.mad(M.pt(m,J.wrL),V.norm(M.dir(m,h.slice(0,3))),.095);o=pl(k/8).to(M.pt(poseM(q),p));hands.set(k,o);return o;};
 G.hand=hand;G.pl=pl;G.way=way;G.gnd=gnd;G.fresh=()=>{memo=null;ways.clear();hands.clear();bed_=null;stand_=null;loose_=null;};
 // where the one blossom stands that she will pick: the place of her grip at that moment
 let stand_=null;const stand=()=>stand_||=(()=>{const x=X(T.PICK),f=F0+x,q=flyPose(f);return pl(x).to(M.pt(poseM(q),G.grip(riderParams(f,q)).p));})();
 const X0=X(T.IN),X1=X(T.OUT);
 // ---- the furrow: cosmos along the way of the hand. They stand there from the beginning, far ahead; from their size alone nobody sees them come
 let bed_=null;const bed=()=>bed_||=(()=>{const L=[],off=V.sub(hand(X0+3),pl(X0+3).p),off1=V.sub(hand(X1-3),pl(X1-3).p);let i=0;
  for(let x=X0-9;x<X1+16;x+=1/20){i++;const h=s=>hs(i,s),inn=x>=X0-1&&x<=X1,c=inn?hand(x):V.add(pl(x).p,x<X0?off:off1),v=V.norm((q=>[q[0],0,q[2]])(V.sub(pl(x+1).p,pl(x-1).p))),r=[-v[2],0,v[0]],e=h(1)<.42,la=e?(h(2)-.5)*.42:Math.sign(h(2)-.5)*(.18+1.5*h(3)**1.5),p=V.mad(c,r,la),g=gnd(p[0],p[2]),hh=clamp(c[1]-g,.42,.92),top=e?hh+.13*(h(4)-.62):hh*(.72+.34*h(4));
   L.push({x,la,b:[p[0],g,p[2]],h:top,s:e?1:-1,v,r,a:h(5)*TAU,le:.04+.14*h(6),k:h(7),z:.044+.022*h(8),c:h(9)});}return L;})();
 const COS=[[236,104,176],[244,150,200],[206,48,132],[250,206,228],[250,246,248]].map(lin3),GRN=lin3([92,128,48]),GRN2=lin3([64,98,40]);
 const cosOf=u=>COS[u<.42?0:u<.66?1:u<.80?2:u<.93?3:4];
 // how far a stalk is pushed over at picture x: the hand passes it at q.x; behind it the furrow stays open for a while
 const head=(q,x)=>{const a=x-q.x,near_=Math.exp(-((q.la/.24)**2)),k=a<0?sstep(-.7,.1,a):.42+.58*Math.exp(-a/8)*Math.cos(a*.55),in_=sstep(X0-1.5,X0+.5,q.x)*sstep(X1+1.5,X1-.5,q.x),t=1.15*k*near_*in_,sd=q.la<0?-1:1,w=.05*Math.sin(x*.31+q.a*3),D_=V.add(V.add(V.mul(q.r,sd*.80*t+Math.cos(q.a)*q.le+w),V.mul(q.v,.62*t+Math.sin(q.a)*q.le)),[0,1,0]),n=V.norm(D_);return{p:V.mad(q.b,n,q.h),n};};
 // ---- petals: torn off by the hand, later drawn up by the whirl itself. A share of them falls back past the eye, the others are carried along and turn round her way, ever wider and farther ahead
 const PER=42,E0=X0+.5,E1=X(108),W=G.W={om:.225,R:1.55};
 const petal=(i,x)=>{const te=E0+i/PER,a=x-te;if(a<0)return null;const h=s=>hs(i+9000,s),late=g5(X1-2,X1+6,te);if(late>0&&h(20)<.35*late)return null;const back=h(1)<.30*(1-.7*late);if(back&&a>16)return null;
  const o=way(te),H=te<=X1?hand(te):(p=>V.add(p,V.sub(hand(X1),pl(X1).p)))(pl(te).p),l0=V.sub(H,o.p),x0=V.dot(l0,o.r)+(h(2)-.5)*.30,y0=V.dot(l0,o.u)+(h(3)-.5)*.24-.30*late,r0=Math.hypot(x0,y0),f0=Math.atan2(-x0,-y0);
  const lag=-(1.0+1.1*h(4))*(1-Math.exp(-a/5));let la,r,f;
  if(back){la=lag-.17*a-.012*a*a;r=r0+.055*a*(.3+h(5));f=f0+(.05+.06*h(6))*a;}
  else{const w=g5(0,24,a),go=g5(8,62,a);la=lag*(1-go)+go*(1.6+7.5*h(7)**1.15)+.03*a*go;r=mix(r0,W.R*(.80+.42*h(8))+.13*Math.max(0,la),w)+.10*Math.sin(a*.23+h(9)*9)*w;f=f0+W.om*a*(1.20-.40*h(8))*(.88+.24*h(10))+(.7*(h(11)-.5)+.30*Math.sin(a*(.05+.06*h(13))+h(14)*6.3))*w;r+=.20*Math.sin(a*(.04+.05*h(15))+h(16)*6.3)*w;}
  // from a certain moment on nothing carries them any more: they stay hanging in the air, sink slowly, and she flies on out of the whirl
  const s=back?0:x-(X(114)-9*sstep(1,10,la)+7*h(12)*sstep(8,2,la)),out=s>0?s-5*(1-Math.exp(-s/5)):0;la-=out*1.02;r+=.05*out;
  const q=way(x+la),lift=.45*g5(4,40,a)+.09*Math.max(0,la),p=V.mad(V.mad(q.p,q.r,-Math.sin(f)*r),q.u,lift),dn=Math.cos(f)*r,hh=Math.max(.35,p[1]-gnd(p[0],p[2])-.22);p[1]-=dn>0?hh*Math.tanh(dn/hh):dn;
  return{p,a,h,la,al:(back?1-sstep(9,16,a):1)*(1-sstep(T.END-13,T.END-1.5,x+8*(h(17)-.5)*sstep(T.END-1,T.END-9,x)))};};
 // ---- drawing: [place, size | place one shutter earlier, kind | direction or turns, seed | colour, share]. Kinds: 0 petal, 1 open blossom (xyz: where it looks), 2 stalk (xyz: down to its foot), 3 shade in the furrow
 let prog=null,vao=null,buf=null;const VS=`#version 300 es
precision highp float;layout(location=0)in vec4 iP;layout(location=1)in vec4 iQ;layout(location=2)in vec4 iA;layout(location=3)in vec4 iC;uniform mat4 uVP,uPVP;uniform vec3 uEye;uniform vec2 uRes;out vec2 q;out vec3 vN,vW;flat out vec4 vC;flat out vec2 vK;out float vF;
mat3 rot(vec3 a){vec3 s=sin(a),c=cos(a);return mat3(c.y,0.,-s.y,0.,1.,0.,s.y,0.,c.y)*mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x)*mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.);}
void main(){int v=gl_VertexID%6,s=gl_VertexID/6;float a=float(v==1||v==2||v==4),b=float(v==2||v==4||v==5),K=iQ.w;q=vec2(a*2.-1.,(float(s)+b)/4.);float dd=distance(iP.xyz,uEye),z=iP.w*smoothstep(.7,1.7,dd);vec3 p,n;vK=vec2(K,iA.w);
 if(K<.5){float c=q.y-.5;p=vec3(q.x*.47*z,(.55*c*c+.09*q.x*q.x)*z,c*z);n=normalize(vec3(-.35*q.x,1.,-1.1*c));mat3 R=rot(iA.xyz);p=R*p;n=R*n;}
 else if(K<1.5){n=normalize(iA.xyz);vec3 x=normalize(cross(n,vec3(cos(iA.w*6.),.2,sin(iA.w*6.)))),y=cross(n,x);p=(x*q.x+y*(q.y*2.-1.))*z;}
 else if(K<2.5){vec3 d=iA.xyz,o=normalize(uEye-iP.xyz);n=normalize(cross(d,o));p=d*(1.-q.y)+n*q.x*mix(.060,.012,q.y)*smoothstep(.7,1.7,dd);n=o;}
 else{n=vec3(0.,1.,0.);p=(vec3(iA.x,0.,iA.z)*(q.y*2.-1.)*1.6+vec3(-iA.z,0.,iA.x)*q.x)*z;p.y=iA.y*(q.y*2.-1.)*1.6*z;}
 vN=n;vec3 w0=iP.xyz+p;vW=w0;vec4 A=uVP*vec4(w0,1.),B=uPVP*vec4(iQ.xyz+p,1.),c=uVP*vec4(iP.xyz,1.),d=uPVP*vec4(iQ.xyz,1.);
 vec2 m=(c.xy/max(c.w,.05)-d.xy/max(d.w,.05))*uRes;float l=length(m),sz=z*uRes.y*1.43/max(c.w,.05);vec2 o=(A.xy/max(A.w,.05)-c.xy/max(c.w,.05))*uRes;if(K<1.5&&c.w>.2&&d.w>.2&&dot(o,m)<0.)A=B;
 if(K<.5){vec2 s0=c.xy/max(c.w,.05),nm=normalize(vec2(-m.y,m.x)+1e-4);float e=dot(o,nm),th=min(1.6*uRes.y/540.+.8,sz*.16);A.xy+=nm*(e<0.?-1.:1.)*abs(q.x)*max(0.,th-abs(e))/uRes*A.w;}
 vF=K>1.5?1.:max(.45,sz/(sz+l*.6));vC=iC;gl_Position=c.w<.2||d.w<.2?vec4(9.,9.,9.,1.):A;}`,
 FS=`in vec2 q;in vec3 vN,vW;flat in vec4 vC;flat in vec2 vK;in float vF;uniform vec3 uL,uEye;layout(location=0)out vec4 o;
void main(){float a;vec3 c=vC.rgb;if(vK.x<.5){float w=pow(sin(3.1416*clamp(.10+q.y*.74,0.,1.)),.75),n=.035*sin(q.x*9.)*smoothstep(.6,1.,q.y);a=smoothstep(1.,.80,abs(q.x)/max(w,.05)+smoothstep(.93+n,1.02+n,q.y));c*=mix(vec3(.94,.74,.84),vec3(1.),smoothstep(.0,.45,q.y))*(1.-.10*pow(abs(sin(q.x*11.)),6.));}
 else if(vK.x<1.5){vec2 p=vec2(q.x,q.y*2.-1.);float r=length(p),u=atan(p.y,p.x)*8./6.28318+vK.y,f=abs(fract(u)-.5)*2.,e=.95-.28*pow(f,3.5)-.04*cos(f*9.);a=smoothstep(e+.05,e-.05,r);c*=mix(vec3(.72,.46,.62),vec3(1.05),smoothstep(.12,.7,r))*(1.-.34*smoothstep(.70,1.,f))*(1.-.07*cos(f*22.));c=mix(c,vec3(.86,.50,.03),smoothstep(.25,.17,r));}
 else if(vK.x<2.5){float x=abs(q.x),st=smoothstep(.20,.05,x*mix(1.,.45,q.y)),lf=smoothstep(.30,.0,abs(fract(q.y*7.+x*.9+vK.y)-.5)-.12)*smoothstep(1.,.75,x)*smoothstep(.93,.60,q.y);a=max(st,lf*.85);c*=.40+.75*q.y;}
 else{float x=length(vec2(q.x,q.y*2.-1.));a=pow(max(1.-x*x,0.),1.5);}
 if(a<.02)discard;vec3 n=normalize(vN),v=normalize(uEye-vW);if(dot(n,v)<0.)n=-n;float l=dot(n,uL),lt=vK.x>1.5?.95:.74+.46*max(l,0.)+.36*max(-l,0.);a*=vF*vC.a;o=vec4(c*lt,1.)*a;}`;
 const SH=.30,SP=.13;
 G.petal=petal;G.list=x=>{const L=[],xs=x-SH,E=pl(x),E0_=pl(x-SH),put=(p,z,o,k,a,s,c,al)=>{const d=-M.pt(E.view,p)[2];if(d>.3&&z>0)L.push([d,...p,z,...o,k,...a,s,...c,al]);},grow=sstep(0,9,x);
  if(grow>0)for(const q of bed()){const d=q.x-x;if(d<-7||d>70)continue;const a=head(q,x),b=head(q,xs),dst=V.len(V.sub(a.p,E.E.p)),k=grow*sstep(-6.5,-3,d);if(k<=0)continue;const fd=1-sstep(26,52,dst);if(fd<=0)continue;for(let j=0;j<4;j++){const e=x-j*.16,c=head(q,e).p,v=V.sub(pl(e).E.p,E.E.p);put(V.sub(c,v),1,V.sub(c,v),2,V.sub(q.b,c),q.k,V.mul(GRN,.9+.5*q.c),fd*k*.30);}put(a.p,q.z*k,b.p,1,V.norm(V.add(V.mad(a.n,V.norm(V.sub(E.E.p,a.p)),.75),[.4*Math.cos(q.a*2),.1,.4*Math.sin(q.a*2)])),q.k,V.mul(cosOf(q.c),.86+.24*q.k),fd);}
  if(grow>0&&inv(x)<T.PICK-1.5){const w=stand(),h=V.add(w,[0,.165,0]),g=[w[0],gnd(w[0],w[2]),w[2]],k=grow*(1-sstep(26,50,V.len(V.sub(w,E.E.p))));put(h,1,h,2,V.sub(g,h),.4,GRN,k*.8);put(h,G.R*k,h,1,V.norm(V.add(V.mul(V.norm(V.sub(E.E.p,h)),.85),[0,.6,0])),.2,COS[0],1);}
  for(let i=Math.ceil(X0*2.5);i<=Math.min(x,X1)*2.5;i++){const u=i/2.5,p=hand(u),n=hand(u+.5),g=gnd(p[0],p[2]);put([p[0],mix(g,p[1],.45),p[2]],.20,[p[0],mix(g,p[1],.45),p[2]],3,V.norm(V.sub(n,p)),0,V.mul(GRN2,.55),.62*sstep(0,1.2,x-u)*(1-sstep(5,8,x-u)));}
  for(let i=0,n=Math.floor((Math.min(x,E1)-E0)*PER);i<=n;i++){const a=petal(i,x);if(!a)continue;const b=petal(i,Math.max(E0+i/PER,x-SP)),h=a.h,s=a.a/FPS,w=mix(4,11,h(12));put(a.p,mix(.028,.050,h(15))*(1+.13*Math.max(0,a.la))*sstep(0,2.5,a.a),V.add(b.p,V.sub(E0_.E.p,pl(x-SP).E.p)),0,[TAU*h(16)+s*w,TAU*h(17)+s*w*.7,s*w*.4],h(18),V.mul(COS[h(14)<.40?0:h(14)<.66?1:h(14)<.80?2:h(14)<.92?3:4],1),a.al);}
  {const n=inv(x),n1=inv(x-SP);if(n>66&&n<114){const w=(n,x)=>pl(x).to(M.pt(poseM(flyPose(F0+x)),petAt(n))),b=V.add(w(n1,x-SP),V.sub(E0_.E.p,pl(x-SP).E.p));put(w(n,x),.058*sstep(66,72,n),b,0,[.9+n*.11,n*.07,.6+n*.05],.3,COS[0],1-sstep(110,114,n));}}
  return L.sort((a,b)=>b[0]-a[0]);};
 PETALS.draw=function(k,S,m,cam,pc,rt,over){pet0(k,S,m,cam,pc,rt,over);const n=GAME.at(ID);if(n==null||n<=0||n>=T.N-1||k!=='C')return;const x=X(n),L=G.list(x),E=pl(x),E1_=pl(x-SH),g=gl;if(!L.length)return;const A=new Float32Array(L.length*16);L.forEach((r,i)=>A.set(r.slice(1),i*16));
  prog||=new Prog('gflowers',FS,VS);if(!vao){vao=g.createVertexArray();buf=g.createBuffer();g.bindVertexArray(vao);g.bindBuffer(g.ARRAY_BUFFER,buf);for(let i=0;i<4;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,64,i*16);g.vertexAttribDivisor(i,1);}g.bindVertexArray(null);}
  rt.bind();g.drawBuffers(rt.at.map((a,i)=>i?g.NONE:a));g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.depthMask(false);g.disable(g.CULL_FACE);g.enable(g.BLEND);g.blendEquation(g.FUNC_ADD);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  prog.use({uVP:E.vp,uPVP:E1_.vp,uEye:E.E.p,uRes:[rt.w/2,rt.h/2],uL:M.dir(M.ry(-rad(LAY.place('C').y)),azel(53,36))});g.bindVertexArray(vao);g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,A,g.DYNAMIC_DRAW);g.drawArraysInstanced(g.TRIANGLES,0,24,L.length);g.bindVertexArray(null);g.drawBuffers(rt.at);g.depthMask(true);g.disable(g.BLEND);};
}
