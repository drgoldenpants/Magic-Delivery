// ---------- level 2, S5: what moves in the harbour: ropes, pennants, gulls, lamps going out, steam ----------
// All of it is made anew from the number of the picture, so any picture can be drawn alone.
const HALIVE={
 // mooring ropes: [ship, share of the length from the nose, angle on the skin (from below), place on the deck, spare length in m, picture at which it is let go]
 lines(){if(this.L)return this.L;const L=[],D=[215,290,370,370];HBPLAN.SHIPS.forEach((s,g)=>{const y=D[g],[x,,z]=s.nose,dk=HBPLAN.DECKS[g*2],dx=dk.a[0],side=x>dx?1:-1,e=dk.w/2-1.0,off=s.off?s.off[0]:1e9;
   const put=(q,a,to,slack,o=0)=>{const l=(q-.4)*s.L,r=s.R*HSHIP.prof(q),p=[r*sin(PI-a),r*cos(PI-a),l],m0=HBPLAN.ship(s,0),d=V.len(V.sub(M.pt(m0,p),to));L.push({g,s,p,to,l0:d+slack,off:off-o});};
   put(.045,.5,[dx+side*e,y+.9,z+3],.45,40);put(.05,-.6,[x-6,y+.2,z-3],.35,30);put(.05,.6,[x+7,y+.2,z-3],.5,34);const w=g===1?1.9:1;   // under the freighter she flies between the ship and the deck: there the ropes lead outwards
   put(.17,-side*.55*w,[dx+side*e,y+.9,z+27],.8,28);put(.17,-side*.4*w*1.2,[dx+side*e,y+.9,z+12],.6,20);
   put(.36,-side*.5*w,[dx+side*e,y+.9,z+51],1.0,14);put(.44,-side*.5*w,[dx+side*e,y+.9,z+88],1.5,8);put(.62,-side*.35*w*1.3,[dx+side*e,y+.9,z+99],1.8,4);put(.66,-side*.35*w*1.3,[dx+side*e,y+.9,z+126],2.6,0);});return this.L=L;},
 // a rope as points: long enough it hangs, drawn tight it is straight and trembles a little. Let go, its lower end swings under the ship
 line(q,n){const A=M.pt(HBPLAN.ship(q.s,n),q.p),x=n-q.off,t=n/30;let B=q.to,d=V.len(V.sub(B,A));if(x<=0){const sp=max(.015*d*.02,q.l0-d),sag=sqrt(.375*d*max(.02,sp)),P=HB.hang(A,B,min(sag,d*.4),18);const fl=.02*exp(-sp*3);return P.map((p,i)=>{const u=i/18;return[p[0]+fl*sin(PI*u*2)*sin(t*31+q.l0),p[1]+fl*sin(PI*u)*sin(t*23+q.l0),p[2]];});}
  const l=min(q.l0,30),k=1-exp(-x/70)*cos(x/26),a0=Math.atan2(Math.hypot(B[0]-A[0],B[2]-A[2]),A[1]-B[1]),h=V.norm([B[0]-A[0],0,B[2]-A[2]]),a=a0*(1-k)*.9;const P=[];for(let i=0;i<=18;i++){const u=i/18,b=a*(.55+.6*u)+.10*sin(x/19-u*2.6)*u*exp(-x/300),r=l*u;P.push([A[0]+h[0]*r*sin(b),A[1]-r*cos(b),A[2]+h[2]*r*sin(b)+.5*u*u]);}return P;},
 // pennants: swallow tail in the wind from the north
 flags(){if(this.F)return this.F;const F=[],D=[215,290,370,370];HBPLAN.SHIPS.forEach((s,g)=>{const[x,y,z]=s.nose;F.push({p:[x,y+5.6,z-5],l:6.5,h:1.5,c:g});});for(const[x,y,z,c]of[[688,228,-1853,2],[588,303,-2053,0],[432,383,-2252,3],[576,383,-2252,1],[682,228.6,-1592,0],[682,226.6,-1716,3],[582.4,302.6,-1856,2],[437,382.6,-2076,1],[571,382.6,-2076,0]])F.push({p:[x,y,z],l:4.2,h:1.0,c});return this.F=F;},
 flag(b,f,n){const t=n/30,w=u=>{const k=u*f.l;return[.42*u*sin(k*1.5-t*9+f.p[0])+.16*u*sin(k*3.1-t*14),-.9*u*u*f.h*.5+.16*u*sin(k*1.1-t*6+1),k*.97];};
  b.sheet((u,v)=>{const q=w(u),c=(v-.5)*f.h*(1-.45*u);let k=q[2];if(u>.72)k-=(u-.72)*f.l*1.2*(1-2*abs(v-.5));return[f.p[0]+q[0],f.p[1]-f.h*.5+q[1]+c,f.p[2]+k];},20,4,'flag'+f.c,1,f.l,f.h);},
 // gulls: place and beat of the wings. Each goes round its own long loop
 gulls:Array.from({length:26},(_,i)=>{const r=rng(900+i*7),c=[[640,238,-1640],[660,250,-1720],[600,318,-1930],[560,330,-1990],[510,425,-2130]][i%5];return{c:[c[0]+(r()*2-1)*38,c[1]+(r()*2-1)*16,c[2]+(r()*2-1)*60],a:18+r()*34,b:14+r()*26,h:3+r()*6,w:(.16+.12*r())*(r()<.5?-1:1),f:r()*TAU,s:.62+.3*r()};}),
 gull(b,g,n){const t=n/30,at=t=>{const a=g.f+g.w*t;return[g.c[0]+g.a*cos(a),g.c[1]+g.h*sin(a*2.3+g.f),g.c[2]+g.b*sin(a)];},p=at(t),d=V.norm(V.sub(at(t+.1),p)),x=V.norm(V.cross(d,[0,1,0])),bk=-.35*Math.sign(g.w),y0=V.cross(x,d),X=V.add(V.mul(x,cos(bk)),V.mul(y0,sin(bk))),Y=V.cross(X,d),s=g.s,gl=sstep(-.2,.5,sin(t*.7+g.f*3)),be=sin(t*17+g.f*9)*(.75*gl+.05)+.12,P=(a,u,c)=>V.add(V.mad(V.mad(p,X,a*s),Y,u*s),V.mul(d,c*s));
  b.tube([P(0,0,.34),P(0,.01,.24),P(0,0,.05),P(0,0,-.2),P(0,.01,-.42)],[.015*s,.05*s,.085*s,.06*s,.012*s],6,'gull');for(const q of[1,-1]){const e=[q*.42,sin(be)*.42,.06],f=[q*(.42+.62*cos(be*1.5-.25)),sin(be)*.42+.62*sin(be*1.5-.25),-.16];const N=V.mul(V.norm(V.cross(V.sub(P(...e),P(0,0,.1)),d)),q);
   const A=P(0,.03,.17),B=P(0,.03,-.13),E=P(...e),E2=P(e[0],e[1],e[2]-.24),T=P(...f);for(const k of[1,-1]){b.quad(A,E,E2,B,V.mul(N,k),'gull');b.quad(E,T,T,E2,V.mul(N,k),'gullw');}}
  b.quad(P(-.02,0,-.38),P(.02,0,-.38),P(.11,0,-.56),P(-.11,0,-.56),Y,'gull');},
 build(n){const b=new HB();for(const q of this.lines())b.tube(this.line(q,n),.075,6,'rope');for(const f of this.flags())this.flag(b,f,n);for(const g of this.gulls)this.gull(b,g,n);
  // hooks of the cranes with a load in slings, turning slowly; the ropes of the cranes stay as they are
  HBPLAN.hooks.forEach(([p,g],i)=>{const t=n/30,a=.35*sin(t*.23+i*2)+i,m=M.mul(M.tr(p[0],p[1],p[2]),M.mul(M.rz(.02*sin(t*1.1+i)),M.ry(a)));b.at(m,b=>{for(const u of[1,-1])for(const v of[1,-1])b.tube([[0,0,0],[u*.95,-1.7,v*.75]],.03,4,'rope');HPIER.crate(b,[0,-3.1,0],[1.0,.7,.8],0);if(i%2)HPIER.crate(b,[0,-1.7,0],[.6,.3,.5],.3);});});
  // gangways: from the tower to the door; those of the ships that cast off are drawn in before
  HBPLAN.gang.forEach(([a,c],g)=>{const s=HBPLAN.SHIPS[g],k=s.off?1-.93*sstep(s.off[0]-120,s.off[0]-25,n):1;if(k>.1)HPIER.gangway(b,a,V.mix(a,c,k));});return b;},
 // light of a lamp: 1 burning, 0 out; they go out one after the other while the sun comes up
 lit(i,n){const a=2735+((i*0.6180339887)%1)*330;return 1-sstep(a,a+9,n);},
 // steam: list of puffs [x,y,z, radius, thickness, seed]
 puffs(n){const o=[],t=n/30,src=(p,every,life,v,r0,r1,d,key)=>{const k0=Math.ceil((t-life)/every),k1=floor(t/every);for(let k=k0;k<=k1;k++){const a=t-k*every;if(a<0||a>=life)continue;const s=hash1(k*13.7+key*5.1),q=a/life,e=1-exp(-a*1.6);o.push([p[0]+v[0]*e*(.8+.4*s)+(s-.5)*r1*q,p[1]+v[1]*e+1.3*a*(.6+.5*hash1(k+key)),p[2]+v[2]*e+2.6*a*q,mix(r0,r1,Math.pow(q,.6)),d*sstep(0,.06,q)*Math.pow(1-q,1.4),k*7.31+key]);}};
  // cranes' chimneys
  HBPLAN.CH=HBPLAN.CH||[[688,215,-1645,-2.5],[688,215,-1772,2.2],[588,290,-1884,2.6],[430,370,-2150,-.9],[578,370,-2160,1.0]].map(([x,y,z,a])=>M.pt(M.mul(M.tr(x,y,z),M.ry(a)),[0,9.7,2.3]));HBPLAN.CH.forEach((p,i)=>src(p,.10,4.2,[0,3.4,0],.30,2.1,.8,i));
  HMACH.stacks().forEach((p,i)=>src(p,.13,4.6,[0,4.2,0],.42,2.5,.75,60+i));
  // engines: exhaust once they turn
  HBPLAN.SHIPS.forEach((s,g)=>{const m=HBPLAN.ship(s,n);s.eng.forEach(([z,sd],i)=>{const on=n-s.spin[0]-i*17;if(on<0)return;const r=s.R*HSHIP.prof(z/s.L+.4),a=PI-sd*.95,p=[(r+3.6)*sin(a),(r+3.6)*cos(a),z];for(const q of[1,-1])src(M.pt(m,V.add(p,[q*1.75,-.1,2.8])),.13,min(2.6,on/30),[q*1.2,-.6,9],.22,1.9,.55*(on<90?1.5:1),40+g*9+i*2+q);});});return o;}
};
