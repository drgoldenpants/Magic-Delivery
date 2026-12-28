// ---------- level 2, S7, the glass garden 2: iron and glass of the palm house, in its own axes (37a) ----------
const PALMH=(()=>{const K=KIT,T=K.M,J=K.join,at=K.at,tr=M.tr,W=(...m)=>m.reduce((a,b)=>M.mul(a,b)),E={m:T.enamel},P=PALM,Z=[0,0,1],o={};
 const mir=g=>at(g,M.sc(-1,1,1)),both=g=>J(g,mir(g)),line=(k=1)=>{const a=P.skin(k);return[...a,...a.slice(0,-1).reverse().map(q=>[-q[0],q[1]])].map(q=>[q[0],q[1],0]);};
 const inset=(a,d)=>a.map((q,i)=>{const p=a[max(0,i-1)],r=a[min(a.length-1,i+1)],t=V.norm(V.sub(r,p));return[q[0]-t[1]*d,q[1]+t[0]*d,q[2]];});
 // a scroll, as smiths bend it: turns round and gets narrower; from p, size r, s = +1 or -1
 const scroll=(p,r,a0,s,th=.035,turns=1.35)=>{const n=26,q=[];for(let i=0;i<=n;i++){const u=i/n,a=a0+s*u*turns*TAU,e=r*(1-.78*u);q.push([p[0]+cos(a)*e,p[1]+sin(a)*e,p[2]]);}return K.sweep(q,K.rect(th,th*1.7,.004),{...E,fix:Z,caps:1});};
 const ring=(p,r,th=.035)=>K.sweep(K.circle(r,r>.4?20:14).map(q=>[p[0]+q[0],p[1]+q[1],p[2]]),K.rect(th,th*1.6,.004),{...E,fix:Z,closed:1});
 // one rib over the whole width: outer bar, inner bar under the vault, rings between them
 o.rib=()=>{const L=line(1.4),v=[];for(let i=0;i<=30;i++){const t=PI*i/30;v.push([12.35*cos(t),156.3+13.3*sin(t),0]);}const g=J(K.sweep(inset(L,.10),K.rect(.26,.13,.015),{...E,fix:Z}),K.sweep(v,K.rect(.13,.09,.012),{...E,fix:Z}));
  for(let i=1;i<30;i++){const t=PI*i/30;g.add(ring([12.7*cos(t),156.4+13.65*sin(t),0],.27,.028));}
  return g;};
 // the thin bars of a bay between two ribs, and the long bars that carry them
 o.bars=()=>{const g=new K.Geo(),L=inset(line(1),.02);for(let k=1;k<8;k++)g.add(K.sweep(L,K.rect(.075,.034,0),{...E,fix:Z}),tr(0,0,-k*P.bay/8));
  const S=P.skin(1);[2,5,8,11,12,13,16,19,22,25].forEach(i=>{const q=S[i];for(const s of[-1,1])g.add(K.box(.09,.09,P.bay,{...E,bevel:0}),tr(s*(q[0]-.06),q[1]-.03,-P.bay/2));});
  // cross bars of the panes: every second one, thin
  for(let i=1;i<S.length;i++){const q=S[i];if([2,5,8,11,12,13,16,19,22,25].includes(i))continue;for(const s of[-1,1])g.add(K.box(.034,.034,P.bay,{...E,bevel:0}),tr(s*q[0],q[1],-P.bay/2));}
  g.add(K.box(.30,.34,P.bay,{...E,bevel:.02}),tr(0,170.35,-P.bay/2));return g;};
 o.glass=(l0,l1)=>{const g=new K.Geo(),L=line(1);for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],h=Math.hypot(b[0]-a[0],b[1]-a[1]),l=l1-l0;g.quad([a[0],a[1],-l0],[a[0],a[1],-l1],[b[0],b[1],-l1],[b[0],b[1],-l0],{m:T.pane,pl:[.625,h],seed:i*.137%1},[[0,0],[l,0],[l,h],[0,h]]);}return g;};
 // blinds of striped cloth over the sunny side of the vault, each let down as far as the gardeners like it; they lie on battens outside the glass
 o.blinds=()=>{const g=new K.Geo(),S=P.skin(2),n=S.length;for(let b=0;b<16;b++){const l0=2.6+b*10,w=4.8,h=[.92,.60,.78,.99,.52,.86,.70,.95][b%8],i0=n-1-Math.round(28*h),L=S.slice(i0).map((q,i)=>[-q[0]*1.012-.05,q[1]+.16+.03*sin(i*1.9+b),0]);const m=12;
   let len=0;for(let i=1;i<L.length;i++){const a=L[i-1],c=L[i],d=V.len(V.sub(c,a));for(let j=0;j<m;j++){const z0=-(l0+w*j/m),z1=-(l0+w*(j+1)/m),sag=q=>-.05*sin(PI*q/m);g.quad([a[0],a[1]+sag(j),z0],[a[0],a[1]+sag(j+1),z1],[c[0],c[1]+sag(j+1),z1],[c[0],c[1]+sag(j),z0],{m:T.linen,seed:.2+b*.05},[[z0,len],[z1,len],[z1,len+d],[z0,len+d]]);}len+=d;}
   g.add(K.tube([[L[0][0],L[0][1]-.02,-l0+.15],[L[0][0],L[0][1]-.02,-l0-w-.15]],.13,{m:T.linen,seg:14}));for(const e of[-.1,w+.1])g.add(K.lathe([[0,-.03],[.19,-.03],[.19,.03],[0,.03]],{m:T.brass,seg:18}),W(tr(L[0][0],L[0][1]-.02,-l0-e),M.rx(PI/2)));}return g;};
 o.wall=()=>{const l=P.len,g=new K.Geo();for(const s of[-1,1]){g.add(K.box(.55,1.25,l,{m:T.stone,pl:[1.2,.42],bevel:.03}),tr(s*22.05,139.6,-l/2));g.add(K.box(.75,.12,l+.3,{m:T.stone,pl:[1.6,0],bevel:.03}),tr(s*22.05,140.26,-l/2));
  // heating pipes along the wall, copper gone green
  for(const y of[139.5,139.95])g.add(K.pipe([[s*21.4,y,-2],[s*21.4,y,-l+2]],.10,10,{m:T.copper}));}return g;};
 // a column with its brackets: carries the gallery and the clerestory
 o.col=()=>{const c=K.lathe([[.42,139],[.42,139.35],[.34,139.5],[.36,139.62],[.24,139.8],[.20,140.4],[.165,142],[.155,148.6],[.21,148.75],[.17,148.9],[.24,149.2],[.36,149.6],[.38,149.75],[.30,149.8]],{...E,seg:20,hard:50}),g=J(at(c,tr(13,0,0)));
  for(let i=0;i<8;i++){const a=i/8*TAU;g.add(K.sweep([[.20,149.0],[.30,149.35],[.44,149.55],[.47,149.42],[.40,149.36]].map(q=>[13+cos(a)*q[0],q[1],sin(a)*q[0]]),K.rect(.05,.10,.01),{...E,caps:1,fix:[-sin(a),0,cos(a)]}));}
  g.add(K.lathe([[.15,149.8],[.13,153]],{...E,seg:14}),tr(13,0,0));
  // bracket under the gallery (towards the nave) and into the side aisle
  for(const s of[-1,1]){const q=[];for(let i=0;i<=12;i++){const t=i/12*PI/2;q.push([13+s*(.16+1.75*(1-cos(t))),148.9+1.95*sin(t)*1.0,0]);}g.add(K.sweep(q,K.rect(.07,.10,.01),{...E,fix:Z}));g.add(scroll([13+s*.62,150.25,0],.36,s>0?PI:0,-s,.04));g.add(ring([13+s*1.15,150.55,0],.16,.03));}
  return both(g);};
 // a bay of 10 m between two columns: arch with rings, gallery floor, railing
 o.arcade=()=>{const g=new K.Geo(),l=10,y=149.2,q=[];for(let i=0;i<=20;i++){const t=i/20;q.push([0,y+1.35*Math.pow(sin(PI*t),.6),-.2-9.6*t]);}
  const m=tr(13,0,0),fx=[1,0,0];g.add(K.sweep(q,K.rect(.09,.12,.012),{...E,fix:fx}),m);g.add(K.box(.16,.22,l,{...E,bevel:.02}),tr(13,150.86,-l/2));
  for(let i=1;i<20;i++){const z=-l*i/20,h=150.75-(y+1.35*Math.pow(sin(PI*i/20),.6)),r=clamp(h*.46,.05,.42);if(h>.14)g.add(at(ring([0,0,0],r,.028),W(tr(13,150.74-h/2,z),M.ry(PI/2))));}
  // floor of the gallery: a grid of iron
  for(const x of[11.25,11.75,12.25,12.75,13.6,14.2])g.add(K.box(.05,.10,l,{...E,bevel:0}),tr(x,151,-l/2));for(let i=0;i<50;i++)g.add(K.box(3.1,.045,.03,{...E,bevel:0}),tr(12.75,151.04,-(i+.5)*l/50));
  g.add(K.box(.09,.28,l,{...E,bevel:.015}),tr(11.18,150.95,-l/2));g.add(K.railing([[11.25,151.08,0],[11.25,151.08,-l]],1.05,'scroll',{m:T.enamel}));
  // the driving shaft of the ventilation runs under the gallery
  g.add(K.tube([[12.1,150.6,0],[12.1,150.6,-l]],.045,{m:T.brass,seg:10}));for(const z of[-2.5,-7.5])g.add(K.lathe([[.05,-.12],[.13,-.10],[.13,.10],[.05,.12]],{m:T.brass,seg:14}),W(tr(12.1,150.6,z),M.rx(PI/2)));
  return both(g);};
 // the gable: an open gate under a fan of glass, whose rim lies at the height Y (she comes in high and leaves low)
 const reach=(Y,t)=>{const a=(cos(t)/13)**2+(sin(t)/14)**2,h=Y-156.5,b=2*h*sin(t)/196,c=h*h/196-1;return(-b+Math.sqrt(b*b-4*a*c))/(2*a);};
 o.gable=Y=>{const g=new K.Geo(),bar=(a,b,w=.09,h=.12)=>g.add(K.bar(a,b,w,h,{...E,bevel:.01})),pt=(t,f)=>{const r=reach(Y,t)*f;return[cos(t)*r,Y+sin(t)*r,0];},x0=reach(Y,0);
  for(const s of[-1,1]){g.add(K.box(.55,17.6,.55,{...E,bevel:.04}),tr(s*12.6,147.8,0));g.add(K.lathe([[.5,0],[.5,.3],[.3,.5],[.42,.9],[.30,1.35],[.06,1.7],[0,1.72]],{m:T.brass,seg:22}),tr(s*12.6,156.6,0));
   // the glass wall of the side aisle
   for(let i=1;i<9;i++){const x=13.6+i*.95,y=x>=22?144:144+9*Math.sqrt(max(0,1-((x-13)/9)**2));bar([s*x,140.2,0],[s*x,y,0],.05,.07);}for(const y of[142,144,146,148,150,152]){const x=y<=144?22:13+9*Math.sqrt(max(0,1-((y-144)/9)**2));bar([s*12.9,y,0],[s*x,y,0],.07,.05);}}
  // the fan: the lower rim, rays, two rings, small rings between the rays
  bar([-x0,Y,0],[x0,Y,0],.26,.30);for(let i=1;i<24;i++){const t=PI*i/24;bar(pt(t,i%2?.42:.16),pt(t,.99),i%4===0?.12:.06,.10);}
  for(const f of[.16,.42,.70]){const q=[];for(let i=0;i<=28;i++)q.push(pt(PI*i/28,f));g.add(K.sweep(q,K.rect(.10,.12,.01),{...E,fix:Z}));}
  for(let i=0;i<24;i++)g.add(ring(pt(PI*(i+.5)/24,.755),min(.5,reach(Y,PI*(i+.5)/24)*.05),.045));
  return g;};
 o.gableGlass=Y=>{const g=new K.Geo(),f=(a,b,c,d)=>g.quad(a,b,c,d,{m:T.pane,pl:[.95,1.2],seed:.3}),pt=t=>{const r=reach(Y,t);return[cos(t)*r,Y+sin(t)*r,0];};for(let i=0;i<24;i++)f([0,Y,0],pt(PI*i/24),pt(PI*(i+1)/24),[0,Y+.01,0]);
  const S=P.skin(1).slice(0,12);for(const s of[1,-1])for(let i=1;i<S.length;i++){const a=S[i-1],b=S[i],q=[[s*12.9,a[1],0],[s*a[0],a[1],0],[s*b[0],b[1],0],[s*12.9,b[1],0]];s>0?f(...q):f(q[1],q[0],q[3],q[2]);}return g;};
 // one wing of the gate, hinge at x=0, 12 m wide
 o.wing=()=>{const g=new K.Geo(),w=12.1,y0=139.5,h=16.7,bar=(a,b,u=.07,v=.07)=>g.add(K.bar(a,b,u,v,{...E,bevel:.008}));bar([0,y0,0],[0,y0+h,0],.2,.2);bar([w,y0,0],[w,y0+h,0],.16,.16);for(const y of[0,2.4,h-3.2,h])bar([0,y0+y,0],[w,y0+y,0],.18,.16);
  for(let i=1;i<12;i++)bar([w*i/12,y0+2.4,0],[w*i/12,y0+h,0],.05,.06);for(let k=1;k<7;k++)bar([0,y0+2.4+k*1.585,0],[w,y0+2.4+k*1.585,0],.05,.05);
  for(let i=0;i<12;i++){const x=w*(i+.5)/12;g.add(ring([x,y0+1.2,0],.44,.045));g.add(ring([x,y0+h-1.6,0],.44,.045));g.add(ring([x,y0+1.2,0],.2,.03));}return g;};
 o.wingGlass=()=>new K.Geo().quad([0,141.9,0],[12.1,141.9,0],[12.1,156.2,0],[0,156.2,0],{m:T.pane,pl:[1,1.58],seed:.61});
 // the hand wheel that moves it: upright, on a short shaft at the inner side of the gate post (post at x=0, wheel at x=-.78)
 o.quadrant=()=>{const g=new K.Geo(),R=W(tr(-.78,0,0),M.ry(PI/2));g.add(K.sweep(K.circle(.95,40).map(q=>[q[0],q[1],0]),K.rect(.10,.09,.03),{m:T.brass,fix:Z,closed:1}),R);for(let i=0;i<6;i++){const a=i/6*TAU;g.add(K.bar([cos(a)*.1,sin(a)*.1,0],[cos(a)*.93,sin(a)*.93,0],.07,.05,{m:T.brass}),R);}g.add(K.tube([[-.92,0,0],[0,0,0]],.10,{m:T.brass,seg:14}));g.add(K.tube([[-1.08,.95,0],[-.78,.95,0]],.05,{m:T.wood,seg:10}));g.add(K.box(.18,.8,.8,{m:T.brass,bevel:.04}),tr(-.32,0,0));return g;};
 // floor: tiled ways on both sides of the pond, stone kerbs, the rim of the pond
 o.floor=()=>{const g=new K.Geo(),l=P.len,q=P.pond,F=139;for(const s of[-1,1]){const a=min(s*4.9,s*8.9),b=max(s*4.9,s*8.9);g.quad([a,F+.02,0],[b,F+.02,0],[b,F+.02,-l],[a,F+.02,-l],{m:T.tile,pl:[.4,.4]});for(const x of[9.0])g.add(K.box(.24,.30,l,{m:T.stone,pl:[1.4,0],bevel:.03}),tr(s*x,F+.06,-l/2));}
  for(const[a,b]of[[0,q.a+1],[q.b-1,l]])g.quad([-4.9,F+.02,-a],[4.9,F+.02,-a],[4.9,F+.02,-b],[-4.9,F+.02,-b],{m:T.tile,pl:[.4,.4]});
  const R=[],w=q.w+.25,c=2.6;for(const[sx,sz,a0]of[[1,1,-PI/2],[1,-1,0],[-1,-1,PI/2],[-1,1,PI]]){}
  const cor=(x,z,a0)=>{for(let i=0;i<=8;i++){const a=a0+i/8*PI/2;R.push([x+cos(a)*c,F,z-sin(a)*c]);}};cor(w-c,-(q.a+c)+0,-PI/2);cor(w-c,-(q.b-c),0);cor(-w+c,-(q.b-c),PI/2);cor(-w+c,-(q.a+c),PI);
  g.add(K.sweep(R,[[-.24,-.2],[.24,-.2],[.24,.62],[.32,.64],[.32,.80],[-.32,.80],[-.32,.64],[-.24,.62]],{m:T.stone,pl:[1.3,.8],closed:1,fix:[0,1,0]}));return g;};
 o.water=()=>{const q=P.pond,w=q.w;return new K.Geo().quad([-w,q.y,-q.a],[w,q.y,-q.a],[w,q.y,-q.b],[-w,q.y,-q.b],{m:T.water??L2.M.water});};
 return o;})();
