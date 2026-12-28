// ---------- S4 the great engine: the scene ----------
// Hangs in the core of level 2 (l2/notes/core.md): prep = the two sun maps, nearness, dark corners (own targets, before the picture begins); main = everything solid into the common picture; air = beams, haze and dust over it (added in 39zz_engine_air.js, after all other solid things).
// Everything is drawn in the engine's own frame: the cameras of the world are taken there by ENG.W.
const ENGS={
 init(){if(this.ready)return;this.ready=1;const t0=performance.now(),g=gl;this.P={z:new Prog('enz',FS_ENZ,VS_EN),s:new Prog('ens',FS_ENS,VS_EN),m:new Prog('en',FS_EN,VS_EN),ao:new Prog('enao',FS_ENAO),aob:new Prog('enaob',FS_ENAOB),b:new Prog('enb',FS_ENB),bb:new Prog('enbb',FS_ENBB),bc:new Prog('enbc',FS_ENBC),f:new Prog('enf',FS_ENF,VS_ENF)};
  const s=this.sh=4096;this.maps=[0,1].map(()=>{const tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,tx);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,s,s);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,tx,0);g.drawBuffers([g.NONE]);return{tx,fb};});
  const H=ENH.build();ENW.still(H.S,H.G,ENH.LL);ENX.still(H.S,H.G,ENH.LL);this.house=H.S.mesh();this.glass=H.G.mesh();this.lamps=ENH.LL;let tri=this.house.tris;
  this.mov=[];const add=(mesh,m,o={})=>{this.mov.push({mesh,m,...o});tri+=mesh.tris;},one=f=>{const S=new ENS();f(S);return S.mesh();};
  for(const q of ENG.WH)add(engineWheel(q).mesh(),n=>ENG.mat(q,n),{c:q.c,r:q.r+2});
  for(const h of ENG.SH){const d=V.norm(V.sub(h.b,h.a)),q=h.q,s=V.dot(d,q.a)>0?1:-1,X=V.mul(q.u,1),Y=V.cross(d,X);add(ENW.shaftBody(h).mesh(),n=>M.mul(M.basis(X,Y,d,h.a),M.rz(s*ENG.ang(q,n))));}
  const C=ENG.CR,E=one(S=>ENW.engine(S)),TH=one(S=>ENW.throwBody(S)),RD=one(S=>ENW.rodBody(S)),HD=one(S=>ENW.headBody(S));
  for(const s of[-1,1])for(let k=0;k<C.N;k++){const z=C.z0+k*C.dz,at=[s*C.x,0,z];add(E,()=>M.mul(M.tr(...at),M.sc(s,1,1)),{still:1});add(TH,n=>M.mul(M.tr(s*C.x,C.y,z),M.rz(ENG.crank(s,k,n).a)));
   add(RD,n=>{const c=ENG.crank(s,k,n),dx=s*C.x-c.pin[0],dy=c.head-c.pin[1];return M.mul(M.tr(c.pin[0],c.pin[1],z),M.rz(-Math.atan2(dx,dy)));});add(HD,n=>M.tr(s*C.x,ENG.crank(s,k,n).head,z));}
  const PD=one(S=>ENW.pendulum(S));add(PD,n=>M.mul(M.tr(...ENG.PEN.p),M.rx(-ENG.pend(n))));
  const go=['rotor','arm','link','sleeve'].map(k=>one(S=>ENX[k](S)));for(const g of ENX.GOV)go.forEach((m,k)=>(k===1||k===2?[-1,1]:[1]).forEach(e=>add(m,n=>ENX.gov(g,k,e,n),{c:[g.p[0],30,g.p[2]],r:12})));
  for(const c of ENX.CAT)add(one(S=>ENX.dish(S,c.r)),n=>ENX.aim(c,n),{c:c.p,r:c.r+2});
  {const v=[],R=rng(5);for(let i=0;i<14000;i++)v.push(R(),R(),R(),R());this.dust=new Mesh([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1],[2],null,v,[4]);}
  console.log('engine: '+(tri/1e6).toFixed(2)+' M triangles, '+this.mov.length+' moving parts, made in '+((performance.now()-t0)/1e3).toFixed(1)+' s');},
 // which lamps shine on what is seen: the nearest ones ahead of the eye
 lamp(cam){const L=this.lamps.map(l=>{const d=V.sub(l.p,cam.pos),z=V.dot(d,[-cam.w[8],-cam.w[9],-cam.w[10]]);return{l,k:(V.len(d)+3*max(0,-z-14))/(l.w/9)*(l.first||1)};}).sort((a,b)=>a.k-b.k),cut=L[20]?L[20].k:1e9;L.length=min(20,L.length);/* the last ones of the list fade: none goes out or comes on from one picture to the next */const p=new Float32Array(80),c=new Float32Array(60);L.forEach(({l,k},i)=>{const f=l.k*sstep(1,.84,k/cut);p.set([...l.p,l.w],i*4);c.set([7.5*f,3.9*f,1.35*f],i*3);});return{uLp:p,uLc:c,uNL:L.length};},
 // a camera of the world, seen from the engine
 own(c){const w=M.mul(M.invRigid(ENG.W),c.w);return{...c,w,pos:[w[12],w[13],w[14]],view:M.mul(c.view,ENG.W),vp:M.mul(c.vp,ENG.W)};},
 size(k,w,h,o){const r=this[k]||=new RT(w,h,1,o||{});if(r.w!==w||r.h!==h)r.alloc(w,h);return r;},
 prep(n,wc,wp,light){this.init();const g=gl,P=this.P,I=M.id(),cam=this.own(wc),pcam=this.own(wp),items=[{mesh:this.house,m:I,pm:I}],F=V.norm([-cam.w[8],-cam.w[9],-cam.w[10]]),S=ENL.at(n,light);
  for(const o of this.mov){const m=o.m(n);items.push({mesh:o.mesh,m,pm:o.still?m:o.m(n-.5),o});}
  // sun maps: everything the light has to pass before it reaches what the eye can see (a box round the way ahead)
  const cz=clamp(cam.pos[2]-62,-6,120),mid=[0,cz>60?44:mix(82,44,sstep(20,60,cz)),cz],rd=108,D=170,tx=2*rd/this.sh,sm=[];
  g.disable(g.BLEND);g.disable(g.CULL_FACE);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.depthMask(true);
  [[S.uSun,S.uSunC],[S.uSun2,S.uSunC2]].forEach(([z,c],i)=>{const x=V.norm(V.cross([0,1,0],z)),y=V.cross(z,x);const sn=d=>{const q=V.dot(mid,d);return Math.round(q/tx)*tx-q;},mi=V.mad(V.mad(mid,x,sn(x)),y,sn(y));/* whole points only: shadow edges stand still while the map moves on */sm[i]=M.mul(M.ortho(rd,rd,1,D*2),M.invRigid(M.basis(x,y,z,V.mad(mi,z,D))));g.bindFramebuffer(g.FRAMEBUFFER,this.maps[i].fb);g.viewport(0,0,this.sh,this.sh);g.clear(g.DEPTH_BUFFER_BIT);if(c[0]<.01)return;
   g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(1.5,2);P.s.use({uVP:sm[i],uPVP:sm[i],uPz:0});for(const o of items){P.s.set('uM',o.m);P.s.set('uPM',o.m);o.mesh.draw();}g.disable(g.POLYGON_OFFSET_FILL);});
  // nearness first
  const hw=W>>1,hh=H>>1,Z=this.size('Z',W,H,{depth:true,nearest:true}),ao=this.size('A0',hw,hh),a1=this.size('A1',hw,hh),cu={uVP:cam.vp,uPVP:pcam.vp,uPz:2/(cam.F*H)};
  const vis=o=>{if(!o.o||!o.o.r)return true;const d=V.sub(o.o.c,cam.pos);return V.dot(d,F)>-o.o.r;},all=items.filter(vis);all.push({mesh:this.glass,m:I,pm:I});
  Z.bind([0,0,0,0]);P.z.use(cu);for(const o of all){P.z.set('uM',o.m);P.z.set('uPM',o.m);o.mesh.draw();}
  g.disable(g.DEPTH_TEST);const uK=[ASP/cam.F,1/cam.F],zt=Z.tex[0];ao.bind();fsq(P.ao,{uZ:zt,uK,uRes:[hw,hh],uView:cam.view});a1.bind();fsq(P.aob,{uC:ao.tex[0],uZ:zt,uPx:[1/hw,1/hh]});
  this.now={n,cam,all,items,cu,zt,uK,U:{uSh:this.maps[0].tx,uSh2:this.maps[1].tx,uSM:sm[0],uSM2:sm[1],...S,uNoise:NOISE3,uEye:cam.pos,uT:n/30,...this.lamp(cam)}};g.bindVertexArray(null);},
 main(){const g=gl,{all,cu,U}=this.now,P=this.P;g.disable(g.CULL_FACE);
  // depth alone first: then the costly surface is worked out only where it is seen
  g.colorMask(false,false,false,false);P.s.use(cu);for(const o of all){P.s.set('uM',o.m);P.s.set('uPM',o.m);o.mesh.draw();}g.colorMask(true,true,true,true);g.depthFunc(g.EQUAL);/* what went away in the first pass stays away */
  P.m.use({...cu,...U,uAO:this.A1.tex[0],uRes:[W,H]});for(const o of all){P.m.set('uM',o.m);P.m.set('uPM',o.pm);o.mesh.draw();}g.depthFunc(g.LEQUAL);g.bindVertexArray(null);},
 // only the house throws a shadow for the others
 shadow(vp){const P=this.P.s,m=M.mul(vp,ENG.W);P.use({uVP:m,uPVP:m,uPz:0});P.set('uM',M.id());P.set('uPM',M.id());this.house.draw();gl.bindVertexArray(null);},
 // pass 'air' of the core: only colour bound, blending ONE, SRC_ALPHA
 air(uD){const g=gl,{cam,cu,zt,uK,U}=this.now,P=this.P,hw=W>>1,hh=H>>1,fb=g.getParameter(g.FRAMEBUFFER_BINDING),b0=this.size('B0',hw,hh),b1=this.size('B1',hw,hh);
  g.disable(g.BLEND);b0.bind();fsq(P.b,{...U,uD,uZ:zt,uCamM:cam.w,uK});b1.bind();fsq(P.bb,{uC:b0.tex[0],uZ:zt,uPx:[1/hw,1/hh]});
  g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,W,H);g.depthMask(false);g.enable(g.BLEND);g.blendFunc(g.ONE,g.SRC_ALPHA);g.colorMask(true,true,true,false);fsq(P.bc,{uC:b1.tex[0]});g.enable(g.DEPTH_TEST);g.blendFunc(g.ONE,g.ONE);P.f.use({...U,...cu,uCamM:cam.w,uPxm:.9/(cam.F*OH)});this.dust.draw();
  g.colorMask(true,true,true,true);g.depthMask(true);g.disable(g.DEPTH_TEST);g.blendFunc(g.ONE,g.SRC_ALPHA);g.bindVertexArray(null);},
 // does light from direction d reach the place p (own frame) through a window? 0..1, the wheels in between left out
 lit(p,d){const nv=p[2]>46,lo=nv?[-42,0,-46]:[-46,0,-46],hi=nv?[42,70,214]:[46,172,46],t=min(...[0,1,2].map(i=>abs(d[i])<1e-5?1e9:((d[i]>0?hi[i]:lo[i])-p[i])/d[i])),h=V.mad(p,d,t),L=(x,w,a,y0,y1,y2)=>{const u=clamp((h[1]-y1)/(y2-y1)),k=a*sqrt(1-u*u);return sstep(k+.6,k-.6,abs(((x%w)+w)%w-w/2))*sstep(y0-.6,y0+.6,h[1])*sstep(y2+.6,y2-.6,h[1]);};
  if(h[1]<.1||h[1]>(nv?69.9:171.9))return 0;if(nv&&abs(abs(h[0])-42)<.01)return h[2]>46?L(h[2]-46,12.5,4,30,46,55.5):0;const u=(abs(abs(h[0])-46)<.01?h[2]:h[0])+46;return min(1,L(u,23,4.5,50,70,84)+L(u,23,4.5,92,112,126)+L(u,23,4.5,134,150,163)+(h[2]<-45.9?L(u,23,7.6,7,27,42.5):0));},
 her(n,k){const w=[.06,.12,.2,.24,.2,.12,.06];return w.reduce((s,q,i)=>{const m=clamp(n+(i-3)*2.5,1953,2697),S=ENL.at(m,L2.light(m));return s+q*this.lit(V.add(ENG.way(m).p,[0,.4,0]),k?S.uSun2:S.uSun);},0);},
 // the eye: behind her and always above her, also on the steep climb; it looks up less than she climbs
 view(n){const o=this.opt||{},w=ENG.way(n),flat=d=>V.norm([d[0],0,d[2]]),h=V.norm(V.mix(flat(ENG.way(n-10).d),flat(w.d),.5)),up=[0,1,0],eye=V.add(V.mad(w.p,h,-(o.back||4.3)),[0,o.up||1.05,0]),
  b=V.sub(ENG.way(n+14).p,w.p),l=Math.hypot(b[0],b[2]),a=V.norm(V.mix(h,flat(b),.45)),f=V.norm([a[0],(o.pitch??0)+.31*b[1]/l,a[2]]),z=V.mul(f,-1),x=V.norm(V.cross(up,z)),y=V.cross(z,x);return{eye,rot:M.mul(M.basis(x,y,z),M.rz(-w.turn*.30)),w};}
};
{const FROM=1540,TO=2760,W=ENG.W,yaw=Math.atan2(W[8],W[10]),box=(a,b,o)=>{const m=M.pt(W,V.mul(V.add(a,b),.5)),h=V.mul(V.sub(b,a),.5);L2.room({a:V.sub(m,h),b:V.add(m,h),yaw,soft:4,sky:.12,dust:0,...o});};
// what she gets of the light of the hall (things of the engine have it from ENL)
const amb=n=>{const k=mix(.72,1.05,sstep(ENG.RISE,ENG.RISE+170,n));return[.27*k,.265*k,.215*k];};box([-42,0,46],[42,70,214],{amb});box([-46,0,-46],[46,172,46],{amb});
L2.STAND.push([1890,2720]);
const sun=L2.sunOnHer;L2.sunOnHer=n=>{const o=sun?sun(n):1;if(n<1940||n>2700)return o;const l=L2.light(n),S=ENL.at(n,l);return ENGS.her(n)*S.uSunC[0]*.55/max(l.sunC[0],.05);};
L2.add({id:'S4 engine',from:FROM,to:TO,init(){ENGS.init();},frame(n,c){ENGS.prep(n,c.cam,c.pc,c.light);for(const l of ENGS.lamps){const p=M.pt(ENG.W,l.p);if(V.len(V.sub(p,c.her.p))<34)c.lamp({p,col:V.mul([7.5,3.9,1.35],2.2*l.k),r:l.w});}ENX.steam(n,c.plume,ENGS.now.cam.pos[2]);const S=ENL.at(n,c.light),q=ENGS.her(n,1);if(q>.01)c.lamp({p:M.pt(ENG.W,V.mad(V.add(ENG.way(n).p,[0,.3,0]),S.uSun2,3)),col:V.mul(S.uSunC2,q*5.2),r:9,soft:.5});},
 draw(n,c,pass,U,vp){if(pass==='main')ENGS.main();else if(pass==='air')ENGS.air(U.uD);else if(pass==='shadow'&&(n<1965||n>2640))ENGS.shadow(vp);/* in between nothing of the others stands in its shade */}});}
