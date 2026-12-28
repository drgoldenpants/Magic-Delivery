#!/usr/bin/env python3
"""beat.py - the clock of the city. One pulse of 16 pictures from picture 0 to 5399 (112.5 a minute); only the metre changes from place to place.
Everything that sounds in time (music.py) reads its pictures here. python3 l2/sound/beat.py writes l2/notes/bars.csv, the list of all bars. The table for people is l2/notes/beat.md."""
from pathlib import Path
P,N=16,5400
# name, first picture, pulses in a bar, bars
PARTS=(('S1',0,3,12),('S2',576,6,7),('S3',1248,4,11),('S4',1952,6,8),('S5',2720,4,9),('S5 end',3296,6,1),('S6',3392,6,8),('S7',4160,3,10),('S8 rise',4640,4,5),('S8 noon',4960,4,6),('S8 calm',5344,3.5,1))
STROKE=[4960+32*k for k in range(12)]                          # the great clock strikes twelve
def bar(part,k,pulse=0.):                                       # picture of a place in a part: bar k (from 0), pulse in it
    p=next(q for q in PARTS if q[0]==part); return p[1]+(k*p[2]+pulse)*P
def bars(): return [(q[0],k+1,int(q[1]+k*q[2]*P),q[2]) for q in PARTS for k in range(q[3])]
for a,b in zip(PARTS,PARTS[1:]): assert a[1]+a[2]*a[3]*P==b[1],(a,b)
assert PARTS[-1][1]+PARTS[-1][2]*P==N and STROKE[0]==bar('S8 noon',0)
if __name__=='__main__':
    o=Path(__file__).resolve().parent.parent/'notes'/'bars.csv'; o.write_text('part,bar,picture,second,pulses\n'+''.join('%s,%d,%d,%.3f,%g\n'%(s,k,n,n/30,p) for s,k,n,p in bars())); print(len(bars()),'bars',o)
    T=2*3.14159265*(40/9.81)**.5; print('a pendulum of 40 m needs %.2f s to and fro = %.1f pictures; 384 pictures are right for %.1f m'%(T,T*30,9.81*(12.8/6.2831853)**2))
