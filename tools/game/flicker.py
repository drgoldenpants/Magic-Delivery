# flicker.py <clip.mp4 or folder of pictures> [<next clip or folder> ...] [--from N]
# The clips are measured one after the other as they are played, so the joins are measured too. --from N: begin at picture N of the first one.
# Rule: at most 25 % of the picture may change its light more than 3 times a second (tools/look/flash.py does the counting).
import sys,os,subprocess,tempfile,glob
from PIL import Image
a=sys.argv[1:];n0=0
if '--from' in a:i=a.index('--from');n0=int(a[i+1]);del a[i:i+2]
if not a:sys.exit('usage: flicker.py <clip> [<next clip> ...] [--from N]')
here=os.path.dirname(os.path.abspath(__file__))
with tempfile.TemporaryDirectory() as t:
    n=0
    for j,c in enumerate(a):
        first=n0 if j==0 else 0;d=os.path.join(t,'c%d'%j);os.mkdir(d)
        if os.path.isdir(c):
            f=sorted(sum((glob.glob(os.path.join(c,'*.'+e)) for e in('png','jpg')),[]))
            if not f:sys.exit('no pictures in '+c)
            for i,x in enumerate(f):
                m=Image.open(x).convert('RGB');m.resize((640,round(640*m.height/m.width)),Image.BOX).save(os.path.join(d,'%05d.jpg'%i),quality=95)
        else:subprocess.run(['ffmpeg','-v','error','-i',c,'-vf','scale=640:-2','-fps_mode','passthrough','-q:v','2',os.path.join(d,'%05d.jpg')],check=True)
        p=sorted(glob.glob(os.path.join(d,'*.jpg')))[first:];print('%s: pictures %d-%d are counted as %d-%d'%(c,first,first+len(p)-1,n,n+len(p)-1),flush=True)
        for x in p:os.rename(x,os.path.join(t,'%d.jpg'%n));n+=1
    subprocess.run([sys.executable,os.path.join(here,'..','look','flash.py'),t,'0',str(n)],check=True)
