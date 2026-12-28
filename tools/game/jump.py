# jump.py <folder of pictures> [...]: finds single pictures that do not follow from the one before, which flicker.py does not see: the change to the picture before, against the usual change of the eight round it
import sys,os,glob,numpy as np
from PIL import Image
f=sum((sorted(glob.glob(os.path.join(d,'*.png'))+glob.glob(os.path.join(d,'*.jpg'))) for d in sys.argv[1:]),[])
I=[np.asarray(Image.open(x).convert('RGB').resize((160,90),Image.BOX)).astype(float) for x in f]
D=[abs(b-a).mean() for a,b in zip(I,I[1:])];R=[]
for i,d in enumerate(D):
    n=D[max(0,i-4):i]+D[i+1:i+5];R.append((d/max(np.median(n),.5),d,f[i+1]))
R.sort(reverse=True)
for r,d,x in R[:6]:print('%s: change %.1f, %.2f times that of its neighbours%s'%('/'.join(x.split('/')[-2:]),d,r,'   <-- JUMP?' if r>1.5 else ''))
