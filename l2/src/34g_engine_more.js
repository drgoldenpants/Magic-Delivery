// ---------- S4 the great engine: governors, sun catchers, the front of the house, steam ----------
const ENX={
 // ten governors along the aisle, twice as tall as a man's house: one turn in 32 pictures (l2/notes/beat.md)
 GOV:[-1,1].flatMap(s=>[0,1,2,3,4].map(k=>({p:[s*21.5,0,64.25+k*25],s,ph:k*1.7+s}))),
 rotor(S){const K=ENS.M;S.rod(K.steel,[0,-.4,0],[0,5.5,0],.15,16);S.box(K.brass,[0,5,0],[.62,.24,.20],.05);S.lathe(K.gilt,[0,5.2,0],[0,1,0],[[0,.16],[.05,.34],[.2,.30],[.32,.12],[.42,.26],[.62,.30],[.84,.16],[1.15,.04],[1.4,0]],24);S.lathe(K.brass,[0,-.1,0],[0,1,0],[[0,.5],[.05,.62],[.25,.62],[.32,.4],[.5,.24],[.5,.1]],24);},
 arm(S){const K=ENS.M;S.bar(K.steel,[0,.1,0],[0,-3.1,0],.13,.17,[0,0,1],.03);S.lathe(K.brass,[0,0,-.26],[0,0,1],[[0,0],[0,.18],[.52,.18],[.52,0]],18);S.lathe(K.brass,[0,-1.9,-.18],[0,0,1],[[0,0],[0,.15],[.36,.15],[.36,0]],16);S.ball(K.gilt,[0,-3.5,0],.66,36);S.lathe(K.brass,[0,-2.98,0],[0,1,0],[[0,.24],[.05,.28],[.14,.26],[.2,.12]],18);S.lathe(K.brass,[0,-4.28,0],[0,1,0],[[0,.03],[.06,.13],[.14,.13]],14);},
 link(S){const K=ENS.M;for(const q of[-1,1])S.bar(K.steel,[0,.08,q*.22],[0,-1.98,q*.22],.09,.06,[0,0,1],.02);S.lathe(K.brass,[0,-1.9,-.30],[0,0,1],[[0,0],[0,.13],[.6,.13],[.6,0]],14);},
 sleeve(S){const K=ENS.M;S.lathe(K.brass,[0,0,0],[0,1,0],[[-.45,.17],[-.45,.52],[-.40,.58],[-.28,.58],[-.24,.36],[-.08,.36],[-.04,.58],[.08,.58],[.13,.50],[.2,.3],[.2,.17]],28);S.box(K.brass,[0,0,0],[.60,.13,.17],.04);},
 // matrix of the part of a governor. what: 0 rotor, 1 arm, 2 link, 3 sleeve; e = side of the arm
 gov(g,what,e,n){const a=ENG.gov(n,g.ph),B=M.mul(M.mul(M.tr(g.p[0],0,g.p[2]),M.sc(2,2,2)),M.mul(M.tr(0,11.9,0),M.ry(g.s*TAU*(n-ENG.N0)/32+g.ph)));if(what===0)return B;if(what===3)return M.mul(B,M.tr(0,5-3.8*cos(a),0));
  return M.mul(B,what===1?M.mul(M.tr(e*.45,5,0),M.rz(e*a)):M.mul(M.tr(e*(.45+1.9*sin(a)),5-1.9*cos(a),0),M.rz(-e*a)));},
 // ---- sun catchers: a dish of brass in a toothed ring, turned by a pinion; it looks half way between the sun and the place it lights
 CAT:[{p:[-50,103,221],r:7,to:[-8,20,120]},{p:[50,103,221],r:7,to:[8,20,120]},{p:[-22.5,153.5,-69],r:6.2,to:[-8,146,-20]},{p:[16.5,160,-73],r:6.2,to:[-4,152,-55]}],
 dish(S,r){const K=ENS.M,P=[];for(let i=0;i<=14;i++){const x=r*i/14;P.push([-.16*(r-x*x/r),x]);}// hollow towards +z
  S.turn(K.gilt,P,96);S.turn(K.copper,P.map(([z,x])=>[z-.22,x]).reverse(),64);S.turn(K.brass,[[-.5,r-.05],[-.5,r+.45],[.35,r+.45],[.42,r+.1],[.35,r-.05]],96);
  const z=Math.round(r*14);for(let i=0;i<z;i++){const a=i/z*TAU;S.at(M.basis([-sin(a),cos(a),0],[cos(a),sin(a),0],[0,0,-1],[cos(a)*(r+.6),sin(a)*(r+.6),-.08]),s=>s.box(K.brass,[0,0,0],[.12,.17,.36],.03));}
  for(let i=0;i<8;i++){const a=i/8*TAU;S.bar(K.green,[0,0,-.16*r-.6],[cos(a)*r,sin(a)*r,-.55],.34,.5,[cos(a+1.57),sin(a+1.57),0],.05,K.gilt);}for(const t of[.42,.74])S.turn(K.green,[[-.16*r*(1-t*t)-.62,r*t-.16],[-.16*r*(1-t*t)-.62,r*t+.16],[-.16*r*(1-t*t)-.3,r*t+.16],[-.16*r*(1-t*t)-.3,r*t-.16],[-.16*r*(1-t*t)-.62,r*t-.16]],48);
  S.lathe(K.brass,[0,0,-.16*r-.9],[0,0,1],[[-.5,0],[-.5,.6],[0,.9],[.5,.9]],28);for(const q of[-1,1])S.lathe(K.steel,[q*(r+.4),0,-.1],[q,0,0],[[0,.42],[1.3,.42],[1.3,0]],18);},
 // fork and foot of a catcher, standing still. y0: where it stands
 fork(S,c,y0){const K=ENS.M,[x,y,z]=c.p,R=c.r+1.25,A=ENH.arch(R,R*1.02,12);for(let i=0;i<12;i++)for(const q of[-1,1])S.bar(K.green,[x+q*A[i][0],y-A[i][1],z],[x+q*A[i+1][0],y-A[i+1][1],z],.55,.85,[0,0,1],.07,K.gilt);for(const q of[-1,1]){S.box(K.green,[x+q*R,y+.2,z],[.42,1.0,.62],.08,K.gilt);S.lathe(K.brass,[x+q*(R-.55),y,z],[q,0,0],[[0,.5],[0,.75],[.95,.75],[1.05,.6],[1.05,0]],24);}
  S.lathe(K.green,[x,y0,z],[0,1,0],[[0,2.2],[.5,2.2],[.7,1.5],[1.6,.9],[y-R*1.02-y0-.6,.75],[y-R*1.02-y0-.3,1.3],[y-R*1.02-y0+.4,1.3],[y-R*1.02-y0+.5,.5]],32);S.boltRing(K.steel,[x,y0+.5,z],[0,1,0],1.85,12,.14);},
 aim(c,n){const l=L2.light(n),s=ENL.at(n,l).uSun,t=V.norm(V.sub(c.to,c.p)),z=V.norm(V.add(s,t)),x=V.norm(V.cross([0,1,0],z)),y=V.cross(z,x);return M.basis(x,y,z,c.p);},
 // ---- outside
 still(S,G,LL){const K=ENS.M;for(const g of this.GOV)S.at(M.mul(M.tr(...g.p),M.sc(2,2,2)),s=>ENW.govBase(s));for(const g of this.GOV)S.rod(K.steel,[g.p[0]+g.s*3,ENG.CR.y,g.p[2]],[g.s*31.5,ENG.CR.y,g.p[2]],.3,14);
  this.front(S,G,LL);this.yard(S,G,LL);
  // the way out, seen from outside: frame, balcony, the catchers on their brackets
  const A=ENH.arch(9.2,15,14),X=-11.5;for(const q of[-1,1]){for(let i=0;i<14;i++)S.bar(K.stone,[X+q*(A[i][0]+.6),151+A[i][1],-50],[X+q*(A[i+1][0]+.6),151+A[i+1][1],-50],1.5,1.0,[0,0,1],.12);S.bar(K.stone,[X+q*9.8,136,-50],[X+q*9.8,151,-50],1.5,1.0,[0,0,1],.12);}
  S.box(K.stone,[X,136.0,-52.5],[13,.5,4],.12);for(const q of[-1,-.33,.33,1])S.bar(K.stone,[X+q*11,128,-46.5],[X+q*11,135.6,-55.6],1.0,1.4,[0,1,0],.12);
  for(const c of this.CAT.slice(2)){const y0=c.p[1]-c.r*1.02-3.4,s=Math.sign(c.p[0]);this.fork(S,c,y0);S.box(K.plate,[c.p[0],y0-.15,c.p[2]],[3.4,.15,3.4],.05);for(const q of[-1,1]){S.lattice(K.green,[c.p[0]+q*2.6,y0-.8,c.p[2]-2.6],[c.p[0]+q*2.6,y0-.8,-46.2],.6,1.2,[0,1,0],{t:.18,k:1,edge:K.gilt});S.beam(K.green,[c.p[0]+q*2.6,y0-1.2,c.p[2]-1.5],[c.p[0]+q*2.6,y0-17,-46.3],.5,.8,[0,1,0],.08,{edge:K.gilt,rib:3});}
   S.rail(K.gun,[[c.p[0]-3.3,y0,c.p[2]-3.3],[c.p[0]+3.3,y0,c.p[2]-3.3]],{step:1.4,knob:K.brass});ENH.lamp(S,G,LL,[c.p[0]+s*3,y0+2.6,c.p[2]+2],1.4,{});S.bar(K.brass,[c.p[0]+s*3,y0,c.p[2]+2],[c.p[0]+s*3,y0+2.2,c.p[2]+2],.09,.09,[1,0,0],.02);}},
 // the south front: a gable with one great pointed gate, two turrets, on them the catchers
 front(S,G,LL){const K=ENS.M,a=31,h=35,sp=25,P=ENH.arch(a,h,24),W_=43,Z=219,g=x=>87-24*abs(x)/W_,at=(x,y,z=Z)=>[x,y,z];S.seed=.3;
  for(const q of[-1,1]){S.face([at(q*W_,0),at(q*a,0),at(q*a,g(a)),at(q*W_,g(W_))],K.brick,[0,0,1]);S.face([at(q*a,0),at(q*a,sp),at(q*a,sp,213),at(q*a,0,213)],K.stone,[-q,0,0]);
   for(let i=0;i<24;i++){const[b,c]=[P[i],P[i+1]];S.face([at(q*b[0],sp+b[1]),at(q*c[0],sp+c[1]),at(q*c[0],g(c[0])),at(q*b[0],g(b[0]))],K.brick,[0,0,1]);S.face([at(q*b[0],sp+b[1]),at(q*c[0],sp+c[1]),at(q*c[0],sp+c[1],213),at(q*b[0],sp+b[1],213)],K.stone,[-q,-.4,0]);
    S.bar(K.stone,at(q*(b[0]+.6),sp+b[1],Z+.2),at(q*(c[0]+.6),sp+c[1],Z+.2),1.6,1.1,[0,0,1],.14);S.bar(K.green,at(q*(b[0]+2.1),sp+b[1]+.5,Z+.3),at(q*(c[0]+2.1),sp+c[1]+.5,Z+.3),1.3,.9,[0,0,1],.1,K.gilt);
    // the gate is set like the inside of a wheel: brass teeth stand round it
    const m=V.mix([...b,0],[...c,0],.5),t=V.norm([c[0]-b[0],c[1]-b[1],0]),N=[t[1],-t[0]];S.at(M.basis([q*t[0],t[1],0],[q*N[0],N[1],0],[0,0,-q],[q*(m[0]+N[0]*3.9),sp+m[1]+N[1]*3.9,Z+.35]),s=>s.box(K.brass,[0,0,0],[.62,1.15,.55],.14));}
   for(let y=1.6;y<sp;y+=2.7)S.box(K.brass,[q*(a+3.9),y,Z+.35],[1.15,.62,.55],.14);S.bar(K.stone,at(q*(a+.6),0,Z+.2),at(q*(a+.6),sp,Z+.2),1.6,1.1,[0,0,1],.14);S.bar(K.green,at(q*(a+2.1),0,Z+.3),at(q*(a+2.1),sp,Z+.3),1.3,.9,[0,0,1],.1,K.gilt);
   // coping, turret, slits with light behind
   S.bar(K.stone,at(q*W_,g(W_)+.4,216.4),at(0,g(0)+.4,216.4),1.3,6.2,[0,0,1],.2);for(let i=1;i<8;i++){const x=q*W_*i/8;S.lathe(K.gilt,[x,g(x)+1,Z-.6],[0,1,0],[[0,.4],[.3,.55],[.5,.25],[1.4,.12],[2.2,0]],12);}
   const X=q*50,T=7;S.box(K.brick,[X,44,Z],[T,44,T],.1);for(const y of[2,18,34,60,80,87.6])S.box(K.stone,[X,y,Z],[T+.55,y>87?1.0:.55,T+.55],.14);for(const e of[-1,1])for(const f of[-1,1])S.box(K.stone,[X+e*(T-.3),44,Z+f*(T-.3)],[.9,44,.9],.14);
   for(const[y0,y1]of[[22,31],[40,55],[64,76]])for(const e of[-2.6,2.6]){S.box(K.stone,[X+e,(y0+y1)/2,Z+T],[1.6,(y1-y0)/2+.7,.35],.1);G.face([[X+e-1,y0,Z+T+.37],[X+e+1,y0,Z+T+.37],[X+e+1,y1,Z+T+.37],[X+e-1,y1,Z+T+.37]],K.window,[0,0,1]);for(const o of[-1,0,1])S.bar(K.iron,[X+e+o,y0,Z+T+.42],[X+e+o,y1,Z+T+.42],.14,.1,[0,0,1],0);for(let y=y0;y<=y1;y+=1.5)S.bar(K.iron,[X+e-1,y,Z+T+.42],[X+e+1,y,Z+T+.42],.10,.1,[0,1,0],0);}
   S.rail(K.gun,[[X-T,88.6,Z+T],[X+T,88.6,Z+T]],{step:1.5,knob:K.brass});ENH.lamp(S,G,LL,[X-q*(T+1.6),20,Z+T],2.6,{k:.6,w:30,arm:[q*1.8,1.4,0]});}
  this.CAT.slice(0,2).forEach(c=>this.fork(S,c,88.6));
  // a wheel for a rose window over the gate
  const c=[0,72.5,Z+.3];S.turn(K.stone,[[-.3,6.2],[.5,6.2],[.6,6.9],[-.3,7.0]],64,c);S.turn(K.gilt,[[.0,5.3],[.5,5.3],[.55,6.1],[0,6.1]],64,c);G.face([[-5.5,67,Z+.06],[5.5,67,Z+.06],[5.5,78,Z+.06],[-5.5,78,Z+.06]],K.window,[0,0,1]);for(let i=0;i<12;i++){const t=i/12*TAU;S.bar(K.gilt,V.add(c,[cos(t)*1.2,sin(t)*1.2,.25]),V.add(c,[cos(t)*5.4,sin(t)*5.4,.25]),.3,.3,[0,0,1],.05);}S.lathe(K.gilt,c,[0,0,1],[[0,1.5],[.5,1.5],[.7,1.1],[.9,.4],[1,0]],32);
  for(let i=1;i<24;i+=3)for(const q of[-1,1])ENH.lamp(S,G,LL,[q*(P[i][0]-.9),sp+P[i][1]-.6,Z+.6],1.8,{k:.35,w:26});
  S.lathe(K.gilt,[0,87.6,216.4],[0,1,0],[[0,1.2],[.6,1.5],[1,.6],[3,.35],[3.4,.8],[4,.9],[4.6,.5],[8,.05]],20);},
 // the ground round the house, at the height of the city's streets: paving, two tracks into the gate, lamps, walls, coal
 yard(S,G,LL){const K=ENS.M,Y=4.05,f=(x0,x1,z0,z1,y0=Y,y1=Y)=>{const nx=Math.ceil((x1-x0)/12),nz=Math.ceil((z1-z0)/12);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=mix(x0,x1,i/nx),b=mix(x0,x1,(i+1)/nx),c=mix(z0,z1,j/nz),d=mix(z0,z1,(j+1)/nz),h=z=>mix(y0,y1,(z-z0)/(z1-z0));S.seed=hash1(i*7.1+j*3.3);S.face([[a,h(d),d],[b,h(d),d],[b,h(c),c],[a,h(c),c]],K.slate,[0,1,0]);}};
  f(-66,66,219,238);f(-31,31,211,219,ENG.FL+.03,Y);for(const q of[-1,1]){const x=(a,b,c,d)=>q>0?f(a,b,c,d):f(-b,-a,c,d);x(43,66,46,219);x(46,66,-70,46);}f(-46,46,-70,-46);
  for(const q of[-1,1])for(const e of[-.75,.75]){const x=q*10+e;for(const[a,b]of[[[x,Y+.1,238],[x,Y+.1,219]],[[x,Y+.1,219],[x,ENG.FL+.12,211]],[[x,ENG.FL+.12,211],[x,ENG.FL+.12,60]]])S.bar(K.steel,a,b,.16,.18,[0,1,0],.02);}
  // the two tracks of the yard outside (x -16 and -10) become one by a switch before the gate; the right one ends at a buffer
  for(const e of[-.75,.75])for(let i=0;i<10;i++){const f=t=>[mix(-16,-10,sstep(0,1,t))+e,Y+.1,mix(238,219.5,t)];S.bar(K.steel,f(i/10),f((i+1)/10),.16,.18,[0,1,0],.02);}
  S.box(K.redgold,[10,Y+1.15,237.4],[1.5,.28,.22],.06,K.iron);for(const e of[-.8,.8])S.box(K.iron,[10+e,Y+.6,237.7],[.16,.65,.2],.04);
  // trucks on the rails in the hall: spare wheels, shafts, casks, coal
  for(const[x,z,k]of[[-10,194,0],[-10,184.6,2],[10,176,1],[10,150,0],[-10,139,3],[-10,129.6,1],[10,112,2],[10,102.6,3],[-10,88,0]])S.at(M.tr(x,ENG.FL+.2,z),S=>{
   for(const q of[-1,1])for(const e of[-2.7,-1.5,1.5,2.7]){S.lathe(K.steel,[q*.62,.45,e],[q,0,0],[[0,.0],[0,.52],[.08,.52],[.1,.44],[.24,.42],[.24,.14],[.3,.12],[.3,0]],20);}
   S.box(K.green,[0,1.05,0],[1.5,.17,4.1],.05,K.gilt);for(const q of[-1,1]){S.box(K.gun,[q*1.0,.72,0],[.12,.18,3.7],.03);for(const e of[-.8,.8])S.lathe(K.gun,[e,.98,q*4.1],[0,0,q],[[0,.12],[.4,.12],[.42,.26],[.52,.26],[.54,0]],14);}
   if(k===0){for(const[e,r,m]of[[-2.2,2.3,K.brass],[-.9,1.9,K.steel],[.4,2.4,K.brass],[1.9,1.7,K.gun]]){S.lathe(m,[0,1.22+r,e-.22],[0,0,1],[[0,r*.30],[0,r*.42],[.1,r*.44],[.1,r*.80],[0,r*.82],[0,r*.94],[.44,r*.94],[.44,r*.82],[.34,r*.80],[.34,r*.44],[.44,r*.42],[.44,r*.30]],36);const nt=Math.round(r*14);for(let i=0;i<nt;i++){const t=i/nt*TAU;S.at(M.mul(M.tr(0,1.22+r,e),M.rz(t)),S=>S.box(m,[r*.99,0,0],[r*.06,.14,.22],0));}}for(const q of[-1,1])S.bar(K.wood,[q*1.3,1.3,-3.2],[q*1.3,1.3,3.2],.3,.3,[0,1,0],.03);}
   else if(k===1){for(const[a,y,r]of[[-.85,1.62,.4],[0,1.62,.4],[.85,1.62,.4],[-.42,2.32,.4],[.42,2.32,.4]])S.rod(y>2?K.copper:K.steel,[a,y,-3.8+y*.2],[a,y,3.6],r,20);for(const e of[-2.4,2.2])S.bar(K.wood,[-1.45,1.3,e],[1.45,1.3,e],.24,.2,[0,1,0],.02);}
   else if(k===2){for(let i=0;i<4;i++)for(const q of[-.72,.72]){S.lathe(K.wood,[q,1.22,-2.85+i*1.9],[0,1,0],[[0,0],[0,.55],[.4,.68],[.9,.72],[1.4,.68],[1.8,.55],[1.8,0]],20);for(const y of[.3,1.5])S.lathe(K.brass,[q,1.22+y,-2.85+i*1.9],[0,1,0],[[-.09,.62],[-.09,.69],[.09,.69],[.09,.62]],20);}}
   else{for(const q of[-1,1]){S.box(K.wood,[q*1.42,1.85,0],[.07,.62,3.9],.02,K.iron);S.box(K.wood,[0,1.85,q*3.85],[1.42,.62,.07],.02,K.iron);}for(let i=0;i<70;i++){const h=hash1(i*3.1+z),t=hash1(i*5.7),r=.26+.22*hash1(i*1.3);S.at(M.mul(M.tr(mix(-1.2,1.2,h),2.15+.55*(1-abs(h*2-1))*(1-Math.pow(abs(t*2-1),3)),mix(-3.6,3.6,t)),M.mul(M.rx(h*9),M.rz(t*7))),S=>S.box(K.oil,[0,0,0],[r,r*.8,r*.9],.06));}}});
  for(const q of[-1,1]){// a low wall with piers at the edge of the yard, lamps on it
   for(const[a,b]of[[24,42],[42,60]]){S.box(K.brick,[q*(a+b)/2,Y+.8,236.6],[(b-a)/2,.8,.35],.05);S.box(K.stone,[q*(a+b)/2,Y+1.7,236.6],[(b-a)/2,.14,.5],.05);}
   for(const x of[24,42,60]){S.box(K.brick,[q*x,Y+1.4,236.6],[.75,1.4,.75],.05);S.box(K.stone,[q*x,Y+2.95,236.6],[.95,.2,.95],.06);S.rod(K.gun,[q*x,Y+3.1,236.6],[q*x,Y+6.2,236.6],.10,10);ENH.lamp(S,G,LL,[q*x,Y+6.6,236.6],1.5,{k:.5,w:20});}
   for(let i=0;i<4;i++){const z=190-i*38,x=q*42.6;S.box(K.brick,[x+q*1.2,30,z],[1.6,30,1.7],.1);S.box(K.stone,[x+q*1.2,60.4,z],[1.9,.5,2.0],.1);}
   for(let i=0;i<9;i++){const h=hash1(i*5.7+q),z=226+4*hash1(i*2.3),x=q*(36+i*1.7);S.box(K.wood,[x,Y+.55+(i%3===0?1.1:0),z],[.7,.55,.6+.2*h],.05,K.iron);if(i%3===0)S.box(K.wood,[x,Y+.55,z],[.75,.55,.8],.05,K.iron);}}},
 // steam from the valves of the engines at every dead point
 steam(n,plume,z0){const C=ENG.CR,W=ENG.W;for(const s of[-1,1])for(let k=0;k<C.N;k++){const z=C.z0+k*C.dz;if(z>z0+4||z<z0-80)continue;const on=q=>{const a=ENG.crank(s,k,q).a/PI,u=(a-floor(a))*48;return sstep(0,2,u)*(1-sstep(9,15,u));};plume({p:M.pt(W,[s*(C.x-3.2),28.0,z-1.6]),dir:M.dir(W,V.norm([-s*.55,1,-.15])),v:10,tau:.42,r0:.22,r1:2.1,life:1.7,rate:20,rise:.7,wind:0,turb:.5,sun:0,amb:.9,dens:.42,on,seed:61+k+(s>0?20:0)});}}
};
