# What the window shows of each thing and of the girl, reckoned from pan.json and the tracks:  python3 tools/game/test_window.py [width height]
import json,sys
R='game/play/';J=lambda n:json.load(open(R+n));S=J('stage1.json');pan=J('tracks/pan.json');O=J('tracks/other.json');C=S['clips']
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,844)
PW=max(W,H*16/9);PH=PW*9/16;w=W/PW;F=[c for c in C if c.startswith('flight_')]
def mid(V):
    c=next(c for c in F if C[c]['from']<=V<C[c]['from']+C[c]['n']);a=pan['clips'][c];k=min(len(a)-1,(V-C[c]['from'])/pan['step']);f=int(k)
    return max(w/2,min(1-w/2,a[f]+((a[f+1] if f+1<len(a) else a[f])-a[f])*(k-f)))
end=lambda r:max(r['B'],r.get('until',0))
at=lambda t,V:[] if V<t['from'] or V>t['to']+t['step']/2 else t['shapes'][min(len(t['shapes'])-1,round((V-t['from'])/t['step']))]
def part(l,m): # share of the thing's area inside the window, and that area in px, by strips
    a=b=0
    for x,y,rx,ry,d in l:
        for i in range(-9,10):
            X=x+rx*i/10;s=2*ry*PH*(1-(i/10)**2)**.5*rx*PW/10;a+=s;b+=s*(m-w/2<=X<=m+w/2)
    return (b/a if a else 0),b
def runs(l):
    o=[]
    for V in l:
        if o and V-o[-1][1]<=4: o[-1][1]=V
        else: o.append([V,V])
    return ' '.join(f'{a}-{b}' for a,b in o) or '-'
print(f'{W}x{H}: the window shows {w:.0%} of the width')
for r in S['rounds']: # can be tapped by a finger: 600 px of it (as 28 x 28) lie inside the window
    t=J(f"tracks/{r['id']}.json");v=[(V,at(t,V)) for V in range(r['from'],end(r),2)];p=[(V,part(l,mid(V))) for V,l in v]
    ok=[V for V,q in p if q[1]>=600];big=[V for V,q in p if q[1]>=600 and q[0]>=.5];any_=[V for V,l in v if sum(3.14*e[2]*PW*e[3]*PH for e in l)>=600]
    print(f"{r['id']:9} {r['from']}-{end(r)} ({(end(r)-r['from'])/30:.1f} s): large enough in the picture {len(any_)/15:.1f} s, in the window {len(ok)/15:.1f} s (V {runs(ok)}), half of it or more {len(big)/15:.1f} s")
g=O['girl'];g=g if isinstance(g,list) else [g];run=None;bad=[]
for V in range(0,4480,2):
    l=[e for t in g for e in at(t,V)];q=part(l,mid(V))[0] if l else 1
    if q<.6: run=[V,V,q] if run is None else [run[0],V,min(run[2],q)]
    elif run: bad.append(run);run=None
if run: bad.append(run)
print('girl less than 60 % in the window:',', '.join(f'V{a}-{b} ({(b-a+2)/30:.1f} s, least {q:.0%})' for a,b,q in bad) or 'never')
sp=[(abs(mid(V+15)-mid(V))/.5*PW/W,V) for V in range(0,5540,3)];print('fastest move of the window: %.2f window widths a second at V%d'%max(sp))
