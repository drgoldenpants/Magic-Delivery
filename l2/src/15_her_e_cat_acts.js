// ---------- level 2: single moments of the cat (15_her_c_cat.js has its everyday life): it looks at the great things a little before she does, watches the sparks of the foundry and paws at two of them, makes itself flat and holds on where the air tears ----------
{const g5=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*t*(t*(t*6-15)+10);},env=(a,b,c,d,n)=>g5(a,b,n)*(1-g5(c,d,n));
 // [turns its head there from, till, back until, how far (1: wholly), thing of 11_ground.js]
 const SEE=[[6,16,78,90,.9,'lamp'],[850,860,930,944,.8,'railway'],[968,976,1010,1024,.9,'railway'],[1040,1049,1120,1130,.9,'swing'],[1516,1526,1600,1614,.95,'ladle'],[2196,2206,2262,2276,.9,'red'],[2374,2384,2430,2444,.95,'pendulum'],[2870,2882,2950,2966,.8,'striped'],[3560,3570,3650,3664,.9,'whale'],[3700,3710,3786,3800,.9,'whale'],[4230,4238,4330,4340,1,'butterfly'],[4356,4363,4440,4452,1,'butterfly'],[4712,4724,4800,4816,.8,'clock'],[4950,4960,5016,5030,.8,'clock']];
 // sparks: they fall past it now on this side now on that; its head goes up and follows each one down
 const SPARK=[[1372,1],[1426,-1],[1462,1],[1648,-1],[1694,1],[1752,1],[1806,-1]],BAT=[[1466,1],[1756,1]];
 // where the air tears: flat on the straw, ears back. [comes, whole, till, gone, how much]
 const HOLD=[[1250,1262,1284,1310,.5],[3380,3420,3560,3640,.35],[3890,3930,4060,4110,.8],[4176,4192,4212,4234,.6]];
 CATLIFE2.ACTS.push((o,m)=>{
  for(const[a,b,c,d,k,t]of SEE){const w=k*env(a,b,c,d,m);if(w<=0)continue;const P=HER2.SIT,q=M.pt(M.invRigid(HER2.place(m)),L2.thing(t,m)),l=catLook(P,q,1),f=w*(1-sstep(.2,1.4,q[2]));o.hy=mix(o.hy,l.hy,f);o.hp=mix(o.hp,clamp(l.hp,-.4,.62),f);o.ex=mix(o.ex,l.ex*.6,f);o.ey=mix(o.ey,l.ey*.6,f);o.pup=mix(o.pup,.75,.5*f);}
  for(const[a,s]of SPARK){const w=env(a-9,a-1,a+20,a+34,m);if(w<=0)continue;const x=clamp((m-a)/22,0,1);o.hy=mix(o.hy,s*mix(.55,.85,x),w);o.hp=mix(o.hp,mix(.52,-.34,x*x),w);o.ey=mix(o.ey,mix(.4,-.45,x),w);o.pup=mix(o.pup,.9,.8*w);o.eR=mix(o.eR,-.05,.7*w);o.eL=mix(o.eL,-.05,.7*w);}
  for(const[a,b,c,d,k]of HOLD){const w=k*env(a,b,c,d,m);if(w<=0)continue;o.cr=mix(o.cr,.72,w);o.eR+=.30*w;o.eL+=.30*w;o.wr=mix(o.wr,0,w);o.tz=mix(o.tz,.02,w);}
  // the end: it sits up, washes its face no more, looks from her to the city and back to her
  {const w=env(5296,5306,5336,5350,m),u=g5(5352,5366,m);o.hy=mix(mix(o.hy,.62,w),.04,u);o.hp=mix(mix(o.hp,.02,w),.30,u);}});
 // the paw: up, two quick strokes at the spark, down again
 const acts=CATL.acts;CATL.acts=(o,it,f,n)=>{const a=acts(o,it,f,n);if(!it||it.n==null)return a;const m=f===it.f0?it.n-.5:it.n;for(const[b,g]of BAT){const w=env(b-5,b+3,b+17,b+27,m);if(w<=.002)continue;const x=m-b,k=Math.exp(-(((x-5)/2.4)**2))+Math.exp(-(((x-12)/2.4)**2)),z=.60;a.paw={g,s:w,to:[g*(.235+.03*k),.40-.085*k,z-.045-.02*k]};}return a;};}
