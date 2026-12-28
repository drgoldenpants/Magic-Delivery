# Proposal for 20_world.js (w2fix) and 12_air_mist.js: thin things in front of the sea of mist no longer break into dots.
# Try it on a built page: python3 l2/notes/harbour_mistfix.py page.html fixed.html   (each pair: old text, new text)
import sys
a,b=sys.argv[1:3];s=open(a).read()
R=[("if(d.w>0.&&d.w<.999){d.z=d.w<.5?0.:d.z/d.w;d.w=1.;}o=d;}","if(d.w>0.&&d.w<.999){if(d.w<.04)d.zw=vec2(0.);else d.z/=d.w;}o=d;}"),
(""" if(o.z>0.){float m=o.z,s=0.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){float z=texelFetch(uC,clamp(p+ivec2(i,j),ivec2(0),n),0).z;m=max(m,z);if(z<=0.)s=1.;}if(s>0.)o.z=m;}}`""","}`"),
("float z=texelFetch(uZ,ivec2(gl_FragCoord.xy),0).z,zz=z<=0.?2e4:z;","vec4 zw=texelFetch(uZ,ivec2(gl_FragCoord.xy),0);float z=zw.z,zz=z<=0.?2e4:z,sh=z<=0.?1.:clamp(zw.w,0.,1.);"),
("vec4 a=vec4(0.),b=vec4(0.);float w=0.;\n","vec4 a=vec4(0.),b=vec4(0.),a2=vec4(0.),b2=vec4(0.);float w=0.,w2=0.;\n"),
("if(zi<=0.)zi=2e4;float g=(e.x==1?f.x:1.-f.x)*(e.y==1?f.y:1.-f.y)*exp(-14.*abs(log(zi/zz)))+1e-5;a+=texelFetch(uA,p,0)*g;b+=texelFetch(uB,p,0)*g;w+=g;}a/=w;b/=w;",
 "if(zi<=0.)zi=2e4;float g0=(e.x==1?f.x:1.-f.x)*(e.y==1?f.y:1.-f.y),g=g0*exp(-14.*abs(log(zi/zz)))+1e-5,h=g0*exp(-3.*abs(log(zi/2e4)))+1e-5;vec4 A=texelFetch(uA,p,0),B=texelFetch(uB,p,0);a+=A*g;b+=B*g;w+=g;a2+=A*h;b2+=B*h;w2+=h;}a2/=w2;b2/=w2;a/=w;b/=w;if(z>0.&&w<.12){float hi=max(uEye.y,uEye.y+d.y*z),lo=min(uEye.y,uEye.y+d.y*z),dy=max(hi-lo,.01),t=uMist.y,un=lo>=t?0.:hi<=t?z:z*(t-lo)/dy,m=dy<.5?exp(-max(lo,0.)/uLow.y):uLow.y*(exp(-max(lo,0.)/uLow.y)-exp(-max(hi,0.)/uLow.y))/dy,k=(1.-exp(-(uMist.x*un+uLow.x*m*z)))/max(a2.a,.05),g=1.-smoothstep(.02,.12,w);k=min(k,1.);a=mix(a,a2*k,g);b=mix(b,b2*k,g);}if(sh<.999){a=mix(a2,a,sh);b=mix(b2,b,sh);}"),
("th=exp(-uHz*m*max(l,0.));","th=mix(1.,exp(-uHz*m*max(l,0.)),sh);")]
ZH="float zH(ivec2 p){ivec2 m=textureSize(uZ,0)-1;vec4 q;for(int i=0;i<4;i++){float z=texelFetch(uZ,min(2*p+ivec2(i&1,i>>1),m),0).z;q[i]=z<=0.?2e4:z;}return((p.x+p.y)&1)==0?min(min(q.x,q.y),min(q.z,q.w)):max(max(q.x,q.y),max(q.z,q.w));}\n"
R+=[("float ph(float c){return .42+.38*pow(max(c,0.),4.)",ZH+"float ph(float c){return .42+.38*pow(max(c,0.),4.)"),
("float z=textureLod(uZ,uv,0.).z;if(z<=0.)z=2e4;float mu=","float z=zH(ivec2(gl_FragCoord.xy));float mu="),
("uniform float uHz,uHh;layout(location=0)out vec4 o;layout(location=1)out vec4 v;\nvoid main(){","uniform float uHz,uHh;layout(location=0)out vec4 o;layout(location=1)out vec4 v;\n"+ZH+"void main(){"),
("float zi=textureLod(uZ,(vec2(p)+.5)/vec2(n),0.).z;if(zi<=0.)zi=2e4;","float zi=zH(p);")]
R=[(x,y.replace("float zi=textureLod","float zi=textureLod")) for x,y in R]
R=[(x,y.replace("uniform float uHz,uHh;","uniform vec2 uMist,uLow;uniform float uHz,uHh;")) for x,y in R]
R+=[("uHz:q.haze,uHh:A.HAZEH});","uHz:q.haze,uHh:A.HAZEH,uMist:[q.mist.k,q.mist.top],uLow:[q.low.k,q.low.top]});")]
for x,y in R:
    assert s.count(x)==1,(s.count(x),x[:60]);s=s.replace(x,y)
open(b,'w').write(s)
