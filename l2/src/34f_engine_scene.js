// ---------- S4 the great engine: the scene ----------
// Until the core of level 2 is there it draws alone (SCENES.ENG). ENGS.draw(n,cam,pcam) fills POST.env; cam and pcam are in the engine's own frame.
const ENGS={
 init(){if(this.ready)return;this.ready=1;const t0=performance.now(),g=gl;this.P={z:new Prog('enz',FS_ENZ,VS_EN),s:new Prog('ens',FS_ENS,VS_EN),m:new Prog('en',FS_EN,VS_EN),ao:new Prog('enao',FS_ENAO),aob:new Prog('enaob',FS_ENAOB),b:new Prog('enb',FS_ENB),bb:new Prog('enbb',FS_ENBB),bc:new Prog('enbc',FS_ENBC),f:new Prog('enf',FS_ENF,VS_ENF)};
  const s=this.sh=4096,tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,tx);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,s,s);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,tx,0);g.drawBuffers([g.NONE]);this.shT=tx;this.shF=fb;
  const H=ENH.build();ENW.still(H.S,H.G,ENH.LL);this.house=H.S.mesh();this.glass=H.G.mesh();this.lamps=ENH.LL;let tri=this.house.tris;
  this.mov=[];const add=(mesh,m,o={})=>{this.mov.push({mesh,m,...o});tri+=mesh.tris;},one=f=>{const S=new ENS();f(S);return S.mesh();};
  for(const q of ENG.WH)add(engineWheel(q).mesh(),n=>ENG.mat(q,n),{c:q.c,r:q.r+2});
  for(const h of ENG.SH){const d=V.norm(V.sub(h.b,h.a)),q=h.q,s=V.dot(d,q.a)>0?1:-1,X=V.mul(q.u,1),Y=V.cross(d,X);add(ENW.shaftBody(h).mesh(),n=>M.mul(M.basis(X,Y,d,h.a),M.rz(s*ENG.ang(q,n))));}
  const C=ENG.CR,E=one(S=>ENW.engine(S)),TH=one(S=>ENW.throwBody(S)),RD=one(S=>ENW.rodBody(S)),HD=one(S=>ENW.headBody(S));
  for(const s of[-1,1])for(let k=0;k<C.N;k++){const z=C.z0+k*C.dz,at=[s*C.x,0,z];add(E,()=>M.mul(M.tr(...at),M.sc(s,1,1)),{still:1});add(TH,n=>M.mul(M.tr(s*C.x,C.y,z),M.rz(ENG.crank(s,k,n).a)));
   add(RD,n=>{const c=ENG.crank(s,k,n),dx=s*C.x-c.pin[0],dy=c.head-c.pin[1];return M.mul(M.tr(c.pin[0],c.pin[1],z),M.rz(-Math.atan2(dx,dy)));});add(HD,n=>M.tr(s*C.x,ENG.crank(s,k,n).head,z));}
  const PD=one(S=>ENW.pendulum(S));add(PD,n=>M.mul(M.tr(...ENG.PEN.p),M.rx(-ENG.pend(n))));
  {const v=[],R=rng(5);for(let i=0;i<14000;i++)v.push(R(),R(),R(),R());this.dust=new Mesh([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1],[2],null,v,[4]);}
  console.log('engine: '+(tri/1e6).toFixed(2)+' M triangles, '+this.mov.length+' moving parts, made in '+((performance.now()-t0)/1e3).toFixed(1)+' s');},
 // which lamps shine on what is seen: the nearest ones ahead of the eye
 lamp(cam){const L=this.lamps.map(l=>{const d=V.sub(l.p,cam.pos),z=V.dot(d,[-cam.w[8],-cam.w[9],-cam.w[10]]);return{l,k:V.len(d)/(l.w/9)+(z<-6?1e3:0)};}).sort((a,b)=>a.k-b.k).slice(0,20),p=new Float32Array(80),c=new Float32Array(60);L.forEach(({l},i)=>{p.set([...l.p,l.w],i*4);c.set([7.5*l.k,3.9*l.k,1.35*l.k],i*3);});return{uLp:p,uLc:c,uNL:L.length};},
 draw(n,cam,pcam){const g=gl,P=this.P,po=POST,I=M.id(),A=ENL.SUN;this.init();const items=[{mesh:this.house,m:I,pm:I}],F=V.norm([-cam.w[8],-cam.w[9],-cam.w[10]]);
  for(const o of this.mov){const m=o.m(n);items.push({mesh:o.mesh,m,pm:o.still?m:o.m(n-.5),o});}
  // sun map: everything the light has to pass before it reaches what the eye can see (a box round the way ahead)
  const cz=clamp(cam.pos[2]-62,-6,120),mid=[0,cz>60?44:mix(82,44,sstep(20,60,cz)),cz],rd=cz>60?98:mix(108,98,sstep(20,60,cz)),z=A,x=V.norm(V.cross([0,1,0],z)),y=V.cross(z,x),D=170,sm=M.mul(M.ortho(rd,rd,1,D*2),M.invRigid(M.basis(x,y,z,V.mad(mid,z,D))));
  g.disable(g.BLEND);g.disable(g.CULL_FACE);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.depthMask(true);g.bindFramebuffer(g.FRAMEBUFFER,this.shF);g.viewport(0,0,this.sh,this.sh);g.clear(g.DEPTH_BUFFER_BIT);g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(1.5,2);P.s.use({uVP:sm,uPVP:sm});for(const o of items){P.s.set('uM',o.m);P.s.set('uPM',o.m);o.mesh.draw();}g.disable(g.POLYGON_OFFSET_FILL);
  // nearness first
  const Z=this.Z||=new RT(W,H,1,{depth:true,nearest:true}),hw=W>>1,hh=H>>1,ao=this.A0||=new RT(hw,hh,1),a1=this.A1||=new RT(hw,hh,1),b0=this.B0||=new RT(hw,hh,1),b1=this.B1||=new RT(hw,hh,1),cu={uVP:cam.vp,uPVP:pcam.vp};
  const vis=o=>{if(!o.o||!o.o.r)return true;const d=V.sub(o.o.c,cam.pos);return V.dot(d,F)>-o.o.r;},all=items.filter(vis);all.push({mesh:this.glass,m:I,pm:I});
  Z.bind([0,0,0,0]);P.z.use(cu);for(const o of all){P.z.set('uM',o.m);P.z.set('uPM',o.m);o.mesh.draw();}
  g.disable(g.DEPTH_TEST);const uK=[ASP/cam.F,1/cam.F],zt=Z.tex[0];ao.bind();fsq(P.ao,{uZ:zt,uK,uRes:[hw,hh],uView:cam.view});a1.bind();fsq(P.aob,{uC:ao.tex[0],uZ:zt,uPx:[1/hw,1/hh]});
  const U={uSh:this.shT,uSM:sm,uSun:A,uSunC:ENL.SUNC,uNoise:NOISE3,uEye:cam.pos,uT:n/30,...this.lamp(cam)};
  po.env.bind([0,0,0,0]);g.bindFramebuffer(g.READ_FRAMEBUFFER,Z.fb);g.enable(g.DEPTH_TEST);P.m.use({...cu,...U,uAO:a1.tex[0],uRes:[W,H]});for(const o of all){P.m.set('uM',o.m);P.m.set('uPM',o.pm);o.mesh.draw();}
  g.disable(g.DEPTH_TEST);b0.bind();fsq(P.b,{...U,uZ:zt,uCamM:cam.w,uK});b1.bind();fsq(P.bb,{uC:b0.tex[0],uZ:zt,uPx:[1/hw,1/hh]});
  po.env.bind();g.enable(g.BLEND);g.blendFunc(g.ONE,g.SRC_ALPHA);g.colorMask(true,true,true,false);fsq(P.bc,{uC:b1.tex[0]});g.enable(g.DEPTH_TEST);g.depthMask(false);g.blendFunc(g.ONE,g.ONE);P.f.use({...U,...cu,uCamM:cam.w,uPxm:.9/(cam.F*OH)});this.dust.draw();g.depthMask(true);g.disable(g.DEPTH_TEST);g.colorMask(true,true,true,true);g.disable(g.BLEND);},
 // the eye: behind her and always above her, also on the steep climb; it looks up less than she climbs
 view(n){const o=this.opt||{},w=ENG.way(n),flat=d=>V.norm([d[0],0,d[2]]),h=V.norm(V.mix(flat(ENG.way(n-10).d),flat(w.d),.5)),up=[0,1,0],eye=V.add(V.mad(w.p,h,-(o.back||4.3)),[0,o.up||1.05,0]),
  b=V.sub(ENG.way(n+14).p,w.p),l=Math.hypot(b[0],b[2]),a=V.norm(V.mix(h,flat(b),.45)),f=V.norm([a[0],(o.pitch??0)+.31*b[1]/l,a[2]]),z=V.mul(f,-1),x=V.norm(V.cross(up,z)),y=V.cross(z,x);return{eye,rot:M.mul(M.basis(x,y,z),M.rz(-w.turn*.30)),w};}
};
SCENES.ENG={init(){ENGS.init();},frame(n,t){const F=(ENGS.opt&&ENGS.opt.F)||1.43,v=ENGS.view(n),v0=ENGS.view(n-.5),cam=mkCam(v.rot,v.eye,F),pc=mkCam(v0.rot,v0.eye,F),P=POST;ENGS.draw(n,cam,pc);let fg=null;
 if(!ENGS.nogirl){const f=ENGS.opt?.pose??2300,it=riderItem(f,cam,pc,t,{}),w=v.w,put=w=>{const z=V.norm(V.mul([w.d[0],w.d[1]*.55,w.d[2]],-1)),x=V.norm(V.cross([0,1,0],z)),y=V.cross(z,x);return M.mul(M.basis(x,y,z,w.p),M.mul(M.rz(-w.turn*.7),M.id()));};it.m=put(w);it.pm=put(v0.w);
  const L={...LIGHT0,uPano:SCENES.studio.pano,uPanoR:[PI,-PI/2,PI/2],uSun:ENL.SUN,uSunC:V.mul(ENL.SUNC,.55),uSky:[.12,.16,.15],uHor:[.16,.13,.08],uGnd:[.09,.06,.03],uL2:V.norm([-.6,.3,.5]),uL2C:[.55,.33,.14],uL3:V.norm([0,-.4,1]),uL3C:[.05,.05,.04],uEnvI:.5};L.uSM=renderShadow([it],M.pt(it.m,[0,.2,.2]),1.4,L);P.fg.bind([0,0,0,0]);gl.enable(gl.DEPTH_TEST);drawObjects([it],cam,pc,L,t);AIR=null;fg=P.fg;}
 return{rt:composite(P.env,fg,{k:1,seed:floor(n),n:32}),grade:{exp:1.05,bloom:.10,th:1.1,vig:.34,con:.10,sat:1.06}};}};
