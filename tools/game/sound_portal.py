#!/usr/bin/env python3
"""sound_portal.py [name ...] - the portal, the way home, the ways back into the flight and the five ways of missing: miss_*.mp3, home.mp3, back_*.mp3, and flight_1..6.mp3: the film as it is, only flight_1 with an open beginning (the film's begins out of silence).

The film is taken as it sounds in game/media/flight_540p.mp4, so a clip begins with exactly its sound at B. The portal is that of the film (part_end.py), on the portal's clock 5020-5127 (src/69zb_game_portal.js; part_end's numbers less 704).
MASTER is one unbroken piece: portal of 80 pictures, picture 0 of home, and what of the swirl still rings in home. The last 6 pictures of every do_ and miss_ are cut out of it, home goes on with the very next sample."""
import sys,functools
from sound_kit import *
import part_opening as OPEN
GAIN=.6                                                        # dB: film against the numbers of the parts; set below by measuring
PIC=SR//FPS                                                    # samples of a picture
# ---- moments: pictures of the clip
MISS=dict(train=624,flowers=1440,liner=2123,plane=3262,driver=4480); MISSN,FROMX,LONG=84,4,80              # pictures, where the portal begins, how long it is
HOME=dict(N=190,LIGHT=(2,30),THREAD=36,WHOLE=79,SHUT=84,DOWN=((77,0),(82,.30),(88,.70),(95,.96),(110,1),(125,.96),(133,.70),(141,.35),(150,.10),(156,0)),NEAR=100,CHIPS=(135,150),LEAP=143,LANDS=155)  # game/notes/portal.md 5644c70. The way out opens on the land, first sparks of her, she is whole, the hole closes, her speed on the way down, the land is near, chips of straw and dew fly past; the cat leaps off the straw, lands running
BACK=dict(train=dict(N=45,JOIN=669),flowers=dict(N=45,JOIN=1485),liner=dict(N=45,JOIN=2168),plane=dict(N=45,JOIN=3307))   # PROVISIONAL till the portal helper names them: pictures of back_*, and the film picture V at which the flight goes on behind it. Picture p of the clip is film picture JOIN-N+p
OPENS=dict(LIGHT=.05,LAND=.60,SHUT=.66,GONE=.93)              # shares of N: the first light of the place, it is all there, the hole closes, nothing but the film is left
RING=2.2                                                       # seconds the swirl rings on in home
@functools.lru_cache(None)
def film(): return read(ROOT/'game/media/flight_540p.mp4')
def cut(V,sec): i=int(round(V*PIC)); return film()[i:i+int(round(sec*SR))].copy()                          # the film's own sound from picture V on
def shade(a,b,sec,seed,quiet=.5):                              # the place without its events: noise with exactly the colour, width and strength the film has between the pictures a and b (in its quieter moments)
    x=film()[int(a*PIC):int(b*PIC)]; m=2048; w=np.hanning(m); f=np.stack([np.fft.rfft(x[i:i+m]*w[:,None],axis=0) for i in range(0,len(x)-m,m//4)]); C=np.empty((m//2+1,2,2),complex)
    e=np.sort((np.abs(f)**2).sum(2),0); lim=e[int(quiet*2*(len(e)-1))if quiet<.5 else -1]; q=(np.abs(f)**2).sum(2)<=lim+1e-20                                    # in every band only the quieter part of the time
    for i in range(2):
        for j in range(2): C[:,i,j]=(f[:,:,i]*f[:,:,j].conj()*q).sum(0)/np.maximum(q.sum(0),1)
    k=np.ones(5)/5; C=np.stack([np.convolve(C[:,i,j],k,'same') for i in (0,1) for j in (0,1)],1).reshape(-1,2,2); l00=np.sqrt(C[:,0,0].real+1e-20); l10=C[:,1,0]/l00; l11=np.sqrt(np.maximum(C[:,1,1].real-np.abs(l10)**2,0))
    n=int(round(sec*SR)); r=np.random.default_rng(seed); z=r.standard_normal((n+m,2)); o=np.zeros((n+m,2)); s=1/np.sqrt((w**2).sum())
    ir=[np.roll(np.fft.irfft(v*s),m//2) for v in (l00,l10,l11)]; from scipy.signal import fftconvolve as F
    o[:,0]=F(z[:,0],ir[0],'same'); o[:,1]=F(z[:,0],ir[1],'same')+F(z[:,1],ir[2],'same'); return o[m//2:m//2+n]
def over(a,b,at,d):                                            # a goes over into b, equally loud, from second `at` on within d seconds; both begin at the same moment
    n=max(len(a),len(b)); t=np.arange(n)/SR; w=np.clip((t-at)/d,0,1)*np.pi/2; pad=lambda x: np.pad(x,((0,n-len(x)),(0,0))); return pad(a)*np.cos(w)[:,None]+pad(b)*np.sin(w)[:,None]
class Portal(Sheet):                                           # its own clock f, 5020 at picture 0, 5127 at picture P-1
    def __init__(s,P,after=0.): s.P=P; s.k=107/(P-1); super().__init__(P/FPS+after); s.f=5020+s.t*FPS*s.k
    def when(s,f): return (f-5020)/s.k/FPS
    def level(s,p): return db(np.interp(s.f,*zip(*p)))[:,None]
@functools.lru_cache(None)
def portal(P=LONG,after=RING):
    S=Portal(P,after); W=Portal(P,after); n,t=S.n,S.t; r=np.random.default_rng(5127); at=lambda f: int(S.when(f)*SR)
    # a point of light: one touch of glass on each side of it, then light that runs round it and unfolds
    for i,f in enumerate((5020.6,5024,5029)): W.put(bell(SCALE[(0,2,3)[i]]*(2,2,4)[i],.5,700+i),S.when(f),-33+i,(.05,-.12,.2)[i])
    for i in range(16): a=i/16*6.283-1.2; W.put(bell(SCALE[(i*2)%5]*2**(2+(i>7)),.28,720+i,.02),S.when(5032+i*1.5),-41+i*.25,.5*np.cos(a)+.05)
    ch=np.zeros((n,2))                                          # dust of light that glitters round and round
    for i,(lo,hi) in enumerate(((900,1900),(1700,3400),(3000,6200))): v=band(np.random.default_rng(740+i).standard_normal(n),lo,hi); v=v/rms(v)*wander(n,17+6*i,745+i)**3*wander(n,2.3,750+i,.4,1); ch+=place(v*(1,.6,.28)[i],.75*np.sin(2*np.pi*.36*t+i*2.1))
    S.y+=ch/rms(ch)*S.level([(5020,-80),(5026,-50),(5040,-37),(5054,-33),(5070,-38),(5090,-50),(5110,-80)])
    x=sweep(noise(n,755,.5),np.interp(S.f,[5020,5030,5045,5075],[260,900,1250,330]),1.5); S.y+=x/rms(x)*S.level([(5020,-80),(5024,-50),(5036,-33),(5048,-32),(5075,-48),(5090,-90)])                       # it opens: a wide breath
    # the rush that turns round the listener, faster and higher; behind the head it is darker. Its turning is over as she is through, then the walls of the throat are all round: dull, wide, slow
    a,b=at(5024),at(5119.5); q=np.arange(b-a)/(b-a); ang=2*np.pi*np.cumsum(.22+2.7*q**2.6)/SR+.6
    for j,(c0,c1,ph,g,wd) in enumerate(((190,760,0.,1.,1.5),(420,2100,2.2,.62,1.2),(900,4300,4.2,.22,1.))):
        x=sweep(band(np.random.default_rng(760+j).standard_normal(b-a),60,8000),c0*(c1/c0)**(q**1.7),wd,16); x/=rms(x); s,f=np.sin(ang+ph),np.cos(ang+ph); x=x*(.62+.38*f); x=place(x,.92*s); dk=band(x,0,700,1); x=x*(.5+.5*f)[:,None]+dk*(.5-.5*f)[:,None]
        S.y[a:b]+=g*x*(db(np.interp(q,[0,.12,.45,.80,.965,1],[-62,-46,-37,-28,-22.5,-23]))*np.interp(np.arange(b-a),[0,b-a-.13*SR,b-a-1],[1,1,0]))[:,None]
    for i in range(60): z=(i+.5)/60; f=5030+(5113-5030)*z**.62; d=.42-.26*z; k=int(d*SR); u=np.arange(k)/SR; h=SCALE[int(r.integers(0,5))]*2**(1+int(z*2.2)); v=tone(h*(1+.25*z*(u/d)**2),770+i,((1,1.),(2.76,.12)))*np.sin(np.pi*u/d)**2; S.put(place(v,.9*np.sin(9*z+i*2.1+np.linspace(0,1.5,k))),S.when(f),-46+8*z)   # single grains past the ear
    # the hole: a deep tone of two voices that beat, sinking; its overtones carry it on small speakers. It rings on in the throat
    h=np.interp(S.f,[5026,5086,5108,5119,5135,5220],[55,41.2,41.2,33,36,44]); hole=place(tone(h,830,((1,1.),(2,.62),(3,.40),(4,.20),(6,.07))),-.18)+place(tone(h*1.012,831,((1,1.),(2,.62),(3,.40),(4,.20),(5,.09))),.18); hole*=(.80+.20*np.sin(2*np.pi*np.cumsum(np.interp(S.f,[5036,5116,5130],[.5,5.,1.5]))/SR))[:,None]
    S.y+=hole/rms(hole)*S.level([(5022,-90),(5036,-52),(5066,-35),(5091,-24.5),(5110,-17.5),(5118,-18),(5123,-25),(5134,-28),(5160,-38),(5190,-60),(5215,-90)])
    k=int(1.35*SR); u=np.arange(k)/k; x=sweep(noise(k,835,.4),180*(9**(u**1.6)),1.3); S.put(x/rms(x)*(np.minimum(1,(1-u)/.05)*u**3)[:,None],S.when(5119.5)-1.35,-22); S.put(thump(62,36,.13,836,.12),S.when(5118),-24)            # drawn long and through
    x=sweep(noise(n,838,.95),np.interp(S.f,[5112,5122,5145,5190],[700,330,300,900]),1.7); x=x/rms(x[at(5112):at(5180)])*(.6+.4*np.sin(2*np.pi*np.stack([1.1*t,1.1*t+.5],1)))*wander(n,3,839,.7,1)[:,None]; S.y+=x*S.level([(5108,-90),(5116,-40),(5122,-29),(5134,-30),(5150,-34),(5185,-52),(5210,-90)])        # the throat
    y=S.y+room(W.y,2.1,.5,lo=250,hi=5200)[:n]; return band(y,35,None)*db(2+GAIN)     # as the film: nothing below 35 Hz
def pulled(y,x0,P):                                             # what the hole does to the sound of the place: first the brightness goes, then all of it
    f=5020+(np.arange(len(y))/PIC-x0)*107/(P-1); L=lambda *p: db(np.interp(f,*zip(*p)))[:,None]; dk=band(y,0,260,3); mid=band(y,0,1100,2)
    o=L((5030,0),(5058,-3),(5090,-18),(5112,-45),(5118,-120)); m=L((5030,-90),(5050,-14),(5072,-7),(5096,-16),(5113,-40),(5119,-120)); d=L((5036,-90),(5066,-9),(5096,-3),(5111,-6),(5118,-35),(5121,-120)); o[f>5121]=m[f>5121]=d[f>5121]=0; return y*o+mid*m+dk*d
def into(y,x0,P):                                               # lays the portal over the sound of a clip (picture x0, P pictures long): exactly x0+P pictures; the last 6 are MASTER's, whatever P is
    n=(x0+P)*PIC; y=pulled(np.pad(y,((0,max(0,n-len(y))),(0,0)))[:n],x0,P); p=portal(P,0.)[:P*PIC] if P!=LONG else portal()[:P*PIC]; q=portal()[:LONG*PIC]; p=p.copy()
    k,d=14*PIC,8*PIC; w=np.concatenate([np.linspace(0,np.pi/2,d),np.full(k-d,np.pi/2)])[:,None]
    if P!=LONG: p[-k:]=p[-k:]*np.cos(w)+q[-k:]*np.sin(w)
    y[-k:]*=np.cos(w)**2; y[x0*PIC:]+=p; return y
def dawn(t0,t1):                                                # the morning on the farm round picture 0 of the flight, from second t0 to t1 (0 = picture 0): the same sample for the same moment, whoever asks; goes over into the film within the first second
    n=int(round(12*SR)); y=shade(6,170,14.,17,.3)[:n]*.92; s=Sheet(12.); r=np.random.default_rng(1900)
    for a,k,p,l in ((-7.4,'thrush',-.6,-45),(-6.1,'finch',.5,-46),(-4.6,'tit',-.35,-45),(-3.3,'thrush',.7,-42),(-2.2,'sparrow',-.4,-42),(-1.25,'finch',.45,-41)): s.put(room(place(OPEN.dull(OPEN.bird(r,k),110),p),1.7,1.6,int(100-a*10),500,3800),a+10,l)
    y=y+s.y*db(2+GAIN); i=int(round((t0+10)*SR)); return y[i:i+int(round((t1-t0)*SR))]
def paws():                                                    # the gallop of the cat on the lane after it has landed: (picture, side, weight), worked out as in 69zba_game_home.js, CAT
    b=lambda u: np.array([sum(c*q[i] for c,q in zip(((1-u)**3,3*(1-u)**2*u,3*(1-u)*u*u,u**3),((-.95,-5.4),(-2.52,.01),(-1.13,1.09),(-.60,.90)))) for i in (0,1)]); q=np.stack([b(u) for u in np.linspace(0,1,201)]); d0=np.hypot(*np.diff(q,axis=0).T).sum()-5.1
    E,rate=HOME['N'],.15/1.24; ph=(d0+3)/1.24; o=[(E+(n+h-ph)/rate,(-1,1,-1,1)[i],1. if i<2 else .8) for n in range(-3,30) for i,h in enumerate((.56,.46,0,.10))]; return sorted(p for p in o if HOME['LANDS']-.5<=p[0]<E-.2)
def miss(k): B=MISS[k]; return into(cut(B,MISSN/FPS),FROMX,LONG)
def home():
    H=HOME; n=H['N']*PIC; sec=n/SR; S=Sheet(sec); W=Sheet(sec); t=S.t; r=np.random.default_rng(137); p=lambda x: x/FPS
    m=portal()[LONG*PIC:][:n]; tail=np.pad(m,((0,n-len(m)),(0,0)))
    # the land: first dull and far, then open. Glimmers that run backwards, each on its place; the threads of light draw together to her shape
    D=dawn(-sec,0.); lo=band(D,0,420,2); a=np.interp(t,[p(H['LIGHT'][0]),p(H['LIGHT'][1]+6)],[0,1])[:,None]; b=np.interp(t,[p(H['LIGHT'][1]-6),p(H['NEAR'])],[0,1])[:,None]; land=lo*(np.sin(a*np.pi/2)*np.cos(b*np.pi/2))+D*np.sin(b*np.pi/2)
    N=40
    for i in range(N): z=(i+.5)/N; q=p(6)+z**.9*p(H['WHOLE']-10); d=.20-.10*z; x=back(bell(SCALE[int(r.integers(0,5))]*2**(1+int(r.integers(0,3))),d,600+i,0.)[:int((.6-.3*z)*SR)],.05); W.put(x,max(.02,q-len(x)/SR*.45),-45+7*np.sin(np.pi*min(1,z*1.15)),r.uniform(-1,1)*(.25+.65*z))
    for i in range(26): z=(i+.5)/26; W.put(bell(SCALE[(i*2)%5]*2**(2 if i%3 else 1),.12+.20*z,650+i,.02),p(H['THREAD']+z*(H['WHOLE']-3-H['THREAD'])),-46+9*z**2,.1+(.55*(1-z)+.08)*np.sin(6.283*1.35*z+1.))
    hum=tone(82.4*(1+.004*wander(S.n,.7,640,-1,1)),641,((1,1.),(1.007,.8),(2.01,.45),(3.,.22),(4.02,.08)))*(.72+.28*np.sin(2*np.pi*.8*t)); S.bed(hum,[(0,-90),(p(H['LIGHT'][0]),-70),(p(H['LIGHT'][1]+6),-39),(p(H['SHUT']-6),-39),(p(H['SHUT']+6),-54),(p(H['SHUT']+16),-95),(sec,-120)],.1)
    d=p(H['WHOLE']-H['THREAD']); k=int(d*SR); u=np.arange(k)/k; x=sweep(noise(k,610,.9),np.interp(u,[0,1],[300,1500]),1.7); S.put(x/rms(x)*(u**2.4*np.minimum(1,(1-u)/.14))[:,None],p(H['THREAD']),-35)
    W.put(bell(436.,.5,620),p(H['WHOLE']-1),-33.5,0.); W.put(swish(.9,1200,5600,621,.2),p(H['WHOLE']-1),-37,.1)
    S.put(thump(70,44,.16,630,.4),p(H['SHUT']-4),-33); k=int(1.6*SR); u=np.arange(k)/k; x=sweep(noise(k,631,1.),np.interp(u,[0,.2,1],[900,1300,350]),1.5); S.put(x/rms(x)*(np.minimum(1,u/.10)*(1-u)**2.2)[:,None],p(H['SHUT']-4),-37)      # the hole closes, its wave runs out over the land
    # the fast way down over the meadows: wind that grows with her speed and is gone as she hangs before the farm, the stick hums, the straw brushes as she stops
    v=np.interp(t,[p(q[0]) for q in H['DOWN']],[q[1] for q in H['DOWN']]); END=H['DOWN'][-1][0]; x=sweep(noise(S.n,720,.75),170+1050*v,1.7); x/=rms(x); y=band(noise(S.n,721,.9),1500,5200); y/=rms(y); fl=.72+.28*wander(S.n,9,722)*wander(S.n,3,723,.4,1)
    S.y+=(x*(v**1.2*fl)[:,None]+.16*y*(v**2)[:,None])*db(-26); h=70+50*v; x=tone(h,725,((1,1.),(2.01,.5),(3.02,.22)))*wander(S.n,11,726,.5,1); S.y+=place(x/rms(x),0.)*(v**1.5*db(-37))[:,None]
    S.put(swish(.62,900,5200,795,.3),p(END-14),-36,-.08); S.put(OPEN.creak(r,.5,26,58,(260,610,1250)),p(END-4),-38,-.05); S.put(OPEN.buckle(r,3),p(END-2),-37,.05)
    a,b=H['CHIPS']
    for i in range(9): S.put(crunch(.04,860+i,1500,5200,3),p(a+(b-a)*(i+r.random())/9),-37+r.uniform(-3,2),r.uniform(-.8,.8))
    # the cat: off the straw, through the air, down on the lane with all its small weight, and on at a gallop, till the film goes on with it
    C=Sheet(sec); L,D_=H['LEAP'],H['LANDS']; C.put(swish(.2,700,3000,800),p(L-3),-33,.05).put(OPEN.creak(r,.25,40,90,(300,700,1400)),p(L-1),-35,0.).put(swish(.42,500,2200,801,.5),p(L),-36,-.1).put(thump(180,100,.035,802,.6),p(D_),-28,-.12).put(crunch(.09,803,700,3600,9),p(D_),-32,-.12)
    for i,(q,z,g) in enumerate(paws()): C.put(thump(200,118,.022,810+i,.6),p(q),-34+3*(g-1)+r.uniform(-1.5,1),-.1+.05*z).put(crunch(.05,840+i,800,3800,5),p(q),-37+r.uniform(-2,1.5),-.1+.05*z)
    C=C.y*np.clip((sec-t)/.03,0,1)[:,None]*db(2+GAIN); e=room(W.y,2.1,.5,lo=250,hi=5200)[:S.n]; w=np.interp(t,[sec-.7,sec-.1],[1,0])[:,None]; return band((S.y+e)*w,35,None)*db(2+GAIN)+tail*w+land+C      # all but the morning itself has gone just before picture 0
def back_(k):                                                   # the swirl opens on the flight again: goes on with the next sample of MASTER as home does, ends in the film as it is
    M=BACK[k]; N=M['N']; n=N*PIC; sec=n/SR; S=Sheet(sec); W=Sheet(sec); q={a:b*sec for a,b in OPENS.items()}; t=S.t; r=np.random.default_rng(M['JOIN']); m=portal()[LONG*PIC:][:n]; tail=np.pad(m,((0,n-len(m)),(0,0)))
    F=cut(M['JOIN']-N,sec); lo=band(F,0,420,2); a=np.interp(t,[q['LIGHT'],q['LAND']],[0,np.pi/2])[:,None]; b=np.interp(t,[q['LAND']*.45,q['GONE']],[0,np.pi/2])[:,None]
    land=lo*(np.sin(a)*np.cos(b))+F*np.sin(b)                   # first dull and far, then open
    for i in range(18): z=(i+.5)/18; W.put(bell(SCALE[(i*2)%5]*2**(2 if i%3 else 1),.10+.12*(1-z),900+i,.02),q['LIGHT']+z*(q['SHUT']-q['LIGHT']),-43+5*np.sin(np.pi*z),.75*np.sin(6.283*1.1*z+1.)*(1-.6*z))        # the light of the rim runs outward past her
    S.put(thump(70,44,.12,930,.4),q['SHUT'],-31); d=sec-q['SHUT']+.12; j=int(d*SR); u=np.arange(j)/j; x=sweep(noise(j,931,1.),np.interp(u,[0,.3,1],[700,1500,420]),1.5); S.put(x/rms(x)*(np.minimum(1,u/.25)*(1-u)**1.6)[:,None],q['SHUT']-.12,-31)      # the hole closes, its wave runs past
    e=S.y+room(W.y,1.4,.4,lo=250,hi=5200)[:n]; e=band(e,35,None)*db(2+GAIN); e[:PIC//2]*=np.linspace(0,1,PIC//2)[:,None]; w=np.cos(np.interp(t,[q['LAND'],sec-2/FPS],[0,np.pi/2]))[:,None]**2; return e*w+tail*w+land
def flight_1():                                                 # the film from picture 0, but the morning is there already: the first second goes over from dawn into the film
    y=cut(0,624/FPS); t=np.arange(int(.9*SR))/SR; k=len(t); a,b=(np.clip(t/q,0,1)[:,None]*np.pi/2 for q in (.3,.9)); y[:k]=y[:k]*np.sin(a)+dawn(0,.9)*np.cos(b); return y      # the paws of the cat are heard from the first moments on
def flight(k):                                                  # a piece of the film as it is
    a,n=PIECES[k]; return flight_1() if k=='flight_1' else cut(a,n/FPS)
import json; PIECES={k:(v['from'],v['n']) for k,v in json.loads((ROOT/'game/play/stage1.json').read_text())['clips'].items() if k.startswith('flight_')}
E_=.1
def after_swirl(): return portal()[LONG*PIC:]
def before_home(): return portal()[:LONG*PIC]
ALL={**{'miss_'+k:lambda k=k: dict(y=miss(k),pre=cut(MISS[k]-3,E_),post=after_swirl()) for k in MISS},'home':lambda: dict(y=home(),pre=before_home(),post=dawn(0,E_)),
 **{'back_'+k:lambda k=k: dict(y=back_(k),pre=before_home(),post=cut(BACK[k]['JOIN'],E_)) for k in BACK},
 **{k:lambda k=k: dict(y=flight(k),pre=cut(PIECES[k][0]-3,E_) if PIECES[k][0] else dawn(-E_,0),post=cut(PIECES[k][0]+PIECES[k][1],E_)) for k in PIECES}}
if __name__=='__main__':
    for k in sys.argv[1:] or ALL: write(name=k,**ALL[k]()); report(k,read(OUT/(k+'.mp3')))
