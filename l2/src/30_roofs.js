// ---------- S1, lamplight roofs. First rough version: the street of houses, lamps ----------
L2.STAND.push([-60,620]);
L2.add({id:'S1 street',from:0,to:760,
 init(K){const S=L2.STREET,H=[];for(let v=0;v<5;v++)H.push(L2.mesh(K.house(10.5+v*.5,11,7+v%3,{seed:11+v*7,lit:.42,shop:v%2===0,shutters:v%2===1,fh:3.1,roof:{type:['gable','mansard','hip','mansard','gable'][v],pitch:.9}})));
  const at=[],R=rng(5);let i=0;for(const k of[-1,1])for(let s=2;s<S.len-6;s+=12.3,i++){const q=S.at(s+6),e=S.w/2+5.5+R()*.7,y=S.y(s+12)-.4;at.push({g:i*3%5,m:M.mul(M.tr(q.p[0]+q.r[0]*k*e,y,q.p[1]+q.r[1]*k*e),M.ry(Math.atan2(-q.r[0]*k,-q.r[1]*k)))});}
  const l=L2.mesh(K.lampPost(4.6,'post')),L=[];for(let s=6,j=0;s<S.len;s+=17,j++){const q=S.at(s),k=j%2?1:-1;L.push(M.tr(q.p[0]+q.r[0]*k*5.6,S.y(s),q.p[1]+q.r[1]*k*5.6));}
  const g=new K.Geo();for(let s=-10;s<S.len;s+=5){const a=S.at(s),b=S.at(s+5),p=(q,t,k)=>[q.p[0]+q.r[0]*k,S.y(t),q.p[1]+q.r[1]*k];g.quad(p(a,s,-9),p(a,s,9),p(b,s+5,9),p(b,s+5,-9),{m:K.M.cobble},[[0,s],[18,s],[18,s+5],[0,s+5]]);}
  return{H,sets:H.map((_,v)=>K.instances(at.filter(q=>q.g===v).map((q,j)=>({m:q.m,seed:j*.37,tint:(j*.61%1-.5)*.3})))),l,L,road:L2.mesh(g)};},
 frame(n,c){const k=c.kit;k.H.forEach((h,i)=>c.inst(h,k.sets[i]));c.solid(k.road);c.inst(k.l,k.L.map(m=>({m})));for(const m of k.L)KIT.lamps(c,k.l,m);}});
