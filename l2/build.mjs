// The drawing page of level 2: all of src/*.js, then l2/src/*.js, and only those baked files that her body, cloth, hair, cat and broom need:  node l2/build.mjs <out.html>   (outside the repo: it is a tool, never committed)
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs';import {dirname,join,resolve} from 'node:path';import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url)),root=join(here,'..'),out=process.argv[2]&&resolve(process.argv[2]);
if(!out||out.startsWith(root+'/')){console.error('node l2/build.mjs <out.html>: the page lies outside the repo');process.exit(1);}
const js=d=>existsSync(d)?readdirSync(d).filter(f=>f.endsWith('.js')).sort().map(f=>[f,readFileSync(join(d,f),'utf8')]):[],one=js(join(root,'src')),two=js(join(here,'src'));
const HER=/^(rider_|dress_wind|landing_sim|straw_way)/,EXT=/\.(webp|png|jpe?g|gz|bin)$/,list=(d,f)=>existsSync(d)?readdirSync(d).filter(n=>EXT.test(n)&&f(n)).sort().map(n=>[n,join(d,n)]):[];
// bytes as text, as in tools/build.mjs (unpackText in src/05_assets.js reads it)
const CH=Array.from({length:94},(_,i)=>String.fromCharCode(33+i)).filter(c=>!'"\\<'.includes(c)).join('');
function packText(b){const o_=Buffer.alloc(Math.ceil(b.length*8/13)*2);let v=0,m=0,o=0;const put=x=>{o_[o++]=CH.charCodeAt(x%91);o_[o++]=CH.charCodeAt(x/91|0);};for(const x of b){v|=x<<m;m+=8;if(m>=13){put(v&8191);v>>=13;m-=13;}}if(m)put(v);return b.length+':'+o_.toString('latin1',0,o);}
const files=[...list(join(root,'assets'),n=>HER.test(n)),...list(join(here,'assets'),()=>true)];
const assets='const ASSETS={'+files.map(([n,p])=>JSON.stringify(n)+':"'+packText(readFileSync(p))+'"').join(',\n')+'};';
// the name of the file before each part: an error in the page can be found again
const app=one.map(([f,t])=>'/*'+f+'*/'+t).join('\n')+'\nfunction programList(){return[];}\nwindow.L2ERR=[];addEventListener("error",e=>L2ERR.push((window.L2FILE||"")+": "+e.message+" ("+e.lineno+")"));'
 // every file of level 2 in a script of its own: they share all names, but a mistake in one does not stop the others
 +two.map(([f,t])=>'\n</script>\n<script>L2FILE="'+f+'";</script>\n<script>/*l2/'+f+'*/'+t.replace(/<\/script/gi,'<\\/script')).join('');
const html=readFileSync(join(root,'src','page.html'),'utf8').replace('/*__ASSETS__*/',()=>assets).replace('/*__APP__*/',()=>app);writeFileSync(out,html);
console.log(out,(Buffer.byteLength(html)/1048576).toFixed(1)+' MiB,',one.length+' + '+two.length+' sources,',files.length+' baked files');
