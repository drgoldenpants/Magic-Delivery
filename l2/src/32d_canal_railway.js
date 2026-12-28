// ---------- S2, the canal: the hanging railway over the water ----------
// One rail under a lattice girder, carried by frames that stand with their legs on both quays. RAIL.head(n): metres along the canal where the nose of the train is; it comes from behind, over her head, and runs on ahead
{const C=CANAL,RL=C.RAIL={x:3.6,y:16.4,step:28,cars:3,len:11.2,gap:1.0,s0:-84,s1:640,head:n=>C.s(1000)+4+(n-1000)*29.6/30};
 L2.add({id:'s2rail',from:470,to:1330,
  init(){const M_=L2.M,I=M_.iron,k={g:[]},x=RL.x,y=RL.y;
   // girder: two booms, posts and crosses; under it the rail
   for(let s=RL.s0;s<RL.s1;s+=RL.step*2){const g=L2.geo(),e=min(s+RL.step*2,RL.s1);C.sweep(g,[[x+.20,y-.05],[x+.20,y+.10],[x-.20,y+.10],[x-.20,y-.05],[x+.20,y-.05]],s,e,I,.4,1,2);C.sweep(g,[[x+.30,y+1.75],[x+.30,y+1.95],[x-.30,y+1.95],[x-.30,y+1.75],[x+.30,y+1.75]],s,e,I,.45,1,2);C.sweep(g,[[x+.05,y-.32],[x+.05,y-.05],[x-.05,y-.05],[x-.05,y-.32],[x+.05,y-.32]],s,e,I,.5,1,2);C.sweep(g,[[x+.11,y-.42],[x+.11,y-.32],[x-.11,y-.32],[x-.11,y-.42],[x+.11,y-.42]],s,e,M_.steel,.6,1,2);
    for(let q=s;q<e-.01;q+=2)for(const o of[-.24,.24]){const a=C.pt(q,x+o*.8,y+.1),b=C.pt(q,x+o,y+1.78),c=C.pt(q+2,x+o*.8,y+.1),d=C.pt(q+2,x+o,y+1.78);C.bar(g,a,b,.10,.10,I,.45,[1,0,0]);C.bar(g,a,d,.05,.09,I,.5);C.bar(g,b,c,.05,.09,I,.5);}k.g.push(L2.mesh(g));}
   // the frame: two legs each side that lean together, a bow above, lattice between
   const f=L2.geo(),X=C.W+3.6,Y=y+3.1,leg=u=>[X-2.6*u*u*u,C.Q+(Y-1.4-C.Q)*u];for(const e of[-1,1]){for(const z of[-1.15,1.15]){let p=null;for(let i=0;i<=9;i++){const u=i/9,[a,h]=leg(u),q=[e*a,h,z*(1-.55*u)];if(p){C.girder(f,p,q,.34,.26,I,.4,[e,0,0]);C.bar(f,[p[0],p[1],-p[2]],q,.05,.09,I,.5);if(i%3===0)C.bar(f,[q[0],q[1],-q[2]],q,.10,.12,I,.45);}p=q;}}
    f.box([e*X-.7,C.Q,-1.7],[e*X+.7,C.Q+.7,1.7],M_.stone,.4).box([e*X-.5,C.Q+.7,-1.45],[e*X+.5,C.Q+.8,1.45],I,.5);
    // the round corner between leg and beam
    const[a1,h1]=leg(1);let p=null;for(let i=0;i<=8;i++){const t=i/8*PI/2,q=[e*(a1-1.4+1.4*cos(t)),h1+1.4*sin(t)];if(p)for(const z of[-.52,.52])C.girder(f,[...p,z],[...q,z],.34,.26,I,.4,[e*cos(t),sin(t),0]);p=q;}
    // knee: a quarter ring with rings in it
    for(const z of[-.45,.45])for(let j=0;j<10;j++){const t=q=>{const w=q/10*PI/2;return[e*(a1-3.6+3.4*sin(w)),h1-2.2+3.4*cos(w),z];};f.cyl(t(j),t(j+1),.05,.05,8,I,.5,false);}}
   const a1=leg(1)[0]-1.4;for(const z of[-.52,.52]){C.girder(f,[-a1,Y,z],[a1,Y,z],.36,.26,I,.4);C.girder(f,[-a1,Y-1.05,z],[a1,Y-1.05,z],.26,.22,I,.4);for(let i=0;i<14;i++){const a=mix(-a1,a1,i/14),b=mix(-a1,a1,(i+1)/14);C.bar(f,[a,i%2?Y:Y-1.05,z],[b,i%2?Y-1.05:Y,z],.05,.10,I,.5);}}for(let i=0;i<=7;i++){const a=mix(-a1,a1,i/7);C.bar(f,[a,Y,-.52],[a,Y,.52],.1,.1,I,.45);}
   for(const o of[-.2,.2])C.bar(f,[x+o,y+1.9,0],[x+o,Y-1.0,0],.12,.30,I,.5,[0,0,1]);k.frame=L2.mesh(f);const st=[];for(let s=RL.s0+9;s<RL.s1;s+=RL.step){const near=[C.PL.one,C.PL.two].map(n=>C.s(n)).some(q=>abs(q-s)<6);if(near)s+=7;st.push({m:C.m(s),k:[hash1(s),0,0,0]});}k.fs=L2.set(st);
   // ---- a car, hung under the rail: nose along -z, y 0 = the rail ----
   const c=L2.geo(),lt=L2.geo(),L=RL.len/2,w=1.12,O=[[0,-3.78],[.55,-3.76],[.92,-3.55],[1.10,-3.15],[w,-2.55],[w,-1.55],[1.02,-1.15],[.72,-.92],[0,-.82]],ends=(z)=>{const u=clamp((abs(z)-(L-1.5))/1.5);return Math.sqrt(max(0,1-u*u*.80));},Z=[];for(let i=0;i<=28;i++)Z.push(mix(-L,L,i/28));
   const col=j=>j<=3?M_.paint:j<=5?M_.brass:M_.copper;for(const e of[-1,1])for(let j=0;j+1<O.length;j++){const base=c.n,a=O[j],b=O[j+1];for(const z of Z){const q=ends(z),N=V.norm([e*(b[1]-a[1]),-(b[0]-a[0]),.0]);for(const[p,v]of[[a,0],[b,1]])c.p([e*p[0]*q,(p[1]+2.3)*mix(.86,1,q)-2.3,z],V.norm([N[0],N[1],Math.sign(z)*(1-q)*1.6]),z+9,p[1]+4,j===4?M_.paint:col(j),j===4?.75:.45);}for(let i=0;i<Z.length-1;i++){const t=base+2*i;e>0?c.tri(t,t+3,t+2).tri(t,t+1,t+3):c.tri(t,t+2,t+3).tri(t,t+3,t+1);}}
   for(const z of[-L,L]){const q=ends(z),P=[...O.map(p=>[p[0]*q,(p[1]+2.3)*mix(.86,1,q)-2.3]),...O.slice(1,-1).reverse().map(p=>[-p[0]*q,(p[1]+2.3)*mix(.86,1,q)-2.3])],s=Math.sign(z),m=c.p([0,-2.3,z],[0,0,s],0,0,M_.paint,.4),b=c.n;for(const p of P)c.p([...p,z],[0,0,s],p[0],p[1],M_.paint,.4);for(let i=0;i<P.length;i++){const j=(i+1)%P.length;s>0?c.tri(m,b+i,b+j):c.tri(m,b+j,b+i);}}
   // windows: warm light, brass frames; a row of portholes in the ends
   for(const e of[-1,1]){for(let i=0;i<7;i++){const z=-3.75+i*1.25,X=e*(w+.004);const a=[X,-2.45,z-.48],b=[X,-2.45,z+.48],d=[X,-1.62,z-.48],t=[X,-1.62,z+.48];e>0?lt.quad(b,a,d,t,M_.glasslit,.5):lt.quad(a,b,t,d,M_.glasslit,.5);for(const[p,q]of[[a,b],[b,t],[t,d],[d,a]])C.bar(c,p,q,.05,.05,M_.brass,.7,[1,0,0]);}
    for(const y0 of[-3.05,-2.58,-1.5])C.bar(c,[e*(w+.01),y0,-L+1.5],[e*(w+.01),y0,L-1.5],.035,.05,M_.brass,.7);for(let i=0;i<24;i++)c.cyl([e*(w-.02),-2.80,-4.1+i*.356],[e*(w+.03),-2.80,-4.1+i*.356],.022,.018,6,M_.brass,.8);}
   for(const s of[-1,1]){C.turned(lt,[[.30,.02],[0,.05]],M_.glasslit,.8,24,M.mul(M.tr(0,-2.05,s*(L+.01)),M.rx(s*PI/2)));C.turned(c,[[.30,-.04],[.37,-.04],[.37,.07],[.30,.07]],M_.brass,.7,24,M.mul(M.tr(0,-2.05,s*L),M.rx(s*PI/2)));
    // bogie: frame, two wheels on the rail, spring
    const z=s*(L-2.5);for(const q of[-.72,.72])c.cyl([-.13,.26-.32,z+q],[.13,.26-.32,z+q],.30,.30,24,M_.steel,.6).cyl([.13,.26-.32,z+q],[.17,.26-.32,z+q],.36,.36,24,M_.steel,.5).cyl([.16,-.06,z+q],[.30,-.06,z+q],.09,.09,12,M_.brass,.7);C.bar(c,[.36,-.06,z-1.05],[.36,-.06,z+1.05],.10,.26,I,.4);C.bar(c,[.36,-.06,z],[.36,-.70,z],.14,.5,I,.4,[0,0,1]);C.bar(c,[.40,-.66,z],[-.1,-.66,z],.5,.16,I,.4);C.turned(c,[[.17,-.95],[.17,-.62]],M_.steel,.5,14,M.tr(0,0,z));}
   // over the roof a brass flask and pipes: it runs on stored steam
   c.cyl([.62,-.72,-2.2],[.62,-.72,2.2],.17,.17,16,M_.brass,.5).cyl([-.62,-.72,-2.2],[-.62,-.72,2.2],.17,.17,16,M_.copper,.5);C.pipe(c,[[.62,-.72,2.2],[.62,-.72,3.2],[0,-.75,3.6]],.05,M_.copper,.5,8);
   k.car=L2.mesh(c);k.lit=L2.mesh(lt);return k;},
  frame(n,c){const k=c.kit;for(const g of k.g)c.solid(g);c.inst(k.frame,k.fs);
   const at=(t,i)=>{const s=RL.head(t)-RL.len/2-i*(RL.len+RL.gap),a=C.pt(s+3,RL.x,0),b=C.pt(s-3,RL.x,0),d=V.norm(V.sub(a,b)),p=C.pt(s,RL.x,RL.y-.42);/* it swings a little out in the bends and after every joint */const sw=.012*sin(t*.071+i*.9)+.008*sin(t*.043+i);return M.mul(M.basis([-d[2],0,d[0]],[0,1,0],V.mul(d,-1),p),M.rz(sw));};
   for(let i=0;i<RL.cars;i++){const m=at(n,i),pm=at(n-.5,i);c.solid(k.car,m,pm);c.solid(k.lit,m,pm,{glow:1.1});const q=M.pt(m,[0,-3.9,0]);c.lamp({p:M.pt(m,[-1.7,-2.1,0]),col:[4.5,2.4,.9],r:13,soft:.8});for(const e of[-1,1])c.glow({p:M.pt(m,[e*1.25,-2.0,0]),r:2.6,col:[.16,.085,.03]});
    if(i===0){const h=M.pt(m,[0,-2.05,-RL.len/2-.1]);c.glow({p:h,r:1.6,col:[1.3,.85,.42]});c.lamp({p:M.pt(m,[0,-2.4,-RL.len/2-2.5]),col:[14,8.4,3.8],r:24,soft:1});}else if(i===RL.cars-1){const h=M.pt(m,[0,-2.05,RL.len/2+.1]);c.glow({p:h,r:1.2,col:[1.2,.12,.05]});}
    // two small puffs at the bogies
    for(let j=0;j<5;j++){const u=(n/40+j/5+i*.13)%1,p=M.pt(at(n-u*40,i),[.75,-.55,RL.len/2-1.6]);c.steam({p:[p[0],p[1]+u*1.1,p[2]],r:.14+.65*u,dens:.34*(1-u)*sstep(0,.1,u),col:[.85,.85,.92],seed:(j/5+i*.13)%1,age:u*1.4});}}}});}
