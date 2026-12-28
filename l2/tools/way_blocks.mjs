// way_blocks.mjs: makes l2/src/10z_blocks.js: where the foundry, the engine and the harbour stand in the world, and what solid things their helpers have planned inside.
// The insides come from the helpers' own files (the working copy, or else their branch); their places are PLACE below. Run it again when they change:  node l2/tools/way_blocks.mjs
import {readFileSync,writeFileSync,existsSync} from 'node:fs';import {join,dirname} from 'node:path';import {fileURLToPath} from 'node:url';import {execSync} from 'node:child_process';import vm from 'node:vm';
const R=join(dirname(fileURLToPath(import.meta.url)),'../..'),get=(f,b)=>{try{return execSync(`git -C "${R}" show origin/${b}:${f}`,{maxBuffer:1e8,stdio:['ignore','pipe','ignore']}).toString();}catch(e){return readFileSync(join(R,f),'utf8');}};
const maths=readFileSync(join(R,'src/00_math.js'),'utf8'),rad=/const rad=/.test(maths)?'':'const rad=a=>a*Math.PI/180;';
vm.runInThisContext(maths+'\n'+rad+'\n'+get('l2/src/34a_engine_numbers.js','claude/test')+'\n'+get('l2/src/35d_harbour_plan.js','claude/plane')+'\n;Object.assign(globalThis,{M,V,TAU,ENG,HBPLAN});');
const PLACE=JSON.parse(readFileSync(join(R,'l2/tools/way_place.json'),'utf8')),r=(v,d=2)=>+v.toFixed(d),P=(p,d)=>p.map(v=>r(v,d));
// engine: wheels [id, middle, axis, u, radius of pitch, half width, turns a picture, angle at 0, style]; shafts [a, b, radius]
const E=ENG,wh=E.WH.map(q=>[q.id,P(q.c),P(q.a,4),P(q.u,4),r(q.r+q.m,2),r(q.b/2),r(q.w/E.T,8),r((E.ang(q,0)+(q.arm||0))%TAU,5),q.style,q.k||0]),sh=E.SH.map(s=>[s.id,P(s.a),P(s.b),r(s.r)]);
const engine={tower:{h:E.TOWER.h,wall:E.TOWER.wall,top:E.TOWER.top},nave:E.NAVE,wheels:wh,shafts:sh,pen:{p:E.PEN.p,L:r(E.PEN.L),T:E.PEN.T,A:r(E.PEN.A,5),ph:r(Math.atan2(E.pend(0),E.pend(E.PEN.T/4)),5)}};
const H=HBPLAN,harbour={P:H.P,mist:H.MIST,ships:H.SHIPS.map(s=>({id:s.id,L:s.L,R:s.R,nose:s.nose,car:s.car,carz:s.carz,off:s.off,seed:s.seed})),decks:H.DECKS.map(d=>[d.a,d.b,d.w,d.t]),far:H.FAR.map(f=>f.slice(0,4).concat(f.slice(5)))};
const js=`// ---------- level 2: where the three great blocks stand, and what is solid in them. Made by l2/tools/way_blocks.mjs: do not edit here ----------
//  L2.PLACE.foundry {O: the gate, middle of its floor line; yaw}   .engine {C: axis of the main shaft at the water; yaw}   .harbour {P: a point of its plan, O: where that lies in the world; yaw}
//  .north.by [x, z]: so far garden, hill and clock tower stand from where they were first planned (they moved together with engine and harbour)
//  yaw in degrees, + = to the left (seen from above). L2.PLACE.m(id) -> mat4: own metres (-z the way she flies in) into the world
(L2=>{const Q=L2.PLACE=${JSON.stringify(PLACE)};
Q.m=id=>{const q=Q[id],r=M.ry(q.yaw*Math.PI/180),o=q.O||q.C;return q.P?M.mul(M.tr(...o),M.mul(r,M.tr(-q.P[0],-q.P[1],-q.P[2]))):M.mul(M.tr(...o),r);};
L2.BLOCKS={engine:${JSON.stringify(engine)},
harbour:${JSON.stringify(harbour)}};
})(typeof L2!=='undefined'?L2:(globalThis.L2={}));
`;writeFileSync(join(R,'l2/src/10z_blocks.js'),js);console.log('10z_blocks.js',js.length,'bytes;',wh.length,'wheels,',sh.length,'shafts,',harbour.ships.length,'ships');
