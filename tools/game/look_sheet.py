#!/usr/bin/env python3
# One sheet of the pictures of look_shots.cjs (windows phone and desk):  python3 tools/game/look_sheet.py <their folder> game/notes/look2.jpg
import sys,cv2,numpy as np
D,OUT=sys.argv[1:3];G=12;W=1900;BG=(238,238,238)
def R(w,n,h):i=cv2.imread(f'{D}/{w}_{n}.png');return cv2.resize(i,(round(i.shape[1]*h/i.shape[0]),h),interpolation=cv2.INTER_AREA)
def row(I):
    k=(W-G*(len(I)-1))/sum(i.shape[1] for i in I);I=[cv2.resize(i,None,fx=k,fy=k,interpolation=cv2.INTER_AREA) for i in I];h=min(i.shape[0] for i in I);o=np.full((h,W,3),238,np.uint8);x=0
    for i in I:w=min(i.shape[1],W-x);o[:,x:x+w]=i[:h,:w];x+=i.shape[1]+G
    return o
foot=lambda n:cv2.imread(f'{D}/phone_{n}.png')[1500:]                      # the lowest 94 px of the window, twice as large: the rising at 0.2 0.5 0.8 1.2 s, the brightest sky, the sinking
rows=[row([R('phone',n,844) for n in['start','poor','rise4','right','done']]),row([foot(n) for n in['rise1','rise2','rise3']]),row([foot(n) for n in['rise4','bright','sink']]),row([R('desk',n,600) for n in['start','flight','all']])]
s=np.vstack([cv2.copyMakeBorder(r,G,0,G,G,cv2.BORDER_CONSTANT,value=BG) for r in rows]+[np.full((G,W+2*G,3),238,np.uint8)]);q=84
while True:
    b=cv2.imencode('.jpg',s,[1,q])[1]
    if len(b)<590000:break
    q-=3
open(OUT,'wb').write(b);print(s.shape,q,len(b))
