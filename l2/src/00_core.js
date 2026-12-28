// ---------- level 2, the core: what every stretch builds upon. How one adds a stretch: l2/notes/core.md ----------
// World in metres: x east, y up, z south; she starts northwards (-z). n = picture 0 .. 5399 (30 a second), need not be whole. Everything is a pure function of n
buildCar=()=>null;   // her car of level 1 is not needed here: boot (src/60_main.js) would build it
let L2=(()=>{const o={N:5400,list:[],STAND:[]};
 o.add=s=>{o.list.push({from:0,to:o.N,...s});return s;};
 o.smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*t*(t*(t*6-15)+10);};   // begins and ends without a jerk
 // ---- STAND-IN way (l2/src/10_way.js puts the real one in its place: L2.her and L2.way) ----
 const KEY=[[-60,0,62,18],[0,0,62,0],[300,14,44,-110],[600,40,14,-260],[900,100,9,-500],[1250,160,10,-760],[1600,300,22,-950],[1950,420,40,-1120],[2300,540,80,-1270],[2700,640,150,-1420],[3075,600,300,-1800],[3450,500,420,-2150],[3800,0,520,-2400],[4150,-500,520,-2400],[4475,-750,300,-2200],[4800,-900,120,-1950],[4980,-760,70,-1500],[5100,-560,120,-1110],[5200,-440,190,-1240],[5300,-610,250,-1350],[5400,-820,300,-1120],[5460,-880,305,-1080]];
 const at=n=>{let s=[0,0,0],w=0;for(let k=-4;k<=4;k++){const g=1+cos(PI*k/5),p=spline(KEY,n+k*7);s=V.mad(s,p,g);w+=g;}return V.mul(s,1/w);};
 const turn=(d,roll)=>M.mul(M.ry(Math.atan2(-d[0],-d[2])),M.mul(M.rx(Math.asin(clamp(d[1],-1,1))),M.rz(roll)));o.turn=turn;   // -z looks along d
 // where she is: p, rot (mat4 without a place, her nose is -z). lean, look, hands: for the helper of her pose
 o.her=n=>{const a=at(n-2),b=at(n+2),d=V.norm(V.sub(b,a)),e=V.norm(V.sub(at(n+14),at(n+10))),y=q=>Math.atan2(q[0],-q[2]);let u=y(e)-y(d);u-=TAU*Math.round(u/TAU);return{p:at(n),rot:turn(d,clamp(-u*2.2,-.45,.45)),lean:0,look:[0,0],hands:0};};
 // the eye: behind and a little above her
 o.way=n=>{const p=at(n),d=V.norm(V.sub(at(n+10),at(n-16))),e=V.add(V.mad(p,d,-2.85),[0,.62,0]),l=V.sub(V.mad(p,d,6),e);return{eye:e,rot:turn(V.norm(l),0),F:1.43};};
 // ---- the hour ---- [picture, hour]
 // 12:00 at the first stroke, 4960 (l2/notes/beat.md); the sun comes up at about 2150 and stands low over the sea of mist at 2720
 o.CLOCK=[[0,4.667],[600,5.17],[925,5.36],[1250,5.6],[1950,6.0],[2150,6.08],[2720,6.5],[3075,6.78],[3450,7.35],[3800,8.2],[4150,9.35],[4475,10.4],[4800,11.5],[4960,12],[5400,12.012]];
 // smooth and never backwards: at 4960 the hands come to rest
 {const K=o.CLOCK,m=K.length,d=K.slice(1).map((q,i)=>(q[1]-K[i][1])/(q[0]-K[i][0])),S=K.map((q,i)=>i===0?d[0]:i===m-1?d[m-2]:2*d[i-1]*d[i]/(d[i-1]+d[i]));o.clock=n=>{let i=1;while(i<m-1&&K[i][0]<n)i++;const a=K[i-1],b=K[i],h=b[0]-a[0],u=clamp((n-a[0])/h),v=u*u,w=v*u;return a[1]*(2*w-3*v+1)+S[i-1]*h*(w-2*v+u)+b[1]*(3*v-2*w)+S[i]*h*(w-v);};}
 // ---- the light of the day ---- by the hour: [hour, sun or moon light, sky above, horizon, from below, colour of the haze, haze per metre, exposure]
 o.LIGHT=[[4.6,[.20,.27,.46],[.030,.050,.115],[.050,.075,.135],[.018,.020,.032],[.030,.046,.090],.0016,1.35],[5.2,[.12,.16,.27],[.060,.082,.170],[.150,.130,.190],[.028,.028,.042],[.095,.088,.140],.0015,1.30],[6.2,[0,0,0],[.115,.150,.270],[.360,.260,.270],[.050,.046,.058],[.260,.205,.225],.0012,1.22],
  [6.55,[.75,.34,.12],[.165,.215,.370],[.600,.390,.320],[.080,.066,.070],[.430,.310,.290],.0010,1.16],[7.05,[2.7,1.55,.80],[.250,.350,.600],[.850,.580,.440],[.140,.110,.105],[.640,.470,.410],.0007,1.08],[8,[3.7,2.9,2.1],[.330,.500,.840],[.760,.760,.780],[.200,.180,.160],[.600,.660,.760],.00040,1.0],[10.2,[4.2,3.6,2.9],[.360,.560,.920],[.720,.800,.880],[.240,.215,.180],[.580,.690,.830],.00030,.96],[12,[4.5,4.0,3.3],[.370,.580,.950],[.720,.810,.900],[.260,.235,.200],[.580,.700,.850],.00026,.94]];
 const RISE=6.5,MOON=V.norm([-.55,.62,.36]);
 o.sunAt=h=>{const x=(h-RISE)/(12-RISE),e=rad(58)*sin(clamp(x,-1,1)*PI/2),a=x*rad(82);return[cos(e)*cos(a),sin(e),cos(e)*sin(a)];};
 o.light=n=>{const h=o.clock(n),T=o.LIGHT;let i=1;while(i<T.length-1&&T[i][0]<h)i++;const a=T[i-1],b=T[i],t=clamp((h-a[0])/(b[0]-a[0])),m=k=>Array.isArray(a[k])?V.mix(a[k],b[k],t):mix(a[k],b[k],t),s=o.sunAt(h);
  return{hour:h,sun:h<6.2?MOON:V.norm([s[0],max(s[1],.03),s[2]]),sunC:m(1),sky:m(2),hor:m(3),gnd:m(4),fogC:m(5),fog:m(6),exp:m(7)*o.eye(n)};};
 // the eye gets used to a hall: [picture, factor of the exposure]. A stretch may put its own keys here with L2.EXP.push([n,k])
 o.EXP=[[0,1]];o.eye=n=>{const E=o.EXP.sort((a,b)=>a[0]-b[0]);let i=1;if(E.length<2||n<=E[0][0])return E[0][1];while(i<E.length-1&&E[i][0]<n)i++;return mix(E[i-1][1],E[i][1],o.smooth(E[i-1][0],E[i][0],n));};
 // ---- rooms ---- a box the sky does not reach: {a:[x,y,z] lowest corner, b: highest corner, yaw: turned round its middle as M.ry does, soft: metres over which it begins, sky: how much of the sky's light still comes in (0..1), amb:[r,g,b] light of its own from all sides, or a function of n, dust: how strongly the sun is seen in the air, 0 .. 1, light(p,n): more light upon her by the place, [r,g,b], or a function of the direction it comes from}
 o.rooms=[];o.room=r=>{o.rooms.push({soft:6,yaw:0,sky:.12,amb:[0,0,0],dust:.25,...r});const q=o.rooms[o.rooms.length-1];if(typeof L2AIR!=='undefined'&&L2AIR.room)L2AIR.room({c:V.mul(V.add(q.a,q.b),.5),h:V.mul(V.sub(q.b,q.a),.5),ry:q.yaw});return q;};
 o.inRoom=(r,p)=>{const x=p[0]-(r.a[0]+r.b[0])/2,z=p[2]-(r.a[2]+r.b[2])/2,c=cos(r.yaw),s=sin(r.yaw),q=[c*x-s*z,p[1]-(r.a[1]+r.b[1])/2,s*x+c*z];let w=1;for(let k=0;k<3;k++){const h=(r.b[k]-r.a[k])/2;w*=1-sstep(h-r.soft*.5,h+r.soft*.5,abs(q[k]));}return w;};
 o.roomAt=(p,n)=>{let sky=1,amb=[0,0,0],dir=null;for(const r of o.rooms){const w=o.inRoom(r,p);if(w>0){sky*=mix(1,r.sky,w);amb=V.mad(amb,typeof r.amb==='function'?r.amb(n):r.amb,w);if(r.light){const f=r.light(p,n);if(typeof f==='function'){const o=dir;dir=d=>V.mad(o?o(d):[0,0,0],f(d),w);}else amb=V.mad(amb,f,w);}}}return{sky,amb,dir};};
 // how strongly the sun is seen in the open air, by the hour [hour, amount]: long beams in the morning, hardly any at noon
 o.AIRSUN=[[0,.008],[6.5,.018],[7.4,.018],[9,.008],[12,.003]];
 // ---- shapes ---- a point has 10 numbers: place 3, normal 3, uv 2 (metres along the surface), material, seed (0..1, or what the material wants)
 class Geo{constructor(){this.v=[];this.i=[];this.m=null;}
  get n(){return this.v.length/10;}
  p(P,N,u,v,mat,seed=0){if(this.m){P=M.pt(this.m,P);N=V.norm(M.dir(this.m,N));}this.v.push(P[0],P[1],P[2],N[0],N[1],N[2],u,v,mat,seed);return this.n-1;}
  tri(a,b,c){this.i.push(a,b,c);return this;}
  // four corners, against the clock seen from outside
  quad(a,b,c,d,mat,seed){const N=V.norm(V.cross(V.sub(b,a),V.sub(d,a))),w=V.len(V.sub(b,a)),h=V.len(V.sub(d,a)),k=this.p(a,N,0,0,mat,seed);this.p(b,N,w,0,mat,seed);this.p(c,N,w,h,mat,seed);this.p(d,N,0,h,mat,seed);return this.tri(k,k+1,k+2).tri(k,k+2,k+3);}
  // box between two corners
  box(a,b,mat,seed){const[x,y,z]=a,[X,Y,Z]=b;return this.quad([x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z],mat,seed).quad([X,y,z],[x,y,z],[x,Y,z],[X,Y,z],mat,seed).quad([X,y,Z],[X,y,z],[X,Y,z],[X,Y,Z],mat,seed).quad([x,y,z],[x,y,Z],[x,Y,Z],[x,Y,z],mat,seed).quad([x,Y,Z],[X,Y,Z],[X,Y,z],[x,Y,z],mat,seed).quad([x,y,z],[X,y,z],[X,y,Z],[x,y,Z],mat,seed);}
  // round bar from a to b, r at a, R at b
  cyl(a,b,r,R=r,seg=16,mat=0,seed=0,caps=true){const d=V.norm(V.sub(b,a)),x=V.norm(V.cross(abs(d[1])>.9?[1,0,0]:[0,1,0],d)),y=V.cross(d,x),L=V.len(V.sub(b,a)),s=(r-R)/L,k=this.n;
   for(let i=0;i<=seg;i++){const q=i/seg*TAU,e=V.add(V.mul(x,cos(q)),V.mul(y,sin(q))),N=V.norm(V.mad(e,d,s));this.p(V.mad(a,e,r),N,q*r,0,mat,seed);this.p(V.mad(b,e,R),N,q*r,L,mat,seed);}
   for(let i=0;i<seg;i++){const j=k+2*i;this.tri(j,j+2,j+3).tri(j,j+3,j+1);}
   if(caps)for(const[c,q,g]of[[a,r,-1],[b,R,1]])if(q>0){const N=V.mul(d,g),m=this.p(c,N,0,0,mat,seed);for(let i=0;i<=seg;i++){const w=i/seg*TAU,e=V.add(V.mul(x,cos(w)),V.mul(y,sin(w)));this.p(V.mad(c,e,q),N,cos(w)*q,sin(w)*q,mat,seed);if(i)g>0?this.tri(m,m+i,m+i+1):this.tri(m,m+i+1,m+i);}}
   return this;}
  // another shape put in, moved by m
  add(g,m){const k=this.n,v=g.v;for(let i=0;i<v.length;i+=10){const P=[v[i],v[i+1],v[i+2]],N=[v[i+3],v[i+4],v[i+5]];this.p(m?M.pt(m,P):P,m?V.norm(M.dir(m,N)):N,v[i+6],v[i+7],v[i+8],v[i+9]);}for(const q of g.i)this.i.push(q+k);return this;}}
 o.geo=()=>new Geo();o.Geo=Geo;
 // materials by name. The kit (l2/src/2x) gives its own list and its own shader text; until then every one is a plain colour: [colour, rough, metal]
 o.MAT=['brass','copper','verdigris','iron','steel','brick','slate','cobble','wood','glasslit','linen','stone','hot','water','paint','leaf'];
 o.M=Object.fromEntries(o.MAT.map((k,i)=>[k,i]));
 return o;})();
