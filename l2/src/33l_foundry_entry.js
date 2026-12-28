// S3: the first metres of the hall behind the gate: head of the glowing river, fed by two cupola furnaces; tracks, trolleys, moulds, lamps
F3.entry=()=>{const m=FM,K=KIT,T=M.tr,R=rng(6021),b=new FB(),up={up:[0,1,0]},x0=F3.riv(14);
 // head of the river: basin of stone in an iron frame, with a low weir and its hand wheels
 b.box(FP(x0,.55,12.5),[3.5,.55,.5],m.stone);b.box(FP(x0,1.16,12.5),[3.7,.08,.62],m.plate);for(const e of[-1,1]){b.box(FP(x0+e*3.1,.6,14.2),[.45,.6,1.5],m.stone);b.box(FP(x0+e*3.1,1.25,14.2),[.55,.07,1.6],m.plate);b.box(FP(x0+e*2.5,1.4,12.5),[.16,.32,.3],m.coat);b.kit(K.wheelValve(.42),T(x0+e*2.5,1.75,-12.1));}
 for(let i=-6;i<=6;i++)b.lathe(FP(x0+i*.56,1.24,12.2),[0,1,0],[[.07,0],[.07,.05],[0,.08]],8,m.brass);b.bar(FP(x0-3.4,.5,11.96),FP(x0+3.4,.5,11.96),.2,.08,m.rust,up);
 // cupolas between the columns and the wall, each with a channel to the basin
 for(const e of[-1,1]){const cx=e*14.2,cs=17.4+(e>0?0:.0),c=FP(cx,0,cs),a=FP(cx-e*2.1,1.62,cs-.4),z=FP(x0+e*3.0,1.2,14.5);
  b.lathe(c,[0,1,0],[[2.5,0],[2.5,.5],[2.05,.7],[1.95,3.2],[2.1,3.6],[2.1,4.2],[1.75,5],[1.75,12.6],[2.1,12.9],[2.1,13.3],[1.2,14.6],[1.2,17.8],[1.5,18],[1.5,18.3]],32,[m.stone,m.stone,m.rust,m.rust,m.copper,m.copper,m.plate,m.plate,m.rust,m.rust,m.plate,m.plate,m.rust]);
  for(const y of[1.6,2.6,6.4,8.2,10,11.6])b.lathe(FP(cx,y,cs),[0,1,0],[[1.7,-.1],[y<3?2.16:1.9,-.1],[y<3?2.16:1.9,.1],[1.7,.1]],32,m.rust);
  for(let i=0;i<7;i++){const t=i/7*TAU+.3;b.lathe(FP(cx+cos(t)*2.0,2.1,cs+sin(t)*2.0),[cos(t),0,-sin(t)],[[0,.1],[.1,.1],[.2,.05],[.2,-.1]],12,[m.lamp,m.brass,m.brass]);}
  // platform with railing and ladder
  b.lathe(FP(cx,5.6,cs),[0,1,0],[[1.7,0],[3.1,0],[3.1,.1],[1.7,.1]],24,m.deck);{const P=[];for(let i=0;i<=16;i++){const t=i/16*TAU;P.push(FP(cx+cos(t)*3.05,5.7,cs+sin(t)*3.05));}b.fence(P,m.brass);}for(let i=0;i<4;i++){const t=i/4*TAU+.8;b.bar(FP(cx+cos(t)*1.9,3.9,cs+sin(t)*1.9),FP(cx+cos(t)*2.9,5.6,cs+sin(t)*2.9),.12,.12,m.plate);}
  for(const d of[-.25,.25])b.bar(FP(cx+d,.1,cs-2.75),FP(cx+d,6.6,cs-2.75),.06,.06,m.steel);for(let y=.4;y<6.5;y+=.34)b.bar(FP(cx-.25,y,cs-2.75),FP(cx+.25,y,cs-2.75),.04,.04,m.steel,up);
  // tap hole and channel
  b.box(FP(cx-e*2.08,1.75,cs-.4),[.1,.34,.32],m.hot,{q:.9});const d=V.norm(V.sub(z,a)),n=V.norm([d[2],0,-d[0]]),o=(p,w,h)=>[p[0]+n[0]*w,p[1]+h,p[2]+n[2]*w];
  b.bar(a,z,.62,.08,m.hot,{q:.66,up:[0,1,0]});for(const w of[-.45,.45])b.bar(o(a,w,.06),o(z,w,.06),.22,.4,m.stone,up);b.bar(o(a,0,-.26),o(z,0,-.26),1.2,.14,m.rust,up);for(let i=0;i<4;i++){const p=V.mix(a,z,.1+i*.27);b.bar([p[0]+n[0]*.4,0,p[2]+n[2]*.4],o(p,.4,-.3),.14,.14,m.plate);b.bar([p[0]-n[0]*.4,0,p[2]-n[2]*.4],o(p,-.4,-.3),.14,.14,m.plate);}
  b.kit(K.gauge(.34,.6+e),T(cx-e*.9,3.4,-cs+2.3));b.kit(K.pipe([[cx+e*2,3.9,-cs],[cx+e*5.2,3.9,-cs],[cx+e*5.2,.2,-cs]],.34,2,{bend:1}),M.id());F3.VENT.push([cx,18.4,cs,1248+e*40,96,.6]);}
 // two tracks from the gate, with trolleys of ingots, some of them still warm
 for(const x of[-9.6,9.6]){for(const e of[-.6,.6])b.bar(FP(x+e,.06,.4),FP(x+e,.06,22.6),.08,.12,m.steel,up);for(let s=.8;s<22.6;s+=.95)b.box(FP(x,.03,s),[1.0,.05,.15],m.rust,{skip:'y'});
  for(const[s,h]of x<0?[[4.2,.3],[7.2,.36],[10.2,.42]]:[[6.2,.27],[9.2,.4]]){b.box(FP(x,.66,s),[.85,.08,1.25],m.plate);for(const e of[-1,1])for(const d of[-.8,.8])b.lathe(FP(x+e*.6,.34,s+d),[1,0,0],[[0,-.06],[.3,-.06],[.3,.06],[0,.06]],16,m.steel);for(let i=0;i<5;i++)b.box(FP(x+(i%3-1)*.52+(i>2?.26:0),.92+(i>2?.36:0),s),[.2,.16,1.0],m.hot,{q:h+.08*(R()-.5)});b.bar(FP(x,.6,s-1.6),FP(x,.6,s+1.6),.1,.1,m.rust,up);}}
 // floor of iron plates in front of the basin with a worn path, drain gratings
 for(let i=-4;i<4;i++)for(let j=0;j<5;j++){if(R()<.12)continue;b.box(FP(i*1.62+.81,.012,1.6+j*2.02),[.78,.014,.98],R()<.25?m.rust:m.plate,{q:R()});}for(const x of[-7.3,7.3]){b.box(FP(x,.01,7),[.3,.012,5.6],m.glass);for(let s=1.6;s<12.5;s+=.3)b.bar(FP(x-.36,.05,s),FP(x+.36,.05,s),.1,.05,m.steel,up);}
 // rows of moulds, stacks of pigs, tubs, ladles put down to dry, lamps on posts
 for(const g of[-1,1]){for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=g*(12.2+j*1.35),s=2.2+i*2.5;b.box(FP(x,.38,s),[.5,.38,.9],m.rust,{q:R()});b.box(FP(x,.78,s),[.34,.012,.74],(i+j)%3?m.sand:m.hot,{q:.3+.1*R()});for(const d of[-.6,.6])b.box(FP(x,.4,s+d),[.55,.06,.07],m.plate);}
  for(let i=0;i<3;i++)for(let j=0;j<4;j++)for(let k=0;k<5;k++){const t=j&1;b.box(FP(g*21.5+(t?0:(k-2)*.42),.12+j*.24,4+i*3.4+(t?(k-2)*.42:0)),t?[1.05,.11,.17]:[.17,.11,1.05],m.rust,{q:R()});}
  for(const[x,s,r]of[[19.4,9.6,.8],[24.8,8,1.0]]){b.lathe(FP(g*x,0,s),[0,1,0],[[r*.8,0],[r,.12],[r*1.08,r*1.5],[r*1.16,r*1.52],[r*1.16,r*1.66],[r*.95,r*1.66],[r*.8,.3],[0,.3]],26,[m.rust,m.rust,m.plate,m.plate,m.plate,m.stone,m.stone]);b.lathe(FP(g*x,r*.9,s),[0,1,0],[[r*1.05,-.08],[r*1.16,-.08],[r*1.16,.08],[r*1.05,.08]],26,m.copper);for(const e of[-1,1])b.cyl(FP(g*x+e*r*1.02,r*.9,s),FP(g*x+e*r*1.45,r*.9,s),.12,12,m.steel);}
  for(const s of[1.8,8.6]){const x=g*11;b.lathe(FP(x,0,s),[0,1,0],[[.2,0],[.2,.25],[.07,.4],[.06,3.2],[.12,3.3]],12,m.coat);b.lathe(FP(x,3.35,s),[0,1,0],[[.12,0],[.2,.1],[.2,.42],[.1,.5]],14,m.lamp);b.lathe(FP(x,3.85,s),[0,1,0],[[.3,0],[.12,.2],[0,.3]],14,m.copper);}}
 // iron and tools scattered about
 for(let i=0;i<34;i++){const x=(R()-.5)*20,s=1+10*R(),a=R()*TAU,l=.4+.8*R();if(abs(abs(x)-9.6)<1.5)continue;b.bar(FP(x-cos(a)*l,.05,s-sin(a)*l),FP(x+cos(a)*l,.05,s+sin(a)*l),.07+.08*R(),.07,i%4?m.rust:m.steel,up);}
 return[{b,id:'entry'}];};
