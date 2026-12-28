// Draws pictures of level 2 and makes a video of them.
//   PAGE=/scratch/l2.html node l2/draw.mjs <folder> 0-5400 [120 300-320 ...] [--step 60] [--size 640x360] [--out 1280x720] [--mp4 file.mp4] [--jpg] [--only S3,S4]
// "to" is not included. Pictures: <folder>/00012.png. --only: just the stretches whose id begins so, with her and the water. Finished pictures are kept: delete them after a change. env: PAGE = page made by l2/build.mjs, NP = browsers at once (default 3)
import {createRequire} from 'node:module';import {existsSync,writeFileSync,renameSync,mkdirSync} from 'node:fs';import {join,resolve} from 'node:path';import {execFileSync} from 'node:child_process';
const need=createRequire(import.meta.url);let chromium;try{({chromium}=need('playwright'));}catch{({chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright'));}
const A=process.argv.slice(2),opt=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:A.splice(i,2)[1];},[W,H]=opt('size','640x360').split('x').map(Number),STEP=+opt('step',1),[OW,OH]=opt('out','1280x720').split('x').map(Number),MP4=opt('mp4',''),ONLY=opt('only',''),ji=A.indexOf('--jpg'),JPG=ji>=0&&!!A.splice(ji,1),ext=JPG?'jpg':'png';
const PAGE=process.env.PAGE,NP=+(process.env.NP||3);if(!PAGE||A.length<2){console.error('PAGE=page.html node l2/draw.mjs <folder> 0-5400 --step 60');process.exit(1);}
const OUT=resolve(A.shift()),parts=A.map(s=>{const m=/^(\d+)(?:-(\d+))?$/.exec(s);if(!m)throw Error('cannot read '+s);return{a:+m[1],b:m[2]?+m[2]:+m[1]+1};});mkdirSync(OUT,{recursive:true});
const file=n=>join(OUT,String(n).padStart(5,'0')+'.'+ext),log=s=>console.log(new Date().toISOString().slice(11,19)+' '+s),todo=[];
for(const p of parts)for(let n=p.a;n<p.b;n+=STEP)if(!existsSync(file(n))&&!todo.includes(n))todo.push(n);
const total=todo.length,t0=Date.now(),bad=[],errs=new Set();let done=0;log(total+' pictures '+W+'x'+H+', '+NP+' browsers');
const limit=(p,s)=>{let t;return Promise.race([p,new Promise((_,r)=>t=setTimeout(()=>r(Error('took longer than '+s+' s')),s*1000))]).finally(()=>clearTimeout(t));};
async function open(){const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']}),p=await b.newPage();p.setDefaultTimeout(0);p.on('pageerror',e=>log('page error '+e.message.slice(0,600)));await p.goto('file://'+resolve(PAGE)+'?headless=1');
 await p.evaluate(async([w,h,jpg,only])=>{await loadAssets();const c=document.getElementById('c');c.width=w;c.height=h;boot(c,{q:1,fg:1,ss:1,fine:0,sm:2048});gl.finish();
  if(only)L2.ONLY=only.split(',');window.l2pic=n=>{L2.draw(n);gl.finish();if(gl.isContextLost())throw Error('context lost');return jpg?c.toDataURL('image/jpeg',.93):c.toDataURL('image/png');};},[W,H,JPG,ONLY]);return{b,p};}
await Promise.all(Array.from({length:Math.min(NP,total)},async()=>{let w=null;while(todo.length){const Q=todo.splice(0,Math.max(1,Math.min(12,Math.ceil(total/NP))));for(const n of Q)for(let go=1;;go++){try{w=w||await limit(open(),400);
   const[d,er]=await limit(w.p.evaluate(n=>{const d=l2pic(n);return[d,[...L2.errors]];},n),500);for(const e of er)if(!errs.has(e)){errs.add(e);log('ERROR in '+e);}const b=Buffer.from(d.split(',')[1],'base64');if(b.length<1000)throw Error('empty picture');writeFileSync(file(n)+'.part',b);renameSync(file(n)+'.part',file(n));done++;break;}
  catch(e){log(n+' try '+go+': '+e.message.slice(0,1500));await w?.b.close().catch(()=>{});w=null;if(go>=2){bad.push(n);break;}}}
  log(done+'/'+total+' after '+((Date.now()-t0)/6e4).toFixed(1)+' min');}await w?.b.close().catch(()=>{});}));
if(bad.length){log('FAILED '+bad.join(' '));process.exit(1);}
if(MP4){const p=parts[0];execFileSync('ffmpeg',['-v','error','-y','-framerate',String(30/STEP),...(STEP>1?['-pattern_type','glob','-i',join(OUT,'*.'+ext)]:['-start_number',String(p.a),'-i',join(OUT,'%05d.'+ext),'-frames:v',String(p.b-p.a)]),'-vf',`scale=${OW}:${OH}:flags=lanczos:out_range=tv:out_color_matrix=bt709,format=yuv420p`,'-c:v','libx264','-preset','slow','-crf','18','-r',STEP>1?String(30/STEP):'30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-movflags','+faststart',resolve(MP4)]);log('video '+MP4);}
if(errs.size){log('DONE, but with '+errs.size+' errors, see above');process.exit(2);}
log('DONE');
