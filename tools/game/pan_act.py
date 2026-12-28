# python3 tools/game/pan_act.py <clip> <B> <join> <n> <pic:middle ...>: a hand-made upright window for an act, joined to the film's
import json,sys,numpy as np
c,B,J,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);K=[tuple(map(float,a.split(':'))) for a in sys.argv[5:]]
p='game/play/tracks/pan.json';j=json.load(open(p));P=j['clips'];C=json.load(open('game/play/stage1.json'))['clips']
def film(V):
    f=[k for k in C if k.startswith('flight') and C[k]['from']<=V<C[k]['from']+C[k]['n']][0];a=P[f];return float(np.interp((V-C[f]['from'])/3,range(len(a)),a))
a,b=film(B-1),film(J);T=np.array([0]+[k for k,_ in K]+[n]);Y=np.array([a]+[v for _,v in K]+[b]);t=np.arange(-30,n+31)
x=np.interp(t,T,Y);k=np.hanning(43);k/=k.sum();s=np.convolve(np.pad(x,21,'edge'),k,'valid');q=np.arange(0,n+3,3).clip(0,n);s=s[q+30];x=x[q+30];w=np.clip(np.minimum(q,n-q)/24,0,1);w=w*w*(3-2*w);y=x*(1-w)+s*w
P[c]=[round(float(v),4) for v in y];json.dump(j,open(p,'w'),separators=(',',':'));print(len(y),'fastest %.2f widths/s'%(abs(np.diff(y)).max()*10),P[c][0],a,P[c][-1],b)
