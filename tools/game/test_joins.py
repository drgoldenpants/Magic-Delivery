# Compares neighbouring pictures round each join of the flight files (mean difference of the colours, 0-255):  python3 tools/game/test_joins.py
# A cut shows as a value far above its neighbours. do_*, miss_* join in when they are there.
import json, os, subprocess, numpy as np
P=os.path.join(os.path.dirname(__file__),'../../game/play/'); S=json.load(open(P+'stage1.json'))
def pics(c,a,n):
    r=subprocess.run(['ffmpeg','-v','error','-i',P+f'media/{c}.mp4','-vf',f"select='between(n,{a},{a+n-1})',scale=320:180",'-vsync','0','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(r,np.uint8).reshape(-1,180,320,3).astype(float)
C=S['clips']; J=[(f'flight_{k}',f'flight_{k+1}') for k in range(1,6)]+[('home','flight_1'),('start_loop','start_loop'),('start_loop','flight_1')]
for r in S['rounds'][:4]:
    f=next(c for c in C if c.startswith('flight') and C[c]['from']+C[c]['n']==r['B'])
    for k in ('do_','miss_'):
        if k+r['id'] in C: J+=[(f,k+r['id']),(k+r['id'],'home')]
    if 'do_'+r['id'] not in C or 'miss_'+r['id'] not in C: J.append((f,'home'))
for a,b in J:
    x=np.concatenate([pics(a,C[a]['n']-4,4),pics(b,0,4)]); d=[abs(x[i+1]-x[i]).mean() for i in range(len(x)-1)]
    print(f'{a:>10} -> {b:<10}', ' '.join(f'{v:5.1f}' for v in d[:3]), f'| {d[3]:5.1f} |', ' '.join(f'{v:5.1f}' for v in d[4:]), 'CUT' if d[3]>2.2*max(d[2],d[4],1) else '')
