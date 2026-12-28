# The core of level 2: how one adds a stretch

```
node l2/build.mjs /scratch/l2.html                                  # the page lies outside the repo, never commit it
node tools/look/syntax.cjs /scratch/l2.html                         # must not say SYNTAX
PAGE=/scratch/l2.html NP=2 node l2/draw.mjs /scratch/pics 200 700-760 --step 10 --size 640x360
PAGE=/scratch/l2.html node l2/draw.mjs /scratch/run 0-5400 --step 6 --size 640x360 --mp4 /scratch/run.mp4
```
Faster while you work: `node tools/look/serve.cjs /scratch/l2.html 640 360 8801 &` keeps one page open; then `curl -s --data-binary @x.js localhost:8801` runs x.js in it, for example `L2.draw(200);gl.finish();await shot('/scratch/200.png')`. The first picture takes about 8 s (shaders), the next ones about 1.3 s at 640x360.

## A stretch
One file `l2/src/3x_name.js`. World: metres, x east, y up, z south, the water is y = 0. **Everything a pure function of n** (0..5399, also 200.5), in any order; `rng(seed)`, never Math.random.

```js
L2.add({id:'example',from:0,to:900,                       // drawn for from <= n < to; choose it so wide that nothing is in sight at its ends
 init(KIT){                                               // once, before its first picture. KIT is null until the kit is there
  const M_=L2.M,tower=L2.geo().cyl([0,0,0],[0,18,0],2.2,1.8,32,M_.brick,.4).cyl([0,18,0],[0,21,0],2.5,.2,32,M_.copper,.5),
   wheel=L2.geo().cyl([0,0,-.15],[0,0,.15],1.1,1.1,40,M_.brass,.6);
  for(let i=0;i<20;i++){const a=i/20*TAU;wheel.add(L2.geo().box([-.09,1.05,-.15],[.09,1.3,.15],M_.brass,.3),M.rz(a));}
  const R=rng(7),pots=[];for(let i=0;i<60;i++)pots.push({m:M.tr(8+R()*30,40+R()*3,-20-R()*80),k:[R(),0,0,0]});
  return{tower:L2.mesh(tower),wheel:L2.mesh(wheel),pot:L2.mesh(L2.geo().cyl([0,0,0],[0,1.2,0],.25,.18,16,M_.brick,.3)),pots:L2.set(pots)};},
 frame(n,c){const k=c.kit,at=[9,44,-60];
  c.solid(k.tower,M.tr(9,40,-66));                        // one thing that stands still
  const turn=q=>M.mul(M.tr(...at),M.rz(TAU*q/192));
  c.solid(k.wheel,turn(n),turn(n-.5));                    // one that moves: where it is now, and where it was at n-.5 (gives the blur)
  c.inst(k.pot,k.pots);                                   // many equal ones
  const L=[at[0]-2,at[1]+3,at[2]+1];
  c.lamp({p:L,col:[9,5,2],r:16});c.glow({p:L,r:.9,col:[1,.55,.18]});             // a light upon things, and its glow in the air
  for(let i=0;i<10;i++){const u=(n/160+i/10)%1;c.steam({p:[at[0]+u*3,61+u*9,-66],r:.5+u*2.4,dens:.6*(1-u)*sstep(0,.1,u),seed:i/10,age:u*5});}
 }});
```
To see something of it, take the stand-in boxes away where your stretch is: `l2/src/39z_standin.js` (from the core) is drawn only while nobody else has the place; put `L2.STAND.push([from,to])` into your file.

## What frame(n, c) gets
| | |
|---|---|
| `c.solid(mesh, m, pm, u)` | one mesh. `m`, `pm`: 4x4 matrix now and at n-.5 (left out: stands still) |
| `c.inst(mesh, set, u)` | many equal ones that stand still: `L2.set([{m, k:[seed,..]}], {cell:48})`, made once in init. What is out of sight is left out by itself |
| `c.inst(mesh, [{m, pm, k}], u)` | many that move: the list anew for every picture (some hundreds, not many thousands) |
| `c.glass(mesh, m, u)` | drawn after everything solid, seen through |
| `c.steam({p, r, dens, col, seed, age})` | one soft puff, radius r. The same `seed` and an `age` that grows steadily: then it rolls and does not flicker |
| `c.glow({p, r, col, way, hard})` | light in the air. `way:[x,y,z]` = how far it flew in half a picture: a spark with a tail. `hard:1` = small solid light |
| `c.lamp({p, col, r, soft})` | lights things (and her) as far as r metres. 256 in a picture, each place takes the 12 that reach it: let r reach no further than needed |
| `c.her` `c.eye` `c.cam` `c.light` `c.t` `c.kit` | her place and rotation, the eye, its camera, the light of the hour, seconds, what init returned |

`u` (may be left out): `glow` factor for the light of its own (an oven going hot), `tint:[r,g,b]`, `two:1` seen from both sides (thin sheets), `shade:0` throws no shadow, `seed`.

## A thing that draws itself
`c.own({p:[x,y,z], r:metres, mirror:0, draw(pass, U, vp){...}})`: skins that bend, linen, light volumes. Or for a whole stretch, instead of `frame` or beside it: `draw(n, c, pass, U, vp)` in what you give to `L2.add` (always called, with `c.cam`, `c.pc` = cameras at n and n-.5 as from mkCam).
- pass `'main'`: both targets are bound, depth test on. `U` = all uniforms of the picture (camera, light, shadow maps, lamps, rooms). Begin your fragment shader with `L2.glsl()`: make a surface with `Surf s=l2surf();` (alb .5, rough .8, all else 0, n up) and fill in what you need; then `l2lit(Surf,p,v)`, `l2sun`, `l2lamps`, `l2amb`, `l2room`, `pano` give the same light as everywhere. Write colour `vec4(l2air(c,p),1.)` to location 0 and `vec4(velocity, length(uEye-p), 1.)` to location 1 (`velOf(p, p_before-p)` from src/02_glsl.js). The haze comes over it afterwards by itself.
- pass `'shadow'`: once for each of the three maps in which it is seen, only depth. `U` holds nothing but uVP: use a program of your own with `void main(){}` as fragment shader and `vp` as matrix, not the coloured one.
- pass `'air'` (only for a stretch with `draw`): once, after haze and mist and before the steam; only colour bound, no depth test, blending `ONE, SRC_ALPHA` (your alpha = how much of the picture stays). `U.uD` = speed and distance (z in metres, 0 = sky) of the finished solid picture. For smoke that is lit in a way of its own.
- pass `'over'` (only for a stretch with `draw`): last, after the blur of movement, over her as well: for what draws its own tails (sparks). Blending is `ONE, ONE_MINUS_SRC_ALPHA`, no depth test: compare with `U.uD.z` (world) and `U.uHer.a` (she) yourself.
- `L2.grade(n)` may also return `ao` (0..1, default .85): how strong the dark corners are in this picture. It must go over smoothly.
- pass `'mirror'` (only if `mirror:1`): like main, eye turned over; leave out what lies under the water with `discard`.

## Calm water and wet floors
`L2.mirror({from, to, y:0})`: while it is on, everything solid and all glows are drawn once more turned over at the height y (half size, `u.mirror:0` leaves a thing out). A material shows it with `s.mir=1.` (a level surface at that height; `s.n` with small waves draws the lights out into streaks, `s.rough` makes it dull). One mirror at a time.

## When something goes wrong
Every file is a script of its own and every stretch is guarded: a mistake takes only that stretch out of the picture. `l2/draw.mjs` prints it and ends with an error (code 2); in the page it stands in `L2.errors`. `node l2/draw.mjs … --only S3` draws only the stretches whose id begins with S3 (give ids like `S3 hammers`), with her and the water.

## Shapes
`L2.geo()` then `.quad(a,b,c,d,mat,seed)` (four corners against the clock, seen from outside), `.box(low,high,mat,seed)`, `.cyl(a,b,ra,rb,seg,mat,seed,caps)`, `.add(otherGeo, matrix)`, or point by point `.p(place,normal,u,v,mat,seed)` and `.tri(i,j,k)`; then `L2.mesh(geo)`. A point has 10 numbers: place, normal, uv **in metres along the surface**, material, seed. Do not scale walls with the matrix, the bricks would grow with them: make the shape in its true size. Triangles are seen only from outside.
Materials: `L2.M.brass, copper ...`, all of them in l2/notes/KIT.md. Shapes of the kit (gears, windows, houses, lamps) go into the same `L2.mesh`.

## Halls
`L2.room({a:[x,y,z], b:[x,y,z], yaw:0, soft:3, sky:.1, amb:[.05,.03,.02], dust:.3})` once, when the file is read: a box the sky does not light, turned by `yaw` round its own middle (as `M.ry(yaw)` does, so a hall may stand at any angle). `amb` = light of its own from all sides (may be a function of n). `light:(p,n)=>[r,g,b]` or `=>(d=>[r,g,b])` (by the direction it comes from) = more light upon her by the place. `dust` 0..1 = how strongly the beams of the sun are seen in its air. The sun itself is kept out by the roof you build (it throws a shadow; walls must have a thickness). `L2.EXP.push([n,k])`: the eye gets used to a hall, k = factor of the exposure from picture n on (steps are smoothed between two keys).
Where things meet it gets dark by itself (`L2.AO`, 0..1, is .85). Steam fades by itself where it meets a wall and just before the eye.

## Light, sky, haze, steam
From the air helper (l2/notes/air.md): `L2.light`, the sky, the haze and the steam are `L2AIR`; `c.steam(puff)` is one puff, **`c.plume({...})` a whole plume** (use this one). `c.day` = `L2AIR.day(hour)`. Order in a picture: solid things, sky, dark corners and beams of the sun, haze and mist, steam, glass, glows, she.

## What others may put in the place of the stand-ins
| who | what | file |
|---|---|---|
| way | `L2.her=n=>({p,rot,lean,look,hands})`, `L2.way=n=>({eye,rot,F})`: both also for n = -20 .. 5420, since the blur and the leaning look a little back and ahead. `L2.turn(d,roll)` makes a rot whose -z looks along d | `10_way.js` |
| kit | `L2.MATERIAL` (GLSL text of `material(...)`), `L2.MAT` / `L2.M`, `KIT` | `2x` |
| her | `L2.girl=(n,cam,pc)=>item` as drawRider takes it (`SCENES.S.item(...)` is the stand-in); place and rotation are set from `L2.her` afterwards. `item.cast=vp=>…` if she throws her shadow otherwise. `L2.sunOnHer=n=>0..1` | her file |
| anybody | `L2.grade=n=>({bloom,th,vig,con,sat,...})`, `L2.uniforms=(n,cam)=>({...})` | |

GLSL texts are read at the first picture: set them when the file is read. In them you may use: `uEye uSun uSunC uSky uHor uGnd uFogC uFog uT uNoise` (3D noise), `n3 fbm3 n2 h12` (src/02_glsl.js), `l2amb(n) l2lamps(p,n) l2room(p) l2sun(p,n) pano(d,lod)`.

## The day
`L2.CLOCK`: 4:40 at 0, sunrise (6:05) at about 2150, 6:30 at 2720 with the sun low over the sea of mist, 12:00 at 4960, then the hands rest. The course of the sun is the air's (rises 14 degrees right of north).

## What it costs
At 1920x1080 with four browsers about 5 s a picture with the stand-in boxes (of the 12 s allowed). Rule: what is far away needs few triangles; one mesh used often is cheap, many meshes used once are not.

## Checks of the whole run (l2/tools/check.mjs, check.py)

`PAGE=page.html NP=4 node l2/tools/check.mjs <folder> joints | 0-5400 | same 300 1700 | time 200`, then `python3 l2/tools/check.py <folder>` for the pictures. It goes on where it stopped; `--seconds 3000` in the background is much quicker than parts of a minute, because starting the browsers costs most of a short part. Not seen by it: slow fades, shimmer of fine lines, things in the wrong place. Look at the pictures too.

Measured: 16 pictures at 960x540 are equal in every point whether drawn first in a new browser or after others. At 1920x1080 five pictures (300, 1290, 2250, 3300, 5250) drawn on two sessions' machines are the same files byte by byte; both had the same processor (Xeon 2.10 GHz, avx512). A different processor is not tried: compare `grep "model name" /proc/cpuinfo` before the start.

Seconds a picture at 1920x1080 (every 200th): one browser 13.2 on average, three 13.9 each (one picture in 4.6 s), four 15.3 each (one in 3.8 s). Memory at most: three browsers 9.5 GB, four 12.6 GB, both round 1800. A session is cut off at 14.0 GB: four browsers starting at once on picture 2000 lost one to that.

## Plan for the final drawing

Whole run about 6.5 h of one machine (from the times above, and 10 % more, as 180 pictures in one go took). Four browsers, but three for 1540-2100. Not started; the owner sees the next film first.

| ten machines | pictures | about | browsers |
|---|---|---|---|
| 1 | 0-610 | 39 min | 4 |
| 2 | 610-1200 | 39 min | 4 |
| 3 | 1200-1690 | 39 min | 3 |
| 4 | 1690-2060 | 39 min | 3 |
| 5 | 2060-2480 | 39 min | 3 |
| 6 | 2480-2930 | 39 min | 4 |
| 7 | 2930-3440 | 39 min | 4 |
| 8 | 3440-3970 | 39 min | 4 |
| 9 | 3970-4620 | 39 min | 4 |
| 10 | 4620-5400 | 39 min | 4 |

With six: 0-1020, 1020-1820, 1820-2480, 2480-3270, 3270-4180, 4180-5400, about 65 min each. The end number is not included, as in draw.mjs. Machines 3 and 5 take a few minutes more than the table says if they use three browsers throughout.
All from the same commit. Each machine also draws the first picture of the next part, and the two are compared before anything is joined: that shows at once if two machines draw differently.

Size, measured on eight places of 48 pictures, H.264 crf 14, 1920x1080: 85 MB for 540 pictures on average, but 159 MB in the palm house (GitHub takes at most 100 MB a file). So 270 pictures a piece: about 42 MB, at most about 80. The whole run about 850 MB; at crf 18 about 490.
`l2/tools/part.sh <pictures> <from> <to> <folder>` makes the pieces and their checksums, `l2/tools/join.sh <folder> <film.wav> <film.mp4>` joins them without encoding again.
