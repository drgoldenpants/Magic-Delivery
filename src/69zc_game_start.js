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
// ---- shaders: a second clock. uLp: seconds back, weight, clock of what stands still (0: none), how much of the soft shadow under her is missing | uLq: the shadows of the clouds that stood here before: shift, weight
if(typeof location!=='undefined'&&/headless/.test(location.search)){const own=shader,HD='uniform vec4 uLp;uniform vec3 uLq;float lps(float k,float a){return mix(sin(a),sin(a-k*uLp.x),uLp.y);}float lpc(float k,float a){return mix(cos(a),cos(a-k*uLp.x),uLp.y);}\n';
 shader=function(type,s,name){const nm=(name||'').split('.')[0];let q=s;
  if(/^(gust|gblade|gflower|gleaf|gleafd|gwood|tland|tdew|tcrop|pwater|plitter)$/.test(nm)){
   q=q.replace(/float breeze\(([^}]*\})/,'float breeze1($1float breeze(vec2 p,float t){return mix(breeze1(p,t),breeze1(p,t-uLp.x),uLp.y);}');
   q=q.replace(/\b(sin|cos)\(uT\*(\d*\.?\d+)/g,(a,f,k)=>'lp'+f[0]+'('+(k.includes('.')?k:k+'.')+',uT*'+k);
   q=q.replace('sin(dot(iP.xz,vec2(.21,.14))-uT*3.1','lps(-3.1,dot(iP.xz,vec2(.21,.14))-uT*3.1')
    .replace('n2(g*26.+vec2(t*.9,0.))','mix(n2(g*26.+vec2(t*.9,0.)),n2(g*26.+vec2((t-uLp.x)*.9,0.)),uLp.y)').replace('n2(g*26.+vec2(7.,t*.8))','mix(n2(g*26.+vec2(7.,t*.8)),n2(g*26.+vec2(7.,(t-uLp.x)*.8)),uLp.y)')
    .replace(/uT\*\.0(04|2)/g,'(uLp.z>0.?uLp.z:uT)*.0$1');}
  q=q.replace('float herShade(vec2 g,vec3 her,vec3 sun){','float herShade1(vec2 g,vec3 her,vec3 sun){').replace(/(float herShade1[^}]*\})/,'$1float herShade(vec2 g,vec3 her,vec3 sun){return herShade1(g,her,sun)*(1.-uLp.w);}');
  if(nm==='tline')q=q.replace(/void main\(\)[\s\S]*/,m=>m.replace(/\buT\b/g,'(uLp.z>0.?uLp.z:uT)'));
  if(q.includes('float lvSun(vec2 p){'))q=q.replace(/float lvSun\(vec2 p\)\{[^}]*\}/,'float lvSun(vec2 p){if(uLvW.w<=0.)return 1.;vec2 q=vec2(dot(uLvR.xy,p),dot(uLvR.zw,p))*uLvW.z+uLvW.xy;return 1.-uLvW.w*mix(textureLod(uLvD,q,0.).r,textureLod(uLvD,q+uLq.xy,0.).r,uLq.z);}');
  if(q!==s)q=q.replace(/precision highp float;/.test(q)?/(precision highp float;)/:/(#version 300 es\s*\n)/,'$1'+HD);return own(type,q,name);};}
// the buffer with the lean of every plant is filled by a program of its own (GUST, 38i), which knows only the film's clock: it is handed the second one as it starts
{const own=GUST.blow;GUST.blow=function(L,U){if(!on&&!used)return own.call(this,L,U);const b=gl.beginTransformFeedback;gl.beginTransformFeedback=function(m){const p=gl.getParameter(gl.CURRENT_PROGRAM);gl.uniform4fv(gl.getUniformLocation(p,'uLp'),lp());return b.call(gl,m);};try{return own.call(this,L,U);}finally{delete gl.beginTransformFeedback;}};}
let used=false;   // a picture of the start has been drawn: the film's own pictures after it get the second clock taken away again
const lp=()=>!on?[0,0,0,0]:[N/FPS,on.s,(F0+still())/FPS,on.n==null?1-g5(60,GO,on.m):1];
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
 LIVESKY.shade=(id,n,k=1,mt=null)=>{if(!on||PEEK()){const u=shade(id,n,k,mt);return used&&!on?{...u,uLp:[0,0,0,0],uLq:[0,0,0]}:u;}const u=at(()=>shade(id,n_(),k,mt),drift(on.m)),b=DR*N/FPS/SIZE;return{...u,uLp:lp(),uLq:[b*WIND[0],b*WIND[1],on.c]};};}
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
const KX=[[0,92],[30,122],[62,154],[92,184],[114,202],[126,205],[158,205],[168,196],[182,164],[204,142],[214,118],[226,95],[232,88],[236,88.6],[240,92]];
let XT=null;const X_=n=>{if(!XT){const raw=q=>{q=((q%N)+N)%N;let i=0;while(KX[i+1][0]<q)i++;const[a,x]=KX[i],[b,y]=KX[i+1];return mix(x,y,(q-a)/(b-a));};XT=[];for(let i=0;i<=2*N;i++){let s=0,w=0;for(let k=-24;k<=24;k++){const e=Math.exp(-.5*(k/9)**2);s+=e*raw((i+k)/2);w+=e;}XT.push(s/w);}}
 const x=(((n%N)+N)%N)*2,i=floor(x),u=x-i,q=k=>XT[((i+k)%(2*N)+2*N)%(2*N)],a=q(-1),b=q(0),c=q(1),d=q(2);return b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)));};
const hump=(a,b,c,d,x)=>g5(a,b,x)*(1-g5(c,d,x)),bell=(c,w,x)=>Math.exp(-(((x-c)/w)**2)),TA=1/FPS/(TAU*2/N);
// at loop picture n (k: how much of what is only the loop's own): breath, a look down to the cat while the arm hangs, blinks
const LK=[.42,.20,.05];
const own_=(P,n,k)=>{const l=hump(112,128,150,166,n)*k,b=wave(n,3);return{...P,lean:P.lean+k*.007*b,shrug:(P.shrug||0)+k*.0035*b,side:P.side+k*.006*wave(n,1,1),hyaw:P.hyaw+l*LK[0]+k*.03*wave(n,2,.5),hpitch:P.hpitch+l*LK[1]+k*.012*wave(n,3,2),hroll:P.hroll+l*LK[2]+k*.015*wave(n,1,2)};};
// F: picture of the leg of the landing she is in; g (and what clothes and shoes ask for, land) in its other clock. n: loop picture whose own small movements are added, k: how much of them
const cl=F=>NIGHTFALL.act(NIGHTFALL.calm(F)),NB=NIGHTFALL,HOLD=9168,rel=g=>g<HOLD?M.mul(NB.her(HOLD),M.mul(M.invRigid(NB.her(g)),NB.body(g))):NB.body(g);   // before HOLD the broom of the landing is still on its way down: here it waits in the air where it came to rest
const stand=(it,F,F1,n,k,land,land0)=>{const g=cl(F),g0=cl(F1);it.takeoff=1;it.land=min(g,land);it.land0=min(g0,land0);it.P=NB.pose(g);it.P0=NB.pose(g0);it.m=rel(g);it.pm=rel(g0);
 const sw=k*(9*wave(n,2)+5*wave(n,3,1));it.f=640+(F-9000)*.30+sw*.3;it.f0=it.f-.5*(F-F1)*.3-.0001;it.free=NB.g5(9150,9200,g);it.clothx=NB.cloth(g+sw,it);
 {const b=it.broom||BROOM0,q=b.bq.slice();q[2]=(q[2]??1)*.02;it.broom={...b,bq:q};}
 WAVE.on(it,F);it.P=own_(it.P,n,k);it.P0=own_(it.P0,n-.5,k);const bl=max(bell(121,2,n),bell(158,2,n),bell(20,2,n))*k,look=hump(112,120,152,160,n)*k;if(it.look.lid!=null)it.look.lid=max(it.look.lid,.97*bl);if(it.look.gaze&&it.look.gaze.cam!=null)it.look.gaze={cam:max(.001,it.look.gaze.cam*(1-.95*look))};};
const dayLook=(it,key)=>{const l=RLOOK.I(2208,it.q),{gaze,lid}=it.look;it.look={...it.look,...l,gaze,cat:it.look.cat,bow:[.52,.12,.11],face:[1.42,1.05,.95],amb:[.83,.84,.90],key:[...V.norm([-.88,.48,.32]),key,[1,.90,.76]]};if(lid!=null)it.look.lid=lid;};
// ---- start_go: the same goodbye and landing told backwards. She turns from the eye, the broom rises beside her into the air, she slides onto the stick and turns ahead; over the last pictures all of it goes over into the seat of the film
const line=(K,sg)=>{let R=null;const raw=m=>{if(m<=K[0][0])return K[0][1]+(m-K[0][0])*(K[1][1]-K[0][1])/(K[1][0]-K[0][0]);let i=0;while(i<K.length-2&&K[i+1][0]<m)i++;const[a,x]=K[i],[b,y]=K[i+1];return m>=b?y:mix(x,y,(m-a)/(b-a));};
 return m=>{let s=0,w=0;for(let k=-3*sg;k<=3*sg;k+=.5){const e=Math.exp(-.5*(k/sg)**2);s+=e*raw(m+k);w+=e;}return s/w;};};
let XG=null;const FG=m=>{XG||=line([[-8,-7.2],[3,2.7],[11,-6],[48,-76],[57,-100],[90,-172],[104,-189],[134,-251],[200,-251]],3);return WAVE.at+92+XG(m)+(X_(0)-92-XG(0))*(1-g5(0,20,m));};
const LAND=m=>m<90?1e9:mix(9216,9070,g5(90,146,m)),SEAT=m=>g5(100,GO-1,m);
const mixV=(a,b,k)=>typeof a==='number'&&typeof b==='number'?mix(a,b,k):Array.isArray(a)&&Array.isArray(b)?a.map((v,i)=>mix(v,b[i],k)):k<.5?a:b;
const mixP=(a,b,k)=>{const o={};for(const q of new Set([...Object.keys(a),...Object.keys(b)]))if(/^hand/.test(q))o[q]=null;else o[q]=a[q]==null||b[q]==null?(b[q]==null&&k<.97?a[q]:b[q]):mixV(a[q],b[q],k);
 const w=1-g5(.10,.95,k);if(w>0){const O=RIG.pose(o),J=RIGDATA;for(const s of['L','R']){const h=a['hand'+s],q=J['ha'+s],n=O[BONE['ha'+s]],to=(x,y)=>V.mix(x,y,w);if(h)o['hand'+s]={...h,p:to(M.pt(n,J['wr'+s]),h.p),a:V.norm(to(M.dir(n,q.slice(0,3)),h.a)),b:V.norm(to(M.dir(n,q.slice(4,7)),h.b))};}}return o;};
const mixM=(a,b,k)=>k<=0?a:k>=1?b:unquat(slerp(quat(a),quat(b),k),[12,13,14].map(i=>mix(a[i],b[i],k)));
const mixC=(a,b,k)=>{const two=(q,n)=>{const f=a[n],g=b[n];if(!f&&!g)return;q[n]=(x,...r)=>{const y=x.slice(),u=f&&f.call(a,x,...r)||x,v=g&&g.call(b,y,...r)||y;for(let i=0;i<x.length;i++)x[i]=mix(u[i],v[i],k);return x;};},q={...a};two(q,'dress');two(q,'hair');two(q,'bow');if(a.settle||b.settle)q.settle=(...r)=>{(k<.5?a:b).settle?.(...r);};return q;};
{const own=T.item;T.item=function(f,cam,pc,t){if(!on)return own.call(this,f,cam,pc,t);const it=riderItem(715,cam,pc,t);it.eyeb=1;
 if(on.n!=null){const n=on.n;stand(it,WAVE.at+X_(n),WAVE.at+X_(n-.5),n,1,1e9,1e9);dayLook(it,KEY);it.t=S0/FPS+TA*wave(n,2);it.stcat=[sitP(n),sitP(n-.5)];return it;}
 const m=on.m,k=1-g5(0,45,m),w=SEAT(m),w0=SEAT(m-.5);stand(it,FG(m),FG(m-.5),m,k,LAND(m),LAND(m-.5));dayLook(it,mix(KEY,5.6,g5(20,GO,m)));it.t=t;
 if(w>0){const q=own.call(this,f,cam,pc,t);q.cam=cam.film||cam;q.pcam=pc.film||pc;if(!PEEK()){if(JX)journeyRider(q);RIDEFEEL.apply(q);EYEBACK.her(q);}   // what the film does to her last of all before she is drawn
  it.P=mixP(it.P,q.P,w);it.P0=mixP(it.P0,q.P0,w0);it.m=mixM(it.m,q.m,w);it.pm=mixM(it.pm,q.pm,w0);if(w>=1){it.f=q.f;it.f0=q.f0;}else it.mix={b:q.f,t:w};it.clothx=mixC(it.clothx||{},q.clothx||{},w);it.free=(it.free||0)*(1-w);
  const a=it.broom||BROOM0,b=q.broom||BROOM0,o={};for(const e of new Set([...Object.keys(a),...Object.keys(b)]))o[e]=a[e]==null?b[e]:b[e]==null?a[e]:mixV(a[e],b[e],w);it.broom=o;const lk=it.look;it.look={...lk,...q.look};for(const e of['key','face','amb'])it.look[e]=lk[e].map((v,i)=>mixV(v,(q.look[e]||[1,1,1])[i],w));}
 it.stcat=[runP(m),runP(m-.5)];return it;};}
// ---- the cat. In the loop the sitting figure of the same goodbye; its own clock goes softly to and fro (tail), the rest comes from the loop
const KEY=4.8,EYE=[.10,.30],CATF=n=>9420+34*wave(n,1)+8*wave(n,2,1),full=p=>({...p,arch:p.arch*2.4,h:{...p.h,C:CATL.skull(p)},tail:CATL.links(p.tail),air:null});
const sitS=(n,k=1)=>{const up=hump(118,132,168,186,n),nod=wave(n,2,.7),s=NIGHTCAT.sitting(CATF(n),c=>({...c,hy:mix(EYE[0]+.05*nod,-1.10,up),hp:mix(EYE[1]+.03*wave(n,1,2),.60,up),hr:.10*bell(80,22,n)-.10*up,ex:mix(.05*nod,-.35,up),ey:.15*up,sq:.012*wave(n,4),lz:.012*wave(n,2,2),lx:0,
  bl:max(bell(46,2.4,n),bell(112,2.4,n),bell(206,2.4,n)),eR:.62*bell(60,4,n)+.5*bell(150,4,n)+.3*bell(66,4,n),eL:.55*bell(96,4,n)+.4*bell(215,4,n)}));s.paw=null;return s;};
const sitP=n=>{const s=sitS(n);return{p:CATL.whole(TAKECAT.joints(s)),s,w:1};};
// in start_go it gets up, slips off to the left past her and gallops ahead along the lane, turns there and stands where the film's gallop begins (CATL.run). The paws stay on their places while they carry it, as in 27e
const WAY=[[-.43,.27],[-.47,.47],[-.61,.58],[-.75,.42],[-.80,.02],[-.76,-.75],[-.66,-1.9],[-.46,-3.1],[-.34,-4.4],[-.34,-5.5],[-.50,-6.12],[-.72,-6.22],[-.795,-5.98]];
let TW=null;const tw=()=>TW||=(()=>{const o=[],n=WAY.length-1,q=k=>k<0?[-.46,.05]:k>n?[-.86,-5.74]:WAY[k];let l=0,z=null;for(let i=0;i<=n*24;i++){const u=min(i/24,n-1e-6),k=floor(u),t=u-k,[a,b,c,d]=[-1,0,1,2].map(e=>q(k+e)),p=[0,1].map(m=>.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t*t+(3*b[m]-a[m]-3*c[m]+d[m])*t*t*t));if(z)l+=Math.hypot(p[0]-z[0],p[1]-z[1]);z=p;o.push([l,...p]);}return o;})();
const pt=d=>{const L=tw(),e=L.at(-1)[0],x=clamp(d,0,e);let a=0,b=L.length-1;while(b-a>1){const m=a+b>>1;L[m][0]<=x?a=m:b=m;}const t=(x-L[a][0])/(L[b][0]-L[a][0]||1),s=d-x,h=d<0?[-.196,.98]:[-.26,.965];return[mix(L[a][1],L[b][1],t)+h[0]*s,mix(L[a][2],L[b][2],t)+h[1]*s];},
 dr=d=>{const a=pt(d-.09),b=pt(d+.09),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l];},gy=(x,z)=>NIGHTFALL.ground(x,z);
let DG=null;const dist=m=>{DG||=line([[0,0],[20,0],[34,.0607],[46,.171],[66,.421],[104,.90],[118,.982],[126,1],[200,1]],3.5);return DG(m)*tw().at(-1)[0];};
const lam=d=>{const e=tw().at(-1)[0];return mix(.34,1.05,g5(.2,2.2,d)*(1-g5(e-2.2,e-.5,d)));};let PT=null;const phi=d=>{PT||=(()=>{const a=[0];for(let i=0;i<1600;i++)a.push(a.at(-1)+.01/lam(-2+i*.01+.005));return a;})();const x=clamp((d+2)/.01,0,1599.99),i=floor(x);return mix(PT[i],PT[i+1],x-i);},
 back=p=>{let a=0,b=1600;while(b-a>1){const m=a+b>>1;PT[m]<=p?a=m:b=m;}return-2+.01*(a+clamp((p-PT[a])/(PT[b]-PT[a]||1),0,1));};
const DUTY=.34,PH=[.56,.46,0,.10],PAW=[[-.042,.105],[.042,.105],[-.046,-.100],[.046,-.100]],foot=(i,n)=>{const d=back(n+PH[i]+DUTY/2)+PAW[i][1],[x,z]=pt(d),[u,w]=dr(d),a=x-w*PAW[i][0],b=z+u*PAW[i][0];return[a,gy(a,b),b];};
const paw=(i,d)=>{const s=phi(d)-PH[i],n=floor(s),u=s-n;if(u<DUTY)return foot(i,n);const k=(u-DUTY)/(1-DUTY),a=foot(i,n),b=foot(i,n+1),e=k*k*(3-2*k),p=V.mix(a,b,e);p[1]+=(i<2?.080:.066)*clamp(lam(d))*sin(PI*min(1,k*1.08));return p;};
const gallop=m=>{const d=dist(m),[x,z]=pt(d),[u,w]=dr(d),sp=clamp((dist(m+.5)-dist(m-.5))/.115),ph=phi(d),go=clamp(sp*3),r=[-w,u],rest=i=>{const a=x+r[0]*PAW[i][0]+u*PAW[i][1],b=z+r[1]*PAW[i][0]+w*PAW[i][1];return[a,gy(a,b),b];},ga=cos(TAU*(ph-.02))*sp;
 return make_({c:[x,gy(x,z)+.150+sp*(.005+.028*sin(TAU*(ph-.28))),z],yaw:Math.atan2(u,-w),pit:.13*sin(TAU*(ph+.22))*sp,len:1-.17*ga,arch:.052*max(0,ga)-.008,paws:[0,1,2,3].map(i=>V.mix(rest(i),paw(i,d),go)),head:[0,-.06-.10*sp,0],reach:.012*sp,neck:-.012*sp,ears:.55*sp,
  tail:(tb,at,H)=>[tb,at(H,.02*sin(TAU*ph)*sp,.05-.015*sp,-.14),at(H,.04*sin(TAU*ph-1.2)*sp,.11-.05*sp+.035*sin(TAU*(ph-.3))*sp,-.20-.05*sp),at(H,.05*sin(TAU*ph-2.3)*sp,.19-.09*sp+.06*sin(TAU*(ph-.45))*sp,-.20-.11*sp)]});},make_=o=>TAKECAT.make(o);
const runP=m=>{const s=sitS(m),u=1-g5(4,24,m),v=g5(124,138,m);let p=u>=1?TAKECAT.joints(s):null;if(u>=1)return{p:CATL.whole(p),s,w:1};p=full(gallop(m));if(u>0)p=CATL.blend(p,CATL.whole(TAKECAT.joints(s)),u);if(v>0)p=CATL.blend(p,CATL.run(m<128?-16:m<140?(u=>12*(u**3-u**4/2)-16)((m-128)/12):m-GO),v);return{p,s,w:g5(0,.9,u),g:1};};
// (27e gives the cat a coat of its own when it first comes on: what is changed at the cat here is put back before the film's own cat and after the picture, or the film would leave that out)
let WAS=null;const asWas=()=>{if(!WAS)return;const[c,s]=WAS;for(const k of Object.keys(c))if(!(k in s))delete c[k];Object.assign(c,s);WAS=null;};
{const own=CATR.update;CATR.update=function(cat,it,O,O0){if(!it.stcat){asWas();return own.call(this,cat,it,O,O0);}if(!WAS){WAS=[cat,{...cat}];delete cat.draw;}const[a,b]=it.stcat,put=(c,m)=>{const i=M.invRigid(m),p=TAKECAT.into(c.p,i);if(p.h.C)p.h.C=M.pt(i,c.p.h.C);p.tail=c.p.tail.map(v=>M.pt(i,v));p.up=M.dir(i,[0,1,0]);if(c.w>0)p.cl={w:c.w,s:CATR.move(c.s,i)};return p;};
 return CATR.put(cat,put(a,it.m),put(b,it.pm||it.m),it.t);};}
// ---- the eye: it stands still in the loop and goes over to the film's own way
const EY={p:[.57,1.46,3.79],t:[-.09,.66,-.2],F:1.62};   // sky above for the title; on a phone only the middle of the picture is seen (.26 of its width) and the lower third lies under Start and the shop: she and the cat stand above it
{const own=TAKEOFF.cam;TAKEOFF.cam=f=>{if(!on||f>F0+1)return own(f);const k=[SWING,CAMX,CAMO],m=f-S0,w=on.n==null?g5(12,GO,m):0,e=w>0?own(f):null;SWING=CAMX=CAMO=null;
 try{const p=EY.p,d=V.norm(V.sub(EY.t,p)),a=M.mul(M.ry(-Math.atan2(d[0],-d[2])),M.rx(Math.asin(d[1])));if(!e)return mkCam(a,p,EY.F,.05,60000);const c=mkCam(unquat(slerp(quat(a),quat(e.w),w),[0,0,0]),V.mix(p,e.pos,w),mix(EY.F,e.F,w),.05,60000);c.film=e;return c;}finally{[SWING,CAMX,CAMO]=k;}};}
// their shadow on the lane: she and the cat are drawn into the shadows of the glade. In start_go this shadow sinks into the ground while the soft one the film lays under her comes up (uLp.w)
{const own=FARM.shade;FARM.shade=function(){own.call(this);if(!on||PEEK())return;const G=GLADE.init(),f=S0+on.m,go=on.n==null,cam=TAKEOFF.cam(go?f:S0),it=T.item(f,cam,cam,f/FPS);riderUpdate(it);it.sunEye=V.mad([0,.2,.2],M.dir(M.invRigid(it.m),TAKEOFF.light(0).uSun),9);
 gl.bindFramebuffer(gl.FRAMEBUFFER,G.sm.fb);gl.viewport(0,0,G.sm.s,G.sm.s);riderDepth(it,M.mul(G.M,M.mul(M.tr(0,go?-2.2*g5(70,146,on.m):0,0),it.m)));gl.bindVertexArray(null);};}
// ---- the meadow ends beside the film's eye (38i: a fan of 1.34 to both sides). This eye stands farther back: the rest of the round is sown here by the same rules, and stands only in these pictures
let SOWN=null;const sow=()=>{const Z=GLADE.init(),R=rng(7502),I=[],L=[[],[],[],[],[]],v=[],ii=[],N5=5,y=(x,z)=>TAKEOFF.ground(x,z)+PATHMAP.y(x,z),dens=r=>r<4?2300:mix(2300,1050,min(1,(r-4)/5)),
  at=(lo,r0,r1)=>{const r=Math.sqrt(r0*r0+R()*(r1*r1-r0*r0)),a=(lo+R()*(2.5-lo))*(R()<.5?-1:1);return[.3+sin(a)*r,2.4-cos(a)*r,r];};
 for(let r=1.5;r<8;r+=.25)for(let i=0,n=Math.round(dens(r)*1.16*((r+.25)**2-r*r));i<n;i++){const[x,z,rr]=at(1.34,r,r+.25),e=PATHMAP.edge0(x,z);if(e<0||e<.10&&R()>.62)continue;const cl=noise3(x*.55,3.3,z*.55)*.65+noise3(x*2.1,5.1,z*2.1)*.35,u=R(),pat=noise3(x*.16+4,2.2,z*.16),kd=R();
  I.push(x,y(x,z)-.004,z,max((.045+.20*Math.pow(cl,1.3)+.13*u*u)*mix(.36,1,sstep(-.10,.62,e)),.035+.045*u),R()*TAU,R(),clamp((pat-.25)*1.25+(R()-.5)*.42,0,1),kd<.055?1:kd<.13?2:0,mix(.0022,.0034,R())*Math.sqrt(2300/dens(rr)),R());}
 for(let i=0;i<3600;i++){const[x,z]=at(1.3,1.5,8),k=[0,0,1,2,3,3,4,4][floor(R()*8)];if(noise3(x*.42+k*17,k*3.1,z*.42)<[.58,.64,.62,.55,.52][k]||PATHMAP.edge0(x,z)<.05)continue;L[k].push(x,y(x,z)-.01,z,mix(.78,1.25,R()),R()*TAU,R(),R(),R());}
 for(let i=0;i<=N5;i++)v.push(-1,i/N5,1,i/N5);for(let i=0;i<N5;i++){const b=i*2;ii.push(b,b+1,b+2,b+2,b+1,b+3);}
 const also=(o,m)=>{const d=o.draw;o.draw=function(U){d.call(this,U);if(on)m.draw(U);};};also(Z.grass,GLADE.plots(v,[2],ii,I,[4,4,2]));L.forEach((l,k)=>l.length&&Z.fl[k].n&&also(Z.fl[k].m,GLADE.plots(GLADE.KINDS[k]()[0],[3,3,4],null,l,[4,4])));SOWN=1;};
// ---- the scene, drawn by its own clock
{const own=T.frame;T.frame=function(f,t,...r){const w=GAME.now,go=w&&w.id==='start_go';if(!w||!go&&w.id!=='start_loop'||JX&&JX.peek){const k=on;on=null;try{return own.call(this,f,t,...r);}finally{on=k;}}
  const n=w.n,m=go?n:((n%N)+N)%N,s=go?0:g5(0,100,m),back=s>=1,g=S0+m-(back?N:0);on={n:go?null:m,m,s:back?0:s,c:go?0:g5(8,N-20,m)};used=true;try{if(!SOWN&&!PEEK())sow();return own.call(this,g,g/FPS,...r);}finally{on=null;}};}
const draw=(v,opt,n)=>{const e=EYEBACK.on;try{drawFlight(v,{seed:floor((((n%N)+N)%N)*7)%997,...opt});}finally{EYEBACK.on=e;asWas();}};
GAME.add('start_loop',{B:0,N,v:()=>0,draw});GAME.add('start_go',{B:0,N:GO,v:()=>0,draw});
}
