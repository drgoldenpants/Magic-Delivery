// the page of kit_sheet.mjs: a stand of all materials, a stand of all shapes, at four hours of the day
var KHOUR={night:4.75,fire:4.75,sunrise:7.3,noon:12},KCAM=(p,t,F)=>({eye:p,rot:L2.turn(V.norm(V.sub(t,p)),0),F});
var KSTAND={
 mats(){const n=Object.keys(KIT.M),T=[],G=(m)=>{const o={m:KIT.M[m],seed:KIT.M[m]*1.7+.3},pl={brass:[.62,.5],copper:[.62,.5],verdigris:[.62,1.1],iron:[.62,.5],steel:[.62,.5],rust:[.62,.5],wood:[.17,0],stone:[.6,.36],linen:[.62,1.6],enamel:[.62,.5],gold:[.3,.3]}[m],P={...o,pl};
   const g=new KIT.Geo();if(['glass','glasslit'].includes(m)){g.add(KIT.window(1.05,1.7,{lit:m==='glasslit',style:'arched',seed:o.seed}),M.tr(0,-.9,0));return g;}if(m==='lamp'||m==='lampglass'){g.add(KIT.lantern(.7),M.tr(0,-.6,0));g.lamps=[[0,0,0]];return g;}
   g.add(KIT.box(1.24,1.0,.10,{...P,bevel:.02}),M.tr(0,.42,-.3));g.add(KIT.ball(.34,{...o,seg:40,rows:24}),M.tr(-.24,-.55,.12));g.add(KIT.box(.42,.42,.42,{...P,pl:pl?[.21,.21]:0,bevel:.025}),M.mul(M.tr(.36,-.68,.12),M.ry(.6)));return g;};
  n.forEach((m,i)=>{const c=i%8,r=floor(i/8);T.push({k:G(m),m:M.tr((c-3.5)*1.72,4.35-r*2.05,0),u:m==='enamel'?{tint:[.42,.028,.020]}:m==='linen'?{stripe:4,tint2:[.40,.05,.04]}:m==='hot'?{free:.8}:{}});});
  T.push({k:KIT.box(40,.1,30,{m:KIT.M.cobble,bevel:0}),m:M.tr(0,-1.32,0)});return{T,cam:KCAM([0,2.6,13.6],[0,2.0,0],2.35),sh:[0,2,0,10],lamps:[[-7.2,5.6,3.2],[7.2,3.0,3.4],[0,-.4,3.6]]};},
 shapes(){const T=[],o=(k,m,u)=>T.push({k,m,u}),K=KIT,Q=K.M;
  o(K.box(80,.1,60,{m:Q.cobble,bevel:0}),M.tr(0,-.05,0));
  o(K.house(8,7,3,{seed:3,lit:.55,shop:true,shutters:true}),M.mul(M.tr(-9.5,0,-9),M.ry(.32)));const ch=K.chimney(2.6,1.3,'brick',{seed:2});o(ch,M.mul(M.tr(-9.5,0,-9),M.mul(M.ry(.32),M.tr(1.8,10.8,0))));
  o(K.roof(7,5,{type:'mansard',seed:4}),M.mul(M.tr(9.5,3.2,-11),M.ry(-.35)));o(K.join([K.wall(7,3.2,[[.8,0,2,2.9,{style:'factory',lit:true}],[3.6,.7,1,1.8,{style:'arched',lit:true}],[5.3,.9,1.2,1.2,{style:'round',lit:true}]],{m:Q.brick,seed:6}),M.tr(-3.5,0,2.5)]),M.mul(M.tr(9.5,0,-11),M.ry(-.35)));
  const m1=.11,t1=40,t2=17,t3=26,g1=K.gear(t1,m1,.34,6,'cross',{seed:1}),g2=K.gear(t2,m1,.34,5,'web',{m:Q.steel,seed:2}),g3=K.gear(t3,m1,.34,5,'curve',{m:Q.copper,seed:3}),c1=[.6,3.0,-3.6],f1=-.5,f2=2.55,d1=K.pitchR(t1,m1)+K.pitchR(t2,m1),d2=K.pitchR(t1,m1)+K.pitchR(t3,m1);
  o(g1,M.tr(...c1));o(g2,M.mul(M.tr(c1[0]+d1*cos(f1),c1[1]+d1*sin(f1),c1[2]),M.rz(K.meshAngle(t1,0,t2,f1))));o(g3,M.mul(M.tr(c1[0]+d2*cos(f2),c1[1]+d2*sin(f2),c1[2]),M.rz(K.meshAngle(t1,0,t3,f2))));
  o(K.box(7.4,.5,.5,{m:Q.iron,pl:[.5,.5]}),M.tr(.6,.25,-4.4));o(K.pipe([[-5.4,0,-3],[-5.4,3.4,-3],[-3.6,3.4,-3],[-3.6,5.2,-3],[4.6,5.2,-3],[4.6,0,-3]],.13,1.6),M.id());
  o(K.lampPost(4.2,'post',{seed:1}),M.tr(-3.1,0,.6));o(K.lampPost(4.6,'double',{seed:2}),M.tr(5.9,0,-.6));o(K.boiler(.55,1.9),M.tr(-1.2,.75,-.1));o(K.gauge(.16,1.9),M.tr(-1.2,.95,.52));o(K.wheelValve(.22),M.tr(-.3,.8,.52));
  o(K.girder([1.0,.3,-.2],[4.6,.3,-.6],.55,.4,'lattice'),M.id());o(K.tank(.9,1.5,1.6,{seed:3}),M.tr(8.2,0,-4.2));o(K.chimney(4.4,.5,'iron'),M.tr(3.4,0,-6));o(K.chimney(19,3,'stack',{seed:5}),M.tr(3.2,0,-24));o(K.bridge(16,3.4,'arch',{rise:2.6}),M.mul(M.tr(-3.5,4.4,-20),M.ry(.12)));
  o(K.railing([[-7,0,2.2],[-3.6,0,2.2]],1,'scroll'),M.id());o(K.rail(Array.from({length:14},(_,i)=>[1.5+i*.5,.02,3.2-.012*i*i])),M.id());o(K.chain(K.sag([4.6,1.6,.7],[7.6,1.5,.5],.5,30),.032),M.id());o(K.rope(K.sag([4.6,1.6,.7],[7.6,1.5,.5],.85,24),.03),M.id());for(const x of[4.6,7.6])o(K.lathe([[.12,0],[.12,.1],[.07,.2],[.07,1.5],[.11,1.55],[0,1.7]],{m:Q.iron}),M.tr(x,0,x<5?.7:.5));
  o(K.arch(2.6,1.3,.6,.36,{seed:3}),M.tr(-7.6,1.3,-2.6));for(const x of[-1,1])o(K.box(.36,1.3,.6,{m:Q.stone,pl:[.6,.33]}),M.tr(-7.6+x*1.48,.65,-2.6));const v=K.vane(1.2);o(v.foot,M.tr(-5.9,0,.9));o(v.top,M.mul(M.tr(-5.9,0,.9),M.ry(.5)));
  return{T,cam:KCAM([.4,3.5,13.2],[.2,3.1,0],1.75),sh:[0,3,-6,20],lamps:[]};}};
var KMADE={},SHEET=null;L2.STAND.push([-1e9,1e9]);
function sheet(s,t){const S=KMADE[s]||=(()=>{const r=KSTAND[s]();for(const x of r.T)x.g=L2.mesh(x.k);return r;})();let tris=0;for(const x of S.T)tris+=x.k.i.length/3;
 L2.list.length=0;L2.rooms.length=0;if(t==='fire')L2.room({a:[-60,-9,-60],b:[60,40,60],soft:3,sky:.12,amb:[.035,.016,.010],dust:0});
 const at=S.cam.eye;L2.way=()=>S.cam;L2.her=()=>({p:at,rot:M.id(),lean:0,look:[0,0],hands:0});L2.clock=()=>KHOUR[t];
 L2.add({id:'sheet',frame(n,c){const lit=KIT.lit(n);for(const x of S.T){c.solid(x.g,x.m,x.m,x.u);if(lit>0)for(const p of x.k.lamps){const q=M.pt(x.m,p);c.lamp({p:q,col:[16*lit,9*lit,3.5*lit],r:14});c.glow({p:q,r:.9,col:[.5*lit,.27*lit,.08*lit]});}}
  if(lit>0)for(const p of S.lamps)c.lamp({p,col:[20*lit,11.6*lit,5*lit],r:16});if(t==='fire'){c.lamp({p:[-6,.4,5],col:[90,26,5],r:26});c.lamp({p:[7,1.4,4],col:[60,17,3],r:24});}}});
 const t0=performance.now();L2.draw(0,{girl:false});gl.finish();const e=gl.getError();if(e)throw Error('gl '+e);return{d:document.getElementById('c').toDataURL('image/png'),ms:Math.round(performance.now()-t0),tris};}
