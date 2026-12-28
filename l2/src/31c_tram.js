// ---------- S1: the steam tram that climbs the street below her. Wheels turn once in 32 pictures, a puff every 8 (l2/notes/beat.md) ----------
{const tr=M.tr,R=.5,V0=TAU*R/32;   // metres a picture
const s0=n=>126-V0*(n-420);
const place=(n,off,h=0,x=0)=>{const S=L2.STREET,p=s=>{let a=[0,0,0];for(const d of[-3,-1.5,0,1.5,3]){const q=S.at(s+d);a=V.add(a,[q.p[0]/5,S.y(s+d)/5,q.p[1]/5]);}return a;},s=s0(n)+off,z=V.norm(V.sub(p(s-1.2),p(s+1.2))),X=V.norm(V.cross([0,1,0],z)),Y=V.cross(z,X),o=V.add(p(s),V.add(V.mul(Y,.085+h),V.mul(X,x)));return M.basis(X,Y,z,o);};
const arc=(w,h,n=14)=>[...Array(n+1).keys()].map(i=>{const a=i/n*PI;return[w/2*cos(a),h*sin(a)];});
const car=(K,engine)=>{const T=K.M,g=new K.Geo(),e=new K.Geo(),l=engine?4.6:6.4,z0=engine?-1.1:0,put=S1.put;
 g.add(put(K.box(1.9,.26,engine?7.2:6.8,{m:T.iron,pl:[.6,.26]}),0,.78,0));e.add(put(K.box(2.16,.95,l,{m:T.enamel,bevel:.03,seed:2}),0,1.42,z0));for(const y of[.98,1.9])g.add(put(K.box(2.2,.05,l+.03,{m:T.brass,bevel:.01}),0,y,z0));
 for(const x of[1,-1]){const w=K.window(l-.12,1.02,{style:'shop',lit:true,nx:engine?5:7,ny:1,frame:T.wood,wall:T.wood,seed:x+3+(engine?1:0),sill:false,head:false,deep:.06});g.add(K.at(w,M.mul(tr(x*1.08,1.92,z0),M.ry(x*PI/2))));}
 for(const z of[1,-1])g.add(K.at(K.window(1.9,1.02,{style:'shop',lit:true,nx:3,ny:1,frame:T.wood,wall:T.wood,seed:z+5,sill:false,head:false,deep:.06}),M.mul(tr(0,1.92,z0+z*l/2),M.ry(z>0?0:PI))));
 e.add(put(K.box(2.2,.2,l+.04,{m:T.enamel,bevel:.02,seed:3}),0,3.03,z0));g.add(K.at(K.prism(arc(2.5,.42),-l/2-.3,l/2+.3,{m:T.copper,seed:4}),tr(0,3.13,z0)));g.add(K.at(K.prism(arc(1.1,.2),-l/2+.4,l/2-.4,{m:T.copper,seed:5}),tr(0,3.5,z0)));for(const z of[1,-1])g.add(put(K.box(2.0,.09,.6,{m:T.wood}),0,.62,z0+z*(l/2+.28)));
 for(const x of[1,-1])for(const z of[1,-1]){g.add(K.tube([[x*1.0,.7,z0+z*(l/2+.5)],[x*1.0,3.12,z0+z*(l/2+.28)]],.022,{m:T.brass,seg:8}));}
 if(engine){g.add(K.at(K.boiler(.62,2.0,{seed:6}),M.mul(tr(0,1.75,2.35),M.ry(PI/2))));g.add(put(K.box(1.3,.5,2.1,{m:T.iron,pl:[.5,.5]}),0,1.1,2.35));g.add(put(K.chimney(1.75,.36,'iron',{m:T.copper}),0,2.2,3.0));g.add(put(K.lathe([[.26,0],[.28,.2],[.2,.36],[.05,.42],[.05,.5],[0,.52]],{m:T.brass,seg:20}),0,2.3,1.9));for(let i=-4;i<=4;i++)g.add(K.bar([i*.23,.62,3.62],[i*.10,.12,3.98-abs(i)*.05],.04,.05,{m:T.iron}));
  g.add(K.at(K.lathe([[.05,0],[.24,.03],[.27,.24],[.30,.26],[.27,.28]],{m:T.brass,seg:24}),M.mul(tr(0,2.0,3.52),M.rx(PI/2))));g.add(K.at(K.lathe([[.25,.23],[0,.25]],{m:T.lamp,seg:20}),M.mul(tr(0,2.0,3.52),M.rx(PI/2))));g.lamps.push([0,2.0,4.0]);g.add(put(K.gauge(.13,1.4),.35,2.45,1.22));g.smoke.push([0,4.05,3.0,.16]);}
 g.lamps.push([0,2.75,z0]);return[g,e];};
const wheel=K=>{const T=K.M,g=new K.Geo();g.add(K.at(K.lathe([[R-.09,-.05],[R,-.05],[R+.035,-.045],[R+.035,-.02],[R,.05],[R-.09,.05],[R-.09,-.05]],{m:T.steel,seg:32,hard:30}),M.rx(PI/2)));for(let i=0;i<10;i++){const a=i*TAU/10;g.add(K.bar([.07*cos(a),.07*sin(a),0],[(R-.08)*cos(a),(R-.08)*sin(a),0],.045,.04,{m:T.enamel}));}g.add(K.at(K.lathe([[0,-.08],[.10,-.07],[.10,.07],[0,.08]],{m:T.brass,seg:16}),M.rx(PI/2)));g.add(put2(K.lathe([[0,0],[.045,0],[.045,.13],[0,.13]],{m:T.steel,seg:10}),.24));return g;},put2=(g,x)=>KIT.at(g,M.mul(M.tr(x,0,.04),M.rx(PI/2)));
L2.add({id:'S1 tram',from:120,to:640,
 init(K){const a=car(K,true),b=car(K,false);return{a:a.map(g=>L2.mesh(g)),b:b.map(g=>L2.mesh(g)),w:L2.mesh(wheel(K)),rod:L2.mesh(K.bar([0,0,-1.35],[0,0,1.35],.09,.045,{m:K.M.steel}))};},
 frame(n,c){const k=c.kit,E={tint:[.018,.075,.085]},A=place(n,0),Ap=place(n-.5,0),B=place(n,7.9),Bp=place(n-.5,7.9);c.solid(k.a[0],A,Ap);c.solid(k.a[1],A,Ap,E);c.solid(k.b[0],B,Bp);c.solid(k.b[1],B,Bp,E);
  const wl=[],roll=q=>-(s0(q)-126)/R,W=(m,q,x,z)=>M.mul(m,M.mul(tr(x,R,z),M.mul(M.ry(x>0?PI/2:-PI/2),M.rz((x>0?-1:1)*roll(q)))));for(const[m,p,zs]of[[A,Ap,[-1.35,1.35]],[B,Bp,[-2.1,2.1]]])for(const z of zs)for(const x of[.675,-.675])wl.push({m:W(m,n,x,z),pm:W(p,n-.5,x,z)});c.inst(k.w,wl,{tint:[.30,.03,.02]});
  const rd=(m,q,x)=>{const a=roll(q);return M.mul(m,tr(x*1.22,R-.24*sin(a)*(x>0?1:1),.24*cos(a)*(x>0?1:1)));};for(const x of[.675,-.675])c.solid(k.rod,rd(A,n,x),rd(Ap,n-.5,x));
  const l=KIT.lit(n),h=M.pt(A,[0,2.0,4.6]);c.lamp({p:h,col:[26*l,16*l,7*l],r:16});c.glow({p:M.pt(A,[0,2,3.8]),r:1.1,col:[.9*l,.55*l,.22*l]});for(const m of[A,B])for(const x of[1.7,-1.7])c.lamp({p:M.pt(m,[x,2.4,0]),col:[4*l,2.4*l,1*l],r:6});
  c.plume({p:q=>M.pt(place(q,0),[0,4.1,3.0]),dir:[0,1,0],v:4.2,tau:.5,r0:.16,r1:1.7,life:3.4,rate:7.5,rise:1.0,dens:.7,seed:71,on:q=>{const u=((q%8)+8)%8;return u<4?1:.12;}});}});
}
