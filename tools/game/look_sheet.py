#!/usr/bin/env python3
# One sheet of the pictures of look_shots.cjs:  python3 tools/game/look_sheet.py <their folder> game/notes/look.jpg
import sys,cv2,numpy as np
D,OUT=sys.argv[1:3];G=10;R=lambda w,n,h:(lambda i:cv2.resize(i,(round(i.shape[1]*h/i.shape[0]),h),interpolation=cv2.INTER_AREA))(cv2.imread(f'{D}/{w}_{n}.png'))
def row(I,W):
    g=(W-sum(i.shape[1] for i in I))//max(1,len(I)-1);o=np.full((I[0].shape[0],W,3),238,np.uint8);x=0
    for i in I:o[:,x:x+i.shape[1]]=i;x+=i.shape[1]+g
    return o
W=1800;rows=[row([R('desk',n,365) for n in a],W) for a in(['start','clue3','right'],['flight','night','done'])]+[row([R('side',n,204) for n in['start','hint','above','done']],W)]+[row([R('phone',n,540) for n in['start','clue','hint','right','above','load','done']],W)]
s=np.vstack([cv2.copyMakeBorder(r,G,G,2*G,2*G,cv2.BORDER_CONSTANT,value=(238,238,238)) for r in rows]);q=82
while True:
    b=cv2.imencode('.jpg',s,[1,q])[1]
    if len(b)<590000:break
    q-=3
open(OUT,'wb').write(b);print(s.shape,q,len(b))
