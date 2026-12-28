// ---------- level 2, S7, the glass garden: puts it together ----------
{const K=KIT,mk=g=>L2.mesh(g),H=PALMH,P=PALM,B=P.B,tr=M.tr,W=(...m)=>m.reduce((a,b)=>M.mul(a,b)),WHITE=[.64,.75,.68],MINT=[.40,.60,.52];
L2.add({id:'S7 house',from:3700,to:5400,init(){const k={};k.gable=[163.5,156.5].map(y=>mk(H.gable(y)));k.gableGlass=[163.5,156.5].map(y=>mk(H.gableGlass(y)));k.beds=PALMB.make();FLIT.warm();for(const q of['fount','crown','cart','arm','cartwheel','basket','stand'])k[q]=mk(PALMT[q]());for(const i of[0,1,2])k['in'+i]=mk(PALMT.inlay(i));k.hang=L2.set(PALMT.hang.map(q=>({m:M.mul(B,M.mul(tr(q[1],q[2],-q[0]),M.ry(q[3]))),k:[hash1(q[3]),0,0,0]})),{cell:60});for(const q of['rib','bars','blinds','wall','col','arcade','wing','wingGlass','quadrant','floor','water'])k[q]=mk(H[q]());
  k.glass=[0,1,2,3].map(i=>mk(H.glass(i*40,i*40+40)));const row=(n,f)=>L2.set(Array.from({length:n},(_,i)=>({m:M.mul(B,tr(0,0,-f(i))),k:[hash1(i+3),0,0,0]})),{cell:40});
  k.ribs=row(33,i=>i*5);k.bays=row(32,i=>i*5);k.cols=row(16,i=>5+i*10);k.arc=row(16,i=>i*10);return k;},
 frame(n,c){const k=c.kit,u={tint:WHITE};c.inst(k.rib,k.ribs,{tint:MINT});c.inst(k.bars,k.bays,u);c.inst(k.col,k.cols,u);c.inst(k.arcade,k.arc,{tint:MINT});c.solid(k.wall,B);c.solid(k.blinds,B,undefined,{two:1,tint:[.78,.70,.52]});c.solid(k.floor,B);c.solid(k.water,B,undefined,{mirror:0});
  for(const b of k.beds)PALMS_.draw(c,b,B);for(const g of k.glass)c.glass(g,B);
  c.inst(k.basket,k.hang);c.solid(k.in0,B,undefined,{tint:[.045,.27,.25]});c.solid(k.in1,B,undefined,{tint:[.62,.55,.40]});c.solid(k.in2,B,undefined,{tint:[.030,.085,.075]});
  if(n>4080&&n<4560)for(const[u,l0,v,e]of[[7.05,74,.022,1],[-7.05,40,.02,-1],[-7.05,118,-.018,-1],[7.05,133,-.02,1]]){const pose=t=>W(B,tr(u,139.03,-(l0+(t-4300)*v))),a=pose(n),b=pose(n-.5),arm=(m,t)=>W(m,tr(0,2.35,-.4),M.ry((e>0?0:PI)+.75*sin(t*.045+l0))),wh=(m,t,s,z)=>W(m,tr(s*.50,.45,z),M.ry(PI/2),M.rz(t*v/.45*s));c.solid(k.cart,a,b,{tint:[.05,.30,.27]});c.solid(k.arm,arm(a,n),arm(b,n-.5));for(const s of[-1,1])for(const z of[-.6,.6])c.solid(k.cartwheel,wh(a,n,s,z),wh(b,n-.5,s,z));
   const q=arm(a,n);c.plume({p:M.pt(q,[1.72,.20,0]),dir:V.norm(M.dir(q,[1,.15,0])),v:4.2,tau:1.2,r0:.05,r1:.55,life:1.0,rate:20,rise:-5,wind:0,turb:.2,dens:.42,col:[.85,.95,.97],seed:l0});}
  for(const l of PALMT.jets){const m=W(B,tr(0,P.pond.y,-l)),r=t=>W(m,tr(0,1.24,0),M.ry(t*.03+l));c.solid(k.fount,m);c.solid(k.crown,r(n),r(n-.5));if(n>4040&&n<4540)for(let i=0;i<8;i++){const a=i/8*TAU,p=M.pt(m,[cos(a)*.90,.56,sin(a)*.90]),d=M.dir(B,[cos(a)*.30,1,sin(a)*.30]);c.plume({p,dir:V.norm(d),v:4.6,tau:1.6,r0:.018,r1:.13,life:.85,rate:26,rise:-7,wind:0,turb:.12,dens:1.1,col:[.86,.95,.96],seed:i+l});}}
  if(n>4170&&n<4560)FLIT.draw(c,n,FLIT.hero);
  for(const l of[0,P.len]){const m=M.mul(B,tr(0,0,-l));c.solid(k.gable[l?1:0],m,undefined,u);c.glass(k.gableGlass[l?1:0],m);const out=l?-1:1;
   for(const s of[-1,1]){const a=s*out*1.72,w=W(m,tr(s*12.35,0,out*.35),s>0?M.ry(PI):M.id(),M.ry(a));c.solid(k.wing,w,undefined,u);c.glass(k.wingGlass,w);c.solid(k.quadrant,W(m,tr(s*12.35,147.5,out*.35),M.rx(PI/2)));}}
 },
 draw(n,c,pass,U,vp){if(pass==='air'&&n>3900&&n<4900)PALMT.dew(U,vp);}});}
