#!/usr/bin/env python3
"""check.py <file.mp3> - nobody can hear here, so it is measured: length, loudness of every bar, which notes are strongest in it, whether hits fall on the pulse, clicks, balance of low and high, left and right."""
import sys,subprocess
from pathlib import Path
import numpy as np
sys.path.insert(0,str(Path(__file__).resolve().parent))
from beat import *
from instr import SR,band,rms,db
FPS=30; NAMES='C C# D D# E F F# G G# A Bb B'.split()
y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','f32le','-ar',str(SR),'-ac','2','-'],capture_output=True).stdout,'<f4').reshape(-1,2).astype(float); print('length %.4f s (180 wanted), peak %.3f'%(len(y)/SR,abs(y).max())); y=y[:N*SR//FPS]
m=y.mean(1); at=lambda n:int(n*SR/FPS); L=lambda x:20*np.log10(rms(x)+1e-9)
def chroma(x):
    k=2**17; S=np.abs(np.fft.rfft(x*np.hanning(len(x)),k))**2; f=np.fft.rfftfreq(k,1/SR); w=(f>60)&(f<2100); p=np.round(12*np.log2(f[w]/440)+69).astype(int)%12; c=np.bincount(p,S[w]**.5,12); return c/c.max()
for s,k,n,p in bars():
    x=y[at(n):at(min(N,n+p*P))]; c=chroma(x.mean(1)); o=np.argsort(-c); print('%-8s %2d %5d %6.1f dB  low %5.1f mid %5.1f high %5.1f  side %5.1f  %s'%(s,k,n,L(x),L(band(x,None or 0,200)),L(band(x,200,1500)),L(band(x,1500,None)),L(x[:,0]-x[:,1])-L(x),' '.join(NAMES[i] for i in o[:5])))
# hits: where the loudness rises fastest, against the grid of half pulses
h=int(.005*SR); e=np.log(1e-5+np.array([rms(m[i:i+h]) for i in range(0,len(m)-h,h)])); d=np.maximum(0,e[4:]-e[:-4]); pk=[i for i in range(2,len(d)-2) if d[i]==d[max(0,i-12):i+13].max() and d[i]>.55]; t=(np.array(pk)+3)*h/SR*FPS; off=(t+4)%8-4
print('hits found %d, off the half-pulse grid: middle %.2f pictures, 80 %% within %.2f'%(len(t),np.median(off),np.percentile(abs(off-np.median(off)),80)))
hp=band(m,9000,None,4); q=int(.002*SR); g=np.sqrt(np.convolve(hp**2,np.ones(q)/q,'same')); b=np.array([g[i:i+SR//10].max()/(np.median(g[i:i+SR//10])+1e-5) for i in range(0,len(g)-SR//10,SR//10)]); w=np.argsort(-b)[:6]; print('sharpest places above 9 kHz (picture: times its surroundings):',', '.join('%d: %.0f'%(i*3,b[i]) for i in sorted(w)))
st=np.abs(np.diff(y,axis=0)).max(1); print('largest step between samples %.3f at picture %.0f; mean %.5f'%(st.max(),st.argmax()/SR*FPS,y.mean()))
