// ---------- level 2: what she does on the way. She lies lower the faster it goes, sits up when it is calm, looks at what she passes, crouches at the gates, puts her hand into the wind above the clouds and out to the butterfly ----------
// HERLIFE.pose(n, P, m): her pose P (24_rig.js) at picture n, m: her place in the world. A pure function of n. Everything here is small and soft: head and one arm; hips and legs stay as they sit, so the skirt lies as it was worked out
const HERLIFE=(()=>{
 const g5=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*t*(t*(t*6-15)+10);},env=(a,b,c,d,n)=>g5(a,b,n)*(1-g5(c,d,n)),hs=(i,s)=>{const q=Math.sin(i*127.1+s*311.7)*43758.5453;return q-Math.floor(q);};
 // what she looks at: [first picture, whole from, whole till, last, how much, the place (thing of 11_ground.js, or a function of n)]
 const far=(d,k=400)=>n=>V.mad(L2.her(n).p,V.norm(d(n)),k),
  LOOKS=[[14,44,84,104,.55,'lamp'],[870,900,985,1030,.55,'railway'],[1052,1078,1112,1132,.6,'swing'],[1530,1560,1604,1632,.75,'ladle'],
   [2060,2092,2150,2190,.7,n=>L2.WHEELS[2].c],[2206,2238,2288,2312,.75,'red'],[2386,2412,2436,2458,.7,'pendulum'],
   [2738,2776,2850,2886,.6,far(n=>L2.light(n).sun)],[2888,2922,2985,3015,.6,'striped'],[3585,3625,3790,3835,.8,'whale'],[4252,4280,4408,4440,.85,'butterfly'],[4735,4775,4870,4915,.7,'clock'],[4965,4995,5030,5065,.6,'clock']];
 // between them: short glances, not far, now to this side now to that
 let GL=null;const glances=()=>{if(GL)return GL;GL=[[-60,0,0,10]];let n=130,side=1;for(let i=0;n<5250;i++){side=hs(i,2)<.7?-side:side;const rest=i%2,a=rest?[.06*side,0]:[side*(.20+.28*hs(i,3)),-.10+.24*hs(i,4)];GL.push([n,a[0],a[1],11+7*hs(i,6)]);n+=rest?70+150*hs(i,5):28+34*hs(i,5);}
  // the last look over the city: slowly from the left to the right, then straight on
  GL.push([5262,-.34,-.06,40],[5318,.26,-.08,62],[5372,.02,-.02,30]);return GL;};
 const glance=n=>{const G=glances();let i=G.length-1;while(i>0&&G[i][0]>n)i--;const b=G[i],a=G[i-1]||b,u=g5(b[0],b[0]+b[3],n);return[mix(a[1],b[1],u),mix(a[2],b[2],u)];};
 // she makes herself small: in at the gate of the foundry, out through its roof, into and out of the engine, into the glass house
 const DUCK=[[1238,1262,1276,1306,.7],[1925,1946,1960,1990,.5],[2008,2028,2040,2066,.6],[4176,4196,4210,4236,.8]];
 const calmer=n=>{const v=HERWAY.at(n).v;return -.12*(1-sstep(6,24,v))+.05*sstep(26,44,v);};
 const pose=(n,P0,m)=>{const P={...P0},G=glance(n);let dk=0;for(const[a,b,c,d,k]of DUCK)dk+=k*env(a,b,c,d,n);const l=calmer(n)+.13*dk;P.lean+=l;P.hpitch+=.85*l-.10*dk;P.shrug=(P.shrug||0)+.006*dk+.0012*sin(n*.052);
  let free=1;const I=M.invRigid(m);let H={hyaw:P.hyaw+G[0],hpitch:P.hpitch+G[1]};
  for(const[a,b,c,d,k,t]of LOOKS){const w=k*env(a,b,c,d,n);if(w<=0)continue;const q=M.pt(I,typeof t==='string'?L2.thing(t,n):t(n)),r=V.norm(q),f=w*(1-sstep(-.15,.55,r[2]));/* what is behind her she lets go */if(f<=0)continue;const s=lookAt({...P,...H},q,f,.85);H={hyaw:s.hyaw,hpitch:min(s.hpitch,1.38)};}
  Object.assign(P,H);P.hroll=(P.hroll||0)+.10*P.hyaw;P.twist=(P.twist||0)+.06*P.hyaw;return arm(n,P,I);};
 // ---- the right hand ----
 const J=()=>RIGDATA,shoulder=P=>M.pt(RIG.pose({...P,handL:null,handR:null})[1],J().shR);
 const put=(P,h,w,bow,pole)=>{const q=HAND.lift(P,'R',h,w,bow);if(q){P.handR=q;P.poleR=V.norm(V.mix(P.poleR||[.75,-.10,.55],pole,w));}return P;};
 const arm=(n,P,I)=>{
  // above the clouds: the flat hand in the wind, it rides up and down on it like a wing
  let w=env(3452,3490,3560,3592,n);if(w>.002){const s=shoulder(P),k=Math.sin((n-3452)*.115),k2=Math.sin((n-3452)*.115-.9),t=V.add(s,[.335,-.07+.055*k,-.16]);return put(P,HAND.palm('R',t,V.norm([.62,.05+.16*k,-.78]),V.norm([.10,-1,-.22*k2])),w,[.10,.02,-.05],[.55,-.62,.55]);}
  // the butterfly: she holds her open hand out to it
  w=env(4286,4318,4384,4414,n);if(w>.002){let b=[0,0,0];for(let i=0;i<=4;i++)b=V.mad(b,M.pt(M.invRigid(HER2.place(n-4*i)),L2.thing('butterfly',n-4*i)),.2);const s=shoulder(P),d=V.sub(b,s),e=V.norm([max(d[0],.12),clamp(d[1],-.1,.35),min(d[2],-.35)]),t=V.mad(s,e,min(.43,max(.30,V.len(d)-.16)));return put(P,HAND.palm('R',t,V.norm(V.add(e,[0,-.10,0])),[-.20,1,.25]),w,[.12,.02,-.05],[.55,-.70,.45]);}
  return P;};
 return{pose,LOOKS,DUCK,glance};})();
