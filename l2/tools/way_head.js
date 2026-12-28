// ---------- level 2: the way. Made by l2/tools/way.py from l2/tools/way_keys.py: do not edit here ----------
// One line for all 5400 pictures, without a cut and without a jerk. n need not be whole. Metres, x east, y up, z south, water at y 0.
//  L2.way(n)  -> {eye:[x,y,z], rot: mat4 (the eye looks along -z of it, turn only), F, yaw, pitch, roll, v:[m/s]}    mkCam(w.rot,w.eye,w.F) makes the camera of level 1 from it
//  L2.her(n)  -> {p:[x,y,z] her seat on the broom, rot: mat4 (she flies along -z of it), m: both in one, lean, look:{yaw,pitch} (to the thing she passes, from her own nose), hands:null, v}
//  L2.herAt(n) -> only her place
//  L2.S       -> the pictures at which the eight stretches begin, and the end
(L2=>{const T0=/*T0*/,KN=/*KN*/;L2.N=5400;L2.S=/*S*/;
// numbers of the curves (quintic B-spline, a knot every KN pictures): /*NAMES*/   angles in radians, yaw 0 = north, + = to the right
const C=[/*TABLE*/];
const B=(u,d)=>{// weights of six neighbours, or of their first derivative
 if(!d){const a=u*u,b=a*u,c=b*u,e=c*u,w=1-u;return[w*w*w*w*w/120,(26-50*u+20*a+20*b-20*c+5*e)/120,(66-60*a+30*c-10*e)/120,(26+50*u+20*a-20*b-20*c+10*e)/120,(1+5*u+10*a+10*b+5*c-5*e)/120,e/120];}
 const w=1-u,a=u*u,b=a*u,c=b*u;return[-w*w*w*w/24,(-50+40*u+60*a-80*b+25*c)/120,(-120*u+120*b-50*c)/120,(50+40*u-60*a-80*b+50*c)/120,(5+20*u+30*a+20*b-25*c)/120,c/24];};
const at=(n,is,d)=>{const x=(n-T0)/KN,k=Math.floor(x),w=B(x-k,d);return is.map(i=>{let s=0;for(let j=0;j<6;j++)s+=w[j]*C[i][k-5+j];return d?s*30/KN:s;});};
const turn=(y,p,r)=>M.mul(M.ry(-y),M.mul(M.rx(p),M.rz(r))),IE=[0,1,2,3,4,5,9],IH=[0,1,2,3,6,7,8,10,11,12],end=n=>Math.max(-60,Math.min(5460,n));
L2.way=n=>{const q=at(end(n),IE),v=at(end(n),[0,1,2],1);return{eye:q.slice(0,3),rot:turn(q[3],q[4],q[5]),F:q[6],yaw:q[3],pitch:q[4],roll:q[5],v};};
const place=n=>{const q=at(end(n),IH),c=Math.cos(q[3]),s=Math.sin(q[3]);return{q,p:[q[0]+c*q[4]+s*q[6],q[1]+q[5],q[2]+s*q[4]-c*q[6]]};};
L2.herAt=n=>place(n).p;
L2.her=n=>{const{q,p}=place(n),a=place(n-.5).p,b=place(n+.5).p,v=[(b[0]-a[0])*30,(b[1]-a[1])*30,(b[2]-a[2])*30],rot=turn(q[7],q[8],q[9]),m=rot.slice();m[12]=p[0];m[13]=p[1];m[14]=p[2];
 const sp=Math.hypot(...v),lean=.10+.32*Math.min(1,sp/45);let ly=0,lp=0;
 if(L2.THINGS)for(const k in L2.THINGS){const t=L2.THINGS[k];if(!t.see)continue;const[a0,b0]=t.see,u=Math.min((n-a0+20)/40,(b0+20-n)/40);if(u<=0)continue;const w=u>=1?1:u*u*(3-2*u),d=M.dir(M.invRigid(rot),V.sub(L2.thing(k,n),p));
  ly+=w*Math.max(-1.1,Math.min(1.1,Math.atan2(d[0],-d[2])))*(d[2]<0?1:Math.max(0,1+d[2]/Math.hypot(d[0],d[2],1e-6)*1.4));lp+=w*Math.max(-.5,Math.min(.5,Math.atan2(d[1],Math.hypot(d[0],d[2]))));}
 return{p,rot,m,lean,look:{yaw:Math.max(-1.1,Math.min(1.1,ly)),pitch:Math.max(-.5,Math.min(.5,lp))},hands:null,v};};
})(typeof L2!=='undefined'?L2:(globalThis.L2={}));
