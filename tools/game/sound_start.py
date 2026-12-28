#!/usr/bin/env python3
"""sound_start.py [start_loop] [start_go] - the start page: the morning at the farm, the girl and the cat wait (repeats without a seam); then she takes her seat on the broom, up to picture 0 of the flight.
The loop is closed: its end flows into its own beginning, sounds that begin late ring on at the front. start_go begins as the loop begins, and ends in the same morning (dawn) as home."""
import sys
from sound_portal import *
# pictures, from the table in game/notes/start.md (claude/start 390729f)
LOOP=dict(N=240,PURR=(76,190),SWING=(214,226,238,10,22,34,46),SINK=57,RISE=184)             # she waves over the seam, the arm sinks, rests while she looks at the cat (which purrs), rises again
GO=dict(N=150,SWINGS=(3,11,19),SINK=23,TURN=(32,58),STEPS=(42,53),BROOM=(62,86),OFF=88,SEAT=(94,104),AHEAD=(106,140),CATUP=(4,24),BACK=128,
 FORE=(25,34,41,50,61,71,82,92,101,106,113,122),HIND=(30,38,45,56,66,77,87,97,104,109,117)) # last wave, the arm sinks, she turns away with two steps, the broom rises beside her, feet leave the ground, she slides into the seat, swings ahead; the cat gets up, its paws up the lane, and back towards her
FROM_=(6,170)                                                                               # the pictures of the film whose morning it is
def loop():
    n=LOOP['N']*PIC; k=int(1.2*SR); X=shade(*FROM_,(n+k)/SR,17,.3)[:n+k]*.92; y=X[k:].copy(); w=np.linspace(0,np.pi/2,k)[:,None]; y[-k:]=y[-k:]*np.cos(w)+X[:k]*np.sin(w); r=np.random.default_rng(155); S=np.zeros((4*n,2)); sec=n/SR
    def put(x,at,l,pan=0.):
        x=np.asarray(x,float); x=x*db(l)/loudest(x); x=place(x,pan) if x.ndim==1 else x; i=int((at%sec)*SR); S[i:i+len(x)]+=x[:4*n-i]
    for at,q,p,l in ((.2,'thrush',-.6,-36),(1.5,'finch',.55,-38),(2.6,'sparrow',-.35,-38),(3.6,'tit',.7,-37),(4.5,'wren',-.8,-40),(5.9,'thrush',.4,-39),(7.1,'finch',-.55,-39)): put(room(place(OPEN.dull(OPEN.bird(r,q),70),p),1.6,1.3,int(at*10)+300,500,4500),at,l)
    for i,at in enumerate((.9,2.6,4.9,6.6)): put(room(place(OPEN.dull(OPEN.bird(r,('finch','thrush','tit','sparrow')[i]),170),(-.9,.85,.2,-.5)[i]),1.9,2.2,330+i,500,3600),at,-43)
    put(room(place(OPEN.cluck(r,3),.5),.6,.6,350,400,2600),1.1,-36); put(room(place(OPEN.cluck(r,5),-.55),.6,.6,351,400,2600),5.3,-38)
    for i,p in enumerate(LOOP['SWING']): put(swish(.40,380,2300 if i%2 else 1900,360+i),p/FPS,-37,.12 if i%2 else 0)      # a breath of cloth for every swing
    put(swish(1.3,260,1500,370,.35),LOOP['SINK']/FPS,-38,.05); put(swish(1.1,300,1900,371,.55),LOOP['RISE']/FPS,-37,.05)
    a,b=LOOP['PURR']; m=int((b-a)/FPS*SR); u=np.arange(m)/SR; x=band(r.standard_normal(m),70,420); put(x*(.5+.5*np.sin(2*np.pi*24*u))**2*(.35+.65*np.abs(np.sin(np.pi*u/1.15+.3)))*np.sin(np.pi*np.arange(m)/m)**.5,a/FPS,-37,.2)      # it purrs
    return y+S.reshape(4,n,2).sum(0)
def go():
    G=GO; n=G['N']*PIC; sec=n/SR; p=lambda x:x/FPS; S=Sheet(sec); W=Sheet(sec); C=Sheet(sec); r=np.random.default_rng(90); base=over(np.tile(loop(),(2,1))[:n],dawn(-sec,0.),min(1.,sec*.3),sec*.45)[:n]
    for i,q in enumerate(G['SWINGS']): S.put(swish(.30,380,2300 if i%2 else 1900,400+i),p(q-4),-35.5,.12 if i%2 else 0)
    S.put(swish(.6,260,1500,410,.35),p(G['SINK']),-35,.05)
    a,b=G['TURN']; S.put(swish(p(b-a)+.2,260,1500,411,.45),p(a-1),-31,-.03)                                                       # she turns, the skirt swings after her, her soles on the gravel
    for i,q in enumerate(G['STEPS']): S.put(crunch(.17,412+i,420,3000,20),p(q),-29.5,-.05+.05*(i%2)).put(thump(115,70,.045,420+i,.4),p(q),-33)
    a,b=G['BROOM']; S.put(swish(.34,1100,5000,430,.35),p(a-1),-31,-.12).put(OPEN.creak(r,.4,30,70,(260,610,1250)),p(a+8),-33,-.1)     # the broom rises beside her: straw comes off the path, the stick gives, a soft hum begins, a little light
    hum=tone(82.4*(1+.004*wander(n,.7,435,-1,1)),436,((1,1.),(1.007,.8),(2.01,.6),(3.,.3),(4.02,.12)))*(.8+.2*np.sin(2*np.pi*.8*S.t)); S.bed(hum,[(0,-100),(p(a),-70),(p(b),-37),(p(G['SEAT'][1]),-37.5),(p(G['AHEAD'][1]),-52),(sec,-80)],-.08)
    for i in range(12): z=(i+.5)/12; W.put(bell(SCALE[(i*2)%5]*2**(1+i%3),.12+.12*z,440+i,0.),p(a)+z*1.2,-37.5-3*z,r.uniform(-.6,.6))
    S.put(crunch(.16,450,420,3000,16),p(G['OFF']-1),-29.5).put(swish(.4,350,1900,451),p(G['OFF']),-32,-.03)                          # up on to the stick
    a,b=G['SEAT']; S.put(band(swish(p(b-a)+.12,220,1300,452,.4),0,1500),p(a-1),-29,.02).put(OPEN.leather(r,.4),p(a+3),-32,.05).put(OPEN.creak(r,.5,26,58,(260,610,1250)),p(b-4),-31,-.05).put(OPEN.buckle(r,3),p(b),-31,.05)      # cloth on wood
    a,b=G['AHEAD']; k=int(p(b-a)*SR); u=np.arange(k)/k; x=sweep(noise(k,6,.7),170+420*np.sin(np.pi*u)**1.2,1.7); S.put(x/rms(x)*np.sin(np.pi*u)[:,None]**1.6,p(a),-30)
    S.put(swish(.45,700,2600,460),p(G['CATUP'][0]),-37,.2)
    steps=[(q,(-1,1)[i%2],1.,q/122) for i,q in enumerate(G['FORE'])]+[(q,(-1,1)[i%2],.8,q/122) for i,q in enumerate(G['HIND'])]+[(q-HOME['N']+G['N'],z,g,1-.5*(q-HOME['N']+G['N']-G['BACK'])/22) for q,z,g in paws() if q-HOME['N']+G['N']>=G['BACK']]
    for i,(q,z,g,f) in enumerate(steps): S.put(thump(200,118,.022,470+i,.6),p(q),-31.5+3*(g-1)-6*f+r.uniform(-1,1),-.25*(1-f)-.1+.05*z).put(crunch(.05,520+i,800,3800,5),p(q),-34.5-6*f+r.uniform(-1.5,1.5),-.25*(1-f)-.1+.05*z)      # away up the lane quieter and quieter, then towards her
    t=np.arange(n)/SR; w=np.interp(t,[sec-.20,sec-.02],[1,0])[:,None]; return base+soft(S.y+room(W.y,1.8,.5,lo=250,hi=5200)[:n],10.)*w*db(2+GAIN)      # soft: no stone cracks at the ear
ALL=dict(start_loop=lambda: dict(y=loop(),pre=loop()[-SR:],post=loop()[:SR]),start_go=lambda: dict(y=go(),pre=loop()[-SR:],post=dawn(0,.1)))
if __name__=='__main__':
    for k in sys.argv[1:] or ALL: write(name=k,**ALL[k]()); report(k,read(OUT/(k+'.mp3')))
