# The kit of the clockwork city

Files: `l2/src/21_kit_shapes.js`, `22_kit_parts.js`, `23_kit_shader.js`. Sheet: `node l2/kit_sheet.mjs <folder outside the repo> [mats,shapes] [night,fire,sunrise,noon]`. Picture: `l2/key/kit.jpg`.
**The names and parameters below stay. Only the looks get better.** Everything in metres, y up. What stands has its foot at y=0; what sits on a wall looks to +z with its back at z=0; wheels lie in x-y and turn about z. No Math.random: use `o.seed`.

## Use
Kit shapes go straight into the core (l2/notes/core.md): same sun, shadow, rooms, lamps, haze and sky for kit things, core things and her.
```js
init(K){ const wheel = L2.mesh(K.gear(40,.11,.34,6)), house = L2.mesh(K.house(8,7,4,{seed:3})),
  row = K.instances([{m:M.tr(0,0,0), seed:.2, tint:-.1}, ...]);     // many equal ones that stand still (= L2.set)
  return {wheel, house, row}; },
frame(n,c){ const k=c.kit, m=q=>M.mul(M.tr(x,y,z), M.rz(a(q)));
  c.solid(k.wheel, m(n), m(n-.5));                                   // one that moves: now, and half a picture before
  c.inst(k.house, k.row);
  KIT.lamps(c, k.house, null); }                                     // the lamps inside a shape, at its matrix, lit by the hour
```
- `KIT.join(a, [b, matrix], c ...)` one shape of many; `KIT.at(shape, matrix)`; `shape.reseed(s)`. Put together what does not move and lies within some 30 m: one shape = one draw.
- A shape carries `.lamps` [[x,y,z]..] and `.smoke` [[x,y,z,radius]..] with it, also through join, at and L2.mesh. `KIT.lamps(c, mesh, m, n, {col, r, k, glow})` makes light and glow of them; for steam: `c.plume({p:M.pt(m, p)...})`.
- `o` everywhere: `m` material, `seed`, `pl:[u,v]` size of plates or blocks in metres (gives seams and rivets), `bevel`, `ao` shade 0..1, `edge` wear 0..1, `seg` how round.
- `u` when drawing: `tint` [r,g,b] linear (iron, enamel, wood, linen, stone, plaster; white = the material's own colour), `tint2` + `stripe` (linen: stripes per metre of u), `free` 0..1 (hot: how hot; wood: how much varnish), `wet` added to the wet of the hour (-1 = dry), `glow` factor of its own light, `two:1` for sails.
- The hour does by itself: `KIT.wet(n)` (wet at night, dry from about 7:00, never under the roof of an `L2.room`), `KIT.lit(n)` (lamps and windows burn until 6:06, out by 7:36), `KIT.soot(n)`.
- Far things: `bevel:0`, small `seg`, `rivets` left out. 

## Materials `KIT.M`
brass copper verdigris iron steel rust brick slate cobble wood glass (dark window) glasslit (a room behind it) linen stone hot enamel plaster gold rope lamp (flame) lampglass pane (clear glass, only with `c.glass`) tar tile water paint (= enamel) leaf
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

## Inside
- A shape has 14 numbers a point: place 3, normal 3, `u v plateU plateV`, `material shade edge seed`; `L2.mesh` takes it, and the ten of `L2.geo()` too (no plates, shade 1, edge 0: `L2.geo()` boxes get bricks, slates and planks, but no rivets).
- `L2.MATERIAL` and `L2.LIT` (23_kit_shader.js) are the shader texts. Up to 256 lamps a picture; each place takes the up to 12 that reach it (net of 8 m round the eye), far ones go dim before they drop out: give every lamp the `r` it needs, not more.
- Sunlight counts as in level 1 and on her: colour * sunC * .318.

## The city (`31b_city.js`)
One city for the whole run. `L2.CITY.parts.push({id, from, to, make})`; `make()` is called when the stretch begins to load and gives
`{houses:[[x,y,z,turn,scale,kind 0..7],...], big:[[x,y,z,turn,scale,kind 0..3],...], smoke:[[x,y,z,strength],...]}`.
`y` is the foot (walls reach 14 m below it), `turn` as in `M.ry`. Houses are 11-13 m square and 12-26 m high; kinds 0,1,3,5,7 brick, 2,6 plaster, 4 stone; roofs 3 green copper, 5 tile, 7 copper, the others slate. `big`: 0 tower with a lit crown (55 m), 1 dome (35 m), 2 gas holder, 3 stack (mouth 46 m above the foot).
Smoke below strength 1 is a chimney and gone at 420 m, from 1 on a factory stack, seen up to 1700 m.
Nobody checks these lists: keep 14 m from the way yourself. Up to `L2.CITY.far` = 300 m a house has real windows, beyond that 35 triangles with painted ones (material `L2.M.front`), the same windows lit.

## Lamps
Up to 512 in a picture, 24 at one place; where there are more, the weakest stay out, the same ones in every picture. Small lamps (shop windows) should fade out by themselves with distance.

## Varnish and shade
`u.free` 0..1 on wood: varnish. The `tint` of an instance (-.5 .. .5) makes brick, slate, tile, cobbles, plaster lighter or darker.

## Order and life in the bright city (`31e_city_life.js`)

`LIFE` takes the lists of `LAND.plan()` once they are made and changes them; nothing in `31c_city_land.js` is touched.
- `LIFE.AV`: the avenues `[closed, trams each way, points [x,z]]`. The first is the ring round garden and clock. No house stands within `LIFE.W` = 13 m of the middle. `LIFE.AV[i].at(s)` gives place and direction at s metres.
- `LIFE.fam(quarter)`: 0 tile red, 1 slate, 2 copper green, 3 brick and copper; quarters round foundry and engine are plain brick. A few houses in each are of another kind.
- Kinds of house are now 0..13 (8 to 13: pale walls under tile, verdigris, copper), a seventh number in a house of the list is its shade. New great things: `big` kind 4 market hall, 5 works with a saw roof.
- Trees, stalls with striped awnings, flags, trams with their steam: all in this file. No people.
- Tops of small chimneys are black: pale ones were one pixel wide far away and glittered.

## Metals

`marks()` in `23_kit_shader.js`: marks of lathe and brush on brass, gold, copper, steel and painted iron. They run along uv.x (round a wheel or shaft, along a plate), so give uv in metres that way round. Fine ones fade into the roughness with distance.
`K.gear` of iron has bare steel teeth; another metal for them: `{teeth: K.M.brass}`, or `{teeth: K.M.iron}` for none.
The engine hall (`34*`) draws with shaders of its own: nothing here reaches it.
