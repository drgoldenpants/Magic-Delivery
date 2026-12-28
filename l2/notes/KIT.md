# The kit of the clockwork city

Files: `l2/src/21_kit_shapes.js`, `22_kit_parts.js`, `23_kit_shader.js`. Sheet: `node l2/kit_sheet.mjs <out> [mats|shapes|all] [night,fire,sunrise,noon]` (one picture about 1 s). Picture: `l2/key/kit.jpg`.
**The names and parameters below stay. Only the looks get better.** Everything in metres, y up. What stands has its foot at y=0; what sits on a wall looks to +z with its back at z=0; wheels lie in x-y and turn about z. No Math.random: use `o.seed`.

## Use
```
init(k){ k.wheel = KIT.gpu(KIT.gear(40,.11,.34,6)); }                        // shape -> ready to draw; once
frame(n,c){ c.solid(k.wheel, M.mul(M.tr(x,y,z), M.rz(a(n))), M.mul(M.tr(x,y,z), M.rz(a(n-.5)))); }
k.lamps = KIT.instances([{m:M.tr(..), seed, tint, glow, turn}, ...]);         // many of one: numbers once, then c.inst(mesh, k.lamps, u)
```
- `KIT.join(a, [b, matrix], c ...)` one shape of many; `KIT.at(shape, matrix)`; `shape.reseed(s)`. Put together what does not move and lies within some 30 m: one shape = one draw.
- A shape carries `.lamps` [[x,y,z]..] and `.smoke` [[x,y,z,radius]..] with it, also through join/at/gpu: make `c.lamp` and `c.steam` from them (`M.pt(m, p)`).
- `o` everywhere: `m` material, `seed`, `pl:[u,v]` size of plates or blocks in metres (gives seams and rivets), `bevel`, `ao` shade 0..1, `edge` wear 0..1, `seg` how round.
- `u` when drawing: `tint` [r,g,b] linear (iron, enamel, wood, linen, stone, plaster), `tint2` + `stripe` (linen: stripes per metre of u), `heat` 0..1 (hot), `lit` 0..1 (lamps and windows of this thing), `wet`, `soot`, `turn`/`pturn` (with `turn:1` of an instance: it turns about its own z), `lod:[from,to]` metres (instances only).
- Far things: `bevel:0`, small `seg`, `rivets` left out. Instances out of sight are skipped by themselves.

## Materials `KIT.M`
brass copper verdigris iron steel rust brick slate cobble wood glass (dark window) glasslit (a room behind it) linen stone hot enamel plaster gold rope lamp (flame) lampglass pane (clear glass, only with `KIT.pane`/`c.glass`) tar tile
- wood: grain along v; `pl:[w,0]` planks w wide, `[0,.001]` staves. glass, glasslit: `pl` = width and height of the window (`KIT.window` does it).
- wood, linen, stone, plaster, iron without tint have their own colour; enamel always needs one.

## First shapes
| | |
|---|---|
| `box(w,h,d,o)` | middle at 0 |
| `lathe([[r,y,(material)]..],o)` | round about y, from below upwards; `from`,`to` angles, `hard` degrees of a sharp edge |
| `sweep(path,section,o)` | section led along a line; `closed caps smooth scale(t) turn(t) fix` (direction that stays up) |
| `tube(path,r,o)` `bar(a,b,w,h,o)` `ball(r,o)` | |
| `prism(outline,z0,z1,o)` | outline against the clock, pulled out along z |
| `circle(r,n)` `rect(w,h,bevel)` `round(path,R)` `sag(a,b,drop,n)` | sections and lines |
| `facing(p,direction,up)` | matrix that turns z of a shape to a direction |
| `rivets([[p,direction]..],r,{bolt})` | |

## Wheels
`gear(teeth, module, width, spokes, style, o)`: style `cross curve web ring`. Pitch circle radius = `KIT.pitchR(teeth,module)` = teeth*module/2. True involute flanks (20 degrees).
Two wheels mesh when they have the **same module**, their middles are `pitchR(a)+pitchR(b)` apart, and
`angleB = KIT.meshAngle(teethA, angleA, teethB, phi)`, phi = direction from A to B (angle in x-y). It holds for every angleA, also when it turns: take it for m and for pm. (Checked: no tooth reaches into another.) On one shaft: same angle, any module.
The beat (`beat.md`): great slow train one tooth every 16 pictures: `angle = n/16*TAU/teeth`; fast train every 8.

## Parts
| | |
|---|---|
| `pipe(points,r,flanges,o)` | flanges every so many metres, 0 none; `bend` radius |
| `girder(a,b,h,w,style)` | `lattice I box` |
| `chain(points,size)` `rope(points,r)` | lines from `sag` |
| `window(w,h,o)` | `style: sash arched round factory shop`, `lit`, `nx ny`, `shutters`, `wall` `frame` materials, `deep`, `sill:false`, `head:false` |
| `wall(w,h,holes,o)` | holes `[x,y,w,h,{window}]`; without the fifth: an open hole |
| `arch(span,rise,depth,thick,o)` | ring of cut stones |
| `lantern(w)` `lampPost(h,style)` | `post double wall` |
| `chimney(h,w,style)` | `brick` (`pots`), `stack`, `iron` |
| `roof(w,d,o)` | `type: gable hip mansard shed`, `pitch`, `eaves`, `m`, `wall`; ridge along x, eaves at y=0 |
| `rail(points,o)` `railing(points,h,style)` | track (`gauge`, `sleepers:0`); railing `bars scroll cross` |
| `bridge(span,w,style,o)` | `arch truss plate`; `rise`, `h`, road at y=0, along x |
| `house(w,d,floors,o)` | `lit` share of lit windows, `shop`, `shutters`, `roof:{..}` or false, `fh` floor height, `m`, `win` |
| `boiler(r,l,o)` `tank(r,h,leg)` `gauge(r,angle)` `wheelValve(r)` | |
| `vane(h)` | `{foot, top}`: turn `top` about y |

## For the core
- Vertex: 14 floats: place 3, normal 3, `u v plateU plateV`, `material shade edge seed`. Instance: 16 floats: three rows of the place, then `seed tint glow turn`.
- A picture: `KIT.begin({cam,pcam,L:{sun,sunC,sky,hor,gnd,fog,fogH,fogC},lamps:[{p,col,r}],lit,win,wet,soot,velK,uSM,uShadow,shB})`, then `KIT.draw(mesh,m,pm,u)`, `KIT.inst(mesh,data,u)`, last `KIT.pane(mesh,m,u)`. Shadow map: `KIT.depth(lightVP,mesh,m)` or `KIT.depth(lightVP,mesh,M.id(),data)`.
- Up to 256 lamps a picture (the nearest); each place takes the 12 that reach it (net of 8 m round the eye). A lamp's light ends softly at its `r`, so nothing pops. `col` about 16 for a street lamp.
- `KIT.glsl.shadow`, `.air`, `.sky` are texts of the shader (functions `kitShadow(p,n)`, `kitAir(colour,p,eye)`, `kitSky(direction,rough)`): core and air may replace them before the first picture; uniforms of their own go in through `begin({u:{..}})`.
- Writes colour and (velocity x y, distance) as in level 1. Back faces: cull them (`gl.CULL_FACE`), except sails of linen: draw those with culling off.
