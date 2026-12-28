// ---------- level 2: she herself. Girl, cat, broom, straw, dress, hair and bow are those of level 1's one flight, in every shader and every form; here is only how she sits, which cloth she wears at picture n and which light falls on her ----------
//   HER2.item(n, cam, pcam)       the rider item of level 1 for picture n (n need not be whole)
//   HER2.draw(n, {cam, pcam, L})  draws her into POST.fg (cleared first); cam, pcam: mkCam of this picture and of the one half a picture before; L: light in level 1's units (LIGHT0, 27_rider.js):
//                                 uSun, uSunC, uSky, uHor, uGnd, uL2, uL2C, uL3, uL3C, uEnvI, uPt/uPtC (three lamps: place and softness, colour)
//   HER2.light(n, at)             that light out of L2.light(n) and the lamps [{p, col, r}]
const HER2=(()=>{
 const N=5400,g5=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*t*(t*(t*6-15)+10);};
 // how she sits: low over the stick, shins hanging, so that the back of the skirt falls over them (LOWSHINS, 69h: the pose for an eye that is level behind her)
 const SIT={seat:[0,-.0275,.29],side:0,proll:0,lean:1.02,twist:0,hyaw:0,hpitch:.60,hroll:0,headS:.9736,neckY:-.055,shrug:.012,gripL:[0,-.01,-.2109],gripR:[0,-.01,-.2959],handL:null,handR:null,ankL:[-.0985,-.050,.400],ankR:[.0985,-.044,.428],kneeOut:-.085,toe:1.04,poleL:[-.75,.15,.29],poleR:[.75,.15,.29],packUp:0,packS:1,hang:[.50,.64]};
 const pose0=(n,m,cam)=>{const q=RIDEFEEL.at(n-HERWAY.OFF),P=HERLIFE.pose(n,RIDEFEEL.bend({...SIT},q,1),m);return RIDEFEEL.away(P,m,cam);};
 // her head never whips round: its angles are the mean over twelve pictures before and after (where a thing passes close by, or two limits of the neck take turns, it turned up to eight degrees in one picture)
 const HT=[-12,-9,-6,-3,0,3,6,9,12].map(k=>[k,Math.cos(k*PI/30)**2]),HW=HT.reduce((a,[,w])=>a+w,0);
 const pose=(n,m,cam)=>{const P=pose0(n,m,cam),o={hyaw:0,hpitch:0,hroll:0};for(const[k,w]of HT){const x=clamp(n+k,0,N),Q=k?pose0(x,place(x),L2.cam(x)):P;for(const a in o)o[a]+=(Q[a]||0)*w/HW;}return Object.assign(P,o);};
 const place=n=>{const h=L2.her(clamp(n,0,N)),m=h.rot.slice();m[12]=h.p[0];m[13]=h.p[1];m[14]=h.p[2];m[3]=m[7]=m[11]=0;m[15]=1;return m;};
 // ---- a long stretch without a seam out of a short one: two players, each goes on evenly through a piece of the film, and while the one goes back to a new beginning the other is heard alone. -> [[picture, share], [picture, share]]
 const hs=i=>{const q=Math.sin(i*127.1+17.3)*43758.5453;return q-Math.floor(q);};
 const two=(n,[a,b],len,s)=>{const o=[],h=len/2;for(let k=0;k<2;k++){const x=(n+1e4+k*h)/len,i=Math.floor(x),t=x-i,c=a+(b-a-len)*hs(i*2+k+s);o.push([c+t*len,Math.sin(PI*t)**2]);}return o;};
 // the cloth: worked out for level 2 with the cloth solver of the project (l2/tools/her_dump.cjs, then tools/rider/windsim.mjs, windcalm.mjs, windpack.py -> l2/assets/her_wind.bin.gz), a row for every picture.
 // Without that file the calmest wind of the film (V 1203 to 1290, over the hills). The hair is the film's of a quiet place
 const WIND=[1203,1290],HAIR=[2532,2806];
 const cloth=()=>{const W=DRESSWIND,far=W.far;W.film=k=>clamp(k+HERWAY.OFF,0,N-1);W.share=()=>1;if(ASSET['her_wind.bin']){W.file='her_wind.bin';W.S=undefined;DRESSTWO.on=false;/* level 1 has another cloth for two stretches of the film */return;}
  W.far=function(D,n,o){const q=two(n,WIND,78,3),b=W.b2&&W.b2.length===o.length?W.b2:W.b2=new Float32Array(o.length);far.call(this,D,q[0][0],o);far.call(this,D,q[1][0],b);for(let i=0;i<o.length;i++)o[i]=o[i]*q[0][1]+b[i]*q[1][1];return o;};};
 let ready=0;const init=()=>{if(ready)return;ready=1;HERWAY.on();cloth();};
 const item=(n,cam,pcam)=>{init();HERWAY.set(n);const m=place(n),pm=place(n-.5),h=two(n,HAIR,200,7),q={k:'L2',K:null,tl:1,broom:[0,0]};
  return{kind:'rider2',f:h[0][0],f0:h[0][0]-.5,t:n/FPS,cam,pcam,cw:cam.w,P:pose(n,m,cam),P0:pose(n-.5,pm,pcam),m,pm,look:{gaze:[0,-.02],lid:.10},broom:broomShape(q,{}),u:{},q,feel:1,eyeb:1,mix:{b:h[1][0],t:h[1][1]},n};};
 // ---- the light of the place on her. What cloth, hair and skin mirror is a small soft sky of the same colours, with the glow of the sun in it
 let PN=null;const pano=o=>{const w=32,h=16,d=new Float32Array(w*h*4),s=o.uSun;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const el=((j+.5)/h-.5)*PI,az=((i+.5)/w*2-1)*PI,v=[sin(az)*cos(el),sin(el),-cos(az)*cos(el)],c=skyRad(o,v),g=.35*Math.pow(max(0,V.dot(v,s)),12);for(let k=0;k<3;k++)d[(j*w+i)*4+k]=c[k]+g*o.uSunC[k];d[(j*w+i)*4+3]=1;}
  PN||=tex2D(w,h,gl.RGBA16F,{mips:true});gl.bindTexture(gl.TEXTURE_2D,PN);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,w,h,gl.RGBA,gl.FLOAT,d);gl.generateMipmap(gl.TEXTURE_2D);return{uPano:PN,uPanoR:[PI,-PI/2,PI/2]};};
 const light=(n,lamps=[])=>{const l=L2.light(n),o={...LIGHT0,uSun:V.norm(l.sun),uSunC:l.sunC,uSky:l.sky,uHor:l.hor,uGnd:l.gnd,uEnvI:l.env??.5},P=new Array(12).fill(0),C=new Array(9).fill(0);
  lamps.slice(0,3).forEach((a,i)=>{const w=a.r??.6;P.splice(4*i,4,a.p[0],a.p[1],a.p[2],w*w);C.splice(3*i,3,...a.col);});return{...o,uPt:P,uPtC:C};};
 const draw=(n,{cam,pcam,L,lamps})=>{init();const keep=[JOURNEY,JX,SWING,CAMX,CAMO,JNOW,CATNOW,NORIDER];JX=SWING=CAMX=CAMO=null;NORIDER=0;JOURNEY=1;try{const it=item(n,cam,pcam),l={...(L||light(n,lamps))},P=POST;if(!l.uPano)Object.assign(l,pano(l));l.uSM=renderShadow([it],M.pt(it.m,[0,.25,.25]),1.25,l);
  P.fg.bind([0,0,0,0]);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.depthFunc(gl.LESS);gl.disable(gl.BLEND);drawObjects([it],cam,pcam,l,n/FPS);AIR=null;return it;}finally{[JOURNEY,JX,SWING,CAMX,CAMO,JNOW,CATNOW,NORIDER]=keep;}};
 return{N,SIT,item,draw,light,place,pose,two,init,g5};})();
