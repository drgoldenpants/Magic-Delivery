"""sound_kit.py - what the sounds of the game share: the film's own tools and voices (tools/sound/kit.py, part_end.py), writing an mp3 of an exact length, measuring it. Nothing recorded, no music."""
import subprocess,sys
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[2]; sys.path[:0]=[str(ROOT/'tools/sound'),str(ROOT/'tools')]
from kit import SR,FPS,band,db,env,loudest,noise,place,rms,room,sweep,tone,wander,wind
from part_end import SCALE,back,bell,crunch,meow,swish,thump
OUT=ROOT/'game/play/sound'
class Sheet:                                                   # an empty stereo sheet of so many seconds; put() lays an event on it, bed() something that goes on
    def __init__(s,sec): s.n=int(round(sec*SR)); s.y=np.zeros((s.n,2)); s.t=np.arange(s.n)/SR; s.sec=sec
    def put(s,x,at,level,pan=0.):                              # at: second; level: dB of its loudest 50 ms
        x=np.asarray(x,float); x=x*db(level)/(loudest(x)+1e-12); x=place(x,pan) if x.ndim==1 else x; i=int(round(at*SR)); a,b=max(0,-i),min(len(x),s.n-i)
        if b>a: s.y[i+a:i+b]+=x[a:b]
        return s
    def bed(s,x,points,pan=0.):                                # points: (second, dB rms)
        x=x/(rms(x)+1e-12); x=place(x,pan) if x.ndim==1 else x; s.y+=x[:s.n]*db(np.interp(s.t,*zip(*points)))[:,None]; return s
def ends(y,a=.002,b=.02):                                      # no click at the two ends of a sound that stands alone
    t=np.arange(len(y))/SR; return y*(np.minimum(1,t/a)*np.minimum(1,(t[-1]-t)/b))[:,None]
def soft(y,head=9.): m=loudest(y)*db(head); a=np.abs(y).max(1); g=np.where(a>m*.6,(.6*m+.4*m*np.tanh((a-.6*m)/(.4*m)))/np.maximum(a,1e-9),1); return y*g[:,None]   # the sharpest points rounded: nothing cracks at the ear
LEAD=1152                                                      # samples (48 kHz) of what comes before and behind, that are in the file but belong to no clip: the player leaves them out, so that the coder's edges lie outside the clip
def write(y,name,kbps=128,sr=48000,pre=None,post=None):        # as the pieces of the film: 48 kHz, 128 kbit. pre, post: the sound just before and just behind (at 44.1 kHz, 0.1 s is enough); without them silence
    p=OUT/(name+'.mp3'); n=int(round(len(y)*sr/SR)); k=SR//10; z=np.zeros((k,2)); pre=z if pre is None else pre[-k:]; post=z if post is None else post[:k]; w=np.concatenate([pre,y,post]); a=k*sr//SR-LEAD
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','aresample=%d:filter_size=64,apad,atrim=start_sample=%d:end_sample=%d'%(sr,a,a+n+2*LEAD),'-c:a','libmp3lame','-b:a','%dk'%kbps,'-map_metadata','-1',str(p)],input=w.astype('<f4').tobytes(),check=True)
    b=bytearray(p.read_bytes()); i=b.index(b'Info')+120; f=b.rindex(b'\xff\xfb',0,i); d,e=b[i+21]<<4|b[i+22]>>4,(b[i+22]&15)<<8|b[i+23]; d+=LEAD; e+=LEAD; assert d<4096 and e<4096; b[i+21:i+24]=bytes((d>>4,(d&15)<<4|e>>8,e&255))       # LAME head: so many to leave out at the front, so many at the end
    c=0
    for v in b[f:i+34]:                                          # its checksum
        c^=v
        for _ in range(8): c=c>>1^(0xA001 if c&1 else 0)
    b[i+34:i+36]=bytes((c>>8,c&255)); p.write_bytes(b); return p
def read(p,sr=SR): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(p),'-f','f32le','-ac','2','-ar',str(sr),'-'],capture_output=True,check=True).stdout,'<f4').reshape(-1,2).astype(float)
def dB(v): return 20*np.log10(max(float(v),1e-9))
def report(name,y,sr=SR):
    k=int(.05*sr); e=[rms(y[i:i+k]) for i in range(0,max(1,len(y)-k),k)]; f=np.abs(np.fft.rfft(y.mean(1)))**2; h=np.fft.rfftfreq(len(y),1/sr); mid=(f*h).sum()/f.sum(); first=np.argmax(np.abs(y).max(1)>db(-50))/sr*1000
    print('%-13s %6.3f s  peak %6.1f dB  loudest 50 ms %6.1f  first/last 5 ms %6.1f %6.1f  middle of the spectrum %5.0f Hz  audible after %4.0f ms'%(name,len(y)/sr,dB(np.abs(y).max()),dB(max(e)),dB(np.abs(y[:sr//200]).max()),dB(np.abs(y[-sr//200:]).max()),mid,first))
