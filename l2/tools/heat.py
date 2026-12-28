# python3 l2/tools/heat.py <out>.npz <folder> <n> <picture.png>: where it shimmers round picture n, and the four worst places in three following pictures
import sys,numpy as np,cv2
z=np.load(sys.argv[1]);D,n,out=sys.argv[2],int(sys.argv[3]),sys.argv[4];ns=list(z['n']);k=ns.index(n);f=z['f'][max(0,k-2):k+3].astype(np.float32).mean(0)
I=cv2.imread(f'{D}/{n:05d}.png');h=cv2.applyColorMap(np.clip(cv2.resize(f,(960,540))*12,0,255).astype(np.uint8),cv2.COLORMAP_INFERNO);top=np.hstack([cv2.resize(I,(960,540),interpolation=cv2.INTER_AREA),h])
b=cv2.blur(f,(30,30));rows=[]
for _ in range(4):
    y,x=np.unravel_index(b.argmax(),b.shape);b[max(0,y-45):y+45,max(0,x-45):x+45]=0;X=int(np.clip(x*4-100,0,1720));Y=int(np.clip(y*4-56,0,968));rows.append(np.hstack([cv2.resize(cv2.imread(f'{D}/{m:05d}.png')[Y:Y+112,X:X+200],(640,358),interpolation=cv2.INTER_NEAREST) for m in(n-1,n,n+1)]));cv2.putText(rows[-1],f'{X},{Y}',(6,20),0,.6,(0,255,255),2)
cv2.imwrite(out,np.vstack([top]+rows))
