// ---------- level 2, the air: how it is tied into the core (l2/src/20_world.js calls L2.AIR). The hour, the light, the sky, the fog, the steam ----------
{const A=L2AIR;
 // ---- the hour ---- [picture, hour]: true sunrise at 2150 (first level rays into the engine hall), at 2720 the sun stands just above the sea of mist before her, twelve o'clock at 4960 and then nearly still. A curve without a kink that never runs backwards
 L2.CLOCK=[[-60,4.62],[0,4.667],[600,5.0],[1250,5.42],[1950,5.90],[2150,6.03],[2720,6.42],[3100,6.88],[3450,7.40],[3800,8.0],[4150,8.88],[4475,10.25],[4800,11.72],[4960,12],[5400,12.004],[5460,12.005]];
 {const K=L2.CLOCK,m=K.length,s=[],d=[];for(let i=0;i<m-1;i++)s.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));d[0]=s[0];d[m-1]=s[m-2];for(let i=1;i<m-1;i++){const a=K[i][0]-K[i-1][0],b=K[i+1][0]-K[i][0],p=2*b+a,q=b+2*a;d[i]=(p+q)/(p/s[i-1]+q/s[i]);}
  L2.clock=n=>{n=clamp(n,K[0][0],K[m-1][0]);let i=0;while(i<m-2&&K[i+1][0]<n)i++;const h=K[i+1][0]-K[i][0],t=(n-K[i][0])/h,a=t*t,b=a*t;return(2*b-3*a+1)*K[i][1]+(b-2*a+t)*h*d[i]+(3*a-2*b)*K[i+1][1]+(b-a)*h*d[i+1];};}
 L2.sunAt=h=>A.day(h).sun;
 L2.light=n=>{const h=L2.clock(n);return{hour:h,...A.light(h),exp:L2.eye(n)};};
 // ---- GLSL for everybody ---- l2sky(d): colour of the sky. l2fog(c,p): the colour c at the place p with all the air before it (haze, street fog, sea of mist). While the solid things are drawn it does nothing (uAirOn 0): over them the air is laid afterwards in one go
 L2.SKY=`vec3 l2sky(vec3 d){vec3 c=airClear(d)+airGlow(d);return mix(c,uGnd*1.1,smoothstep(0.,.22,-d.y));}`;
 L2.FOG=G_AIRSKY+`uniform float uAirOn,uHazeH;uniform vec3 uMistC;uniform vec4 uMistK;
float airIn(vec3 a,vec3 b){float s=0.;for(int i=0;i<uRn;i++)s=max(s,l2in(i,a)*l2in(i,b));return s;}
vec3 l2fog(vec3 c,vec3 p){if(uAirOn<.5)return c;vec3 v=p-uEye;float l=length(v),y0=max(uEye.y,0.),y1=max(p.y,0.),dy=y1-y0,o=1.-airIn(p,uEye);v/=max(l,1e-3);bool f=abs(dy)<.5;
 float m=f?exp(-y0/uHazeH):uHazeH*(exp(-y0/uHazeH)-exp(-y1/uHazeH))/dy,s=f?exp(-y0/uMistK.y):uMistK.y*(exp(-y0/uMistK.y)-exp(-y1/uMistK.y))/dy,a=max(y0,y1),b=min(y0,y1),u=b>=uMistK.w?0.:a<=uMistK.w?l:l*(uMistK.w-b)/max(a-b,.01);
 vec3 h=vec3(v.x,max(v.y,.03),v.z);c=mix(airClear(normalize(h))+airGlow(normalize(h))*.7,c,exp(-uFog*m*l*o));return mix(uMistC,c,exp(-(uMistK.x*s*l+uMistK.z*u)*o));}`;
 A.mistC=q=>[0,1,2].map(i=>q.keyC[i]*.015+q.sky[i]*.075+q.hor[i]*.085+q.gnd[i]*.08);
 L2.uniforms=n=>{const q=A.day(L2.clock(n));return{...A.uSky(q),uHazeH:A.HAZEH,uMistC:A.mistC(q),uMistK:[q.low.k,q.low.top,q.mist.k,q.mist.top],uAirOn:0};};
 // ---- the halls of the core are the rooms of the air: the nearest four
 const rooms=cam=>{A.rooms=L2.rooms.map(r=>({c:V.mul(V.add(r.a,r.b),.5),h:V.mul(V.sub(r.b,r.a),.5),ry:r.yaw||0})).sort((a,b)=>V.len(V.sub(a.c,cam.pos))-V.len(V.sub(b.c,cam.pos))).slice(0,4);};
 const back=T=>{gl.bindFramebuffer(gl.FRAMEBUFFER,T.mfb||T.fb);gl.viewport(0,0,W,H);gl.drawBuffers(T.at);};
 // ---- c.steam(o) of the core: {p, r, dens, col, seed 0..1, age in seconds, fray 0..1}. Turned into a puff of 13_air_steam.js
 A.fromCore=q=>{const s=q.seed||0,g=(s*7.13)%1<.5?-1:1;return{...q,dens:q.dens??.5,seed:s*9973,age:q.fray??.35,roll:(q.age||0)*.05,rot:q.rot??s*39.7+(q.age||0)*.16*g};};
 L2.AIR={steamIn:A.fromCore,plume:A.plume,
  sky(n,cam,pc,T){back(T);A.sky(n,L2.clock(n),cam,pc);gl.depthFunc(gl.LEQUAL);},
  air(n,cam,pc,T,lamps){rooms(cam);back(T);A.air(n,L2.clock(n),cam,pc,T,{lamps});back(T);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);},
  steam(n,cam,pc,T,lamps,list,U){back(T);
   // in a hall the sky gives less, the hall something of its own
   for(const e of list){const r=L2.roomAt(e.p,n);if(r.sky<1||r.amb[0]+r.amb[1]+r.amb[2]>0){e.amb=(e.amb??1)*r.sky;const c=e.col||[1,1,1];e.hot=V.add(e.hot||[0,0,0],r.amb.map((v,i)=>v*c[i]*.55));}}
   A.steam(n,L2.clock(n),cam,pc,T,list,{lamps,U});back(T);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(false);}};
}
