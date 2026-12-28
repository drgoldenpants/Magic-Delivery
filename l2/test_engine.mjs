// Checks the works of S4 (l2/src/34a_engine_numbers.js): node l2/test_engine.mjs
// teeth bite rightly at all times, rims run equally fast, the two engines agree, nothing runs through anything else, no tooth pattern stands still or flickers at 30 pictures a second.
import {readFileSync,existsSync} from 'node:fs';import {join,dirname} from 'node:path';import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url)),src=[join(here,'../src/00_math.js'),join(here,'src/34a_engine_numbers.js')];
const pre="const rad=d=>d*PI/180;",E=new Function(readFileSync(src[0],'utf8')+pre+readFileSync(src[1],'utf8')+';return{ENG,V,M,PI,TAU,rad};')(),{ENG,V,M,PI,TAU}=E;
let bad=0;const say=(ok,s)=>{if(!ok)bad++;console.log((ok?'ok   ':'BAD  ')+s);},wrap=x=>x-TAU*Math.round(x/TAU);
// 1 phases and speeds at the point of contact
let wp=0,wv=0;for(const l of ENG.LINK)for(let n=1900;n<2750;n+=17.3){const{p,c,dp,dc,s}=l,f=(q,d)=>(ENG.ang(q,n)-Math.atan2(V.dot(d,q.v),V.dot(d,q.u)))*q.z;wp=Math.max(wp,Math.abs(wrap(s*f(c,dc)-f(p,dp)-PI)));wv=Math.max(wv,Math.abs(V.len(V.sub(V.mul(V.cross(p.a,dp),p.w*p.r),V.mul(V.cross(c.a,dc),c.w*c.r)))));}
say(wp<1e-6,'tooth in the middle of a gap, '+ENG.LINK.length+' pairs, worst error '+wp.toExponential(1)+' of a tooth turn');say(wv<1e-9,'both rims equally fast at every contact');
// 2 distance of the axles, and the points of contact lie on each other
let wd=0;for(const{p,c,dp,dc}of ENG.LINK)wd=Math.max(wd,V.len(V.sub(V.mad(p.c,dp,p.r),V.mad(c.c,dc,c.r))));say(wd<1e-9,'pitch circles touch');
// 3 real teeth: no flank of one inside a tooth of the other
let pen=0,pw='';for(const{p,c}of ENG.LINK){if(p.bev)continue;for(let n=1950;n<1990;n+=1.37){for(const[a,b]of[[p,c],[c,p]]){const A=ENG.ang(a,n),B=ENG.ang(b,n);for(let k=0;k<a.z;k++){const t0=A+k*TAU/a.z,d=ENG.dir(a,t0);if(V.dot(d,V.norm(V.sub(b.c,a.c)))<.5)continue;for(let i=0;i<=8;i++){const ro=a.z/2-ENG.DE+(ENG.DE+ENG.AD)*i/8,h=ENG.half(a.z,ro);for(const s of[-1,1]){
 const P=V.sub(V.mad(a.c,ENG.dir(a,t0+s*h),ro*a.m),b.c),x=V.dot(P,b.u),y=V.dot(P,b.v),r=Math.hypot(x,y)/b.m;if(r>b.z/2+ENG.AD)continue;const u=Math.atan2(y,x)-B,q=Math.abs(u-TAU/b.z*Math.round(u/(TAU/b.z))),e=r<b.z/2-ENG.DE?1:(ENG.half(b.z,r)-q)*r;if(e>pen){pen=e;pw=a.id+'/'+b.id;}}}}}}}
say(pen<.06,'flanks do not cut into each other: deepest '+(pen*100).toFixed(1)+' % of a module ('+pw+')');
// 4 wheels that do not bite keep apart (discs of their outer size), shafts do not run through strange wheels
const pair=new Set(ENG.LINK.flatMap(l=>[l.p.id+l.c.id,l.c.id+l.p.id])),disc=q=>{const L=[];for(let i=0;i<48;i++)for(const k of[.25,.5,.75,1])for(const h of[-.5,0,.5])L.push(V.mad(V.mad(q.c,ENG.dir(q,i/48*TAU),k*(q.r+q.m)),q.a,h*q.b));return L;},inside=(P,q,e=0)=>{const d=V.sub(P,q.c),h=V.dot(d,q.a);return Math.abs(h)<q.b/2+e&&V.len(V.mad(d,q.a,-h))<q.r+q.m+e;};
const D=new Map(ENG.WH.map(q=>[q,disc(q)])),hit=[];for(const a of ENG.WH)for(const b of ENG.WH)if(a!==b&&!pair.has(a.id+b.id)&&D.get(a).some(P=>inside(P,b,.15)))hit.push(a.id+' in '+b.id);say(!hit.length,'wheels keep apart: '+(hit.join(', ')||'all'));
const root=q=>{while(q.same)q=ENG.BY[q.same];return q.id;},sh=[];for(const s of ENG.SH)for(const q of ENG.WH)if(root(s.q)!==root(q))for(let i=0;i<=60;i++){if(inside(V.mix(s.a,s.b,i/60),q,s.r)){sh.push(s.id+' through '+q.id);break;}}say(!sh.length,'shafts run free: '+(sh.join(', ')||'all'));
for(const q of ENG.WH){const o=q.r+q.m,t=Math.max(...[0,2].map(i=>Math.abs(q.c[i])+o*Math.sqrt(Math.max(0,1-q.a[i]**2))));if(q.id!=='great'&&q.c[2]<45&&q.c[1]+o*Math.sqrt(Math.max(0,1-q.a[1]**2))>169)say(false,q.id+' runs into the roof');if(q.c[2]<45&&t>46&&q.id!=='great')say(false,q.id+' runs into the wall: '+t.toFixed(1));}
// 5 what the eye makes of it: teeth passing per picture (from .5 on they seem to run backwards), spokes per second
const TT=ENG.WH.map(q=>({id:q.id,D:2*q.r,s:Math.abs(ENG.T/30/q.w),p:Math.abs(q.w)*q.z/ENG.T}));say(Math.max(...TT.map(t=>t.p))<.34,'no wheel seems to stand or run backwards (most: '+Math.max(...TT.map(t=>t.p)).toFixed(2)+' tooth per picture)');
// the beat (l2/notes/beat.md): the great pair a tooth every 16 pictures, everything behind it every 8, the crank 96, a tooth home on the beat at the great wheel and on every storey
const per=q=>Math.abs(ENG.T/q.w/q.z);{const w=ENG.WH.filter(q=>!/crank|drive|^great$|^pin/.test(q.id)&&![8,16].some(t=>Math.abs(per(q)-t)<1e-9)).map(q=>q.id+' '+per(q).toFixed(2));say(Math.abs(per(ENG.BY.great)-16)<1e-9&&!w.length,'teeth on the beat: great wheel 16, the others 8 (bevels 16) '+w.join(', '));
 const l=ENG.LINK.find(l=>l.c.id==='great'),f=(ENG.ang(l.p,1952)-Math.atan2(V.dot(l.dp,l.p.v),V.dot(l.dp,l.p.u)))*l.p.z;say(Math.abs(wrap(f))<1e-9,'a tooth of the great pair is home at 1952 + 16k');}
// 6 her way
if(ENG.way){let w=[1e9,''];for(let n=1950;n<=2700;n+=1){const P=ENG.way(n).p;for(const q of ENG.WH){if(q.id==='great'){const d=V.sub(P,q.c);if(Math.abs(d[2])<q.b/2+3){const a=Math.atan2(V.dot(d,q.v),V.dot(d,q.u))-ENG.ang(q,n)-(q.arm||0),k=TAU/q.k,g=Math.abs(a-k*(Math.floor(a/k)+.5)),r=Math.hypot(d[0],d[1]),e=Math.min((k/2-g)*r-1.2,24.5-r,r-5);if(e<w[0])w=[e,'great, picture '+n];}continue;}
 const d=V.sub(P,q.c),h=V.dot(d,q.a),e=Math.hypot(Math.max(0,Math.abs(h)-q.b/2),Math.max(0,V.len(V.mad(d,q.a,-h))-q.r-q.m));if(e<w[0])w=[e,q.id+', picture '+n];}
 const a=ENG.pend(n),b=V.sub(P,V.add(ENG.PEN.p,[0,-ENG.PEN.L*Math.cos(a),ENG.PEN.L*Math.sin(a)])),e=V.len(b)-4.1;if(e<w[0])w=[e,'pendulum, picture '+n];
 for(const s of ENG.SH){const ab=V.sub(s.b,s.a),t=Math.min(1,Math.max(0,V.dot(V.sub(P,s.a),ab)/V.dot(ab,ab))),e=V.len(V.sub(P,V.mad(s.a,ab,t)))-s.r;if(e<w[0])w=[e,'shaft '+s.id+', picture '+n];}}
 say(w[0]>2.2,'she keeps clear of everything: nearest '+w[0].toFixed(1)+' m ('+w[1]+')');}
console.log(ENG.WH.length+' wheels from '+Math.min(...TT.map(t=>t.D)).toFixed(1)+' to '+Math.max(...TT.map(t=>t.D))+' m, '+ENG.SH.length+' shafts; one turn: '+TT.filter(t=>/crankR|driveR|great|main|storey1|redgold|front1|right1|t1b/.test(t.id)).map(t=>t.id+' '+t.s.toFixed(1)+' s').join(', ')+'; pendulum '+ENG.PEN.L.toFixed(2)+' m, '+(ENG.PEN.T/30)+' s');
process.exit(bad?1:0);
