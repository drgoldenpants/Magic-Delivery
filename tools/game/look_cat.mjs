// The cat as it sits on the y at the end of the film, cut out: drawn by the film's own code (src/69k) twice, over black and over grey; what differs is what one sees through.
//   node tools/build.mjs /scratch/page.html; node tools/game/look_cat.mjs /scratch/page.html <folder> [--v 5528]     ->  over0.png over1.png place.json ; tools/game/look_cat.py puts them together
// The page is changed in memory only: no letters, no dust; where the y stands before the cat (its tail) the cut-out is empty; the eye is moved close up to it (same perspective).
import {createRequire} from 'node:module';import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';import {join} from 'node:path';
const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');
const A=process.argv.slice(2),i=A.indexOf('--v'),V=i<0?5528:+A.splice(i,2)[1],[PAGE,OUT]=A,G=.30;mkdirSync(OUT,{recursive:true});
let h=readFileSync(PAGE,'utf8');const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw Error(n+' x '+a.slice(0,60));h=h.replace(a,()=>b);};
rep(`m[i]+=jx*2/OW*m[i+3];m[i+1]+=jy*2/OH*m[i+3];}return{...c,vp:m};`,`const Z=window.CZ;m[i]=(m[i]-Z.x*m[i+3])*Z.z+jx*2/OW*m[i+3];m[i+1]=(m[i+1]-Z.y*m[i+3])*Z.z+jy*2/OH*m[i+3];}return{...c,vp:m};`);
rep(`LETS.forEach((l,k)=>letter(G_.l,k,n,c));`,``);
rep(`discard;o=vec4(k,1.);oV=`,`discard;o=vec4(0.);oV=`);
rep(`P.env.bind([0,0,0,1]);gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.NONE])`,`P.env.bind([window.CBG,window.CBG,window.CBG,1]);gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.NONE])`);
rep(`uShOn:0,uShW:0,uVelK:1,uMaxC:1e3,uEyeR:eyeR,uPxS:2/(c.F*H*FGK)`,`uShOn:0,uShW:0,uVelK:1,uMaxC:1e3,uEyeR:eyeR,uPxS:2/(c.F*H*FGK*window.CZ.z)`);
const f=join(OUT,'patched.html');writeFileSync(f,h);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']}),p=await b.newPage();p.setDefaultTimeout(0);p.on('pageerror',e=>console.log('page error',e.message.slice(0,300)));
await p.goto('file://'+f+'?headless=1');
await p.evaluate(async()=>{window.CZ={x:0,y:0,z:1};window.CBG=0;await loadAssets();const c=document.getElementById('c');c.width=1600;c.height=900;boot(c,{q:1,fg:1,ss:1,fine:0,sm:2048});gl.finish();window.pic=async v=>{const at=TEMPO.at(v),s=journeyAt(at>6999?LAP.n(at-6999):at);for(const i of s.link?[s.i,s.link.j,s.link.j+1]:[s.i])await riderFilm(s.f(i));drawFlight(v);return c.toDataURL('image/png');};});
const shot=async(name,z,bg)=>{await p.evaluate(([z,bg])=>{window.CZ=z;window.CBG=bg;},[z,bg]);await p.evaluate(v=>pic(v),V);const d=await p.evaluate(v=>pic(v),V);writeFileSync(join(OUT,name),Buffer.from(d.split(',')[1],'base64'));console.log(new Date().toISOString().slice(11,19),name);};
// the plane of the writing in the picture: where the points (0,0), (1,0), (0,1) of the line of writing lie (shares of the picture, y down)
const pl=await p.evaluate(v=>{const n=TEMPO.at(v),c=ENDLET.cam(n),b=ENDLET.base(),q=(x,y)=>{const w=b.O.map((o,i)=>o+(b.X[i]*x+b.Y[i]*y)*.215),m=c.vp,r=k=>m[k]*w[0]+m[k+4]*w[1]+m[k+8]*w[2]+m[k+12];return[.5+.5*r(0)/r(3),.5-.5*r(1)/r(3)];};return{n,o:q(0,0),x:q(1,0),y:q(0,1),far:q(10,0),v};},V);
console.log(JSON.stringify(pl));await shot('whole.png',{x:0,y:0,z:1},0);
const Z={x:.72,y:.22,z:3.05};writeFileSync(join(OUT,'place.json'),JSON.stringify({...pl,Z,G}));
await shot('over0.png',Z,0);await shot('over1.png',Z,G);await b.close();
