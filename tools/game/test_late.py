# A finger comes late: it lands where the thing was d pictures ago. Share of such taps that still count, by the outlines (poly) and by the ellipses:  python3 tools/game/test_late.py
import json,math
from PIL import Image,ImageDraw,ImageFilter,ImageChops
R='game/play/';J=lambda n:json.load(open(R+n));S=J('stage1.json');pan=J('tracks/pan.json');C=S['clips'];F=[c for c in C if c.startswith('flight_')];Q=.5 # half size is exact enough
def mid(V,w):
    c=next(c for c in F if C[c]['from']<=V<C[c]['from']+C[c]['n']);a=pan['clips'][c];k=min(len(a)-1,(V-C[c]['from'])/pan['step']);f=int(k)
    return max(w/2,min(1-w/2,a[f]+((a[f+1] if f+1<len(a) else a[f])-a[f])*(k-f)))
def run(W,H,reach):
    PW=max(W,H*16/9);PH=PW*9/16;w=W/PW;X,Y=round(PW*Q),round(PH*Q);n=lambda im:im.histogram()[255]
    print(f'{W}x{H}, reach {reach} px: taps on the thing that count, when the finger is late by 0 / 0.1 / 0.17 s   (outlines | ellipses)')
    for r in S['rounds']:
        t=J(f"tracks/{r['id']}.json");P=t['poly'];st=t['step'];k=lambda V:min(len(t['shapes'])-1,max(0,round((V-t['from'])/st)));memo={}
        def mask(i,kind,grow):
            if (i,kind,grow) in memo: return memo[i,kind,grow]
            im=Image.new('L',(X,Y),0);d=ImageDraw.Draw(im)
            if kind=='p':
                for q in P['list'][i]:
                    if len(q)>5:d.polygon([(q[j]/1e4*X,q[j+1]/1e4*Y) for j in range(0,len(q),2)],fill=255)
            else:
                for x,y,rx,ry,g in t['shapes'][i]:
                    g=math.radians(g);a,b=rx*X+grow*Q,ry*Y+grow*Q;d.polygon([(x*X+a*math.cos(u/8)*math.cos(g)-b*math.sin(u/8)*math.sin(g),y*Y+a*math.cos(u/8)*math.sin(g)+b*math.sin(u/8)*math.cos(g)) for u in range(50)],fill=255)
            if kind=='p' and grow: im=im.filter(ImageFilter.MaxFilter(2*round(grow*Q)+1))
            memo[i,kind,grow]=im;return im
        out=[]
        for kind in 'pe':
            for d in (0,3,5):
                hit=tot=0
                for V in range(max(r['from'],t['from'])+6,r['B'],3): # what the eye sees is drawn by the outline whose picture is nearest to V-d
                    a=mask(k(V-d),'p',0);l=round((mid(V-d,w)-w/2)*X);a=a.crop((l,0,l+round(W*Q),Y));s=n(a)
                    if s*4<600: continue
                    L=round((mid(V,w)-w/2)*X);b=mask(k(V),kind,reach).crop((L,0,L+round(W*Q),Y));hit+=n(ImageChops.multiply(a,b))/s;tot+=1
                out.append(f'{hit/tot:4.0%}' if tot else '  - ')
        print(f"  {r['id']:9}",' / '.join(out[:3]),' | ',' / '.join(out[3:]))
run(390,844,6);run(1440,900,0)
