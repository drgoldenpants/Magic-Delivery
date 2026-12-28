// ---------- S2, the canal: the brick warehouses on both banks ----------
// A house is put together from equal pieces (3.36 m wide, 3.6 m high: whole bricks), each used some hundreds of times: window, dark window, gate, loading door, pillars, bands; roof, tanks, pipes and cranes come on top
{const C=CANAL,BW=3.36,BH=3.6;
 // one field of wall with an opening w wide, from y0 to y1 (y1: spring of the arch), arch h high; the opening is .34 deep
 const field=(g,w,y0,y1,h,mat=C.M().brick,seed=0,H=BH)=>{const N=10,x0=-BW/2,x1=BW/2,O=[];for(let i=0;i<=N;i++){const u=i/N*2-1;O.push([u*w/2,y1+h*(1-u*u)]);}const q=(a,b,c,d)=>{const k=g.n;for(const p of[a,b,c,d])g.p([p[0],p[1],0],[0,0,1],p[0]+BW/2,p[1],mat,seed);g.tri(k,k+1,k+2).tri(k,k+2,k+3);};
  if(y0>0)q([x0,0],[x1,0],[x1,y0],[x0,y0]);q([x0,y0],[-w/2,y0],[-w/2,y1],[x0,y1]);q([w/2,y0],[x1,y0],[x1,y1],[w/2,y1]);q([x0,y1],[-w/2,y1],[-w/2,H],[x0,H]);q([w/2,y1],[x1,y1],[x1,H],[w/2,H]);
  for(let i=0;i<N;i++)q(O[i],O[i+1],[O[i+1][0],H],[O[i][0],H]);const D=-.34,I=(a,b)=>g.quad([a[0],a[1],0],[a[0],a[1],D],[b[0],b[1],D],[b[0],b[1],0],mat,seed+.1);
  I([-w/2,y0],[-w/2,y1]);for(let i=0;i<N;i++){const a=O[i],b=O[i+1];g.quad([a[0],a[1],0],[a[0],a[1],D],[b[0],b[1],D],[b[0],b[1],0],mat,seed+.1);}I([w/2,y1],[w/2,y0]);g.quad([-w/2,y0,D],[-w/2,y0,0],[w/2,y0,0],[w/2,y0,D],C.M().stone,.5);
  // bricks on end over the arch
  for(let i=0;i<N;i++){const a=O[i],b=O[i+1],n=p=>{const s=2*h*(p[0]/(w/2))/(w/2),l=Math.hypot(s,1);return[p[0]+s/l*.26,p[1]+.26/l];},A=n(a),B=n(b);g.quad([a[0],a[1],.035],[b[0],b[1],.035],[B[0],B[1],.035],[A[0],A[1],.035],mat,.9);g.quad([a[0],a[1],0],[b[0],b[1],0],[b[0],b[1],.035],[a[0],a[1],.035],mat,.9);}
  return O;};
 // window: pane and bars of iron, the pane behind
 const pane=(g,w,y0,y1,h,mat)=>{const N=10;for(let i=0;i<N;i++){const f=u=>[u*w/2,y1+h*(1-u*u),-.27],a=i/N*2-1,b=(i+1)/N*2-1;g.quad([a*w/2,y0,-.27],[b*w/2,y0,-.27],f(b),f(a),mat,.5);}};
 const bars=(g,w,y0,y1,h,nx,ny)=>{const M_=C.M();for(let i=0;i<=nx;i++){const u=i/nx*2-1,e=i===0||i===nx?.05:.026;g.box([u*w/2-e/2,y0,-.265],[u*w/2+e/2,y1+h*(1-u*u),-.225],M_.iron,.4);}for(let j=0;j<=ny;j++){const y=mix(y0,y1,j/ny),e=j%ny?.026:.05;g.box([-w/2,y-e/2,-.268],[w/2,y+e/2,-.228],M_.iron,.4);}};
 L2.add({id:'s2houses',from:470,to:1330,
  init(){const M_=C.M(),k={},R=rng(3207),w=1.62,y0=.85,y1=2.62,h=.34,win=field.bind(null);
   const g1=L2.geo();win(g1,w,y0,y1,h);g1.box([-w/2-.12,y0-.14,-.02],[w/2+.12,y0,.12],M_.stone,.6);bars(g1,w,y0,y1,h,4,4);
   const gate=L2.geo();win(gate,2.5,0,2.35,.62);for(const e of[-1,1]){for(let i=0;i<5;i++){const a=e*(.03+i*.243),b=e*(.03+(i+1)*.243-.012);gate.box([min(a,b),.05,-.30],[max(a,b),2.40+.55*(1-((a+b)/2.5)**2),-.22],M_.wood,.35+.1*(i%3));}for(const y of[.5,2.05])gate.box([min(e*.05,e*1.2),y,-.22],[max(e*.05,e*1.2),y+.09,-.19],M_.iron,.4);}
   const door=L2.geo();win(door,1.9,.10,2.75,.30);for(const e of[-1,1]){for(let i=0;i<4;i++){const a=e*(.02+i*.23),b=e*(.02+(i+1)*.23-.012);door.box([min(a,b),.12,-.28],[max(a,b),2.95,-.2],M_.wood,.5+.1*(i%2));}}door.box([-1.15,.02,-.1],[1.15,.12,.62],M_.wood,.5);for(const e of[-1,1])C.bar(door,[e*1.05,-.5,0],[e*1.05,.04,.58],.07,.07,M_.iron,.4);
   const pil=L2.geo().box([-.25,0,-.02],[.25,BH,.16],M_.brick,.35),band=L2.geo().box([-BW/2,-.10,-.02],[BW/2,.12,.10],M_.stone,.55),foot=L2.geo().box([-BW/2,0,-.05],[BW/2,.62,.09],M_.stone,.3);
   const corn=L2.geo().box([-BW/2,.0,-.05],[BW/2,.20,.14],M_.brick,.6).box([-BW/2,.42,-.05],[BW/2,.60,.40],M_.stone,.6);for(let i=0;i<8;i++){const x=-BW/2+(i+.5)*BW/8;corn.box([x-.10,.18,-.02],[x+.10,.44,.30],M_.brick,.7);}
   const lit=L2.geo(),dark=L2.geo();pane(lit,w,y0,y1,h,M_.glasslit);pane(dark,w,y0,y1,h,M_.water);
   // hoist: arm out of the wall over the loading doors, pulley, rope, hook
   const hoist=L2.geo();C.girder(hoist,[0,.2,-.3],[0,.2,2.1],.26,.14,M_.iron,.4);C.bar(hoist,[0,-.9,0],[0,.08,1.5],.09,.09,M_.iron,.4);C.gear(hoist,14,.032,.10,.05,M_.brass,.6,M.mul(M.tr(0,-.05,1.85),M.ry(PI/2)));hoist.cyl([.1,-.05,1.85],[-.1,-.05,1.85],.05,.05,10,M_.iron,.4);
   const hook=L2.geo().cyl([0,0,0],[0,-1,0],.022,.022,6,M_.linen,.4,false);const hk=L2.geo().cyl([0,.02,0],[0,-.16,0],.075,.06,12,M_.brass,.5);for(let i=0;i<9;i++){const p=t=>[.10*sin(t),-.30+.12*cos(t),0];hk.cyl(p(i/9*4.6),p((i+1)/9*4.6),.024,.022,8,M_.iron,.5,false);}
   // things on the roofs
   const pot=L2.geo().box([-.7,0,-.45],[.7,2.6,.45],M_.brick,.45).box([-.82,2.6,-.57],[.82,2.82,.57],M_.stone,.5);for(const x of[-.36,.36])C.turned(pot,[[.17,2.82],[.20,2.9],[.15,3.0],[.14,3.5],[.18,3.56],[.18,3.62],[.12,3.62]],M_.brick,.85,12,M.tr(x,0,0));
   const cowl=C.turned(L2.geo(),[[.30,0],[.30,.9],[.36,.95],[.36,1.0],[.24,1.05],[.24,1.35]],M_.copper,.5,16);C.turned(cowl,[[.42,1.42],[.44,1.46],[.10,1.72],[0,1.75]],M_.verdigris,.5,16);for(let i=0;i<4;i++){const a=i*PI/2;cowl.cyl([.22*cos(a),1.3,.22*sin(a)],[.3*cos(a),1.46,.3*sin(a)],.02,.02,6,M_.iron,.4);}
   const tank=L2.geo();for(let i=0;i<4;i++){const a=(i+.5)*PI/2;C.bar(tank,[1.5*cos(a),0,1.5*sin(a)],[1.25*cos(a),2.6,1.25*sin(a)],.14,.14,M_.iron,.4);C.bar(tank,[1.45*cos(a),.5,1.45*sin(a)],[1.27*cos(a+PI/2),2.4,1.27*sin(a+PI/2)],.06,.06,M_.iron,.4);}C.turned(tank,[[1.6,2.6],[1.6,5.0]],M_.wood,.4,28);for(const y of[2.8,3.4,4.0,4.7])C.turned(tank,[[1.6,y],[1.63,y],[1.63,y+.07],[1.6,y+.07]],M_.iron,.4,28);C.turned(tank,[[1.78,4.98],[1.8,5.04],[.12,6.1],[.1,6.3],[0,6.32]],M_.copper,.4,28);
   const P={win:[],lit:[],dark:[],gate:[],door:[],pil:[],band:[],foot:[],corn:[],hoist:[],pot:[],cowl:[],tank:[]},add=(n,m)=>P[n].push({m,k:[R(),0,0,0]});k.roof=[];k.hook=[];k.smoke=[];k.warm=[];
   // the row of houses along the bank e, from s0 on. Gaps are lanes one looks into
   for(const e of[-1,1]){let s=C.S[0]+6+e*5;while(s<C.S[1]-20){const nb=4+floor(R()*4),W_=nb*BW+.5,low=(e>0&&s+W_>425&&s<545)||(e<0&&s>610)/* the hanging railway goes over the roofs here */,fl=low?2+floor(R()*1.6):3+floor(R()*3.4),D=11+R()*4,H=fl*BH,base=C.Q+.19,back=R()*.5;
     if(!C.clear(s,e,1)||!C.clear(s+W_,e,1)||!C.clear(s+W_/2,e,1)){s+=3;continue;}const F=M.mul(C.m(s+W_/2,e*(C.W+C.YARD+1.5+back),base),M.ry(-e*PI/2)),at=(x,y,z=0)=>M.mul(F,M.tr(x,y,z)),g=L2.geo(),hw=W_/2,ld=1+floor(R()*(nb-2)),tone=.2+.6*R();   // F: x along the front (z looks to the water)
     for(let f=0;f<fl;f++)for(let b=0;b<nb;b++){const x=(b-(nb-1)/2)*BW,m=at(x,f*BH);if(b===ld&&f>0)add('door',m);else if(f===0&&(b===ld||R()<.22))add('gate',m);else{add('win',m);const L=R()<(f===0?.55:.30);add(L?'lit':'dark',m);if(L&&f<2&&R()<.7)k.warm.push(M.pt(m,[0,1.9,1.6]));}if(f)add('band',m);else add('foot',m);if(f===fl-1)add('corn',at(x,H));}
     for(let b=0;b<=nb;b++)for(let f=0;f<fl;f++)add('pil',at((b-nb/2)*BW,f*BH));
     {const m=at((ld-(nb-1)/2)*BW,H+.1);add('hoist',m);k.hook.push({m:M.mul(m,M.tr(0,-.2,1.85)),l:2+R()*(H-5),p:R()*9});}
     // sides, back and roof in one piece
     const B=M_.brick,rk=R(),rise=rk<.55?2.6+R()*1.6:0;g.box([-hw,0,-D],[-hw+.3,H+.6,0],B,tone).box([hw-.3,0,-D],[hw,H+.6,0],B,tone).box([-hw,0,-D-.3],[hw,H+.6,-D],B,tone);
     if(rise){const y=H+.55,o=.45;for(const[a,b]of[[.42,-D/2],[-D-.5,-D/2]])a>b?g.quad([-hw-o,y,a],[hw+o,y,a],[hw+o,y+rise,b],[-hw-o,y+rise,b],M_.slate,.4+.3*R()):g.quad([hw+o,y,a],[-hw-o,y,a],[-hw-o,y+rise,b],[hw+o,y+rise,b],M_.slate,.5);
      for(const q of[-1,1]){const x=q*(hw-.02),t=[[x,y,0],[x,y,-D],[x,y+rise,-D/2]];const j=g.n;for(const p of(q>0?t:[t[1],t[0],t[2]]))g.p(p,[q,0,0],p[2],p[1],B,tone);g.tri(j,j+1,j+2);}C.bar(g,[-hw-o,y+rise,-D/2],[hw+o,y+rise,-D/2],.22,.16,M_.copper,.5);C.bar(g,[-hw-o,y-.03,.46],[hw+o,y-.03,.46],.16,.14,M_.copper,.4);
      // skylights
      for(let i=0;i<nb-1;i++)if(R()<.6){const x=(i-(nb-2)/2)*BW,n=V.norm([0,D/2+.42,rise]),z=V.norm([0,rise,-(D/2+.42)]),m=M.basis([1,0,0],n,V.mul(z,-1),[x,y+rise*.45,.42-(D/2+.42)*.45]);g.add(L2.geo().box([-.75,0,-.9],[.75,.16,.9],M_.iron,.4).box([-.66,.14,-.8],[.66,.20,.8],R()<.5?M_.glasslit:M_.water,.4),m);}}
     else{g.quad([-hw,H+.3,0],[hw,H+.3,0],[hw,H+.3,-D],[-hw,H+.3,-D],M_.slate,.3);if(R()<.75)add('tank',at((R()-.5)*(W_-5),H+.3,-D/2));/* saw-tooth lights */for(let i=0;i<nb-1;i+=2){const x=(i-(nb-2)/2)*BW;g.quad([x-1.3,H+.3,-2],[x-1.3,H+2,-2.01],[x-1.3,H+2,-D+2],[x-1.3,H+.3,-D+2],M_.glasslit,.35);}}
     // smoke goes up from every second house
     const nc=1+floor(R()*2.6);for(let i=0;i<nc;i++){const x=(R()-.5)*(W_-3),z=-D/2+(R()-.5)*3,m=at(x,H+rise*.55+.2,z);add('pot',m);if(i===0&&R()<.65)k.smoke.push({p:M.pt(m,[0,3.7,0]),q:R()});}for(let i=0;i<2;i++)if(R()<.8)add('cowl',at((R()-.5)*(W_-3),H+rise*.4+.2,-2.4-R()*2));
     // rain pipes and a steam main along the front
     for(const x of[-hw+.33,hw-.33]){C.pipe(g,[[x,.1,.30],[x,H*.5,.30],[x,H+.2,.30],[x,H+.45,.44]],.07,M_.copper,.4,10);}
     if(R()<.6){const y=BH*(1+floor(R()*(fl-1)))-.42,r=.11+.07*R(),L=[[-hw+.8,.1,.42],[-hw+.8,y,.42],[hw-1.2,y,.42],[hw-1.2,y+1.6,.42],[hw-1.2,y+1.6,-.2]];C.pipe(g,L,r,R()<.5?M_.copper:M_.verdigris,.5,14);for(let i=1;i<nb;i++)C.bar(g,[(i-nb/2)*BW,y,.1],[(i-nb/2)*BW,y,.42],.05,.12,M_.iron,.4);g.cyl([-hw+.8,1.35,.42],[-hw+.8,1.35,.80],.03,.03,8,M_.brass,.6).cyl([-hw+.8,1.35,.78],[-hw+.8,1.35,.82],.17,.17,18,M_.brass,.7);}
     k.roof.push(L2.mesh(g));s+=W_+(R()<.72?.15+R()*.5:3.2+R()*2.4);}}
   for(const[n,q]of Object.entries({win:g1,lit,dark,gate,door,pil,band,foot,corn,hoist,pot,cowl,tank}))k[n]={g:L2.mesh(q),s:L2.set(P[n])};k.rope=L2.mesh(hook);k.hk=L2.mesh(hk);
   // behind them the city: plain blocks with lit windows, tall stacks
   const far=L2.geo().box([-.5,0,-.5],[.5,1,.5],M_.brick,.25),L=[],S=[];const stack=C.turned(L2.geo(),[[1.7,0],[1.55,1.5],[1.15,24],[1.45,24.6],[1.45,25.4],[1.1,25.6]],M_.brick,.5,20);
   for(let i=0;i<150;i++){const s=60+R()*900,e=R()<.5?-1:1,x=e*(46+R()*170),P_=C.pt(s,x,0),h=9+R()*17,hl=[P_[0]-185,P_[2]+792],l_=.585*hl[0]-.811*hl[1],u_=.811*hl[0]+.585*hl[1];if(L2.ground(P_[0],P_[2])>4.6||P_[2]>-262||l_>-40&&l_<430&&abs(u_)<62||Math.hypot(P_[0]-492,P_[2]+1273)<110||L2.CANAL.near(P_[0],P_[2]).d<42||L2.RAIL.near(P_[0],P_[2]).d<14||L2.boxFree({c:[P_[0],h/2,P_[2]],h:[15,h/2,12],yaw:0}).d<9)continue;L.push({m:M.mul(C.m(s,x,0),M.mul(M.ry(R()),M.sc(12+R()*18,h,10+R()*14))),k:[R(),0,0,0]});if(R()<.16){const m=M.mul(C.m(s+4,x+3,0),M.sc(1,.9+R()*.7,1));S.push({m,k:[R(),0,0,0]});k.smoke.push({p:M.pt(m,[0,25.8,0]),q:R(),big:1});}}
   k.far=L2.mesh(far);k.fs=L2.set(L);k.stack=L2.mesh(stack);k.ss=L2.set(S);return k;},
  frame(n,c){const k=c.kit;for(const m of k.roof)c.solid(m);for(const q of['win','gate','door','pil','band','foot','corn','hoist','pot','cowl','tank'])c.inst(k[q].g,k[q].s);c.inst(k.lit.g,k.lit.s,{glow:.9});c.inst(k.dark.g,k.dark.s);c.inst(k.far,k.fs);c.inst(k.stack,k.ss);
   const rope=[],hk=[];for(const q of k.hook){const a=t=>M.mul(q.m,M.rx(.035*sin(t*.045+q.p))),l=q.l;for(const[L,f]of[[rope,t=>M.mul(a(t),M.sc(1,l,1))],[hk,t=>M.mul(a(t),M.tr(0,-l,0))]])L.push({m:f(n),pm:f(n-.5),k:[q.p/9,0,0,0]});}c.inst(k.rope,rope);c.inst(k.hk,hk);
   for(const p of k.warm)if(V.len(V.sub(p,c.eye))<60)c.lamp({p,col:[2.2,1.15,.42],r:7,soft:.6});
   for(const q of k.smoke){const d=V.len(V.sub(q.p,c.eye));if(d>330)continue;const N=q.big?9:6,S=q.big?1.7:1;for(let i=0;i<N;i++){const u=(n/(210*S)+i/N+q.q)%1;c.steam({p:[q.p[0]+u*u*5*S+u,q.p[1]+u*9*S,q.p[2]+u*1.5],r:(.35+2.3*u)*S,dens:.42*(1-u)*sstep(0,.08,u),col:[.55,.55,.60],seed:(i/N+q.q)%1,age:u*6});}}}});}
