#!/usr/bin/env python3
"""sound_start.py [start_loop] [start_go] - the start page: the morning at the farm, the girl and the cat wait (repeats without a seam); then off they go, up to picture 0 of the flight.
The loop is closed: its end flows into its own beginning, sounds that begin late ring on at the front. start_go begins as the loop begins, and ends in the same morning (dawn) as home."""
import sys
from sound_portal import *
LOOP=dict(N=240,PURR=(66,205),SWING=(222,234,6,18,30,42),SINK=62,RISE=172)                  # pictures, from src/69zc_game_start.js 0cf6a1d: she waves over the seam, the arm sinks, rests while she looks at the cat (which purrs), rises again
GO=dict(N=150,MOUNT=30,CAT=48,LIFT=74,UP=(74,138))                                          # length from the source, moments are guesses until it is drawn: she takes the broom, the cat jumps up, off the ground, the rise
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
    G=GO; n=G['N']*PIC; sec=n/SR; p=lambda x:x/FPS; S=Sheet(sec); W=Sheet(sec); r=np.random.default_rng(90); base=over(np.tile(loop(),(2,1))[:n],dawn(-sec,0.),min(1.,sec*.3),sec*.45)[:n]
    S.put(swish(.6,350,2100,1,.4),p(G['MOUNT']-6),-30).put(OPEN.creak(r,.5,26,58,(260,610,1250)),p(G['MOUNT']),-30,-.05).put(OPEN.buckle(r,4),p(G['MOUNT']+4),-29,.05)
    S.put(swish(.25,700,3000,2),p(G['CAT']-6),-34,.15).put(thump(190,110,.035,3,.6),p(G['CAT']),-28,.12).put(OPEN.leather(r),p(G['CAT']+2),-31,.1)
    S.put(crunch(.22,4,380,3000,30),p(G['LIFT']-2),-27).put(thump(120,66,.06,5,.5),p(G['LIFT']),-28); a,b=G['UP']; d=p(b-a); k=int(d*SR); u=np.arange(k)/k; x=sweep(noise(k,6,.7),170+800*np.sin(np.pi*u)**1.2,1.7); S.put(x/rms(x)*np.sin(np.pi*u)[:,None]**1.6,p(a),-22)
    for i in range(14): z=(i+.5)/14; W.put(bell(SCALE[(i*2)%5]*2**(1+i%3),.12+.12*z,10+i,0.),p(G['LIFT'])+z*d*.8,-37-4*z,r.uniform(-.6,.6))
    t=np.arange(n)/SR; w=np.interp(t,[sec-.6,sec-.08],[1,0])[:,None]; return base+(S.y+room(W.y,1.8,.5,lo=250,hi=5200)[:n])*w
ALL=dict(start_loop=lambda: dict(y=loop(),pre=loop()[-SR:],post=loop()[:SR]),start_go=lambda: dict(y=go(),pre=loop()[-SR:],post=dawn(0,.1)))
if __name__=='__main__':
    for k in sys.argv[1:] or ALL: write(name=k,**ALL[k]()); report(k,read(OUT/(k+'.mp3')))
