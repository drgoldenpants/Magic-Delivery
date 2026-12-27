// ---------- the game "Magic Delivery": the living picture of the start page and the way from it into the flight ----------
// start_loop  240 pictures that repeat for ever: she stands on the lane before the farm in the light of film picture 0, waves, lets her arm sink, looks round to the cat at her feet and lifts her hand again
// start_go    from loop picture 0 in one shot to film picture 0 (that picture itself is the film's)
// Everything is the scene of the take-off (leg T, 38d_takeoff.js) drawn with its clock GO pictures early: loop picture n shows its picture 7500-GO+n, so start_go is nothing but this clock running on.
// How the world comes round: in its first 100 pictures every moving thing goes softly over from what it does now to what it did N pictures ago, so picture N is picture 0. Not two pictures laid over each other (that would show double),
// but the lean of every blade, the corners of every cloth half way between; only smoke and clouds, which have no edge, are laid over each other. Pond, far mist and the life in the clouds stand still in the loop and wake in start_go.
// Nothing here is alive in the film: `on` is null there, and the shaders are given a second clock whose weight is 0.
{
const N=240,GO=150,F0=7500,S0=F0-GO,T=SCENES.T,g5=NIGHTFALL.g5,wave=(n,k,p=0)=>Math.sin(TAU*k*n/N+p);
const PEEK=()=>Object.prototype.hasOwnProperty.call(gl,'drawArrays');   // somebody only asks for her pose: nothing is drawn
let on=null;   // {n: loop picture, or null; m: pictures since the loop's picture 0; s: weight of what was N pictures ago}
const WIND=LIVESKY.WIND,SIZE=25.6;
// slow(m): a clock that stands still at m=0 and runs like the film's at GO, where both show the same; rate goes up as u*u*(3-2u)
const slow=m=>{const u=clamp(m/GO,0,1);return m>=GO?m-GO:-GO*(.5-u*u*u+u*u*u*u/2);},DR=.3,drift=m=>DR*(m-GO)+(1-DR)*still(),still=()=>on.n==null?slow(on.m):-GO/2,rate=()=>on.n==null?slow(on.m+.5)-slow(on.m-.5):0;   // drift: the clouds draw at a third of their pace in the loop
// ---- shaders: a second clock. uLp: seconds back, weight, clock of what stands still (0: none) | uLq: the shadows of the clouds that stood here before: shift, weight
if(typeof location!=='undefined'&&/headless/.test(location.search)){const own=shader,HD='uniform vec4 uLp;uniform vec3 uLq;float lps(float k,float a){return mix(sin(a),sin(a-k*uLp.x),uLp.y);}float lpc(float k,float a){return mix(cos(a),cos(a-k*uLp.x),uLp.y);}\n';
 shader=function(type,s,name){const nm=(name||'').split('.')[0];let q=s;
  if(/^(gust|gblade|gflower|gleaf|gleafd|gwood|tland|tdew|tcrop|pwater|plitter)$/.test(nm)){
   q=q.replace(/float breeze\(([^}]*\})/,'float breeze1($1float breeze(vec2 p,float t){return mix(breeze1(p,t),breeze1(p,t-uLp.x),uLp.y);}');
   q=q.replace(/\b(sin|cos)\(uT\*(\d*\.?\d+)/g,(a,f,k)=>'lp'+f[0]+'('+(k.includes('.')?k:k+'.')+',uT*'+k);
   q=q.replace('sin(dot(iP.xz,vec2(.21,.14))-uT*3.1','lps(-3.1,dot(iP.xz,vec2(.21,.14))-uT*3.1')
    .replace('n2(g*26.+vec2(t*.9,0.))','mix(n2(g*26.+vec2(t*.9,0.)),n2(g*26.+vec2((t-uLp.x)*.9,0.)),uLp.y)').replace('n2(g*26.+vec2(7.,t*.8))','mix(n2(g*26.+vec2(7.,t*.8)),n2(g*26.+vec2(7.,(t-uLp.x)*.8)),uLp.y)')
    .replace(/uT\*\.0(04|2)/g,'(uLp.z>0.?uLp.z:uT)*.0$1');}
  if(nm==='tline')q=q.replace(/void main\(\)[\s\S]*/,m=>m.replace(/\buT\b/g,'(uLp.z>0.?uLp.z:uT)'));
  if(q.includes('float lvSun(vec2 p){'))q=q.replace(/float lvSun\(vec2 p\)\{[^}]*\}/,'float lvSun(vec2 p){if(uLvW.w<=0.)return 1.;vec2 q=vec2(dot(uLvR.xy,p),dot(uLvR.zw,p))*uLvW.z+uLvW.xy;return 1.-uLvW.w*mix(textureLod(uLvD,q,0.).r,textureLod(uLvD,q+uLq.xy,0.).r,uLq.z);}');
  if(q!==s)q=q.replace(/(precision highp float;)/,'$1'+HD);return own(type,q,name);};}
// the buffer with the lean of every plant is filled by a program of its own (GUST, 38i), which knows only the film's clock: it is handed the second one as it starts
{const own=GUST.blow;GUST.blow=function(L,U){if(!on)return own.call(this,L,U);const b=gl.beginTransformFeedback;gl.beginTransformFeedback=function(m){const p=gl.getParameter(gl.CURRENT_PROGRAM);gl.uniform4fv(gl.getUniformLocation(p,'uLp'),lp());return b.call(gl,m);};try{return own.call(this,L,U);}finally{delete gl.beginTransformFeedback;}};}
const lp=()=>[N/FPS,on.s,(F0+still())/FPS,0];
// ---- the sky: which picture of the weather it is goes by two clocks, one for the life of the clouds, one for their way
{let A=null,B=null,P=null;   // the sky keeps its picture under n+'|'...: here the same life under another key
 const at=(fn,d)=>{const t=LIVESKY.t0;LIVESKY.t0=t+(d-still())/FPS;try{return fn();}finally{LIVESKY.t0=t;}},uni=LIVESKY.uni,shade=LIVESKY.shade;
 let K=null;const n_=()=>{const v=still();if(!K||K.v!==v){K={v,o:null};K.o={[Symbol.toPrimitive]:h=>h==='number'?v:K.k};}return K.o;};   // one object as long as the life stands still: the bodies are worked out once
 let last=null;
 LIVESKY.uni=(id,c,n)=>{if(!on||id!=='A'||PEEK()||!JOURNEY)return uni(id,c,n);const o=n_(),d=drift(on.m),key=d+'/'+on.c+'/'+c.pos.map(v=>v.toFixed(5))+c.w.slice(0,12).map(v=>v.toFixed(6)),s=on.c;if(last&&last.key===key&&last.w===W)return last.u;
  K.k=key+'a';LIVESKY.volume(o,'A',sun());let u=at(()=>uni(id,c,o),d);
  if(s>0){const vp=gl.getParameter(gl.VIEWPORT),fb=gl.getParameter(gl.FRAMEBUFFER_BINDING),dw=[gl.DEPTH_TEST,gl.BLEND].map(k=>gl.isEnabled(k)),w=Math.round(W*LIVESKY.SC),h=Math.round(H*LIVESKY.SC);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
   if(!A||A.w!==w||A.h!==h){A=new RT(w,h);B=new RT(w,h);}P||=new Prog('startsky','in vec2 uv;uniform sampler2D uA,uB;uniform float uK;out vec4 o;void main(){o=mix(textureLod(uA,uv,0.),textureLod(uB,uv,0.),uK);}');
   A.bind();fsq(P,{uA:u.uLvT,uB:u.uLvT,uK:0});K.k=key+'b';gl.bindFramebuffer(gl.FRAMEBUFFER,fb);const b=at(()=>uni(id,c,o),d-DR*N);B.bind();fsq(P,{uA:A.tex[0],uB:b.uLvT,uK:s});u={...u,uLvT:B.tex[0]};gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(...vp);[gl.DEPTH_TEST,gl.BLEND].forEach((k,i)=>dw[i]&&gl.enable(k));}
  last={key,w:W,u};return u;};
 const sun=()=>{const a=rad(-38),e=rad(50);return[sin(a)*cos(e),sin(e),-cos(a)*cos(e)];};   // LOOK.A (29_live_sky.js)
 LIVESKY.shade=(id,n,k=1,mt=null)=>{if(!on||PEEK())return shade(id,n,k,mt);const u=at(()=>shade(id,n_(),k,mt),drift(on.m)),b=DR*N/FPS/SIZE;return{...u,uLp:lp(),uLq:[b*WIND[0],b*WIND[1],on.c]};};}
// ---- the farm: washing, hens, shutters half way between now and N pictures ago; the smoke of both
{const build=FARM.build,draw=FARM.draw;
 const both=(o,fn,f,make)=>{const s=o.set,take=g=>{let r=null;o.set=x=>(r=x,o);try{fn(g);}finally{o.set=s;}return r;};const a=take(f),b=take(f-N);return make(a,b);};
 FARM.build=function(f,U){if(!on||!(on.s>0))return build.call(this,f,U);const s=on.s,x=both(this.dyn,g=>build.call(this,g,U),f,(a,b)=>{if(a.length!==b.length)throw Error('start: the farm has other corners');for(let i=0;i<a.length;i+=13)for(const k of[0,1,2,3,4,5,10,11,12])a[i+k]+=(b[i+k]-a[i+k])*s;return a;});this.dyn.set(x);};
 FARM.draw=function(f,U){if(!on||!(on.s>0))return draw.call(this,f,U);const o=this.sm,s=o.set,w=on.s;o.set=function(a){const b=FARM.smoke(f-N),q=new Float32Array(a.length+b.length);q.set(a);q.set(b,a.length);for(let i=6;i<q.length;i+=8)q[i]*=i<a.length?1-w:w;return s.call(this,q);};try{return draw.call(this,f,U);}finally{o.set=s;}};}
// ---- what is far off and stands still in the loop
{const b=ALP.base,a=ALP.air,c=CROSS.draw;ALP.base=(f,fp,...r)=>{if(!on)return b(f,fp,...r);const q=F0+still();return b(q,q-.45*rate(),...r);};
 ALP.air=(f,fp,...r)=>{if(!on)return a(f,fp,...r);const q=F0+still();return a(q,q-.45*rate(),...r);};
 CROSS.draw=function(f,...r){return c.call(this,on?F0+still():f,...r);};}
// ---- she. Her pose is that of the goodbye at the end of the film (NIGHTFALL 27z, WAVE 27zz), told by a clock X (pictures since WAVE.at) that goes to and fro: from the wave the arm sinks, she rests, and the same way back it rises again
const KX=[[0,92],[30,122],[62,154],[92,184],[114,202],[126,205],[166,205],[178,196],[200,152],[214,118],[226,95],[232,88],[236,88.6],[240,92]];
let XT=null;const X_=n=>{if(!XT){const raw=q=>{q=((q%N)+N)%N;let i=0;while(KX[i+1][0]<q)i++;const[a,x]=KX[i],[b,y]=KX[i+1];return mix(x,y,(q-a)/(b-a));};XT=[];for(let i=0;i<=2*N;i++){let s=0,w=0;for(let k=-24;k<=24;k++){const e=Math.exp(-.5*(k/9)**2);s+=e*raw((i+k)/2);w+=e;}XT.push(s/w);}}
 const x=(((n%N)+N)%N)*2,i=floor(x),u=x-i,q=k=>XT[((i+k)%(2*N)+2*N)%(2*N)],a=q(-1),b=q(0),c=q(1),d=q(2);return b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)));};
const hump=(a,b,c,d,x)=>g5(a,b,x)*(1-g5(c,d,x)),bell=(c,w,x)=>Math.exp(-(((x-c)/w)**2)),TA=1/FPS/(TAU*2/N);
// at loop picture n (k: how much of what is only the loop's own): breath, a look down to the cat while the arm hangs, blinks
const own_=(P,n,k)=>{const l=hump(112,128,150,166,n)*k,b=wave(n,3);return{...P,lean:P.lean+k*.007*b,shrug:(P.shrug||0)+k*.0035*b,side:P.side+k*.006*wave(n,1,1),hyaw:P.hyaw+l*LK[0]+k*.03*wave(n,2,.5),hpitch:P.hpitch+l*LK[1]+k*.012*wave(n,3,2),hroll:P.hroll+l*LK[2]+k*.015*wave(n,1,2)};};
const LK=[.42,.20,.05];
const stand=(it,X,n,k,cam)=>{const W=NIGHTFALL,F=WAVE.at+X,cl=q=>W.act(W.calm(q)),g=cl(F),g0=cl(F-.5);it.takeoff=1;it.land=g;it.land0=g0;it.P=W.pose(g);it.P0=W.pose(g0);it.m=W.body(g);it.pm=W.body(g0);
 const sw=k*(9*wave(n,2)+5*wave(n,3,1));it.f=640+(F-9000)*.30+sw*.3;it.f0=it.f-.15;it.free=W.g5(9150,9200,g);it.clothx=W.cloth(g+sw,it);
 {const b=it.broom||BROOM0,q=b.bq.slice();q[2]=(q[2]??1)*.02;it.broom={...b,bq:q};}
 WAVE.on(it,F);it.P=own_(it.P,n,k);it.P0=own_(it.P0,n-.5,k);const bl=max(bell(121,2,n),bell(158,2,n),bell(20,2,n))*k,look=hump(112,120,152,160,n)*k;it.look.lid=max(it.look.lid,.97*bl);it.look.gaze={cam:max(.001,it.look.gaze.cam*(1-.95*look))};};
const dayLook=it=>{const l=RLOOK.I(2208,it.q);it.look={...it.look,...l,gaze:it.look.gaze,cat:it.look.cat,bow:[.52,.12,.11],amb:[1.10,1.08,1.10],key:[...V.norm([-.42,.72,.55]),KEY,...l.key.slice(4)]};};
let KEY=3.4;
// the cat: the sitting figure of the same goodbye; its own clock goes softly to and fro (tail), the rest comes from the loop
const CATF=n=>9420+34*wave(n,1)+8*wave(n,2,1);
const catAt=n=>{const up=hump(118,132,168,186,n),nod=wave(n,2,.7),s=NIGHTCAT.sitting(CATF(n),c=>({...c,hy:mix(EYE[0]+.05*nod,-1.10,up),hp:mix(EYE[1]+.03*wave(n,1,2),.60,up),hr:.10*bell(80,22,n)-.10*up,ex:mix(.05*nod,-.35,up),ey:.15*up,sq:.012*wave(n,4),lz:.012*wave(n,2,2),lx:0,
  bl:max(bell(46,2.4,n),bell(112,2.4,n),bell(206,2.4,n)),eR:.62*bell(60,4,n)+.5*bell(150,4,n)+.3*bell(66,4,n),eL:.55*bell(96,4,n)+.4*bell(215,4,n)}));s.paw=null;return s;};
const EYE=[.10,.30];
let itL=null;
{const own=T.item;T.item=function(f,cam,pc,t){if(!on)return own.call(this,f,cam,pc,t);const n=on.n??on.m,it=riderItem(715,cam,pc,t);it.t=S0/FPS+TA*wave(n,2);stand(it,X_(n),n,1,cam);dayLook2(it);it.eyeb=1;it.stcat=[catAt(n),catAt(n-.5)];return it;};}
const dayLook2=it=>{const g=it.look.gaze,l=it.look.lid;dayLook(it);it.look.gaze=g;it.look.lid=l;};
{const own=TAKEOFF.cam;TAKEOFF.cam=f=>{if(!on||f>F0+1)return own(f);const k=[SWING,CAMX,CAMO];SWING=CAMX=CAMO=null;try{return EY.c||=(()=>{const p=EY.p,d=V.norm(V.sub(EY.t,p));return mkCam(M.mul(M.ry(-Math.atan2(d[0],-d[2])),M.rx(Math.asin(d[1]))),p,EY.F,.05,60000);})();}finally{[SWING,CAMX,CAMO]=k;}};}
const EY=window.EYT={p:[.46,1.27,2.38],t:[-.13,.90,-.2],F:1.62};
{const own=TAKEOFF.pos;TAKEOFF.pos=f=>on&&f<=F0?[0,99,900]:own(f);}
// the cat on the ground
{const own=CATR.update;CATR.update=function(cat,it,O,O0){if(!it.stcat)return own.call(this,cat,it,O,O0);CATR.force=(c,i)=>CATR.move(it.stcat[0],M.invRigid(it.m));try{return own.call(this,cat,it,O,O0);}finally{CATR.force=null;}};}
// their shadow on the lane: she and the cat are drawn into the shadows of the glade
{const own=FARM.shade;let I=null;FARM.shade=function(){own.call(this);if(!on||PEEK())return;const G=GLADE.init(),f=S0,cam=TAKEOFF.cam(f),it=T.item(f,cam,cam,f/FPS);riderUpdate(it);it.sunEye=V.mad([0,.2,.2],M.dir(M.invRigid(it.m),TAKEOFF.light(0).uSun),9);
 gl.bindFramebuffer(gl.FRAMEBUFFER,G.sm.fb);gl.viewport(0,0,G.sm.s,G.sm.s);riderDepth(it,M.mul(G.M,it.m));gl.bindVertexArray(null);};}
// ---- the scene, drawn by its own clock
{const own=T.frame;T.frame=function(f,t,...r){const w=GAME.now,go=w&&w.id==='start_go';if(!w||!go&&w.id!=='start_loop'||JX&&JX.peek){const k=on;on=null;try{return own.call(this,f,t,...r);}finally{on=k;}}
  const n=w.n,m=go?n:((n%N)+N)%N,s=go?0:g5(0,100,m),back=s>=1,g=S0+m-(back?N:0);on={n:go?null:m,m,s:back?0:s,c:go?0:g5(8,N-20,m)};try{return own.call(this,g,g/FPS,...r);}finally{on=null;}};}
const draw=(v,opt,n)=>{const e=EYEBACK.on;try{drawFlight(v,{seed:floor((((n%N)+N)%N)*7)%997,...opt});}finally{EYEBACK.on=e;}};
GAME.add('start_loop',{B:0,N,v:()=>0,draw});GAME.add('start_go',{B:0,N:GO,v:()=>0,draw});
}
