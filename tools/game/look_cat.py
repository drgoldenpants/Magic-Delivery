#!/usr/bin/env python3
# Puts the two pictures of look_cat.mjs together to a cut-out and says where it sits on title.svg:  python3 tools/game/look_cat.py <folder> game/play/img/cat.webp
import sys,json,cv2,numpy as np
D,OUT=sys.argv[1:3];a=cv2.imread(D+'/over0.png').astype(float);b=cv2.imread(D+'/over1.png').astype(float);P=json.load(open(D+'/place.json'));Z=P['Z'];H,W=a.shape[:2]
B=np.median(b[:40].reshape(-1,3),0);d=(b-a)/B;al=np.clip(1-d.mean(2),0,1);al=np.clip((al-.03)/.95,0,1)
n,lab,st,_=cv2.connectedComponentsWithStats((al>.05).astype(np.uint8));k=1+st[1:,4].argmax()
keep=cv2.dilate((lab==k).astype(np.uint8),np.ones((9,9)));al=al*keep          # whiskers hang on; grains do not
c=np.where(al[...,None]>0,a/np.maximum(al,.02)[...,None],0).clip(0,255)
ys,xs=np.where(al>.02);x0,x1,y0,y1=xs.min()-2,xs.max()+3,ys.min()-2,ys.max()+3;print('box',x0,y0,x1,y1,'of',W,H,'parts',n-1,'opaque',(al>.9).sum())
cv2.imwrite(OUT,np.dstack([c,al*255])[y0:y1,x0:x1].round().astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90])
def place(px,py):   # point of the drawn picture -> title.svg (viewBox 1146x336, origin -0.6216, 2.2466, 100 units)
    sx=.5+.5*((px/W*2-1)/Z['z']+Z['x']);sy=.5-.5*((1-py/H*2)/Z['z']+Z['y']);X=(sx-P['o'][0])/(P['x'][0]-P['o'][0]);Y=(P['o'][1]-sy)/(P['o'][1]-P['y'][1]);return (X+.6216)*100/1146,(2.2466-Y)*100/336
l,t=place(x0,y0);r,bt=place(x1,y1);print('.crown .cat{position:absolute;left:%.2f%%;top:%.2f%%;width:%.2f%%}'%(l*100,t*100,(r-l)*100),'height %.1f%%'%((bt-t)*100))
