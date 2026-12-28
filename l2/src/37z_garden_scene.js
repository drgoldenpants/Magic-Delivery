// ---------- level 2, S7, the glass garden: puts it together ----------
{const K=KIT,mk=g=>L2.mesh(g),H=PALMH,P=PALM,B=P.B,tr=M.tr,W=(...m)=>m.reduce((a,b)=>M.mul(a,b)),WHITE=[.70,.78,.73];
L2.add({id:'S7 house',from:3700,to:5400,init(){const k={};for(const q of['rib','bars','wall','col','arcade','gable','gableGlass','wing','wingGlass','quadrant','floor','water'])k[q]=mk(H[q]());
  k.glass=[0,1,2,3].map(i=>mk(H.glass(i*40,i*40+40)));const row=(n,f)=>L2.set(Array.from({length:n},(_,i)=>({m:M.mul(B,tr(0,0,-f(i))),k:[hash1(i+3),0,0,0]})),{cell:40});
  k.ribs=row(33,i=>i*5);k.bays=row(32,i=>i*5);k.cols=row(16,i=>5+i*10);k.arc=row(16,i=>i*10);return k;},
 frame(n,c){const k=c.kit,u={tint:WHITE};c.inst(k.rib,k.ribs,u);c.inst(k.bars,k.bays,u);c.inst(k.col,k.cols,u);c.inst(k.arcade,k.arc,u);c.solid(k.wall,B);c.solid(k.floor,B);c.solid(k.water,B,undefined,{mirror:0});
  for(const g of k.glass)c.glass(g,B);
  for(const l of[0,P.len]){const m=M.mul(B,tr(0,0,-l));c.solid(k.gable,m,undefined,u);c.glass(k.gableGlass,m);const out=l?-1:1;
   for(const s of[-1,1]){const a=s*out*1.72,w=W(m,tr(s*12.35,0,out*.35),s>0?M.ry(PI):M.id(),M.ry(a));c.solid(k.wing,w,undefined,u);c.glass(k.wingGlass,w);c.solid(k.quadrant,W(m,tr(s*12.35,147.5,out*.35),M.rx(PI/2)));}}
 }});}
