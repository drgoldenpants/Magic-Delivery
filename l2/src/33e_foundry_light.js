// S3: the light in the hall. All that stands is filled into a grid of .75 m (how much of a cell is full, its colour, what glows); then the light at every point (1.5 m apart, 48 directions, three bounces) is gathered from it.
// Everything reads the same light: walls, machines, steam and she. uSH0-2: red, green, blue: mean light, and its direction (x,y,z). uVox: what can be seen there (for reflections).
F3.G={n:[96,48,544],c:.75,o:[-36,-1,6]};
const G_F3=`uniform highp sampler3D uVox,uSH0,uSH1,uSH2;
vec3 gx(vec3 p){return vec3((p.x+36.)/72.,(p.y+1.)/36.,(6.-p.z)/408.);}
const vec3 SKYL=vec3(.20,.34,.66);
// light from one direction, gathered along a cone: tn = width of the cone / way
vec4 cone(vec3 p,vec3 d,float tn,float t,float far){vec4 a=vec4(0.);for(int i=0;i<22&&t<far&&a.a<.97;i++){vec3 q=p+d*t;float w=max(tn*t,.75);vec3 g=gx(q);if(q.y>34.5||g.z>1.){a.rgb+=(1.-a.a)*SKYL*step(q.y,60.);a.a=1.;break;}if(abs(q.x)>36.||q.y<-1.||g.z<0.)break;vec4 s=textureLod(uVox,g,log2(w/.75));float k=1.-pow(1.-min(s.a,.999),w*.8/.75/max(1.,w/.75));a+=(1.-a.a)*vec4(s.rgb/max(s.a,.02)*k,k);t+=w*.8;}return a;}
struct Lt{vec4 r,g,b;};Lt lt(vec3 p){vec3 q=gx(p);Lt l;l.r=texture(uSH0,q);l.g=texture(uSH1,q);l.b=texture(uSH2,q);return l;}
vec3 irr(Lt l,vec3 n){vec3 m=vec3(l.r.x,l.g.x,l.b.x),d=vec3(dot(l.r.yzw,n),dot(l.g.yzw,n),dot(l.b.yzw,n));return max(m+2.*d,m*.12);}
vec3 mean3(vec3 p){vec3 q=gx(p);return vec3(texture(uSH0,q).x,texture(uSH1,q).x,texture(uSH2,q).x);}
// light of hot metal: 0 dull .. 1 white
vec3 hot(float t){t=clamp(t,0.,1.15);return vec3(14.*pow(t,1.6),6.6*pow(t,2.9),1.9*pow(t,5.));}
`;
const FS_F3GATHER=G_F3+`in vec2 uv;uniform float uZ;layout(location=0)out vec4 a;layout(location=1)out vec4 b;layout(location=2)out vec4 c;
void main(){vec3 p=vec3(uv.x*72.-36.,uv.y*36.-1.,6.-uZ*408.);vec4 A=vec4(0.),B=A,C=A;for(int i=0;i<48;i++){float y=1.-(2.*float(i)+1.)/48.,r=sqrt(1.-y*y),f=float(i)*2.399963;vec3 d=vec3(cos(f)*r,y,sin(f)*r);vec3 l=cone(p,d,.55,.55,130.).rgb;vec4 w=vec4(1.,d);A+=l.r*w;B+=l.g*w;C+=l.b*w;}a=A/48.;b=B/48.;c=C/48.;}`;
const FS_F3BOUNCE=G_F3+`in vec2 uv;uniform float uZ,uK;uniform highp sampler3D uEm,uAl;out vec4 o;void main(){vec3 q=vec3(uv,uZ);vec4 e=texture(uEm,q),l=texture(uAl,q);vec3 m=uK>0.?vec3(textureLod(uSH0,q,0.).x,textureLod(uSH1,q,0.).x,textureLod(uSH2,q,0.).x):vec3(0.);o=vec4(e.rgb+l.rgb*m*1.5*e.a,e.a);}`;
F3.tex3=(n,fmt,mips)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_3D,t);gl.texStorage3D(gl.TEXTURE_3D,mips?Math.floor(Math.log2(max(...n)))+1:1,fmt,...n);gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,mips?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);for(const a of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,a,gl.CLAMP_TO_EDGE);return t;};
// parts -> grid. Every triangle is strewn with points, each brings its share of area, colour and glow
F3.fill=parts=>{const{n,c,o}=F3.G,[nx,ny,nz]=n,N=nx*ny*nz,oc=new Float32Array(N),al=new Float32Array(N*3),em=new Float32Array(N*3),R=rng(5),cell=c*c;
 for(const p of parts){if(p.crane||/^(jet|pit|ladle|bath|bail|rope|crane)$/.test(p.id))continue;/* they move, their light is in F3.fires */const v=p.b.v,ix=p.b.i,at=p.at||[0,0,0,1],mv=p.move?p.move(1600):null;for(let a=0;a<at.length;a+=4)for(let t=0;t<ix.length;t+=3){const q=[0,1,2].map(k=>{const i=ix[t+k]*12;let P=[v[i],v[i+1],v[i+2]];if(mv)P=M.pt(mv,P);return[P[0]*at[a+3]+at[a],P[1]+at[a+1],P[2]+at[a+2]];}),i0=ix[t]*12,m=v[i0+10],h=(v[i0+11]+v[ix[t+1]*12+11]+v[ix[t+2]*12+11])/3,E=V.sub(q[1],q[0]),F=V.sub(q[2],q[0]),A=V.len(V.cross(E,F))/2,want=A/cell*5,k=floor(want+R());if(!k)continue;
   const w=A/want,B=F3.ALB[m]||[.1,.1,.1],G=F3.EMIT(m,h);for(let j=0;j<k;j++){let u=R(),s=R();if(u+s>1){u=1-u;s=1-s;}const X=floor((q[0][0]+E[0]*u+F[0]*s-o[0])/c),Y=floor((q[0][1]+E[1]*u+F[1]*s-o[1])/c),Z=floor((o[2]-(q[0][2]+E[2]*u+F[2]*s))/c);if(X<0||Y<0||Z<0||X>=nx||Y>=ny||Z>=nz)continue;const e=X+nx*(Y+ny*Z);oc[e]+=w;for(let g=0;g<3;g++){al[3*e+g]+=w*B[g];em[3*e+g]+=w*G[g];}}}}
 const e4=new Float32Array(N*4),a4=new Uint8Array(N*4);for(let i=0;i<N;i++){const a=oc[i];if(!a)continue;const k=min(1,a/cell);e4[4*i+3]=k;for(let g=0;g<3;g++){e4[4*i+g]=em[3*i+g]/a*k;a4[4*i+g]=clamp(al[3*i+g]/a)*255;}a4[4*i+3]=255;}return{e4,a4};};
F3.light=parts=>{const g=gl,{n}=F3.G,h=n.map(x=>x/2),{e4,a4}=F3.fill(parts),T={em:F3.tex3(n,g.RGBA16F),al:F3.tex3(n,g.RGBA8),vox:F3.tex3(n,g.RGBA16F,1),a:[0,1,2].map(()=>F3.tex3(h,g.RGBA16F)),b:[0,1,2].map(()=>F3.tex3(h,g.RGBA16F))};
 g.bindTexture(g.TEXTURE_3D,T.em);g.texSubImage3D(g.TEXTURE_3D,0,0,0,0,...n,g.RGBA,g.FLOAT,e4);g.bindTexture(g.TEXTURE_3D,T.al);g.texSubImage3D(g.TEXTURE_3D,0,0,0,0,...n,g.RGBA,g.UNSIGNED_BYTE,a4);
 const fb=g.createFramebuffer(),pg=new Prog('f3gather',FS_F3GATHER),pb=new Prog('f3bounce',FS_F3BOUNCE);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);let S=T.a;
 for(let k=0;k<3;k++){g.bindFramebuffer(g.FRAMEBUFFER,fb);for(let i=1;i<3;i++)g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+i,g.TEXTURE_2D,null,0);g.drawBuffers([g.COLOR_ATTACHMENT0]);g.viewport(0,0,n[0],n[1]);for(let z=0;z<n[2];z++){g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,T.vox,0,z);fsq(pb,{uEm:T.em,uAl:T.al,uSH0:S[0],uSH1:S[1],uSH2:S[2],uZ:(z+.5)/n[2],uK:k});}
  g.bindTexture(g.TEXTURE_3D,T.vox);g.generateMipmap(g.TEXTURE_3D);const O=S===T.a?T.b:T.a;g.viewport(0,0,h[0],h[1]);g.drawBuffers([0,1,2].map(i=>g.COLOR_ATTACHMENT0+i));for(let z=0;z<h[2];z++){for(let i=0;i<3;i++)g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+i,O[i],0,z);fsq(pg,{uVox:T.vox,uZ:(z+.5)/h[2]});if(z%16===15)g.finish();}S=O;}
 for(const t of[T.em,T.al,...(S===T.a?T.b:T.a)])g.deleteTexture(t);F3.LT={uVox:T.vox,uSH0:S[0],uSH1:S[1],uSH2:S[2]};
 // the same light for her: read back once, coarse
 const px=new Float32Array(h[0]*h[1]*4);F3.SH=[0,1,2].map(i=>{const o=new Float32Array(h[0]*h[1]*h[2]*4);g.bindFramebuffer(g.FRAMEBUFFER,fb);for(let q=1;q<3;q++)g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+q,g.TEXTURE_2D,null,0);g.drawBuffers([g.COLOR_ATTACHMENT0]);for(let z=0;z<h[2];z++){g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,S[i],0,z);g.readPixels(0,0,h[0],h[1],g.RGBA,g.FLOAT,px);o.set(px,z*px.length);}return o;});g.deleteFramebuffer(fb);};
// light at a point of the hall (hall metres): [red, green, blue], each [mean, x, y, z]
F3.at=p=>{const h=F3.G.n.map(x=>x/2),q=[(p[0]+36)/1.5-.5,(p[1]+1)/1.5-.5,(6-p[2])/1.5-.5].map((x,i)=>clamp(x,0,h[i]-1.001)),b=q.map(floor),f=q.map((x,i)=>x-b[i]);return F3.SH.map(o=>[0,1,2,3].map(c=>{let s=0;for(let k=0;k<8;k++){const w=(k&1?f[0]:1-f[0])*(k&2?f[1]:1-f[1])*(k&4?f[2]:1-f[2]);s+=w*o[4*(b[0]+(k&1)+h[0]*(b[1]+(k>>1&1)+h[1]*(b[2]+(k>>2))))+c];}return s;}));};
// what she needs of it at a place of the world: light from any direction of the world
F3.lightAt=P=>{const S=F3.at(M.pt(F3.HI,P));return d=>{const q=M.dir(F3.HI,d);return S.map(s=>max(s[0]+2*(s[1]*q[0]+s[2]*q[1]+s[3]*q[2]),.12*s[0]));};};
