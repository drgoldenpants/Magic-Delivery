// ---------- level 2, S8: weather buoys. Small brass balloons on long ropes, with cups that turn in the wind; she flies close by them on the way to the clock ----------
{const T=KIT.M,K=KIT,tr=M.tr,put=(g,x,y,z)=>K.at(g,tr(x,y,z));
// [picture in which she is beside it, metres to the right of her, metres above her, size]
const AT=[[4575,5.6,.6,1],[4668,-5.2,-.8,.85],[4748,5.4,1.2,1.05],[4806,-6.0,-.2,.9],[4872,-6.6,1.6,1]];
const place=([n,s,h])=>{const p=L2.her(n).p,f=V.norm(V.sub(L2.her(n+10).p,L2.her(n-10).p)),r=V.norm(V.cross(f,[0,1,0]));return[p[0]+r[0]*s,p[1]+h,p[2]+r[2]*s];};
L2.S8BUOYS=()=>AT.map(place);
const bag=e=>{const g=new K.Geo(),R=1.55,P=[];for(let i=0;i<=22;i++){const a=i/22*PI;P.push([max(.001,R*sin(a)*(a<PI/2?1:1+.0)),-R*1.12*cos(a)-(a<1.1?.25*(1.1-a):0)]);}for(let i=e;i<12;i+=2)g.add(K.lathe(P,{m:T.linen,seg:5,hard:180,from:i/12*TAU,to:(i+1)/12*TAU}));return g;};
const metal=()=>{const g=new K.Geo(),R=1.55;for(let i=0;i<12;i++){const a=i/12*TAU,P=[];for(let j=1;j<16;j++){const b=j/16*PI;P.push([R*1.012*sin(b)*cos(a),-R*1.12*cos(b)-(b<1.1?.25*(1.1-b):0),R*1.012*sin(b)*sin(a)]);}g.add(K.tube(P,.018,{m:T.gold,seg:6}));}
 g.add(K.lathe([[1.58,-.10],[1.66,-.08],[1.66,.08],[1.58,.10]],{m:T.brass,seg:56}));g.add(put(K.lathe([[.34,0],[.3,.12],[.1,.2],[.05,.5]],{m:T.gold,seg:20}),0,1.7,0));
 // basket with its instruments
 for(let i=0;i<6;i++){const a=i/6*TAU;g.add(K.tube([[1.45*cos(a),-.55,1.45*sin(a)],[.5*cos(a),-2.7,.5*sin(a)]],.014,{m:T.rope,seg:5}));}g.add(put(K.lathe([[0,0],[.46,0],[.52,.1],[.5,.55],[.56,.6],[.56,.68],[.44,.68]],{m:T.copper,seg:24,pl:[.35,.3]}),0,-3.3,0));g.add(K.at(K.gauge(.22,.7),tr(0,-3.0,.55)));g.add(K.at(K.gauge(.22,1.9),M.mul(M.ry(PI*.9),tr(0,-3.0,.55))));g.add(put(K.lathe([[.2,0],[.2,.05],[.05,.12],[.05,.25]],{m:T.brass,seg:14}),0,-3.52,0));
 for(const s of[-1,1]){g.add(K.bar([s*.5,-2.75,0],[s*1.15,-2.75,0],.05,.05,{m:T.brass}));g.add(put(K.lathe([[.1,-.3],[.16,-.24],[.16,.02],[.2,.05],[.04,.2]],{m:T.brass,seg:12}),s*1.15,-2.85,0));}
 return g;};
const cups=()=>{const g=new K.Geo();for(let i=0;i<4;i++){const m=M.ry(i*PI/2);g.add(K.bar([0,0,0],[.62,0,0],.025,.025,{m:T.steel}),m);g.add(K.at(K.lathe([[0,0],[.12,.04],[.17,.15],[.155,.15],[.10,.06],[0,.03]],{m:T.copper,seg:14}),M.mul(M.mul(m,tr(.66,0,0)),M.mul(M.rx(PI/2),tr(0,-.08,0)))));}return g;};
L2.add({id:'S8 buoys',from:3700,to:5400,init(){const mk=g=>L2.mesh(g);return{bag:[0,1].map(e=>mk(bag(e))),metal:mk(metal()),cups:mk(cups()),gear:mk(K.gear(44,.082,.09,0,'web',{m:T.copper,rim:.12})),rope:mk(K.tube([[0,0,0],[0,-1,0]],.035,{m:T.rope,seg:6})),P:AT.map(place)};},
 frame(n,c){const k=c.kit,TI=[[.62,.10,.07],[.05,.24,.30],[.60,.36,.08]];k.P.forEach((p,i)=>{const s=AT[i][3],at=m=>{const t=m/30;return[p[0]+.35*sin(t*.5+i*2),p[1]+.25*sin(t*.8+i),p[2]+.35*cos(t*.43+i*3)];},Q=m=>{const t=m/30;return M.mul(M.mul(M.tr(...at(m)),M.mul(M.ry(i*1.3+.25*sin(t*.3+i)),M.mul(M.rx(.05*sin(t*.7+i)),M.rz(.05*cos(t*.6+i*2))))),M.sc(s,s,s));},a=Q(n),b=Q(n-.5);
  c.solid(k.bag[0],a,b,{tint:[.72,.68,.58]});c.solid(k.bag[1],a,b,{tint:TI[i%3]});c.solid(k.metal,a,b);const w=m=>M.mul(tr(0,2.25,0),M.ry(m*.21+i));c.solid(k.cups,M.mul(a,w(n)),M.mul(b,w(n-.5)));const g=m=>M.mul(tr(0,-.42,0),M.mul(M.rx(PI/2),M.rz(m*TAU/16/44)));c.solid(k.gear,M.mul(a,g(n)),M.mul(b,g(n-.5)));
  const h=at(n),y=h[1]-3.5*s;c.solid(k.rope,M.mul(M.tr(h[0],y,h[2]),M.sc(1,y,1)));});}});
}
