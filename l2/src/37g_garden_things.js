// ---------- level 2, S7, the glass garden 7: dew on the panes, brass fountains, hanging baskets, valves and steam ----------
const PALMT=(()=>{const o={},K=KIT,T=K.M,P=PALM,B={m:T.brass},tr=M.tr,W=(...m)=>m.reduce((a,b)=>M.mul(a,b));
 // DEW: the panes seen from inside are misted, each a little different; it catches the light of the sky and the sun. Drawn once over the finished solid picture
 let dew=null;const DVS=`#version 300 es
precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aT;uniform mat4 uVP,uM;out vec3 vW,vN;out vec2 vT;void main(){vW=(uM*vec4(aP,1.)).xyz;vN=mat3(uM)*aN;vT=aT;gl_Position=uVP*vec4(vW,1.);}`;
 const DFS=()=>L2.glsl()+`in vec3 vW,vN;in vec2 vT;uniform sampler2D uD;layout(location=0)out vec4 oC;void main(){float d=length(vW-uEye),z=texelFetch(uD,ivec2(gl_FragCoord.xy),0).z;if(z>0.&&z<d-.12)discard;vec3 V=(uEye-vW)/d,N=normalize(vN);if(dot(N,V)<0.)N=-N;
 vec2 g=vec2(.625,1.6),c=floor(vT/g),f=fract(vT/g);float h=n2(c*7.31+.5),h2=n2(c*3.7+40.5),e=min(min(f.x,1.-f.x)*g.x,min(f.y,1.-f.y)*g.y),far=smoothstep(60.,12.,d);
 float m=.10+.16*h+.30*smoothstep(.72,.95,h2);m+=.22*smoothstep(.16,.0,e)*far+.16*smoothstep(.45,.0,f.y)*far;m*=.72+.56*n3(vW*.8);
 // drops that have run down leave clear streaks
 float s=n2(vec2(vT.x*16.,floor(vT.y*.35)));m*=1.-.55*smoothstep(.62,.80,s)*smoothstep(.0,.3,fract(vT.y*.35))*far;m*=mix(1.,1.7,pow(1.-abs(dot(N,V)),2.));m=clamp(m*.85,0.,.55)*smoothstep(190.,120.,d);
 float t=max(dot(-V,uSun),0.);vec3 L=l2amb(-N)*.72*vec3(.93,1.04,.95)+uSunC*(.030+.05*abs(dot(N,uSun))+.10*pow(t,5.)+.35*pow(t,40.));m*=l2cloud(d);oC=vec4(L*m,1.-m);}`;
 o.dew=(U,vp,near=true)=>{dew||=new Prog('s7dew',DFS(),DVS);if(!o.sk){const g=new KIT.Geo();for(let i=0;i<4;i++)g.add(PALMH.glass(i*40,i*40+40),M.id());const v=[];for(let i=0;i<g.v.length;i+=14)v.push(...g.v.slice(i,i+3),...g.v.slice(i+3,i+6),(i/14%4===0||i/14%4===3)?-g.v[i+2]:-g.v[i+2],o.arc(g.v[i],g.v[i+1]));o.sk=new Mesh(v,[3,3,2],g.i);}
  if(near){dew.use({...U,uM:P.B,uVP:vp});gl.disable(gl.CULL_FACE);o.sk.draw();}
  lat||=new Prog('s7lat',LFS(),DVS);lat.use({...U,uM:P.B,uVP:vp,uA:o.arcs()});gl.disable(gl.CULL_FACE);o.sk.draw();gl.bindVertexArray(null);};
 // THE LATTICE FROM AFAR: a bar thinner than a point of the picture would break into dots that dance. From 55 m on the panes carry it instead, worked out as the share of each point it covers; the bars themselves are left out from 80 m (LAT.bars), the ribs from 230 m (LAT.ribs)
 // near(e,l0,l1,R): does the part of the house from l0 to l1 come nearer than R to the eye e (as PALM.loc gives it)
 o.LAT={bars:80,ribs:230,near:(e,l0,l1,R)=>Math.hypot(max(l0-e[0],e[0]-l1,0),max(abs(e[1])-22,0),max(e[2]-170.5,0))<R};let lat=null;
 o.arcs=()=>{if(o.ar)return o.ar;const S=P.skin(1),A=[];S.forEach((q,i)=>{if(i&&i<S.length-1)A.push(o.arc(q[0],q[1]),[2,5,8,11,12,13,16,19,22,25].includes(i)?.09:.034);});while(A.length<60)A.push(1e6,.01);return o.ar=new Float32Array(A.slice(0,60));};
 const LFS=()=>L2.glsl()+`in vec3 vW,vN;in vec2 vT;uniform sampler2D uD;uniform vec2 uA[30];layout(location=0)out vec4 oC;
float per(float x,float p,float w,float f){x+=w*.5;vec2 e=vec2(x-f*.5,x+f*.5),q=floor(e/p)*w+min(e-floor(e/p)*p,vec2(w));return clamp((q.y-q.x)/f,0.,1.);}
void main(){float d=length(vW-uEye);if(d<55.)discard;float z=texelFetch(uD,ivec2(gl_FragCoord.xy),0).z;if(z>0.&&z<d-.4)discard;vec3 V=(uEye-vW)/d,N=normalize(vN);if(dot(N,V)<0.)N=-N;vec2 f=max(vec2(length(vec2(dFdx(vT.x),dFdy(vT.x))),length(vec2(dFdx(vT.y),dFdy(vT.y)))),vec2(1e-4))*1.3;
 float a=1.-per(vT.x,.625,.075,f.x),b=0.;for(int i=0;i<30;i++){float h=uA[i].y*.5;b+=max(0.,min(vT.y+f.y*.5,uA[i].x+h)-max(vT.y-f.y*.5,uA[i].x-h));}a*=1.-clamp(b/f.y,0.,1.);float k=smoothstep(55.,75.,d),r=per(vT.x,5.,.30,f.x)*smoothstep(180.,225.,d);float m=1.-(1.-(1.-a)*k)*(1.-r);if(m<.003)discard;
 float nl=max(dot(N,uSun),0.);vec3 L=vec3(.64,.75,.68)*(l2amb(N)+uSunC*nl*(nl>0.?l2sun(vW,N):0.));L=l2fog(L,vW);m*=l2cloud(d);oC=vec4(L*m,1.-m);}`;
 // length along the skin, so that the panes sit on the bars
 {const S=P.skin(1),A=[0];for(let i=1;i<S.length;i++)A.push(A[i-1]+Math.hypot(S[i][0]-S[i-1][0],S[i][1]-S[i-1][1]));o.arc=(x,y)=>{let b=0,e=1e9;S.forEach((q,i)=>{const d=Math.hypot(q[0]-abs(x),q[1]-y);if(d<e){e=d;b=A[i];}});return b;};}
 // FOUNTAIN: a brass stand of wheels that turns, a flower of brass leaves, eight thin jets
 o.fount=()=>{const g=new K.Geo();g.add(K.lathe([[.62,-.7],[.62,.05],[.70,.10],[.70,.20],[.50,.28],[.22,.36],[.13,.55],[.11,.95],[.17,1.02],[.11,1.10],[.10,1.45],[.20,1.55],[.62,1.72],[.86,1.95],[.90,1.98],[.84,1.97],[.55,1.80],[.18,1.68],[.09,1.9],[.07,2.25],[.12,2.32],[.05,2.42],[0,2.43]],{...B,seg:36,hard:34}));
  for(let i=0;i<12;i++){const a=i/12*TAU;g.add(K.sweep([[.10,1.52],[.38,1.62],[.74,1.80],[1.04,2.08],[1.10,2.24],[1.02,2.30]].map(q=>[cos(a)*q[0],q[1],sin(a)*q[0]]),K.rect(.10,.022,.006),{m:i%2?T.verdigris:T.brass,fix:[-sin(a),0,cos(a)],caps:1}));}
  for(let i=0;i<8;i++){const a=i/8*TAU;g.add(K.tube([[cos(a)*.60,.18,sin(a)*.60],[cos(a)*.82,.32,sin(a)*.82],[cos(a)*.90,.52,sin(a)*.90]],.028,{m:T.copper,seg:8}));}return g;};
 o.crown=()=>K.join(K.gear(40,.030,.07,8,'cross',{m:T.brass}),K.put(K.gear(22,.030,.06,5,'cross',{m:T.copper}),0,.10,0));
 // BASKET: hoops of brass on three chains, hung from the vault
 o.basket=()=>{const g=new K.Geo();for(const[r,y]of[[.62,0],[.56,-.22],[.40,-.40],[.18,-.50]])g.add(K.sweep(K.circle(r,28).map(q=>[q[0],y,q[1]]),K.rect(.030,.022,.004),{...B,closed:1,fix:[0,1,0]}));for(let i=0;i<14;i++){const a=i/14*TAU;g.add(K.tube([[.62,0],[.56,-.22],[.40,-.40],[.18,-.50]].map(q=>[cos(a)*q[0],q[1],sin(a)*q[0]]),.009,{...B,seg:5}));}
  for(let i=0;i<3;i++){const a=i/3*TAU;g.add(K.bar([cos(a)*.62,0,sin(a)*.62],[0,1.6,0],.014,.014,B));}g.add(K.lathe([[0,1.55],[.05,1.6],[.03,1.72],[.012,1.74]],{...B,seg:10}));g.add(K.bar([0,1.7,0],[0,14,0],.016,.016,{m:T.steel}));return g;};
 o.hang=[];for(let i=0;i<14;i++){const s=i%2?1:-1;o.hang.push([12+i*10.4,s*(5.6+1.1*hash1(i*3+1)),152.4+1.3*hash1(i*5+2),i]);}
 // watering: a brass main along each side with fine sprays that open one after the other; valve stands with a little steam at the wall
 o.stand=()=>{const g=new K.Geo();g.add(K.pipe([[0,-.3,0],[0,1.15,0]],.055,2,{m:T.copper}));g.add(K.lathe([[.05,1.1],[.12,1.14],[.13,1.30],[.09,1.38],[.03,1.40],[.03,1.60]],{...B,seg:18}));g.add(K.sweep(K.circle(.17,24).map(q=>[q[0],1.60,q[1]]),K.rect(.030,.030,.008),{m:T.enamel,closed:1,fix:[0,1,0]}));for(let i=0;i<4;i++){const a=i/4*PI*2;g.add(K.bar([0,1.6,0],[cos(a)*.17,1.6,sin(a)*.17],.016,.016,{m:T.enamel}));}return g;};
 // inlay of the ways: diamonds of turquoise glaze between small cream ones, a dark band at both sides
 o.inlay=c=>{const g=new K.Geo(),d=(x,z,a,b)=>g.quad([x-a,139.028,z],[x,139.028,z+b],[x+a,139.028,z],[x,139.028,z-b],{m:T.enamel,pl:[0,0],seed:hash1(z*3.1+x)});for(const s of[-1,1])for(let i=0;i<98;i++){const z=-1.2-i*1.62;if(c===0)d(s*7.05,z,.62,.70);else if(c===1){d(s*7.05,z,.30,.34);for(const q of[-.98,.98])d(s*7.05+q,z-.81,.17,.19);}else if(i%2===0)for(const q of[-1.52,1.52]){const x=s*7.05+q;g.quad([x-.10,139.026,z+.8],[x+.10,139.026,z+.8],[x+.10,139.026,z-2.44],[x-.10,139.026,z-2.44],{m:T.enamel,pl:[.2,.4],seed:hash1(i+q)});}}return g;};
 // a machine that waters by itself: tank of copper on wheels, a clockwork in front, a swinging arm with a rose. It rolls slowly along the way
 o.cart=()=>{const g=new K.Geo(),at=(q,...m)=>g.add(q,W(...m));at(K.lathe([[0,-.85],[.30,-.84],[.44,-.74],[.47,-.6],[.47,.6],[.44,.74],[.30,.84],[0,.85]],{m:T.enamel,seg:28,hard:30}),tr(0,1.12,0),M.rx(PI/2));for(const z of[-.6,-.2,.2,.6])at(K.lathe([[.468,-.03],[.492,-.03],[.492,.03],[.468,.03]],{...B,seg:28}),tr(0,1.12,z),M.rx(PI/2));at(K.lathe([[.16,0],[.16,.16],[.20,.17],[.20,.22],[.05,.26],[.04,.34],[0,.35]],{...B,seg:18}),tr(0,1.55,.35));for(const s of[-1,1])g.add(K.bar([s*.36,.62,-1.0],[s*.36,.62,1.0],.06,.09,{m:T.enamel}));for(const z of[-.6,.6])g.add(K.bar([-.52,.42,z],[.52,.42,z],.05,.05,{m:T.steel}));at(K.gauge?K.gauge(.16):K.ball(.1,B),tr(0,1.3,.90));g.add(K.pipe([[0,1.5,-.4],[0,2.15,-.4],[0,2.35,-.4]],.045,2,{m:T.copper}));return g;};
 o.arm=()=>{const g=new K.Geo();g.add(K.tube([[0,0,0],[.5,.42,0],[1.15,.50,0],[1.6,.28,0]],.032,{m:T.copper,seg:10}));g.add(K.lathe([[.03,0],[.13,.16],[.14,.19],[0,.21]],{...B,seg:18}),W(tr(1.6,.28,0),M.rz(-2.2)));g.add(K.ball(.085,{...B,seg:14}));return g;};
 o.cartwheel=()=>K.gear(36,.0245,.07,8,'cross',{m:T.brass});
 o.jets=[62,99,136];
 return o;})();
