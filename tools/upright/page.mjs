// page.mjs <page.html> <upright.html> [z]: makes the page that draws the flight with a wider lens out of the one built by tools/build.mjs. No file in src/ is changed, so the wide film stays what it is.
// The shape stays 16:9 (it is written into many shaders and tables): the lens of every camera is z times as long (.75), so the picture is 1/z as high as that of the film, and tools/upright/draw.mjs keeps a strip 9:16 of it.
// What stands where a place of the PICTURE says so (tracks measured on the film) goes on asking for the film's own lens: UPRT.film(F).
import {readFileSync,writeFileSync} from 'node:fs';
const[,,a,b,z='.75']=process.argv;let h=readFileSync(a,'utf8');
const put=(from,to,n=1)=>{const k=h.split(from).length-1;if(k!==n)throw Error(k+' times instead of '+n+': '+from.slice(0,90));h=h.split(from).join(to);};
// every camera is made by mkCam; often one out of another, with its lens: that one is not made wider twice
put('function mkCam(rot,pos,F,near=.05,far=2e5){','const UPRT={z:'+(+z)+',m:new Map(),film:F=>UPRT.m.get(F)??F,wide(F){if(UPRT.z===1||UPRT.m.has(F))return F;const q=F*UPRT.z;UPRT.m.set(q,F);return q;}};\nfunction mkCam(rot,pos,F,near=.05,far=2e5){F=UPRT.wide(F);');
put('function camRot(F,v,rollDeg,yaw){','function camRot(F,v,rollDeg,yaw){F=UPRT.film(F);');
put('function yawFor(F,v,roll,u,d){','function yawFor(F,v,roll,u,d){F=UPRT.film(F);');
// the four pictures of the windows' reflection are no eye
put('cam=mkCam(M.basis(x,[0,1,0],z,[0,0,0]),this.ENV.slice(0,3),w/h/k,.5,9000);','cam=mkCam(M.basis(x,[0,1,0],z,[0,0,0]),this.ENV.slice(0,3),w/h/k,.5,9000);cam.F=w/h/k;');
// places measured on the picture
put('const d=M.dir(cam.w,[(2*u-1)*ASP/cam.F,(1-2*v)/cam.F,-1])','const d=M.dir(cam.w,[(2*u-1)*ASP/UPRT.film(cam.F),(1-2*v)/UPRT.film(cam.F),-1])');
put('d=M.dir(c.w,[(2*u-1)*ASP/c.F,(1-2*v)/c.F,-1])','d=M.dir(c.w,[(2*u-1)*ASP/UPRT.film(c.F),(1-2*v)/UPRT.film(c.F),-1])');
put('d=M.dir(c.w,[(u/640-1)*ASP/c.F,(1-v/360)/c.F,-1])','d=M.dir(c.w,[(u/640-1)*ASP/UPRT.film(c.F),(1-v/360)/UPRT.film(c.F),-1])');
put('((R[13][1]+R[13][2])/2/640-1)*ASP/cam.F','((R[13][1]+R[13][2])/2/640-1)*ASP/UPRT.film(cam.F)');
put('const d=M.dir(cam.w,[(x/640-1)*ASP/cam.F,(1-y/360)/cam.F,-1])','const d=M.dir(cam.w,[(x/640-1)*ASP/UPRT.film(cam.F),(1-y/360)/UPRT.film(cam.F),-1])');
// the steam of the train is worked out in a grid before the eye
put('hx=ASP/IF*mx,hy=1/IF*my','hx=ASP/IF/UPRT.z*mx,hy=1/IF/UPRT.z*my');put('uGx:[ASP/IF*mx,1/IF*my]','uGx:[ASP/IF/UPRT.z*mx,1/IF/UPRT.z*my]');put('F=k?k.F:IF;','F=k?k.F:IF*UPRT.z;');put('uTn:[ASP/IF,1/IF]','uTn:[ASP/IF/UPRT.z,1/IF/UPRT.z]');
writeFileSync(b,h);console.log(b,'lens x'+z);
