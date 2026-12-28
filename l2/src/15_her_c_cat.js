// ---------- level 2: what goes on in the cat. Figure, coat, tail and how its body answers the broom are those of 28f and 28g; only its story there belongs to the film. Here it has the times of the clockwork city ----------
const CATLIFE2=(()=>{const{lag,soft,hs,drift,CH}=CATL,AT={};CH.forEach((c,i)=>AT[c]=i);const g5=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*t*(t*(t*6-15)+10);},bell=(w,x)=>Math.exp(-((x/w)**2)),O=-1e4;   // O: CATNOW is the picture - 10000: before level 1's cat climbs to the front, so it sits on the straw behind her, where the eye sees it
 // how low it sits of itself, how fast the air goes past it, how wide its pupils stand: gaslight, fire, sunrise, noon
 const LOW=[[0,.10],[120,.30],[600,.30],[1250,.38],[1950,.30],[2700,.34],[3400,.55],[4100,.60],[4300,.32],[4800,.25],[5250,.35],[5330,.10],[5400,.05]],PUPIL=[[0,.85],[1150,.70],[1300,.40],[1900,.50],[2600,.35],[2800,.12],[4150,.10],[4300,.20],[4850,.10],[5400,.10]];
 // glances: it holds a direction for one to three seconds, then turns its head quickly; mostly aside and out at what passes
 let GL=null;const glances=()=>{if(GL)return GL;GL=[[-60,.2,.05,8]];let n=40,side=1;for(let i=0;n<5600;i++){const r=hs(i,31),a=hs(i,32);if(hs(i,33)<.72)side=-side;const q=r<.18?[(a-.5)*.3,.10+.15*hs(i,35)]:r<.86?[side*(.50+.62*a),-.08+.24*hs(i,35)]:[side*.35,.38];GL.push([n,q[0],q[1],5.5+4.5*abs(q[0]-GL.at(-1)[1])]);n+=34+78*hs(i,34)**1.6;}return GL;};
 const gaze=m=>{const G=glances();let i=G.length-1;while(i>0&&G[i][0]>m)i--;const b=G[i],a=G[i-1]||b,u=g5(b[0],b[0]+b[3],m);return[mix(a[1],b[1],u),mix(a[2],b[2],u)];};
 const beats=(m,every,s,f)=>{const i=floor(m/every);let v=0;for(let k=i-1;k<=i+1;k++)v+=f(m-(k+.15+.7*hs(k,s))*every);return v;};
 const MIND=new Map(),mind=M_=>{let r=MIND.get(M_);if(r)return r;const m=clamp(M_-O,-60,5500),t=m/FPS,g=gaze(m),g2=gaze(m+3),v=clamp(HERWAY.at(m).v/45,0,1),lo=soft(LOW,m,14);
  const o={cr:lo,hy:g[0]+.045*drift(m/19,11),hp:g[1]+.035*drift(m/23,12),hr:.05*drift(m/60,13),ex:clamp(1.1*(g2[0]-g[0])+.10*drift(m/13,14),-.8,.8),ey:clamp(.9*(g2[1]-g[1]),-.6,.6),eR:.06+.24*v*lo+.12*drift(m/31,15),eL:.06+.24*v*lo+.12*drift(m/29,16),
   bl:min(1,beats(m,112,43,x=>bell(1.75,x))),lx:.030*drift(m/47,17),lz:.020*drift(m/53,18),sq:.012*drift(m/41,19),tx:.75*drift(m/27,20)+.25*Math.sin(m*.105),tz:.10+.10*drift(m/37,21),pup:soft(PUPIL,m,14),puff:1,wr:sstep(.45,.15,lo)*(.6+.4*drift(m/210,22)),bw:0,air:v};
  o.eR+=beats(m,71,45,x=>.42*bell(2.3,x));o.eL+=beats(m,83,46,x=>.42*bell(2.3,x));for(const f of ACTS)f(o,m,t);
  r=CH.map(c=>o[c]);MIND.set(M_,r);return r;};
 const ACTS=[];   // what single moments change: fn(o, m, t)
 const FEEL=new Map(),feel=M_=>{let r=FEEL.get(M_);if(!r){const q=RIDEFEEL.at(clamp(M_-O,0,5399)-HERWAY.OFF);FEEL.set(M_,r=[rad(clamp(q.turn*.42,-38,38)),Math.tanh(q.gas*1.1),0]);}return r;};
 CATL.now=n=>{const q=lag(mind,n,21),s=lag(mind,n,9,.72),e=lag(mind,n,42),c=lag(mind,n,10,.85),r=lag(feel,n,7,.55),r0=lag(feel,n,42),o={};CH.forEach((k,i)=>o[k]=e[i]);for(const k of['hy','hp','hr'])o[k]=q[AT[k]];for(const k of['cr','lx','lz','sq','wr','bw','puff'])o[k]=s[AT[k]];o.cy=c[AT.hy];
  o.lx+=.85*(r[0]-r0[0]);o.lz+=.09*r[1];o.cr+=.22*max(0,r[1]);o.sw=1.6*(r0[0]-r[0]);return o;};
 CATL.tailAt=n=>{const s=lag(mind,n,12,.8),r=lag(feel,n,5,.45),r0=lag(feel,n,42);return[s[AT.tx]+2.2*(r0[0]-r[0]),s[AT.tz],s[AT.wr]];};
 CATL.acts=(o,it,f)=>catAdd(it,{...o,pR:0,pL:0,sw:0},f);
 return{ACTS,mind,O};})();
