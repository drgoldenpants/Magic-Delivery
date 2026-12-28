// ---------- level 2, S7, the glass garden 5: what grows where ----------
const PALMB=(()=>{const o={},P=PALM,Q=PALMV,F=139,tr=M.tr;
 const put=(l,u,y,a,s=1,sx=s)=>M.mul(tr(u,y,-l),M.mul(M.ry(a),M.sc(s,sx,s)));
 // the ground of the beds rises a little towards the glass
 o.h=(l,u)=>{const a=abs(u);return F+.10+.55*sstep(9.2,20,a)+.28*(noise1(l*.23+u*.4)-.5)*sstep(9.2,11,a)+.22*sin(l*.55+a*.7)*sstep(10,13,a);};
 o.ground=()=>{const g=new Q.Veg(),n=80,m=9;for(const s of[-1,1]){const b=g.n;for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const l=P.len*i/n,u=s*(9.12+12.6*j/m),e=.15,N=V.norm([(o.h(l,u-e)-o.h(l,u+e)),2*e,(o.h(l+e,u)-o.h(l-e,u))]);g.p([u,o.h(l,u),-l],N,l,u,6,0,.55+.45*sstep(0,3,j),.5);}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=b+i*(m+1)+j,c=a+m+1;s>0?g.i.push(a,a+1,c+1,a,c+1,c):g.i.push(a,c+1,a+1,a,c,c+1);}}return g;};
 o.make=()=>{const HG=PALMT.hang;const R=rng(717),T={},add=(k,q)=>(T[k]||=[]).push(q),side=()=>R()<.5?-1:1,k=(sw=.05)=>[R(),R(),R()<.25?R():0,sw],B=[];
  const near=(l,u,r,L)=>L.some(q=>Math.hypot(q[0]-l,q[1]-u)<r),big=[];
  // great ones: tree ferns beside her way, palms under the vault behind the columns
  for(let i=0;i<30;i++){const s=i%2?1:-1,l=7+i*5+R()*2.4,u=s*(9.9+1.3*R());big.push([l,u]);add('tf'+(i%4),{m:put(l,u,o.h(l,u)-.1,R()*TAU,.92+.2*R()),k:k(.06)});}
  for(let i=0;i<14;i++){const s=i%2?-1:1,l=9+i*10.6+R()*2,u=s*(9.75+.5*R());if(near(l,u,1.7,big))continue;big.push([l,u]);add('pa'+(3+i%2),{m:put(l,u,o.h(l,u)-.1,R()*TAU,.92+.16*R()),k:k(.05)});}
  for(let i=0;i<30;i++){const s=i%2?-1:1,l=4+i*5.2+R()*3,u=s*(15.2+3.6*R());if(near(l,u,2.6,big))continue;big.push([l,u]);const h=Math.abs(u)>17?0:1;add('pa'+(h?i%2:2),{m:put(l,u,o.h(l,u)-.1,R()*TAU,.85+.2*R()),k:k(.05)});}
  for(let i=0;i<70;i++){const l=3+R()*154,u=side()*(11.5+8.5*R());if(near(l,u,1.6,big))continue;big.push([l,u]);add('ba'+(i%2),{m:put(l,u,o.h(l,u)-.05,R()*TAU,1.0+.6*R()),k:k(.07)});}
  for(let i=0;i<90;i++){const l=3+R()*154,u=side()*(10.2+10*R());if(near(l,u,1.25,big))continue;big.push([l,u]);add('fa'+(i%2),{m:put(l,u,o.h(l,u)-.05,R()*TAU,.8+.4*R()),k:k(.05)});}
  // low ones, thick along the ways
  for(let i=0;i<430;i++){const l=2+R()*156,e=i<260?R()*R():R(),u=side()*(9.45+11.6*e);add('fe'+(i%3),{m:put(l,u,o.h(l,u)-.02,R()*TAU,.8+.9*R()),k:k(.04)});}
  for(let i=0;i<330;i++){const l=2+R()*156,u=side()*(9.7+11*R());add('sh'+(i%4),{m:put(l,u,o.h(l,u)-.03,R()*TAU,1.0+.9*R()),k:k(.05)});}
  for(let i=0;i<150;i++){const l=2+R()*156,u=side()*(9.4+3*R()*R());add('li'+(i%2),{m:put(l,u,o.h(l,u)-.02,R()*TAU,.8+.5*R()),k:k(.05)});}
  // up the columns, along the gallery, hanging down from it
  for(let i=0;i<16;i++)for(const s of[-1,1])if(R()<.8)add('cr'+(i%2),{m:put(5+i*10,s*13,139.6,R()*TAU,1),k:k(.03)});
  for(let i=0;i<150;i++){const l=3+R()*154,s=side();if(Math.abs(((l+5)%10)-0)<.4)continue;add('ja'+(i%3),{m:put(l,s*(11.0+.3*R()),151.0,R()*TAU,1+.9*R()),k:[R(),.4+.4*R(),0,.10]});}
  // water lilies: pads that do not lie upon each other, some with a flower
  const W=[];for(let i=0;i<900&&W.length<120;i++){const r=.45+.75*R(),l=P.pond.a+1.6+R()*(P.pond.b-P.pond.a-3.2),u=(R()*2-1)*(P.pond.w-r-.1);if(W.some(q=>Math.hypot(q[0]-l,q[1]-u)<q[2]+r+.05)||noise1(l*.11+3)<.30||PALMT.jets.some(j=>Math.hypot(l-j,u)<2+r))continue;W.push([l,u,r]);add('wp',{m:put(l,u,P.pond.y+.012,R()*TAU,r),k:k(0)});if(R()<.34)add('wf'+(R()<.6?0:1),{m:put(l+r*.9,u+(R()-.5)*r,P.pond.y,R()*TAU,1+.5*R()),k:k(0)});}
  for(const[l,u,y,i]of HG){add('fe1',{m:put(l,u,y-.10,i,.95,.8),k:[hash1(i),.6,0,.10]});add('li'+(i%2),{m:put(l,u,y-.12,i*2,.62),k:[hash1(i+9),.6,0,.05]});for(let j=0;j<3;j++)add('ja'+j,{m:put(l+.42*cos(j*2.1+i),u+.42*sin(j*2.1+i),y-.05,i+j,.9),k:[hash1(i*3+j),.6,0,.12]});}
  const TF={tf0:[1,8.6,4.2],tf1:[2,6.6,4.0],tf2:[3,10,4.3],tf3:[4,5.0,3.7]},FE={fe0:[12,1.0,12],fe1:[13,1.25,10],fe2:[14,.8,14]},f=(K,q)=>()=>Q[K](...(K==='fern'?FE:TF)[q]);
  const G={tf0:f('treeFern','tf0'),tf1:f('treeFern','tf1'),tf2:f('treeFern','tf2'),tf3:f('treeFern','tf3'),pa0:()=>Q.palm(5,13.5,4.0),pa1:()=>Q.palm(6,10.5,3.8),pa2:()=>Q.palm(7,7,3.6),pa3:()=>Q.palm(31,17.5,5.2),pa4:()=>Q.palm(32,15.2,5.0),ba0:()=>Q.banana(8,3.4),ba1:()=>Q.banana(9,2.2),fa0:()=>Q.fan(10,1.7),fa1:()=>Q.fan(11,.6),
   fe0:f('fern','fe0'),fe1:f('fern','fe1'),fe2:f('fern','fe2'),sh0:()=>Q.shrub(15,.9),sh1:()=>Q.shrub(16,1.2),sh2:()=>Q.shrub(17,.8,.2),sh3:()=>Q.shrub(18,1.0,.05),li0:()=>Q.lily(19,.05),li1:()=>Q.lily(20,.60),cr0:()=>Q.creeper(21,9,.17),cr1:()=>Q.creeper(22,7,.17),
   ja0:()=>Q.jade(23,1.5),ja1:()=>Q.jade(24,1.1),ja2:()=>Q.jade(25,2.0),wp:()=>Q.pad(26),wf0:()=>Q.nymph(27,.05),wf1:()=>Q.nymph(28,.2)};
  o.count={};for(const q in T){const g=G[q]();o.count[q]=[g.i.length/3,T[q].length];const far=/^tf/.test(q)?Q.treeFern(...TF[q],2.6):/^fe/.test(q)?Q.fern(...FE[q],8):null;B.push(...PALMS_.bed(g,T[q],{far,shade:!/^w|li|fe|sh/.test(q),mirror:/^tf|^pa|^ba|^ja|^wf/.test(q)}));}
  B.push(...PALMS_.bed(o.ground(),[{m:M.id(),k:[0,.5,0,0]}],{shade:0}));return B;};
 return o;})();
