# python3 l2/tools/her_moves.py <folder of her_moves.cjs> [times 3] [mm 6] : for every part of her the pictures in which a point of it moves (in her own space) more than so many times as far as in the six pictures around it, and more than so many mm.
# A jump is the change that has no neighbours: its step is compared with the largest of the steps two and three pictures before and after (the ones beside it belong to the same movement)
import sys,json,glob,os,numpy as np
D=sys.argv[1];K=float(sys.argv[2]) if len(sys.argv)>2 else 3;MM=float(sys.argv[3]) if len(sys.argv)>3 else 6
H=json.load(open(D+'/head.json'));W=3*sum(n for _,n in H);X=np.concatenate([np.fromfile(f,np.float32).reshape(-1,W) for f in sorted(glob.glob(D+'/*.f32'),key=lambda f:int(os.path.basename(f)[:-4]))]);N=len(X);print(N,'pictures',W//3,'points');o=0;bad={}
for k,n in H:
    P=X[:,3*o:3*(o+n)].reshape(N,n,3);o+=n
    if k=='paw':print('paw up in',[(int(a),int(b)) for a,b in zip(np.flatnonzero(np.diff(P[:,0,0])>0)+1,np.flatnonzero(np.diff(P[:,0,0])<0))]);continue
    s=np.linalg.norm(np.diff(P,axis=0),axis=2)*1000;q=np.quantile(s,.9,axis=1)          # step of the part: nine tenths of its points move less
    m=s.max(1);pad=lambda a,i:np.pad(a,4,mode='edge')[4+i:4+i+len(a)]
    r=[]
    for a in(q,m):
        nb=np.max([pad(a,i) for i in(-3,-2,2,3)],0);r.append((a>MM)&(a>K*np.maximum(nb,1)))
    i=np.flatnonzero(r[0]|r[1]);print(f'{k:6s} step mm: median {np.median(q):.1f}, 99% {np.quantile(q,.99):.1f}, most {q.max():.1f} @ {q.argmax()}, one point {m.max():.0f} @ {m.argmax()} | jumps {len(i)}:',' '.join(f'{j}({q[j]:.0f}/{m[j]:.0f})' for j in i[:30]))
    for j in i:bad.setdefault(int(j),[]).append(k)
print('pictures with a jump:',len(bad))
