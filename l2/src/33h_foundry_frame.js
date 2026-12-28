// S3: puts it together. F3.draw(n, cam, pcam): hall into POST.env (colour, speed and distance); F3.over(rt): sparks, on the blurred picture
F3.init=()=>{if(F3.ready)return;F3.ready=1;const parts=[...F3.hall(),...F3.hang(),...F3.works(),...F3.machines()];F3.light(parts);
 const mk=(id,f)=>{const p=parts.find(q=>q.id===id);if(p)p.move=f;};mk('ladle',n=>F3.ladM(n));mk('bail',n=>F3.ladM(n,false));mk('rope',n=>{const D=F3.LAD,w=.010*sin(n/30*TAU/5.6),y=F3.RAIL+4;return M.mul(M.tr(D.x,y,-D.s),M.mul(M.rz(w),M.tr(-D.x,-y,D.s)));});
 F3.parts=parts.map(p=>({id:p.id,move:p.move,mesh:new Mesh(new Float32Array(p.b.v),[3,3,4,2],p.b.i,p.at||[0,0,0,1],[4])}));
 F3.p={solid:new Prog('f3',FS_F3,VS_F3),fog:new Prog('f3fog',FS_F3FOG),mix:new Prog('f3mix',FS_F3MIX),spark:new Prog('f3spark',FS_F3SPARK,VS_F3SPARK)};
 const g=gl,vao=g.createVertexArray();g.bindVertexArray(vao);const q=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,q);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);[[1,3,0],[2,3,12],[3,2,24]].forEach(([l,s,o])=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,s,g.FLOAT,false,32,o);g.vertexAttribDivisor(l,1);});g.bindVertexArray(null);F3.sv={vao,b};};
F3.cam=c=>({vp:M.mul(c.vp,F3.HM),eye:M.pt(F3.HI,c.pos),w:M.mul(F3.HI,c.w),F:c.F});
// fires that change: blow of a hammer (light that swells and sinks softly), jet of metal
F3.fires=n=>{const P=[],C=[],on=sstep(1376,1408,n)*(1-sstep(1568,1600,n)),j=F3.jet(.55).p,f=.93+.07*noise1(n*.11);P.push(...j,2.2);C.push(150*f*on,66*f*on,16*f*on);
 F3.HAM.forEach(([s,g],k)=>{const b=F3.beat(k,n),a=n>1890+32?0:sstep(0,5,b)*(1-sstep(6,34,b));P.push(g*(F3.HX-.4),1.7,-s,.9);C.push(26*a,10*a,2*a);});while(P.length<32){P.push(0,0,0,1);C.push(0,0,0);}return{uL:P,uLC:C};};
F3.draw=(n,cam,pcam)=>{F3.init();const g=gl,Q=POST,c=F3.cam(cam),pc=F3.cam(pcam),t=n/30,fog=F3.fogRT||(F3.fogRT=new RT(W>>1,H>>1,1));if(fog.w!==W>>1||fog.h!==H>>1)fog.alloc(W>>1,H>>1);
 Q.fg.bind([0,0,0,0]);g.enable(g.DEPTH_TEST);g.depthFunc(g.LESS);g.disable(g.BLEND);g.disable(g.CULL_FACE);
 const pour=n>=1404&&n<=1568,p=F3.p.solid;p.use({uVP:c.vp,uPVP:pc.vp,uEye:c.eye,uT:t,uNoise:NOISE3,...F3.LT,...F3.fires(n)});
 for(const q of F3.parts){if(q.id==='jet'&&!pour)continue;p.set('uMo',q.move?q.move(n):M.id());p.set('uPMo',q.move?q.move(n-.5):M.id());q.mesh.draw();}
 Q.fg.resolve();g.disable(g.DEPTH_TEST);fog.bind();fsq(F3.p.fog,{uV:Q.fg.tex[1],uNoise:NOISE3,uCamM:c.w,uEye:c.eye,uF:c.F,uAsp:ASP,uT:t,...F3.LT,...F3.puffs(n)});
 Q.env.bind([0,0,0,0]);fsq(F3.p.mix,{uC:Q.fg.tex[0],uV:Q.fg.tex[1],uFg:fog.tex[0],uNoise:NOISE3,uT:t,uPx:1/720});F3.now={n,c,pc};};
F3.over=rt=>{const{n,c,pc}=F3.now,g=gl,D=new Float32Array(F3.sparks(n));rt.bind();g.bindVertexArray(F3.sv.vao);g.bindBuffer(g.ARRAY_BUFFER,F3.sv.b);g.bufferData(g.ARRAY_BUFFER,D,g.DYNAMIC_DRAW);g.disable(g.DEPTH_TEST);blendAdd();F3.p.spark.use({uVP:c.vp,uPVP:pc.vp,uRes:[W,H],uF:c.F,uV:POST.env.tex[1]});g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,D.length/8);g.disable(g.BLEND);g.bindVertexArray(null);};
