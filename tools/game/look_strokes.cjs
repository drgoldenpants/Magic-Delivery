// The strokes of the title out of src/69k_end_letters.js (they are not copied: always the film's own): node look_strokes.cjs > strokes.json
// [{c, strokes:[[[x,y,half width],...],...]}] on the line of writing, y up, in heights of a small letter
const fs=require('fs'),path=require('path');const s=fs.readFileSync(path.join(__dirname,'../../src/69k_end_letters.js'),'utf8');
const a=s.indexOf(' const foot='),b=s.indexOf(' // the letter gives under the cat');if(a<0||b<0)throw Error('letters not found');
const r=new Function(`const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,N0=0,{PI,TAU=2*Math.PI}=Math,{abs,sin,cos,min,max,exp,sqrt}=Math;${s.slice(a,b)};return LETS.map(l=>({c:l.c,strokes:shape[l.c].map(q=>q.map(p=>[...l.at(p[0],p[1]),p[2]]))}));`)();
process.stdout.write(JSON.stringify(r));
