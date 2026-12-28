// ---------- level 2, S8, the noon clock 4: the brass doves. They wait behind the hatches, burst out at 4960 and fly in wide rounds over the city ----------
(()=>{const T=KIT.M,K=KIT,N=NOON,tr=M.tr,D=N.D={n:196,T0:4960};
 // a dove of 1.1 m, nose to -z: sheets of brass in rows, a little wheel at the shoulder
 D.body=()=>{const s=[[.0,-.36],[.055,-.33],[.10,-.26],[.115,-.17],[.10,-.10],[.15,0],[.175,.14],[.15,.32],[.085,.48],[.03,.56],[0,.57]],g=K.at(K.lathe(s.map(([r,z])=>[r,-z]).reverse(),{m:T.gold,seg:14,hard:180}),M.mul(M.sc(1,.92,1),M.rx(-PI/2)));
  g.add(K.at(K.lathe([[.035,0],[.0,.12]],{m:T.copper,seg:8}),M.mul(tr(0,-.01,-.34),M.rx(-PI/2))));for(const x of[-1,1]){g.add(K.at(K.lathe([[.026,0],[.02,.012],[0,.014]],{m:T.iron,seg:10}),M.mul(tr(x*.088,.03,-.27),M.rz(-x*PI/2))));g.add(K.at(K.gear(12,.011,.02,0,'web',{m:T.gold}),M.mul(tr(x*.165,.05,.05),M.ry(x*PI/2))));}
  for(let i=0;i<7;i++){const a=(i-3)*.155,q=new K.Geo();q.add(K.prism([[-.035,0],[.035,0],[.058,-.42],[0,-.45],[-.058,-.42]].reverse(),-.006,.006,{m:i%2?T.gold:T.brass}));g.add(q,M.mul(tr(0,.012*(i%2),.46),M.mul(M.ry(a),M.rx(PI/2))));}return g;};
 // right wing from the shoulder along +x: nine long feathers and a row of short ones over them
 D.wing=()=>{const g=new K.Geo(),fe=(x,z,a,l,w,y,m)=>g.add(K.prism([[-w*.4,0],[w*.4,0],[w*.55,l*.8],[0,l],[-w*.55,l*.8]].reverse(),-.004,.004,{m}),M.mul(tr(x,y,z),M.mul(M.ry(a),M.rx(PI/2))));
  for(let i=0;i<11;i++){const u=i/10;fe(.06+u*.62,-.02-.10*sin(u*2.6),mix(0,1.15,u*u),mix(.34,.52,sin(u*2.2)),.10,.006*(i%2),T.gold);}for(let i=0;i<8;i++){const u=i/7;fe(.05+u*.55,-.06-.10*sin(u*2.6),mix(0,.8,u*u),.20,.10,.02+.004*(i%2),i%2?T.gold:T.brass);}
  g.add(K.tube([[0,0,-.03],[.22,.01,-.13],[.45,.01,-.15],[.70,0,-.09]],.022,{m:T.brass,seg:8,scale:t=>1-.6*t}));return g;};
 // way of dove i, u seconds after it leaves its hatch
 const R=rng(1212),B=[];for(let i=0;i<D.n;i++){const side=i%4,h=floor(i/4)%7,late=(i<112?R()*34:34+R()*90);B.push({side,h,t0:D.T0-3+late+(h%3),out:15+R()*14,up:4+R()*13,rad:30+R()*62,ry:R()*26-6,turn:(8.5+R()*4),dir:R()<.86?1:-1,ph:R()*TAU,wob:R()*TAU,beat:6.4+R()*2.2,sc:1.25+.5*R(),bank:R()});}D.B=B;
 const local=(b,u)=>{const x0=-17+34/14+b.h*34/7,out=17+b.out*1.9*(1-exp(-u*1.15)),k=sstep(.9,4.2,u),e=1-exp(-u*.42);   // straight out of the hatch, then into the round
  const a0=Math.atan2(out,x0),w=b.turn/ b.rad,a=a0+b.dir*w*(u-1.1*(1-exp(-u/1.1))),r0=Math.hypot(x0,out),r=mix(r0,b.rad*(1+.18*sin(u*.33+b.wob)),k),y=223.2+b.up*(1-exp(-u*.9))+b.ry*k*e+2.6*k*sin(u*.6+b.ph);
  return[cos(a)*r,y,sin(a)*r];};
 // keeps away from her and the eye, and from the planets
 const shy=(p,q,d)=>{const v=V.sub(p,q),l=V.len(v)||1;return l>d*2?p:V.mad(p,v,(d*(1-sstep(0,2,l/d))*1.15)/l);};
 // nine of the first come along with her: where they fly in the picture [x, y of the half picture, metres from the eye]
 const ALONG=[[-.50,.30,6.2],[-.74,.06,7.4],[-.36,.56,8.2],[-.86,.42,9.0],[-.60,-.34,6.8],[.66,.60,9.6],[-.62,.66,10.5],[-.90,-.16,10.0],[.80,.18,8.4]],MATE=new Map(B.map((b,i)=>[i,b]).filter(([,b])=>b.side===0||b.side===3).filter(([,b])=>b.t0<D.T0+30).slice(0,9).map(([i],j)=>[i,j]));D.mates=MATE;
 const beside=(j,n)=>{const w=L2.way(n),o=ALONG[j],t=n/30,z=(o[2]+.8*sin(t*.5+j*2.1))*(1+2.6*sstep(5270,5400,n)/* at the end they fly on ahead: calm, room for a title */),x=o[0]+.05*sin(t*.7+j*1.3),y=o[1]+.045*sin(t*.9+j*1.9);return V.add(w.eye,M.dir(w.rot,[x*ASP*z/w.F,y*z/w.F,-z]));};
 D.at=(i,n)=>{const b=B[i],u=(n-b.t0)/30;if(u<=0)return null;const S=M.mul(N.B,N.side(b.side));let p=M.pt(S,local(b,u));if(MATE.has(i)){const k=sstep(.8,5.2+MATE.get(i)*.35,u);p=V.mix(p,beside(MATE.get(i),n),k);if(k>.98)return p;const h=L2.her(n).p,e=L2.way(n).eye;return shy(shy(p,h,2.6),e,3.4);}const h=L2.her(n).p,e=L2.way(n).eye;p=shy(p,h,4.2);p=shy(p,V.mix(h,e,.6),4.4);p=shy(p,e,5.0);return p;};
 D.pose=(i,n)=>{const p=D.at(i,n);if(!p)return null;const b=B[i],a=D.at(i,n-1.2)||p,c=D.at(i,n+1.2),d=D.at(i,n+7),v=V.sub(c,a);if(V.len(v)<1e-5)return null;const f=V.norm(v),g=V.norm(V.sub(d,p)),y=Math.atan2(f[0]*g[2]-f[2]*g[0],f[0]*g[0]+f[2]*g[2]);
  const u=(n-b.t0)/30,w=u*b.beat*TAU/2+b.ph,gl=sstep(.25,.75,noise1(u*.35+i*7.1)*.5+.5)*sstep(2.5,4.5,u),fl=mix((.15+.85*sin(w))*.86,.20+.05*sin(w*.3),gl);return{m:M.mul(M.tr(...p),M.mul(L2.turn(f,clamp(-y*2.6,-.9,.9)),M.mul(M.tr(0,-.05*sin(w)*(1-gl),0),M.sc(b.sc,b.sc,b.sc)))),fl};};
 D.lists=n=>{const A=[],Rr=[],Ll=[];for(let i=0;i<D.n;i++){const q=D.pose(i,n);if(!q)continue;const o=D.pose(i,n-.5)||q,k=[i*.137%1,0,0,0],w=(s,z)=>M.mul(z.m,M.mul(M.tr(s*.10,.07,-.04),M.mul(s<0?M.sc(-1,1,1):M.id(),M.rz(z.fl))));A.push({m:q.m,pm:o.m,k});Rr.push({m:w(1,q),pm:w(1,o),k});Ll.push({m:w(-1,q),pm:w(-1,o),k});}return[A,Rr,Ll];};
 // the hatch flaps: open 4928-4960 one after the other, with a spring
 D.flap=(k,h,n)=>{const f=n-(4930+((h*3+k*5)%7)*3.4);return f<=0?0:1.95*(1-exp(-f*.32)*cos(f*.42));};
})();
