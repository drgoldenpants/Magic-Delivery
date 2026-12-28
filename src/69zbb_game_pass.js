// ---------- the game: `pass_driver`, the race when the driver was not tapped ----------
// The same race, the same flight, the film's own clock, but no letter (39p_letter.js): she only sinks a little towards the red car, as in the film's pictures before, then lifts away again; her bag stays on her back, her hands on the broom, his on the wheel, and the eye does not go down to them.
// In the film the letter begins 19 pictures before this branch (its clock p is 5530 at V 4461, 5549 at V 4480) and is over at V 4733 (p 5802). So its clock comes to a stop here, a few pictures on, and runs back to its beginning; everything of the letter is a function of p alone.
{
 const ID='pass_driver',B=4480,N=254,P0=5549,A=FIVE.A,g5=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*t*(t*(t*6-15)+10);};
 GAME.add(ID,{B,N});
 // speed of that clock: 1 as in the film, then slowly back, then nothing
 let T=null;const back=p=>{const x=p-P0;if(x<=0)return p;T||=(()=>{const v=x=>mix(1,-.6,g5(0,12,x))*(1-g5(42,60,x)),t=[0];for(let i=0;i<480;i++)t.push(t[i]+(v(i/8)+4*v((i+.5)/8)+v((i+1)/8))/48);return t;})();const q=min(x,59.99)*8,i=floor(q);return P0+mix(T[i],T[i+1],q-i);};
 const on=()=>GAME.at(ID)!=null;let w=FIVE.want,rig=0,arm=0;
 // 39p asks for `want` right before it reads the clock for the place of the eye, and nowhere else inside `rig`
 Object.defineProperty(FIVE,'want',{get(){const n=GAME.at(ID);if(n>61)return 0;/* the clock is back at its beginning: no letter for the rest */if(rig&&w)arm=1;return w;},set(v){w=v;}});
 const SF=SCENES.F,r0=SF.rig,b0=SF.build,j0=LAP.jOf;
 LAP.jOf=function(f){const j=j0.call(this,f);if(!arm)return j;arm=0;return back(5400+j)-5400;};
 SF.rig=function(f){if(!on())return r0.call(this,f);const k=rig;rig=1;try{const r=r0.call(this,f);arm=0;return r;}finally{rig=k;}};
 SF.build=function(...a){const o=b0.apply(this,a);if(on()){FIVE.p=back(FIVE.p);FIVE.on=FIVE.on&&FIVE.p>=A;}return o;};
}
