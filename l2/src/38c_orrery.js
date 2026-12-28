// ---------- level 2, S8, the noon clock 3: the planets on the roof, turning in time (turns of 384, 768, 1536 ... pictures) ----------
(()=>{const T=KIT.M,K=KIT,N=NOON,tr=M.tr,RZ=M.rx(PI/2),put=N.put;const O=N.O={y:249.4};
 // [far from the middle, height, radius, turn in pictures, where at 4960, colour, kind]
 O.P=[[3.5,-.9,.42,384,.4,[.62,.30,.16],0],[5.0,-.5,.62,576,2.6,[.86,.72,.46],0],[6.7,-.1,.72,768,4.4,[.10,.30,.55],1],[8.4,.3,.55,1152,1.2,[.62,.13,.07],0],[10.6,.8,1.25,1536,5.5,[.80,.58,.34],2]];
 O.sun=()=>K.join(K.ball(1.75,{m:T.gold,seg:40,rows:20}),...Array.from({length:24},(_,i)=>{const a=i/24*TAU,l=i%2?1.05:.62;return[K.lathe([[.22,0],[.16,l*.5],[0,l]],{m:T.gold,seg:6}),M.mul(M.ry(a),M.mul(tr(1.7,0,0),M.rz(-PI/2)))];}));
 O.arm=p=>{const g=new K.Geo(),[r,y,R]=p;g.add(put(K.lathe([[.62,-.16],[.62,.16],[.5,.2],[.5,-.2]].slice(0,3),{m:T.brass,seg:24}),0,-3.1+r*.17,0));g.add(K.tube(K.round([[0,-3.1+r*.17,0],[r,-3.1+r*.17,0],[r,y-R*.9,0]],.5),.085,{m:T.brass,seg:8}));g.add(K.tube(K.round([[0,-3.1+r*.17,0],[-r*.28,-3.1+r*.17,0]],.1),.085,{m:T.brass}));g.add(put(K.ball(.3+R*.18,{m:T.gold}),-r*.28,-3.1+r*.17,0));g.add(put(K.lathe([[R*.35,0],[R*.3,.12],[.09,.2]],{m:T.gold,seg:16}),r,y-R-.06,0));return g;};
 O.ball=p=>K.ball(p[2],{m:T.enamel,seg:32,rows:16,seed:p[0]});
 O.trim=p=>{const R=p[2],g=new K.Geo();if(p[6]===2){g.add(K.at(K.lathe([[R*2.05,-.03],[R*2.05,.03],[R*1.72,.03],[R*1.72,-.03],[R*2.05,-.03]],{m:T.gold,seg:56}),M.rz(.42)));g.add(K.at(K.lathe([[R*1.62,-.03],[R*1.62,.03],[R*1.38,.03],[R*1.38,-.03],[R*1.62,-.03]],{m:T.copper,seg:56}),M.rz(.42)));}else if(p[6]===1){g.add(put(K.ball(.2,{m:T.steel,seg:16}),R*1.9,.3,0));g.add(K.tube([[0,R,0],[R*.9,R*1.25,0],[R*1.9,.3,0]],.03,{m:T.brass,seg:6}));}g.add(K.lathe([[R*1.012,-.05],[R*1.03,0],[R*1.012,.05]],{m:T.gold,seg:36}));return g;};
 // rings of the heavens: one stands, one leans, with marks
 const hoop=(R,w,t)=>{const g=K.lathe([[R,-w/2],[R,w/2],[R-t,w/2],[R-t,-w/2],[R,-w/2]],{m:T.gold,seg:96});for(let i=0;i<72;i++){const a=i/72*TAU;g.add(put(K.box(.05,w*(i%6?.45:.9),.05,{m:T.iron,bevel:0}),0,0,0),M.mul(M.ry(a),tr(R+.01,0,0)));}return g;};
 O.rings=()=>K.join(K.at(hoop(8.2,.5,.14),RZ),[hoop(7.7,.62,.14),M.mul(M.rz(.41),M.id())]);
 O.gears=[[56,.13,0,0],[22,.13,1],[34,.13,2]];
})();
