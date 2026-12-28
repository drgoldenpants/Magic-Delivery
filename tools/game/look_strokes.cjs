// The strokes of the title out of src/69k_end_letters.js (they are not copied: always the film's own): node look_strokes.cjs > strokes.json
// [{c, strokes:[[[x,y,half width],...],...]}] on the line of writing, y up, in heights of a small letter
const fs=require('fs'),path=require('path');const s=fs.readFileSync(path.join(__dirname,'../../src/69k_end_letters.js'),'utf8');
const a=s.indexOf(' const foot='),b=s.indexOf(' // the letter gives under the cat');if(a<0||b<0)throw Error('letters not found');
// another word in the same hand: node look_strokes.cjs Fly. The F is the game's own, the other letters are the film's
const word=process.argv[2],F=`F:{w:.93,s:[{p:[[.455,1.64,.026],[.445,1.52,.066],[.425,1.15,.086],[.415,.75,.088],[.395,.38,.076],[.325,.11,.044],[.18,-.005,.029],[.03,.02,.026]],b:[.115,.045,-265,.007]},
 {p:[[.05,1.50,.026],[.20,1.625,.026],[.46,1.665,.030],[.74,1.625,.050],[.93,1.63,.040],[1.09,1.75,.014]],a:[.11,.045,215,.008]},{p:[[.42,.90,.012],[.56,.945,.022],[.73,.925,.042],[.86,.99,.012]],a:[.02,.012,20,.008],b:[.06,.03,150,.007]}]},`;
let code=s.slice(a,b);if(word)code=code.replace('const GL={','const GL={'+F).replace("WORD='Magic Delivery'",`WORD='${word}'`).replace('.13*sin','.035*sin');
const r=new Function(`const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,N0=0,{PI,TAU=2*Math.PI}=Math,{abs,sin,cos,min,max,exp,sqrt}=Math;${code};return LETS.map(l=>({c:l.c,strokes:shape[l.c].map(q=>q.map(p=>[...l.at(p[0],p[1]),p[2]]))}));`)();
process.stdout.write(JSON.stringify(r));
