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
def done():                                                     # the end of the stage: five touches of glass, one for each delivery, light that runs over them, paper that flies up, and the cat
    S=Sheet(3.9)
    for i in range(5): ring(S,.04+.19*i,-22+.4*i,G[(0,2,4,1,3)[i]]*(2 if i<4 else 3),.6+.06*i,-.5+.25*i,100+i)
    dust(S,1.0,22,1.3,-33,130,2,2,.9); S.put(paper(.9,150,1000,6000,14),.85,-34,-.1).put(swish(1.4,600,4200,151,.3),.8,-34); S.put(meow(.52,560,5),1.95,-25,.12); return S,.35
def fast(): S=Sheet(.75); n=int(.62*SR); u=np.arange(n)/n; x=sweep(noise(n,160,.6),np.interp(u,[0,.6,1],[420,2100,1500]),1.4); S.put(x/rms(x)*(u**.8*(1-u)**1.3)[:,None],0,-26); [S.put(bell(G[i]*4,.09,165+i,0.),.05+.075*i,-37,-.4+.4*i) for i in range(3)]; return S,.12
ALL=dict(start=start,card=card,right=right,wrong=wrong,hint=hint,stamp=stamp,done=done,fast=fast)
if __name__=='__main__':
    for k in sys.argv[1:] or ALL:
        S,air=ALL[k](); y=room(S.y,1.3,air,lo=300,hi=6000)[:S.n]; y=soft(band(y,60,None)); y=ends(y,.0015,.25 if S.sec>.9 else .12); write(y,'ui_'+k,96); report('ui_'+k,read(OUT/('ui_%s.mp3'%k)))
