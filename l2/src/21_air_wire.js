// ---------- level 2, the air: how it is tied into the core. The core (20_world.js) calls L2AIR.light, sky, air and steam; here: the air as GLSL for everybody, the halls, and what a puff of c.steam means ----------
{const A=L2AIR;
 // l2fog(c,p): the colour c at the place p with all the air before it (haze, street fog, sea of mist). For what is drawn after the solid things, and for the mirrored picture; over the solid things the air is laid afterwards in one go
 L2.FOG=G_AIRSKY+`uniform float uHazeH;uniform vec3 uMistC;uniform vec4 uMistK;
uniform sampler2D uCld;
// what the single clouds leave of a thing d metres away that is drawn after the air: 1 = all of it
float l2cloud(float d){vec4 c=texture(uCld,gl_FragCoord.xy*.5/vec2(textureSize(uCld,0)));return 1.-c.x*smoothstep(c.y*.94,c.y*1.05,d);}
float airIn(vec3 a,vec3 b){float s=0.;for(int i=0;i<uRn;i++)s=max(s,l2in(i,a)*l2in(i,b));return s;}
vec3 l2fog(vec3 c,vec3 p){vec3 v=p-uEye;float l=length(v),y0=max(uEye.y,0.),y1=max(p.y,0.),dy=y1-y0,o=1.-airIn(p,uEye);v/=max(l,1e-3);bool f=abs(dy)<.5;
 float m=f?exp(-y0/uHazeH):uHazeH*(exp(-y0/uHazeH)-exp(-y1/uHazeH))/dy,s=f?exp(-y0/uMistK.y):uMistK.y*(exp(-y0/uMistK.y)-exp(-y1/uMistK.y))/dy,a=max(y0,y1),b=min(y0,y1),u=b>=uMistK.w?0.:a<=uMistK.w?l:l*(uMistK.w-b)/max(a-b,.01);
 vec3 h=vec3(v.x,max(v.y,.03),v.z);c=mix(airClear(normalize(h))+airGlow(normalize(h))*.7,c,exp(-uFog*m*l*o));return mix(uMistC,c,exp(-(uMistK.x*s*l+uMistK.z*u)*o));}`;
 // what metal, glass and water see of the sky; below the horizon the light from the ground
 L2.SKY=`vec3 l2sky(vec3 d){vec3 u=normalize(vec3(d.x,max(d.y,.004),d.z)),c=airClear(u)+airGlow(u);return d.y>=0.?c:mix(c,uGnd*1.2+uHor*.12,smoothstep(0.,.22,-d.y));}`;
 A.mistC=q=>[0,1,2].map(i=>q.keyC[i]*.015+q.sky[i]*.075+q.hor[i]*.085+q.gnd[i]*.08);
 {const old=L2.uniforms;L2.uniforms=(n,cam)=>{const q=A.day(L2.clock(n));return{...(old?old(n,cam):{}),uCld:POST.black,uHazeH:A.HAZEH,uMistC:A.mistC(q),uMistK:[q.low.k,q.low.top,q.mist.k,q.mist.top]};};}
 // the halls of the core are the rooms of the air: the nearest four
 const air=A.air,steam=A.steam;
 A.air=(n,h,cam,pc,env,o)=>{A.rooms=L2.rooms.map(r=>({c:V.mul(V.add(r.a,r.b),.5),h:V.mul(V.sub(r.b,r.a),.5),ry:r.yaw||0})).sort((a,b)=>V.len(V.sub(a.c,cam.pos))-V.len(V.sub(b.c,cam.pos))).slice(0,4);return air(n,h,cam,pc,env,o);};
 // c.steam(o): {p, r, dens, col, seed 0..1, age in seconds, fray 0..1} becomes a puff of 13_air_steam.js; puffs of a plume are that already (u: 1).
 // In a hall the sky gives less, the hall something of its own; the sun reaches a puff only where the shadow maps (o.U) let it
 A.steam=(n,h,cam,pc,env,list,o={})=>steam(n,h,cam,pc,env,list.map(q=>{let e=q;if(!q.u){const s=q.seed||0;e={...q,dens:q.dens??.5,seed:s*9973,age:q.fray??.35,rot:q.rot??s*39.7+(q.age||0)*.16*((s*7.13)%1<.5?-1:1)};}
  const r=L2.roomAt(e.p,n);if(r.sky<1||r.amb[0]+r.amb[1]+r.amb[2]>0){const c=e.col||[1,1,1];e={...e,amb:(e.amb??1)*r.sky,hot:V.add(e.hot||[0,0,0],r.amb.map((v,i)=>v*c[i]*.55))};}return e;}),o);
}
