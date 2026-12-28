# The shining flowers by their colour in the film, not by the outlines: how much of the pink in sight counts as hit, by a finger that is late by 0, 3, 5 pictures:  python3 tools/game/test_flower.py
import json,subprocess,numpy as np
from PIL import Image,ImageDraw,ImageFilter
R='game/play/';t=json.load(open(R+'tracks/glow.json'))['poly'];S=json.load(open(R+'stage1.json'));r=next(x for x in S['rounds'] if x['id']=='glow');W,H=640,360;A=S['clips']['flight_2']['from'];a,b=r['from'],r.get('until',r['B'])
raw=subprocess.run(['ffmpeg','-v','error','-ss',f'{(a-A-6)/30-.016:.4f}','-i',R+'media/flight_2.mp4','-frames:v',str(b-a+6),'-vf',f'scale={W}:{H}','-pix_fmt','rgb24','-f','rawvideo','-'],capture_output=True).stdout
F=np.frombuffer(raw,np.uint8).reshape(-1,H,W,3).astype(int);pink=lambda V:(lambda f:(f[...,0]>f[...,1]+50)&(f[...,2]>f[...,1]+50)&(f[...,0]>120))(F[V-a+6])
memo={}
def line(V,g):
    i=round((V-t['from'])/t['step']+1e-9);k=(i,g)
    if k not in memo:
        im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im)
        if 0<=i<len(t['list']) and a<=V<b:
            for q in t['list'][i]: d.polygon([(q[j]/1e4*W,q[j+1]/1e4*H) for j in range(0,len(q),2)],fill=255)
        memo[k]=np.array(im.filter(ImageFilter.MaxFilter(2*g+1)) if g else im)>0
    return memo[k]
for name,g in (('mouse, 1440x900',0),('finger, 390x844 (6 px)',3)):
    for d in (0,3,5):
        by={0:[],1:[],2:[],3:[]}
        for V in range(a+6,b-d):
            p=pink(V)
            if p.sum()<150: continue
            hit=np.zeros((H,W),bool)
            for k in range(6): hit|=line(V+d-k,g)
            by[(V-t['from'])%t['step']].append((p&hit).sum()/p.sum())
        al=[x for l in by.values() for x in l];print(f'{name}, late by {d}: {np.mean(al):.0%} of the pink counts; by place between two outlines',' '.join(f'{np.mean(l):.0%}' for l in by.values() if l),'| pictures with less than a quarter:',sum(x<.25 for x in al),'of',len(al))
