// ---------- the game: do_glow. In the blue wood she leans over to one of the violet flowers and touches it with her fingertips; it opens wide, and its light runs on from flower to flower, away from her, and sinks back again ----------
// Branch picture n, film picture 1095+x(n). The clock nearly stands still while she touches the flower. All her way lies in room 2 of the wood (38_forest.js), whose own picture is f = 2995+x. The flower is one of the wood's own.
// The light: every flower of the wood is as bright as wave() says for its distance from the one she touched. The same number lifts its halo, the leaves round it and the light it throws on bark and ground (38l_d_edge.js: nearL).
{const ID='do_glow',B=1095,F0=2995,g5=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*t*(t*(t*6-15)+10);},hump=(a,b,c,d,x)=>g5(a,b,x)*(1-g5(c,d,x)),
 hs=(i,s)=>{const q=Math.sin(i*127.1+s*311.7+5.7)*43758.5453;return q-Math.floor(q);};
 const G=globalThis.GAMEGLOW=globalThis.GAMEGLOW||{};G.H=.42;
 const T=G.T={N:150,END:42,TCH:45,XT:11.7,FL:32};   // TCH: her fingers are at the flower, XT: film pictures gone by then; FL: which flower of the near ones in the room; END: film pictures from the join to the last picture
 // ---- the clock: from full speed to almost nothing, slowly on while the light runs, and back to full speed
 const LOW=.035,MID=.13;let RA=20,RS=100;const rate=n=>1-(1-LOW)*g5(0,RA,n)+(MID-LOW)*g5(58,84,n)*(1-g5(RS,T.N-3,n))+(1-LOW)*g5(RS,T.N-3,n),TAB=[0],tab=()=>{for(let i=0;i<260*8;i++)TAB[i+1]=TAB[i]+rate((i+.5)/8)/8;};
 const solve=(a,b,set,ok)=>{for(let i=0;i<50;i++){const m=(a+b)/2;set(m);tab();ok()?a=m:b=m;}};
 solve(8,40,v=>RA=v,()=>TAB[T.TCH*8]<T.XT);solve(86,T.N-10,v=>RS=v,()=>TAB[(T.N-1)*8]>T.END);
 const X=n=>n<=0?n:(i=>{const k=Math.min(Math.floor(i),TAB.length-2);return mix(TAB[k],TAB[k+1],i-k);})(n*8),inv=x=>{if(x<=0)return x;let a=0,b=TAB.length-1;while(b-a>1){const c=(a+b)>>1;TAB[c]<=x?a=c:b=c;}return(a+(x-TAB[a])/(TAB[b]-TAB[a]))/8;};
 G.dbg=n=>{const f=F0+X(n),q=riderPose(f),P=riderParams(f,q),O=RIG.pose(P),h=M.pt(poseM(q),M.pt(O[BONE.haR],RIGDATA.gcR)),m=toR(camAt(X(n)),mark()),sh=M.pt(poseM(q),M.pt(O[1],RIGDATA.shR)),c=focal('L');return n+' hand '+h.map(v=>v.toFixed(2))+' mark '+m.map(v=>v.toFixed(2))+' sh '+sh.map(v=>v.toFixed(2))+' gap '+V.len(V.sub(h,m)).toFixed(2)+' reach '+V.len(V.sub(m,sh)).toFixed(2)+' scr '+[h,m,M.pt(poseM(q),M.pt(O[3],[0,.7,0]))].map(p=>(.5+p[0]/-p[2]*c/ASP/2).toFixed(3)+','+(.5-p[1]/-p[2]*c/2).toFixed(3)).join(' ')+' x'+X(n).toFixed(2)+' r'+rate(n).toFixed(3);};Object.assign(G,{X,inv,rate,solved:()=>[RA,RS,CM]});
 GAME.add(ID,{B,N:T.N,join:B+T.END+1,v:n=>B+(n===T.N-1?T.END:X(n))});
 const at=()=>{const n=GAME.at(ID);return n==null||n>=T.N-1||G.off?null:n;},on=()=>at()!=null;   // the last picture is the film's own
 const back=(a,n,b=T.N-3)=>1-g5(a,b,n);
 // hair, cloth and tail keep a clock of their own, which never stands still: from picture 0 to END as well, but evener
 let CM=.2;const TC=[0],tabc=()=>{for(let i=0;i<260*8;i++){const n=(i+.5)/8;TC[i+1]=TC[i]+(1-(1-CM)*g5(0,30,n)*(1-g5(T.N-36,T.N-3,n)))/8;}};for(let i=0,a=0,b=1;i<50;i++){CM=(a+b)/2;tabc();TC[(T.N-1)*8]<T.END?a=CM:b=CM;}
 const cl=n=>n<=0?n:(i=>{const k=Math.min(Math.floor(i),TC.length-2);return mix(TC[k],TC[k+1],i-k);})(n*8);
 // ---- the eye goes with her a little to the right; its shutter is as short as the clock is slow
 const L_=SCENES.L,cam0=G.cam0||=L_.cam;
 const eyeX=n=>.42*g5(3,42,n)*back(58,n,100);
 L_.cam=function(i,f){const n=at();if(n==null||i!==2)return cam0.call(this,i,f);if(!G.edge){G.off=1;try{G.edge=1;LAY.edge(0);}finally{G.off=0;}}
  const F=F0+X(n);if(f<F&&f>F-1)f=F-(F-f)*min(1,.05*(1-rate(n))+rate(n));const c=cam0.call(this,i,f),d=eyeX(inv(f-F0));if(!d)return c;const p=V.mad(c.pos,[c.w[0],c.w[1],c.w[2]],d/c.ks),R=[...c.w.slice(0,12),0,0,0,1],o=mkCam(R,p,c.F,.03,400);o.r=mkCam(R,p,c.r.F);o.ks=c.ks;return o;};
 // place of the room in the space in which she is posed (metres before the lens), at picture x of the film after the join
 const camAt=x=>{const J=JOURNEY;JOURNEY=1;try{return L_.cam(2,F0+x);}finally{JOURNEY=J;}},toR=(c,p)=>{const v=V.mul(M.pt(c.view,p),c.ks);v[2]*=c.r.F/c.F;return v;};
 // the flower: [x,y,z,size,tilt x,z,spin,tone]
 const flower=()=>L_.room(2).J().fl[0].list[T.FL],mark=()=>{const q=flower(),k=q[3]*.5;return[q[0]+q[4]*k*.6,q[1]+k*G.H,q[2]+q[5]*k*.6];};G.flower=flower;
 // ---- her place: nearer to the eye, over to the flower
 const pose0=G.pose0||=riderPose,par0=G.par0||=riderParams,item0=G.item0||=riderItem;
 const near=n=>1+(.34*g5(4,44,n)+.30*hump(62,82,96,122,n))*back(100,n),side=n=>.45*g5(8,T.TCH,n)*back(64,n,112),rise=n=>-.10*g5(12,42,n)*back(58,n,96);G.near=near;
 riderPose=function(f){const q=pose0(f);if(!on()||q.k!=='L'||f<=F0)return q;const n=inv(f-F0),s=near(n);return{...q,p:[q.p[0]/s+side(n),q.p[1]/s+rise(n),q.p[2]/s],ypr:[q.ypr[0],q.ypr[1],q.ypr[2]-.16*hump(12,T.TCH-3,T.TCH+18,100,n)]};};
 // ---- the pose
 const FX={stick:[58,58,26,0,60,60,28,0,62,62,30,0,64,60,30,0,30,18,8,14,10],open:[8,10,6,5,11,13,7,1,15,17,9,-3,20,20,11,-7,-6,-6,3,5,0],ease:[18,20,12,2,24,25,14,0,30,29,15,-1,36,33,17,-2,6,8,6,8,3],tip:[4,8,5,2,16,18,10,0,26,26,14,-1,34,32,17,-2,4,6,5,10,4]};
 const FK=[[0,'stick'],[16,'stick'],[24,'ease'],[T.TCH-6,'tip'],[T.TCH+8,'tip'],[T.TCH+16,'open'],[T.TCH+30,'ease'],[T.TCH+46,'stick'],[400,'stick']];
 const fingers=n=>{let i=0;while(i<FK.length-2&&FK[i+1][0]<=n)i++;const a=FX[FK[i][1]],b=FX[FK[i+1][1]],u=(n-FK[i][0])/(FK[i+1][0]-FK[i][0]);return a.map((v,k)=>{const q=k<16?k>>2:4,t=clamp(u*1.24-.08*(q===4?0:3-q));return mix(v,b[k],t*t*(3-2*t));});};
 // the way to the flower's heart in her own space, from her shoulder. When it has gone by, her hand stays out and rises softly before it comes back
 const want=(f,q,sh)=>V.sub(M.pt(M.invRigid(poseM(q)),toR(camAt(f-F0),mark())),sh);
 G.arm=(P,f,q,n)=>{const w=g5(15,35,n)*(1-g5(74,94,n));if(w<=0)return;const nv=V.norm,J=RIGDATA,O=RIG.pose({...P,handL:null,handR:null}),sh=M.pt(O[1],J.shR),m=O[BONE.haR],h=J.haR,ne=T.TCH+7,late=g5(T.TCH+2,T.TCH+24,n);
  let v=want(f,q,sh);if(n>ne){const fe=F0+X(ne),qe=riderPose(fe),e=want(fe,qe,sh);v=V.mix(v,e,g5(T.TCH-2,ne+6,n));}G.dist=V.len(v);
  const d=nv(V.mix(nv(v),nv([.82,.30,-.50]),late)),r=min(.43,max(.24,V.len(v)-.085))-.02*late,a=nv(V.add(d,[0,mix(-.06,.30,late),-.10])),up=[0,1,0],b=nv(V.cross(up,a));
  let p=V.mad(sh,d,r),a1=a,b1=b;if(w<1){const x=M.pt(m,J.wrR);p=V.mix(x,p,w);p[0]+=.07*Math.sin(PI*w);p[1]+=.03*Math.sin(PI*w);a1=nv(V.mix(M.dir(m,h.slice(0,3)),a,w));b1=nv(V.mix(M.dir(m,h.slice(4,7)),b,w));}
  P.handR={p,a:a1,b:b1,w,fx:{k:fingers(n)}};P.liftR=1;P.poleR=nv(V.mix([.75,-.10,.55],[.45,-.60,.55],w));};
 riderParams=function(f,q){q=q||riderPose(f);const P=par0(f,q);if(!on()||q.k!=='L'||f<=F0)return P;const n=inv(f-F0),l=hump(10,38,T.TCH+10,T.TCH+34,n),h=hump(T.TCH+12,T.TCH+36,98,132,n);
  if(P.hpitch==null)P.hpitch=P.lean*.62;P.side=(P.side||0)+.15*l;P.twist=(P.twist||0)+.06*l;P.hyaw=(P.hyaw||0)+.62*l+.14*h;P.hpitch+=-.02*l+.16*h;P.hroll=(P.hroll||0)+.06*l;G.arm(P,f,q,n);return P;};
 riderItem=function(f,cam,pcam,t,extra){const it=item0(f,cam,pcam,t,extra);if(!on()||!it.q||it.q.k!=='L')return it;const n=inv(f-F0);if(n<=0)return it;it.f=F0+cl(n);it.f0=it.f-.5*min(1,1.5*rate(n));G.it=it;return it;};
 // the wind in her skirt was worked out for the film's own pace: with the clock almost still a gust would hold up the back hem for seconds. A quiet moment of the same wind and the same seat (V 1109 to 1112) blows instead, swaying to and fro (as in do_moon, 69zm_game_moon.js; quiet moments farther off belong to another pose: there her leg comes through the cloth)
 const far0=G.far0||=DRESSWIND.far;G.calmV=1110.6;DRESSWIND.far=function(D,v,o){const r=far0.call(this,D,v,o),n=at();if(n==null||n<=0)return r;const m=inv(v-B),k=g5(3,22,m)*(1-g5(104,128,m));if(k<=0)return r;const q=G.fb&&G.fb.length===o.length?G.fb:G.fb=new Float32Array(o.length);far0.call(this,D,G.calmV+1.5*Math.sin(m*.10),q);for(let i=0;i<o.length;i++)o[i]+=k*(q[i]-o[i]);return r;};
 // threads of air and the trail of the tail go by the pace of the clock
 const jour0=G.jour0||=drawJourney;drawJourney=function(n,o){const k=at();if(k!=null&&k>0)TEMPO.rate=max(.02,rate(k));return jour0(n,o);};
 // ---- the wave of light: 0..1 for a flower d metres from the one she touched
 // It leaves the flower slowly, so that one sees it run over the floor, 6 m in 18 pictures, 22 m in 36: arr(d)
 const SINK=[92,132],arr=d=>40*(1-Math.exp(-d/10));const wave=(d,n)=>{const t=n-T.TCH-3-arr(d);return g5(0,15,t)*mix(1,.72,g5(15,42,t))*(1-g5(...SINK,n));};G.wave=wave;
 const GL=`uniform vec4 uTch,uWav;uniform float uLitG,uStr;float gwt(vec3 p){return uWav.x-40.*(1.-exp(-distance(p,uTch.xyz)*uTch.w/10.));}float gwc(vec3 p){float t=gwt(p);return uWav.w<=0.?0.:smoothstep(0.,6.,t)*smoothstep(20.,6.,t)*uWav.z;}float gwg(vec3 p){return uWav.w<=0.?0.:smoothstep(0.,9.,gwt(p))*uWav.z;}float gwv(vec3 p){if(uWav.w<=0.)return 0.;float t=gwt(p),a=clamp(t/15.,0.,1.),b=clamp((t-15.)/27.,0.,1.);return a*a*a*(a*(a*6.-15.)+10.)*mix(1.,.72,b*b*(3.-2.*b))*uWav.z;}\n`;
 const uni=(n,ks)=>({uTch:[...flower().slice(0,3),ks],uLitG:G.lit??1.3,uStr:sstep(.12,.85,rate(n)),uWav:[n-T.TCH-3,0,1-g5(...SINK,n),n>T.TCH?1:0]});
 let Pg=null;const progs=p=>{if(Pg&&Pg.of===p)return Pg;const alter=(q,nm,R,F=[])=>{const[a,b]=gl.getAttachedShaders(q.p),vs0=gl.getShaderParameter(a,gl.SHADER_TYPE)===gl.VERTEX_SHADER,src=[vs0?a:b,vs0?b:a].map(s=>gl.getShaderSource(s));let v=src[0];for(const[x,y]of R){if(v.split(x).length!==2)throw Error('69zh: '+x);v=v.replace(x,()=>y);}let w=src[1].slice(FS_HEAD.length);for(const[x,y]of F){if(w.split(x).length!==2)throw Error('69zh: '+x);w=w.replace(x,()=>y);}const ins=s=>{const k=s.lastIndexOf('void main(){');return s.slice(0,k)+GL+s.slice(k);};return new Prog(nm,F.length?ins(w):w,F.length?v:ins(v));};
  // the floor and the roots take on the violet light as the wave goes over them
  Pg={...p,of:p,
   gnd:alter(p.gnd,'gwgnd',[],[['c+=a*nearL(vW,n,distance(vW,uEye)*uKs);','c+=a*nearL(vW,n,distance(vW,uEye)*uKs);{float g=gwg(vW);c*=mix(vec3(1.),vec3(.80,.42,.95),.8*g);c+=mix(a,vec3(dot(a,vec3(.4))),.75)*vec3(.78,.17,1.25)*uLitG*(.85*g+1.1*gwc(vW))*max(n.y*.6+.4,0.);}']]),
   wod:alter(p.wod,'gwwod',[],[['c+=(a+.012)*nearL(vW,n,d*uKs)*(1.1+2.4*cv);','c+=(a+.012)*nearL(vW,n,d*uKs)*(1.1+2.4*cv);{float g=gwv(vW);c+=(a+.012)*vec3(.66,.24,1.15)*uLitG*(.75*g+.7*gwc(vW));}'],/* close by the furrows are drawn out along her way: they stand for speed. While the clock is slow the bark has its own even grain there */['float hw=smoothstep(.20,.72,f1.r*.62+f3.r*.38)','if(uStr<1.){f1=mix(mix(texture(uBark,vec2(q.x*.9,q.z*.8)),texture(uBark,vec2(q.y*.9+.4,q.z*.8)),k1),f1,uStr);f2=mix(mix(texture(uMoss,vec2(q.x*.55,q.z*.5)),texture(uMoss,vec2(q.y*.55+.3,q.z*.5)),k1),f2,uStr);f3=mix(mix(texture(uBark,vec2(q.x*2.9,q.z*2.6)),texture(uBark,vec2(q.y*2.9+.7,q.z*2.6)),k1),f3,uStr);}float hw=smoothstep(.20,.72,f1.r*.62+f3.r*.38)']]),
   lil:alter(p.lil,'gwlil',[['vec2 q=vec2(c*aP.x','float gw=gwv(iP.xyz);bool one=distance(iP.xyz,uTch.xyz)<.01;vec3 op=mix(vec3(1.),one?vec3(1.55,mix(.66,1.25,aB.z),1.22):vec3(1.22,mix(.86,1.14,aB.z),1.10),gw);vec2 q=vec2(c*aP.x'],['(x*q.x+u*aP.y+w*q.y)*iP.w*.5','(x*q.x*op.x+u*aP.y*op.y+w*q.y*op.x)*op.z*iP.w*.5+uLea*(one?aP.y*aP.y:0.)'],['vC=a*uGain*','vC=(a+vec3(.16,.10,.30)*gw*(1.-e))*uGain*(1.+(one?2.6:2.1)*gw)*'],['uniform float uGain;','uniform float uGain;uniform vec3 uLea;']]),
   glo:alter(p.glo,'gwglo',[['*iC.rgb*','*(l<.01?1.+4.5*gwv(a):1.)*iC.rgb*']]),
   cov:alter(p.cov,'gwcov',[['uGlow*iC.y','uGlow*(1.+3.*gwv(iP.xyz))*iC.y']])};
  // small ones that the light wakes are drawn together with the flowers of the wood: in their list only while these are being drawn
  const lu=Pg.lil.use,gu=Pg.glo.use;let keep=null;Pg.lil.use=function(v){const n=at(),m=L_.room(2).J().fl[1];if(n>T.TCH&&v.uWav&&!keep){keep=[m,m.list];m.list=[...m.list,...young().map(a=>[a[0],a[1],a[2],a[3]*grown(a,n),...a.slice(4,8)]).filter(a=>a[3]>.004)];}return lu.call(this,v);};
  Pg.glo.use=function(v){if(keep){keep[0].list=keep[1];keep=null;}return gu.call(this,v);};return Pg;};
 // [x,y,z,size,tilt x,z,spin,tone,distance from the flower she touches (m),chance]
 let yg=null;const young=()=>yg||=(()=>{const r=L_.room(2),L=[],q=flower(),c=camAt(X(70)),ks=c.ks,rt=V.norm([c.w[0],0,c.w[2]]),fw=V.norm([-c.w[8],0,-c.w[10]]),W=[];for(let x=8;x<40;x++)W.push(camAt(x).pos);const e=LAY.cut('L',0,1),S=LAY.place('L').s;
  for(let i=0;i<2400&&L.length<130;i++){const h=s=>hs(i+5000,s),z=2.4+22*h(1)**1.5,x=(h(2)-.5)*2*(2.4+z*.60),p=V.add(c.pos,V.add(V.mul(rt,x/ks),V.mul(fw,z/ks)));p[1]=r.F.at(p[0],p[2]);const dm=Math.min(...W.map(w=>Math.hypot(w[0]-p[0],w[2]-p[2])*ks));if((e[2]-e[0]*p[0]-e[1]*p[2])*S<5||dm<.40||L.some(a=>Math.hypot(a[0]-p[0],a[2]-p[2])*ks<.62)||r.J().fl.some(m=>m.list.some(a=>Math.hypot(a[0]-p[0],a[2]-p[2])*ks<.8)))continue;
   L.push([p[0],p[1]-.01,p[2],(.26+.34*h(3)**1.6)*mix(.55,1,sstep(.4,1.3,dm))/ks,(h(4)-.5)*.5,(h(5)-.5)*.5,TAU*h(6),.05+.5*h(7)**2,Math.hypot(...V.sub(p,q.slice(0,3)))*ks,h(8)]);}return L;})();G.young=young;
 const grown=(a,n)=>g5(0,24,n-T.TCH-3-arr(a[8]))*(1-g5(SINK[0]+12*a[9],SINK[1],n));
 const E=WOODEDGE,pr0=G.pr0||=E.progs,un0=G.un0||=E.uni,ne0=G.ne0||=E.near;
 E.progs=function(p){const q=pr0.call(this,p),n=at();return n==null||n<=0?q:progs(q);};
 E.uni=function(i,cam){const u=un0.call(this,i,cam),n=at();if(n==null||n<=0||i!==2)return u;const q=flower(),c=camAt(X(n)),l=V.mul([c.w[0],0,c.w[2]],-.16/c.ks*hump(24,T.TCH-2,T.TCH+8,T.TCH+30,n));return{...u,...uni(n,cam.ks),uLea:l};};
 E.near=function(i,pos,ks){const o=ne0.call(this,i,pos,ks),n=at();if(n==null||n<=T.TCH||i!==2)return o;const q=flower();for(let k=0;k<6;k++){const j=k*4,d=Math.hypot(o.uNfl[j]-q[0],o.uNfl[j+1]-q[1],o.uNfl[j+2]-q[2])*ks;o.uNfl[j+3]*=1+3.2*wave(d,n);}return o;};
 // ---- light on her: the flower she touched, close by
 const T2=TOUCH2,lan0=G.lan0||=T2.lanLight,lams0=G.lams0||=T2.lanterns,dust0=G.dust0||=T2.dust;
 T2.lanLight=(f,it,L)=>{lan0(f,it,L);const n=at();if(n==null||n<8||!it.q||it.q.k!=='L')return;const x=f-F0,c=camAt(x),k=(.10*g5(10,40,n)+.62*wave(0,n))*back(86,n,130),p=M.pt(it.cam.w,V.add(toR(c,mark()),[0,.10,.10]));L.uPt=[...p,.10,0,0,0,0,0,0,0,0];L.uPtC=[.62*k,.34*k,1.05*k,0,0,0,0,0,0];};
 // ---- points of light: [x,y,z, radius | x,y,z one shutter earlier, core | colour, strength]
 let prog=null,vao=null,buf=null;const dots=(L,cam,rt)=>{if(!L.length)return;const g=gl;prog||=new Prog('gwdots',`in vec2 q;in float vL,vK;in vec3 vC;layout(location=0)out vec4 o;void main(){float d=length(vec2(max(abs(q.x)-vL,0.),q.y));if(d>1.)discard;float e=1.-d*d,h=e*e*e*.10+.16*pow(max(1.-d,0.),4.),c=vK>0.?1.-smoothstep(vK*.45,vK,d):0.;o=vec4(vC*h+(vC+vec3(.28)*dot(vC,vec3(.33)))*c*2.2,0.);}`,`#version 300 es
layout(location=0)in vec4 aA;layout(location=1)in vec4 aB;layout(location=2)in vec4 aC;uniform mat4 uVP;uniform vec2 uFA;out vec2 q;out float vL,vK;out vec3 vC;
void main(){vec2 aQ=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec4 a=uVP*vec4(aA.xyz,1.),b=uVP*vec4(aB.xyz,1.);if(a.w<.06||b.w<.06){gl_Position=vec4(2.,2.,2.,1.);return;}vec2 A=a.xy/a.w*vec2(uFA.y,1.),B=b.xy/b.w*vec2(uFA.y,1.),d=B-A;float l=length(d),R=aA.w*uFA.x/min(a.w,b.w);vec2 x=l>1e-5?d/l:vec2(1,0),y=vec2(-x.y,x.x);float h=l*.5/R;vL=h;q=aQ*vec2(h+1.,1.);vK=aB.w;vC=aC.rgb*aC.w*pow(1./(1.+h*2.2),.75)*smoothstep(.10,.45,min(a.w,b.w));
 vec2 p=(A+B)*.5+(x*q.x+y*q.y)*R;float t=clamp(aQ.x*.5+.5,0.,1.);gl_Position=vec4(p/vec2(uFA.y,1.),mix(a.z/a.w,b.z/b.w,t),1.);}`);
  if(!vao){vao=g.createVertexArray();buf=g.createBuffer();g.bindVertexArray(vao);g.bindBuffer(g.ARRAY_BUFFER,buf);for(let i=0;i<3;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,48,i*16);g.vertexAttribDivisor(i,1);}}
  g.bindVertexArray(vao);g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,new Float32Array(L.flat()),g.DYNAMIC_DRAW);g.drawBuffers([g.COLOR_ATTACHMENT0,g.NONE]);const cf=g.isEnabled(g.CULL_FACE);g.disable(g.CULL_FACE);g.enable(g.DEPTH_TEST);g.depthMask(false);blendPre();prog.use({uVP:cam.vp,uFA:[cam.F,W/H]});g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,L.length);g.disable(g.BLEND);g.depthMask(true);if(cf)g.enable(g.CULL_FACE);g.drawBuffers(rt.at);g.bindVertexArray(null);};
 // seeds: every flower the light reaches lets some go. They rise, spread and drift, and stay behind in the wood
 const PINK=[1,.42,1],ICE=[.55,.80,1];
 const seeds=(n,ks)=>{const L=[],q=flower(),R=L_.room(2).J().fl.flatMap(m=>m.list);R.forEach((a,j)=>{const one=a===q,d=Math.hypot(a[0]-q[0],a[1]-q[1],a[2]-q[2])*ks;if(d>34)return;const N=one?46:14,t0=T.TCH+3+arr(d);for(let i=0;i<N;i++){const h=s=>hs(j*97+i+300,s),u=n-t0-(one?16:12)*h(1);if(u<=0)continue;
   const e=1-Math.exp(-u/16),w=TAU*h(2),r=(.10+.34*h(3))*e+.004*u*h(4),y=a[3]*ks*.24+(one?.30:.42)*e*h(5)+(.004+.011*h(6))*u;
   L.push([a,[(Math.cos(w)*r+.03*Math.sin(u*.10+h(7)*6)*e)/ks,y/ks,(Math.sin(w)*r+.03*Math.cos(u*.09+h(8)*6)*e)/ks],(.030+.028*h(9))/ks*min(1,.35+u/10),V.mix(PINK,ICE,h(10)),(.55+.35*Math.sin(u*.16+h(11)*6))*g5(0,8,u)*(1-g5(SINK[0]+10*h(12),SINK[1]+4,n))]);}});return L;};
 T2.lanterns=function(f,cam,pc,ks,rt){lams0.apply(this,arguments);const n=at();if(n==null||n<=T.TCH||f<2950.5)return;const dc=V.sub(cam.pos,pc.pos);dots(young().map(a=>[a[0],a[1]+a[3]*.25,a[2],a[3]*1.25,a[0],a[1]+a[3]*.25,a[2],0,...PINK,.9*grown(a,n)*sstep(1.1,3.2,V.len(V.sub(a.slice(0,3),cam.pos))*ks)]).filter(a=>a[11]>.004).map(a=>{const v=V.add(a.slice(4,7),dc);return[...a.slice(0,4),...v,...a.slice(7)];}),cam,rt);dots(seeds(n,ks).filter(s=>s[4]>.004).map(([a,o,r,c,k])=>{const p=[a[0]+o[0],a[1]+o[1],a[2]+o[2]];return[...p,r,...V.add(p,dc),.20,...c,1.5*k];}),cam,rt);};
 // ---- the one seed: from the flower to the cat's nose, up past it and away over her head (in her space)
 const SEED=[[72,.36,.30,.34],[80,.24,.22,.54],[86,.155,.235,.600],[92,.140,.300,.590],[98,.150,.420,.540],[106,.20,.72,.36],[114,.26,1.20,.0],[124,.34,2.2,-.7],[134,.4,3.4,-1.6]],S0=T.TCH+7;
 const seedAt=(it,n)=>{const m=M.invRigid(it.m),w=g5(S0,74,n);let p=n>=72?spline(SEED,n).slice(0,3):SEED[0].slice(1);if(w<1){const c=camAt(X(S0)),s=M.pt(M.invRigid(poseM(riderPose(F0+X(S0)))),toR(c,mark()));p=V.mix(s,p,w);p[1]+=.16*Math.sin(PI*w);}return V.add(p,[.010*Math.sin(n*.31),.012*Math.sin(n*.23+1),0]);};
 T2.dust=function(f,cam,pc,rt){dust0.apply(this,arguments);const n=at(),it=G.it;if(n==null||n<=S0||n>=134||!it||!it.q||it.q.k!=='L')return;const k=g5(S0,S0+8,n),L=[],p=M.pt(it.m,seedAt(it,n));L.push([...p,.135,...M.pt(it.m,seedAt(it,n-.5)),.14,...V.mix(PINK,ICE,.45),1.25*k]);for(let i=1;i<36;i++){const u=n-i*.4;if(u>S0)L.push([...M.pt(it.m,seedAt(it,u)),.045*(1-i/48),...M.pt(it.m,seedAt(it,u-.4)),0,...PINK,.50*k*(1-i/36)**1.5]);}dots(L,cam,rt);};
 // ---- the cat looks after it. Asked by its own clock (cl)
 const icl=c=>{let a=0,b=T.N;for(let i=0;i<30;i++){const m=(a+b)/2;cl(m)<c?a=m:b=m;}return(a+b)/2;};
 G.cat=(mv,f,it)=>{if(!on()||!it.q||it.q.k!=='L'||f<=F0)return mv;const n=icl(f-F0),l=hump(70,82,112,130,n);if(l<=0)return mv;const p=seedAt(it,clamp(n-1.2,70,116)),h=V.sub(p,[-.02,.235,.735]),yw=clamp(Math.atan2(h[0],-h[2]),.10,1.25),up=clamp(Math.atan2(h[1],Math.hypot(h[0],h[2])),-.25,.80);
  return{...mv,hy:mix(mv.hy,yw,l),far:.1,hp:mix(mv.hp,up,l),bl:mv.bl*(1-l),ex:mv.ex*(1-l),ey:mv.ey*(1-l),eR:mix(mv.eR,-.12,l),eL:mix(mv.eL,-.12,l)};};
 if(!G.catOn){G.catOn=1;CATACT.push((mv,f,it)=>GAMEGLOW.cat(mv,f,it));}
}
