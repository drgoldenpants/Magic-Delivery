// ---------- the game: the portal that takes her home, for any scene of the flight, and the way home ----------
// GAMEPORTAL.on('do_train',{from:120,P:75}): from branch picture <from> on a point of light opens ahead of her, grows to the swirling singularity of the film (39h_hole.js, 68e_spell_hole.js) and draws her in;
// the last picture, from+P-1, is the swirl alone and the same one in every branch: it is picture 0 of `home`. Options: game/notes/portal.md.
// Two passes: over the finished light of the scene, behind her: bent light, disc, dust (hook: JLIGHT.ground); over the finished picture: the walls of the throat, which in the end are all there is. She herself: SPELLBEND.
const GAMEPORTAL=(()=>{const A=5020,Z=5127,SPAN=Z-A,F0=1.5,ON={};   // A..Z: pictures of the city's clock (SPELLT) the portal runs through, whatever P is; F0: the lens the swirl is seen with in every scene
 const st=()=>{const g=GAME.now,o=g&&ON[g.id];if(!o)return null;const x=g.n-o.from;return x<=0?null:o.at_(x);};
 const on=(id,o={})=>{const q={from:0,P:75,at:[.5,.42],size:1,light:1,dim:.35,pal:null,...o};q.rate=SPAN/(q.P-1);q.at_=x=>{const f=min(Z,A+x*q.rate),k=glide5(5070,5118,f),c=[mix(q.at[0],.5,k)*2-1,1-mix(q.at[1],.5,k)*2];return{o:q,x,f,c,D:HOLE.near(f),rs:HOLE.rs(f)*q.size,T:Z-(q.P-1-x)*1.4};};return ON[id]=q;};
 const U=(()=>{const t=rad(50),r=rad(-17),u=[cos(r),sin(r),0],y=[-sin(r),cos(r),0],v=[y[0]*cos(t),y[1]*cos(t),-sin(t)];return{u,v,n:V.cross(u,v)};})();
 // the picture's shader is the film's: other colours of the disc, the scene drawn nearer and round, light measured by that of the scene
 const FS=()=>{let s=FS_HOLE;const r=(a,b)=>{if(!s.includes(a))throw Error('portal: '+a.slice(0,60));s=s.replace(a,()=>b);};
  r('uniform vec3 uMi;','uniform vec3 uMi,uPa,uPb,uPc;uniform vec4 uG;uniform sampler2D uAv;');
  r('vec3 iv(vec3 c){','vec3 iv(vec3 c){if(uG.w<.5)return c;c=pow(clamp(c,0.,.97),vec3(2.2));return max((-(.59*c-.03)-sqrt(max((.59*c-.03)*(.59*c-.03)-4.*(2.43*c-2.51)*.14*c,0.)))/(2.*(2.43*c-2.51)),0.);');
  r('mix(vec3(1.,.24,.045),vec3(1.,.50,.16),','mix(uPa,uPb,');r('vec3(1.,.80,.56),smoothstep(.55,1.25','uPc,smoothstep(.55,1.25');
  // uG: x how much nearer the scene has come, y how far it is dragged round close to the middle, z how much of its light is lost there, w: 1 light of the scene, 0 finished picture
  r('vec3 c;/* how many','float bd_=1.;if(uG.w>.5){vec2 as2=vec2(uAsp,1.),z_=(at_-uZ.xy)*as2;float l_=length(z_),a_=uG.y*exp(-l_*3.2);z_*=exp(-uG.x);at_=uZ.xy+vec2(z_.x*cos(a_)-z_.y*sin(a_),z_.x*sin(a_)+z_.y*cos(a_))/as2;bd_=1.-uG.z*exp(-l_*l_*6.);}vec3 c;/* how many');
  r('/* no single grains of the disc before the dark */o=vec4(c+sum*(fell<.5?1.:0.),1.);','if(uG.w<.5){float rk_=fell<.5?smoothstep(1.62,3.1,rm):0.;if(fell<.5){float th_;c=1.-exp(-throat(s-uAx.xy,py_,th_)*2.6);}o=vec4(c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,(1.-rk_)*uK);return;}vec3 av_=texture(uAv,vec2(.5)).rgb;float L_=max(.55,dot(av_,vec3(.3,.5,.2))*2.6);c*=fell<.5?bd_:1.;o=vec4(c+sum*L_*(fell<.5?1.:0.),1.);');
  return s;};
 // dust of light: grains on long bent ways into the middle, each in the colour of the place it comes from. Camera's own axes, metres
 const VSD=`#version 300 es
layout(location=0)in vec2 aP;uniform vec3 uQ,uU,uV,uN;uniform float uF,uFk,uAsp,uPx,uRs,uSp;uniform sampler2D uC,uAv;out vec4 vC;out float vE;float h(float a){return fract(sin(a*12.9898+4.1)*43758.5453);}
float i_,l_;vec3 at(float x){float a0=h(i_+5.),l0=.18+1.15*h(i_+3.)*h(i_+3.),bn=floor(a0*5.),D=-uQ.z,e=pow(x,1.7),l=D*l0/uFk*1.2*pow(max(1.-e,0.),.8)+uRs*2.;l_=l;float ph=(bn+.75*(h(i_+6.)-.5))/5.*6.28318+1.55*log(D/max(l,.02))*1.+.5*x;
 vec3 p=vec3(cos(ph),sin(ph),0.)*l,q=(uU*cos(ph)+uV*sin(ph))*l;float near=h(i_+7.);vec3 r=mix(p,q,smoothstep(.45,.95,x));r.z+=(1.-e)*D*(near<.35?.75*near/.35:.12*near);float k=(D-r.z)/D;return uQ*vec3(k>0.?k:1.,k>0.?k:1.,1.)+r*vec3(max(k,.1),max(k,.1),1.);}
void main(){i_=float(gl_InstanceID);float D=34.+26.*h(i_+1.),f0=${A+4}.+78.*h(i_+2.),s=aP.x,x=(uF-f0)/D;gl_Position=vec4(2.,2.,2.,1.);vC=vec4(0.);vE=0.;if(x<=0.||x>=1.)return;
 float len=(5.+9.*h(i_+9.))*uSp/D,y=max(x-s*len,0.);vec3 a=at(y),b=at(min(y+.3/D,1.));if(a.z>-.6||b.z>-.6)return;vec2 A=a.xy/-a.z*uFk,B=b.xy/-b.z*uFk;vec2 e=B-A;e=length(e)>1e-7?normalize(e):vec2(0.,1.);
 vec3 o=at(.02);vec2 q=clamp(o.xy/max(-o.z,.5)*uFk/vec2(uAsp,1.)*.5+.5,.03,.97);vec3 av=textureLod(uAv,vec2(.5),0.).rgb,c=textureLod(uC,q,0.).rgb;float g=h(i_+8.5),L=max(.32,dot(av,vec3(.3,.5,.2))*1.7);
 c=c/max(max(c.r,max(c.g,c.b)),.02);c=mix(c*c,mix(vec3(1.,.50,.14),vec3(1.,.78,.46),g),g<.45?.25:.85);
 float I=smoothstep(0.,.10,x)*smoothstep(1.,.93,x)*smoothstep(-.02,.25,s)*pow(1.-s,1.1)*(.5+1.5*h(i_+4.)*h(i_+4.))*smoothstep(1.4,2.6,l_/max(uRs,.02));
 float w0=mix(.0016,.0042,h(i_+9.5)*h(i_+9.5))*(1.-.65*s),m=max(w0,uPx*.8);vC=vec4(c*L*2.1,min(1.,I*min(1.,w0/m)));vE=aP.y;A+=vec2(-e.y,e.x)*aP.y*m*2.;gl_Position=vec4(A/vec2(uAsp,1.),0.,1.);}`;
 const FSD='in vec4 vC;in float vE;out vec4 o;uniform float uK;void main(){float e=1.-vE*vE,a=clamp(vC.a*e*e*uK,0.,1.);o=vec4(vC.rgb*a,a*.8);}';
 const FSAV='in vec2 uv;out vec4 o;uniform sampler2D uC;void main(){vec3 s=vec3(0.);for(int j=0;j<12;j++)for(int i=0;i<20;i++)s+=min(texture(uC,(vec2(i,j)+.5)/vec2(20.,12.)).rgb,vec3(4.));o=vec4(s/240.,1.);}';
 let p,pd,pa,av,mesh;const init=()=>{if(p)return;p=new Prog('portal',FS());pd=new Prog('portaldust',FSD,VSD);pa=new Prog('portalav',FSAV);av=new RT(1,1,1);const v=[],I=[],N=20;for(let i=0;i<=N;i++){const s=(i/N)**1.2;v.push(s,-1,s,1);if(i<N)I.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);}mesh=new Mesh(new Float32Array(v),[2],I);};
 const PAL=[[1,.30,.06],[1,.56,.20],[1,.84,.60]];
 const uni=(s,k)=>{const{f,c,D,rs}=s,F=F0,A_=[c[0]*ASP/F,c[1]/F,-1],d=V.norm(A_),pal=s.o.pal||PAL;return{uNx:POST.black,uN1:POST.black,uN2:POST.black,uInv:POST.black,uNoi:cloudTile(),uH:V.mul(d,D),uU:U.u,uV:U.v,uNd:U.n,uAx:[A_[0],A_[1],0],uF:F,uAsp:ASP,uRs:rs,uLin:1,uPa:pal[0],uPb:pal[1],uPc:pal[2],
  uZ:[c[0]*.5+.5,c[1]*.5+.5,min(.12,1.5*Math.log(HOLE.near(f-1)/D))*sstep(5084,5100,f)],uIn:D<1.6*rs?1:0,uOutR:HOLE.OUT,uSh:D<1.75*rs?9:Math.tan(Math.asin(min(.999,2.598*rs/D*Math.sqrt(1-rs/D)))),uLo:Math.log2(.95*64/TAU*max(D,rs)/rs*2/(F*H)*2),uW:[1e-4,1e-4,1,k],uCi:0,uMi:[0,0,F]};};
 const back=(cur,nxt)=>{const s=st();if(!s||NORIDER&&!s.home||JONLY)return[cur,nxt];init();const{f}=s,sm=VEILS.spell.small(cur.tex[0],'gp');gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);av.bind();fsq(pa,{uC:sm[1].tex[0]});
  if(s.rs>.02){nxt.bind();fsq(p,{...uni(s,glide5(5068,5100,f)),uT:s.T,uC:cur.tex[0],uC1:sm[0].tex[0],uC2:sm[1].tex[0],uAv:av.tex[0],uK:HOLE.glow(f)*(1-.62*sstep(5086,5108,f))*s.o.light,uG:[.55*glide5(5074,5127,f),1.5*glide5(5040,5110,f),s.o.dim*glide5(5030,5080,f),1]});[cur,nxt]=[nxt,cur];}
  cur.bind();gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);pd.use({uQ:[s.c[0]*ASP/F0*s.D,s.c[1]/F0*s.D,-s.D],uU:U.u,uV:U.v,uN:U.n,uF:f,uFk:F0,uAsp:ASP,uPx:1.4/H,uRs:s.rs,uSp:1+1.2*sstep(5050,5100,f),uC:sm[1].tex[0],uAv:av.tex[0],uK:s.o.light*(1-.7*sstep(5092,5112,f))});gl.bindVertexArray(mesh.vao);gl.drawElementsInstanced(gl.TRIANGLES,mesh.idx,gl.UNSIGNED_INT,0,5200);
  gl.bindVertexArray(null);gl.disable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return[cur,nxt];};
 const front=(target)=>{const s=st();if(!s)return;const k=sstep(5112,5122,s.f);if(k<=0)return;init();gl.bindFramebuffer(gl.FRAMEBUFFER,target||null);gl.viewport(0,0,OW,OH);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
  fsq(p,{...uni(s,1),uT:s.T,uC:POST.black,uC1:POST.black,uC2:POST.black,uAv:POST.black,uK:k,uG:[0,0,0,0]});gl.disable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);};
 {const g=JLIGHT.ground;JLIGHT.ground=function(...a){return back(...g.apply(this,a));};}
 {const b=AirLayer.prototype.build;AirLayer.prototype.build=function(...a){const r=b.apply(this,a),s=st();if(s){const k=1-sstep(5040,5080,s.f);for(const q of r)for(const e of q){e[3]*=k;e[7]*=k;}}return r;};}
 {const d=drawFlight;drawFlight=function(m,o){d(m,o);if(GAME.now)front(o&&o.target);};}
 {const d=drawRider;drawRider=function(...a){const s=!(JX&&JX.peek)&&a[0].kind==='rider2'?st():null;if(!s||s.f<=5034)return d(...a);const cam=a[1],C=HOLE.C;HOLE.C=V.add(cam.pos,M.dir(cam.w,V.mul(V.norm([s.c[0]*ASP/cam.F,s.c[1]/cam.F,-1]),s.D)));try{SPELLBEND.draw(d,a,s.f);}finally{HOLE.C=C;}};}
 return{A,Z,ON,on,st,uni,init};})();
// missed: the flight goes on, and only the portal takes her home
for(const[k,B,o]of[['train',624,{at:[.60,.40]}],['flowers',1440,{at:[.52,.40]}],['liner',2123,{at:[.42,.42]}],['plane',3262,{at:[.42,.36]}],['driver',4480,{at:[.52,.34]}]]){GAME.add('miss_'+k,{B,N:84});GAMEPORTAL.on('miss_'+k,{from:4,P:80,...o});}
