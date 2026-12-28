// ---------- level 2: her own clock. Everything that hangs on her (straw, cloth, folds, cat) is reckoned in level 1 from the film's way and the film's count of pictures; here from L2.her and the pictures 0..5399 of level 2 ----------
// Nothing in src/ is changed: the tables of level 1 are laid down when they are asked for the first time, and before that they are given level 2's way. All of them are made once and whole, in the order of the run,
// whichever picture a browser draws first: so every browser draws the same.
//   HERWAY.at(n)    how she flies at picture n: {v: metres a second, turn, climb: degrees a second (right, up +), gas: e-folds a second, bank}
//   HERWAY.on()     lays level 2's way under straw, cloth and cat (called by HER2)
const HERWAY=(()=>{
 const N=5400,OFF=400;   // OFF: level 1's code knows moments by their number (a race, a storm, a landing): level 2 is counted from -400, where none of them lies
 let R=null,done=0;
 const soft=(a,s)=>{const n=a.length,o=new Float64Array(n),K=Math.ceil(3*s),w=Array.from({length:2*K+1},(_,j)=>Math.exp(-.5*((j-K)/s)**2));for(let i=0;i<n;i++){let v=0,m=0;for(let j=-K;j<=K;j++){const q=w[j+K];v+=q*a[clamp(i+j,0,n-1)];m+=q;}o[i]=v/m;}return o;};
 const rows=()=>{if(R)return R;const X=Array.from({length:N+1},(_,i)=>{const h=L2.her(i),r=h.rot;return{p:h.p,x:V.norm([r[0],r[1],r[2]]),y:V.norm([r[4],r[5],r[6]]),z:V.norm([r[8],r[9],r[10]])};}),own=(q,v)=>[V.dot(v,q.x),V.dot(v,q.y),V.dot(v,q.z)],
   C=['wx','wy','wz','ux','uy','uz','kx','ky','sx','sy','gas','air','turn','climb','v'],o={};for(const c of C)o[c]=new Float64Array(N);const D=57.29578;
  for(let i=0;i<N;i++){const a=X[i],b=X[i+1],q=own(a,b.x),r=own(a,b.y),s=own(a,b.z);o.wx[i]=(r[2]-s[1])/2;o.wy[i]=(s[0]-q[2])/2;o.wz[i]=(q[1]-r[0])/2;[o.ux[i],o.uy[i],o.uz[i]]=own(a,[0,1,0]);
   const e=X[max(0,i-1)],f=V.sub(b.p,a.p),g=i?V.sub(a.p,e.p):f,lf=V.len(f),lg=V.len(g),k=sstep(.02,.15,min(lf,lg));o.v[i]=lf*30;o.air[i]=lf*30/45;if(lf<1e-5||lg<1e-5)continue;const df=V.mul(f,1/lf),dg=V.mul(g,1/lg),d=own(a,V.mul(V.sub(df,dg),30*D)),w=own(a,V.mul(df,-1));
   o.kx[i]=clamp(d[0],-160,160)*k;o.ky[i]=clamp(d[1],-160,160)*k;o.sx[i]=clamp(w[0],-.5,.5)*k;o.sy[i]=clamp(w[1],-.5,.5)*k;o.gas[i]=clamp(Math.log(lf/lg)*30,-4,4)*k;
   o.turn[i]=clamp((dg[0]*df[2]-dg[2]*df[0])/max(.05,Math.hypot(dg[0],dg[2])*Math.hypot(df[0],df[2]))*30*D,-130,130)*k;o.climb[i]=(Math.asin(clamp(df[1],-1,1))-Math.asin(clamp(dg[1],-1,1)))*30*D*k;}
  for(const[c,s]of[['wx',2],['wy',2],['wz',2],['kx',3],['ky',3],['gas',4],['air',3],['v',3],['turn',9],['climb',9]])o[c]=soft(o[c],s);for(const c of['sx','sy']){const f=soft(o[c],3),g=soft(o[c],45);o[c]=f.map((v,i)=>v-g[i]);}   // where she always flies a little askew the air has nothing new to tell
  o.gs=soft(o.gas,14);return R=o;};
 const read=(a,n)=>{const x=clamp(n,0,N-1.001),i=floor(x);return mix(a[i],a[i+1],x-i);};
 const at=n=>{const o=rows();return{v:read(o.v,n),turn:read(o.turn,n),climb:read(o.climb,n),gas:read(o.gs,n),up:[read(o.ux,n),read(o.uy,n),read(o.uz,n)]};};
 // what RIDEFEEL (27f) reads out of the film's way: here out of hers. k: level 1's count
 const feel=k=>{const n=k+OFF,t=n/FPS,q=at(n),a=at(n+16);return{turn:q.turn,ahead:a.turn,gas:at(n+3).gas,lean:0,up:0,sh:[Math.sin(t*7.3)+.6*Math.sin(t*11.9+1),Math.sin(t*6.1+2)+.6*Math.sin(t*10.3)].map(v=>v*.0045*sstep(3,20,q.v)),free:1};};
 const on=()=>{if(done)return;done=1;const o=rows();
  TEMPO.at=m=>m-OFF;TEMPO.length=()=>N;TEMPO.film=n=>n;HSPD.off=true;
  // the events of the film's story: none of them happens here. Its pictures of the resting straw become one resting bundle, the mean of them all
  STRAWLIFE.EV.length=0;STRAWLIFE.DENTS.splice(0,99,{x:0,z:.74,w:.085,v:()=>.022});STRAWLIFE.WET.splice(0,99,[0,0]);for(const k in AIRWAY.GAIN)AIRWAY.GAIN[k]=0;AIRWAY.OWN.length=0;AIRWAY.PASS.length=0;
  const w=STRAWLIFE.way(),names=['wx','wy','wz','ux','uy','uz','kx','ky','sx','sy','gas','air'],T=new Float32Array(N*w.C);for(let i=0;i<N;i++)names.forEach((c,j)=>T[i*w.C+j]=o[c][i]);
  const[bn,bc]=w.b,B=new Float32Array(bn*bc);for(let c=0;c<bc;c++){let s=0;for(let i=0;i<bn;i++)s+=w.B[i*bc+c]/bn;for(let i=0;i<bn;i++)B[i*bc+c]=s;}Object.assign(w,{T,N,B,n:Float64Array.from({length:N},(_,i)=>i-OFF)});
  // the wind of level 1 knows rain and storm by the number of the picture: there is none here
  {const t=AIRWAY.table(),c=AIRWAY.C.wet;for(let i=0;i<t.N;i++)t.T[i*Object.keys(AIRWAY.C).length+c]=0;}
  RIDEFEEL.at=RIDEFEEL.was=feel;DRESSSEAT.clock=k=>k+OFF+1e4;DRESSSEAT.wet=()=>0;DRESSFOLD.share=()=>1;};
 // sets the clocks of everything for picture n
 const set=n=>{STRAWLIFE.now=n-OFF;DRESSSEAT.n=n-OFF;JNOW=n+2e4;CATNOW=n-1e4;};
 return{N,OFF,on,at,feel,set,soft,rows};})();
