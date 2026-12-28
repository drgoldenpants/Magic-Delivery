// page.mjs <page.html> <upright.html> [z]: makes the page that draws the flight with a wider lens out of the one built by tools/build.mjs. No file in src/ is changed, so the wide film stays what it is.
// The shape stays 16:9 (it is written into many shaders and tables): the lens of every camera is z times as long (.75), so the picture is 1/z as high as that of the film, and tools/upright/draw.mjs keeps a strip 9:16 of it.
// What stands where a place of the PICTURE says so (tracks measured on the film) goes on asking for the film's own lens: UPRT.film(F).
import {readFileSync,writeFileSync} from 'node:fs';
const[,,a,b,z='.75']=process.argv;let h=readFileSync(a,'utf8');
const put=(from,to,n=1)=>{const k=h.split(from).length-1;if(k!==n)throw Error(k+' times instead of '+n+': '+from.slice(0,90));h=h.split(from).join(to);};
// every camera is made by mkCam; often one out of another, with its lens: that one is not made wider twice
put('function mkCam(rot,pos,F,near=.05,far=2e5){','const UPRT={z:'+(+z)+',m:new Map(),film:F=>UPRT.m.get(F)??F,wide(F){if(UPRT.z===1||UPRT.m.has(F))return F;const q=F*UPRT.z;UPRT.m.set(q,F);return q;},done(q){if(UPRT.z!==1&&!UPRT.m.has(q))UPRT.m.set(q,q/UPRT.z);return q;}};\nfunction mkCam(rot,pos,F,near=.05,far=2e5){F=UPRT.wide(F);');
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
// lenses blended out of those of finished cameras: blended as the film has them, then made wider once (wide), or known to be wider already (done)
put('F:A&&B?Math.exp(mix(Math.log(A.F1),Math.log(B.F),m)):A?A.F1:B.F','F:UPRT.done(A&&B?Math.exp(mix(Math.log(A.F1),Math.log(B.F),m)):A?A.F1:B.F)');
put('exp(mix(Math.log(E.F0),Math.log(E.F1),k)),exp(mix(Math.log(E.r0),Math.log(E.r1),k))','UPRT.wide(exp(mix(Math.log(UPRT.film(E.F0)),Math.log(UPRT.film(E.F1)),k))),UPRT.wide(exp(mix(Math.log(UPRT.film(E.r0)),Math.log(UPRT.film(E.r1)),k)))');
put('F=mix(d.old.F,','F=mix(UPRT.film(d.old.F),');put('Fl=mix(F,I.F,e)','Fl=mix(F,UPRT.film(I.F),e)');
put('F:u=>exp(mix(Math.log(a.F),Math.log(b.F),glide5(...(S.lens||[0,1]),u)))','F:u=>UPRT.wide(exp(mix(Math.log(UPRT.film(a.F)),Math.log(UPRT.film(b.F)),glide5(...(S.lens||[0,1]),u))))');
put('mix(Math.log(c.F),Math.log(s.F),h)','mix(Math.log(UPRT.film(c.F)),Math.log(UPRT.film(s.F)),h)',2);
put('a=angles(c.w),b=angles(rel),F=c.F;','a=angles(c.w),b=angles(rel),F=UPRT.film(c.F);');
put('mix(1.30,k.c.F,','mix(1.30,UPRT.film(k.c.F),');put('mix(r.F,e.F,w),.02,400','mix(UPRT.film(r.F),UPRT.film(e.F),w),.02,400');
put('return mix(journeyFlight(L.j).F1,1.30,sstep(this.IN-4,0,x));','return UPRT.wide(mix(UPRT.film(journeyFlight(L.j).F1),1.30,sstep(this.IN-4,0,x)));');
put('return F?mix(F,q.F,sstep(-76,-12,x)):q.F;','return UPRT.wide(F?mix(UPRT.film(F),UPRT.film(q.F),sstep(-76,-12,x)):q.F);');
put('F=x<-h?TRACKS.hills.F:mix(TRACKS.hills.F,COASTP.cam(COASTP.a+max(x-h,0)).F,sstep(-h,h,x))','F=UPRT.wide(x<-h?TRACKS.hills.F:mix(TRACKS.hills.F,UPRT.film(COASTP.cam(COASTP.a+max(x-h,0)).F),sstep(-h,h,x)))');
put('c.F=mix(F,c.F,sstep(s,s+24,g))','c.F=UPRT.done(mix(F,c.F,sstep(s,s+24,g)))');
put('rol(c),Math.log(c.F)]','rol(c),Math.log(UPRT.film(c.F))]');
put('F:x<-h?CAMF1(A,n):A.F1','F:UPRT.wide(x<-h?CAMF1(A,n):A.F1)');put('F:exp(mix(Math.log(A.F1),Math.log(B.F),t)),sec','F:UPRT.done(exp(mix(Math.log(A.F1),Math.log(B.F),t))),sec');
put('F:Math.exp(mix(Math.log(A.F1),Math.log(B.F),sstep(-H,H,x)))','F:UPRT.done(Math.exp(mix(Math.log(A.F1),Math.log(B.F),sstep(-H,H,x))))');
put('F:Math.exp(mix(Math.log(S0.F),Math.log(S1.F),k))','F:UPRT.done(Math.exp(mix(Math.log(S0.F),Math.log(S1.F),k)))');
// the steam of the train is worked out in a grid before the eye
put('hx=ASP/IF*mx,hy=1/IF*my','hx=ASP/IF/UPRT.z*mx,hy=1/IF/UPRT.z*my');put('uGx:[ASP/IF*mx,1/IF*my]','uGx:[ASP/IF/UPRT.z*mx,1/IF/UPRT.z*my]');put('F=k?k.F:IF;','F=k?k.F:IF*UPRT.z;');put('uTn:[ASP/IF,1/IF]','uTn:[ASP/IF/UPRT.z,1/IF/UPRT.z]');
writeFileSync(b,h);console.log(b,'lens x'+z);
