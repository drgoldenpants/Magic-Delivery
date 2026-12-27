#!/usr/bin/env python3
"""sound_start.py [start_loop] [start_go] - the start page: the morning at the farm, the girl and the cat wait (repeats without a seam); then she takes her seat on the broom, up to picture 0 of the flight.
The loop is closed: its end flows into its own beginning, sounds that begin late ring on at the front. start_go begins as the loop begins, and ends in the same morning (dawn) as home."""
import sys
from sound_portal import *
LOOP=dict(N=240,PURR=(66,205),SWING=(218,226,237,8,19),SINK=24,RISE=178)                  # pictures, from src/69zc_game_start.js 0cf6a1d: she waves over the seam, the arm sinks, rests while she looks at the cat (which purrs), rises again
GO=dict(N=150,SWINGS=(4,12,19,26),SINK=28,TURN=(30,54),STEPS=(33,42,50),BROOM=66,FEET=(74.5,84),OFF=95,SEAT=(98,144),CATUP=(4,20),
 CATWAY=((0,0),(20,0),(34,.0607),(46,.171),(66,.421),(104,.90),(118,.982),(126,1)))         # 69zc_game_start.js 7a7ff5b: there the landing at night is told backwards (its pictures = part_end's numbers + 3119 = 9238 + the clock of 27zz_wave.js): she waves on, the arm sinks, she turns from the eye, the broom rises beside her, two steps to it, her feet leave the ground, she slides on to the stick. The cat gets up, slips past her and gallops ahead: how far of its way at which picture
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
def gallop():                                                   # (picture, side, weight) of every paw the cat puts down, worked out as in the scene: length of its bounds over the way, the way over the pictures
    W=7.9; d=np.arange(0,W,.01); g=lambda a,b,x:(lambda u:u**3*(u*(u*6-15)+10))(np.clip((x-a)/(b-a),0,1)); lam=.34+(1.05-.34)*g(.2,2.2,d)*(1-g(W-2.2,W-.5,d)); ph=np.cumsum(.01/lam); m=np.arange(0,130,.05); D=np.interp(m,*zip(*GO['CATWAY']))*W; P=np.interp(D,d,ph); v=np.interp(m,m[1:],np.diff(D)/.05)
    o=[]
    for i,h in enumerate((.56,.46,0,.10)):
        for n in range(0,int(P[-1])+1):
            if P[0]+.02<n+h<P[-1]-.02: q=float(np.interp(n+h,P,m)); o.append((q,(-1,1,-1,1)[i],float(np.clip(np.interp(q,m,v)/.09,.25,1))))
    return sorted(o)
def go():
    G=GO; n=G['N']*PIC; sec=n/SR; p=lambda x:x/FPS; S=Sheet(sec); W=Sheet(sec); C=Sheet(sec); r=np.random.default_rng(90); base=over(np.tile(loop(),(2,1))[:n],dawn(-sec,0.),min(1.,sec*.3),sec*.45)[:n]
    for i,q in enumerate(G['SWINGS']): S.put(swish(.30,380,2300 if i%2 else 1900,400+i),p(q-4),-35.5,.12 if i%2 else 0)
    S.put(swish(.6,260,1500,410,.35),p(G['SINK']),-35,.05)
    a,b=G['TURN']; S.put(swish(p(b-a)+.25,260,1500,411,.45),p(a-3),-31,-.03)                                                       # she turns, the skirt swings after her, her soles on the gravel
    for i,q in enumerate(G['STEPS']+G['FEET']): S.put(crunch(.15,412+i,420,3000,18),p(q),-30.5+r.uniform(-1.5,1),-.05+.05*(i%2)).put(thump(115,70,.045,420+i,.4),p(q),-34)
    S.put(swish(.34,1100,5000,430,.35),p(G['BROOM']-6),-31,-.12).put(OPEN.creak(r,.4,30,70,(260,610,1250)),p(G['BROOM']+2),-33,-.1)     # the broom rises beside her: straw comes off the path, the stick gives
    for i in range(12): z=(i+.5)/12; W.put(bell(SCALE[(i*2)%5]*2**(1+i%3),.12+.12*z,440+i,0.),p(G['BROOM']-3)+z*1.5,-37.5-3*z,r.uniform(-.6,.6))
    S.put(crunch(.16,450,420,3000,16),p(G['OFF']-1),-29.5).put(swish(.55,350,1900,451),p(G['OFF']),-31,-.03).put(OPEN.leather(r,.4),p(G['OFF']+7),-32,.05).put(OPEN.creak(r,.5,26,58,(260,610,1250)),p(G['OFF']+9),-31,-.05).put(OPEN.buckle(r,3),p(G['OFF']+11),-31,.05)      # off the ground, on to the stick
    a,b=G['SEAT']; k=int(p(b-a)*SR); u=np.arange(k)/k; x=sweep(noise(k,6,.7),170+420*np.sin(np.pi*u)**1.2,1.7); S.put(x/rms(x)*np.sin(np.pi*u)[:,None]**1.6,p(a),-29)
    S.put(swish(.35,700,2600,460),p(G['CATUP'][0]),-38,.2)
    for i,(q,z,g) in enumerate(gallop()): f=q/126; S.put(thump(200,118,.022,470+i%40,.6),p(q),-33+8*np.log2(g)-4*f+r.uniform(-1.5,1),-.25*(1-f)-.1+.05*z).put(crunch(.05,520+i%40,800,3800,5),p(q),-35.5+8*np.log2(g)-4*f+r.uniform(-2,1.5),-.25*(1-f)-.1+.05*z)
    t=np.arange(n)/SR; w=np.interp(t,[sec-.35,sec-.05],[1,0])[:,None]; return base+soft(S.y+room(W.y,1.8,.5,lo=250,hi=5200)[:n],10.)*w*db(2+GAIN)      # soft: no stone cracks at the ear
ALL=dict(start_loop=lambda: dict(y=loop(),pre=loop()[-SR:],post=loop()[:SR]),start_go=lambda: dict(y=go(),pre=loop()[-SR:],post=dawn(0,.1)))
if __name__=='__main__':
    for k in sys.argv[1:] or ALL: write(name=k,**ALL[k]()); report(k,read(OUT/(k+'.mp3')))
