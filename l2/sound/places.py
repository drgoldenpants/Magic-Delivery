#!/usr/bin/env python3
"""places.py - the sounds of the places in level 2: lamps, tram, water, bridge, railway, foundry, wheels, propellers, whale, garden, clock. Computed from noise and tones, no recording.
Where a thing is (metres and side, seen from the eye) comes from way.mjs, so loudness and side follow the way; what strikes keeps the pictures of l2/notes/beat.md.
Levels: dB of the thing at its distance `ref`; twice as far is 6 dB less. run.py lays all this under the music. python3 l2/sound/places.py -> a report, and places.wav if a folder is given."""
import json,subprocess,tempfile
from instr import *
from beat import STROKE
HERE=Path(__file__).resolve().parent; FPS=30; N=5400; PX=SR//FPS; LEN=N*PX; TAIL=int(1.5*SR); BUS={k:np.zeros((LEN+TAIL,2)) for k in ('open','hall')}
with tempfile.TemporaryDirectory() as d: subprocess.run(['node',str(HERE/'way.mjs'),d+'/w.json'],check=True); W=json.loads(Path(d+'/w.json').read_text())
X=np.arange(len(W['speed']))*W['step']; SPEED=np.array(W['speed']); GATE=W['gates']
def dist(s,n): return np.interp(n,X,[q[0] for q in W['s'][s]])
def side(s,n): return np.clip(np.interp(n,X,[q[1] for q in W['s'][s]])*.85,-1,1)
def pics(a,b): return a+np.arange(int((b-a)*PX))/PX
def nz(sec_or_n,seed,lo,hi): return band(np.random.default_rng(seed).standard_normal(int(sec_or_n)),lo,hi)
def curve(n,pts): return np.interp(n,[p[0] for p in pts],[p[1] for p in pts])
def bed(x,a,pts,pan=0.,bus='open'):                              # a lasting sound from picture a; pts: (picture, dB rms)
    n=a+np.arange(len(x))/PX; g=db(curve(n,pts))*np.minimum(1,np.minimum(n-a,n[-1]-n)/6); y=x/(rms(x)+1e-12)*(g if x.ndim==1 else g[:,None]); BUS[bus][int(a*PX):int(a*PX)+len(x)]+=place(y,pan) if x.ndim==1 else y
def src(x,a,name,level,ref,bus='open',far=1.,fade=20):           # a lasting sound that comes from a thing of the way; it gets duller with the distance
    n=a+np.arange(len(x))/PX; d=dist(name,n); k=np.minimum(1,ref/d)**far; y=x/(rms(x)+1e-12); dull=band(y,0,1400,1); w=np.clip(k,0,1)**.5; y=(y*w+dull*(1-w))*k*db(level)*np.minimum(1,np.minimum(n-a,n[-1]-n)/fade); BUS[bus][int(a*PX):int(a*PX)+len(x)]+=place(y,side(name,n))
def ev(x,n,level,name=None,ref=20.,pan=0.,bus='open',w=.05):     # a single sound at picture n; level: its loudest 50 ms
    if name: level=level+20*np.log10(min(1,ref/float(dist(name,n)))); pan=float(side(name,n))
    x=x*(db(level)/(loudest(x,w)+1e-12)); x=place(x,pan) if x.ndim==1 else x; i=int(round(n*PX)); a=max(0,-i); b=min(len(x),LEN+TAIL-i)
    if b>a: BUS[bus][i+a:i+b]+=x[a:b]
# ---- stuff things are made of
def puff(sec,lo,hi,seed,attack=.012): t=T(sec); return ends(nz(len(t),seed,lo,hi)*np.minimum(1,t/attack)*np.exp(-t/(sec*.28)),.001,.03)
def clank(f,sec,seed,dull=1.): t=T(sec); r=np.random.default_rng(seed); x=sum(g*np.exp(-t/(d*dull))*np.sin(TAU*f*q*(1+r.uniform(-.02,.02))*t+r.uniform(0,6)) for q,g,d in ((1,1.,.11),(1.71,.6,.08),(2.63,.5,.06),(3.9,.35,.04),(5.7,.2,.02))); k=int(.025*SR); x[:k]+=.7*band(r.standard_normal(k),300,3500)*np.exp(-np.arange(k)/SR/.004); return ends(x,.0008,.04)
def drops(sec,rate,lo,hi,seed,long=.03):                         # water: many small bubbles, each a short tone that slides up
    r=np.random.default_rng(seed); n=int(sec*SR); x=np.zeros(n+SR//2)
    for _ in range(int(rate*sec)):
        f=np.exp(r.uniform(np.log(lo),np.log(hi))); d=long*(600/f)**.5*r.uniform(.6,1.5); t=np.arange(int(5*d*SR))/SR; i=int(r.uniform(0,n)); y=np.sin(TAU*f*(t+t*t*r.uniform(.5,3)))*np.exp(-t/d)*np.minimum(1,t/.002)*r.random()**2; e=min(len(y),len(x)-i); x[i:i+e]+=y[:e]
    return ends(x[:n],.002,min(.06,sec*.2))
def creak(sec,f0,f1,seed):                                       # wood, rope or plates under load: many small slips
    t=T(sec); f=np.interp(t/sec,(0,.5,1),(f0,f1,f0*.9))*(1+.12*wander(len(t),7,seed,-1,1)); ph=np.cumsum(f)/SR; x=(ph%1.)**6; r=np.random.default_rng(seed+1); y=sum(g*band(x-x.mean(),q*.93,q*1.07) for q,g in ((330,1.),(620,.8),(1150,.6),(2100,.3))); return ends(y*np.sin(np.pi*t/sec)**.6*(.5+.5*wander(len(t),11,seed+2)),.01,.05)
def whoosh(sec,lo,hi,seed): t=T(sec); u=np.sin(np.pi*t/sec)**2; return ends(sweep(np.random.default_rng(seed).standard_normal(len(t)),lo+(hi-lo)*u,1.3,8)*u,.01,.05)
def drone(a,b,rate,seed,parts=9):                                # an airscrew: rate(n) = blades a second
    n=pics(a,b); r=rate(n); ph=TAU*np.cumsum(r)/SR; x=sum(np.sin(k*ph+k*k*.7)/k**.75 for k in range(1,parts+1)); h=nz(len(n),seed,180,1500)*(.55+.45*np.cos(ph)); return x*.5+h/rms(h)*.55
# ---- one after the other
def air():
    n=pics(0,N); v=np.interp(n,X,np.convolve(np.pad(SPEED,4,mode='edge'),np.ones(9)/9,'valid')); w=np.random.default_rng(11).standard_normal((len(n),2)); x=sweep(w,170+v*17,1.7,6); x/=rms(x); gust=.72+.28*wander(len(n),.6,12); g,o=GATE['garden']
    into=curve(n,((GATE['hall'][0]-5,0),(GATE['hall'][0]+25,-5),(GATE['hall'][1]-25,-5),(GATE['hall'][1]+10,0),(GATE['tower'][0]-5,0),(GATE['tower'][0]+25,-4),(GATE['tower'][1]-25,-4),(GATE['tower'][1]+10,0),(g-6,0),(g+14,-13),(o-14,-13),(o+6,0),(5250,0),(5399,-6)))
    y=x*(db(-46.5+24*np.log10(np.maximum(v,7)/13)+into)*gust)[:,None]; BUS['open'][:LEN]+=y
    f=nz(len(n),13,140,1100)*np.maximum(0,np.sin(TAU*np.cumsum(8.5+4*wander(len(n),1.3,14))/SR))**2*wander(len(n),2.2,15)**1.5; BUS['open'][:LEN]+=place(f/rms(f)*db(-49+22*np.log10(np.maximum(v,7)/13)+into),.05)       # her dress and the ribbons
    for i,(q,l) in enumerate(((GATE['hall'][0],-27),(GATE['hall'][1],-29),(GATE['tower'][0],-26),(GATE['tower'][1],-25),(g,-27),(o,-26))): ev(whoosh(.9,160,900,20+i),q-13,l)                                     # in and out: the air changes
def roofs():
    x=nz(pics(0,420).size,30,2200,7500)*(1-.35*wander(pics(0,420).size,13,31)); src(x,0,'lamp',-33,3.,far=1.2); hum=np.sin(TAU*146.8*T(14))+.4*np.sin(TAU*293.7*T(14)); src(hum[:int(420*PX)],0,'lamp',-41,3.,far=1.2)              # her lamp: gas hisses, the glass sings very softly
    for i in range(18): ev(tick(i,i%5),20+i*(4+i*.25),-37,'box',4.)                                                      # the box of clockwork
    for i,k in enumerate(range(300,640,34)): s=(-1)**i; m=int(70*PX); u=np.linspace(-1,1,m); y=nz(m,33+i,1800,6500)*(1/(1+(u*3.2)**2)); BUS['open'][int((k-35)*PX):int((k-35)*PX)+m]+=place(y/rms(y)*db(-42),s*(.25+.6*np.exp(-(u*2)**2)))      # the lamps of the street, left and right
    for i in range(4): ev(creak(.8,24,40,40+i),(150,236,420,540)[i],-41,pan=(-.6,.5,.7,-.5)[i])                          # weather vanes and signs
    t0,t1=280,632; P=pics(t0,t1)
    y=np.zeros(len(P))
    for j,q in enumerate(range(t0,t1,8)): z=puff(.30,170 if j%4 else 130,1500 if j%4 else 1900,50+j%7)*(1 if j%4 else 1.5); i=int((q-t0)*PX); e=min(len(z),len(y)-i); y[i:i+e]+=z[:e]
    r=nz(len(P),58,55,260)*(1+.4*np.sin(TAU*P/32)); src(y/rms(y)+.56*r/rms(r),t0,'tram',-29.5,11.)                      # the steam tram: four puffs a turn
    for q in (384,392): ev(struck(81,1.2,((1,1.,.35),(2.4,.4,.2),(3.9,.2,.1)),7,.05),q,-22,'tram',11.)                 # its bell, twice, an a: she is coming
def canal():
    n=pics(575,1290); r=nz(len(n),70,220,1300)*(.35+.65*wander(len(n),2.4,71)); x=r/rms(r)+1.1*(lambda q:q/rms(q))(drops(len(n)/SR,26,320,1300,72)); src(x,575,'water',-32,6.5)
    for b,c in (('bridge1',780),('bridge2',1075)):                                                                        # under an arch: the water sounds back from the stone, the open air goes away
        m=int(50*PX); u=np.linspace(-1,1,m); z=nz(m,73+c,130,420)+.8*band(drops(m/SR,60,350,900,74+c),200,1200)*6; BUS['hall'][int((c-25)*PX):int((c-25)*PX)+m]+=place(z/rms(z)*db(-27)*np.cos(u*np.pi/2)**2,0.)
        for i in range(5): ev(drops(.3,14,900,2200,76+i+c,.05),c-14+i*7+(i*i)%4,-38,pan=(-.6,.5,.1,-.3,.7)[i],bus='hall')
    for i in range(23):                                                                                                    # the boat: a blade meets the water every 16
        q=752+16*i; ev(puff(.42,260,1500,90+i%6,.05)+.7*drops(.42,70,300,900,95+i%6)[:int(.42*SR)],q,-26,'boat',11.); ev(puff(.5,110,600,100+i%4,.03),q+8,-33,'boat',11.)
    n=pics(864,1300); r=nz(len(n),110,70,420); r=r/rms(r)+.25*(lambda q:q/rms(q))(nz(len(n),111,1600,3800)*(.5+.5*np.sin(TAU*n/2.3))); src(r,864,'railway',-29,25.)
    for q in range(864,1300,32): [ev(clank(210,.4,120+j),q+4*j,-28,'railway',25.) for j in (0,1)]                          # the hanging railway over the joints
    n=pics(960,1152); r=nz(len(n),130,45,190); g=creak(len(n)/SR,16,21,131); src(r/rms(r)+.5*g/rms(g),960,'swing',-31,30.,fade=10)
    ev(clank(150,.7,132),960,-28,'swing',30.)
    for q in range(976,1152,16): ev(clank(118,.5,133+q%3,1.4),q,-29,'swing',30.)                                           # teeth of its ring
    ev(hammer(1.6,1.3,134),1152,-19,'swing',30.,bus='hall'); ev(puff(1.1,500,4200,135,.05),1158,-31,'swing',30.)
    for i,q in enumerate(range(840,970,32)): ev(puff(1.,450,4200,136+i%3,.09),q,-27,'lock',12.,pan=0.)                    # the lock houses let off steam, one after the other
def foundry():
    a,b=1235,1890; n=pics(a,b); f=nz(len(n),150,45,330)*(.75+.25*wander(len(n),3,151)); f/=rms(f); c=nz(len(n),152,900,4200)*wander(len(n),9,153)**4; bed(f+.10*c/rms(c),a,((a,-46),(1275,-35),(1400,-31),(1560,-28),(1700,-30),(1832,-35),(b,-50)),bus='hall')     # fire
    n=pics(1250,1700); g=drops(len(n)/SR,22,70,240,154,.06); src(g,1250,'river',-31,5.5,'hall')                          # the glowing river, thick and slow
    n=pics(1300,1760); y=nz(len(n),155,120,900)*(.8+.2*np.sin(TAU*n/48)); src(y,1300,'furnace',-28,26.,'hall')
    for q in range(1248,1889,32):
        A=(q-1248)%64==0
        if not A and q>1856: continue
        for j in ((0,2,4) if A else (1,3,5)): ev(hammer(1.05-.04*j,1.25,160+j),q,-18.5,'hammer%d'%j,14.,'hall' if j>1 else 'open'); ev(puff(.8,700,4600,170+j,.09),q+4+j,-31,'hammer%d'%j,14.)
        if q>1500: ev(clank(330 if A else 290,.8,180+q%5,2.2),q,-29,'hammer%d'%(2 if A else 3),14.,'hall')
    n=pics(1536,1700); y=nz(len(n),190,60,420)*(.7+.3*wander(len(n),6,191)); s=nz(len(n),192,2500,9000)*wander(len(n),16,193)**5; src(y/rms(y)+.38*s/rms(s),1536,'ladle',-25,12.,'hall',fade=12)                          # the ladle pours: a heavy stream, sparks
    ev(creak(1.5,14,22,194),1500,-29,'ladle',12.,'hall')
    n=pics(1690,1850); y=nz(len(n),195,90,700)*(.7+.3*np.sin(TAU*n*11/30)); bed(y,1690,((1690,-46),(1770,-30),(1830,-33),(1850,-44)),0.,'hall')                                                    # the rolling mill under the open roof
def engine():
    a,b=1960,2700; n=pics(a,b); r=nz(len(n),200,34,120)*(.7+.3*np.sin(TAU*(n-1952)/96)); bed(r,a,((a,-48),(2060,-36),(2300,-29),(2600,-28),(2675,-32),(b,-46)),bus='hall')
    for i,(w,r) in enumerate(W['wheels']):                                                                                   # every wheel of more than 8 m has its voice, the greater the lower; a tooth comes home every 16
        f=72*(31/r)**.65; big=r>15; w='wheel_'+w
        for q in range(2000,2700,16):
            if dist(w,q)<62: ev(clank(f*(1+.02*((q//16)%3)),.55,210+i*3+(q//16)%3,1.7),q+(0 if big else 8),-27 if big else -31,w,24.,'hall')
        n=pics(2010,2690); d=dist(w,n)
        if big: h=nz(len(n),230+i,f*2.6,f*7)*(.6+.4*np.sin(TAU*n/16+i)); src(h,2010,w,-37,24.,'hall',far=1.3)
    ev(whoosh(1.5,60,420,249),2296-23,-21,bus='hall')                                                                       # through between two spokes of the great wheel
    for i,q in enumerate(range(2016,2312,8)):                                                                               # the nave: two rows of twelve engines, one of them at its dead point every 8
        g=float(np.interp(q,(2016,2064,2240,2312),(-12,0,0,-12))); x=clank(84+7*(i%3),.4,232+i%4,1.6)+.5*puff(.4,120,900,236+i%4,.02); ev(x,q,-27+g+(2 if i%6==0 else 0),pan=(-.7,.7)[i%2],bus='hall')
    for i,q in enumerate(range(2048,2690,48)): ev(puff(.9,350,3000,240+i%5,.06),q,-31,pan=(-.6,.6)[i%2],bus='hall')         # cylinders let go their steam
    for q in range(2048,2700,192): ev(whoosh(1.9,55,330,250+q%7),q-28,-20,'pendulum',18.,'hall'); ev(creak(.9,9,13,255),q+96-12,-33,'pendulum',18.,'hall')          # the pendulum: fastest at 2048 + 192k
    n=pics(2060,2690); g=np.sin(TAU*np.cumsum(58.7*(1+.006*np.sin(TAU*n/32)))/SR)+.4*np.sin(TAU*np.cumsum(117.4*(1+.006*np.sin(TAU*n/32)))/SR); bed(g,2060,((2060,-50),(2200,-37),(2600,-36),(2690,-50)),bus='hall')                       # the whole house hums, a D
def harbour():
    n0=2700
    x=drone(2790,3110,lambda n:np.interp(n,(2790,2860,2920,3110),(6,9,15,15)),260); src(x,2790,'striped',-29,42.); x=drone(3040,3330,lambda n:np.interp(n,(3040,3120,3180,3330),(4,8,13,13)),262); src(x,3040,'freighter',-30,42.)
    for s,c,q in (('west',3232,270),('east',3360,275)):
        e=3560; x=drone(c-90,e,lambda n,c=c:np.interp(n,(c-90,c-20,c+60,e),(3,12,23,25)),q); src(x,c-90,s,-26,46.)
        ev(clank(260,.6,q+1),c-6,-27,s,46.); ev(whoosh(1.2,130,700,q+2),c,-25,s,46.); [ev(creak(.9,18,30,q+3+i),c-70+i*24,-31,s,46.) for i in range(3)]            # ropes tight, let go
    for i in range(8):                                                                                                      # winches and hooks, on each pier when she passes
        k='deck%d'%i; q=16*round(float(X[np.argmin([v[0] for v in W['s'][k]])])/16)
        ev(clank(230-12*i,.7,280+i,1.5),q-8,-26,k,40.); ev(creak(1.1,20,28,285+i),q+12,-33,k,40.)
    r=np.random.default_rng(290)
    for i in range(9):                                                                                                      # gulls far off
        q=2790+i*68+r.uniform(-20,20); pan=r.uniform(-.9,.9)
        for j in range(int(r.integers(2,5))): t=T(.26); f=1150+r.uniform(-120,120)+500*np.sin(np.pi*t/.26)**.7-900*np.maximum(0,t-.13); ev(ends(tone_(f)*np.sin(np.pi*t/.26)**.7,.01,.03),q+j*9.5,-39-j*1.2+r.uniform(-3,1),pan=pan)
def tone_(f): ph=TAU*np.cumsum(f)/SR; return np.sin(ph)+.55*np.sin(2*ph)+.4*np.sin(3*ph)+.2*np.sin(4*ph)
def high():
    a,b=3440,4110; n=pics(a,b); y=nz(len(n),300,50,260)*(.55+.45*np.sin(TAU*(n-3488)/96)); src(y,a,"whale",-31,45.,far=1.6)                                      # the great body
    for q in range(3488,4000,96): ev(whoosh(2.3,70,420,301+q%5),q-34,-23,'whale',45.)                                      # its fins row
    for i,q in enumerate((3576,3640,3724,3790,3846)): ev(creak(1.5,11+i,17+i,310+i),q,-26,'whale',45.)                     # copper plates
    for q,l in ((3680,-16.5),(4064,-21)): x=puff(2.4,300,5200,320+q%3,.10); ev(x+.6*puff(2.4,110,500,323,.08) if q<4000 else band(x,90,750),q,l+(0 if q<4000 else 6),'whale',45.,bus='open' if q<4000 else 'hall')                 # it blows; the second time far off, dull
    r=np.random.default_rng(361); O=[(float(r.uniform(-1,1))*11,int(i)) for i in range(13)]                                 # the flock: thirteen with wings of linen, one stroke in 32 pictures, each a little off the others
    for off,i in O:
        for q in range(3424,3920,32): ev(whoosh(.62,150,900,340+i%6),q+off-8,-33.5,'flock',42.); ev(clank(520+35*(i%5),.16,346+i,.7),q+off+7,-41,'flock',42.)
    n=pics(3930,4070); w=nz(len(n),330,120,700); bed(w,3930,((3930,-52),(3975,-30),(4025,-31),(4070,-52)))                 # cloud
def garden():
    g,o=GATE['garden']; r=np.random.default_rng(350)
    for i in range(3):                                                                                                      # three fountains in the long pond: she flies over them
        n=pics(g-60,o+30); w=nz(len(n),351+i,500,3400)*(.7+.3*wander(len(n),3,354+i)); d=drops(len(n)/SR,40,650,2400,357+i); src(w/rms(w)+1.5*d/rms(d),g-60,'fount%d'%i,-27,9.,'hall')
    for i in range(4):                                                                                                      # watering machines on wheels: a clockwork, and an arm with a rose that swings
        k='cart%d'%i; n=pics(g-60,o+30); w=nz(len(n),361+i,1500,6500)*(.55+.45*np.sin(n*.045+(74,40,118,133)[i])); src(w,g-60,k,-34,8.,'hall')
        for q in range(4112+8*(i%2),o+24,16): ev(clank(640+70*i,.18,365+i+(q//16)%2,.7),q,-33,k,8.,'hall')
    for k,a,b,lv in (('cascade_in',4040,g+20,-27),('cascade_out',o-20,4680,-27)):                                            # the cascades on the terraces, before and behind the house
        n=pics(a,b); w=nz(len(n),371+a%7,180,2600)*(.75+.25*wander(len(n),4,372)); d=drops(len(n)/SR,30,350,1300,373+a%5); src(w/rms(w)+.6*d/rms(d),a,k,lv,24.)
    for j,(k,a,b) in enumerate((('mill_in_l',4048,g+16),('mill_in_r',4048,g+16),('mill_out_l',o-8,4640),('mill_out_r',o-8,4640))):          # their water wheels: a bucket passes the trough every 16
        for q in range(a-a%16+(8 if j%2 else 0),b,16): ev(.6*puff(.4,250,1200,374+q%5,.04)+drops(.4,60,350,1100,379+q%5),q,-29,k,26.)
    for j,k in enumerate(('spout-7','spout25')):                                                                            # the aqueducts on the way out: thin falls from every pier
        n=pics(o+10,4720); w=nz(len(n),385+j,400,3200)*(.6+.4*np.sin(TAU*np.cumsum(np.interp(n,X,SPEED))/SR/12))**1; src(w,o+10,k,-32,14.)
    S=(79,81,83,86,88,91)
    for i in range(12):                                                                                                     # birds of brass: a spring, a pipe, a few notes of the key
        q=g+12+i*(o-g-30)/12+r.uniform(-6,6); pan=r.uniform(-.9,.9); l=r.uniform(-39,-33); m=int(r.integers(0,3))
        for j in range(int(r.integers(2,5))): t=T(.11); f=hz(S[(m+j*(1+i%2))%6]+12)*(1+.05*np.sin(np.pi*t/.11)*(-1)**j); ev(ends((np.sin(TAU*np.cumsum(f)/SR)+.2*np.sin(2*TAU*np.cumsum(f)/SR))*np.sin(np.pi*t/.11),.004,.01),q+j*4,l-j,pan=pan,bus='hall')
        ev(tick(i,i%5),q-5,-42,pan=pan,bus='hall')
    for k in range(4208,o,48): m=int(.75*SR); t=np.arange(m)/SR; y=nz(m,370+k%5,900,5000)*np.maximum(0,np.sin(TAU*13*t))**3*np.sin(np.pi*t/.75); ev(y,k,-38,pan=.35*np.sin(k*.043),bus='hall')                              # the butterfly beside her
    for i in range(16): ev(drops(.25,8,1100,2600,380+i,.05),r.uniform(g,o),-41,pan=r.uniform(-.9,.9),bus='hall')
def clock():
    for i,q in enumerate(range(4544,5345,16)):                                                                             # the great escapement; it goes on between the strokes
        x=clank((196,165)[i%2],.5,400+i%2,1.8)+.8*clank(62,.5,402,2.); ev(x,q,-22.5 if q<4960 else -27,'clock',68.)
    n=pics(4640,5200); r=nz(len(n),410,60,340)*(.7+.3*np.sin(TAU*n/16)); src(r,4640,"clock",-33,68.)
    for i,q in enumerate((4928,4936,4944,4952)): ev(clank(240+20*i,.4,420+i),q,-27,'clock',68.,'hall')                      # hatches
    ev(creak(.9,20,34,425),4932,-28,'clock',68.); r=np.random.default_rng(430)
    for j,x in enumerate((-.50,-.74,-.36,-.86,-.60,.66,-.62,-.90,.80)):                                                       # nine of them stay beside her (ALONG in 38d_doves.js): a few beats, then they glide
        q=5090+j*11.
        while q<5390:
            s=float(r.uniform(.5,1.1)); t=T(s); f=float(r.uniform(8,10.5)); y=nz(len(t),480+j,450,3000)*np.maximum(0,np.sin(TAU*f*t))**4*np.sin(np.pi*t/s)**.6; ev(ends(y,.002,.05),q,-38.5-10*max(0,(q-5270)/130),pan=x*.8); q+=s*30+float(r.uniform(18,70))
    for q in STROKE: ev(puff(1.1,900,5200,427,.05),q+1,-30,'clock',68.)                                                     # steam out of the tower at every stroke
    for j in range(12):                                                                                                     # twelve small bells swing on the tower, soft, in the five notes that fit everywhere
        for k in range(6 if j%2 else 5):
            q=4976+8*round((j*10.2+64*k)/8); ev(struck((86,88,90,93,95,98)[(j*5)%6],1.4,((1,1.,.5),(2.4,.35,.25),(4.1,.15,.12)),80+j,.03,2500,7000),q,-39.5,'clock',68.,'hall')
    for i in range(26):                                                                                                     # doves of brass: wings, each with its own beat, and away
        q=4960+r.uniform(0,16)+i*2.2; s=r.uniform(1.6,4.2); t=T(s); f=r.uniform(7.5,11); pan=r.uniform(-.9,.9); y=nz(len(t),440+i,500,3600)*np.maximum(0,np.sin(TAU*f*t*(1-.04*t)))**4*np.minimum(1,t/.05)*np.exp(-t/(s*.42)); ev(place(ends(y,.002,.1),np.clip(pan+t*.25*np.sign(pan),-1,1)),q,-31+r.uniform(-4,1)); ev(clank(r.uniform(1500,2600),.15,470+i,.5),q,-41,pan=pan)
ALL=(air,roofs,canal,foundry,engine,harbour,high,garden,clock); GAIN=(0,0,0,0,0,0,0,0,0)
def alone(i): [b.fill(0) for b in BUS.values()]; ALL[i](); return i,{k:(b*db(GAIN[i])).astype('f4') for k,b in BUS.items()}
def together(say=True):
    from multiprocessing import Pool
    S={k:np.zeros((LEN+TAIL,2)) for k in BUS}
    with Pool(4) as p:
        for i,r in p.imap_unordered(alone,range(len(ALL)),1):
            for k in S: S[k]+=r[k]
            if say: z=r['open']+r['hall']; w=np.sqrt((z[:LEN].reshape(-1,30*PX,2)**2).mean((1,2))); print('%-8s loudest second %6.1f dB at picture %d'%(ALL[i].__name__,20*np.log10(w.max()),w.argmax()*30))
    H=S['hall']; q=np.arange(LEN+TAIL)/PX; small=np.clip((q-4120)/60,0,1)*np.clip((4600-q)/60,0,1)+np.clip((1235-q)/20,0,1); small=np.clip(small,0,1)[:,None]                      # iron halls ring long, arches and the glass house short
    return (S['open']+room(H*(1-small),2.8,.38,15,120,4800)[:LEN+TAIL]+room(H*small,1.2,.30,16,200,6500)[:LEN+TAIL])[:LEN]
if __name__=='__main__':
    import time; t=time.time(); y=together(); print('made in %.0f s, peak %.2f, largest step %.3f'%(time.time()-t,np.abs(y).max(),np.abs(np.diff(y,axis=0)).max()))
    for a,b in zip((0,600,1270,1980,2730,3370,3980,4650),(600,1270,1980,2730,3370,3980,4650,5400)): z=y[a*PX:b*PX]; print('%5d-%5d %6.1f dB  loudest %6.1f'%(a,b,20*np.log10(rms(z)),20*np.log10(loudest(z,.4))))
    if len(sys.argv)>1: subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-',sys.argv[1]+'/places.wav'],input=y.astype('<f4').tobytes(),check=True)
