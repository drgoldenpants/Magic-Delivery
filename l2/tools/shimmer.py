# Shimmer test. Draw every picture first:  PAGE=page.html node l2/draw.mjs <folder> 2100-2160 --step 1 --size 1920x1080
# then: python3 l2/tools/shimmer.py <folder> 2100 2160 <out>   (needs: pip install opencv-python-headless numpy; <out>.npz keeps the maps for heat.py)
# Compare before and after with the same pictures: fast moving borders always leave a rest that is no shimmer.
# flicker = brighter (or darker) than BOTH neighbours by the smaller of the two differences
import cv2,sys,os,numpy as np
from concurrent.futures import ProcessPoolExecutor
D,a,b,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
rd=lambda n:cv2.imread(f'{D}/{n:05d}.png').astype(np.float32)
def warp(I,G0,G1):# I (gray G1) carried onto G0
    d=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);f=d.calc(G0,G1,None);h,w=G0.shape;x,y=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32));return cv2.remap(I,x+f[...,0],y+f[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
g=lambda I:cv2.cvtColor(I.astype(np.uint8),cv2.COLOR_BGR2GRAY)
def one(n):
    cv2.setNumThreads(1);p,c,q=rd(n-1),rd(n),rd(n+1);G=g(c);A=warp(p,G,g(p));B=warp(q,G,g(q));lu=lambda I:I@np.array([.114,.587,.299],np.float32)
    x,y=lu(c)-lu(A),lu(c)-lu(B);f=np.where(x*y>0,np.minimum(abs(x),abs(y)),0);return n,cv2.resize(f,(480,270),interpolation=cv2.INTER_AREA),float(f.mean()),float((f>12).mean()*100)
if __name__=='__main__':
    ns=[n for n in range(a+1,b) if all(os.path.exists(f'{D}/{k:05d}.png') for k in(n-1,n,n+1))];S=[]
    with ProcessPoolExecutor(4) as ex:R=list(ex.map(one,ns))
    for n,f,m,k in R:
        i=np.argsort(cv2.blur(f,(24,24))[12:-12:12,12:-12:12].ravel())[::-1][:3];w=(480-24+11)//12;print(n,f'mean {m:.2f}  over12 {k:.2f} %  worst (1920)',[(int((j%w+1)*48),int((j//w+1)*48)) for j in i])
    np.savez_compressed(out+'.npz',n=ns,f=np.stack([r[1] for r in R]).astype(np.float16))
