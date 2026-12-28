"""instr.py - the instruments of level 2, all of them computed: nothing here is a recording. Each gives a sound for a pitch (midi number) and a length in seconds; stereo or mono, loudness free (music.py sets it)."""
import sys
from pathlib import Path
import numpy as np
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'tools'/'sound'))
from kit import SR,band,noise,wander,room,rms,loudest,place,db,sweep
TAU=2*np.pi
def hz(m): return 440*2**((m-69)/12)
def T(s): return np.arange(int(s*SR))/SR
def ends(x,a=.003,b=.02):                                       # no click at the edges
    n,k,j=len(x),max(1,int(a*SR)),max(1,int(b*SR)); w=np.ones(n); w[:k]=np.linspace(0,1,k); w[-j:]*=np.linspace(1,0,j); return x*(w if x.ndim==1 else w[:,None])
def struck(m,sec,parts,seed=0,click=0.,lo=1500,hi=7000):        # something struck: partials (ratio, level, decay in seconds)
    t=T(sec); f=hz(m); r=np.random.default_rng(seed+int(m*10)); x=sum(g*np.exp(-t/d)*np.sin(TAU*f*q*t+r.uniform(0,.6)) for q,g,d in parts if f*q<15000); x=x*np.minimum(1,t/.0012)
    if click: k=int(.012*SR); x[:k]+=click*band(r.standard_normal(k),lo,hi)*np.exp(-np.arange(k)/SR/.0025)
    return ends(x,.0008,.05)
def musicbox(m,sec=2.2,v=1.): return struck(m,sec,((1,1.,.75*2**((76-m)/24)),(2.003,.10,.35),(6.27,.16*v,.10),(17.5,.03,.03)),1,.10)          # a tooth of a steel comb
def celesta(m,sec=1.6,v=1.): return struck(m,sec,((1,1.,.55),(2.,.05,.4),(4.0,.22,.16),(9.1,.05*v,.05)),2,.03)
def glock(m,sec=2.,v=1.): return struck(m,sec,((1,1.,.9),(2.756,.32,.32),(5.40,.13*v,.10)),3,.05,3000,9000)
def harp(m,sec=2.4,v=1.): f=hz(m); return struck(m,sec,tuple((k*(1+.00012*k*k)**.5,(1/k**1.15)*abs(np.sin(np.pi*k*.29))*(1 if k<3 else v),1.5*(55/f)**.22/k**.62) for k in range(1,15)),4,.04,500,3000)
def tubular(m,sec=4.,v=1.): return struck(m-12,sec,((2,1.,1.5),(3.0,.42,1.3),(4.17,.55,1.0),(5.43,.36*v,.7),(6.79,.24*v,.45),(8.21,.12,.25),(1.01,.25,1.8)),5,.06,1500,5000)
def greatbell(m,sec=6.,v=1.,damp=99.):                                   # the great clock: m is the note one hears; hum an octave under it, minor third, fifth, octave; every partial a close pair that beats slowly
    t=T(sec); f=hz(m); r=np.random.default_rng(int(m)); x=np.zeros((len(t),2))
    for q,g,d in ((.5,.55,5.5),(1.,1.,3.6),(1.2,.42,2.6),(1.5,.30,2.2),(2.,.90,2.),(2.52,.24,1.2),(3.01,.34,1.),(4.03,.26,.7),(5.2,.14*v,.4),(6.5,.10*v,.28),(8.1,.05*v,.16)):
        for s in (-1,1): x+=place(g*np.exp(-t/d)*np.sin(TAU*f*q*(1+s*.0007)*t+r.uniform(0,6.28)),s*.35)
    k=int(.05*SR); x[:k]+=.5*band(r.standard_normal((k,2)),300,2600)*np.exp(-np.arange(k)/SR/.010)[:,None]; return ends(x*(np.minimum(1,t/.002)*np.exp(-t/damp))[:,None],.001,.3)
U=np.arange(4097)/4096*TAU
def cycle(ph,parts): w=sum(g*np.sin(k*U+q) for k,g,q in parts); x=(ph/TAU%1.)*4096; i=x.astype(np.int32); f=x-i; return w[i]*(1-f)+w[i+1]*f      # one turn of a wave with all its partials, read along the phase
def bowed(m,sec,v=.7,seed=0,players=5,attack=.16,release=.28,bright=1.):   # a group of strings: each player a little off the others in pitch, time and vibrato
    s=sec+release; t=T(s); f=hz(m); r=np.random.default_rng(seed+int(m*7)); x=np.zeros((len(t),2)); K=int(min(26,9500/f)); top=(900+3400*v)*bright
    for p in range(players):
        vib=.0042*np.minimum(1,t/.5)*np.sin(TAU*(5.1+.7*r.random())*t+r.uniform(0,6.28)); ph=TAU*np.cumsum(f*(1+r.normal(0,.0021)+vib+.0016*wander(len(t),2.5,int(r.integers(1e6)),-1,1)))/SR; y=cycle(ph,[(k,1/k*(1+.5*np.cos(k*1.7+m))/(1+(k*f/top)**2.2),r.uniform(0,6.28)) for k in range(1,K+1)])
        y*=.86+.14*wander(len(t),6,int(r.integers(1e6)),-1,1); d=int(r.uniform(0,.022)*SR); u=int(.009*SR); y[:u]*=np.sin(np.linspace(0,np.pi/2,u))**2; y=np.concatenate([np.zeros(d),y[:len(y)-d]]); x+=place(y,(p-(players-1)/2)/players*1.1)
    b=band(np.random.default_rng(seed+1).standard_normal((len(t),2)),max(f,500),4200); x+=b/rms(b)*rms(x)*.05
    e=np.minimum(1,t/attack)**1.3*np.clip((s-t)/release,0,1)**1.5; return ends(x*e[:,None],.002,.01)
def spicc(m,sec=.24,v=.8,seed=0): x=bowed(m,sec,v,seed,4,.012,.10,1.15); t=np.arange(len(x))/SR; return x*(.25+.75*np.exp(-t/.10))[:,None]          # short, thrown bow
def pizz(m,sec=.9,v=1.): f=hz(m); return struck(m,sec,tuple((k,(1/k**1.3)*abs(np.sin(np.pi*k*.21)),.34*(110/f)**.25/k**.8) for k in range(1,11)),6,.10,300,1800)
def blown(m,sec,parts,breath,lo,hi,seed,attack,release,vibr,rough=0.):
    s=sec+release; t=T(s); f=hz(m); r=np.random.default_rng(seed+int(m*3)); vib=vibr*np.clip((t-.25)/.4,0,1)*np.sin(TAU*4.9*t+r.uniform(0,6)); ph=TAU*np.cumsum(f*(1+vib+.0012*wander(len(t),3,seed+5,-1,1)-.010*np.exp(-t/.03)))/SR
    a=np.minimum(1,t/attack)**1.2*np.clip((s-t)/release,0,1)**1.3*(1+vib*26)*(.93+.07*wander(len(t),4,seed+6,-1,1)); x=sum(g*np.sin(k*ph+.3*k)*a**(1+rough*(k-1)) for k,g in parts if f*k<11000); b=band(r.standard_normal(len(t)),lo,hi); return ends(x+breath*b/rms(b)*rms(x)*a,.002,.01)
def flute(m,sec,v=.7,seed=0): return blown(m,sec,((1,1.),(2,.32*v+.08),(3,.12*v),(4,.04)),.16,900,5200,11+seed,.055,.11,.0045)
def reed(m,sec,v=.7,seed=0): return blown(m,sec,((1,1.),(2,.05),(3,.55*v+.1),(4,.05),(5,.30*v),(6,.05),(7,.16*v),(9,.08*v)),.04,700,3500,21+seed,.045,.10,.0012,.05)      # like a clarinet: the odd partials
def oboe(m,sec,v=.7,seed=0): return blown(m,sec,((1,.55),(2,.9),(3,1.),(4,.62),(5,.40),(6,.2),(7,.12),(8,.07)),.03,900,4200,31+seed,.04,.10,.0035,.05)
def horn(m,sec,v=.7,seed=0):                                    # soft brass, three of them: the louder, the brighter
    o=0
    for p in range(3): y=blown(m+(p-1)*.045,sec,tuple((k,np.exp(-(k-1)/(1.5+4.2*v))) for k in range(1,15)),.02,300,1800,41+seed+9*p,.085,.22,.0014,.32); o=o+place(y,(p-1)*.4)
    return o
def drum(m=38,sec=1.4,v=1.):                                    # a great kettle drum
    t=T(sec); f=hz(m); r=np.random.default_rng(int(m)+51); x=sum(g*np.exp(-t/d)*np.sin(TAU*f*q*t*(1+.02*np.exp(-t/.04))) for q,g,d in ((1,1.,.55),(1.5,.55,.38),(1.98,.38,.28),(2.44,.2,.2),(.5,.25,.2))); k=int(.05*SR); x[:k]+=.7*v*band(r.standard_normal(k),150,1400)*np.exp(-np.arange(k)/SR/.009); return ends(x,.001,.05)
def hammer(size=1.,sec=1.2,seed=0):                             # a steam hammer on hot iron: weight, a dull ring, a breath of steam after it
    t=T(sec); r=np.random.default_rng(60+seed); x=np.sin(TAU*(46/size*t+26*.035*(1-np.exp(-t/.035))))*np.exp(-t/.17)*1.2; k=int(.16*SR); x[:k]+=.8*band(r.standard_normal(k),110,900)*np.exp(-np.arange(k)/SR/.028)
    for q,g,d in ((293.7,.20,.30),(441.,.13,.24),(812.,.10,.17),(1307.,.07,.12),(2240.,.035,.07)): x+=g*np.exp(-t/d)*np.sin(TAU*q/size**.5*t+r.uniform(0,6))
    s=band(r.standard_normal(len(t)),900,5200); x+=.05*s*np.clip((t-.10)/.08,0,1)*np.exp(-np.maximum(0,t-.18)/.20); return ends(x,.001,.05)
def anvil(sec=.7,seed=0,f=1.): t=T(sec); r=np.random.default_rng(70+seed); x=sum(g*np.exp(-t/d)*np.sin(TAU*q*f*t+r.uniform(0,6)) for q,g,d in ((1174.7,1.,.22),(1893,.55,.16),(2960,.5,.13),(4310,.3,.08),(6100,.15,.05))); return ends(x,.0006,.05)
def tick(kind=0,seed=0):                                        # the escapement: two small steel sounds, tick and tack
    t=T(.12); f=(2350,1830)[kind%2]; r=np.random.default_rng(80+seed); x=.6*np.exp(-t/.010)*np.sin(TAU*f*t)+.4*np.exp(-t/.018)*np.sin(TAU*f*.37*t); k=int(.02*SR); x[:k]+=.5*band(r.standard_normal(k),1200,6000)*np.exp(-np.arange(k)/SR/.0022); return ends(x,.0006,.03)
def shimmer(sec,lo,hi,seed): t=T(sec+1.6); u=np.minimum(1,t/sec); x=band(np.random.default_rng(seed).standard_normal((len(t),2)),lo,hi); return ends(x*(u**2.2*np.exp(-np.maximum(0,t-sec)/.33))[:,None],.01,.05)   # a cymbal that swells to its second sec and dies away, soft
