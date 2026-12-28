#!/usr/bin/env python3
"""music.py [out folder] - the music of the run through the clockwork city: 5400 pictures = 180 s, computed from the score below, no recording, no other piece used.
One tune (THEME) goes through all places: music box in D minor by gaslight, horns between the hammers, the great waltz in the engine, G major in the garden, D major under the twelve strokes, every one of which is a D.
All times are pictures from beat.py. Levels are dB of the loudest 50 ms before the last step. python3 l2/sound/music.py -> l2/sound/music.mp3 (and a report)"""
import sys,subprocess,json
from pathlib import Path
HERE=Path(__file__).resolve().parent; sys.path.insert(0,str(HERE))
from instr import *
from beat import P,N,PARTS,STROKE,bar
from functools import lru_cache
FPS=30; LEN=N*SR//FPS; TAIL=int(1.0*SR)
BUS={k:np.zeros((LEN+TAIL,2)) for k in ('near','hall')}
def add(x,n,level,pan=0.,bus='hall',w=.05):
    x=place(x,pan) if x.ndim==1 else x; x=x*(db(level)/(loudest(x,w)+1e-12)); y=BUS[bus]; i=int(round(n*SR/FPS)); a,b=max(0,-i),min(len(x),len(y)-i)
    if b>a: y[i+a:i+b]+=x[a:b]
@lru_cache(None)
def made(f,m,sec,v,seed): return f(m,sec,v,seed) if seed is not None else f(m,sec,v)
def play(f,n,m,pulses,level,pan=0.,bus='hall',v=.7,legato=1.,seed=None):   # instrument, picture, pitch, length in pulses
    s=round(pulses*P/FPS*legato,3); add(made(f,m,s if seed is not None else RING.get(f,2.),v,seed),n,level,pan,bus)
RING={musicbox:2.2,celesta:1.6,glock:2.,harp:2.4,tubular:4.,pizz:.9}
def line(f,n0,notes,level,pan=0.,bus='hall',v=.7,up=0,seed=0,legato=1.02,unit=1.):       # notes: (pulse, length, pitch[, dB])
    for q in notes: play(f,n0+q[0]*P*unit,q[2]+up,q[1]*unit,level+(q[3] if len(q)>3 else 0),pan,bus,v,legato,seed if f not in RING else None)
def chord(f,n,ms,pulses,level,v=.6,seed=0,spread=.5,bus='hall',legato=1.03):
    for i,m in enumerate(ms): play(f,n,m,pulses,level-10*np.log10(len(ms)),spread*(i-(len(ms)-1)/2)/max(1,len(ms)-1)*2,bus,v,legato,seed+i if f not in RING else None)
# the tune: 8 bars of 3
MIN=((0,1,69),(1,1,74),(2,1,72),(3,2,76),(5,1,69),(6,1,77),(7,1,76),(8,1,72),(9,3,74),(12,1,67),(13,1,72),(14,1,70),(15,2,74),(17,1,65),(18,1,67),(19,1,69),(20,1,73),(21,3,69))
MAJ=((0,1,69),(1,1,74),(2,1,73),(3,2,76),(5,1,69),(6,1,78),(7,1,76),(8,1,73),(9,3,74),(12,1,67),(13,1,73),(14,1,71),(15,2,74),(17,1,66),(18,1,67),(19,1,69),(20,1,73),(21,3,69))
def s1():
    b=lambda k,p=0: bar('S1',k,p)
    for i in range(9): add(tick(1,i),2+i*3.2,-33-.5*(8-i)%3,-.2,'near')                                  # somebody winds it up
    for i in range(3,36+42): add(tick(i,i%7),i*P,-35 if i<36 else -35-(i-36)*.3,.25 if i%2 else -.25,'near')      # the escapement; it goes on over the canal, farther and farther
    for k,m in ((0,81),(1,74)): play(musicbox,b(k,1.5),m,1,-27,.1,'near')
    line(musicbox,b(2),MIN,-19,.06,'near',up=12)
    for k,(r,x,y) in enumerate(((50,57,65),(45,57,64),(53,57,60),(50,57,65),(43,58,62),(46,58,65),(45,55,64),(45,57,61),(50,57,65),(50,60,66))):
        for q,m,l in ((0,r+12,-27),(.5,x+12,-32),(1,y+12,-30),(1.5,x+12,-33),(2,y+12,-31),(2.5,x+12,-33)): play(musicbox,b(k+2,q),m,1,l,-.12,'near')
        if k>=4: chord(bowed,b(k+2),(r,x,y),3,-31+.6*(k-4),.35,100+k)
    line(musicbox,b(10),((0,1,81),(1,1,86),(2,1,84),(3,2,81)),-23,.06,'near'); play(pizz,b(10),50,1,-25); play(pizz,b(11),50,1,-24)
def s2():
    C=((43,58,62,67),(39,58,63,67),(46,58,62,65),(41,57,60,65),(43,58,62,67),(36,57,63,67),(45,55,61,64))
    for k,c in enumerate(C):
        n=bar('S2',k); r,x,y,z=c
        for q,m in enumerate((r+12 if r<41 else r,x,y,z,y,x)): play(harp,n+q*P,m,1,-24-(0 if q==0 else 4),-.25+.1*q)
        for q,m in enumerate((z+12,y+12,z+12)): play(celesta,n+(1.5+1.5*q)*P,m,1,-33,.3)
        chord(bowed,n,(r,x,y,z),6,-27,.45,120+k)
    line(reed,bar('S2',0),((0,3,74),(3,2,70),(5,1,72),(6,3,70),(9,3,67),(12,2,65),(14,1,70),(15,3,74),(18,3,72),(21,3,69),(24,2,70),(26,1,69),(27,2,67),(29,1,70),(30,3,69),(33,3,72),(36,3,73),(39,3,76)),-20.5,.15,v=.55,seed=1)
    for q in range(24): play(spicc,960+q*8,(43 if q<12 else 48),.4,-28+q*.18,.1,v=.5,seed=q%3)          # the bridge turns: iron underneath, a tread of low strings; at 1152, on the first beat of a bar, it stops
    add(drum(45),1152,-19); add(hammer(1.5,1.2,5),1152,-23,.5)
    for k in range(7): play(pizz,bar('S2',k),C[k][0] if C[k][0]>38 else 48,1,-23); play(pizz,bar('S2',k,3),C[k][1]-12,1,-27)
def s3():
    R=(38,38,38,45,41,38,43,46,43,45,45); X=((50,53,57),(50,53,57),(50,53,57),(52,57,60),(53,57,60),(50,53,57),(50,55,58),(50,53,58),(52,55,58),(52,57,61),(55,57,61))
    for k,r in enumerate(R):
        n=bar('S3',k); f=X[k]; a=min(1,(k+3)/5)
        for q,m in enumerate((r,r,f[1]-12 if f[1]-12>37 else f[1],r,f[2]-12,r,f[0],r)):
            if k==10 and q>4: break
            play(spicc,n+q*8,m,.42,-22-4*(1-a)+(2 if q in (0,4) else 0),-.3,v=.55+.3*a,seed=q%3); play(spicc,n+q*8,m+12,.42,-27-4*(1-a),.3,v=.55+.3*a,seed=3+q%3)
        if k<11: add(hammer(1.15,1.3,1),n,-14.5,-.25)
        if k<10: add(hammer(.85,1.1,2),n+32,-16.5,.25)
        for q in range(4):
            if n+8+q*16<1888: add(anvil(.6,q,(1,1,1.4983,1)[q]),n+8+q*16,-31+(2 if q==3 else 0),.4,'hall')
        if k>=2: chord(bowed,n,tuple(m+12 for m in f),4,-28+.7*(k-2),.5+.04*k,140+k)
        add(drum(r if r>40 else r+0),n,-23+.3*k)
    T=((0,1,57),(1,1,62),(2,2,60),(4,3,64),(7,1,57),(8,1.5,65),(9.5,.5,64),(10,2,60),(12,4,62)); U=((0,1,67),(1,1,72),(2,2,70),(4,3,74),(7,1,65),(8,1,67),(9,1,69),(10,2,70),(12,2,73),(14,2,76))
    line(horn,bar('S3',2),T,-18.5,-.15,v=.62); line(horn,bar('S3',6),tuple((a,l,m-12) for a,l,m in U),-18.5,-.15,v=.72); line(bowed,bar('S3',6),U,-19,.2,v=.85,up=12,seed=9); line(bowed,bar('S3',10),((0,2,81),(2,2,85)),-20,.2,v=.8,seed=9)
    add(shimmer(1.9,2500,9000,5),1952-57,-27)
def s4():
    C=((38,57,62,65),(45,57,60,64),(41,57,60,65),(46,58,62,65),(43,58,62,67),(46,58,62,65),(40,58,62,67),(45,55,61,64))
    for k,c in enumerate(C):
        n=bar('S4',k); g=k*.55; r=c[0]
        chord(bowed,n,(r,r+12),6,-20+g*.5,.75,160+k,.3); play(pizz,n,r,1,-20); add(drum(r if r>37 else 38,1.6),n,-19+g*.6)
        for q in (2,4): chord(bowed,n+q*P,c[1:],1.7,-23+g,.6,170+k+q,.9); chord(horn,n+q*P,c[1:],1.5,-27+g,.45,q,.6)                      # one, two, three: the wheels
        for q in range(12): m=(c[1],c[2],c[3],c[1]+12,c[2]+12,c[3]+12,c[3]+12,c[2]+12,c[1]+12,c[3],c[2],c[1])[q]; play(harp,n+q*8,m+(12 if k>3 else 0),1,-28+g*.6,.45)
        for q in range(6): play(celesta,n+q*P,(c[3],c[1],c[2])[q%3]+24,1,-34+g*.7,-.4); add(tick(q,q),n+q*P,-33,(-1)**q*.35)
    line(bowed,bar('S4',0),MIN[:10],-17.5,.15,v=.75,seed=11,unit=2); line(bowed,bar('S4',4),tuple((a-12,b,c) for a,b,c in MIN[10:]),-16,.15,v=.9,seed=11,unit=2); line(bowed,bar('S4',4),tuple((a-12,b,c) for a,b,c in MIN[10:]),-18,-.1,v=.9,up=12,seed=13,unit=2)
    line(bowed,bar('S4',0),((0,6,53),(6,4,52),(10,2,48),(12,6,53),(18,6,50),(24,4,50),(28,2,48),(30,6,50),(36,6,46),(42,4,49),(46,2,52)),-22,-.3,v=.7,seed=15)       # the low voice against it
    add(shimmer(3.1,2000,9500,6),2720-93,-20); [add(drum(45,.7),2720-64+q*4,-34+q*.95) for q in range(16)]
def s5():
    C=((38,57,62,66),(38,57,62,69),(37,57,64,69),(35,59,62,66),(43,59,62,67),(42,57,62,69),(40,59,62,67),(45,57,61,64),(38,57,62,66),(43,59,62,67),(40,56,62,64)); at=[bar('S5',k) for k in range(9)]+[bar('S5 end',0),bar('S5 end',0,3)]; L=[4]*9+[3,3]
    for k,c in enumerate(C):
        n=at[k]; r=c[0]+(12 if c[0]<36 else 0)
        chord(bowed,n,(r,r+12)+c[1:],L[k],-17.5 if k<8 else -18.5,.75,200+k,.9); play(pizz,n,r,1,-22)
        for q in range(2*L[k]): play(harp,n+q*8,(c[1],c[2],c[3],c[1]+12,c[2]+12,c[3]+12,c[2]+12,c[1]+12)[q],1,-26,.4)
        if k%4==0: add(drum(38 if k!=4 else 43,1.8),n,-17 if k==0 else -21)
    A=((0,3,69),(3,1,74),(4,4,78),(8,2,76),(10,2,73),(12,3,74),(15,1,71),(16,2,71),(18,2,74),(20,3,81),(23,1,78),(24,2,79),(26,2,76),(28,4,76)); B=((0,2,78),(2,2,81),(4,3,83),(7,3,80))
    line(horn,bar('S5',0),A,-16.5,-.15,v=.62,up=-12); line(bowed,bar('S5',0),A,-16.5,.2,v=.85,seed=21); line(bowed,bar('S5',8),B,-17,.2,v=.8,seed=21); line(bowed,bar('S5',8),B,-20,-.2,v=.7,up=-12,seed=23)
    add(tubular(74),2720,-22,.2); [play(glock,n,m,1,-29,.35) for n,m in ((at[0],86),(at[1],90),(at[3],86),(at[5],93),(at[8],90),(at[9],91))]
def whale(ms,sec,seed):                                         # it calls: one deep voice that slides, in the key of the music
    t=T(sec); f=np.interp(t/sec,np.linspace(0,1,len(ms)),[hz(m) for m in ms]); f=f*(1+.004*np.sin(TAU*3.1*t)); x=tone_(f,((1,1.),(2,.7),(3,.42),(4,.25),(5,.12),(6,.08))); return ends(x*np.sin(np.pi*np.minimum(1,t/sec))**.7*(.85+.15*wander(len(t),5,seed)),.05,.2)
def tone_(f,parts): ph=TAU*np.cumsum(f)/SR; return sum(g*np.sin(k*ph) for k,g in parts)
def s6():
    H=((57,61,64),(57,61,66),(57,61,64),(56,59,64),(56,61,64),(57,61,66),(57,62,66),(57,61,66),(56,59,64),(56,62,64),(57,61,64),(57,61,64),(59,62,66),(57,62,66),(57,62,66),(60,62,66)); R=(45,45,45,40,49,42,38,42,40,40,45,45,47,43,38,38)
    for k,c in enumerate(H):
        n=bar('S6',0)+k*48; thin=-4 if k in (10,11) else -3 if k<2 else 0
        chord(bowed,n,tuple(m+12 for m in c),3,-25+thin,.5,230+k,1.); play(pizz,n,R[k],1,-25+thin); chord(bowed,n,(R[k],),3,-29,.4,250+k)
        for q in range(6): play(harp,n+q*8,(c[0],c[1],c[2],c[0]+12,c[2],c[1])[q]+12,1,-27+thin,-.35+.14*q); play(celesta,n+q*8+4,(c[2],c[0]+12,c[1]+12,c[2]+12,c[1]+12,c[0]+12)[q]+12,1,-32+thin,.45-.15*q)
    play(glock,bar('S6',0),93,1,-24,.15); play(glock,bar('S6',0,3),88,1,-26,.15); line(glock,bar('S6',1),MAJ,-22,.15,up=19); line(flute,bar('S6',1),MAJ,-21,.1,v=.6,up=7,seed=2)
    line(flute,bar('S6',5),((0,3,81),(3,3,85),(6,3,83),(9,2,81),(11,1,78),(12,3,81),(15,3,84)),-20.5,.1,v=.6,seed=3)
    add(whale((38,45,43.5,45),3.1,1),3680,-20,-.3); add(band(whale((38,45,50,48),2.9,2),0,420),4064,-22.5,.7)          # the second call comes from far off on the right, behind the clouds
def s7():
    rng=np.random.default_rng(1207)
    C=((43,59,62,67),(42,57,62,66),(47,59,62,66),(40,59,64,67),(48,60,64,67),(47,59,62,67),(45,60,62,66),(38,57,62,66),(43,59,62,67),(42,57,62,66))
    for k,c in enumerate(C):
        n=bar('S7',k); play(pizz,n,c[0],1,-23); play(pizz,n+2*P,c[1]-12,1,-29)
        for q in range(6): play(harp,n+q*8,(c[1],c[2],c[3],c[2]+12,c[3],c[2])[q],1,-28-(q%2)*2,-.3)
        chord(bowed,n,c[1:],3,-30,.35,260+k,.9)
        for q in range(2): play(glock,n+int(rng.integers(0,6))*8,(c[1],c[2],c[3])[int(rng.integers(0,3))]+24,1,-35+rng.uniform(-2,2),rng.uniform(-.7,.7))                # brass butterflies
    line(flute,bar('S7',0),MAJ,-19.5,.15,v=.7,up=5,seed=4,legato=.96)
    line(reed,bar('S7',0),((0,3,59),(3,2,62),(5,1,60),(6,2,59),(8,1,62),(9,3,64),(12,2,64),(14,1,60),(15,3,59),(18,2,60),(20,1,62),(21,3,57)),-24,-.25,v=.5,seed=5)
    line(oboe,bar('S7',8),MAJ[:5],-19.5,-.15,v=.55,up=5,seed=6,legato=.96); line(flute,bar('S7',8),((1,1,86),(2,1,83),(3,3,81)),-22.5,.2,v=.6,seed=4); line(reed,bar('S7',8),((0,3,59),(3,3,57)),-25,-.3,v=.5,seed=5)
def clang(k): t=T(.5); r=np.random.default_rng(90+k); x=sum(g*np.exp(-t/d)*np.sin(TAU*q*t+r.uniform(0,6)) for q,g,d in ((1174.7,.8,.20),(1762,.7,.13),(2349.3,.8,.10),(3140,.5,.07),(4210,.35,.045))); k=int(.03*SR); x[:k]+=.9*band(r.standard_normal(k),700,4500)*np.exp(-np.arange(k)/SR/.006); return ends(x,.0006,.05)
def s8():
    rng=np.random.default_rng(1208)
    C=((43,59,62,67),(47,59,62,66),(40,59,64,67),(45,59,62,67),(45,57,61,67)); M_=((0,1,62),(1,1,67),(2,2,66),(4,1,66),(5,1,71),(6,2,69),(8,1,71),(9,1,76),(10,2,74),(12,1,74),(13,1,79),(14,2,76),(16,1,73),(17,1,76),(18,1,79),(19,1,81)); n0=bar('S8 rise',0)      # up the tower: the first three notes of the tune, each time a step higher
    for k,c in enumerate(C):
        n=bar('S8 rise',k); g=1.6*k; chord(bowed,n,c,4,-27+g,.35+.08*k,270+k,.9 if k<4 else 1.); play(pizz,n,c[0],1,-24+g*.5)
        for q in range(8):
            if k: play(spicc,n+q*8,c[0]+(12 if q%4==3 else 0),.4,-29+g+(2 if q%4==0 else 0),-.1,v=.45+.08*k,seed=q%3)
            if k>1: play(harp,n+q*8,(c[1],c[2],c[3],c[1]+12,c[2]+12,c[3]+12,c[2]+12,c[1]+12)[q],1,-31+g*.6,.4)
        for q in range(4): add(tick(q,q),n+q*P,-32+(4*k+q)*.45,(-1)**q*.3)                 # the clock comes nearer
    line(reed,n0,M_[:3],-20,-.1,v=.5,seed=7); line(oboe,n0,M_[3:6],-20,-.15,v=.55,seed=7); line(horn,n0,M_[6:],-20.5,-.15,v=.6,up=-12,seed=7); line(bowed,n0,M_[6:],-20,.2,v=.75,seed=31); line(bowed,n0,M_[9:],-21,.3,v=.8,up=12,seed=33)
    add(shimmer(3.,2500,9500,7),4960-90,-23); [add(drum(45,.7),4960-64+q*4,-35+q*.9) for q in range(16)]
    C=((38,57,62,66),(47,59,62,66),(43,59,62,66),(40,59,62,67),(40,59,62,67),(42,57,62,69),(47,59,62,66),(43,59,62,67),(45,57,62,66),(43,59,62,66),(45,57,62,67),(38,57,62,66)); M_=(69,74,73,76,76,81,78,79,81,78,76,74)
    for k,(c,m) in enumerate(zip(C,M_)):
        n=STROKE[k]; last=k==11; L=5.4 if last else 2; D=99. if last else .75; add(greatbell(62,6.,1.,D),n,-12.5,0.,'hall'); add(greatbell(50,6.,1.,D),n,-18.5,0.,'hall'); add(clang(k),n,-13.5,0.,'near',.02)       # the blow itself must stand out of the orchestra: one counts to twelve
        if last: L=4.4
        chord(bowed,n,(c[0],c[0]+12)+c[1:],L,-21.5+.12*k,.72,280+k,.9); play(horn,n,m-12,L,-20,-.15,v=.62,seed=1); play(bowed,n,m,L,-16.5,.2,v=.9,seed=41); play(bowed,n,m+12,L,-19.5,.3,v=.8,seed=43)
        if k%2==0 or last: add(drum(38 if c[0]<40 else 43 if c[0]==43 else 45,1.8),n,-20)
        if not last:
            for q in range(4): play(harp,n+q*8,(c[1],c[2],c[3],c[2]+12)[q]+12,1,-31,.4)
            if k<10:
                for q in range(6): play(glock,n+4+q*5.333,(c[1],c[2],c[3])[int(rng.integers(0,3))]+(24 if q%2 else 36 if c[1]<58 else 24),1,-37,rng.uniform(-.8,.8))        # the doves
        elif last:
            for q,x in enumerate((50,57,62,66,69,74,78,81)): play(harp,n+q*2.5,x,1,-24,-.4+.1*q)
    for q,m,l in ((3,81,-25),(4,86,-27)): play(musicbox,5312+q*P,m,1,l,.05,'near')                                    # and the little box, once more
def loud(y):
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128=peak=true','-f','null','-'],input=y.astype('<f4').tobytes(),capture_output=True).stderr.decode(); s=r[r.rindex('Summary'):]; g=lambda k: float(s.split(k)[1].split()[0]); return g('I:'),g('LRA:'),g('Peak:')
def halls():
    y=room(BUS['near'],1.3,.22,3,250,5500)[:LEN]+room(BUS['hall'],3.0,.42,5,160,5200)[:LEN]; return band(y,28,None)
def limit(y,aim=-16.,top=.80):
    for _ in range(3):                                          # to the loudness aimed at; only the highest peaks give way, softly
        y*=db(aim-loud(y)[0]); k=int(.004*SR); e=np.abs(y).max(1); from_=np.lib.stride_tricks.sliding_window_view(np.pad(e,(k,k)),2*k+1)[::8].max(1); e=np.interp(np.arange(LEN),np.arange(len(from_))*8,from_); g=np.minimum(1,top/np.maximum(e,1e-9)); g=np.convolve(np.pad(g,(k,k),mode='edge'),np.hanning(2*k+1)/np.hanning(2*k+1).sum(),'valid'); y*=g[:,None]
    f=int(.03*SR); y[:200]*=np.linspace(0,1,200)[:,None]; y[-f:]*=np.linspace(1,0,f)[:,None]; return y
PARTS_=(s1,s2,s3,s4,s5,s6,s7,s8); GAIN=(1.,0.,3.,.5,.5,0.,0.,1.)                        # dB for whole parts, against each other
def alone(i): [b.fill(0) for b in BUS.values()]; PARTS_[i](); return {k:(b*db(GAIN[i])).astype('f4') for k,b in BUS.items()}
def score(): return limit(score_raw())
def score_raw():
    from multiprocessing import Pool
    with Pool(4) as p:
        for r in p.imap_unordered(alone,(4,3,2,5,6,7,1,0),1):
            for k in BUS: BUS[k]+=r[k]
    return halls()
if __name__=='__main__':
    import time; t=time.time(); y=score(); out=Path(sys.argv[1]) if len(sys.argv)>1 else HERE; out.mkdir(parents=True,exist_ok=True)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-ar','48000','-c:a','libmp3lame','-b:a','192k',str(out/'music.mp3')],input=y.astype('<f4').tobytes(),check=True)
    print('made in %.0f s, %.3f s long; %.1f LUFS, range %.1f LU, peak %.1f dB'%(time.time()-t,len(y)/SR,*loud(y)))
    for p,q in zip(PARTS,[*PARTS[1:],(0,N)]): z=y[int(p[1]*SR/FPS):int(q[1]*SR/FPS)]; print('%-8s %5d-%5d  %6.1f dB  loudest %6.1f'%(p[0],p[1],q[1],20*np.log10(rms(z)),20*np.log10(loudest(z,.4))))
