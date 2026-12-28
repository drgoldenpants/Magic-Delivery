#!/usr/bin/env python3
"""sound_joins.py <scratch folder> [clip ...] - what cannot be heard, measured on what Chromium really decodes (sound_decode.mjs first, into the scratch folder):
length (pictures x 1600 samples), loudness against the film, and for every join of the game: the step between the last and the first sample against the usual steps there, loudness of the 0.1 s before and behind, and the energy above 5 kHz of a click."""
import sys,json
from sound_kit import *
D=Path(sys.argv[1]); sr=48000; J=json.loads((ROOT/'game/play/stage1.json').read_text()); L={k:v['n'] for k,v in J['clips'].items()}
def get(n): return np.fromfile(D/(n+'.f32'),'<f4').reshape(2,-1).T.astype(float)
have=[p.stem for p in D.glob('*.f32') if not p.stem.startswith('ui_')]; C={n:get(n) for n in have}
for n in sorted(have):
    y=C[n]; e=[dB(rms(y[i:i+sr//4])) for i in range(0,len(y)-sr//8,sr//4)] if len(y)<sr*12 else []; print('%-13s %8.2f pictures  peak %6.1f  %s'%(n,len(y)/1600,dB(np.abs(y).max()),' '.join('%.0f'%v for v in e)))
def join(a,b):
    if a not in C or b not in C: return
    y=np.concatenate([C[a][-sr:],C[b][:sr]]); d=np.abs(np.diff(y,axis=0)).max(1); q=len(C[a][-sr:]); near=np.sort(np.concatenate([d[q-2000:q-20],d[q+20:q+2000]])); h=band(y,5000,None); hh=lambda i: rms(h[i-48:i+48]); z=[hh(q+k) for k in range(-1800,1800,100) if abs(k)>99]
    db1=[dB(rms(y[q+s:q+s+4800])) for s in (-9600,-4800,0,4800)]; r=max(d[q-3:q+3])/near[-40]; c=dB(hh(q)/max(z)); print('%-12s>%-12s step %.2f of the usual largest, high band %+5.1f dB against the loudest near it, 0.1 s: %s %s'%(a,b,r,c,' '.join('%.1f'%v for v in db1),'' if r<1.3 and c<3 and abs(db1[2]-db1[1])<3 else '  <<< look'))
from sound_portal import PASS; from sound_acts import MOM
F0={k:v['from'] for k,v in J['clips'].items() if k in L and 'from' in v}; O=sorted(F0,key=F0.get)
def upto(V): return next((k for k in O if F0[k]<V<=F0[k]+L[k]),None)          # the piece of the flight that holds the picture before V
def on(V): return next((k for k in O if F0[k]<=V<F0[k]+L[k]),None)             # the one that holds V
for a,b in zip(O,O[1:]): join(a,b)
for k,M in sorted({**MOM,'pass_driver':PASS}.items(),key=lambda q:q[1]['B']):   # an act, or the race without the letter: out of the flight at B, back into it at JOIN
    a,b=upto(M['B']),on(M['JOIN'])
    if k not in C or a not in C or b not in C: continue
    A_,B_='%s:%d'%(a,M['B']),'%s:%d'%(b,M['JOIN']); C[A_]=C[a][:(M['B']-F0[a])*1600]; C[B_]=C[b][(M['JOIN']-F0[b])*1600:]; join(A_,k); join(k,B_)
join('home',O[0]); join('start_loop','start_loop'); join('start_loop','start_go'); join('start_go',O[0])
# does what happens stand out? For every named moment of the interactions: the band in which it rises most over the 0.4 s before it, and by how much
if any(n.startswith('do_') for n in C):
    from sound_acts import MOM
    Q=((60,250),(250,700),(700,1600),(1600,3200),(3200,7000))
    for n,M in MOM.items():
        if n not in C: continue
        E=[(band(C[n],*q,)**2).mean(1) for q in Q]; o=[]
        for k,v in M.items():
            if k in ('B','P','EYE','EVERY','N','JOIN','RET','RUSH','GONE','QUIET','PACE'): continue
            for p in np.ravel(v):
                i=int(p*1600); g=[]
                for e in E:
                    a=e[max(0,i-19200):max(1,i-3200)]; h=e[max(0,i-1600):i+12800]; w=1920; c=np.cumsum(np.concatenate([[0],h])); g.append(10*np.log10((c[w:]-c[:-w]).max()/w/(a.mean()+1e-12)) if i>19200 and len(h)>w else 0)
                j=int(np.argmax(g)); o.append('%s %d: %+.0f dB (%d-%d Hz)'%(k,p,g[j],*Q[j]))
        print(n,'|',' | '.join(o))
