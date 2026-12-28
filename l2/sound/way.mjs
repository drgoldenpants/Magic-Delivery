// way.mjs <out.json> - where everything that sounds is, seen (heard) from the eye, for the sound of level 2. Reads l2/src/10_way.js, 10z_blocks.js and 11_ground.js, so it follows every change of the way.
// For each source: every 5 pictures its distance in metres and its side (-1 left .. +1 right, 0 before or behind). And the gates: the pictures at which the eye goes in and out of buildings.
import {readFileSync,writeFileSync} from 'node:fs';import {join,dirname} from 'node:path';import {fileURLToPath} from 'node:url';import vm from 'node:vm';
const R=join(dirname(fileURLToPath(import.meta.url)),'../..'),rd=f=>readFileSync(join(R,f),'utf8');
vm.runInThisContext(rd('src/00_math.js')+'\n'+rd('l2/src/10_way.js')+'\n'+rd('l2/src/10z_blocks.js')+'\n'+rd('l2/src/11_ground.js')+'\nglobalThis.L2=L2;globalThis.V=V;globalThis.M=M;globalThis.spline=spline;');
// whale and flock as the scene 36z_high_scene.js has them: their courses are read out of it, in a frame that glides along with her
const HI=rd('l2/src/36z_high_scene.js'),keys=k=>JSON.parse(HI.match(new RegExp('const '+k+'=(\\[\\[.*?\\]\\])'))[1].replace(/([\[,-])\./g,'$10.')),WK=keys('WK'),FK=keys('FK');
const fr=n=>{let d=[0,0,0];for(const k of[-40,-20,0,20,40]){const a=L2.her(n+k-6).p,b=L2.her(n+k+6).p;d=V.add(d,V.sub(b,a));}d[1]*=.6;d=V.norm(d);const z=V.mul(d,-1),x=V.norm(V.cross([0,1,0],z)),y=V.cross(z,x);return M.basis(x,y,z,L2.her(n).p);};
const beside=(K,left)=>n=>{const q=spline(K,Math.max(K[0][0],Math.min(K[K.length-1][0],n)));return M.pt(fr(n),[left*q[0],q[1],q[2]]);};
const N=5400,G=L2.GARDEN,H=L2.HALL,C=L2.CANAL,ST=L2.STREET,K=L2.CLOCKT,on=(q,y)=>[q.p[0],y,q.p[1]],near=(line,n,y)=>{const e=L2.way(n).eye,q=line.near(e[0],e[2]);return on(line.at(q.s),y);};
const ship=id=>L2.SHIPS.find(q=>q.id===id),S={box:()=>[L2.HOME.box[0],L2.HOME.box[1],L2.HOME.box[2]],lamp:()=>L2.HOME.lamp,street:n=>{const e=L2.way(n).eye,s=ST.near(e[0],e[2]).s;return on(ST.at(s),ST.y(s)+3);},tram:n=>{const s=126-2*Math.PI*.5/32*(n-420);return on(ST.at(s),ST.y(s)+2);}/* as in 31c_tram.js */,water:n=>near(C,n,0),
 bridge1:()=>on(C.at(L2.BRIDGES[0].s),0),bridge2:()=>on(C.at(L2.BRIDGES[1].s),0),lock:()=>on(C.at(L2.LOCK.s),2),swing:()=>[L2.SWING.pivot[0],L2.SWING.y,L2.SWING.pivot[1]],railway:n=>L2.thing('railway',n),
 boat:n=>{const q=C.at(492+(n-945)*2.05/30);return[q.p[0]+q.r[0]*7.3,1,q.p[1]+q.r[1]*7.3];}/* as in 32e_canal_boat.js */,river:n=>{const e=L2.way(n).eye,l=(e[0]-H.o[0])*H.d[0]+(e[2]-H.o[1])*H.d[1];return H.at(Math.max(14,Math.min(214,l)),0,4);},furnace:()=>H.at(176,-25,8),ladle:n=>L2.thing('ladle',n),
 pendulum:n=>L2.bob(n),striped:n=>L2.ship(ship('striped'),n),freighter:n=>L2.ship(ship('freighter'),n),whale:beside(WK,-1),flock:beside(FK,1),west:n=>L2.ship(ship('west'),n),east:n=>L2.ship(ship('east'),n),
clock:()=>[K.c[0],K.face.y,K.c[1]]};
[[220,1],[252,-1],[260,1],[274,-1],[282,1],[296,-1]].forEach(([l,g],i)=>S['hammer'+i]=()=>H.at(l,g*12.6,5));   // F3.HAM in 33a_foundry_plan.js
/* as in 37g, 37z: fountains in the pond, watering machines on wheels */[62,99,136].forEach((l,i)=>S['fount'+i]=()=>G.at(l,0,G.floor+1.5));[[7.05,74,.022],[-7.05,40,.02],[-7.05,118,-.018],[7.05,133,-.02]].forEach(([u,l,v],i)=>S['cart'+i]=n=>G.at(l+(n-4300)*v,u,G.floor+2));
/* as in 37h, 37i: on the terraces before (e -1) and behind (e 1) the house a cascade in steps, water wheels at both sides of it; on the way out two aqueducts, water falls from every pier */
for(const e of[-1,1]){const w=e<0?'in':'out';S['cascade_'+w]=n=>{const E=L2.way(n).eye,x=E[0]-G.o[0],z=E[2]-G.o[1],l=x*G.d[0]+z*G.d[1],k=Math.max(0,Math.min(8,((l-80)*e-92)/11.6));return G.at(80+e*(92+11.6*k),0,138.98-15*k-7);};
 for(const s of[-1,1])S['mill_'+w+(s<0?'_l':'_r')]=()=>G.at(80+e*(92+3.4),s*19.6,131);}
for(const u of[-7,25])S['spout'+u]=n=>{const E=L2.way(n).eye,l=(E[0]-G.o[0])*G.d[0]+(E[2]-G.o[1])*G.d[1];return G.at(Math.max(176,Math.min(332,l)),u,132);};
const BIG=L2.WHEELS.filter(w=>w.r>=8&&w.style!=='pinion');for(const w of BIG)S['wheel_'+w.id]=()=>w.c;
L2.BLOCKS.harbour.decks.forEach(([a,b],i)=>S['deck'+i]=n=>{/* the nearest place of the pier */const p=L2.HARBOUR.at(...a),q=L2.HARBOUR.at(...b),e=L2.way(n).eye,d=V.sub(q,p),t=Math.max(0,Math.min(1,V.dot(V.sub(e,p),d)/V.dot(d,d)));return V.add(p,V.mul(d,t));});
const o={step:5,eye:[],speed:[],wheels:BIG.map(w=>[w.id,w.r]),s:{}};
for(const k in S)o.s[k]=[];
for(let n=0;n<=N;n+=5){const w=L2.way(n),I=M.invRigid(w.rot);o.eye.push(w.eye.map(x=>+x.toFixed(1)));o.speed.push(+Math.hypot(...w.v).toFixed(1));for(const k in S){const d=V.sub(S[k](n),w.eye),l=V.len(d),q=M.dir(I,d);o.s[k].push([+l.toFixed(1),+(q[0]/Math.max(l,1)).toFixed(2)]);}}
// gates: from inside to outside and back
const hall=e=>{const x=e[0]-H.o[0],z=e[2]-H.o[1];return[x*H.d[0]+z*H.d[1],x*H.r[0]+z*H.r[1]];},gl=e=>{const x=e[0]-G.o[0],z=e[2]-G.o[1];return[x*G.d[0]+z*G.d[1],x*G.r[0]+z*G.r[1]];};
const EI=M.invRigid(L2.PLACE.m('engine')),IN={hall:e=>{const[l,u]=hall(e);return l>0&&l<H.len&&Math.abs(u)<H.w/2&&e[1]<H.ridge;},tower:e=>{const[x,y,z]=M.pt(EI,e),E=L2.BLOCKS.engine,t=E.tower.h,v=E.nave;return Math.abs(x)<t&&Math.abs(z)<t&&y<E.tower.top||Math.abs(x)<v.h&&z>v.z0-1&&z<v.z1&&y<v.top;},garden:e=>{const[l,u]=gl(e);return l>0&&l<G.len&&Math.abs(u)<G.w/2&&e[1]<G.ridge;}};
o.gates={};for(const k in IN){let a=false;o.gates[k]=[];for(let n=0;n<N;n++){const b=IN[k](L2.way(n).eye);if(b!==a)o.gates[k].push(n);a=b;}}
writeFileSync(process.argv[2],JSON.stringify(o));
if(process.argv[3]){console.log('gates',JSON.stringify(o.gates));for(const k in S){let m=1e9,at=0;o.s[k].forEach((q,i)=>{if(q[0]<m){m=q[0];at=i*5;}});const r=o.s[k].map((q,i)=>q[0]<Math.max(60,1.5*m)?i*5:-1).filter(x=>x>=0);console.log(k.padEnd(14),'nearest',String(m).padStart(6),'m at',String(at).padStart(5),' side',o.s[k][at/5][1],' near',r[0]+'-'+r[r.length-1]);}}
