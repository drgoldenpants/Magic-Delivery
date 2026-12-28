#!/usr/bin/env python3
"""run.py - the whole sound of the run of level 2: music.py + places.py -> l2/sound/run.mp3 (180.000 s). python3 l2/sound/run.py [folder for the two parts as wav, for checking]
MUSIC and PLACES are the two levels in dB against each other; HUSH: pictures at which the music gives way a little to something that must be heard."""
import sys,subprocess
from pathlib import Path
import numpy as np, music, places
from kit import SR,db,rms,loudest
MUSIC,PLACES=-1.5,3.0; PX=SR//30
HUSH=((0,2.),(1090,1.5),(1100,3.),(1130,0.),(1560,0.),(1610,2.),(1710,2.),(1760,0.),(2400,0.),(2425,2.),(2450,0.),(3660,0.),(3680,2.5),(3760,2.5),(3850,0.),(5399,0.))
if __name__=='__main__':
    m=music.score_raw(); p=places.together(False); n=np.arange(len(m))/PX; k=np.interp(n,[q[0] for q in HUSH],[q[1] for q in HUSH]); m=m*db(-k)[:,None]; m*=db(-16-music.loud(m)[0]+MUSIC); p*=db(PLACES); y=music.limit(m+p)
    o=Path(__file__).resolve().parent/'run.mp3'; subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-ar','48000','-c:a','libmp3lame','-b:a','192k','-map_metadata','-1',str(o)],input=y.astype('<f4').tobytes(),check=True)
    print('%.3f s, %.1f LUFS, range %.1f, peak %.1f dB'%((len(y)/SR,)+music.loud(y)))
    for a,b in zip((0,600,1270,1980,2730,3370,3980,4650),(600,1270,1980,2730,3370,3980,4650,5400)): u,v=m[a*PX:b*PX],p[a*PX:b*PX]; print('%5d-%5d  music %6.1f  places %6.1f dB'%(a,b,20*np.log10(rms(u)),20*np.log10(rms(v))))
    if len(sys.argv)>1: np.savez(sys.argv[1]+'/parts.npz',m=m.astype('f4'),p=p.astype('f4'))
