// Checks the way of level 2 by numbers: node l2/tools/way_check.mjs   (nothing is drawn)
import {readFileSync} from 'node:fs';import {join,dirname} from 'node:path';import {fileURLToPath} from 'node:url';import vm from 'node:vm';
const R=join(dirname(fileURLToPath(import.meta.url)),'../..'),rd=f=>readFileSync(join(R,f),'utf8');vm.runInThisContext(rd('src/00_math.js')+'\n'+rd('l2/src/10_way.js')+'\n'+rd('l2/src/11_ground.js')+'\nglobalThis.L2=L2;globalThis.V=V;globalThis.M=M;');
const N=5400,W=[],H=[];for(let n=-3;n<N+3;n++){W.push(L2.way(n));H.push(L2.her(n));}const at=(A,n)=>A[n+3],D=180/Math.PI,f=(x,d=1)=>x.toFixed(d).padStart(7);
const fwd=m=>[-m[8],-m[9],-m[10]],ang=(a,b)=>{const r=M.mul(M.invRigid(a),b),c=(r[0]+r[5]+r[10]-1)/2;return Math.acos(Math.min(1,Math.max(-1,c)));};
const dv=(P,n,k)=>[0,1,2].map(i=>k===1?(P(n+1)[i]-P(n-1)[i])*15:k===2?(P(n+1)[i]-2*P(n)[i]+P(n-1)[i])*900:(P(n+2)[i]-2*P(n+1)[i]+2*P(n-1)[i]-P(n-2)[i])*13500),E=n=>at(W,n).eye,Q=n=>at(H,n).p,len=V.len;
const om=(A,n)=>{const r=M.mul(M.invRigid(at(A,n-1).rot),at(A,n+1).rot);return[(r[6]-r[9]),(r[8]-r[2]),(r[1]-r[4])].map(x=>x/2*15*D);};
console.log('stretch   pictures     speed m/s     accel  jerk | her accel  jerk | eye turn deg/s, its change | pitch      roll      | eye over her (least) | on screen x, y, size');
for(let s=0;s<8;s++){const a=L2.S[s],b=L2.S[s+1],m=(g,op=Math.max)=>{let o=op===Math.max?-1e9:1e9;for(let n=a;n<b;n++)o=op(o,g(n));return o;};
 const scr=n=>{const w=at(W,n),q=M.dir(M.invRigid(w.rot),V.sub(Q(n),w.eye)),d=-q[2];return[.5+q[0]/d*w.F/2/1.7778,.5-q[1]/d*w.F/2,1.5/d*w.F/2];};
 const al=n=>{const p=om(W,Math.max(0,n-1)),q=om(W,Math.min(N-1,n+1));return len(V.sub(q,p))*15;};
 console.log('S'+(s+1),f(a,0)+'-'+b,f(m(n=>len(dv(E,n,1)),Math.min)),f(m(n=>len(dv(E,n,1)))),f(m(n=>len(dv(E,n,2)))),f(m(n=>len(dv(E,n,3)))),'|',f(m(n=>len(dv(Q,n,2)))),f(m(n=>len(dv(Q,n,3)))),'|',f(m(n=>len(om(W,n)))),f(m(al)),'|',f(m(n=>at(W,n).pitch*D,Math.min),0),f(m(n=>at(W,n).pitch*D),0),f(m(n=>Math.abs(at(W,n).roll*D)),0),'|',f(m(n=>E(n)[1]-Q(n)[1],Math.min),2),'|',[0,1,2].map(i=>f(m(n=>scr(n)[i],Math.min),2)+'-'+m(n=>scr(n)[i]).toFixed(2)).join(' '));}
// air
const bad={};let least=1e9;for(let n=0;n<N;n+=2)for(const q of L2.PLAN){for(const[w,p]of[['eye',E(n)],['her',V.add(Q(n),[0,.2,0])]]){const d=L2.dist(q,p,n);const k=q.id+' (S'+q.s+')';const lim=L2.AIR;if(d<lim){const o=bad[k]=bad[k]||{a:n,b:n,d:1e9,w,p};o.b=n;if(d<o.d){o.d=d;o.at=n;o.w=w;o.p=p;}}least=Math.min(least,d);}}
for(const[w,P]of[['eye',E],['her',Q]])for(let n=0;n<N;n+=2){const p=P(n),g=p[1]-Math.max(0,L2.ground(p[0],p[2]));const q=n>4060&&n<4720||1;if(g<(w==='her'?2:2.4)&&!(n<60)){const k='ground under '+w,o=bad[k]=bad[k]||{a:n,b:n,d:1e9,w,p};o.b=n;if(g<o.d){o.d=g;o.at=n;o.p=p;}}}
console.log('\nless air than '+L2.AIR+' m:',Object.keys(bad).length?'':'nowhere (least '+least.toFixed(1)+')');for(const k in bad){const o=bad[k];console.log('  '+k,o.a+'-'+o.b,'least',o.d.toFixed(1),'at',o.at,o.w,o.p.map(x=>x.toFixed(0)).join(','));}
// the ten things: how long clear to see (its middle in the picture, at least so big, nothing solid between), wide and in a window of .26 that keeps her head in
console.log('\nthing       seen wide (s)  from-to      best size   nearest m | upright with her in it (s)  from-to');
const run=L=>{let o=[0,0,0],a=null;for(let i=0;i<=L.length;i++){if(L[i]&&a==null)a=i;if(!L[i]&&a!=null){if(i-a>o[0])o=[i-a,a,i-1];a=null;}}return o;};
const block=(a,b,n,own,r)=>{const l=len(V.sub(b,a));for(let t=.12;t<1-(r+1)/l;t+=Math.max(.02,2/l)){const p=V.mix(a,b,t);for(const q of L2.PLAN)if(!own.test(q.id)&&L2.dist(q,p,n)<=0)return true;}return false;};
const OWN={lamp:/^home/,railway:/car|rail/,swing:/swing/,ladle:/zz/,red:/wheel red/,pendulum:/pend/,striped:/striped/,whale:/whale/,butterfly:/zz/,clock:/clock/},MIN={lamp:.03,railway:.10,swing:.12,ladle:.10,red:.18,pendulum:.07,striped:.16,whale:.2,butterfly:.04,clock:.1};
for(const id in L2.THINGS){const t=L2.THINGS[id],A=[],U=[];let best=0,nr=1e9;for(let n=0;n<N;n+=2){const w=at(W,n),iv=M.invRigid(w.rot),c=L2.thing(id,n),q=M.dir(iv,V.sub(c,w.eye)),d=-q[2],sz=d>0?2*t.r/d*w.F/2:0,x=.5+q[0]/d*w.F/2/1.7778,y=.5-q[1]/d*w.F/2,h=M.dir(iv,V.sub(V.add(Q(n),[0,.8,0]),w.eye)),hx=.5-h[0]/h[2]*w.F/2/1.7778;
  let ok=d>0&&sz>=MIN[id]&&x>.02&&x<.98&&y>.02&&y<.98&&!(id==='whale'&&(n<3370||n>4060))&&!(id==='butterfly'&&(n<4190||n>4500));if(ok&&block(w.eye,c,n,OWN[id],t.r))ok=false;A.push(ok);U.push(ok&&Math.abs(x-hx)<.26-.02-Math.min(.06,sz*.25/1.7778));if(ok){best=Math.max(best,sz);nr=Math.min(nr,len(V.sub(c,w.eye)));}}
 const a=run(A),u=run(U);console.log(id.padEnd(10),f(a[0]/15),f(a[1]*2,0)+'-'+a[2]*2,f(best,2),f(nr),'  |',f(u[0]/15),f(u[1]*2,0)+'-'+u[2]*2);}
