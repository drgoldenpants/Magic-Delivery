// ---------- S6, the high air (pictures 3450-4150): who is where when ----------
L2.STAND.push([3380,4190]);
const L2HIGH=(()=>{const T0=3488;
 // the air she flies through: a frame that glides along with her, level and without her banking. x right, y up, z back
 const fr=n=>{let d=[0,0,0];for(const k of[-40,-20,0,20,40]){const a=L2.her(n+k-6).p,b=L2.her(n+k+6).p;d=V.add(d,V.sub(b,a));}d[1]*=.6;d=V.norm(d);const z=V.mul(d,-1),x=V.norm(V.cross([0,1,0],z)),y=V.cross(z,x);return M.basis(x,y,z,L2.her(n).p);};
 // the whale: where its middle is in that frame [picture, right, up, back], how it is turned against it [yaw left, nose up, roll] in degrees
 const WK=[[3400,58,-62,30,10,20,0],[3560,46,-44,-30,14,20,0],[3640,34,-14,-46,16,13,-4],[3700,25,1,-40,9,4,-5],[3780,18.5,2.5,-14,2,0,-3],[3840,20,-2,8,-6,-7,3],[3900,30,-26,14,-14,-22,8],[3990,60,-90,-10,-20,-14,6],[4070,95,-70,-60,-10,4,0],[4200,150,-80,-90,-6,2,0]];
 const whale=n=>{let s=[0,0,0,0,0,0],w=0;for(let k=-3;k<=3;k++){const g=1+cos(PI*k/4),q=spline(WK,n+k*7);s=s.map((v,i)=>v+q[i]*g);w+=g;}s=s.map(v=>v/w);const m=M.mul(fr(n),M.mul(M.tr(s[0],s[1],s[2]),M.mul(M.ry(rad(s[3])),M.mul(M.rx(rad(s[4])),M.rz(rad(s[5]))))));
  return{m,P:WHALE.pose((n-T0)/FPS,{dive:.0,turn:0})};};
 return{T0,fr,whale};})();
L2.add({id:'high_whale',from:3480,to:4190,init(){WHALESKIN.init();return{};},frame(n,c){const a=L2HIGH.whale(n),b=L2HIGH.whale(n-.5);
 c.own({p:M.pt(a.m,[0,0,0]),r:36,draw(pass,U,vp){WHALESKIN.pass(pass,U,vp,a,b);}});}});
