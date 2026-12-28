// Sky, mist sea and air of the key picture l2/key/S5.jpg (picture 2930), as a start for the common air. Only notes: nothing here is built in.
// D(r,g,b) is level 1's G_D (scene value for an 8-bit display colour), fbm2, n2, R2 are G_NOISE. Sun colour uSunC = (6.4, 4.05, 2.25). Finish: exp .5, bloom .085, th 2.6, vig .2, sat 1.
// uSun there: azimuth 70, height 3 degrees; everything hangs on uSun, so it follows the common sun. uMist = 120.

vec3 skyCol(vec3 d,float hz){float y=max(d.y,0.),m=dot(d,uSun),az=dot(normalize(vec2(d.x,d.z)+1e-5),normalize(uSun.xz)),w=az*.5+.5;
 vec3 zen=mix(D(70.,96.,136.),D(98.,128.,164.),w),mid=mix(D(140.,142.,172.),D(226.,186.,176.),w*w),low=mix(D(186.,158.,176.),D(253.,212.,152.),pow(w,2.5));
 vec3 c=mix(low,mid,smoothstep(0.,.16,y));c=mix(c,zen,smoothstep(.08,.62,y));
 c+=vec3(1.5,.72,.26)*pow(max(m,0.),7.)*.42+vec3(4.,2.3,1.)*pow(max(m,0.),70.)*.55+vec3(16.,11.,6.)*pow(max(m,0.),900.)+step(.99995,m)*vec3(90.,66.,40.);
 // long thin clouds, lit from below
 vec2 q=d.xz/(d.y+.10);if(d.y>0.){float a=fbm2(q*vec2(.55,1.5)+3.,5),b=fbm2(q*vec2(1.6,5.)+9.,4),r1=fbm2(q*vec2(6.,15.)+b*2.,3),k=smoothstep(.46,.78,a*.70+b*.30+.16*(r1-.45))*smoothstep(.015,.10,d.y)*(1.-smoothstep(.55,.9,d.y));vec3 cc=mix(mix(D(164.,146.,178.),D(238.,172.,158.),w),D(255.,214.,168.),smoothstep(.35,.62,b)*.8*w)*(1.+2.*pow(max(m,0.),10.));c=mix(c,cc,k*.72);}
 return c;}
float bil(vec2 p,int n){float a=.55,s=0.;for(int i=0;i<n;i++){float v=abs(2.*n2(p)-1.);s+=a*(1.-(1.-v)*(1.-v));p=R2*p*2.07+17.;a*=.46;}return s;}
float mh(vec2 p){float a=fbm2(p*.0034+2.,3),c=smoothstep(.30,.62,a);p+=9.*vec2(n2(p*.02),n2(p*.02+9.));return uMist-14.+34.*(a-.30)+(5.+13.*c)*(bil(p*.0105+7.,5)-.35);}
vec3 mistCol(vec3 p,vec3 d,float t){float e=max(1.1,t*.006);float h=mh(p.xz);vec3 n=normalize(vec3(h-mh(p.xz+vec2(e,0.)),e*.75,h-mh(p.xz+vec2(0.,e))));float nl=dot(n,uSun),m=dot(d,uSun);float hh=mh(p.xz+uSun.xz*26.)-h,hh2=mh(p.xz+uSun.xz*70.)-h,sh=exp(-max(hh-3.,0.)*.16-max(hh2-8.,0.)*.09);
 float lo=smoothstep(-10.,10.,h-uMist);vec3 amb=mix(D(118.,112.,150.),D(190.,168.,184.),lo*.75+.25*n.y);return amb*.92+uSunC*vec3(.95,.72,.55)*(.34*smoothstep(-.25,.75,nl)*sh)+uSunC*vec3(1.,.62,.36)*pow(max(m,0.),6.)*.20*(.35+.65*sh);}

// light of the sky for a normal, and the air before a thing at the world place w
vec3 skyLight(vec3 n){float w=dot(normalize(n+vec3(0.,.001,0.)),uSun)*.5+.5;vec3 up=mix(D(122.,136.,176.),D(226.,190.,176.),w*w)*.85,dn=mix(D(116.,112.,146.),D(208.,172.,160.),w)*.66;return mix(dn,up,smoothstep(-.7,.7,n.y));}
vec3 airTo(vec3 c,vec3 w){vec3 r=w-uEye;float t=length(r);vec3 d=r/t;float m=max(dot(d,uSun),0.);
 // thin haze everywhere, thick below the top of the mist
 float y0=uEye.y-uMist,y1=w.y-uMist,H=9.;float a=max(y0,-30.),b=max(y1,-30.);float k=abs(b-a)<.5?exp(-max(a,b)/H):(exp(-min(a,b)/H)-exp(-max(a,b)/H))*H/abs(b-a);float od=t*(.00026+.045*min(k,4.)*smoothstep(26.,-6.,y1));
 float T=exp(-od);vec3 hz=mix(skyCol(normalize(vec3(d.x,.02+max(d.y,0.)*.4,d.z)),0.)*.80,mistCol(vec3(w.x,uMist,w.z),d,t),smoothstep(30.,-2.,y1));hz=min(hz,vec3(7.));return c*T+hz*(1.-T);}
