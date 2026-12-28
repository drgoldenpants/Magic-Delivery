#!/usr/bin/env python3
"""sound_acts.py [name ...] - the four deliveries: do_train, do_flowers, do_liner, do_plane. Each begins with the film's own sound at B, goes over into the same place without what the film would pass next, has the sounds of what she does, then goes back into the film: with N (pictures) and JOIN (film picture V at which the flight goes on) at its head its end is the film's own sound up to JOIN-1, RET=(a,b): the pictures over which it goes over (else the last 44 but 5). A head that still has PORT and P ends in the portal as in version 1.
The moments (pictures of the clip) stand here at the head: they are those of src/69zd..69zg; when they change there, change them here and run it again (seconds)."""
import sys
from sound_portal import *
import part_sea as SEA, part_sky as SKY, part_city as CITY
TRAIN=dict(B=624,N=204,JOIN=788,RET=(165,198),THRU=131,GONE=(126,162),RUSH=((132,0),(145,.35),(160,.8),(173,1),(185,1),(204,.6)),BAG=(13,34),ARM=(18,36),SWINGS=(68,82),QUIET=(80,118),HOOK=54,LET=58,W1=(74,79),W2=(85,106),RING=92,
 EYE=((20,4.05,5.25,4.5),(40,2.92,4.56,1.86),(54,2.66,4.46,1.42),(74,2.68,4.48,1.27),(94,2.80,5.05,-.55),(106,3.05,6.2,-5.6),(118,3.5,7.4,-11.5),(131,3.9,7.9,-17.8),(140,7.5,7.6,-28),(150,20,3.5,-41),(165,52,-9,-66),(204,140,-24,-130)))      # the eye on the train: metres right of the rails, above them, behind the back wall of the cab
FLOWERS=dict(B=1440,N=144,JOIN=1542,RET=(108,139),REL=110,IN=33,PICK=58,OUT=62,UP=82,PETALS=36,SWAT=(94,102))
LINER=dict(B=2123,N=270,JOIN=2262,RET=(214,262),AWAY=(136,206),RUSH=((140,0),(160,.25),(178,.75),(202,1),(240,.9),(262,.5)),BOW=217,TURN=(6,80),GRAB=46,BACK=63,LET=70,LAND=100,BOUNCE=(109,114),PAPER=105,HORN=(104,136),WAVE=(113,138),EVERY=11)
PLANE=dict(B=3262,N=189,JOIN=3398,RET=(134,164),GO=(126,142,168),SLIDE=(0,38),KNOCK=(43,50,57),LIGHT=64,BLINDS=(68,71,74,77,79,81,122),MEOW=84,LAMPS=(108,122),HOP=((70,81),(97,108)),OUT=(78,130),ROCK=(103,123,143),WAVE=(112,140),EVERY=16)
GLOW=dict(B=1095,N=150,JOIN=1138,RET=(112,146),HAND=(15,94),TCH=45,RUN=48,PACE=(40,10.),SEEDS=60,CAT=88,SINK=(92,132),GO=(104,146))       # her hand is out from-to, her fingers are at the flower; the light sets off and is d metres away after 40*(1-exp(-d/10)) pictures; one seed at the cat's nose; the light sinks back; full pace again
MOON=dict(B=4046,N=140,JOIN=4122,RET=(98,136),AWAY=(2,58),HAND=(38,58),HOLD=(58,90),TURN=(90,130),RUSH=((90,0),(106,.35),(120,1),(140,.7)),CAT=30)       # out over the shore and up; she lifts her hand; the moon lies on it; over to the left and down into the dive
BALLOONS=dict(B=3734,N=150,JOIN=3797,RET=(108,146),SLOW=(3,46),AT=60,LET=74,FREE=76,SQUEAK=(9,18,27,38,43,48,53,58),KNOCK=(64,67,70,73),PAW=90,MEOW=94,PASS=100,GO=(98,140),RUSH=((100,0),(115,.25),(130,.85),(150,.75)))      # she slows down, her hand is at the mast of the small tower, the strings are wound round it, she lets go; one comes loose, the cat reaches for it; up over the roofs
WASHING=dict(B=165,N=182,JOIN=253,RET=(118,133),GLIDE=(3,40),TAKE=20,PEG=55,LIFT=58,FLY=(59,77),LAND=78,UNDER=93,HOP=(94,118),POP=111,HANG=117,SHAKE=(116,127),BLOW=(37,46,62,109,113))       # over to the line; the card out of the pocket, on the line with its peg; the white sheet jumps off its two pegs, flies, lies down on the cat; the cat under it; over the line; the cat comes out, the sheet stays on the line; it shakes itself. From 134 on it is the start of the film (V 205)
WAVE_=dict(B=2420,N=150,JOIN=2509,RET=(98,138),SLOW=(4,24),REACH=(12,34),HAND=(35,77),NOSE=54,SHAKE=(58,70),LIP=79,SPRAY=(80,112),UP=(86,108))      # time slows; her hand goes out; her fingers run through the wall of water; a drop on the cat's nose, it shakes itself; the lip falls in behind her, its spray overtakes her and carries her up
class Act(Sheet):                                              # D: dry, near her; W: in the open air. Levels are those of the finished film
    def __init__(s,M,air,share): s.M=M; s.N=M['N'] if 'JOIN' in M else M['PORT']+M['P']; s.port=M['N']-44 if 'JOIN' in M else M['PORT']; super().__init__(s.N/FPS); s.W=Sheet(s.sec); s.air=(air,share); s.r=np.random.default_rng(M['B'])
    def near(s,x,p,level,pan=0.): s.put(x,p/FPS,level,pan)
    def wide(s,x,p,level,pan=0.): s.W.put(x,p/FPS,level,pan)
    def curve(s,pts): return np.interp(s.t*FPS,*zip(*pts))
    def done(s,place_,hold,d): M=s.M; f=cut(M['B'],min(s.sec,hold+d+.1)); y=over(f,place_,hold,d)[:s.n]; e=s.y+room(s.W.y,s.air[0],s.air[1],lo=200,hi=4500)[:s.n]; e=band(e,35,None); e[:PIC]*=np.linspace(0,1,PIC)[:,None]; y=y+e; m=.80; a=np.abs(y); y=np.where(a>.55,np.sign(y)*(.55+(m-.55)*np.tanh((a-.55)/(m-.55))),y); y[:PIC]=f[:PIC]+e[:PIC]; return s.back(y) if 'JOIN' in M else into(y,M['PORT'],M['P'])
    def back(s,y): M=s.M; a,b=M.get('RET',(s.N-49,s.N-5)); f=cut(M['JOIN']-s.N,s.sec)[:s.n]; w=np.interp(np.arange(s.n)/PIC,[a,b],[0,np.pi/2])[:,None]; o=y*np.cos(w)+f*np.sin(w); k=int(b*PIC)+1; o[k:]=f[k:]; return o
def pipe(s,f,seed):                                            # the whistle of the film's engine (part_opening.py, train): one pipe with a rough edge, breath in it
    m=int(s*SR); t=np.arange(m)/SR; r=np.random.default_rng(seed); e=np.minimum(1,t/.07)**1.3*np.minimum(1,(s-t)/.16)**1.2; b=1-.07*np.exp(-t/.10)-.06*np.clip((t-s+.25)/.25,0,1)**2+.004*np.sin(2*np.pi*5.1*t+1)*np.minimum(1,t/.5)+.005*wander(m,8,seed,-1,1)
    o=tone(f*b,seed,((1,1.),(2,.34),(3,.20),(4,.08),(5,.05)))*wander(m,13,seed+1,.75,1)+.55*tone(f*1.031*b*(1+.004*wander(m,6,seed+2,-1,1)),seed+3,((1,1.),(2,.3),(3,.15))); return (o+.8*band(r.standard_normal(m),f*.9,f*1.15,1)+.45*band(r.standard_normal(m),500,2600))*e
def do_train():
    M=TRAIN; A=Act(M,2.0,.5); r=A.r; B=M['B']
    # the train itself, computed as in the film, only that she stays beside the cab: the places of its parts as the eye sees them go over into those of the clip
    old=(OPEN.EN,OPEN.EP); X=np.arange(0,M['N']+13,2.); w=np.clip(X/34,0,1); w=(w*w*(3-2*w))[:,None,None]; ex,ey,ez=(np.interp(X,[q[0] for q in M['EYE']],[q[k] for q in M['EYE']]) for k in (1,2,3))
    here=np.stack([np.stack([-ex,h-ey,ez-z],1) for h,z in ((4.9,-17.75),(1.,-9.4),(1.6,4.),(1.8,35.))],1); was=np.stack([np.stack([np.interp(B+X,OPEN.EN,OPEN.EP[:,k,i]) for i in range(3)],1) for k in range(4)],1); keep=OPEN.EN<B
    a,b=M['QUIET']; here[:,0]*=np.interp(X,[a-4,a+2,b-4,b+6],[1,25,25,1])[:,None]                                                 # the chimney holds its breath for the ring: its strokes as if from far away
    try: OPEN.EN,OPEN.EP=np.concatenate([OPEN.EN[keep],B+X]),np.concatenate([OPEN.EP[keep],was*(1-w)+here*w]); T=OPEN.Track(0,OPEN.TO,2.8); OPEN.train(T,np.random.default_rng(1905)); y=T.y[B*PIC:]
    finally: OPEN.EN,OPEN.EP=old
    y=np.pad(y[:A.n],((0,max(0,A.n-len(y))),(0,0))); bed=y*db(GAIN)*db(A.curve([(0,0),(30,0),(46,-3),(66,-4),(80,-6),(110,-6),(120,-3),(M['GONE'][0],-2),(140,-4),(M['GONE'][1],-14),(M['N'],-24)]))[:,None]+shade(560,640,A.sec,31,.3)*db(-7)       # it steps back a little for what she does; the air of the valley round it
    # she draws near: her way through the air, the bag comes out from before her (canvas, a strap), the iron arm swings out of the wall
    A.near(SEA.swing(1.5,41,180,900,.45),2,-29,-.1); A.near(swish(.7,350,2200,42,.4),M['BAG'][0],-23.5,.1); A.near(OPEN.leather(r,.4),M['BAG'][0]+10,-23.5,.12); A.near(OPEN.buckle(r,3),M['BAG'][1]-6,-22.5,.1)
    A.wide(OPEN.creak(r,.5,45,110,(620,1350,2500)),M['ARM'][0],-22.5,-.3); A.wide(OPEN.metal(r,.35,[610,1010,1730],.05),M['ARM'][1],-21,-.3)
    # the strap goes over the hook, the fingers open, the bag drops into it and swings
    for f,l in ((OPEN.metal(r,.5,[840,1390,2280,3650],.10),-18),(burst_(r,.2,250,1500,.002,.02),-21)): A.wide(f,M['HOOK'],l,-.22)
    A.near(OPEN.leather(r,.45),M['LET']-1,-21,-.2); A.near(thump(130,78,.06,45,.9),M['LET']+3,-17.5,-.22); A.near(swish(.5,300,1800,46,.3),M['LET']+1,-23,-.2)
    for i,p in enumerate(M['SWINGS']): A.near(OPEN.creak(r,.35,30,60,(500,1100,1900)),p,-26-2*i,-.25)
    # the whistle answers, short, long; the slopes send it back. Before it the valve hisses open
    a,b=M['W1']; c,d=M['W2']; q=np.concatenate([pipe((b-a)/FPS+.12,452.,70),np.zeros(int(((c-b)/FPS-.12)*SR)),pipe((d-c)/FPS+.15,452.,90)]); q=band(q,250,3000); A.near(OPEN.valley(room(place(q,-.18),2.0,.7,71,250,2400),300,1500,((.7,-9,-.8),(1.45,-14,.7),(2.4,-19,-.4))),a-1,-14.5)
    for p,s,l in ((a-2,.35,-27),(c-2,.9,-25)): n=int(s*SR); A.near(place(band(np.random.default_rng(int(p)).standard_normal(n),1500,6500)*np.sin(np.pi*np.arange(n)/n)**.6,-.15),p,l)
    # the ring: one great soft beat out of the chimney, and the steam that rolls round itself, rising
    A.wide(thump(95,42,.22,50,.7),M['RING']-1,-17,-.05); k=int(2.6*SR); u=np.arange(k)/SR; x=sweep(noise(k,51,.7),np.interp(u,[0,.15,.8,2.6],[240,760,520,300]),1.6); x=x/rms(x)*(np.minimum(1,u/.07)*np.exp(-u/.85)*(.65+.35*np.sin(2*np.pi*(1.7*u-.12*u*u))))[:,None]; A.wide(x,M['RING']-1,-20)
    # she goes through the middle of it: soft wet air all round for a moment, from before to behind; then the long turn over the side of the bridge and down, wind that grows with the dive, the dress beats
    p=M['THRU']; k=int(1.1*SR); u=np.arange(k)/k; x=sweep(noise(k,52,.95),np.interp(u,[0,.42,1],[380,1500,330]),1.6); A.near(x/rms(x)*(np.where(u<.42,(u/.42)**2.2,np.clip((1-u)/.58,0,1)**1.8))[:,None],p-.42*1.1*FPS,-18.5); x=petals(int(.5*SR),53,np.sin(np.pi*np.linspace(0,1,int(.5*SR)))**2,2200,6500,9000); A.near(x,p-7,-29)
    A.near(SEA.swing(1.7,54,170,820,.45),p+4,-22,.35); n,f=A.n,A.t*FPS; v=A.curve(M['RUSH']); x=sweep(noise(n,55,.7),220+900*v,1.7); bed+=x/rms(x)*(v**1.2*(.72+.28*wander(n,6,56))*db(-22.5))[:,None]; k=int(1.7*SR); A.near(place(band(SKY.flutter(k,18+0*np.arange(k),220,1800,57,.035).mean(1),150,2000)*np.sin(np.pi*np.arange(k)/k)**1.2,.1),p+12,-26)
    return A.done(bed,.45,1.3)
def burst_(r,s,a,b,attack,decay): n=int(s*SR); return band(r.standard_normal(n),a,b)*env(n,attack,decay)
def petals(n,seed,dens,lo=900,hi=4200,rate=2600): return OPEN.grains(n,seed,np.clip(dens,0,1),rate,lo,hi)
def do_flowers():
    M=FLOWERS; A=Act(M,1.1,.3); r=A.r; n=A.n; f=A.t*FPS; B=M['B']; I,O=M['IN'],M['OUT']
    bed=shade(1425,1500,A.sec,61,.35)*db(A.curve([(0,1.5),(26,-1),(40,-3.5),(200,-3.5)]))[:,None]
    A.near(SEA.swing(1.7,62,170,800,.5),2,-28,-.25); A.near(swish(.8,300,1700,63,.4),I-16,-29,-.2)                                           # she sinks into the turn, the sleeve hangs down
    # the hand draws its furrow: stalks and blossoms brush by, denser and thinner, on the left below
    g=np.interp(f,[I-3,I+4,M['PICK'],O,O+6],[0,.6,1,.5,0])*(.45+.55*wander(n,7,64)); x=petals(n,65,g,500,3000,5200).mean(1); A.y+=place(x/loudest(x),-.42)*db(-21); x=band(np.random.default_rng(66).standard_normal(n),260,1500)*g**1.5*wander(n,19,67,.3,1); A.y+=place(x/loudest(x),-.42)*db(-25)
    for i in range(16): p=I+(O-I)*(i+r.random())/16; A.near(OPEN.creak(r,.05,120,260,(900,1700,2900)) if i%3==0 else burst_(r,.06,400,2600,.002,.012),p,-29+r.uniform(-4,2),-.42+r.uniform(-.15,.15))
    A.near(burst_(r,.05,700,3800,.0008,.006),M['PICK'],-16.5,-.4); A.near(burst_(r,.09,300,1300,.002,.02),M['PICK']+.4,-20,-.4); A.near(bell(SCALE[1]*3,.5,68,.02),M['PICK']+3,-23.5,-.35)            # the stalk gives way; a little light in it
    A.near(swish(.75,350,2100,69,.45),O,-25,-.25)                                                                                                                            # she lifts it up
    # the cat swats at a petal: a paw through the air, past it; the second time it has it, a leaf of silk under the pad
    for i,p in enumerate(M['SWAT']): A.near(swish(.17,900,4200,75+i,.6),p-3,-21.5,.12); A.near(thump(230,150,.02,77+i,.8),p,-25 if i else -33,.12)
    A.near(petals(int(.18*SR),79,np.linspace(1,0,int(.18*SR))**2,1500,6000,9000),M['SWAT'][1],-24,.1)
    if 'REL' in M: A.near(swish(.85,420,3000,74,.3),M['REL'],-22,-.2); A.near(petals(int(.35*SR),73,np.sin(np.pi*np.linspace(0,1,int(.35*SR)))**2,1300,5200,7000),M['REL']+1,-28,-.15)      # her hand opens, a breath of wind takes the blossom
    # the petals rise after her and wind round her in one wide spiral: silk, thousands of small touches, that goes round the listener
    z=np.clip((f-M['PETALS'])/(A.port+40-M['PETALS']),0,1); e=np.sin(np.pi*np.clip((f-M['PETALS'])/(A.port+62-M['PETALS']),0,1))**1.2; ph=2*np.pi*np.cumsum(.45+.75*z)/SR-1.9
    x=petals(n,70,e*(.5+.5*wander(n,3,71)),1100,5200,9000).mean(1); x=x/loudest(x)*(.68+.32*np.cos(ph)); A.y+=place(x,.85*np.sin(ph))*db(-22); x=sweep(np.random.default_rng(72).standard_normal(n),500+900*z,1.5)*e*(.6+.4*np.cos(ph)); A.y+=place(x/loudest(x),.8*np.sin(ph))*db(-25)
    for i in range(22): q=(i+.5)/22; p=I+12+q*(A.port+34-I-12); a=np.interp(p,f,ph); A.wide(bell(SCALE[(i*2)%5]*2**(1+i%3),.12+.14*q,80+i,0.),p,-37+3*np.sin(np.pi*q),.8*np.sin(a))
    for p,s,at,l in ((14,1.9,.8,-31),(74,1.8,1.,-33)): b=OPEN.bee(r,s,at); A.near(b if p<50 else b[:,::-1],p,l)                                                             # the bees of the blanket
    return A.done(bed,.5,1.4)
def do_liner():
    M=LINER; A=Act(M,2.6,.5); r=A.r; n=A.n; f=A.t*FPS; a,b=M['TURN']
    bed=shade(2095,2185,A.sec,91,.4)*db(A.curve([(0,0),(40,-1),(90,-2),(200,-2)]))[:,None]
    e=SEA.engine(n,7.1,92,92,.7); w=np.clip(np.minimum((f-8)/50,(M['BOW']+22-f)/50),0,1); bed+=place(e/rms(e),0.)*(w*db(-31))[:,None]; x=noise(n,93,.8); x=band(x,140,900,1); bed+=x/rms(x)*(w*wander(n,.8,94,.6,1)*db(-32))[:,None]                      # over the deck: engines far below, the fans of the superstructure
    A.near(SEA.swing(1.6,95,190,980,.45),a,-24,-.15); A.near(SEA.swing(1.5,96,160,700,.5),b-30,-26,.2); k=int(1.7*SR); A.near(place(band(SKY.flutter(k,14+0*np.arange(k),220,1500,97,.035).mean(1),150,1800)*np.sin(np.pi*np.arange(k)/k)**1.2,-.05),a+4,-29)          # she brakes in a climb, turns over the deck; the dress beats
    for p,s,l,pan in ((20,98,-33,.6),(78,99,-35,-.6)): A.wide(SEA.gull(s,3,1.,1.8),p,l,pan)
    G=M['GRAB']; A.near(OPEN.leather(r,.35),G-7,-28,.15); A.near(OPEN.buckle(r,3),G-4,-27,.15); A.near(paper_(.30,101),G,-25,.15)                                             # out of the pack: stiff paper, string
    A.near(swish(.45,280,1700,102,.6),M['BACK']-9,-27,.2); A.near(swish(.42,350,2600,103,.7),M['LET']-7,-22,.1); A.near(swish(.7,500,2400,104,.15),M['LET']+1,-28,.05)        # back, forward, off it goes, turning
    A.wide(thump(135,72,.075,105,1.),M['LAND'],-20.5,.0); A.wide(paper_(.12,106),M['LAND'],-28,0.)                                                                           # it lands on the roof: a dull hollow plate below it
    for i,p in enumerate(M['BOUNCE']): A.wide(thump(150,85,.05,107+i,1.),p,-25-4*i,.02)
    # the horn answers: the same great pipes as the ships of the film, near; its steam hisses before it speaks
    h0,h1=M['HORN']; A.near(SEA.horn((h1-h0)/FPS+.55,110,92.),h0-1,-14.,.05); x=SEA.horn((h1-h0)/FPS+.4,111,138.); A.near(x,h0+1,-21,-.05); k=int(1.5*SR); u=np.arange(k)/k; A.near(place(band(np.random.default_rng(112).standard_normal(k),900,5200)*np.interp(u,[0,.06,.6,1],[0,1,.6,0]),.05),h0-2,-27)
    # paper streamers from the rails: small puffs of air one after the other, then rustling and fluttering on both sides
    P=M['PAPER']
    for i in range(26): p=P+26*r.random()**1.6; A.wide(burst_(r,.09,260,2200,.002,.014),p,-28+r.uniform(-4,1),r.uniform(-.8,.8))
    g=np.interp(f,[P,P+10,P+34,P+80],[0,1,.75,.2])*(.4+.6*wander(n,5,113)); x=OPEN.grains(n,114,g,3600,900,5200); A.y+=x/loudest(x)*db(-23); k=n-int(P/FPS*SR); x=SKY.flutter(k,20+0*np.arange(k),400,2600,115,.03); A.near(x*np.interp(np.arange(k)/SR,[0,.3,1.2,2.6],[0,1,.6,.1])[:,None],P,-26)
    a,b=M['WAVE']
    for i in range(int((b-a-12)/(M['EVERY']/2))): A.near(swish(.36,380,2200 if i%2 else 1800,120+i),a+9+i*M['EVERY']/2,-31,.14 if i%2 else .02)
    A.wide(SEA.gull(121,4,1.05,1.3),h1+4,-30,-.5)
    # she turns back and flies on along the whole deck and out over the bow: a long lean, wind that grows with her way, the dress beats; the engines and the last paper stay behind, the bow wave comes up from below
    a,b=M['AWAY']; A.near(SEA.swing((b-a)/FPS*.8,125,180,900,.5),a,-22.5,.2); v=A.curve(M['RUSH']); x=sweep(noise(n,126,.7),230+780*v,1.7); bed+=x/rms(x)*(v**1.2*(.75+.25*wander(n,5,127))*db(-23.5))[:,None]
    k=int(1.8*SR); A.near(place(band(SKY.flutter(k,17+0*np.arange(k),220,1700,128,.035).mean(1),150,2000)*np.sin(np.pi*np.arange(k)/k)**1.2,.05),a+22,-27)
    q=np.exp(-((f-M['BOW'])/15)**2); x=band(noise(n,129,.95),220,1500); bed+=x/rms(x)*(q*wander(n,4,130,.6,1)*db(-25))[:,None]
    return A.done(bed,.5,1.4)
def paper_(d,seed,lo=900,hi=5200,folds=6):
    n=int(d*SR); r=np.random.default_rng(seed); o=.5*swish(d,lo,hi,seed,.35)
    for i in range(folds): k=int(r.uniform(.008,.022)*SR); a=int(r.random()*(n-k)); q=np.arange(k)/SR; b=band(r.standard_normal(k),700,6000); o[a:a+k]+=b/rms(b)*np.minimum(1,q/.0008)*np.exp(-q/.004)*r.uniform(.5,1.2)
    return o
def do_plane():
    M=PLANE; A=Act(M,1.5,.3); r=A.r; n=A.n; f=A.t*FPS; s0,s1=M['SLIDE']; o0,o1=M['OUT']
    # the great engines: from beside them she drifts forward along the body, into its lee; later she falls back over the wing and they are there again, then ahead
    q=A.curve([(0,0),(s1*.5,-2.5),(s1,-7),(M['LIGHT']+16,-7.5),(o0+6,-6.5),(o0+38,-1),(o1-4,-1.5),(o1+30,-5),(300,-7)]); X=shade(3240,3300,A.sec,131,.5); far=band(X,0,520,2); w=np.clip((-q-1)/6,0,1)[:,None]; bed=(X*(1-.65*w)+far*.65*w)*db(q)[:,None]
    x=sweep(noise(n,132,.8),650+350*wander(n,.7,133),1.7); bed+=x/rms(x)*db(A.curve([(0,-60),(18,-36),(s1,-31),(o0,-31),(o0+30,-36),(300,-38)]))[:,None]                                                                                 # her own air along the skin of it
    A.near(SEA.swing(1.4,134,170,800,.5),s0+3,-26,.1); A.near(swish(.6,350,2000,135,.5),M['KNOCK'][0]-14,-27,.15)
    # three knocks: a small knuckle on thick glass, the plate behind it answers, hollow. The cat holds still
    for i,p in enumerate(M['KNOCK']): A.near(thump(330,215,.030,140+i,.6),p,-15.5+(i==2)*1.,.22); A.near(OPEN.metal(r,.16,[1180,1870,2960],.016),p,-23,.22); A.wide(thump(150,96,.06,145+i,.5),p+.4,-23,.2)
    # the blinds go up: hers first, then outwards along the body to both sides: each a short soft rattle with a stop, and warm light, a touch of glass
    L=M['LIGHT']
    def blind(d,seed):
        k=int(d*SR); u=np.arange(k)/k; x=np.zeros(k); z=.0; g=np.random.default_rng(seed)
        while z<.9: x[int(z*k)]=g.uniform(.5,1); z+=g.uniform(.03,.055)
        x=band(x,500,2600,1); x=x/np.abs(x).max()+.25*band(g.standard_normal(k),500,2400)*np.sin(np.pi*u)*.5; c=burst_(g,.1,220,1100,.001,.014); j=int(.9*k); m=min(len(c),k-j); x[j:j+m]+=1.6*c[:m]/np.abs(c).max(); return x
    A.near(blind(.32,150),L,-20,.2); A.wide(bell(SCALE[0]*2,.7,151,.02),L+5,-24,.2)
    *near_,last=M['BLINDS']; run=near_+list(near_[-1]+np.arange(1,26)*(last-near_[-1])/25)                                # denser and fainter, to the farthest
    for i,p in enumerate(run,1):
        side=1 if i%2 else -1; A.wide(blind(.29,152+i),p,-23-.62*i,.2+side*min(.75,.09*i)); A.wide(bell(SCALE[(i*2)%5]*(2 if i%3 else 3),.35,190+i,.01),p+4,-28.5-.55*i,.2+side*min(.75,.09*i))
    # the cat hops up to her shoulder to look in too, and back to the stick
    for i,(c0,c1) in enumerate(M['HOP']): A.near(swish(.24,700,3000,180+i),c0-2,-28,.16-.1*i); A.near(thump(190,112,.035,182+i,.6),c1,-21,.16-.1*i); A.near(OPEN.leather(r) if i else swish(.2,400,2000,184),c1+.5,-26,.16-.1*i)
    # she slides out and back over the wing: a long lean, the dress beats in the wake
    A.near(SEA.swing((o1-o0)/FPS,190,150,760,.48),o0,-22,-.2); k=int((o1-o0)/FPS*SR); A.near(place(band(SKY.flutter(k,13+0*np.arange(k),220,1500,191,.035).mean(1),120,1800)*np.sin(np.pi*np.arange(k)/k),-.05),o0+4,-28)
    # the airliner rocks its wings: two deep breaths of air, left, right, and the great body gives a groan
    a,m,b=M['ROCK']
    for c0,c1,pan,s in ((a,m,-.65,195),(m,b,.65,196)): k=int((c1-c0+8)/FPS*SR); u=np.arange(k)/k; x=sweep(noise(k,s,.4),130+260*np.sin(np.pi*u),1.8).mean(1); A.near(place(x*np.sin(np.pi*u)**1.6,pan),c0-3,-16.5); A.wide(SEA.groan(.8,s+2,62.),c0+6,-27,pan*.5)
    A.near(meow(.40,610,9),M['MEOW'],-24,.14)                                                                             # the cat, seeing the lights
    for i,p in enumerate(M['LAMPS']): A.wide(bell(SCALE[(1,3,0)[i]]*2,.8,260+i,.01),p,-24.5,(-.5,.5,.1)[i])                # its lamps swell: one touch of glass each
    # it opens up and draws ahead with its windows lit: the engines swell, bright at first, then they are far and dull; the film's own cloud takes over
    a,m,b=M['GO']; g=np.where(f<m,np.clip((f-a)/(m-a),0,1)**1.5,np.clip((b-f)/(b-m),0,1)**1.2)[:,None]; X=shade(3240,3300,A.sec,137,.5); w=np.clip((f-m)/(b-m),0,1)[:,None]; bed+=(X*(1-w)+band(X,0,420,2)*w)*g*db(1.)
    a,b=M['WAVE']
    for i in range(int((b-a)/(M["EVERY"]/2))): A.near(swish(.42,380,2100 if i%2 else 1700,200+i),a-1+i*M["EVERY"]/2,-31,.12 if i%2 else 0)
    return A.done(bed,.4,1.3)
def do_glow():
    M=GLOW; A=Act(M,2.6,1.1); r=A.r; n=A.n; f=A.t*FPS; T0=M['TCH']; W=M['RUN']; a,b=M['SINK']
    bed=shade(1080,1138,A.sec,1095,.4)*db(A.curve([(0,0),(20,-2),(45,-5),(100,-4),(130,0),(150,0)]))[:,None]                          # the wood holds its breath
    A.near(SEA.swing(1.5,301,140,620,.4),2,-29,.15); A.near(swish(.7,320,1700,302,.45),M['HAND'][0],-31,.25)                          # she leans over, the sleeve goes out
    # the touch: one soft glass, low and warm, the petals open like silk
    A.wide(bell(SCALE[1],1.1,303,.02),T0,-24,.22); A.wide(bell(SCALE[1]*2,.9,304,.02),T0+.6,-25,.22); A.near(thump(210,150,.03,305,.4),T0,-33,.22); k=int(.7*SR); A.near(petals(k,306,np.sin(np.pi*np.linspace(0,1,k)**.6)**2,1000,4600,7000),T0+1,-29,.2)
    # the light runs on from flower to flower, away from her: each has its own small tone, later, fainter, wider the farther it stands
    q=np.random.default_rng(307); D=np.sort(2.2+31*q.random(46)**1.25)
    for i,d in enumerate(D): z=d/33; A.wide(bell(SCALE[int(q.integers(0,5))]*2**int(q.integers(1,4) if z<.6 else q.integers(2,4)),.45-.22*z,310+i,.02),W+M['PACE'][0]*(1-np.exp(-d/M['PACE'][1])),-28-9*z+q.uniform(-2,1.5),float(np.clip(.22+q.normal(0,.25+.55*z),-.95,.95)))
    # over it all a breath of light that swells and sinks: high, thin air that glitters, and a deep warm tone below
    e=np.interp(f,[T0,T0+22,a,b],[0,1,.8,0])**1.4; x=np.zeros((n,2))
    for i,(lo,hi) in enumerate(((1300,2500),(2300,4400))): v=band(np.random.default_rng(360+i).standard_normal(n),lo,hi); v=v/rms(v)*wander(n,15+6*i,362+i)**3*wander(n,1.7,364+i,.4,1); x+=place(v*(1,.6)[i],.6*np.sin(2*np.pi*.22*A.t+2.*i))
    A.y+=x/rms(x)*(e*db(-35.5))[:,None]; h=tone(SCALE[0]/4*(1+.003*wander(n,.6,366,-1,1)),367,((1,1.),(1.004,.8),(2.,.45),(3.,.2),(4.01,.08)))*(.75+.25*np.sin(2*np.pi*.7*A.t)); A.y+=place(h/rms(h),.1)*(e*db(-34))[:,None]
    x=petals(n,368,np.clip(np.interp(f,[M['SEEDS'],M['SEEDS']+22,a+8,b],[0,.5,.5,0]),0,1),2200,6200,2400); A.y+=x/loudest(x)*db(-34)                                                              # seeds of light rise and drift
    c=M['CAT']; A.near(bell(SCALE[3]*4,.16,369,0.),c-1,-31,.12); [A.near(burst_(r,.06,900,3600,.008,.016),c+3+4*i,-33-i,.1) for i in range(2)]; A.near(meow(.26,640,7),c+13,-28.5,.1)                 # one seed at the cat's nose: it sniffs, looks after it
    for i in range(9): z=(i+.5)/9; x=back(bell(SCALE[(i*2)%5]*2**(2 if i%2 else 1),.12,380+i,0.)[:int(.5*SR)],.05); A.wide(x,a+(b-a)*z-8,-37-3*z,q.uniform(-.8,.8))                                                 # it sinks back
    g0,g1=M['GO']; A.near(SEA.swing((g1-g0)/FPS,390,150,760,.6),g0,-26,-.1); return A.done(bed,.3,1.)
def do_moon():
    M=MOON; A=Act(M,2.8,.7); r=A.r; n=A.n; f=A.t*FPS; a0,a1=M['AWAY']; h0,h1=M['HOLD']; t0,t1=M['TURN']
    X=shade(4020,4100,A.sec,4046,.45); far=band(X,0,480,2); w=np.interp(f,[a0,a1,t0,t1],[0,1,1,0])[:,None]; bed=(X*(1-.8*w)+far*.8*w)*db(A.curve([(0,0),(a0+8,0),(a1,-7),(t0,-7),(t1,0),(200,0)]))[:,None]      # the town falls behind and below
    x=noise(n,401,.9); x=band(x,180,1100,1)*(.45+.55*wander(n,.45,402))[:,None]; bed+=x/rms(x)*db(A.curve([(0,-70),(20,-44),(60,-33),(100,-34),(130,-60),(200,-70)]))[:,None]                               # the sea under the silver way, long and slow
    A.near(SEA.swing(1.9,403,170,800,.45),a0,-22.5,.3); k=int(1.7*SR); A.near(place(band(SKY.flutter(k,13+0*np.arange(k),220,1500,404,.035).mean(1),150,1800)*np.sin(np.pi*np.arange(k)/k)**1.2,.05),a0+6,-29); A.near(OPEN.leather(r,.35),M['CAT']-1,-30,.12)
    c,d=M['HAND']; A.near(swish(.85,300,1700,405,.5),c-1,-27.5,.2)                                                                    # her hand goes up
    # the moon comes to rest on it: one great quiet glass, its light over the water, a deep warm tone that holds as long as she holds it
    A.wide(bell(SCALE[0],1.5,406,.01),h0-2,-23,.12); A.wide(bell(SCALE[0]*2,1.3,407,.01),h0-1,-24.5,.18); A.wide(bell(SCALE[3]*2,1.0,408,.01),h0+5,-30,-.2)
    e=np.interp(f,[c,h0+4,h1,h1+26],[0,1,1,0])**1.4; h=tone(SCALE[0]/4*(1+.0025*wander(n,.5,409,-1,1)),410,((1,1.),(1.003,.8),(2.,.5),(3.,.25),(4.01,.1)))*(.8+.2*np.sin(2*np.pi*.55*A.t)); A.y+=place(h/rms(h),.08)*(e*db(-31))[:,None]
    q=np.random.default_rng(411)
    for i in range(30): z=(i+.5)/30; A.wide(bell(SCALE[int(q.integers(0,5))]*2**int(q.integers(2,4)),.10+.12*q.random(),412+i,0.),c+4+(h1+16-c)*z,-39+5*np.sin(np.pi*z)+q.uniform(-2,1.5),float(np.clip(q.normal(0,.45),-.9,.9)))        # glitter on the water
    A.near(meow(.34,590,12),h0+13,-27,.12)                                                                                          # the cat looks at it too
    A.near(back(bell(SCALE[2]*2,.3,450,0.)[:int(.8*SR)],.06),h1-14,-32,.15); A.near(swish(.7,320,1900,451,.4),h1-1,-27,.15)        # she lets it go
    A.near(SEA.swing((t1-t0)/FPS*1.05,452,180,900,.55),t0,-21.5,-.3); v=A.curve(M['RUSH']); x=sweep(noise(n,453,.7),210+850*v,1.7); bed+=x/rms(x)*(v**1.2*(.74+.26*wander(n,6,454))*db(-24.5))[:,None]; k=int(1.2*SR); A.near(place(band(SKY.flutter(k,17+0*np.arange(k),220,1700,455,.035).mean(1),150,1900)*np.sin(np.pi*np.arange(k)/k)**1.2,-.05),t0+10,-28)
    return A.done(bed,.3,1.1)
def do_balloons():
    M=BALLOONS; A=Act(M,1.1,.3); r=A.r; n=A.n; f=A.t*FPS; a,b=M['SLOW']; T,L,F_=M['AT'],M['LET'],M['FREE']; q=np.random.default_rng(3734)
    bed=shade(3650,3730,A.sec,501,.4)*db(A.curve([(0,0),(30,-1.5),(60,-3),(95,-3),(120,-1),(200,0)]))[:,None]
    # she brakes and swings over to the tower; the bunch catches up with her: skin against skin, small hollow knocks, the strings pull
    A.near(SEA.swing((b-a)/FPS,502,170,800,.4),a,-23,-.15); A.near(OPEN.leather(r,.35),14,-29,.05)
    for i,p in enumerate(M['SQUEAK']): A.near(CITY.rubber(503+i,(620,760,560,840,690,590,720,650)[i],.08+.02*(i%4),1.25 if i%2 else .82),p,-29-i%3,.2); A.near(CITY.bump(511+i,185+23*(i*5%7)),p+2,-28.5-i%2,.12+.04*(i%3))
    k=int(1.1*SR); A.near(place(band(r.standard_normal(k),95,190,1)*(.4+.6*wander(k,13,519))*np.sin(np.pi*np.linspace(0,1,k)),.2),12,-32)
    # the mast under her hand, the strings go round it, twice and a bit, and are pulled tight
    A.near(thump(240,165,.028,520,.6),T,-23,.24); [A.near(thump(310-14*i,235,.016,560+i,.9),p,-25-i,.24) for i,p in enumerate(M['KNOCK'])]; [A.near(burst_(r,.04,900,3000,.001,.006),p,-29-i,.24) for i,p in enumerate(M['KNOCK'])]; k=int((L-T-1)/FPS*SR); u=np.arange(k)/k; x=band(r.standard_normal(k),700,3600,1)*(.25+.75*np.sin(2*np.pi*2.2*u)**2)*(.4+.6*wander(k,48,521))*np.sin(np.pi*u)**.5; A.near(x,T+1,-24.5,.24)
    A.near(soft(place(OPEN.creak(r,.22,60,140,(700,1500,2600)),.24),7.),L-4,-24); A.near(burst_(r,.06,500,2600,.003,.014),L-1,-25,.24); A.near(swish(.6,320,1900,522,.4),L+1,-28,.2)
    # one slips out and goes up past the moon: a squeak, its string runs through the others, then small lights that climb
    k=int(.14*SR); u=np.arange(k)/SR; A.near(np.sin(2*np.pi*np.cumsum(240+420*(u/.14)**1.5)/SR)*np.minimum(1,u/.003)*np.exp(-u/.035),F_,-22,.2); A.near(CITY.rubber(523,640,.12,1.5),F_,-28,.2); k=int(.5*SR); u=np.arange(k)/k; A.near(band(r.standard_normal(k),900,3400,1)*(.3+.7*wander(k,48,525))*np.sin(np.pi*u)**.8,F_+1,-28,.22)
    for i in range(10): z=(i+.5)/10; A.wide(bell(SCALE[i%5]*2**(1+i//5),.20+.10*z,526+i,.01),F_+5+46*z**.9,-29.5-7*z,.22+.12*z)
    for i in range(6): A.near((CITY.rubber(540+i,560+70*i,.08,1.2) if i%2 else CITY.bump(540+i,200+18*i)),L+6+6*i+q.uniform(-1,1),-31-i,.24+.05*i)                                    # the others nod in the wind, held fast
    A.near(swish(.2,900,4000,550,.6),M['PAW']-3,-25,.1); A.near(meow(.34,620,10),M['MEOW'],-25.5,.1)                                  # the cat reaches after it, says something
    for i in range(7): A.near((CITY.rubber(570+i,540+60*i,.09,1.2) if i%2 else CITY.bump(570+i,190+20*i)),M['PASS']-5+1.7*i,-26-abs(i-3),.45+.07*i)             # she flies on, the bunch passes close by on the right
    A.near(swish(.5,350,2200,578,.5),M['PASS']-6,-26,.6)
    a,b=M['GO']; A.near(SEA.swing((b-a)/FPS,551,180,850,.5),a,-22.5,-.15); v=A.curve(M['RUSH']); x=sweep(noise(n,552,.7),220+800*v,1.7); bed+=x/rms(x)*(v**1.2*(.74+.26*wander(n,6,553))*db(-25.5))[:,None]
    return A.done(bed,.15,.5)                                       # short: in the film she lets them go just here
def unit_(x): return x/(rms(x)+1e-12)
def drop_(q,f,s=.03): n=int(4*s*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*f*(t+2.2*t*t))*np.minimum(1,t/.0015)*np.exp(-t/s*1.6)          # a single drop: a short round note that rises a little
def do_washing():
    M=WASHING; A=Act(M,.7,.25); r=A.r; n=A.n; q=np.random.default_rng(1650)
    bed=shade(100,180,A.sec,601,.4)*db(A.curve([(0,0),(40,-1),(120,-1),(200,-1)]))[:,None]
    a,b=M['GLIDE']; A.near(SEA.swing((b-a)/FPS,602,170,760,.4),a,-28,-.1); A.near(OPEN.leather(r,.3),M['PEG']-14,-32,.05)
    A.near(paper_(.45,603),M['TAKE'],-27,-.12); A.near(OPEN.cloth(r,.35),M['TAKE']-2,-30,-.1)                                       # the card
    for i,p in enumerate(M['BLOW']): A.near(OPEN.flap(r,1.),p,(-31,-31,-28,-28,-30)[i],(.35,-.3,-.35,.3,-.35)[i])                  # the other cloths in the wind of her broom
    c=M['PEG']; A.near(thump(900,620,.010,604,.9),c-3,-29,-.12); A.near(thump(620,430,.016,605,.9),c,-25,-.12); A.near(paper_(.16,606),c+3,-31,-.12)   # the peg opens, and bites
    for i in range(2): p=M['LIFT']+3*i; A.near(thump(1150-190*i,760,.012,607+i,.7),p,-23.5-i,.12+.2*i); A.near(thump(700-90*i,480,.012,609+i,.7),p+19+3*i,-35,.2+.2*i)     # two pegs jump off; they fall into the grass
    a,b=M['FLY']; A.near(OPEN.flap(r,1.4),a,-22.5,.2); k=int((b-a+4)/FPS*SR); u=np.arange(k)/k; x=band(r.standard_normal(k),130,1700,1)*(.2+.8*np.abs(np.sin(np.pi*np.cumsum(9-3.5*u)/SR))**2.2)*(.5+.5*wander(k,22,611))*np.sin(np.pi*u)**.6; A.near(place(x,np.interp(u,[0,1],[.25,.02])),a+1,-22)     # it sails over her
    c=M['LAND']; A.near(thump(120,85,.05,612,.6),c,-27,.03); A.near(swish(.55,180,1300,613,.18),c-2,-24.5,.03)                      # and lies down on the cat
    m=meow(.40,520,8); A.near(band(m,150,900,1),M['UNDER'],-26.5,.04); [A.near(OPEN.cloth(r,.22),p,-31,.04) for p in (85,91,99,105)]   # out of the sheet: a dull question
    a,b=M['HOP']; A.near(SEA.swing((b-a)/FPS,614,160,880,.5),a,-24.5,.05); A.near(OPEN.creak(r,.25,50,110,(420,900,1700)),a+3,-31,0.)                                                                          # over the line
    c=M['POP']; A.near(swish(.5,240,2300,615,.3),c-4,-23.5,.03); A.near(meow(.26,680,8),c+1,-25,.05); A.near(OPEN.flap(r,1.),M['HANG']+2,-27,.0)                             # out it comes
    a,b=M['SHAKE']; k=int((b-a)/FPS*SR); u=np.arange(k)/k; A.near(band(r.standard_normal(k),250,2400,1)*np.abs(np.sin(np.pi*13*np.arange(k)/SR))**3*np.sin(np.pi*u)**.6,a,-24,.05)
    return A.done(bed,.3,1.)
def do_wave():
    M=WAVE_; A=Act(M,1.6,.45); r=A.r; n=A.n; f=A.t*FPS; a,b=M['SLOW']; L=M['LIP']; q=np.random.default_rng(2420)
    X=shade(2400,2440,A.sec,651,.35); deep=band(X,0,520,2); w=np.interp(f,[a,b+8,L-4,L+6],[0,1,1,0])[:,None]; bed=(X*(1-.65*w)+deep*.65*w)*db(A.curve([(0,0),(a,0),(b+8,-7),(L-6,-7),(L+1,-1),(200,0)]))[:,None]      # the roar of the hollow becomes dull and wide
    a,b=M['REACH']; A.near(swish(.7,300,1700,652,.5),a,-24,-.2); A.near(OPEN.leather(r,.3),a+6,-28,-.05)
    # her fingers in the wall: a clear hissing line with small swells, and drops that spring from it
    a,b=M['HAND']; k=int((b-a+3)/FPS*SR); u=np.arange(k)/k; x_=np.arange(k)/SR*FPS+a; g=(.70+.30*np.sin(x_*.55)*np.sin(x_*.23+1))*np.minimum(1,np.minimum(u/.08,(1-u)/.10))
    x=sweep(noise(k,653,.4),1900*2**(.55*wander(k,2.2,654,-1,1)),1.3); x=x/rms(x)*(.55+.45*wander(k,19,655))[:,None]+.55*unit_(band(noise(k,656,0.),3200,7500))*(wander(k,31,657)**2)[:,None]*1.6; A.near(np.clip(g,0,None)[:,None]*x*np.array([1.,.55]),a,-21)
    for i in range(38): p=a+(b-a)*(i+q.random())/38; A.near(drop_(q,np.exp(q.uniform(6.9,8.1))),p,-26+q.uniform(-5,2),float(np.clip(q.normal(-.35,.25),-.9,.4)))
    c=M['NOSE']; A.near(drop_(q,1250.,.05),c,-20,.1); A.near(meow(.16,760,9),c+2,-24,.1); a,b=M['SHAKE']; k=int((b-a)/FPS*SR); u=np.arange(k)/k; A.near(band(r.standard_normal(k),300,2800,1)*np.abs(np.sin(np.pi*13*np.arange(k)/SR))**3*np.sin(np.pi*u)**.6,a,-22,.1)       # on the nose!
    # the lip falls in behind her: a deep blow, the shut air pushes the spray out of the mouth, past her and ahead
    k=int(1.9*SR); t=np.arange(k)/SR; x=band(r.standard_normal((k,2)),34,150)*(np.minimum(1,t/.05)*np.exp(-t/.55))[:,None]; A.near(x,L-1,-16); A.near(thump(62,38,.22,658,.3),L-1,-19)
    A.near(SEA.splash(1.5,659,260,2600),L,-19,0.); a,b=M['SPRAY']; k=int((b-a)/FPS*SR); u=np.arange(k)/k; x=sweep(noise(k,660,.5),500*2**(2.3*np.sin(np.pi*u**.8)),1.6); A.near(x/rms(x)*(np.sin(np.pi*u**.7)**1.3*(.7+.3*wander(k,14,661)))[:,None],a,-17.5)
    a,b=M['UP']; A.near(SEA.swing((b-a)/FPS,662,190,900,.5),a,-21,.05); k=int(1.2*SR); u=np.arange(k)/k; A.near(OPEN.grains(k,663,np.sin(np.pi*u)**1.2*.7,1500,1500,6500),a+4,-25)                            # fine drops patter round her
    return A.done(bed,.25,.7)
DO=dict(do_washing=do_washing,do_wave=do_wave,do_balloons=do_balloons,do_glow=do_glow,do_moon=do_moon,do_train=do_train,do_flowers=do_flowers,do_liner=do_liner,do_plane=do_plane); MOM=dict(do_washing=WASHING,do_wave=WAVE_,do_balloons=BALLOONS,do_glow=GLOW,do_moon=MOON,do_train=TRAIN,do_flowers=FLOWERS,do_liner=LINER,do_plane=PLANE)
if __name__=='__main__':
    for k in sys.argv[1:] or DO:
        y=DO[k](); write(y,k,pre=cut(MOM[k]['B']-3,.1),post=cut(MOM[k]['JOIN'],.1) if 'JOIN' in MOM[k] else after_swirl()); report(k,read(OUT/(k+'.mp3'))); print('    quarter seconds:',' '.join('%.0f'%dB(rms(y[i:i+SR//4])) for i in range(0,len(y)-SR//8,SR//4)))
