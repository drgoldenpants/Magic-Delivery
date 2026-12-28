#!/usr/bin/env python3
"""sound_ui.py [name ...] - the small sounds of the page: game/play/sound/ui_*.mp3. The voice is the glass of the film's letters (five pieces of nearly one pitch, so no tune comes of it), paper, wax and breath.
They lie over the running flight (about -17 LUFS): a right tap must be heard through it, a hint hardly."""
import sys
from sound_kit import *
G=SCALE
def ring(S,at,level,f,d=.62,pan=0.,seed=1):                    # one touch of glass as when the cat steps on a letter: the bell, its octave a moment later, the tap below it
    S.put(bell(f,d,seed,.03),at,level,pan).put(bell(f*2,d*.42,seed+20,0.),at+.06,level-11,pan+.06).put(thump(170,105,.022,seed+40,.7),at,level-9,pan)
def dust(S,at,n,span,level,seed,o=2,rise=0.,wide=.6):          # grains of light round it: tiny bells
    r=np.random.default_rng(seed)
    for i in range(n): z=(i+.5)/n; S.put(bell(G[(i*2)%5]*2**(o+(i%3==2))*(1+.05*r.uniform(-1,1)),.10+.10*z,seed+i,0.),at+span*z**.9+r.uniform(0,.02),level+rise*z-8*(1-rise/20)*z,r.uniform(-wide,wide))
def paper(d,seed,lo=1200,hi=6500,folds=9):                     # stiff paper that is opened: a dry breath with small cracks in it
    n=int(d*SR); u=np.arange(n)/n; r=np.random.default_rng(seed); o=.55*swish(d,lo,hi,seed,.35)
    for i in range(folds):
        k=int(r.uniform(.008,.022)*SR); a=int((.06+.8*(i+r.uniform(0,.7))/folds)*(n-k)); q=np.arange(k)/SR; b=band(r.standard_normal(k),900,7000); o[a:a+k]+=b/rms(b)*np.minimum(1,q/.0008)*np.exp(-q/.004)*r.uniform(.5,1.3)
    return o*np.sin(np.pi*np.clip(u,0,1))**.35
def start(): S=Sheet(1.5); S.put(thump(150,80,.05,5,.5),0,-27); ring(S,.01,-23,G[0]*2,.45); S.put(swish(.95,500,3600,7,.4),.05,-29,.1); dust(S,.12,9,.6,-36,60,2,4); return S,.25        # a touch, and off she goes: broom and a trail of light
def card(): S=Sheet(1.05); S.put(crunch(.05,11,700,3200,5,.001),0,-26,-.05).put(thump(230,130,.018,12,.9),0,-27,-.05).put(paper(.52,13),.07,-28,.08).put(swish(.26,700,3200,14,.3),.52,-37,.15); return S,.10   # the wax breaks, the sheet unfolds, it settles
def right(): S=Sheet(1.9); ring(S,0,-18.5,G[1]*3,.55,-.03,20); ring(S,.105,-20,G[4]*3,.60,.08,21); dust(S,.17,8,.5,-34,80); return S,.30
def wrong(): S=Sheet(.5); S.put(thump(180,105,.045,30,.6),0,-26).put(swish(.30,280,1500,31,.18),0,-27,.05); r=np.random.default_rng(32); [S.put(crunch(.03,33+i,1500,4200,2,.001),.03+.045*i,-40-2*i,r.uniform(-.4,.4)) for i in range(5)]; return S,.10      # a puff and a few sparks
def hint(): S=Sheet(1.6); [S.put(back(bell(G[i%5]*4,.16,40+i,0.)[:int(.5*SR)],.05),.05+.13*i,-41+(i==1),(-.25,.05,.25)[i]) for i in range(3)]; S.put(bell(G[2]*4,.40,45,0.),.62,-39,.05); return S,.4                 # a glimmer that grows and goes
def stamp(): S=Sheet(.95); S.put(thump(165,72,.055,50,.75),.02,-19.5).put(crunch(.04,51,500,2400,5,.001),.02,-29).put(paper(.16,52,900,4200,3),.0,-37).put(paper(.22,53,900,5000,3),.17,-37,.05); ring(S,.20,-31,G[3]*3,.30,.05,54); return S,.12  # rubber on paper, lifted again
def done():                                                     # the end of the stage: ten touches of glass, one for each delivery, from left to right, light that runs over them, paper that flies up, and the cat
    S=Sheet(4.4)
    for i in range(10): ring(S,.04+.165*i,-25+.45*i+3*(i==9),G[(0,2,4,1,3)[i%5]]*(2 if i<9 else 3),.17 if i<9 else .75,-.6+.133*i,100+i)
    dust(S,1.55,22,1.3,-33,130,2,2,.9); S.put(paper(.9,150,1000,6000,14),1.3,-34,-.1).put(swish(1.4,600,4200,151,.3),1.25,-34); S.put(meow(.52,560,5),2.4,-25,.12); return S,.35
def clue():                                                     # the words rise out of the deep like the answer in the ball: a slow swell in thick liquid, dull at first, bubbles that hurry on ahead, then they lie against the glass
    S=Sheet(1.45); n=int(1.25*SR); u=np.arange(n)/n; r=np.random.default_rng(220); up=np.sin(np.pi*np.clip(u/1.02,0,1)**1.5)**1.3
    x=sweep(noise(n,221,.6),170*(780/170)**(u**1.4),1.2)*(.6+.4*wander(n,5,222))[:,None]; S.put(x/rms(x)*up[:,None],0,-30); S.put(glide(1.2,((0,98),(.7,150),(1,196)),223),0,-32)
    for i in range(13):
        z=(i+r.random())/13; f=r.uniform(260,420)*(1+.9*z); k=int(r.uniform(.05,.10)*SR); q=np.arange(k)/k; S.put(np.sin(2*np.pi*np.cumsum(f*(1+.55*q**2))/SR)*np.sin(np.pi*q)**.8*np.exp(-2.2*q),.10+.95*z**.85,-39+5*np.sin(np.pi*z),r.uniform(-.45,.45))
    S.put(thump(210,150,.03,225,.3),1.06,-33); S.put(bell(G[1]*2,.18,226,.01),1.07,-35); return S,.30
def fast(): S=Sheet(.75); n=int(.62*SR); u=np.arange(n)/n; x=sweep(noise(n,160,.6),np.interp(u,[0,.6,1],[420,2100,1500]),1.4); S.put(x/rms(x)*(u**.8*(1-u)**1.3)[:,None],0,-26); [S.put(bell(G[i]*4,.09,165+i,0.),.05+.075*i,-37,-.4+.4*i) for i in range(3)]; return S,.12
def glide(sec,f,seed,partials=((1,1.),(2.01,.30),(3.02,.10))):       # a soft voice whose pitch follows the points f (share of the time, Hz)
    n=int(sec*SR); u=np.arange(n)/n; return tone(np.exp(np.interp(u,[q[0] for q in f],[np.log(q[1]) for q in f])),seed,partials)*np.sin(np.pi*np.clip(u,0,1)**.8)**1.4
def nothing(): S=Sheet(.32); S.put(thump(140,88,.034,170,.5),0,-28).put(swish(.2,180,620,171,.2),0,-33); return S,.05                    # a finger on empty air: dull, small, no light in it
def empty():                                                    # the tenth try is gone: a glass that is held shut, a breath let out, the paper sinks
    S=Sheet(1.35); S.put(bell(G[0]*2,.13,175,.05),0,-24,-.04).put(thump(150,70,.06,176,.6),0,-23); n=int(.95*SR); u=np.arange(n)/n; x=sweep(noise(n,177,.7),np.interp(u,[0,.25,1],[900,1000,240]),1.4); S.put(x/rms(x)*(np.minimum(1,u/.18)*(1-u)**1.4)[:,None],.10,-28); S.put(glide(.8,((0,262),(1,165)),178),.12,-32,.04); S.put(paper(.35,179,700,3000,4),.72,-38,.1); return S,.15
BOWL=(1130,1870,2740,3910,5230)                                 # a small bowl of tin on the floor: tones that do not belong together, soon over
def drop(k,seed,tin=1.):                                         # a small dry biscuit falls in: a hard little knock, the bowl answers, it hops twice and lies
    n=int(.42*SR); y=np.zeros(n); r=np.random.default_rng(seed); at=0.
    for h in range(3):
        g=(1,.42,.17)[h]*r.uniform(.85,1.15); m=int(.26*SR); t=np.arange(m)/SR; f=r.uniform(.94,1.06)
        x=1.0*band(r.standard_normal(m),1300*f,5200,1)*np.exp(-t/.0035)+.55*np.sin(2*np.pi*620*f*t)*np.exp(-t/.007); x/=np.abs(x).max()
        x+=tin*sum(r.uniform(.25,1)*w*np.sin(2*np.pi*q*t+r.uniform(0,6))*np.exp(-t/(.055*(BOWL[0]/q)**.7)) for q,w in zip(BOWL,(.42,.36,.24,.14,.07)))
        i=int(at*SR); q=min(m,n-i); y[i:i+q]+=g*(x*np.minimum(1,t/.0006))[:q]; at+=(.062,.041)[min(h,1)]*r.uniform(.8,1.25)
    return y
def chow_(k): S=Sheet(.46); S.put(drop(k,180+7*k),0,-25.5,(-.06,.08,.01)[k]).put(crunch(.05,186+k,1500,5200,4,.001),.012,-37,(-.06,.08,.01)[k]); return S,.10
def chow(): return chow_(0)
def chow_2(): return chow_(1)
def chow_3(): return chow_(2)
def buy():                                                      # biscuits are counted out of the hand on to paper, it is folded over them, and a light goes on
    S=Sheet(1.35); r=np.random.default_rng(190)
    for i in range(7): S.put(drop(0,191+i,.12)[:int(.2*SR)],.01+.052*i+r.uniform(0,.014),-28-.4*i,r.uniform(-.35,.35))
    S.put(crunch(.07,200,500,2600,6,.001),.40,-29,-.05).put(thump(170,95,.04,201,.7),.42,-24).put(paper(.22,202,500,2600,4),.44,-33); ring(S,.62,-24,G[1]*2,.45,.05,203); return S,.22
def slow_in(): S=Sheet(1.15); n=int(.95*SR); u=np.arange(n)/n; x=sweep(noise(n,210,.6),2300*(260/2300)**(u**.7),1.3); S.put(x/rms(x)*(np.minimum(1,u/.10)*(1-u)**1.1)[:,None],0,-27); S.put(glide(.95,((0,523),(.35,330),(1,175)),211),0,-26); S.put(bell(G[3]*2,.5,212,.05),.02,-33,.1); return S,.35         # time sinks: breath and voice bend down
def slow_out(): S=Sheet(.95); n=int(.72*SR); u=np.arange(n)/n; x=sweep(noise(n,215,.6),260*(2600/260)**(u**1.2),1.3); S.put(x/rms(x)*(u**1.1*np.minimum(1,(1-u)/.25))[:,None],0,-28); S.put(glide(.72,((0,175),(.6,330),(1,523)),216),0,-27); S.put(bell(G[3]*2,.25,217,.02),.52,-33,.1); return S,.25    # and up again, quicker
ALL=dict(start=start,card=card,right=right,wrong=wrong,hint=hint,stamp=stamp,done=done,fast=fast,nothing=nothing,empty=empty,chow=chow,chow_2=chow_2,chow_3=chow_3,buy=buy,slow_in=slow_in,slow_out=slow_out,clue=clue)
if __name__=='__main__':
    for k in sys.argv[1:] or ALL:
        S,air=ALL[k](); y=room(S.y,1.3,air,lo=300,hi=6000)[:S.n]; y=soft(band(y,60,None)); y=ends(y,.0015,.25 if S.sec>.9 else .12); write(y,'ui_'+k,96); report('ui_'+k,read(OUT/('ui_%s.mp3'%k)))
