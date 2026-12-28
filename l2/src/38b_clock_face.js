// ---------- level 2, S8, the noon clock 2: the four faces, the hands, the wheels behind them ----------
// The middle of a face is 0, it looks to +z. The hands go in jerks, one at every pulse (16 pictures, l2/notes/beat.md); at 4960 both stand upright.
(()=>{const T=KIT.M,K=KIT,N=NOON,tr=M.tr,RZ=M.rx(PI/2),put=N.put;
 // a jerk: quick, a little too far, back again
 N.hour=n=>{const k=floor(n/16),f=n-16*k,e=f>=8?1:1-exp(-f*.95)*cos(f*.95);return mix(L2.clock(16*(k-1)),L2.clock(16*k),e);};
 N.minA=n=>-TAU*N.hour(n);N.hourA=n=>-TAU*N.hour(n)/12;
 // ---- numerals: thick and thin strokes with feet, h high, in the middle of 0; grow: wider all round (for the gold edge under it)
 const stroke=(x0,y0,x1,y1,w,z0,z1,o,gr)=>{const d=V.norm([x1-x0,y1-y0,0]),s=w/2+gr,e=.0,a=[x0-d[0]*(gr-e),y0-d[1]*(gr-e)],b=[x1+d[0]*(gr-e),y1+d[1]*(gr-e)],hx=s/max(abs(d[1]),.3);return K.prism([[a[0]-hx,a[1]],[b[0]-hx,b[1]],[b[0]+hx,b[1]],[a[0]+hx,a[1]]].reverse(),z0,z1,{...o,bevel:.05});};
 N.numeral=(s,h,z0,z1,o,gr=0)=>{const g=new K.Geo(),W={I:.92,V:2.15,X:2.15},w=[...s].reduce((a,c)=>a+W[c],0);let x=-w/2;const y0=-h/2,y1=h/2,foot=(x,y,l)=>g.add(K.prism([[x-l-gr,y-.1-gr],[x+l+gr,y-.1-gr],[x+l+gr,y+.1+gr],[x-l-gr,y+.1+gr]],z0,z1,{...o,bevel:.04}));
  for(const c of s){const m=x+W[c]/2;if(c==='I'){g.add(stroke(m,y0,m,y1,.46,z0,z1,o,gr));for(const y of[y0,y1])foot(m,y,.42);}else if(c==='V'){g.add(stroke(m-.72,y1,m,y0,.46,z0,z1,o,gr));g.add(stroke(m+.72,y1,m,y0,.2,z0+.004,z1+.004,o,gr));foot(m-.72,y1,.4);foot(m+.72,y1,.32);}else{g.add(stroke(m-.74,y1,m+.74,y0,.46,z0,z1,o,gr));g.add(stroke(m+.74,y1,m-.74,y0,.2,z0+.004,z1+.004,o,gr));foot(m-.74,y1,.38);foot(m+.74,y1,.32);foot(m-.74,y0,.32);foot(m+.74,y0,.38);}x+=W[c];}return g;};
 const ROM=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'],ring=(P,o,seg=120)=>K.at(K.lathe(P,{seg,...o}),RZ);
 // white enamel, twelve plates
 N.dial=()=>{const g=new K.Geo();for(let i=0;i<12;i++){const a=i/12*TAU+PI/12;g.add(ring([[10.28,.03],[10.2,.07],[6.25,.07],[6.17,.03]],{m:T.enamel,seed:i*.7,from:a+.006,to:a+TAU/12-.006},12));}g.add(ring([[11.95,.02],[10.42,.02]],{m:T.enamel}));return g;};
 N.gold=()=>{const g=new K.Geo(),G={m:T.gold};for(const[r,w]of[[12.0,.14],[10.35,.09],[6.05,.2]])g.add(ring([[r+w,0],[r+w,.1],[r+w*.5,.18],[r-w*.5,.18],[r-w,.1],[r-w,0]],G));g.add(ring([[12.1,.0],[5.9,.0]],{m:T.brass}));
  ROM.forEach((s,i)=>g.add(N.numeral(s,2.75,.05,.12,G,.075),M.mul(M.rz(-i*TAU/12),M.mul(tr(0,8.25,0),M.sc(s.length>3?.86:1,1,1)))));
  for(let i=0;i<60;i++)if(i%5===0)g.add(K.at(K.lathe([[.3,0],[.3,.12],[.2,.22],[0,.24]],{...G,seg:14}),M.mul(M.mul(M.rz(-i*TAU/60),tr(0,11.18,.02)),RZ)));
  // stars on the night blue behind the wheels, and the wall round them
  {const R=rng(77);for(let i=0;i<46;i++){const a=R()*TAU,q=sqrt(R())*5.6,z=.06+.10*R()*R();g.add(K.at(K.lathe([[z*1.6,0],[0,z]],{...G,seg:5}),M.mul(tr(q*cos(a),q*sin(a),-1.95),RZ)));}}
  g.add(ring([[5.95,0],[5.95,-2]],{m:T.brass},72));
  // the bridge that carries the hands, before the open middle
  for(let i=0;i<3;i++){const a=i*TAU/3+PI/2;g.add(K.at(K.sweep([[0,0,-.25],[3,.35,-.2],[6.0,0,-.05]],K.rect(.42,.16,.04),{m:T.brass,fix:[0,0,1]}),M.rz(a)));}g.add(K.at(K.lathe([[1.5,-.3],[1.5,-.05],[1.1,.1],[1.1,.3]],{...G,seg:36}),RZ));return g;};
 // dark blue: numerals and minutes
 N.dark=()=>{const g=new K.Geo(),o={m:T.enamel,seed:.3};g.add(ring([[6.0,-2],[0,-2]],o,72));ROM.forEach((s,i)=>g.add(N.numeral(s,2.75,.08,.2,o),M.mul(M.rz(-i*TAU/12),M.mul(tr(0,8.25,0),M.sc(s.length>3?.86:1,1,1)))));for(let i=0;i<60;i++)if(i%5)g.add(K.at(K.box(.14,.95,.08,o),M.mul(M.rz(-i*TAU/60),tr(0,11.18,.06))));return g;};
 // ---- hands: stem, a ring in its upper part, a leaf at the end; l length, w width
 const hand=(l,w,tail,o,gr,z0,z1)=>{const g=new K.Geo(),r=w*1.35,c=l*.66,P=[[w*.34+gr,-tail],[w*.62+gr,l*.12],[w*.30+gr,c-r*.9],[-w*.30-gr,c-r*.9],[-w*.62-gr,l*.12],[-w*.34-gr,-tail]];g.add(K.prism(P,z0,z1,{...o,bevel:.05}));
  g.add(K.at(K.lathe([[r+gr,z0],[r+gr,z1-.05],[r+gr-.05,z1],[r*.62-gr+.05,z1],[r*.62-gr,z1-.05],[r*.62-gr,z0]],{...o,seg:32}),M.mul(tr(0,c,0),RZ)));
  g.add(K.prism([[w*.26+gr,c+r*.8],[w*.95+gr,c+r+(l-c-r)*.32],[gr*.4,l+gr*1.6],[-gr*.4,l+gr*1.6],[-w*.95-gr,c+r+(l-c-r)*.32],[-w*.26-gr,c+r*.8]],z0,z1,{...o,bevel:.05}));
  g.add(K.at(K.lathe([[w*1.05+gr,z0],[w*1.05+gr,z1-.05],[w*1.05+gr-.05,z1],[0,z1]],{...o,seg:28}),M.mul(tr(0,-tail,0),RZ)));return g;};
 N.hand=(l,w,tail)=>{const o={m:T.enamel,seed:.3};return{dark:hand(l,w,tail,o,0,0,.18),gold:hand(l,w,tail,{m:T.gold},.13,-.1,.04)};};
 N.boss=()=>K.at(K.lathe([[.95,-.2],[.95,.35],[.8,.5],[.55,.5],[.5,.62],[0,.75]],{m:T.gold,seg:36}),RZ);
 // ---- the wheels behind the open middle, and in the corners: [teeth, module, x, y, z, spokes, first wheel it is driven by]
 N.TRAIN=[[64,.15,0,0,-1.05,8,'cross',T.brass],[24,.15,0,0,0,5,'cross',T.gold],[40,.15,0,0,0,6,'curve',T.copper],[18,.15,0,0,0,5,'cross',T.brass]];
 {const R=(t)=>t*.075,D=N.TRAIN;const at=(i,j,a)=>{const d=R(D[i][0])+R(D[j][0]);D[j][2]=D[i][2]+d*cos(a);D[j][3]=D[i][3]+d*sin(a);D[j][4]=D[i][4];D[j].by=[i,a];};D[0][2]=-1.1;D[0][3]=-.6;at(0,1,.7);at(1,2,1.95);at(1,3,-.55);}
 // one tooth of the great wheel every 16 pictures, in jerks as the hands
 N.trainA=n=>{const k=floor(n/16),f=n-16*k,e=f>=8?1:1-exp(-f*.95)*cos(f*.95),A=[(k-1+e)*TAU/64];for(let i=1;i<4;i++){const[b,phi]=N.TRAIN[i].by;A.push(K.meshAngle(N.TRAIN[b][0],A[b],N.TRAIN[i][0],phi));}return A;};
})();
