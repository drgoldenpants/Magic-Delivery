// ---------- level 2, S5: the ground plan of the sky harbour, and what is where at picture n ----------
// x east, y up, z south. The wind comes from the north: every moored ship lies with its nose to the north, at the head of a mast.
const HBPLAN={
 // the whole harbour is one block: its own point P lies at O in the world, turned by yaw (degrees, + = to the left, against the clock seen from above)
 P:[649,182,-1480],O:[402,164,-1519],yaw:8,get B(){return this.B_||(this.B_=M.mul(M.tr(...this.O),M.mul(M.ry(rad(this.yaw)),M.tr(-this.P[0],-this.P[1],-this.P[2]))));},
 w(p){return M.pt(this.B,p);},
 MIST:120,
 // nose: where the spindle sits in the cup of the mast. off: [first picture of casting off, metres up, metres back, metres aside]
 SHIPS:[
  {id:'striped',L:180,R:20,nose:[705,262,-1802],k:32,ring:5.6,stripe:2,A:[.86,.78,.62],B:[.62,.115,.085],band:[.70,.50,.18],thru:.54,soot:.10,car:46,carz:-6,eng:[[-34,1],[-34,-1],[30,1],[30,-1]],seed:1.3,spin:[2860,60]},
  {id:'freighter',L:150,R:17,nose:[633,306,-1997],k:28,ring:5.2,stripe:0,A:[.30,.34,.38],B:[.3,.3,.3],band:[.62,.40,.15],thru:.40,soot:.30,car:30,carz:-10,eng:[[-26,1],[-26,-1],[24,1],[24,-1]],seed:4.1,spin:[3040,80]},
  {id:'west',L:128,R:14.5,nose:[608,343,-2212],k:26,ring:5,stripe:0,A:[.78,.58,.34],B:[.3,.3,.3],band:[.40,.10,.08],thru:.6,soot:.12,car:26,carz:-6,eng:[[-20,1],[-20,-1],[18,1],[18,-1]],seed:7.7,spin:[3130,70],off:[3232,13,10,-7]},
  {id:'east',L:136,R:15,nose:[703,345,-2206],k:26,ring:5,stripe:13,A:[.34,.46,.44],B:[.80,.74,.60],band:[.66,.46,.18],thru:.55,soot:.12,car:28,carz:-6,eng:[[-22,1],[-22,-1],[20,1],[20,-1]],seed:9.2,spin:[3240,70],off:[3360,17,10,9]}],
 // ships far away: [x,y,z (middle), length, kind of skin, heading of the nose (degrees from north), moored]
 FAR:[[905,300,-2050,150,0,0,1],[985,300,-2215,140,2,0,1],[1130,270,-1890,160,1,0,1],[1330,330,-2330,150,3,0,1],[790,360,-2420,150,2,0,1],[640,410,-2640,150,0,0,1],[440,320,-2790,140,1,0,1],[360,300,-2110,150,3,0,1],[300,285,-1620,150,0,0,1],[400,275,-1790,140,2,0,1],
  [1500,520,-2700,130,1,-60,0],[1180,470,-2900,120,2,40,0],[760,620,-3300,130,0,80,0],[60,560,-2900,120,3,-100,0],[1750,400,-2100,130,0,-80,0]],
 // decks: [from, to, width, options]; towers under them: how many
 DECKS:[
  {a:[688,215,-1588],b:[688,215,-1862],w:15,t:6,o:{track:1,gaps:[[1,.745,.80],[-1,.40,.43]]}},{a:[695.5,215,-1808],b:[722,215,-1808],w:12,t:1,o:{gaps:[]}},
  {a:[616,251,-1847],b:[616,251,-2059],w:14,t:5,o:{track:1,gaps:[[1,.685,.755]]}},{a:[623,251,-2003],b:[646,251,-2003],w:11,t:1,o:{}},
  {a:[585,298,-2070],b:[585,298,-2260],w:13,t:4,o:{gaps:[[1,.72,.80]]}},{a:[591.5,298,-2217],b:[619,298,-2217],w:11,t:1,o:{}},{a:[729,298,-2070],b:[729,298,-2260],w:13,t:4,o:{gaps:[[-1,.69,.77]]}},{a:[722.5,298,-2211],b:[693,298,-2211],w:11,t:1,o:{}}],
 r:rng(3517),
 // night: seen from the town. The towers are left out and only noted ([x, z, top, width below, width above]): soft shapes stand for them (35h)
 build(night=0){this.r=rng(3517);if(night)this.TOW=[];const tower=(b,x,z,y0,y1,w,o={})=>night?this.TOW.push([x,z,y1,w*(o.k||1.55),w]):HPIER.tower(b,x,z,y0,y1,w,o);const T=[],add=(near,f)=>{const b=new HB();f(b);T.push({near,b});};this.lamps=[];this.sig=[];this.ropes=[];this.hooks=[];
  for(const[g,L]of[[0,[0,1]],[1,[2,3]],[2,[4,5]],[3,[6,7]]])add(g,b=>{for(const i of L){const d=this.DECKS[i],l=V.len(V.sub(d.b,d.a)),n=d.t;HPIER.deck(b,d.a,d.b,d.w,{arch:n>1?2.4:.6,...d.o});
    for(let k=0;k<n;k++){const t=n>1?mix(.045,.955,k/(n-1)):.62,p=V.mix(d.a,d.b,t);tower(b,p[0],p[2],70,p[1]-.6,n>1?d.w*.78:d.w*.72,{k:n>1?1.75:1.35,...(i>1?{bay:23,c:1.05,d:.85}:{})});}
    // knees between the towers: long braces, a gallery of pipes below
    if(n>1&&!night)for(let k=0;k<n-1;k++){const p=V.mix(d.a,d.b,mix(.045,.955,k/(n-1))),q=V.mix(d.a,d.b,mix(.045,.955,(k+1)/(n-1)));for(const s of[1,-1]){const x=s*d.w*.36;b.truss([p[0]+x,p[1]-13,p[2]],[q[0]+x,q[1]-13,q[2]],1.1,1.6,3.4,'iron',{c:.22,d:.12,plates:false});for(const[e,o,t]of[[p,q,.32],[q,p,.32]]){const T=V.add(V.mix(e,o,t),[s*d.w*.40,0,0]),u=abs(2*(T[2]-d.a[2])/(d.b[2]-d.a[2])-1),y=-(1.1+(d.o.arch??2.4)*Math.pow(u,2.4))-.35;T[1]+=y;b.beam([e[0]+x,e[1]-12,e[2]],T,.4,.6,'iron');b.box([T[0],T[1]+.1,T[2]],[.34,.10,1.1],'iron');b.box([T[0]+s*.16,T[1]+.55,T[2]],[.05,.55,.75],'plate');for(let i=0;i<5;i++)b.box([T[0]+s*.23,T[1]+.25+.6*(i%2),T[2]-.5+.25*i],[.05,.06,.06],'brass');}}}
    if(n>1){const m=Math.round(l/24);for(let k=0;k<=m;k++){const p=V.mix(d.a,d.b,(k+.5)/(m+1));this.lamps.push(...HPIER.lamp(b,V.add(p,[-(d.w/2-1.0),0,0]),6.4,k%2?1:2));}
     for(let k=0;k<m;k++)for(const s of[1,-1])HPIER.bollard(b,V.add(V.mix(d.a,d.b,(k+1)/(m+1)),[s*(d.w/2-1.0),0,3]));}}
   this.dress(b,g);});
  // far berths: a tower, a small deck and a mast for every moored ship
  add(9,b=>{for(const[x,y,z,l,k,h,m]of this.FAR){if(!m)continue;const Z=z-.4*l-9,q=y-44;tower(b,x,Z,70,q,13,{k:1.7,bay:28,c:1.7,d:1.2,far:1});b.box([x,q,Z],[9,.35,9],'planks');HPIER.mast(b,[x,q,Z],44,[0,0,1]);
    HPIER.deck(b,[x-14,q-3,Z],[x-14,q-3,Z+130],11,{arch:2,rail:false});for(const e of[14,70,122])tower(b,x-14,Z+e,70,q-3.6,8.5,{k:1.7,bay:28,c:1.6,d:1.2,far:1});}});
  this.parts=T;return T;},
 // stacks of goods round p, inside half widths w,l
 goods(b,p,w,l,n){const r=this.r;for(let i=0;i<n;i++){const x=(r()*2-1)*w,z=(r()*2-1)*l,k=r();if(k<.62){const s=[.5+.55*r(),.42+.45*r(),.5+.8*r()],y=r()*.5-.25;HPIER.crate(b,V.add(p,[x,0,z]),s,y);if(r()<.45)HPIER.crate(b,V.add(p,[x+.1,2*s[1]+.02,z-.1]),[s[0]*.75,s[1]*.7,s[2]*.7],y+r()-.5);}else if(k<.9)for(let j=0;j<3;j++)HPIER.barrel(b,V.add(p,[x+(j%2)*.95,0,z+(j>>1)*.95]));else HPIER.winch(b,V.add(p,[x,0,z]),r()*3);}},
 dress(b,g){const S=this.SHIPS[g],[x,y,z]=S.nose;const D={0:215,1:251,2:298,3:298}[g],sd=g===3?1:-1,dx=this.DECKS[g*2].a[0];HPIER.mast(b,[x,D,z-5],y-D,[0,0,1]);
  // tower with a stair and a gangway to the door of the car
  const cz=z+4+.4*S.L+S.carz,cy=y-S.R*1.0-1.6-3.6,gx=dx+(x-dx)*.12;b.truss([gx,D,cz],[gx,cy-.1,cz],3.4,3.4,3.0,'iron',{c:.2,d:.1});b.box([gx,cy-.05,cz],[2.3,.08,2.3],'planks');b.rail([[gx+sd*2.2,cy,cz-2.2],[gx+sd*2.2,cy,cz+2.2]]);b.rail([[gx-2.2,cy,cz+2.2],[gx+2.2,cy,cz+2.2]]);
  for(let k=0,h=D;h<cy-.5;k++,h+=3){const q=k%2?1:-1;b.beam([gx+q*1.3,h,cz-1.2],[gx-q*1.3,min(h+3,cy),cz-1.2],.9,.16,'iron');}
  this.gang=(this.gang||[]);this.gang[g]=[[gx+(x>gx?2.3:-2.3),cy,cz],[x-(x>gx?2.7:-2.7),cy,cz]];
  if(g===0){HPIER.house(b,[688,215,-1853]);this.hooks.push([HPIER.crane(b,[688,215,-1645],-2.5,{boom:19,el:50,drop:10}),0],[HPIER.crane(b,[688,215,-1772],2.2,{boom:16,el:56,drop:8}),0]);
   this.goods(b,[691.5,215,-1612],2.6,12,17);this.goods(b,[691.5,215,-1690],2.4,14,20);this.goods(b,[684.5,215,-1735],2.0,9,10);this.goods(b,[690,215,-1812],3,8,9);this.sig.push(...HPIER.signal(b,[682,215,-1592],12),...HPIER.signal(b,[682,215,-1716],10));}
  if(g===1){HPIER.house(b,[616,251,-2050],3.2);this.hooks.push([HPIER.crane(b,[616,251,-1881],2.6,{boom:17,el:44,drop:8}),1]);this.goods(b,[613,251,-1907],2.2,12,14);this.goods(b,[619,251,-1962],2.2,16,16);this.sig.push(...HPIER.signal(b,[610.4,251,-1853],11));}
  if(g===2){this.goods(b,[583,298,-2110],3,16,14);HPIER.house(b,[585,298,-2252],3);this.sig.push(...HPIER.signal(b,[590,298,-2076],11));this.hooks.push([HPIER.crane(b,[583,298,-2150],-.9,{boom:15,el:52,drop:8}),2]);}
  if(g===3){this.goods(b,[732,298,-2100],3,14,14);HPIER.house(b,[729,298,-2252],3);this.sig.push(...HPIER.signal(b,[724,298,-2076],11));this.hooks.push([HPIER.crane(b,[731,298,-2160],1.0,{boom:15,el:52,drop:8}),2]);}
 },
 // ---- what moves. Place of a ship at picture n: it rides on the wind a little round its mast; when it casts off it lifts, drifts back and then turns away
 ship(s,n){const t=n/30,g=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*x*(x*(6*x-15)+10);},w=.0040*sin(t*.31+s.seed)+.0022*sin(t*.73+2*s.seed),p=.0022*sin(t*.42+s.seed*3),z0=.4*s.L+4;let m=M.mul(M.tr(...s.nose),M.mul(M.ry(w),M.mul(M.rx(p),M.tr(0,0,z0))));
  if(s.off){const[a,up,back,side]=s.off,x=n-a;if(x>0){const u=g(0,320,x),v=min(1.5,x/320);q=max(0,x-160)/30,e=q*q/(q+14);m=M.mul(M.tr(side*u*v,up*u*v*1.2+.9*e,back*u+1.6*e),M.mul(m,M.mul(M.ry(-.10*Math.sign(side)*g(60,420,x)),M.rx(.035*g(20,280,x)))));}}return m;},
 // helm: how far rudder j stands out (radians). Those on the back and the belly steer to the sides, the other two up and down; while she casts off they are laid over, slowly
 helm(s,n,j){const t=n/30,w=.035*sin(t*.55+s.seed+j*1.9);if(!s.off)return w;const x=n-s.off[0],g=sstep(-70,40,x)*(1-.6*sstep(200,380,x));return w+g*(j%2?.20:.24*Math.sign(s.off[3])*(j?-1:1));},
 // turns of a propeller up to picture n: at rest, then a slow start, then even. at most a third of a turn between two pictures of a two-winged one would look still; blades smear by the blur
 turns(s,n,i){const[a,l]=s.spin,x=n-a-i*17,v=.155;if(x<=0)return .13*i;return .13*i+(x<l?v*x*x*x/(3*l*l):v*(x-l*2/3));}
};
