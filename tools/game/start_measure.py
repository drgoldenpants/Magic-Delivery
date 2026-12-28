# The two films of the start page: does the loop close, does the shot begin in the loop and end in V 0?
#   python3 tools/game/start_measure.py [flight video]   (needs ffmpeg and numpy)
# Mean difference (0-255) of neighbouring pictures; the seam must not stand out from the ordinary neighbours beside it. "block": the 32x32 block that changes most.
import subprocess,sys,os
import numpy as np
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');M=os.path.join(R,'game/play/media');W,H=640,360
def read(p,n=None):
    q=subprocess.run(['ffmpeg','-v','error','-i',p]+(['-frames:v',str(n)] if n else [])+['-vf','scale=%d:%d'%(W,H),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE,check=True).stdout
    return np.frombuffer(q,np.uint8).reshape(-1,H,W,3).astype(np.int16)
def d(a,b):
    e=np.abs(a-b).mean(2);k=e[:H//32*32].reshape(H//32,32,W//32,32).mean((1,3));return e.mean(),k.max()
def row(a):return[d(a[i],a[i+1]) for i in range(len(a)-1)]
def say(name,x,near):
    f=lambda i:'%.2f..%.2f'%(min(v[i] for v in near),max(v[i] for v in near))
    print('%-34s mean %.2f (neighbours %s)   block %.1f (neighbours %s)'%(name,*x[:1],f(0),x[1],f(1)))
L=read(os.path.join(M,'start_loop.mp4'));l=row(L);print('start_loop',len(L),'pictures; largest step',max((v[0],i) for i,v in enumerate(l)))
say('loop: last -> first',d(L[-1],L[0]),l[-6:]+l[:6])
g=os.path.join(M,'start_go.mp4')
if os.path.exists(g):
    G=read(g);k=row(G);print('start_go',len(G),'pictures; largest step',max((v[0],i) for i,v in enumerate(k)))
    say('loop last -> shot first',d(L[-1],G[0]),l[-6:]+k[:6]);print('shot first against loop first      mean %.2f   block %.1f'%d(G[0],L[0]))
    F=read(sys.argv[1] if len(sys.argv)>1 else os.path.join(R,'game/media/flight_540p.mp4'),8);say('shot last -> V 0',d(G[-1],F[0]),k[-6:]+row(F))
