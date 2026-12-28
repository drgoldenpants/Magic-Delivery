// ---------- the game: do_moon, the moon rests on her palm (branch off film picture 4046) ----------
// x: branch picture. Instead of diving down to the street she swings out to the right over the shore and up, towards the moon; the lens grows longer, the moon great, its silver way on the sea runs up to her. 40-62 she lifts her
// right hand till the moon rests on it, holds it, lets it go; then she tips over to the left and glides in one bend back into the film's dive, before the bridge over the track (V 4128).
// The film's clock runs on, slower at the moon. Everything is laid beside the film's own way of eye and girl (scene E, the city; f: its picture) with weights that are nothing at picture 0 and from R1 on.
{const ID='do_moon',B=4046,N=140,JOIN=4122,F0=4690;   // F0: picture of the scene at B
/*HOT*/GAME.moon=(()=>{
 const G={},g5=glide5,NM=V.norm,D=180/PI,hump=(a,b,c,d,x)=>g5(a,b,x)*(1-g5(c,d,x)),R1=N-3;G.R1=R1;
 // ---- the clock: film pictures gone by at branch picture n
 const st=.25,low=x=>g5(2,46,x)*(1-g5(90,134,x)),S=(()=>{let s=0;for(let i=0;i<N/st;i++)s+=st*low((i+.5)*st);return s;})(),SL=(N-JOIN+B)/S,TB=[0];for(let i=0;i<(N+4)/st;i++)TB.push(TB[i]+st*(1-SL*low((i+.5)*st)));
 G.slow=SL;G.gone=n=>{if(n<=0)return n;if(n>=R1)return n-N+JOIN-B;const q=n/st,i=floor(q);return mix(TB[i],TB[i+1],q-i);};
 // the branch picture for the picture f of the scene asked for; what lies a little before the one being drawn is that much of a branch picture earlier
 G.X=f=>{const x=GAME.at(ID);return x+f-F0-G.gone(x);};const fo=x=>F0+G.gone(x);
 // ---- the eye beside the film's: to the right (east), up; where it looks; its lens
 const wA=x=>hump(2,58,87,132,x),wF=x=>hump(12,64,86,126,x);
 const off=x=>[32*hump(6,80,82,137,x),45*hump(0,62,72,137,x)+.35*sin(x*.07)*wA(x),0];
 const raw=c=>[Math.atan2(-c.w[8],c.w[10])*D,Math.asin(clamp(-c.w[9],-1,1))*D,-Math.atan2(c.w[1],c.w[5])*D,Math.log(c.F)];
 const LOOKM=[39.4,4.6,0,Math.log(3.2)],plain=(w,p,F)=>{const k=[CAMX,CAMO,SWING];CAMX=CAMO=SWING=null;const r=mkCam([...w.slice(0,12),0,0,0,1],p,F,.12,9000);[CAMX,CAMO,SWING]=k;return r;};
 const place=(x,film)=>V.add(film(fo(x)).pos,off(x));
 G.eye=(x,film)=>{const c=film(fo(x));if(x<=0||x>=R1)return c;const a=raw(c),w=wA(x),q=V.add(c.pos,off(x)),turn=(wA(x+4)-wA(x-4))/8*(LOOKM[0]-a[0]),y=mix(a[0],LOOKM[0],w),p=mix(a[1],LOOKM[1],w)-14*hump(85,103,110,134,x),r=mix(a[2],0,w)+11*turn;
  return plain(M.mul(M.ry(-rad(y)),M.mul(M.rx(rad(p)),M.rz(-rad(r)))),q,Math.exp(mix(a[3],LOOKM[3],wF(x))));};
 // which way she flies, evened out (heading, climb: degrees)
 G.way=(x,film)=>{const a=place(x-5,film),b=place(x+5,film),d=V.sub(b,a);return[Math.atan2(d[0],-d[2])*D,Math.atan2(d[1],Math.hypot(d[0],d[2]))*D,V.len(d)/10];};
 // ---- she before the eye: the wrist lies in her space at HP, the moon's lower edge on the palm; from that her place
 const HP=[.225,.865,.085],PA=NM([.10,.34,-.94]),PB=NM(V.sub([0,1,.10],V.mul(PA,V.dot([0,1,.10],PA)))),PT=V.add(HP,V.add(V.mul(PA,.085),V.mul(PB,.022))),DIST=4.75;
 G.HP=HP;G.PT=PT;
 const wH=x=>hump(4,54,90,130,x);
 // l: her place before the film's eye as the film has it
 G.her=(x,l,cam,film)=>{const w=wH(x);if(w<=0||x>=R1)return M.mul(cam.w,l);const a=raw(cam),v=G.way(x,film),m=M.dir(M.invRigid(cam.w),CITY.moon),dy=mix(17,clamp(v[0]-a[0],-14,14)*.7+7,g5(84,112,x)),
   R=M.mul(M.ry(-rad(dy)),M.mul(M.rx(rad(mix(3,mix(clamp(v[1]*.35,-14,7)-a[1]*.5,6+10*hump(84,99,102,122,x),g5(70,84,x)),1-hump(38,58,84,108,x))+.8*sin(x*.11))),M.rz(-rad(3*sin(x*.083)+13*((wA(x+4)-wA(x-4))/8*18))))),e=CSKY.R*.985,b=[m[0]/-m[2],m[1]/-m[2]-e/(m[2]*m[2]),-1],pt=M.dir(R,PT),
   T=V.sub(V.mul(b,DIST),pt),q0=quat([...l.slice(0,12),0,0,0,1]),r=unquat(slerp(q0,quat([...R.slice(0,12),0,0,0,1]),w),[0,0,0]),z=mix(Math.log(-l[14]),Math.log(-T[2]),w),d=Math.exp(z);
  // on the way there she keeps her place in the picture, not in metres, so she never comes near the eye
  const s=[mix(l[12]/-l[14],T[0]/-T[2],w)*d,mix(l[13]/-l[14],T[1]/-T[2],w)*d,-d];return M.mul(cam.w,[...r.slice(0,12),...s,1]);};
 // ---- how she sits, looks and lifts her hand
 const PALM=[16,16,10,6,12,14,9,1,14,16,10,-4,20,20,12,-9,8,-2,6,6,0];
 const toMoon=m=>M.dir(M.invRigid(m),CITY.moon);
 G.pose=(P0,m,x)=>{const w=hump(4,50,92,128,x),P={...P0},L=(k,v,q=w)=>{P[k]=mix(P0[k]??RIG.DEF[k]??0,v,q);},up=hump(44,66,86,104,x);if(w<=0)return P0;
  L('lean',.50-.10*up+.012*sin(x*.09));L('side',-.02);L('twist',-.04*up);L('shrug',.012*up);L('hroll',.05*up);{const h=hump(6,44,98,124,x);P.hang=[.58*h,.54*h];}
  const d=toMoon(m),t=V.mad([0,.8,-.3],d,60),h=lookAt({...P,hyaw:0,hpitch:P.lean*.62},t,.92,1.1),k=hump(22,56,92,122,x);P.hyaw=mix(P0.hyaw,h.hyaw,k);P.hpitch=mix(P0.hpitch??P0.lean*.62,h.hpitch,k);
  const c=q=>g5(38+q,60+q,x)*(1-g5(88+q,112+q,x)),s=[c(0),c(1.5),c(3)];if(s[0]<=0&&s[2]<=0)return P;
  return GAME.plane.arm(P,{p:HP,a:PA,b:PB,w:1,pole:[.85,-.50,.15]},s,GAME.plane.mixK(GAME.plane.GRIP,PALM,g5(.1,.7,s[2])));};
 G.still=x=>hump(5,22,102,119,x);
 G.sleeve=x=>hump(38,54,96,114,x);
 // ---- light: the moon's own on her, cool and from before her; the town's warmth falls behind
 G.light=(L,x)=>{const k=hump(14,60,88,128,x);if(k<=0)return L;return{...L,uSunC:V.mul(L.uSunC,1-.55*k),uL3C:V.mul(L.uL3C,1-.6*k),uL2:NM(V.mix(L.uL2,NM(V.add(CITY.moon,[0,.25,0])),k)),uL2C:V.mix(L.uL2C,[1.15,1.40,1.90],k)};};
 // ---- the fireworks on the left burn low while the moon lies on her hand: the later shells smaller, all of them dimmer
 G.calm=x=>hump(8,50,92,132,x);
 G.cat=x=>hump(26,56,92,122,x);
 return G;})();/*END*/
GAME.add(ID,{B,N,join:JOIN,v:n=>B+GAME.moon.gone(n)});
// ---- the hooks into the film's code: all of them do nothing outside this branch and at its picture 0
const G=()=>GAME.moon,on=()=>JOURNEY&&GAME.at(ID)>0&&GAME.at(ID)<G().R1;
{const own=CITY.view,film=f=>own.call(CITY,f);CITY.view=function(f){return on()?G().eye(G().X(f),film):own.call(this,f);};CITY.rider.view=CITY.view;G().film=film;
 // her place before the film's eye, the step of 69g_eye_back.js in it
 const it0=CITY.rider.item,mat=CITY.rider.mat,at=x=>{const f=4690+G().gone(x),c=film(f);return M.mul(M.invRigid(c.w),EYEBACK.put(mat(f),c));};
 CITY.rider.item=function(f,cam,pc,t){const it=it0.call(this,f,cam,pc,t);if(!on())return it;const x=GAME.at(ID),x0=x-.36;RIDEFEEL.apply(it);it.eyeb=1;it.m=G().her(x,at(x),cam,film);it.pm=G().her(x0,at(x0),pc,film);const P0=it.P0||it.P;it.P=G().pose(it.P,it.m,x);it.P0=G().pose(P0,it.pm,x0);it.gmo={x,m:it.m};return it;};}
{const own=SCENES.E.light;SCENES.E.light=function(f){const L=own.call(this,f);return on()?G().light(L,G().X(f)):L;};}
{const F=CITY.part.fire,own=F.glow;F.glow=function(X){const k=on()?G().calm(GAME.at(ID)):0;if(k<=0)return own.call(this,X);const s=FIREW.shells,c=FIREW.col,q={};for(const i in c)q[i]=V.mul(c[i],1-.62*k);FIREW.col=q;FIREW.shells=s.map(a=>a[0]>4700?a.map((v,i)=>i===4?v*(1-.45*k):v):a);const u=this.s.use;this.s.use=function(o){return u.call(this,o.uL?{...o,uL:V.mul(o.uL,1-.75*k)}:o);};try{return own.call(this,X);}finally{delete this.s.use;FIREW.shells=s;FIREW.col=c;}};}
{const s=SKIM.sleeve;SKIM.sleeve=n=>on()?[0,G().sleeve(GAME.at(ID))]:s(n);}
// the wind in her skirt was worked out for the film's own pace: with the clock slowed down its gusts (V 4056, 4068, 4090) would hold up the back of the skirt for a long while. Here the quiet stretch between them (V 4078 to 4085) blows instead
{const own=DRESSWIND.far;DRESSWIND.far=function(D,v,o){const r=own.call(this,D,v,o);if(!on())return r;const n=GAME.at(ID),x=n+v-B-G().gone(n),k=G().still(x);if(k<=0)return r;const q=this.moon&&this.moon.length===o.length?this.moon:this.moon=new Float32Array(o.length);own.call(this,D,4081.4+3*sin(x*.13),q);for(let i=0;i<o.length;i++)o[i]+=k*(q[i]-o[i]);return r;};}
// the cat sits up beside her and looks at the moon
CATACT.push((mv,g,it)=>{const q=it&&it.gmo;if(!q)return mv;const k=G().cat(q.x);if(k<=0)return mv;const L=catLook(it.P,V.mad([0,.3,-.8],M.dir(M.invRigid(q.m),CITY.moon),60),1),o={...mv};for(const i of['hy','hp','ex','ey'])if(o[i]!=null)o[i]=mix(o[i],L[i],k);for(const i of['cr','eR','eL'])o[i]=(o[i]||0)*(1-k);o.lx=mix(o.lx||0,.22,k);return o;});
}
