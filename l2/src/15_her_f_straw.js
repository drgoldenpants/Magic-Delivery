// ---------- level 2: the straw at the neck of the broom does not flicker ----------
// Just under the binding the straws lie closer together than the points of the picture. Every straw has a brightness of its own, dark edges and darker straws behind it, and which one a point shows changes with the smallest movement: it flickered.
// So where a straw is thinner than about a point (uPxS: metres of a point at one metre) what sets a single straw apart fades to its mean: wholly at the neck, by three quarters further down, not at all at the tips. Locks, colour, light and shade of the bundle, and all the rest of the brush, stay.
const STRAWCALM={on:true,REST:.75,T0:.90,T1:1.60,P0:.12,P1:.36,fs(s){
 const put=(a,b,all)=>{if(!s.includes(a)){console.log('level 2: the straw has changed, STRAWCALM does not fit: '+a);return;}s=all?s.split(a).join(b):s.replace(a,()=>b);},f=x=>x.toFixed(3);
 put('uniform vec2 uJx;','uniform vec2 uJx;uniform float uPxS;');
 put('vec3 V=normalize(uEyeO-vP),T=',`float fz=(1.-gK.z)*mix(1.,${f(this.REST)},smoothstep(.10,.45,gK.w))*(1.-smoothstep(${f(this.T0)},${f(this.T1)},gK.w))*smoothstep(${f(this.P0)},${f(this.P1)},uPxS*length(uEyeO-vP)/.0045);vec3 V=normalize(uEyeO-vP),T=`);
 put('q=gQ.w,','q=mix(gQ.w,max(gQ.w,.95),fz),');put('ex=gK.x*gK.x','ex=mix(gK.x*gK.x,.33,fz)');put('S*gK.x*.95','S*gK.x*.95*(1.-.85*fz)');put('.86+.28*n2(vec2(rn*91.,tt*6.))','mix(.86+.28*n2(vec2(rn*91.,tt*6.)),1.,fz)');put('rn*.55','mix(rn,.5,fz)*.55');
 put('vec3 c=alb*am*ao;','alb*=mix(1.,.62+.55*smoothstep(.25,.62,gG),fz*smoothstep(.12,.45,gK.w));vec3 c=alb*am*ao;');// the grooves between the locks: from the locks themselves, which lie still, not from the dark straws behind
 s=s.replace(/fract\(rn\*([\d.]+)\)/g,(m,k)=>k==='5.77'?m:`mix(${m},.5,fz)`);return s;}};
{const own=STRAWLIFE.prog;STRAWLIFE.prog=(R,k)=>k==='straw'&&STRAWCALM.on?STRAWCALM.P||=new Prog('l2straw',STRAWCALM.fs(FS_GSTRAW),VS_GSTRAW):own(R,k);}
