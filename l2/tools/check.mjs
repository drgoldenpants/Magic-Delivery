// The checks of the whole run. Works in parts: it stops after --seconds (55) and goes on where it was when called again, until it says ALL DONE.
//   PAGE=/scratch/l2.html node l2/tools/check.mjs <folder> joints            24 pictures on each side of every joint of two stretches, one after another
//   PAGE=...              node l2/tools/check.mjs <folder> 0-5400 [...]      any run of pictures, one after another
//   PAGE=...              node l2/tools/check.mjs <folder> same 300 1700 ... a picture drawn first of all in a new browser, and in another new browser after others: are they equal, point by point?
//   PAGE=...              node l2/tools/check.mjs <folder> time [step]       seconds a picture at 1920x1080 and memory of all browsers together, NP browsers at once
// Then: python3 l2/tools/check.py <folder>  lists jumps, things that pop up, light changes, holes.   env: PAGE, NP browsers (4). --size 640x360
import{createRequire}from'node:module';import{existsSync,writeFileSync,renameSync,mkdirSync,readFileSync,appendFileSync,readdirSync}from'node:fs';import{join,resolve}from'node:path';
const need=createRequire(import.meta.url);let chromium;try{({chromium}=need('playwright'));}catch{({chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright'));}
export const JOINTS=[600,1270,1980,2730,3370,3980,4650];
const A=process.argv.slice(2),opt=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:A.splice(i,2)[1];},SEC=+opt('seconds',55),size=opt('size',null),OUT=resolve(A.shift()||'.'),what=A.shift(),PAGE=process.env.PAGE,NP=+(process.env.NP||4);
if(!PAGE||!what){console.error('PAGE=page.html node l2/tools/check.mjs <folder> joints|0-5400|same|time');process.exit(1);}
const[W,H]=(size||(what==='time'?'1920x1080':'640x360')).split('x').map(Number),t0=Date.now(),late=()=>(Date.now()-t0)/1e3>SEC,errs=new Set();mkdirSync(OUT,{recursive:true});
async function open(){const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']}),p=await b.newPage();p.setDefaultTimeout(5e5);await p.goto('file://'+resolve(PAGE)+'?headless=1');
 await p.evaluate(async([w,h])=>{await loadAssets();const c=document.getElementById('c');c.width=w;c.height=h;boot(c,{q:1,fg:1,ss:1,fine:0,sm:2048});gl.finish();
  // the picture as numbers, and a short sum of it
  window.pts=n=>{L2.draw(n);const a=new Uint8Array(w*h*4);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);return a;};
  window.jpg=n=>{L2.draw(n);gl.finish();if(gl.isContextLost())throw Error('context lost');return c.toDataURL('image/jpeg',.95);};
  window.clock=n=>{const t=performance.now();pts(n);return(performance.now()-t)/1e3;};},[W,H]);return{b,p};}
const errors=async p=>{for(const e of await p.evaluate(()=>[...L2.errors,...(gl.getError()?['GL error']:[])]))if(!errs.has(e)){errs.add(e);console.log('ERROR in '+e);}};
// memory of all browsers of this script together, in GB, shared parts counted once
const mem=()=>{let k=0;const kids=new Map();for(const p of readdirSync('/proc'))if(/^\d+$/.test(p))try{const q=+/^PPid:\s+(\d+)/m.exec(readFileSync('/proc/'+p+'/status','utf8'))[1];kids.set(q,[...(kids.get(q)||[]),+p]);}catch{}
 const go=p=>{for(const c of kids.get(p)||[]){try{k+=+/^Pss:\s+(\d+)/m.exec(readFileSync('/proc/'+c+'/smaps_rollup','utf8'))[1];}catch{}go(c);}};go(process.pid);return k/1048576;};
const shut=async w=>w&&await w.b.close().catch(()=>{}),many=f=>Promise.all(Array.from({length:NP},(_,i)=>f(i)));let left=0;
if(what==='same'){const log=join(OUT,'same.txt'),old=existsSync(log)?readFileSync(log,'utf8'):'',L=A.map(Number).filter(n=>!old.includes('\n'+n+' ')&&!old.startsWith(n+' '));const Q=[...L];
 await many(async i=>{while(Q.length&&!late()){const n=Q.shift();const a=await open(),x=await a.p.evaluate(n=>{window.first=pts(n);let s='';for(let i=0;i<first.length;i+=32768)s+=String.fromCharCode(...first.subarray(i,i+32768));return btoa(s);},n);await errors(a.p);await shut(a);
  const b=await open(),r=await b.p.evaluate(([n,x])=>{const u=Uint8Array.from(atob(x),c=>c.charCodeAt(0));for(const m of[(n+2700)%5400,(n+900)%5400,Math.max(0,n-1),(n+4100)%5400])L2.draw(m);const a=pts(n);let k=0,m=0,x0=1e9,x1=-1,y0=1e9,y1=-1;const c=document.getElementById('c');for(let i=0;i<a.length;i++){const d=Math.abs(a[i]-u[i]);if(d){k++;m=Math.max(m,d);const q=i>>2,X=q%c.width,Y=c.height-1-(q/c.width|0);x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y);}}return[k,m,x0,x1,y0,y1];},[n,x]);await errors(b.p);await shut(b);
  const s=n+' '+(r[0]?'DIFFERENT: '+r[0]+' values, at most '+r[1]+' of 255, x '+r[2]+'-'+r[3]+' y '+r[4]+'-'+r[5]:'equal');console.log(s);appendFileSync(log,s+'\n');}});left=Q.length;}
else if(what==='time'){const log=join(OUT,'time.txt'),st=+(A[0]||200),old=existsSync(log)?readFileSync(log,'utf8').split('\n'):[],Q=[];for(let n=0;n<5400;n+=st)if(!old.some(s=>s.startsWith(NP+' '+n+' ')))Q.push(n);
 // with several browsers a picture only counts while all of them are at work: each draws one to warm up, then they start together. peak: the most memory since the last line
 let peak=0,run=true;const watch=(async()=>{while(run){peak=Math.max(peak,mem());await new Promise(r=>setTimeout(r,400));}})(),note=s=>{console.log(s);appendFileSync(log,s+'\n');};
 const w=await many(open);await Promise.all(w.map(w=>w.p.evaluate(()=>clock(5000))));note('# '+NP+' browsers warm, peak '+peak.toFixed(1)+' GB');peak=0;
 await Promise.all(w.map(async(w,i)=>{while(Q.length&&!late()){const n=Q.shift();try{await w.p.evaluate(n=>clock(Math.max(0,n-1)),n);const t=await w.p.evaluate(n=>clock(n),n);note(NP+' '+n+' '+t.toFixed(2)+' s peak '+peak.toFixed(1)+' GB'+(Q.length?'':' (last ones: the others may rest already)'));peak=0;}
   catch(e){note(NP+' '+n+' CRASHED, peak '+peak.toFixed(1)+' GB: '+e.message.split('\n')[0].slice(0,120));peak=0;await shut(w);w=await open();}}await errors(w.p);await shut(w);}));run=false;await watch;left=Q.length;}
else{const R=what==='joints'?JOINTS.map(j=>[j-24,j+24]):[what,...A].map(s=>{const m=/^(\d+)-(\d+)$/.exec(s);if(!m)throw Error('cannot read '+s);return[+m[1],+m[2]];}),file=n=>join(OUT,String(n).padStart(5,'0')+'.jpg'),T=[];for(const[a,b]of R)for(let i=a;i<b;i+=16){const t=[];for(let n=i;n<min(b,i+16);n++)if(!existsSync(file(n)))t.push(n);if(t.length)T.push(t);}
 await many(async()=>{let w;while(T.length&&!late()){const t=T.shift();w||=await open();while(t.length&&!late()){const n=t.shift(),d=await w.p.evaluate(n=>jpg(n),n);writeFileSync(file(n)+'.part',Buffer.from(d.split(',')[1],'base64'));renameSync(file(n)+'.part',file(n));}if(t.length)T.push(t);await errors(w.p);}await shut(w);});left=T.reduce((a,t)=>a+t.length,0);}
function min(a,b){return a<b?a:b;}
console.log(left?left+' left: call me again':'ALL DONE',((Date.now()-t0)/1e3).toFixed(0)+' s');process.exit(errs.size?2:left?3:0);
