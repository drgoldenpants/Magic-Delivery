// ---------- S2, the canal: skins of quay stone, cobbles and water. They go over the common material text and touch only what lies in the canal's own place ----------
L2.MATERIAL=L2.MATERIAL.replace('void material(','void material0(')+`
uniform vec4 uCnB;   // the paddle boat: place x z, way x z
float cnF(vec3 p){return n3(p)*.53+n3(p*2.03+7.)*.29+n3(p*4.1+3.)*.18;}
// blocks of stone lx long and ly high, laid in bond: x tone of the block, y how deep in the joint, zw slope of its edge
vec4 cnBlock(vec2 uv,float lx,float ly,float j){float aa=1.-smoothstep(.30,1.0,max(length(dFdx(uv/vec2(lx,ly))),length(dFdy(uv/vec2(lx,ly)))));float r=floor(uv.y/ly);vec2 q=vec2(uv.x/lx+.5*mod(r,2.)+.13*sin(r*2.7),uv.y/ly),c=floor(q),f=(fract(q)-.5)*vec2(lx,ly),h=vec2(lx,ly)*.5-abs(f);float t=h12(ivec2(c)+ivec2(4000));vec2 e=vec2(1.-smoothstep(j*.3,j*1.6,h.x),1.-smoothstep(j*.3,j*1.6,h.y));return vec4(mix(.5,t,aa),(1.-smoothstep(j*.25,j*.8,min(h.x,h.y)))*aa,sign(f)*e*aa);}
void material(int id,vec3 lp,vec3 wp,vec2 uv,float seed,float dist,inout Surf s){material0(id,lp,wp,uv,seed,dist,s);
 if(wp.x<-215.||wp.x>345.||wp.z<-830.||wp.z>-195.)return;float near=smoothstep(70.,12.,dist),mid=smoothstep(220.,40.,dist);
 if(id==${L2.M.stone}&&wp.y<17.){vec3 n0=s.n;bool wall=abs(n0.y)<.5;vec2 q=wall?vec2(uv.x,wp.y):uv;vec4 b=cnBlock(q,wall?1.24:1.6,wall?.52:.9,.030);float g=cnF(wp*1.7),f=n3(wp*9.);
  vec3 c=mix(vec3(.170,.155,.140),vec3(.105,.098,.098),b.x)*(.62+.75*g)*(.86+.28*f);c*=mix(1.,.35,b.y*mid);
  if(wall){float y=wp.y,w=.75+.5*n3(vec3(uv.x*.7,3.,seed)),wet=1.-smoothstep(w,w+.7,y),run=smoothstep(.55,.8,n3(vec3(uv.x*2.3,y*.16,7.)))*smoothstep(3.9,1.,y);/* wet and green at the water's edge, dark runs below the coping */
   c=mix(c,c*vec3(.50,.52,.50),run*.7);c=mix(c,mix(vec3(.030,.045,.030),vec3(.045,.075,.032),g),wet*.85*smoothstep(-.4,.5,y));s.rough=mix(.82,.28,max(wet,run*.5));vec3 t=normalize(cross(vec3(0.,1.,0.),n0));s.n=normalize(n0+(t*b.z+vec3(0.,1.,0.)*b.w)*.45*near+(f-.5)*.25*near*t);}
  else{float w=smoothstep(.42,.60,g),pu=.8*smoothstep(.60,.70,cnF(wp*.42+11.))*smoothstep(75.,20.,dist);/* wet stones, and puddles that lie in the hollows */s.rough=mix(.78,mix(.62,.30,near),w);c*=mix(1.,.74,w);s.coat=.35*w*near;c=mix(c,c*.35,pu);s.rough=mix(s.rough,.07,pu);s.coat=max(s.coat,pu);s.n=normalize(mix(s.n,vec3(0.,1.,0.),pu));}
  s.alb=c;s.ao*=mix(1.,.55,b.y*mid);}
 if(id==${L2.M.linen}&&wp.y<4.){/* oiled canvas over the barges: folds, seams, darker where it hangs */float f=n3(vec3(uv*vec2(1.1,3.2),seed*9.)),g=cnF(wp*1.3);s.alb=mix(vec3(.060,.070,.050),vec3(.120,.105,.070),g)*(.55+.8*f);s.alb*=1.-.5*(1.-smoothstep(.02,.05,abs(fract(uv.x*1.05)-.5)))*near;s.rough=mix(.75,.42,f);vec3 q=vec3(n3(wp*3.1),n3(wp*3.1+5.),n3(wp*3.1+9.))-.5;s.n=normalize(s.n+q*.9*near);}
 if(id==${L2.M.water}&&abs(wp.y)<.3){vec2 q=wp.xz,g=vec2(0.);float patch_=cnF(vec3(q*.045,uT*.05)),calm=mix(.45,1.35,smoothstep(.32,.62,patch_));vec2 w=q+.5*vec2(n3(vec3(q*.35,uT*.22)),n3(vec3(q*.35+9.,uT*.22)));
  for(int i=0;i<8;i++){float fi=float(i),k=.55*pow(1.62,fi),a=1.1+sin(fi*2.3)*1.15,z=dot(w,vec2(cos(a),sin(a)))*k+uT*sqrt(9.8*k)*.55+fi*1.7;g+=vec2(cos(a),sin(a))*cos(z)*(.017+.0060*fi)*smoothstep(.55,.12,dist*k*.0035);}
  // wake of the boat: two arms of short waves and the beaten water between them
  vec2 bo=q-uCnB.xy;float a=8.-dot(bo,uCnB.zw),b=dot(bo,vec2(-uCnB.w,uCnB.z)),wh=0.;if(a>0.&&a<90.&&abs(b)<30.){float e=abs(b)-.6-.33*a,fa=exp(-a*.030),ar=exp(-e*e*.55)*fa;g+=(vec2(-uCnB.w,uCnB.z)*sign(b)*.94-uCnB.zw*.33)*cos(e*4.6+a*.9)*.26*ar;g+=uCnB.zw*cos(a*1.9)*.10*fa*smoothstep(1.,-1.5,e);wh=smoothstep(6.,9.,a)*exp(-(a-8.)*.055)*smoothstep(1.9,.9,abs(abs(b)-2.3))*smoothstep(.42,.62,n3(vec3(q*1.7,uT*1.3))*.6+n3(vec3(q*4.7,uT*2.1))*.4);}
  s.n=normalize(vec3(g.x*calm,1.,g.y*calm));s.rough=.07+.10*smoothstep(20.,160.,dist);s.alb=vec3(.135,.190,.195);s.metal=1.;/* shows a little more than water does: the lamps shall be seen in it */s.mir=1.;if(wh>0.){s.alb=mix(s.alb,vec3(.55,.60,.62),wh*.8);s.metal=1.-wh*.8;s.rough=mix(s.rough,.7,wh);s.mir=1.-wh*.8;}}
 // the paint of train and boats: deep red, and teal where the seed is high
 if(id==${L2.M.paint}&&uTint.r+uTint.g+uTint.b>2.99)s.alb*=seed>.6?vec3(.035,.200,.195):vec3(.300,.030,.022);
 // what stands at the water is wet and green below, glistening above
 if((id==${L2.M.wood}||id==${L2.M.iron}||id==${L2.M.steel}||id==${L2.M.paint})&&wp.y<3.9&&wp.y>-2.5){float q=n3(vec3(wp.x*1.1,wp.y*.4,wp.z*1.1)),w=1.-smoothstep(.5+.5*q,1.3+.7*q,wp.y),r=smoothstep(.50,.72,n3(vec3(wp.x*3.1,wp.y*.22,wp.z*3.1)))*smoothstep(3.9,1.5,wp.y);s.alb*=1.-.45*max(w,r);s.alb=mix(s.alb,mix(vec3(.020,.036,.018),vec3(.040,.070,.026),q),w*.75*smoothstep(-.3,.4,wp.y));s.rough=mix(s.rough,.22,max(w,r*.8));s.metal*=1.-w;s.coat=max(s.coat,.8*max(w,r));}
 if(id==${L2.M.water}&&abs(s.n.y)<.5){s.mir=0.;s.rough=.12;s.alb=vec3(.012,.016,.022);}}`;
