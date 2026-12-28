#!/usr/bin/env python3
# The title of the film as an SVG: the strokes of ENDLET (swelling pen) -> outlines -> smooth curves. needs shapely, numpy
#   python3 tools/game/look_title.py game/play/img/title.svg          python3 tools/game/look_title.py game/play/img/fly.svg Fly   (the button: with a golden glow)
import json,subprocess,sys,os,math
import numpy as np
from shapely.geometry import Polygon,Point,MultiPolygon
from shapely.ops import unary_union
here=os.path.dirname(os.path.abspath(__file__))
L=json.loads(subprocess.check_output(['node',here+'/look_strokes.cjs']+sys.argv[2:3]))
K=100.0            # one height of a small letter in units of the drawing
PAD=(0.42,0.42)
def piece(a,b):    # hull of two circles
    return unary_union([Point(a[0],a[1]).buffer(a[2],32),Point(b[0],b[1]).buffer(b[2],32)]).convex_hull
geo=[]
for l in L:
    ps=[]
    for s in l['strokes']:
        ps+= [Point(s[0][0],s[0][1]).buffer(s[0][2],48)] if len(s)==1 else [piece(a,b) for a,b in zip(s,s[1:])]
    geo.append(unary_union(ps))
x0,y0,x1,y1=unary_union(geo).bounds
W=(x1-x0+2*PAD[0])*K;H=(y1-y0+2*PAD[1])*K
T=lambda p:((np.asarray(p)[:,:2]-[x0-PAD[0],y1+PAD[1]])*[K,-K])
# least squares cubic through a run of points (Schneider)
def bez(c,t):
    t=np.asarray(t)[:,None];m=1-t;return m**3*c[0]+3*m*m*t*c[1]+3*m*t*t*c[2]+t**3*c[3]
def fit(P,t1,t2,tol,out,depth=0):
    if len(P)<3:
        d=np.linalg.norm(P[-1]-P[0])/3;out.append((P[0],P[0]+t1*d,P[-1]+t2*d,P[-1]));return
    d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];u=d/d[-1]
    for it in range(8):
        b1=3*u*(1-u)**2;b2=3*u*u*(1-u);A1=t1*b1[:,None];A2=t2*b2[:,None]
        R=P-(((1-u)**3+b1)[:,None]*P[0]+((u**3)+b2)[:,None]*P[-1])
        C=np.array([[ (A1*A1).sum(),(A1*A2).sum()],[(A1*A2).sum(),(A2*A2).sum()]]);X=np.array([(A1*R).sum(),(A2*R).sum()])
        try:a=np.linalg.solve(C,X)
        except np.linalg.LinAlgError:a=[0,0]
        if min(a)<1e-3*d[-1]:a=[d[-1]/3]*2
        c=np.array([P[0],P[0]+t1*a[0],P[-1]+t2*a[1],P[-1]]);q=bez(c,u);e=((q-P)**2).sum(1);k=int(e.argmax())
        if e[k]<tol*tol:out.append(tuple(c));return
        if e[k]>(6*tol)**2:break
        d1=3*((1-u)**2)[:,None]*(c[1]-c[0])+6*(u*(1-u))[:,None]*(c[2]-c[1])+3*(u*u)[:,None]*(c[3]-c[2])
        d2=6*(1-u)[:,None]*(c[2]-2*c[1]+c[0])+6*u[:,None]*(c[3]-2*c[2]+c[1])
        n=((q-P)*d1).sum(1);z=(d1*d1).sum(1)+((q-P)*d2).sum(1);u=np.clip(u-np.where(abs(z)>1e-9,n/np.where(abs(z)>1e-9,z,1),0),0,1);u=np.maximum.accumulate(u)
    k=min(max(k,1),len(P)-2);v=P[max(k-1,0)]-P[min(k+1,len(P)-1)];v=v/(np.linalg.norm(v)+1e-12)
    fit(P[:k+1],t1,v,tol,out,depth+1);fit(P[k:],-v,t2,tol,out,depth+1)
def ring(r):
    P=T(r.coords)[:-1];q=[P[0]]
    for p in P[1:]:
        if np.linalg.norm(p-q[-1])>.12:q.append(p)
    P=np.array(q);n=len(P);a=P-np.roll(P,1,0);b=np.roll(P,-1,0)-P
    an=np.degrees(np.abs(np.arctan2(a[:,0]*b[:,1]-a[:,1]*b[:,0],(a*b).sum(1))))
    c=[i for i in range(n) if an[i]>24] or [0]
    P=np.roll(P,-c[0],0);c=[i-c[0] for i in c]+[n];P=np.vstack([P,P[:1]]);out=[]
    un=lambda v:v/(np.linalg.norm(v)+1e-12)
    for i,j in zip(c,c[1:]):
        Q=P[i:j+1];smooth=len(c)==2 and an.max()<=24
        t1=un(Q[1]-Q[0]);t2=un(Q[-2]-Q[-1])
        if smooth:t1=un(Q[1]-Q[-2]);t2=-t1
        fit(Q,t1,t2,.07,out)
    f=lambda v:('%.1f'%v).rstrip('0').rstrip('.') if '.' in '%.1f'%v else '%.1f'%v
    z=lambda p:f(p[0])+' '+f(p[1])
    return 'M'+z(out[0][0])+''.join('C'+z(c[1])+' '+z(c[2])+' '+z(c[3]) for c in out)+'Z',len(out)
paths=[];n=0
for l,g in zip(L,geo):
    d=''
    for p in (g.geoms if isinstance(g,MultiPolygon) else [g]):
        for r in [p.exterior,*p.interiors]:
            s,k=ring(r)
            if abs(Polygon(r).area)>4e-4:d+=s;n+=k
    paths.append('<path d="%s"/>'%d)
w,h=round(W),round(H)
# the glow: the film's (FS_L: a near one that ends quickly, a wide cool one), and under it a breath of night, so that white stays readable before clouds and the moon
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="Magic Delivery">
<title>Magic Delivery</title>
<defs><filter id="n" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="15"/></filter><filter id="m" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="4"/></filter><filter id="g" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
<g id="t">{chr(10).join(paths)}</g></defs>
<use href="#t" fill="#161436" stroke="#161436" stroke-width="26" stroke-linejoin="round" opacity=".5" filter="url(#n)"/>
<use href="#t" fill="#161436" stroke="#161436" stroke-width="5" stroke-linejoin="round" opacity=".55" filter="url(#m)"/>
<use href="#t" fill="#dfe6ff" stroke="#dfe6ff" stroke-width="3" opacity=".6" filter="url(#g)"/>
<use href="#t" fill="#fffdf8"/>
</svg>
'''
if len(sys.argv)>2:   # the button: the letters bright, round them the light of a lamp; it reaches over the edge of the drawing's box
    a=sys.argv[2];m=60;svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-m} {-m} {w+2*m} {h+2*m}" width="{w+2*m}" height="{h+2*m}" role="img" aria-label="{a}">
<title>{a}</title><defs><filter id="n" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="20"/></filter><filter id="m" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter><filter id="g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8"/></filter>
<g id="t">{chr(10).join(paths)}</g></defs>
<use href="#t" fill="#7a2f06" stroke="#7a2f06" stroke-width="12" stroke-linejoin="round" opacity=".5" filter="url(#m)"/>
<use href="#t" fill="#ffb52e" stroke="#ffb52e" stroke-width="34" stroke-linejoin="round" opacity=".85" filter="url(#n)"/>
<use href="#t" fill="#ffd968" stroke="#ffd968" stroke-width="12" stroke-linejoin="round" opacity=".95" filter="url(#g)"/>
<use href="#t" fill="#fffef6" stroke="#fffef6" stroke-width="2.4" stroke-linejoin="round"/>
</svg>
'''
open(sys.argv[1],'w').write(svg)
print(w,h,'curves',n,'bytes',len(svg),'origin',x0-PAD[0],y1+PAD[1],'unit',K)
