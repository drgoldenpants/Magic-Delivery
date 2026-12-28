#!/usr/bin/env python3
"""check.py <folder of 00012.jpg ...> : what is wrong in pictures drawn one after another (l2/tools/check.mjs)
JUMP   a picture differs from the one before more than 1.5 times as much as its neighbours do (whole picture, or STILL: less than .4 times)
POP    the same in one field of 16 x 9 only, 2.5 times, and quiet there and round it one picture before and after (a thing that flies past goes on for
       several pictures): something has appeared, gone or changed on the spot. x y: place in 1280x720
LIGHT  the rule for sensitive viewers, as tools/look/flash.py: share of the picture that changes its light more than 3 times a second; limit .25
black  share of points that are quite black (nothing was drawn there, or a number broke)
Not seen by it: a slow fade, a thing that is only in the wrong place, shimmer of fine lines. Look at the pictures too."""
import sys,os,re
import numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
D=sys.argv[1].rstrip('/')+'/';J=[600,1270,1980,2730,3370,3980,4650];S=[(0,'S1'),(600,'S2'),(1270,'S3'),(1980,'S4'),(2730,'S5'),(3370,'S6'),(3980,'S7'),(4650,'S8')]
N=sorted(int(f[:-4]) for f in os.listdir(D) if re.fullmatch(r'\d+\.jpg',f));runs=[]
for n in N:
    if runs and runs[-1][-1]==n-1:runs[-1].append(n)
    else:runs.append([n])
def rd(n):
    im=Image.open(D+'%05d.jpg'%n).convert('RGB');a=np.asarray(im);return np.asarray(im.resize((160,90),Image.BOX),np.float32),(a.max(2)<3).mean()
name=lambda n:[s for a,s in S if a<=n][-1];bad=0
for r in runs:
    if len(r)<8:continue
    with ThreadPoolExecutor(4) as e:X=list(e.map(rd,r))
    P=np.stack([x[0] for x in X]);d=np.abs(P[1:]-P[:-1]).mean(3);g=d.mean((1,2));f=d.reshape(len(d),9,10,16,10).mean((2,4));out=[]
    around=lambda a,i:np.median(np.concatenate([a[max(0,i-4):i],a[i+1:i+5]]),0)
    for i in range(len(g)):
        m=around(g,i)
        if g[i]>1.5*m+.4:out.append((r[i+1],'JUMP','%.1f, around it %.1f = %.1f times'%(g[i],m,g[i]/max(m,.01))))
        elif g[i]<.4*m:out.append((r[i+1],'STILL','%.1f, around it %.1f'%(g[i],m)))
        q=around(f,i);e=np.pad(np.max(f[[k for k in(i-1,i+1) if 0<=k<len(f)]],0),1,mode='edge');e=np.max([e[1+u:10+u,1+v:17+v] for u in(-1,0,1) for v in(-1,0,1)],0);q=np.maximum(q,e);b=(f[i]>2.5*q+5);
        if b.any() and not g[i]>1.5*m+.4:
            y,x=np.unravel_index(np.argmax(np.where(b,f[i]-2.5*q,0)),b.shape);out.append((r[i+1],'POP','%d fields, most at x %d y %d: %.0f, around it %.0f'%(b.sum(),x*80+40,y*80+40,f[i][y,x],q[y,x])))
    c=P/255;L=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)@np.array([.2126,.7152,.0722]);L=L.reshape(len(L),45,2,80,2).mean((2,4))
    lo=L[0].copy();hi=L[0].copy();dr=np.zeros(lo.shape);k=np.zeros(L.shape,bool)
    for i in range(1,len(L)):
        x=L[i];lo=np.minimum(lo,x);hi=np.maximum(hi,x);u=(x-lo>=.1)&(dr<=0)&(lo<.8);w=(hi-x>=.1)&(dr>=0)&(x<.8);k[i]=u|w;dr=np.where(u,1,np.where(w,-1,dr));lo=np.where(u|w,x,lo);hi=np.where(u|w,x,hi)
    c=np.cumsum(k.astype(int),0);w=c.copy();w[30:]-=c[:-30];s=(w>6).reshape(len(L),-1).mean(1);i=int(s.argmax());h=[x[1] for x in X];j=int(np.argmax(h))
    print('%d-%d %s: change a picture %.1f..%.1f, LIGHT %.3f%s, black %.3f at %d'%(r[0],r[-1],name(r[0])+('/'+name(r[-1]) if name(r[-1])!=name(r[0]) else ''),g.min(),g.max(),s[i],' at %d  <-- TOO MUCH'%r[i] if s[i]>.25 else '',h[j],r[j]))
    for n,a,t in out:print('   %d %s %s %s%s'%(n,name(n),a,t,'   AT THE JOINT' if min(abs(n-j) for j in J)<=1 else ''));bad+=1
print(len(N),'pictures,',bad,'places to look at')
