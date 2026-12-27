// Draws pictures of a branch of the game (src/69za_game.js) or of the film, and makes a video of them.
//   node tools/game/draw.mjs <folder> train:0-150 [flight:620-624 ...] [--size 1920x1080] [--step 5] [--out 1280x720] [--mp4 file.mp4] [--jpg]
// "to" is not included. Pictures: <folder>/<id>/00012.png (film: <folder>/flight/00620.png). Can be started again: finished pictures are kept (delete them after a change of the code).
// Look at drafts with --size 640x360 --step 6; the final clip is drawn with --size 1920x1080 and written with --mp4 in 1280x720, the way the flight's own video is made (GAME PLAN: "how a clip is made").
// env: PAGE = page to draw with (absolute; default <repo>/index.html), NP = browsers at once (default 3)
import {createRequire} from 'node:module';import {existsSync,writeFileSync,renameSync,mkdirSync} from 'node:fs';import {join,resolve,dirname} from 'node:path';import {fileURLToPath} from 'node:url';import {execFileSync} from 'node:child_process';
const need=createRequire(import.meta.url);let chromium;try{({chromium}=need('playwright'));}catch{({chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright'));}
const A=process.argv.slice(2),opt=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:A.splice(i,2)[1];},[W,H]=opt('size','640x360').split('x').map(Number),STEP=+opt('step',1),[OW,OH]=opt('out','1280x720').split('x').map(Number),MP4=opt('mp4',''),ji=A.indexOf('--jpg'),JPG=ji>=0&&!!A.splice(ji,1),OUT=resolve(A.shift());
const PAGE=process.env.PAGE||resolve(dirname(fileURLToPath(import.meta.url)),'../../index.html'),NP=+(process.env.NP||3),parts=A.map(s=>{const m=/^(\w+):(\d+)-(\d+)$/.exec(s);if(!m)throw Error('cannot read '+s);return{id:m[1],a:+m[2],b:+m[3]};}),ext=JPG?'jpg':'png';
const file=(id,n)=>join(OUT,id,String(n).padStart(5,'0')+'.'+ext),log=s=>console.log(new Date().toISOString().slice(11,19)+' '+s),todo=[];
for(const p of parts){mkdirSync(join(OUT,p.id),{recursive:true});for(let n=p.a;n<p.b;n+=STEP)if(!existsSync(file(p.id,n)))todo.push([p.id,n]);}
const total=todo.length,t0=Date.now(),bad=[];let done=0;log(total+' pictures '+W+'x'+H+', '+NP+' browsers');
const limit=(p,s)=>{let t;return Promise.race([p,new Promise((_,r)=>t=setTimeout(()=>r(Error('took longer than '+s+' s')),s*1000))]).finally(()=>clearTimeout(t));};
async function open(){const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']}),p=await b.newPage();p.setDefaultTimeout(0);p.on('pageerror',e=>log('page error '+e.message.slice(0,300)));await p.goto('file://'+PAGE+'?headless=1');
 await p.evaluate(async([w,h,jpg])=>{await loadAssets();const c=document.getElementById('c');c.width=w;c.height=h;boot(c,{q:1,fg:1,ss:1,fine:0,sm:2048});gl.finish();
  window.gpic=async(id,n)=>{const v=id==='flight'?n:GAME.film(id,n),at=TEMPO.at(v),s=journeyAt(at>6999?LAP.n(at-6999):at);for(const i of s.link?[s.i,s.link.j,s.link.j+1]:[s.i])await riderFilm(s.f(i));if(id==='flight')drawFlight(n);else drawBranch(id,n);if(gl.isContextLost())throw Error('context lost');return jpg?c.toDataURL('image/jpeg',.93):c.toDataURL('image/png');};},[W,H,JPG]);return{b,p};}
// neighbours go to the same browser, in blocks of 12
await Promise.all(Array.from({length:NP},async()=>{let w=null;while(todo.length){const Q=todo.splice(0,Math.max(1,Math.min(12,Math.ceil(total/NP))));let first=true;for(const[id,n]of Q)for(let go=1;;go++){try{w=w||await limit(open(),300);
   if(first||go>1){await limit(w.p.evaluate(a=>gpic(...a),[id,n]),500);first=false;}   // after a jump once for nothing, as render_part.mjs does
   const d=await limit(w.p.evaluate(a=>gpic(...a),[id,n]),500),b=Buffer.from(d.split(',')[1],'base64');if(b.length<1000)throw Error('empty picture');const f=file(id,n);writeFileSync(f+'.part',b);renameSync(f+'.part',f);done++;break;}
  catch(e){log(id+' '+n+' try '+go+': '+e.message.slice(0,300));await w?.b.close().catch(()=>{});w=null;if(go>=3){bad.push(id+':'+n);break;}}}
  log(done+'/'+total+' after '+((Date.now()-t0)/6e4).toFixed(1)+' min');}await w?.b.close().catch(()=>{});}));
if(bad.length){log('FAILED '+bad.join(' '));process.exit(1);}
if(MP4){const p=parts[0];execFileSync('ffmpeg',['-v','error','-y','-framerate',String(30/STEP),...(STEP>1?['-pattern_type','glob','-i',join(OUT,p.id,'*.'+ext)]:['-start_number',String(p.a),'-i',join(OUT,p.id,'%05d.'+ext),'-frames:v',String(p.b-p.a)]),
 '-vf',`scale=${OW}:${OH}:flags=lanczos:in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p`,'-c:v','libx264','-preset','slow','-crf',process.env.CRF||'20','-x264-params','open-gop=0:keyint=30:bframes=2','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-movflags','+faststart','-an',MP4],{stdio:'inherit'});log('video '+MP4);}
log('DONE');
