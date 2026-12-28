// ---------- level 2, S5: the sky harbour in the common picture ----------
{const H={},FAR=[{L:150,R:17,k:24,ring:6,stripe:0,A:[.80,.66,.44],B:[.3,.3,.3],band:[.5,.12,.08],thru:.6,soot:.1,seed:1},{L:150,R:17,k:24,ring:6,stripe:0,A:[.42,.17,.13],B:[.3,.3,.3],band:[.7,.55,.3],thru:.6,soot:.1,seed:2},{L:150,R:17,k:24,ring:6,stripe:0,A:[.34,.40,.44],B:[.3,.3,.3],band:[.7,.5,.2],thru:.5,soot:.2,seed:3},{L:150,R:17,k:24,ring:6,stripe:3,A:[.80,.74,.60],B:[.24,.38,.40],band:[.7,.5,.2],thru:.6,soot:.1,seed:4}];
const load=()=>{H.skinP=new Prog('hskin',fsHSkin(),VS_HSKIN);H.clothP=new Prog('hcloth',fsHCloth(),VS_HCLOTH);H.dep=new Prog('hdep','void main(){}',VS_HDEP);H.free=[];H.far1=1;
 const two=b=>({s:HB.gpu(b.solid()),c:(q=>q.i.length?q.mesh():null)(b.cloth())}),ball=(L,R)=>Math.hypot(L*.62,R);
 H.night=HBPLAN.build(1).map(p=>two(p.b));H.parts=HBPLAN.build().map(p=>two(p.b));H.ships=HBPLAN.SHIPS.map(q=>({q,r:ball(q.L,q.R),skin:HSHIP.skin(q.L,q.R,q.k),fit:two(HSHIP.fittings(q)),car:two(HSHIP.car(q.car)),boil:two(HSHIP.boil(q)),rud:two(HSHIP.rudder(q))}));H.eng=two(HSHIP.engine());H.prop=two(HSHIP.prop(4,3.1));{const S=HMACH.shapes();H.mst=[0,1,2,3].map(g=>HB.gpu(HMACH.still(S,g)));H.mv={};for(const k of['g18','g80','g48','g32','crank','fly','cross','rod','gov','drum','hour','minute'])H.mv[k]=HB.gpu(S[k]);}H.far=FAR.map(q=>HSHIP.skin(q.L,q.R,q.k,3,40));return H;};
// cloth and skins draw themselves
// the core's own shader goes on with the textures it had: they are put back after ours
const hold=()=>{const a=gl.getParameter(gl.ACTIVE_TEXTURE),T=[];for(let i=0;i<12;i++){gl.activeTexture(gl.TEXTURE0+i);T.push([gl.getParameter(gl.TEXTURE_BINDING_2D),gl.getParameter(gl.TEXTURE_BINDING_3D)]);}return()=>{T.forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t[0]);gl.bindTexture(gl.TEXTURE_3D,t[1]);});gl.activeTexture(a);};};
const own=(c,mesh,q,m,pm,p,r)=>c.own({p,r,draw(pass,U,vp){gl.disable(gl.CULL_FACE);const back=pass==='shadow'?null:hold();if(pass==='shadow')H.dep.use({uVP:vp,uM:m});else if(q.L)H.skinP.use({...U,uFar:H.far1,uM:m,uPM:pm,uL:q.L,uR:q.R,uK:q.k,uRing:q.ring,uStripe:q.stripe,uCA:q.A,uCB:q.B,uBand:q.band,uThru:q.thru*1.0,uSoot:q.soot,uSeedS:q.seed});else H.clothP.use({...U,uFar:H.far1,uM:m,uPM:pm,uFin:q.fin||[.7,.6,.45],uEdge:q.edge||[0,0,0],uFinH:q.finH||0});mesh.draw();gl.bindVertexArray(null);if(back)back();}});
const free=q=>{if(!q)return;gl.deleteVertexArray(q.vao||q.a);if(q.b){gl.deleteBuffer(q.b);gl.deleteBuffer(q.e);}};
L2.STAND.push([2700,3470]);
// it is seen from the first roofs on (far away, with its lamps), from the garden, and once more at the end: so it is always there
L2.add({id:'S5 harbour',from:-100,to:9999,init:load,
 frame(n,c){const k=c.kit,B=HBPLAN.B,I=M.id(),gone=HBPLAN.haze(n),mid=HBPLAN.w([600,250,-1850]);
  // the haze takes what is moored, each thing at its own time (key): first my cloth is reckoned farther and farther away, then it covers less and less of a pixel, in quarters. false: it is gone
  const cover=(v,far)=>c.own({p:c.eye,r:1e9,draw(pass){if(pass!=='main')return;H.far1=far;if(v===1)gl.disable(gl.SAMPLE_COVERAGE);else{gl.enable(gl.SAMPLE_COVERAGE);gl.sampleCoverage(v,false);}}}),
   there=key=>{const g=gone<=0?0:clamp(gone*2-hash1(key*7+3)),v=g<.35?1:g<.55?.75:g<.75?.5:.25;if(g>=.95)return false;if(gone>0){cover(v,1+13*g*g);}return true;};
  (n<HBPLAN.DAWN?k.night:k.parts).forEach((p,i)=>{if(!there(i))return;c.solid(p.s,B);if(p.c)own(c,p.c,{},B,B,mid,500);});
  const deck=there(20);if(deck){k.mst.forEach(m=>c.solid(m,B));const a=HMACH.moving(n),b=HMACH.moving(n-.5),Q={};a.forEach(([key,m],i)=>{const w=M.mul(B,m);if(V.len(V.sub([w[12],w[13],w[14]],c.eye))<260)(Q[key]||(Q[key]=[])).push({m:w,pm:M.mul(B,b[i][1]),k:[.4,0,0,0]});});for(const key in Q)c.inst(k.mv[key],Q[key]);}
  // what is made anew for every picture; the ones of the picture before go away
  const d=HALIVE.build(n);for(const q of H.free)free(q);const s=HB.gpu(d.solid()),l=d.cloth().mesh();gl.bindVertexArray(l.vao);H.free=[s,{vao:l.vao,b:gl.getVertexAttrib(0,gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),e:gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING)}];gl.bindVertexArray(null);if(deck){c.solid(s,B);own(c,l,{},B,B,mid,500);}
  k.ships.forEach((h,hi)=>{if(!there(30+hi))return;const q=h.q,m=M.mul(B,HBPLAN.ship(q,n)),pm=M.mul(B,HBPLAN.ship(q,n-.5)),p=M.pt(m,[0,0,.1*q.L]),fin=q.A.map(v=>v*.92),put=(o,a,b=a,r=9,u)=>{c.solid(o.s,M.mul(m,a),M.mul(pm,b),u);if(o.c)own(c,o.c,{fin,edge:q.stripe===2?q.B:q.band,finH:q.R*1.02},M.mul(m,a),M.mul(pm,b),M.pt(M.mul(m,a),[0,0,0]),r);};
   own(c,h.skin,q,m,pm,p,h.r);put(h.fit,I,I,h.r*1.3);{const K=M.tr(0,-q.R-1.7,q.carz);put(h.car,K,K,q.car,{glow:mix(.85,.22,sstep(2780,3180,n))});put(h.boil,K);}
   for(let j=0;j<4;j++){const R=g=>M.mul(M.rz(j*PI/2),M.mul(M.tr(0,0,.545*q.L+.2),M.ry(HBPLAN.helm(q,g,j))));put(h.rud,R(n),R(n-.5));}
   q.eng.forEach(([z,sd],i)=>{const r=q.R*HSHIP.prof(z/q.L+.4),a=PI-sd*.95,e=[(r+3.6)*sin(a),(r+3.6)*cos(a),z],t=g=>M.mul(M.tr(e[0],e[1],e[2]+2.75),M.rz(TAU*HBPLAN.turns(q,g,i)*sd));put(k.eng,M.tr(...e));put(k.prop,t(n),t(n-.5));});});
  const berth=kind=>HBPLAN.FAR.forEach(([x,y,z,l,j,yaw,moor],i)=>{if(moor!==kind||kind&&!there(40+i))return;const m=M.mul(B,M.mul(M.tr(x,y,z),M.mul(M.ry(-rad(yaw)),M.sc(l/150,l/150,l/150))));own(c,k.far[j],FAR[j],m,m,M.pt(m,[0,0,15]),l*.63);});berth(1);if(gone>0)cover(1,1);berth(0);
  // light and steam
  HBPLAN.lamps.forEach((p,i)=>{const l=HALIVE.lit(i,n);if(l>0){const w=HBPLAN.w(p);c.glow({p:w,r:max(1.4,V.len(V.sub(w,c.eye))*.0022),col:[1.5*l,.8*l,.26*l]});if(V.len(V.sub(w,c.eye))<70)c.lamp({p:w,col:[7*l,3.8*l,1.3*l],r:13});}});
  HBPLAN.sig.forEach((p,i)=>{const l=HALIVE.lit(i*3+1,n);const w=HBPLAN.w(p);if(l>0)c.glow({p:w,r:max(1.5,V.len(V.sub(w,c.eye))*.0024),col:[[2,.25,.1],[.15,1.6,.6],[1.8,.9,.2]][i%3].map(v=>v*l)});});
  for(const[x,y,z,r,dn,sd]of HALIVE.puffs(n))c.steam({p:HBPLAN.w([x,y,z]),r:r*1.35,dens:dn*(1-gone),seed:hash1(sd),age:r});}});}
