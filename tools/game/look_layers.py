#!/usr/bin/env python3
# Cuts the owner's title picture into layers, so that js/title.js can move them. needs numpy, opencv, pillow
#   python3 tools/game/look_layers.py <title picture, 1672x941> [out folder]
# title_back.webp  the picture without girl, cat and sails: what was behind them is painted in (the washing stays, js/title.js bends it where it hangs)
# title_cut.webp   the cut pieces side by side (AT: their places; js/title.js has the same table), with a girl and a cat who shut their eyes
# title_map.webp   red: grass that sways, green: leaves, blue: how near it is     title_map2.webp  red: smoke and clouds, green: tree before the sails, blue: glow round her
# prints the outline in which a press counts
import sys,cv2,numpy as np
from PIL import Image
I=cv2.imread(sys.argv[1]);out=sys.argv[2] if len(sys.argv)>2 else 'game/play/img';h,w=I.shape[:2];assert (w,h)==(1672,941)
FG,BG,PF,PB=cv2.GC_FGD,cv2.GC_BGD,cv2.GC_PR_FGD,cv2.GC_PR_BGD
def poly(m,p,v):cv2.fillPoly(m,[np.array(p,np.int32)],int(v))
ell=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
blur=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
step=lambda a,b,x:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
Y,X=np.mgrid[0:h,0:w].astype(np.float32)
def cut(m,n=8):
    b=np.zeros((1,65));f=np.zeros((1,65));cv2.grabCut(I,m,None,b,f,n,cv2.GC_INIT_WITH_MASK);return ((m==FG)|(m==PF)).astype(np.uint8)*255
def big(a):
    n,l,st,_=cv2.connectedComponentsWithStats(a);return (l==1+st[1:,4].argmax()).astype(np.uint8)*255
# ---- the girl with her broom
m=np.full((h,w),BG,np.uint8)
poly(m,[(752,308),(800,308),(796,262),(835,258),(880,262),(884,228),(904,228),(910,565),(935,575),(988,695),(975,718),(900,718),(870,726),(810,724),(806,640),(732,612),(745,540),(775,480),(772,428),(742,400),(752,340)],PF)
for p in ([(808,272),(830,278),(842,284),(860,268),(870,280),(866,300),(845,297),(818,304),(806,296)],[(822,312),(880,306),(888,330),(872,352),(850,366),(826,350)],[(772,322),(788,330),(780,350),(768,390),(758,386),(768,345)],
 [(766,386),(835,372),(870,378),(888,420),(884,450),(870,470),(900,600),(870,625),(780,618),(752,598),(785,500),(810,450),(800,410),(765,405)],[(786,436),(806,430),(808,462),(790,470)],[(816,632),(832,632),(836,690),(860,708),(824,712),(820,690)],
 [(840,632),(856,632),(854,688),(880,704),(856,704),(842,690)],[(906,575),(922,575),(970,692),(930,706),(900,690)],[(888,456),(912,456),(912,472),(888,470)]):poly(m,p,FG)
cv2.line(m,(891,240),(911,566),FG,9)
for p in ([(346,392),(354,400),(357,466),(343,470),(350,440)],[(320,518),(356,522),(362,600),(366,700),(362,712),(345,640),(326,560)],[(282,836),(352,824),(350,870),(345,912),(300,922),(270,898),(268,850)],[(228,840),(234,838),(232,890),(236,925),(226,925)],[(418,745),(432,775),(425,790),(412,765)]):
    poly(m,[(720+x/2,215+y/2) for x,y in p],BG)
girl=cv2.morphologyEx(big(cut(m)),cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
def fill(a,most):
    n,l,st,_=cv2.connectedComponentsWithStats(255-a,connectivity=4)
    for i in range(1,n):
        if st[i,4]<most:a[l==i]=255
    return a
girl=fill(girl,40)
# leaves and sky between fingers, hair and bow are not hers
b_,g_,r_=[I[...,i].astype(int) for i in range(3)];girl[(b_>r_+14)&(g_>r_+6)&(Y<372)]=0;girl=big(girl)
# ---- the cat, dark on sand
g=cv2.cvtColor(I,cv2.COLOR_BGR2GRAY);m=np.full((h,w),BG,np.uint8);poly(m,[(650,695),(676,695),(676,600),(732,600),(734,665),(730,745),(676,745),(650,735)],PB);m[(m==PB)&(g<95)]=PF
poly(m,[(690,680),(718,680),(722,735),(684,735)],FG);poly(m,[(690,636),(724,636),(722,656),(696,658)],FG);poly(m,[(684,615),(692,636),(686,638)],FG);poly(m,[(722,612),(725,632),(719,632)],FG);poly(m,[(700,664),(720,664),(719,672),(701,674)],FG);poly(m,[(656,712),(662,706),(662,722),(676,730),(664,730)],PF);poly(m,[(726,712),(745,712),(745,745),(722,742)],BG)
cat=cv2.morphologyEx(big(cut(m)),cv2.MORPH_CLOSE,ell(2));wh=((g<110)&(X>674)&(X<742)&(Y>640)&(Y<668)).astype(np.uint8)*255;cat=np.maximum(cat,wh)
# ---- one sail of the mill
sail=np.zeros((h,w),np.uint8);poly(sail,[(983,146),(1000,137),(1002,132),(1006,134),(1023,172),(1037,202),(1044,217),(1038,222),(1031,205),(1018,212),(1000,178)],255)
sails=sail.copy()
for p in ([(962,254),(1022,216),(1040,217),(1040,225),(1031,240),(975,279)],[(1041,222),(1050,234),(1056,232),(1097,288),(1074,303),(1043,242)],[(1046,214),(1048,200),(1082,176),(1098,162),(1102,170),(1086,180),(1096,196),(1062,212)]):poly(sails,p,255)
# ---- what was behind: painted in, from the ground upwards the picture itself where it can be shifted, small rests by the brush of Telea
back=I.copy();gone=np.maximum.reduce([cv2.dilate(girl,ell(4)),cv2.dilate(cat,ell(3)),cv2.dilate(sails,ell(2))])
back[(sails>0)]=I[(sails>0)]
hub=(X-1040)**2+(Y-220)**2<9**2
wide=np.zeros((h,w),np.uint8);poly(wide,[(1012,302),(1014,240),(1020,214),(1040,196),(1048,176),(1058,176),(1084,236),(1086,302)],255);had=gone.copy();had[cv2.dilate(sails,ell(3))>0]=255
hole=np.maximum(gone,np.where(Y<303,cv2.dilate(wide,ell(4)),0).astype(np.uint8));hole[(X>1082)&(sails==0)&(Y<330)&(Y>90)]=0
back=cv2.inpaint(back,hole,4,cv2.INPAINT_TELEA)
# the mill's cap and tower, which the sails had covered
cap=np.zeros((h,w),np.uint8);T4=lambda p:np.array([[int(x*16),int(y*16)] for x,y in p],np.int32)
def paint(p,c):cv2.fillPoly(back,[T4(p)],c,cv2.LINE_AA,4)
paint([(1021,238),(1060,238),(1060,300),(1014,300)],tuple(int(v) for v in np.median(I[262:275,1040:1052].reshape(-1,3),0)))
paint([(1056,238),(1077,238),(1080,302),(1058,302)],tuple(int(v) for v in np.median(I[262:280,1058:1064].reshape(-1,3),0)))
rs=np.random.RandomState(5);st=np.zeros((h,w),np.uint8);poly(st,[(1014,239),(1077,239),(1080,302),(1012,302)],1);nz=blur(rs.randn(h,w),1.1)*26+blur(rs.randn(h,w),4)*70;back=np.where(st[...,None]>0,np.clip(back+nz[...,None]*np.array([.9,1,1.05]),0,255),back).astype(np.uint8)
paint([(1018,239),(1026,217),(1040,202),(1052,195),(1064,208),(1080,237),(1076,242),(1050,239)],(62,54,50));paint([(1050,196),(1064,208),(1080,237),(1076,242),(1056,239)],(78,64,54));paint([(1050,182),(1054,182),(1055,197),(1049,197)],(66,60,58))
keep=blur(((wide>0)&(had==0)&(Y<303)).astype(np.float32),.8)[...,None];keep*=(wide>0)[...,None];back=(I*keep+back*(1-keep)).astype(np.uint8)
tower=np.zeros((h,w),np.uint8);cv2.fillPoly(tower,[T4([(1018,180),(1080,180),(1082,302),(1012,302)])],255,8,4);gone=np.where(tower>0,0,gone).astype(np.uint8)
# paper grain back into the painted places
rs=np.random.RandomState(3);noise=blur(rs.randn(h,w),.8)*9+blur(rs.randn(h,w),3)*22;k=blur((gone>0).astype(np.float32),1.5)[...,None];back=np.clip(back+noise[...,None]*k,0,255).astype(np.uint8)
# ---- the maps
hsv=cv2.cvtColor(back,cv2.COLOR_BGR2HSV);H,Sa,V=[hsv[...,i].astype(np.float32) for i in range(3)]
green=((H>24)&(H<95)&(Sa>45)).astype(np.float32);petal=((Sa>150)&((H<9)|(H>168)))|((V>215)&(Sa<60))|((H>18)&(H<32)&(Sa>150)&(V>190));low=step(395,440,Y)
hay=np.zeros((h,w),np.float32)
for p in ([(345,400),(450,395),(570,400),(570,470),(500,500),(350,505)],[(1290,405),(1440,405),(1440,495),(1290,495)],[(505,505),(600,505),(600,610),(505,610)]):cv2.fillPoly(hay,[np.array(p,np.int32)],1.)
bush=np.zeros((h,w),np.float32)
for p in ([(0,300),(400,300),(560,330),(600,400),(560,430),(350,440),(230,480),(0,480)],[(1450,380),(1672,370),(1672,520),(1470,500)]):cv2.fillPoly(bush,[np.array(p,np.int32)],1.)
grass=blur(np.maximum(green,petal)*low*(1-hay)*(1-bush),1.6)*(.35+.65*step(430,900,Y))
leaf=np.zeros((h,w),np.float32);roof=np.zeros((h,w),np.float32);cv2.fillPoly(roof,[np.array([(395,300),(480,175),(620,190),(630,150),(672,150),(675,195),(720,200),(765,290),(745,300),(745,400),(470,400),(400,310)],np.int32)],1.)
leaf=blur(green*(1-low)*(1-roof)*np.where((X>985)&(X<1090)&(Y>120)&(Y<345),0,1),1.6);leaf*=np.where((Y>395)|(X>1430)&(Y<230)&(X<1600),.0,1);leaf=np.maximum(leaf,blur(green*bush,2)*.7)
near=.16+.84*step(385,941,Y)**.9;near=np.where(Y<385,.16,near)
skyish=((H>95)&(H<115)&(Sa>60)&(V>120))|((V>190)&(Sa<90));top=cv2.morphologyEx((skyish&(Y<250)).astype(np.uint8),cv2.MORPH_OPEN,ell(2)).astype(np.float32)
near=np.where((top>0)&(Y<250),.0,near);far=np.zeros((h,w),np.float32);cv2.fillPoly(far,[np.array([(1340,150),(1480,110),(1672,110),(1672,330),(1400,300)],np.int32)],1.);near=np.where((far>0),.05,near)
tl=np.zeros((h,w),np.float32);cv2.fillPoly(tl,[np.array([(0,0),(570,0),(520,150),(400,200),(200,300),(150,480),(60,480),(0,200)],np.int32)],1.);near=np.maximum(near,tl*.42);near=blur(near,9)
smoke=np.zeros((h,w),np.float32);cv2.fillPoly(smoke,[np.array([(568,0),(690,0),(684,60),(668,100),(662,150),(638,150),(618,110),(580,60)],np.int32)],1.);smoke=blur(smoke,5)*step(158,140,Y) if False else blur(smoke,5)*(1-step(138,154,Y))
cl=cv2.erode(top,ell(7))*np.where((X>700)&(Y<240)|(X>1340),1,0);cl=cl*np.where((X>560)&(X<700),0,1);mist=np.zeros((h,w),np.float32);cv2.fillPoly(mist,[np.array([(1350,235),(1500,170),(1672,135),(1672,180),(1520,215),(1360,250)],np.int32)],1.)
flow=np.clip(smoke+blur(np.maximum(cl,mist*.9),5),0,1)
tree=np.zeros((h,w),np.float32);cv2.fillPoly(tree,[np.array([(1100,100),(1082,142),(1092,165),(1102,168),(1084,180),(1092,192),(1101,200),(1083,221),(1085,235),(1080,255),(1095,275),(1101,292),(1101,330),(1200,330),(1200,100)],np.int32)],1.);tree=blur(tree,1.0)
rim=lambda d,s:blur(cv2.dilate(girl,ell(d)).astype(np.float32)/255,s);glow=np.clip(np.maximum(rim(5,4)*.98,np.maximum(rim(12,11)*.8,rim(24,24)*.6)),0,1)
save=lambda a,n,q,s=1:Image.fromarray(a if s==1 else cv2.resize(a,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)).save(f'{out}/{n}.webp',quality=q,method=6)
u8=lambda *c:np.dstack([np.clip(x*255,0,255) for x in c]).astype(np.uint8)
save(back[:,:,::-1].copy(),'title_back',92);save(u8(grass,leaf,near),'title_map',88,.5);save(u8(flow,tree,glow),'title_map2',90,.5)
# ---- the pieces
AT=dict(girl=(0,0,725,220,270,515),arm=(280,0,745,300,60,112),cat=(280,120,645,600,102,146),sail=(400,0,975,125,72,100),eyes=(400,120,815,318,56,34),cateyes=(400,160,690,634,38,24))
atlas=np.zeros((516,580,4),np.float32);src=I.astype(np.float32)
arm=np.zeros((h,w),np.uint8);poly(arm,[(757,322),(764,311),(777,307),(790,311),(799,330),(793,344),(782,355),(778,374),(776,384),(771,398),(762,400),(754,396),(758,376),(764,352),(758,336)],255);arm=cv2.bitwise_and(arm,girl)
# the cut colours reach a little over the edge, so that no sand and no green shines at the rim
def piece(name,a,soft=.7,im=None):
    x,y,x0,y0,pw,ph=AT[name];s=(src if im is None else im)[y0:y0+ph,x0:x0+pw];q=a[y0:y0+ph,x0:x0+pw];core=cv2.erode(q,np.ones((3,3),np.uint8));s8=np.clip(s,0,255).astype(np.uint8);s=cv2.inpaint(s8,((core==0)&(cv2.dilate(q,ell(4))>0)).astype(np.uint8),3,cv2.INPAINT_TELEA) if name=='none' else s8
    al=np.clip(blur(q/255.,soft)*1.25-.18,0,1);atlas[y:y+ph,x:x+pw,:3]=s;atlas[y:y+ph,x:x+pw,3]=al*255
body=I.copy();sleeve=cv2.dilate(arm,ell(2));body=cv2.inpaint(body,((sleeve>0)&(Y>374)).astype(np.uint8),3,cv2.INPAINT_TELEA).astype(np.float32)
dk=blur(((sleeve>0)&(Y>372)&(Y<404)).astype(np.float32),1.2)[...,None];body=body*(1-dk)+np.array([64,40,36],np.float32)*dk
ga=girl.copy();ga[(sleeve>0)&(Y<=374)]=0
piece('girl',ga,im=body);piece('arm',arm);piece('cat',cat);piece('sail',sail)
# shut eyes: painted four times as large
def lids(name,parts):
    x,y,x0,y0,pw,ph=AT[name];s=cv2.resize(I[y0:y0+ph,x0:x0+pw],None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC);P=lambda p:tuple(int(round((a-b)*4)) for a,b in zip(p,(x0,y0)))
    for kind,*a in parts:
        if kind=='fill':cv2.ellipse(s,P(a[0]),(int(a[1]*4),int(a[2]*4)),0,0,360,a[3],-1,cv2.LINE_AA)
        else:cv2.ellipse(s,P(a[0]),(int(a[1]*4),int(a[2]*4)),0,a[3],a[4],a[5],a[6],cv2.LINE_AA)
    s=cv2.GaussianBlur(s,(0,0),1.2);atlas[y:y+ph,x:x+pw,:3]=cv2.resize(s,(pw,ph),interpolation=cv2.INTER_AREA);atlas[y:y+ph,x:x+pw,3]=255
skin=tuple(int(v) for v in I[345,838]);lash=(38,28,34)
lids('eyes',[('fill',(829.5,333),7.4,7.6,skin),('fill',(853,332.5),6.8,7.4,skin),('arc',(829.5,331.5),6,4.2,12,168,lash,6),('arc',(853,331),5.6,4,12,168,lash,6)])
fur=tuple(int(v) for v in I[655,705]);lids('cateyes',[('fill',(701,645.5),6.6,7,fur),('fill',(718,644.5),5.6,6.4,fur),('arc',(701,644),4.4,2.6,15,165,(200,205,210),4),('arc',(718,643),3.8,2.4,15,165,(200,205,210),4)])
Image.fromarray(np.dstack([atlas[...,2],atlas[...,1],atlas[...,0],atlas[...,3]]).clip(0,255).astype(np.uint8)).save(f'{out}/title_cut.webp',quality=93,method=6,exact=True)
k=cv2.dilate(girl,ell(7));c=max(cv2.findContours(k,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=cv2.contourArea);p=cv2.approxPolyDP(c,2.2,True)[:,0];x0,y0=p.min(0);x1,y1=p.max(0)
print('left:%.2f%%;top:%.2f%%;width:%.2f%%;height:%.2f%%;clip-path:polygon(%s)'%(x0/w*100,y0/h*100,(x1-x0)/w*100,(y1-y0)/h*100,','.join('%.1f%% %.1f%%'%((x-x0)/(x1-x0)*100,(y-y0)/(y1-y0)*100) for x,y in p)))
if len(sys.argv)>3:
    glo=np.dstack([np.full((h,w),255.),196+50*rim(4,4),70+150*rim(4,4),glow*(1-girl/255.)*255]);Image.fromarray(glo.astype(np.uint8)).save(sys.argv[3]+'/glow.png');chk=np.full((516,580,3),(200,60,200),np.float32);al=atlas[...,3:]/255;chk=chk*(1-al)+atlas[...,:3]*al;cv2.imwrite(sys.argv[3]+'/a.png',chk);cv2.imwrite(sys.argv[3]+'/b.png',back);cv2.imwrite(sys.argv[3]+'/m.png',np.hstack([u8(near,leaf,grass),u8(glow,tree,flow)]))
